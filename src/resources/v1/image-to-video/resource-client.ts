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
import * as requests from "magic-hour/resources/v1/image-to-video/request-types";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";
import { Schemas$V1ImageToVideoCreateBody } from "magic-hour/types/v1-image-to-video-create-body";
import { Schemas$V1ImageToVideoCreateResponse } from "magic-hour/types/v1-image-to-video-create-response";

type GenerateRequest = GenerateRequestType<
  requests.CreateRequest,
  {
    /**
     * The path of the image file. This value is either
     * - a direct URL to the image file
     * - a path to a local file
     *
     * Note: if the path begins with `api-assets`, it will be assumed to already be uploaded to Magic Hour's storage, and will not be uploaded again.
     */
    imageFilePath: string;
    /**
     * The path of the image to use as the last frame. This value is either
     * - a direct URL to the image file
     * - a path to a local file
     *
     * Note: if the path begins with `api-assets`, it will be assumed to already be uploaded to Magic Hour's storage, and will not be uploaded again.
     */
    endImageFilePath?: string | undefined;
  }
>;

export class ImageToVideoClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Image-to-Video
   *
   * Create a Image To Video video
   *
   * This method provides a convenient way to create a request and automatically wait for completion and download outputs.
   *
   * @example
   * ```typescript
   * import { Client } from "magic-hour";
   *
   * const client = new Client({ token: process.env["API_TOKEN"]!! });
   * const res = await client.v1.imageToVideo.generate(
   *   {
   *     assets: { imageFilePath: "/path/to/1234.png" },
   *     endSeconds: 5.0,
   *     name: "Image To Video video",
   *     resolution: "480p",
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
    const { imageFilePath, endImageFilePath, ...restAssets } = request.assets;

    getLogger().debug(
      `Uploading file ${imageFilePath} to Magic Hour's storage`,
    );
    if (endImageFilePath) {
      getLogger().debug(
        `Uploading file ${endImageFilePath} to Magic Hour's storage`,
      );
    }

    const [uploadedImageFilePath, uploadedEndImageFilePath] = await Promise.all(
      [
        fileClient.uploadFile(imageFilePath),
        endImageFilePath
          ? fileClient.uploadFile(endImageFilePath)
          : Promise.resolve(endImageFilePath),
      ],
    );

    getLogger().info(
      `Uploaded file ${imageFilePath} to Magic Hour's storage as ${uploadedImageFilePath}`,
    );
    if (endImageFilePath) {
      getLogger().info(
        `Uploaded file ${endImageFilePath} to Magic Hour's storage as ${uploadedEndImageFilePath}`,
      );
    }

    const createResponse = await this.create(
      {
        ...request,
        assets: {
          ...restAssets,
          imageFilePath: uploadedImageFilePath,
          endImageFilePath: uploadedEndImageFilePath,
        },
      },
      createOpts,
    );

    getLogger().info(`Created ImageToVideoClient project ${createResponse.id}`);

    const projectsClient = new VideoProjectsClient(this._client, this._opts);

    getLogger().debug(
      `Checking result for ImageToVideoClient project ${createResponse.id}`,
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
   * Image-to-Video
   *
   * Animate a starting image. Set `assets.image_file_path` to a direct image file URL or the `file_path` from [Generate Upload URLs](https://docs.magichour.ai/api-reference/files/generate-asset-upload-urls). Set `end_seconds` for the clip length and use `style.prompt` to guide the motion. For models that support an end frame, set `assets.end_image_file_path` to the final image.
   *
   * Sign in to [run a sample in the API Playground](https://magichour.ai/developer?tab=playground&tool=image-to-video&ref=docs-api-reference-playground&utm_source=docs&utm_medium=referral&utm_campaign=api-reference) without an API key. Running the sample uses credits.
   *
   * Use the returned `id` to [check the project](https://docs.magichour.ai/api-reference/video-projects/get-video-details) until its status is `complete`, then get the result from `downloads`.
   *
   * Credits are charged when the job is queued (`credits_charged` in the response). Failed jobs are refunded.
   *
   * ### Plan a 60-second landscape clip
   *
   * Start with a 16:9 image and set `model` to `ltx-2.5`, `end_seconds` to `60`, and `resolution` to `1080p`. One job uses 4320 credits and requires Creator-level access.
   *
   * The 1080p setting delivers a 1920 × 1080 video for a 16:9 source. LTX-2.5 generates at a lower resolution and upscales during export, so this setting cannot meet a native 1080p requirement.
   *
   * See [Image-to-Video](https://magichour.ai/products/image-to-video) for examples.
   *
   * POST /v1/image-to-video
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1ImageToVideoCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/image-to-video",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1ImageToVideoCreateBody.out.parse(request),
      responseSchema: Schemas$V1ImageToVideoCreateResponse.in,
      opts,
    });
  }
}
