import * as z from "zod";

import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
  encodeQueryParam,
} from "magic-hour/core";
import * as requests from "magic-hour/resources/v1/estimate/video/request-types";
import * as types from "magic-hour/types";
import { Schemas$V1EstimateVideoListResponse } from "magic-hour/types/v1-estimate-video-list-response";

export class VideoClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Estimate video credits
   *
   * Get the credits a video create request charges when it is submitted. Pass `tool` and `end_seconds`. For `ai-ugc-ad`, the estimate requires a specific `model` and `resolution` even when the create request can use defaults. For `audio-to-video` and `ai-video-upscaler`, `resolution` is required. Match the settings you plan to use for creation. For `image-to-video` and `text-to-video`, send the returned `model` and `resolution` in the create request to keep this price, because buying credits or changing plans can change the defaults. Tools billed per frame charge an estimate at submission, assuming 30 fps for an uploaded video, and settle to the frames that render. Does not create a project or spend credits. It prices the fields passed here. It does not check whether your plan allows the request, your balance or the rest of the create request.
   *
   * GET /v1/estimate/video
   */
  list(
    request: requests.ListRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1EstimateVideoListResponse> {
    return this._client.makeRequest({
      method: "get",
      path: "/v1/estimate/video",
      auth: ["bearerAuth"],
      query: [
        encodeQueryParam({
          name: "end_seconds",
          value: z.number().parse(request.endSeconds),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "tool",
          value: z
            .enum([
              "ai-ugc-ad",
              "ai-video-editor",
              "ai-video-translator",
              "ai-video-upscaler",
              "audio-to-video",
              "auto-subtitle-generator",
              "character-replace",
              "face-swap",
              "image-to-video",
              "text-to-video",
            ])
            .parse(request.tool),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "audio",
          value: z.boolean().optional().parse(request.audio),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "has_references",
          value: z.boolean().optional().parse(request.hasReferences),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "has_video_reference",
          value: z.boolean().optional().parse(request.hasVideoReference),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "mode",
          value: z.enum(["animate", "replace"]).optional().parse(request.mode),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "model",
          value: z.string().optional().parse(request.model),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "resolution",
          value: z.string().optional().parse(request.resolution),
          style: "form",
          explode: true,
        }),
        encodeQueryParam({
          name: "start_seconds",
          value: z.number().optional().parse(request.startSeconds),
          style: "form",
          explode: true,
        }),
      ],
      responseSchema: Schemas$V1EstimateVideoListResponse.in,
      opts,
    });
  }
}
