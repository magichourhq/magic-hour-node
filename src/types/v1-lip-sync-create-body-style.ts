import * as z from "zod";

import { zodTransform } from "magic-hour/core";

/**
 * Attributes used to dictate the style of the output
 */
export type V1LipSyncCreateBodyStyle = {
  /**
   * Choose a lip sync mode. Pricing is per started second at the selected resolution.
   * * `lite` - Fast lip sync - best for simple videos. Costs 25 credits per second at 480p.
   * * `standard` - Natural, accurate lip sync - best for most creators. Requires visible mouth movement in the opening seconds of the input video. Costs 25 credits per second at 480p.
   * * `pro` - Premium fidelity with enhanced detail - best for professionals. Requires visible mouth movement in the opening seconds of the input video. Costs 50 credits per second at 480p. Requires a paid plan, a qualifying credit pack purchase or a successful Auto Reload.
   *
   * If your source is a still image, including a still image saved as a static video, use [AI Talking Photo](https://docs.magichour.ai/api-reference/video-projects/ai-talking-photo) with the original image and your audio instead.
   */
  generationMode?: ("lite" | "pro" | "standard") | undefined;
};

/**
 * @internal
 * V1LipSyncCreateBodyStyle without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1LipSyncCreateBodyStyle = {
  generation_mode?: ("lite" | "pro" | "standard") | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1LipSyncCreateBodyStyle
 */
const SchemaIn$V1LipSyncCreateBodyStyle: z.ZodType<
  V1LipSyncCreateBodyStyle, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    generation_mode: z.enum(["lite", "pro", "standard"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      generation_mode: "generationMode",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1LipSyncCreateBodyStyle
 */
const SchemaOut$V1LipSyncCreateBodyStyle: z.ZodType<
  External$V1LipSyncCreateBodyStyle, // output type of this zod object
  z.ZodTypeDef,
  V1LipSyncCreateBodyStyle // the object to be transformed
> = z
  .object({
    generationMode: z.enum(["lite", "pro", "standard"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      generationMode: "generation_mode",
    });
  });

export const Schemas$V1LipSyncCreateBodyStyle = {
  in: SchemaIn$V1LipSyncCreateBodyStyle,
  out: SchemaOut$V1LipSyncCreateBodyStyle,
};
