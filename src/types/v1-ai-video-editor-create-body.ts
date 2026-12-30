import * as z from "zod";

import { zodTransform } from "magic-hour/core";

import {
  External$V1AiVideoEditorCreateBodyAssets,
  Schemas$V1AiVideoEditorCreateBodyAssets,
  V1AiVideoEditorCreateBodyAssets,
} from "./v1-ai-video-editor-create-body-assets";
import {
  External$V1AiVideoEditorCreateBodyReferencesItem,
  Schemas$V1AiVideoEditorCreateBodyReferencesItem,
  V1AiVideoEditorCreateBodyReferencesItem,
} from "./v1-ai-video-editor-create-body-references-item";
import {
  External$V1AiVideoEditorCreateBodyStyle,
  Schemas$V1AiVideoEditorCreateBodyStyle,
  V1AiVideoEditorCreateBodyStyle,
} from "./v1-ai-video-editor-create-body-style";

/**
 * V1AiVideoEditorCreateBody
 */
export type V1AiVideoEditorCreateBody = {
  /**
   * Provide the assets for video editing.
   */
  assets: V1AiVideoEditorCreateBodyAssets;
  /**
   * End time of your clip in seconds. Must be greater than `start_seconds`. Allowed duration depends on model: `gemini-omni-1.2`: 3-15s, `wan-3.0`: 2-15s, `happywan`: 2-44s, `ltx-2.5`: 0.5-60s (30s at 1080p), `kling-4.0`: 3-30s.
   */
  endSeconds: number;
  /**
   * Defaults to `gemini-omni-1.2` with a paid plan, a qualifying credit pack purchase or a successful Auto Reload. Otherwise, the default is `ltx-2.5`.
   *
   * * `gemini-omni-1.2`: Best for precise clips up to 15s, references, and high-resolution output. Requires Creator-level model access or higher.
   * * `wan-3.0`: High-quality video with native audio, long clips, and end-frame control. Requires Creator-level model access or higher.
   * * `happywan`: Clips up to 45 seconds with native audio and end-frame control. Requires Creator-level model access or higher.
   * * `ltx-2.5`: Fastest for general scenes, long clips, audio, and rapid iteration.
   * * `kling-4.0`: Create cinematic videos with image and video references and optional audio. Requires Creator-level model access or higher.
   */
  model?:
    | (
        | "gemini-omni"
        | "gemini-omni-1.1"
        | "gemini-omni-1.2"
        | "happywan"
        | "kling-4.0"
        | "ltx-2.3"
        | "ltx-2.5"
        | "wan-3.0"
      )
    | undefined;
  /**
   * Give your video a custom name for easy identification.
   */
  name?: string | undefined;
  /**
   * Name references without @ and refer to them as @name in style.prompt. Names must be unique, ignoring case. Maximum 10 references total. Omit for no references.
   *
   * Reference images for gemini-omni-1.2, wan-3.0, happywan, kling-4.0.
   */
  references?: V1AiVideoEditorCreateBodyReferencesItem[] | undefined;
  /**
   * Defaults to `720p` with a paid plan, a qualifying credit pack purchase or a successful Auto Reload. Otherwise, the default is `480p`. If that resolution is unavailable for the selected model, the API uses the lowest resolution available to your account for that model. Supported per model: `gemini-omni-1.2`: 360p, 720p, 1080p, 4k; `wan-3.0`: 480p, 720p, 1080p; `happywan`: 480p, 720p, 1080p; `ltx-2.5`: 480p, 720p, 1080p; `kling-4.0`: 720p, 1080p.
   */
  resolution?: ("1080p" | "360p" | "480p" | "4k" | "720p") | undefined;
  /**
   * Start time of your clip (seconds). Must be ≥ 0.
   */
  startSeconds?: number | undefined;
  style: V1AiVideoEditorCreateBodyStyle;
};

/**
 * @internal
 * V1AiVideoEditorCreateBody without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AiVideoEditorCreateBody = {
  assets: External$V1AiVideoEditorCreateBodyAssets;
  end_seconds: number;
  model?:
    | (
        | "gemini-omni"
        | "gemini-omni-1.1"
        | "gemini-omni-1.2"
        | "happywan"
        | "kling-4.0"
        | "ltx-2.3"
        | "ltx-2.5"
        | "wan-3.0"
      )
    | undefined;
  name?: string | undefined;
  references?: External$V1AiVideoEditorCreateBodyReferencesItem[] | undefined;
  resolution?: ("1080p" | "360p" | "480p" | "4k" | "720p") | undefined;
  start_seconds?: number | undefined;
  style: External$V1AiVideoEditorCreateBodyStyle;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AiVideoEditorCreateBody
 */
const SchemaIn$V1AiVideoEditorCreateBody: z.ZodType<
  V1AiVideoEditorCreateBody, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    assets: Schemas$V1AiVideoEditorCreateBodyAssets.in,
    end_seconds: z.number(),
    model: z
      .enum([
        "gemini-omni",
        "gemini-omni-1.1",
        "gemini-omni-1.2",
        "happywan",
        "kling-4.0",
        "ltx-2.3",
        "ltx-2.5",
        "wan-3.0",
      ])
      .optional(),
    name: z.string().optional(),
    references: z
      .array(Schemas$V1AiVideoEditorCreateBodyReferencesItem.in)
      .optional(),
    resolution: z.enum(["1080p", "360p", "480p", "4k", "720p"]).optional(),
    start_seconds: z.number().optional(),
    style: Schemas$V1AiVideoEditorCreateBodyStyle.in,
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      end_seconds: "endSeconds",
      model: "model",
      name: "name",
      references: "references",
      resolution: "resolution",
      start_seconds: "startSeconds",
      style: "style",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AiVideoEditorCreateBody
 */
const SchemaOut$V1AiVideoEditorCreateBody: z.ZodType<
  External$V1AiVideoEditorCreateBody, // output type of this zod object
  z.ZodTypeDef,
  V1AiVideoEditorCreateBody // the object to be transformed
> = z
  .object({
    assets: Schemas$V1AiVideoEditorCreateBodyAssets.out,
    endSeconds: z.number(),
    model: z
      .enum([
        "gemini-omni",
        "gemini-omni-1.1",
        "gemini-omni-1.2",
        "happywan",
        "kling-4.0",
        "ltx-2.3",
        "ltx-2.5",
        "wan-3.0",
      ])
      .optional(),
    name: z.string().optional(),
    references: z
      .array(Schemas$V1AiVideoEditorCreateBodyReferencesItem.out)
      .optional(),
    resolution: z.enum(["1080p", "360p", "480p", "4k", "720p"]).optional(),
    startSeconds: z.number().optional(),
    style: Schemas$V1AiVideoEditorCreateBodyStyle.out,
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      endSeconds: "end_seconds",
      model: "model",
      name: "name",
      references: "references",
      resolution: "resolution",
      startSeconds: "start_seconds",
      style: "style",
    });
  });

export const Schemas$V1AiVideoEditorCreateBody = {
  in: SchemaIn$V1AiVideoEditorCreateBody,
  out: SchemaOut$V1AiVideoEditorCreateBody,
};
