import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
} from "magic-hour/core";
import {
  GenerateOptions,
  GenerateRequestType,
} from "magic-hour/helpers/generate-type";
import { getLogger } from "magic-hour/logger";
import * as requests from "magic-hour/resources/v1/ai-video-editor/request-types";
import { FilesClient } from "magic-hour/resources/v1/files";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";
import * as types from "magic-hour/types";
import { Schemas$V1AiVideoEditorCreateBody } from "magic-hour/types/v1-ai-video-editor-create-body";
import { Schemas$V1AiVideoEditorCreateResponse } from "magic-hour/types/v1-ai-video-editor-create-response";

type GenerateRequest = GenerateRequestType<
  requests.CreateRequest,
  {
    /**
     * The video to edit. This value is either
     * - a direct URL to the video file
     * - a path to a local file
     *
     * Note: if the path begins with `api-assets`, it will be assumed to already be uploaded to Magic Hour's storage, and will not be uploaded again.
     */
    videoFilePath: string;
  }
>;

export class AiVideoEditorClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * AI Video Editor
   *
   * Create a Video Editor video
   *
   * This method provides a convenient way to create a request and automatically wait for completion and download outputs.
   *
   * @example
   * ```typescript
   * import { Client } from "magic-hour";
   *
   * const client = new Client({ token: process.env["API_TOKEN"]!! });
   * const res = await client.v1.aiVideoEditor.generate(
   *   {
   *     assets: { videoFilePath: "/path/to/1234.mp4" },
   *     endSeconds: 5.0,
   *     name: "My Video Editor video",
   *     startSeconds: 0.0,
   *     style: { prompt: "Change the car color to blue" },
   *   },
   *   {
   *     waitForCompletion: true,
   *     downloadOutputs: true,
   *     downloadDirectory: ".",
   *   },
   * );
   * ```
   */
  async generate(request: GenerateRequest, opts: GenerateOptions = {}) {
    const {
      waitForCompletion = true,
      downloadOutputs = true,
      downloadDirectory = undefined,
      ...createOpts
    } = opts;

    const fileClient = new FilesClient(this._client, this._opts);
    const { videoFilePath, ...restAssets } = request.assets;

    getLogger().debug(
      `Uploading file ${videoFilePath} to Magic Hour's storage`,
    );

    const uploadedVideoFilePath = await fileClient.uploadFile(videoFilePath);

    getLogger().info(
      `Uploaded file ${videoFilePath} to Magic Hour's storage as ${uploadedVideoFilePath}`,
    );

    const references =
      request.references &&
      (await Promise.all(
        request.references.map(async (reference) => {
          const filePath = await fileClient.uploadFile(reference.filePath);
          getLogger().info(
            `Uploaded file ${reference.filePath} to Magic Hour's storage as ${filePath}`,
          );
          return { ...reference, filePath };
        }),
      ));

    const createResponse = await this.create(
      {
        ...request,
        references,
        assets: {
          ...restAssets,
          videoFilePath: uploadedVideoFilePath,
        },
      },
      createOpts,
    );

    getLogger().info(
      `Created AiVideoEditorClient project ${createResponse.id}`,
    );

    const projectsClient = new VideoProjectsClient(this._client, this._opts);

    getLogger().debug(
      `Checking result for AiVideoEditorClient project ${createResponse.id}`,
    );

    const result = await projectsClient.checkResult(
      { id: createResponse.id },
      {
        waitForCompletion,
        downloadOutputs,
        downloadDirectory,
        ...createOpts,
      },
    );

    return result;
  }

  /**
   * AI Video Editor
   *
   * Edit an existing video with a text prompt.
   *
   * 1. Set `assets.video_file_path` to a direct video URL or the `file_path` from [Generate Upload URLs](https://docs.magichour.ai/api-reference/files/generate-asset-upload-urls).
   * 2. Describe the edit in `style.prompt` and select the clip with `start_seconds` and `end_seconds`. The start time defaults to 0.
   * 3. Use the returned `id` to [check the project](https://docs.magichour.ai/api-reference/video-projects/get-video-details) until its status is `complete`, then get the result from `downloads`.
   *
   * Credits are charged when the job is queued (`credits_charged` in the response). Failed jobs are refunded.
   *
   * See the [AI Video Editor](https://magichour.ai/products/ai-video-editor) for examples.
   *
   * POST /v1/ai-video-editor
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1AiVideoEditorCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/ai-video-editor",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1AiVideoEditorCreateBody.out.parse(request),
      responseSchema: Schemas$V1AiVideoEditorCreateResponse.in,
      opts,
    });
  }
}
