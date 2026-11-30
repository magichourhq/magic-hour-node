import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
} from "make-api-request-js";

import { VideoGenerateOptions } from "magic-hour/helpers/generate-type";
import { validateMaxWaitSeconds } from "magic-hour/helpers/polling";
import { getLogger } from "magic-hour/logger";
import * as requests from "magic-hour/resources/v1/ai-ugc-ad/request-types";
import { FilesClient } from "magic-hour/resources/v1/files";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";
import * as types from "magic-hour/types";
import { Schemas$V1AiUgcAdCreateBody } from "magic-hour/types/v1-ai-ugc-ad-create-body";
import { Schemas$V1AiUgcAdCreateResponse } from "magic-hour/types/v1-ai-ugc-ad-create-response";

type GenerateRequest = requests.CreateRequest & {
  assets: {
    /**
     * Prepared image to animate. Accepts a local image path or a direct URL.
     * Paths beginning with `api-assets` are already uploaded and reused as is.
     */
    imageFilePath: string;
  };
};

export class AiUgcAdClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Generate a UGC ad with automatic image upload, polling, and downloads.
   *
   * Accepts the same request fields as create(), including model and resolution.
   * The prepared image may be a local path, URL, or existing api-assets path.
   *
   * @example
   * ```typescript
   * const result = await client.v1.aiUgcAd.generate({
   *   assets: { imageFilePath: "path/to/image.jpg" },
   *   endSeconds: 4,
   *   script: "Meet your new everyday essential.",
   * });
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
    const uploadedImageFilePath = await fileClient.uploadFile(
      request.assets.imageFilePath,
    );
    const createResponse = await this.create(
      {
        ...request,
        assets: { ...request.assets, imageFilePath: uploadedImageFilePath },
      },
      createOpts,
    );
    getLogger().info(`Created AiUgcAdClient project ${createResponse.id}`);

    const projectsClient = new VideoProjectsClient(this._client, this._opts);
    return projectsClient.checkResult(
      { id: createResponse.id },
      {
        waitForCompletion,
        downloadOutputs,
        downloadDirectory,
        maxWaitSeconds,
        ...createOpts,
      },
    );
  }

  /**
   * AI UGC Ad Generator
   *
   * Create a spoken presenter or ad video from a prepared image, approved script and end_seconds. Supply the image in assets.image_file_path. Synthesized dialogue is included; separate speech generation and lip sync are unnecessary for the same operation. Reuse an approved image directly; use Image Editor only for a requested visual change or a source problem that prevents the shot. For a supplied portrait and an existing recording whose performance must be preserved, use AI Talking Photo instead. Costs credits and returns a project ID; poll GET /v1/video-projects/{id} for status and downloads. Read the parameter definitions for model, script, duration, resolution and plan constraints. Review presenter/product likeness, spoken claims and the complete final word; exact voice matching is not promised.
   *
   * POST /v1/ai-ugc-ad
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1AiUgcAdCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/ai-ugc-ad",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1AiUgcAdCreateBody.out.parse(request),
      responseSchema: Schemas$V1AiUgcAdCreateResponse.in,
      opts,
    });
  }
}
