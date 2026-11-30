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
import * as requests from "magic-hour/resources/v1/ai-video-translator/request-types";
import { FilesClient } from "magic-hour/resources/v1/files";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";
import * as types from "magic-hour/types";
import { Schemas$V1AiVideoTranslatorCreateBody } from "magic-hour/types/v1-ai-video-translator-create-body";
import { Schemas$V1AiVideoTranslatorCreateResponse } from "magic-hour/types/v1-ai-video-translator-create-response";

type GenerateRequest = GenerateRequestType<
  requests.CreateRequest,
  {
    /** Local file path, direct URL, or previously uploaded `api-assets` path. */
    videoFilePath: string;
  }
>;

export class AiVideoTranslatorClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /** Upload a video, create a translation job, and optionally wait and download. */
  async generate(request: GenerateRequest, opts: VideoGenerateOptions = {}) {
    validateMaxWaitSeconds(opts.maxWaitSeconds);

    const {
      waitForCompletion = true,
      downloadOutputs = true,
      downloadDirectory = undefined,
      maxWaitSeconds,
      ...createOpts
    } = opts;

    const videoFilePath = await new FilesClient(
      this._client,
      this._opts,
    ).uploadFile(request.assets.videoFilePath);
    const createResponse = await this.create(
      { ...request, assets: { ...request.assets, videoFilePath } },
      createOpts,
    );
    getLogger().info(
      `Created AiVideoTranslatorClient project ${createResponse.id}`,
    );

    return new VideoProjectsClient(this._client, this._opts).checkResult(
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
   * AI Video Translator
   *
   * Dub a source video's speech into a supported target language while preserving the speaker's voice and synchronizing lip movements. Supply assets.video_file_path, target_language and end_seconds; start_seconds selects the segment's start. Translation, voice preservation and lip sync are included in one operation, so separate voice cloning and lip-sync jobs are unnecessary for the same dub. For an already prepared replacement recording, use the Lip Sync API instead. Costs credits and returns a project ID; poll GET /v1/video-projects/{id} for status and downloads. Read the parameter definitions for current language, duration, resolution and plan constraints. Review translated meaning, voice likeness and lip timing in the finished video.
   *
   * POST /v1/ai-video-translator
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1AiVideoTranslatorCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/ai-video-translator",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1AiVideoTranslatorCreateBody.out.parse(request),
      responseSchema: Schemas$V1AiVideoTranslatorCreateResponse.in,
      opts,
    });
  }
}
