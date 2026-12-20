import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for face editor
 */
export type V1AiFaceEditorCreateBodyAssets = {
  /**
   * This is the image whose face will be edited. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  imageFilePath: string;
};

/**
 * @internal
 * V1AiFaceEditorCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AiFaceEditorCreateBodyAssets = {
  image_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AiFaceEditorCreateBodyAssets
 */
const SchemaIn$V1AiFaceEditorCreateBodyAssets: z.ZodType<
  V1AiFaceEditorCreateBodyAssets, // output type of this zod object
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
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AiFaceEditorCreateBodyAssets
 */
const SchemaOut$V1AiFaceEditorCreateBodyAssets: z.ZodType<
  External$V1AiFaceEditorCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1AiFaceEditorCreateBodyAssets // the object to be transformed
> = z
  .object({
    imageFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      imageFilePath: "image_file_path",
    });
  });

export const Schemas$V1AiFaceEditorCreateBodyAssets = {
  in: SchemaIn$V1AiFaceEditorCreateBodyAssets,
  out: SchemaOut$V1AiFaceEditorCreateBodyAssets,
};
