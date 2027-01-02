import * as z from "zod";

import { types } from "magic-hour";
import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
  encodeQueryParam,
} from "magic-hour/core";
import { downloadFiles } from "magic-hour/helpers/download";
import { DownloadError } from "magic-hour/helpers/download-error";
import { GenerateOptions } from "magic-hour/helpers/generate-type";
import { retryRead } from "magic-hour/helpers/retry";
import { sleep } from "magic-hour/helpers/sleep";
import { getLogger } from "magic-hour/logger";
import * as requests from "magic-hour/resources/v1/video-projects/request-types";
import { Schemas$V1VideoProjectsGetResponse } from "magic-hour/types/v1-video-projects-get-response";
import { Schemas$V1VideoProjectsListResponse } from "magic-hour/types/v1-video-projects-list-response";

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
   * @param opts - Additional request options
   * @returns The video project response with optional downloaded file paths included
   */
  async checkResult(
    request: requests.GetRequest,
    opts?: GenerateOptions,
  ): Promise<V1VideoProjectsGetResponseWithDownloads> {
    const {
      waitForCompletion = true,
      downloadOutputs = true,
      downloadDirectory = undefined,
      maxWaitSeconds,
      ...requestOpts
    } = opts || {};

    const maxWait =
      maxWaitSeconds ??
      parseFloat(process.env["MAGIC_HOUR_MAX_WAIT_SECONDS"] || "");
    // Values that are not greater than 0 mean no deadline
    const deadline = maxWait > 0 ? Date.now() + maxWait * 1000 : Infinity;

    const getStatus = () => this.get({ id: request.id }, requestOpts);
    const readStatus =
      waitForCompletion
        ? () =>
            retryRead(
              getStatus,
              deadline,
              !this._client.hasRetryStrategy(requestOpts),
            )
        : getStatus;
    let apiResponse = await readStatus();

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
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        getLogger().info(
          `Video project ${request.id} is still ${apiResponse.status} after ${maxWait} seconds. Stopping polling.`,
        );
        return {
          ...apiResponse,
        };
      }
      await sleep(Math.min(pollInterval * 1000, remaining)); // Convert seconds to milliseconds
      getLogger().info(
        `Video project ${request.id} status: ${apiResponse.status}, waiting for ${pollInterval} seconds and checking again`,
      );
      apiResponse = await readStatus();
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

  /**
   * Delete video
   *
   * Delete the video project. This can’t be undone. A 204 confirms project deletion only. For completed projects, Magic Hour also attempts to remove output files.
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

  /**
   * List video projects
   *
   * Returns the authenticated account's video projects, newest first. Deleted videos are not included. Filter by status, for example `complete` for finished videos. To get download URLs, pass a project's `id` to Get video details. To fetch the next page, pass the response's next_cursor as cursor.
   *
   * GET /v1/video-projects
   */
  list(
    request: requests.ListRequest = {},
    opts?: RequestOptions,
  ): ApiPromise<types.V1VideoProjectsListResponse> {
    return this._client.makeRequest({
      method: "get",
      path: "/v1/video-projects",
      auth: ["bearerAuth"],
      query: [
        encodeQueryParam({
          name: "cursor",
          value: z.string().optional().parse(request.cursor),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "limit",
          value: z.number().int().optional().parse(request.limit),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "status",
          value: z
            .enum([
              "canceled",
              "complete",
              "draft",
              "error",
              "queued",
              "rendering",
            ])
            .optional()
            .parse(request.status),
          style: "form",
          explode: true,
        }),
      ],
      responseSchema: Schemas$V1VideoProjectsListResponse.in,
      opts,
    });
  }
}
