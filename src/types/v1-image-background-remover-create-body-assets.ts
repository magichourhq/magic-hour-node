import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for background removal
 */
export type V1ImageBackgroundRemoverCreateBodyAssets = {
  /**
   * The image used as the new background for the image_file_path. This image will be resized to match the image in image_file_path. Please make sure the resolution between the images are similar.
   *
   * Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  backgroundImageFilePath?: string | undefined;
  /**
   * The image to remove the background. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  imageFilePath: string;
};

/**
 * @internal
 * V1ImageBackgroundRemoverCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1ImageBackgroundRemoverCreateBodyAssets = {
  background_image_file_path?: string | undefined;
  image_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1ImageBackgroundRemoverCreateBodyAssets
 */
const SchemaIn$V1ImageBackgroundRemoverCreateBodyAssets: z.ZodType<
  V1ImageBackgroundRemoverCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    background_image_file_path: z.string().optional(),
    image_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      background_image_file_path: "backgroundImageFilePath",
      image_file_path: "imageFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1ImageBackgroundRemoverCreateBodyAssets
 */
const SchemaOut$V1ImageBackgroundRemoverCreateBodyAssets: z.ZodType<
  External$V1ImageBackgroundRemoverCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1ImageBackgroundRemoverCreateBodyAssets // the object to be transformed
> = z
  .object({
    backgroundImageFilePath: z.string().optional(),
    imageFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      backgroundImageFilePath: "background_image_file_path",
      imageFilePath: "image_file_path",
    });
  });

export const Schemas$V1ImageBackgroundRemoverCreateBodyAssets = {
  in: SchemaIn$V1ImageBackgroundRemoverCreateBodyAssets,
  out: SchemaOut$V1ImageBackgroundRemoverCreateBodyAssets,
};
