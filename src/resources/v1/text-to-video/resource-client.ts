import { types } from "magic-hour";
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
import { FilesClient } from "magic-hour/resources/v1/files";
import * as requests from "magic-hour/resources/v1/text-to-video/request-types";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";
import { Schemas$V1TextToVideoCreateBody } from "magic-hour/types/v1-text-to-video-create-body";
import { Schemas$V1TextToVideoCreateResponse } from "magic-hour/types/v1-text-to-video-create-response";

type GenerateRequest = GenerateRequestType<requests.CreateRequest, {}>;

export class TextToVideoClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Text-to-Video
   *
   * Create a Text To Video video
   *
   * This method provides a convenient way to create a request and automatically wait for completion and download outputs.
   *
   * @example
   * ```typescript
   * import { Client } from "magic-hour";
   *
   * const client = new Client({ token: process.env["API_TOKEN"]!! });
   * const res = await client.v1.textToVideo.generate(
   *   {
   *     endSeconds: 5.0,
   *     name: "Text To Video video",
   *     orientation: "landscape",
   *     resolution: "480p",
   *     style: { prompt: "a dog running" },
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
      { ...request, references },
      createOpts,
    );

    getLogger().info(`Created TextToVideoClient project ${createResponse.id}`);

    const projectsClient = new VideoProjectsClient(this._client, this._opts);

    getLogger().debug(
      `Checking result for TextToVideoClient project ${createResponse.id}`,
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
   * Text-to-Video
   *
   * Generate a video from a text prompt. A prompt-only request needs `style.prompt` and `end_seconds`. Some models also support media `references`.
   *
   * Sign in to [run a sample in the API Playground](https://magichour.ai/developer?tab=playground&tool=text-to-video&ref=docs-api-reference-playground&utm_source=docs&utm_medium=referral&utm_campaign=api-reference) without an API key. Running the sample uses credits.
   *
   * Use the returned `id` to [check the project](https://docs.magichour.ai/api-reference/video-projects/get-video-details) until its status is `complete`, then get the result from `downloads`.
   *
   * Credits are charged when the job is queued (`credits_charged` in the response). Failed jobs are refunded.
   *
   * See [Text-to-Video](https://magichour.ai/products/text-to-video) for examples.
   *
   * POST /v1/text-to-video
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1TextToVideoCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/text-to-video",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1TextToVideoCreateBody.out.parse(request),
      responseSchema: Schemas$V1TextToVideoCreateResponse.in,
      opts,
    });
  }
}
