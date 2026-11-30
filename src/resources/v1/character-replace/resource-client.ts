import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
} from "make-api-request-js";

import {
  GenerateRequestType,
  VideoGenerateOptions,
} from "magic-hour/helpers/generate-type";
import { validateMaxWaitSeconds } from "magic-hour/helpers/polling";
import { getLogger } from "magic-hour/logger";
import * as requests from "magic-hour/resources/v1/character-replace/request-types";
import { FilesClient } from "magic-hour/resources/v1/files";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";
import * as types from "magic-hour/types";
import { Schemas$V1CharacterReplaceCreateBody } from "magic-hour/types/v1-character-replace-create-body";
import { Schemas$V1CharacterReplaceCreateResponse } from "magic-hour/types/v1-character-replace-create-response";

type GenerateRequest = GenerateRequestType<
  requests.CreateRequest,
  {
    /**
     * Reference character image used as the replacement or animation target. This value is either
     * - a direct URL to the image file
     * - a path to a local file
     *
     * Note: if the path begins with `api-assets`, it will be assumed to already be uploaded to Magic Hour's storage, and will not be uploaded again.
     */
    imageFilePath: string;
    /**
     * Source video containing the subject to replace or animate. This value is either
     * - a direct URL to the video file
     * - a path to a local file
     *
     * Note: if the path begins with `api-assets`, it will be assumed to already be uploaded to Magic Hour's storage, and will not be uploaded again.
     */
    videoFilePath: string;
  }
>;

export class CharacterReplaceClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Character Replace
   *
   * Create a Character Replace video
   *
   * This method provides a convenient way to create a request and automatically wait for completion and download outputs.
   *
   * @example
   * ```typescript
   * import { Client } from "magic-hour";
   *
   * const client = new Client({ token: process.env["API_TOKEN"]!! });
   * const res = await client.v1.characterReplace.generate(
   *   {
   *     assets: {
   *       imageFilePath: "/path/to/5678.png",
   *       videoFilePath: "/path/to/1234.mp4",
   *     },
   *     endSeconds: 5.0,
   *     name: "My Character Replace video",
   *     resolution: "480p",
   *     startSeconds: 0.0,
   *     style: { mode: "replace", selectionMode: "auto" },
   *   },
   *   {
   *     waitForCompletion: true,
   *     downloadOutputs: true,
   *     downloadDirectory: ".",
   *   },
   * );
   * ```
   */
  async generate(request: GenerateRequest, opts: VideoGenerateOptions = {}) {
    validateMaxWaitSeconds(opts.maxWaitSeconds);

    const {
      waitForCompletion = true,
      downloadOutputs = true,
      downloadDirectory = undefined,
      maxWaitSeconds,
      ...createOpts
    } = opts;

    const fileClient = new FilesClient(this._client, this._opts);
    const { imageFilePath, videoFilePath, ...restAssets } = request.assets;

    getLogger().debug(
      `Uploading file ${imageFilePath} to Magic Hour's storage`,
    );
    getLogger().debug(
      `Uploading file ${videoFilePath} to Magic Hour's storage`,
    );

    const [uploadedImageFilePath, uploadedVideoFilePath] = await Promise.all([
      fileClient.uploadFile(imageFilePath),
      fileClient.uploadFile(videoFilePath),
    ]);

    getLogger().info(
      `Uploaded file ${imageFilePath} to Magic Hour's storage as ${uploadedImageFilePath}`,
    );
    getLogger().info(
      `Uploaded file ${videoFilePath} to Magic Hour's storage as ${uploadedVideoFilePath}`,
    );

    const createResponse = await this.create(
      {
        ...request,
        assets: {
          ...restAssets,
          imageFilePath: uploadedImageFilePath,
          videoFilePath: uploadedVideoFilePath,
        },
      },
      createOpts,
    );

    getLogger().info(
      `Created CharacterReplaceClient project ${createResponse.id}`,
    );

    const projectsClient = new VideoProjectsClient(this._client, this._opts);

    getLogger().debug(
      `Checking result for CharacterReplaceClient project ${createResponse.id}`,
    );

    const result = await projectsClient.checkResult(
      { id: createResponse.id },
      {
        waitForCompletion,
        downloadOutputs,
        downloadDirectory,
        maxWaitSeconds,
        ...createOpts,
      },
    );

    return result;
  }

  /**
   * Character Replace
   *
   * Recast a subject in existing footage or transfer its motion onto a reference character. Supply assets.video_file_path, assets.image_file_path and the selected start_seconds/end_seconds interval. style.mode replace substitutes the subject in the source scene; animate transfers the performance onto the reference image's character and composition. For face-only identity changes that retain the source body and clothing, use Face Swap Video instead. Costs credits and returns a project ID; poll GET /v1/video-projects/{id} for status and downloads. Read the parameter definitions for model-dependent duration, resolution, prompt direction and subject-selection controls. Review the intended subject, character likeness, action timing and scene continuity.
   *
   * POST /v1/character-replace
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1CharacterReplaceCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/character-replace",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1CharacterReplaceCreateBody.out.parse(request),
      responseSchema: Schemas$V1CharacterReplaceCreateResponse.in,
      opts,
    });
  }
}
