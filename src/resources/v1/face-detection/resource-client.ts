import { types } from "magic-hour";
import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
} from "magic-hour/core";
import { downloadFiles } from "magic-hour/helpers/download";
import { DownloadError } from "magic-hour/helpers/download-error";
import {
  GenerateOptions,
  GenerateRequestType,
} from "magic-hour/helpers/generate-type";
import { retryRead } from "magic-hour/helpers/retry";
import { sleep } from "magic-hour/helpers/sleep";
import { getLogger } from "magic-hour/logger";
import * as requests from "magic-hour/resources/v1/face-detection/request-types";
import { FilesClient } from "magic-hour/resources/v1/files";
import { Schemas$V1FaceDetectionCreateBody } from "magic-hour/types/v1-face-detection-create-body";
import { Schemas$V1FaceDetectionCreateResponse } from "magic-hour/types/v1-face-detection-create-response";
import { Schemas$V1FaceDetectionGetResponse } from "magic-hour/types/v1-face-detection-get-response";

type GenerateRequest = GenerateRequestType<
  requests.CreateRequest,
  {
    /** This is the image or video where the face will be detected. This value is either
     * - a direct URL to the image file
     * - a path to a local file
     *
     * Note: if the path begins with `api-assets`, it will be assumed to already be uploaded to Magic Hour's storage, and will not be uploaded again. */
    targetFilePath: string;
  }
>;

export class FaceDetectionClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Face Detection
   *
   * Detect faces in an image or video
   *
   * This method provides a convenient way to create a request and automatically wait for completion and download outputs.
   *
   */
  async generate(request: GenerateRequest, opts: GenerateOptions = {}) {
    const {
      waitForCompletion = true,
      downloadOutputs = true,
      downloadDirectory = undefined,
      maxWaitSeconds,
      ...requestOpts
    } = opts;

    const fileClient = new FilesClient(this._client, this._opts);

    const { targetFilePath, ...restAssets } = request.assets;

    const [uploadedTargetFilePath] = await Promise.all([
      fileClient.uploadFile(targetFilePath),
    ]);

    const createResponse = await this.create(
      {
        ...request,
        assets: {
          ...restAssets,
          targetFilePath: uploadedTargetFilePath,
        },
      },
      requestOpts,
    );

    const maxWait =
      maxWaitSeconds ??
      parseFloat(process.env["MAGIC_HOUR_MAX_WAIT_SECONDS"] || "");
    const deadline = maxWait > 0 ? Date.now() + maxWait * 1000 : Infinity;

    let apiResponse = await this.get({ id: createResponse.id }, requestOpts);

    if (!waitForCompletion) {
      return {
        ...apiResponse,
      };
    }

    const pollInterval = parseFloat(
      process.env["MAGIC_HOUR_POLL_INTERVAL"] || "0.5",
    );

    getLogger().debug(
      `Polling face detection ${createResponse.id} every ${pollInterval} seconds`,
    );

    while (!["complete", "error", "canceled"].includes(apiResponse.status)) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        getLogger().info(
          `Face detection ${createResponse.id} is still ${apiResponse.status} after ${maxWait} seconds. Stopping polling.`,
        );
        return { ...apiResponse };
      }

      getLogger().info(
        `Face detection ${createResponse.id} status: ${apiResponse.status}, waiting for ${pollInterval} seconds and checking again`,
      );
      await sleep(Math.min(pollInterval * 1000, remaining));
      apiResponse = await retryRead(() => {
        if (Date.now() >= deadline) {
          return Promise.resolve(apiResponse);
        }
        return this.get({ id: createResponse.id }, requestOpts);
      }, deadline);
    }

    if (apiResponse.status !== "complete") {
      const message = `Face detection ${apiResponse.id} has status ${apiResponse.status}`;
      if (apiResponse.status === "error") {
        getLogger().error(message);
      } else {
        getLogger().info(message);
      }
      return {
        ...apiResponse,
      };
    }

    if (!downloadOutputs) {
      getLogger().info(
        `Download outputs is disabled. Returning face detection ${apiResponse.id} with status ${apiResponse.status}`,
      );
      return {
        ...apiResponse,
      };
    }

    getLogger().debug(
      `Downloading outputs for face detection ${apiResponse.id} to ${
        downloadDirectory ?? "current directory"
      }`,
    );

    let downloadedPaths: string[];
    let downloadErrors: DownloadError["downloadErrors"] = [];
    try {
      downloadedPaths = await downloadFiles(
        apiResponse.faces.map((f) => ({
          url: f.url,
          expiresAt: "ignore",
        })),
        downloadDirectory,
      );
    } catch (error) {
      if (!(error instanceof DownloadError)) {
        throw error;
      }
      downloadedPaths = error.downloadedPaths;
      downloadErrors = error.downloadErrors;
    }

    getLogger().info(
      `Downloaded outputs for face detection ${apiResponse.id} to ${downloadedPaths}`,
    );

    return {
      ...apiResponse,
      downloadedPaths,
      ...(downloadErrors.length > 0 ? { downloadErrors } : {}),
    };
  }

  /**
   * Get face detection details
   *
   * Get the details of a face detection task.
   *
   * Use this API to get the list of faces detected in the image or video to use in the [face swap photo](https://docs.magichour.ai/api-reference/image-projects/face-swap-photo) or [face swap video](https://docs.magichour.ai/api-reference/video-projects/face-swap-video) API calls for multi-face swaps.
   *
   * When `status` is `error`, the `error` field explains why (for example `nsfw` when the content-safety filter blocked the file). It is `null` otherwise.
   *
   * GET /v1/face-detection/{id}
   */
  get(
    request: requests.GetRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1FaceDetectionGetResponse> {
    return this._client.makeRequest({
      method: "get",
      path: `/v1/face-detection/${request.id}`,
      auth: ["bearerAuth"],
      responseSchema: Schemas$V1FaceDetectionGetResponse.in,
      opts,
    });
  }
  /**
   * Face Detection
   *
   * Detect faces in an image or video.
   *
   * Use this API to get the list of faces detected in the image or video to use in the [face swap photo](https://docs.magichour.ai/api-reference/image-projects/face-swap-photo) or [face swap video](https://docs.magichour.ai/api-reference/video-projects/face-swap-video) API calls for multi-face swaps.
   *
   * Note: Face detection is free to use for the near future. Pricing may change in the future.
   *
   * POST /v1/face-detection
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1FaceDetectionCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/face-detection",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1FaceDetectionCreateBody.out.parse(request),
      responseSchema: Schemas$V1FaceDetectionCreateResponse.in,
      opts,
    });
  }
}
