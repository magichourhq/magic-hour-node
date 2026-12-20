import { zodTransform } from "make-api-request-js";
import * as z from "zod";

import {
  External$V1AiImageUpscalerCreateBodyAssets,
  Schemas$V1AiImageUpscalerCreateBodyAssets,
  V1AiImageUpscalerCreateBodyAssets,
} from "magic-hour/types/v1-ai-image-upscaler-create-body-assets";
import {
  External$V1AiImageUpscalerCreateBodyStyle,
  Schemas$V1AiImageUpscalerCreateBodyStyle,
  V1AiImageUpscalerCreateBodyStyle,
} from "magic-hour/types/v1-ai-image-upscaler-create-body-style";

/**
 * CreateRequest
 */
export type CreateRequest = {
  /**
   * Provide the assets for upscaling
   */
  assets: V1AiImageUpscalerCreateBodyAssets;
  /**
   * Give your image a custom name for easy identification.
   */
  name?: string | undefined;
  /**
   * Set the scale factor to 2 or 4. On Free, use 2 unless you've bought a qualifying credit pack or completed an Auto Reload. Either purchase unlocks 4x upscaling. Creator, Pro, and Business support both scale factors.
   */
  scaleFactor: number;
  /**
   * Style settings for the upscale. Use `mode` (`"preserve"`, `"balanced"`, or `"creative"`). Defaults to `"balanced"`.
   */
  style?: V1AiImageUpscalerCreateBodyStyle | undefined;
};

/**
 * @internal
 * CreateRequest without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$CreateRequest = {
  assets: External$V1AiImageUpscalerCreateBodyAssets;
  name?: string | undefined;
  scale_factor: number;
  style?: External$V1AiImageUpscalerCreateBodyStyle | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object CreateRequest
 */
const SchemaIn$CreateRequest: z.ZodType<
  CreateRequest, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    assets: Schemas$V1AiImageUpscalerCreateBodyAssets.in,
    name: z.string().optional(),
    scale_factor: z.number(),
    style: Schemas$V1AiImageUpscalerCreateBodyStyle.in.optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      name: "name",
      scale_factor: "scaleFactor",
      style: "style",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$CreateRequest
 */
const SchemaOut$CreateRequest: z.ZodType<
  External$CreateRequest, // output type of this zod object
  z.ZodTypeDef,
  CreateRequest // the object to be transformed
> = z
  .object({
    assets: Schemas$V1AiImageUpscalerCreateBodyAssets.out,
    name: z.string().optional(),
    scaleFactor: z.number(),
    style: Schemas$V1AiImageUpscalerCreateBodyStyle.out.optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      name: "name",
      scaleFactor: "scale_factor",
      style: "style",
    });
  });

export const Schemas$CreateRequest = {
  in: SchemaIn$CreateRequest,
  out: SchemaOut$CreateRequest,
};
