import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
} from "make-api-request-js";

import * as requests from "magic-hour/resources/v1/video-import/request-types";
import * as types from "magic-hour/types";
import { Schemas$V1VideoImportCreateBody } from "magic-hour/types/v1-video-import-create-body";
import { Schemas$V1VideoImportCreateResponse } from "magic-hour/types/v1-video-import-create-response";

export class VideoImportClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Import Video
   *
   * Turn an uploaded video into a completed video project, so it can be downloaded and appears in the project history. Nothing is generated and no credits are charged.
   *
   * POST /v1/video-import
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1VideoImportCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/video-import",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1VideoImportCreateBody.out.parse(request),
      responseSchema: Schemas$V1VideoImportCreateResponse.in,
      opts,
    });
  }
}
