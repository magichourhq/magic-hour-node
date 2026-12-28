import * as z from "zod";

import { zodTransform } from "magic-hour/core";

/**
 * V1TextToVideoCreateBodyStyle
 */
export type V1TextToVideoCreateBodyStyle = {
  /**
   * Describe the scene. For dialogue or narration, choose a model that supports audio and set `"audio": true` at the top level. The model determines the character limit.
   *
   * * **`gemini-omni-1.2`**: 10000 characters.
   * * **`happywan`**: 10000 characters.
   * * **`kling-2.6`**: 2500 characters.
   * * **`kling-3.0`**: 2500 characters.
   * * **`kling-4.0`**: 10000 characters.
   * * **`kling-4.5-preview`**: 16000 characters.
   * * **`ltx-2.5`**: 10000 characters.
   * * **`minimax-h3`**: 20000 characters.
   * * **`seedance-1.5`**: 10000 characters.
   * * **`seedance-2.0`**: 10000 characters.
   * * **`seedance-2.0-fast`**: 10000 characters.
   * * **`seedance-2.0-mini`**: 10000 characters.
   * * **`seedance-2.5`**: 10000 characters.
   * * **`veo3.1`**: 2500 characters.
   * * **`veo3.1-lite`**: 2500 characters.
   * * **`wan-2.2`**: 10000 characters.
   * * **`wan-3.0`**: 10000 characters.
   *
   * For `default`, the limit of the automatically selected model applies. Selection depends on your account's model access, resolution, and duration. Specify an explicit model to use a known prompt limit. Prompts exceeding the effective model's limit are rejected, not truncated.
   */
  prompt: string;
  /**
   * DEPRECATED: Please use `resolution` field instead. For backward compatibility:
   * * `quick` maps to 720p resolution
   * * `studio` maps to 1080p resolution
   *
   * This field will be removed in a future version. Use the `resolution` field to directly to specify the resolution.
   */
  qualityMode?: ("quick" | "studio") | undefined;
};

/**
 * @internal
 * V1TextToVideoCreateBodyStyle without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1TextToVideoCreateBodyStyle = {
  prompt: string;
  quality_mode?: ("quick" | "studio") | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1TextToVideoCreateBodyStyle
 */
const SchemaIn$V1TextToVideoCreateBodyStyle: z.ZodType<
  V1TextToVideoCreateBodyStyle, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    prompt: z.string(),
    quality_mode: z.enum(["quick", "studio"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      prompt: "prompt",
      quality_mode: "qualityMode",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1TextToVideoCreateBodyStyle
 */
const SchemaOut$V1TextToVideoCreateBodyStyle: z.ZodType<
  External$V1TextToVideoCreateBodyStyle, // output type of this zod object
  z.ZodTypeDef,
  V1TextToVideoCreateBodyStyle // the object to be transformed
> = z
  .object({
    prompt: z.string(),
    qualityMode: z.enum(["quick", "studio"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      prompt: "prompt",
      qualityMode: "quality_mode",
    });
  });

export const Schemas$V1TextToVideoCreateBodyStyle = {
  in: SchemaIn$V1TextToVideoCreateBodyStyle,
  out: SchemaOut$V1TextToVideoCreateBodyStyle,
};
