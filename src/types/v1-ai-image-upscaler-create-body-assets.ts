import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for upscaling
 */
export type V1AiImageUpscalerCreateBodyAssets = {
  /**
   * The image to upscale, up to 4096 pixels on each side. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  imageFilePath: string;
};

/**
 * @internal
 * V1AiImageUpscalerCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AiImageUpscalerCreateBodyAssets = {
  image_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AiImageUpscalerCreateBodyAssets
 */
const SchemaIn$V1AiImageUpscalerCreateBodyAssets: z.ZodType<
  V1AiImageUpscalerCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    image_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      image_file_path: "imageFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AiImageUpscalerCreateBodyAssets
 */
const SchemaOut$V1AiImageUpscalerCreateBodyAssets: z.ZodType<
  External$V1AiImageUpscalerCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1AiImageUpscalerCreateBodyAssets // the object to be transformed
> = z
  .object({
    imageFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      imageFilePath: "image_file_path",
    });
  });

export const Schemas$V1AiImageUpscalerCreateBodyAssets = {
  in: SchemaIn$V1AiImageUpscalerCreateBodyAssets,
  out: SchemaOut$V1AiImageUpscalerCreateBodyAssets,
};
