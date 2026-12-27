import * as z from "zod";

import { zodTransform } from "magic-hour/core";

/**
 * ListRequest
 */
export type ListRequest = {
  /**
   * The `end_seconds` of the create request. Used by every tool.
   */
  endSeconds: number;
  /**
   * The create endpoint to price, named by its path. For example `image-to-video` for `POST /v1/image-to-video`.
   */
  tool:
    | "ai-ugc-ad"
    | "ai-video-editor"
    | "ai-video-translator"
    | "ai-video-upscaler"
    | "audio-to-video"
    | "auto-subtitle-generator"
    | "character-replace"
    | "face-swap"
    | "image-to-video"
    | "text-to-video";
  /**
   * The `audio` of the create request. Used by `image-to-video`, `text-to-video`. Defaults to `false`.
   */
  audio?: boolean | undefined;
  /**
   * Whether the create request sends `references`. If any is a video, set `has_video_reference` instead, which implies this and prices the video input. Used by `text-to-video`, where it can change the model that `default` selects. Defaults to `false`.
   */
  hasReferences?: boolean | undefined;
  /**
   * Whether any of the create request's `references` is a video. Used by `text-to-video`. Defaults to `false`.
   */
  hasVideoReference?: boolean | undefined;
  /**
   * The `style.mode` of the create request. Used by `character-replace`. Defaults to `replace`.
   */
  mode?: ("animate" | "replace") | undefined;
  /**
   * The `model` of the create request. Used by `image-to-video`, `text-to-video`, `ai-ugc-ad`, `ai-video-editor`, `character-replace`. `image-to-video` and `text-to-video` default to `default`, the model the create request picks for your plan, resolution and duration. For `ai-video-editor`, omit the model or pass `default` to price the plan default. For `character-replace`, omit the model to price `wan-animate`, the create request's default.
   */
  model?: string | undefined;
  /**
   * The `resolution` of the create request. Used by `image-to-video`, `text-to-video`, `ai-ugc-ad`, `ai-video-editor`, `character-replace`, `audio-to-video`, `ai-video-translator`, `ai-video-upscaler`, `face-swap`. `image-to-video`, `text-to-video`, `ai-video-editor` and `character-replace` default to the resolution the create request uses for your model and plan. `ai-video-translator` and `face-swap` default to `480p`.
   */
  resolution?: string | undefined;
  /**
   * The `start_seconds` of the create request, for tools whose create request has it. Defaults to 0.
   */
  startSeconds?: number | undefined;
};

/**
 * @internal
 * ListRequest without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$ListRequest = {
  end_seconds: number;
  tool:
    | "ai-ugc-ad"
    | "ai-video-editor"
    | "ai-video-translator"
    | "ai-video-upscaler"
    | "audio-to-video"
    | "auto-subtitle-generator"
    | "character-replace"
    | "face-swap"
    | "image-to-video"
    | "text-to-video";
  audio?: boolean | undefined;
  has_references?: boolean | undefined;
  has_video_reference?: boolean | undefined;
  mode?: ("animate" | "replace") | undefined;
  model?: string | undefined;
  resolution?: string | undefined;
  start_seconds?: number | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object ListRequest
 */
const SchemaIn$ListRequest: z.ZodType<
  ListRequest, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    end_seconds: z.number(),
    tool: z.enum([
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
    ]),
    audio: z.boolean().optional(),
    has_references: z.boolean().optional(),
    has_video_reference: z.boolean().optional(),
    mode: z.enum(["animate", "replace"]).optional(),
    model: z.string().optional(),
    resolution: z.string().optional(),
    start_seconds: z.number().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      end_seconds: "endSeconds",
      tool: "tool",
      audio: "audio",
      has_references: "hasReferences",
      has_video_reference: "hasVideoReference",
      mode: "mode",
      model: "model",
      resolution: "resolution",
      start_seconds: "startSeconds",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$ListRequest
 */
const SchemaOut$ListRequest: z.ZodType<
  External$ListRequest, // output type of this zod object
  z.ZodTypeDef,
  ListRequest // the object to be transformed
> = z
  .object({
    endSeconds: z.number(),
    tool: z.enum([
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
    ]),
    audio: z.boolean().optional(),
    hasReferences: z.boolean().optional(),
    hasVideoReference: z.boolean().optional(),
    mode: z.enum(["animate", "replace"]).optional(),
    model: z.string().optional(),
    resolution: z.string().optional(),
    startSeconds: z.number().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      endSeconds: "end_seconds",
      tool: "tool",
      audio: "audio",
      hasReferences: "has_references",
      hasVideoReference: "has_video_reference",
      mode: "mode",
      model: "model",
      resolution: "resolution",
      startSeconds: "start_seconds",
    });
  });

export const Schemas$ListRequest = {
  in: SchemaIn$ListRequest,
  out: SchemaOut$ListRequest,
};
