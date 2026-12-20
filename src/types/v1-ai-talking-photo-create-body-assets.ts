import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for creating a talking photo
 */
export type V1AiTalkingPhotoCreateBodyAssets = {
  /**
   * The audio file to sync with the image. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  audioFilePath: string;
  /**
   * The source image to animate. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  imageFilePath: string;
};

/**
 * @internal
 * V1AiTalkingPhotoCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AiTalkingPhotoCreateBodyAssets = {
  audio_file_path: string;
  image_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AiTalkingPhotoCreateBodyAssets
 */
const SchemaIn$V1AiTalkingPhotoCreateBodyAssets: z.ZodType<
  V1AiTalkingPhotoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    audio_file_path: z.string(),
    image_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      audio_file_path: "audioFilePath",
      image_file_path: "imageFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AiTalkingPhotoCreateBodyAssets
 */
const SchemaOut$V1AiTalkingPhotoCreateBodyAssets: z.ZodType<
  External$V1AiTalkingPhotoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1AiTalkingPhotoCreateBodyAssets // the object to be transformed
> = z
  .object({
    audioFilePath: z.string(),
    imageFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      audioFilePath: "audio_file_path",
      imageFilePath: "image_file_path",
    });
  });

export const Schemas$V1AiTalkingPhotoCreateBodyAssets = {
  in: SchemaIn$V1AiTalkingPhotoCreateBodyAssets,
  out: SchemaOut$V1AiTalkingPhotoCreateBodyAssets,
};
