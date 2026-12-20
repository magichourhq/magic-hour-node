import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Source video and reference character image for the job.
 */
export type V1CharacterReplaceCreateBodyAssets = {
  /**
   * Reference character image used as the replacement or animation target. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  imageFilePath: string;
  /**
   * Source video containing the subject to replace or animate. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  videoFilePath: string;
};

/**
 * @internal
 * V1CharacterReplaceCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1CharacterReplaceCreateBodyAssets = {
  image_file_path: string;
  video_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1CharacterReplaceCreateBodyAssets
 */
const SchemaIn$V1CharacterReplaceCreateBodyAssets: z.ZodType<
  V1CharacterReplaceCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    image_file_path: z.string(),
    video_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      image_file_path: "imageFilePath",
      video_file_path: "videoFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1CharacterReplaceCreateBodyAssets
 */
const SchemaOut$V1CharacterReplaceCreateBodyAssets: z.ZodType<
  External$V1CharacterReplaceCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1CharacterReplaceCreateBodyAssets // the object to be transformed
> = z
  .object({
    imageFilePath: z.string(),
    videoFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      imageFilePath: "image_file_path",
      videoFilePath: "video_file_path",
    });
  });

export const Schemas$V1CharacterReplaceCreateBodyAssets = {
  in: SchemaIn$V1CharacterReplaceCreateBodyAssets,
  out: SchemaOut$V1CharacterReplaceCreateBodyAssets,
};
