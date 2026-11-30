import { performance } from "perf_hooks";
import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
} from "make-api-request-js";

import { types } from "magic-hour";
import { downloadFiles } from "magic-hour/helpers/download";
import { DownloadError } from "magic-hour/helpers/download-error";
import { VideoGenerateOptions } from "magic-hour/helpers/generate-type";
import { VideoProjectPollingTimeoutError } from "magic-hour/helpers/polling-timeout-error";
import { sleep } from "magic-hour/helpers/sleep";
import { getLogger } from "magic-hour/logger";
import * as requests from "magic-hour/resources/v1/video-projects/request-types";
import { Schemas$V1VideoProjectsGetResponse } from "magic-hour/types/v1-video-projects-get-response";

/**
 * Extended response interface that includes downloaded paths
 */
export interface V1VideoProjectsGetResponseWithDownloads
  extends types.V1VideoProjectsGetResponse {
  /**
   * The paths to the downloaded files.
   * This field is only populated if `download_outputs` is True and the video project is complete.
   */
  downloadedPaths?: string[];
  /**
   * Local download failures. The completed project and remote download URLs remain available.
   */
  downloadErrors?: DownloadError["downloadErrors"];
}

export class VideoProjectsClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Check the result of a video project with optional waiting and downloading.
   *
   * This method retrieves the status of a video project and optionally waits for completion
   * and downloads the output files.
   *
   * @param request - Request object containing the video project ID
   * @param opts - Additional request options. `maxWaitSeconds` optionally bounds client-side
   * polling: when it elapses, a `VideoProjectPollingTimeoutError` is thrown. The project keeps
   * running on the server and can be resumed by calling `checkResult` again.
   * @returns The video project response with optional downloaded file paths included
   */
  async checkResult(
    request: requests.GetRequest,
    opts?: VideoGenerateOptions,
  ): Promise<V1VideoProjectsGetResponseWithDownloads> {
    const {
      waitForCompletion = true,
      downloadOutputs = true,
      downloadDirectory = undefined,
      maxWaitSeconds,
      ...requestOpts
    } = opts || {};

    // Validate eagerly, before any HTTP call.
    if (maxWaitSeconds !== undefined) {
      if (typeof maxWaitSeconds !== "number") {
        throw new TypeError(
          `maxWaitSeconds must be a number, received ${typeof maxWaitSeconds}`,
        );
      }
      if (!Number.isFinite(maxWaitSeconds) || maxWaitSeconds <= 0) {
        throw new RangeError(
          `maxWaitSeconds must be a finite number greater than 0, received ${maxWaitSeconds}`,
        );
      }
    }
    const deadline =
      maxWaitSeconds === undefined
        ? undefined
        : performance.now() + maxWaitSeconds * 1000;

    let apiResponse = await this.get({ id: request.id }, requestOpts);

    if (!waitForCompletion) {
      return {
        ...apiResponse,
      };
    }

    const pollInterval = parseFloat(
      process.env["MAGIC_HOUR_POLL_INTERVAL"] || "0.5",
    );

    getLogger().debug(
      `Polling video project ${request.id} every ${pollInterval} seconds`,
    );

    while (!["complete", "error", "canceled"].includes(apiResponse.status)) {
      let sleepMs = pollInterval * 1000; // Convert seconds to milliseconds
      if (deadline !== undefined && maxWaitSeconds !== undefined) {
        const remaining = deadline - performance.now();
        if (remaining <= 0) {
          throw this.pollingTimeout(request.id, apiResponse, maxWaitSeconds);
        }
        sleepMs = Math.min(sleepMs, remaining);
      }
      await sleep(sleepMs);
      getLogger().info(
        `Video project ${request.id} status: ${apiResponse.status}, waiting for ${pollInterval} seconds and checking again`,
      );
      if (
        deadline !== undefined &&
        maxWaitSeconds !== undefined &&
        performance.now() >= deadline
      ) {
        throw this.pollingTimeout(request.id, apiResponse, maxWaitSeconds);
      }
      apiResponse = await this.get({ id: request.id }, requestOpts);
    }

    if (apiResponse.status !== "complete") {
      if (apiResponse.status === "error") {
        const message = `Video project ${request.id} has status ${apiResponse.status}: [${apiResponse.error?.code}] ${apiResponse.error?.message}`;
        getLogger().error(message);
      } else {
        getLogger().info(
          `Video project ${request.id} has status ${apiResponse.status}. Stopping polling.`,
        );
      }
      return {
        ...apiResponse,
      };
    }

    if (!downloadOutputs) {
      getLogger().info(
        `Download outputs is disabled. Returning video project ${request.id} with status ${apiResponse.status}`,
      );
      return {
        ...apiResponse,
      };
    }

    getLogger().debug(
      `Downloading outputs for video project ${request.id} to ${
        downloadDirectory ?? "current directory"
      }`,
    );

    let downloadedPaths: string[];
    let downloadErrors: DownloadError["downloadErrors"] = [];
    try {
      downloadedPaths = await downloadFiles(
        apiResponse.downloads,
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
      `Downloaded outputs for video project ${request.id} to ${downloadedPaths}`,
    );

    return {
      ...apiResponse,
      downloadedPaths,
      ...(downloadErrors.length > 0 ? { downloadErrors } : {}),
    };
  }

  private pollingTimeout(
    id: string,
    lastResponse: types.V1VideoProjectsGetResponse,
    maxWaitSeconds: number,
  ): VideoProjectPollingTimeoutError {
    getLogger().warn(
      `Stopped polling video project ${id} after ${maxWaitSeconds} seconds (status: ${lastResponse.status}). It is still running on the server.`,
    );
    return new VideoProjectPollingTimeoutError(
      id,
      lastResponse.status,
      maxWaitSeconds,
      lastResponse,
    );
  }

  /**
   * Delete video
   *
   * Permanently delete the rendered video. This action is not reversible, please be sure before deleting.
   *
   * DELETE /v1/video-projects/{id}
   */
  delete(
    request: requests.DeleteRequest,
    opts?: RequestOptions,
  ): ApiPromise<null> {
    return this._client.makeRequest({
      method: "delete",
      path: `/v1/video-projects/${request.id}`,
      auth: ["bearerAuth"],
      opts,
    });
  }
  /**
   * Get video details
   *
   * Check the progress of a video project. The `downloads` field is populated after a successful render.
   *
   * **Statuses**
   * - `queued` — waiting to start
   * - `rendering` — in progress
   * - `complete` — ready; see `downloads`
   * - `error` — a failure occurred (see `error`)
   * - `canceled` — user canceled
   * - `draft` — not used
   *
   * GET /v1/video-projects/{id}
   */
  get(
    request: requests.GetRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1VideoProjectsGetResponse> {
    return this._client.makeRequest({
      method: "get",
      path: `/v1/video-projects/${request.id}`,
      auth: ["bearerAuth"],
      responseSchema: Schemas$V1VideoProjectsGetResponse.in,
      opts,
    });
  }
}
