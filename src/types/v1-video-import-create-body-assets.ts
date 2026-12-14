import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * V1VideoImportCreateBodyAssets
 */
export type V1VideoImportCreateBodyAssets = {
  /**
   * Poster image shown for the video. The file_path returned by the upload urls API.
   */
  imageFilePath: string;
  /**
   * Video to import. The file_path returned by the upload urls API.
   */
  videoFilePath: string;
};

/**
 * @internal
 * V1VideoImportCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1VideoImportCreateBodyAssets = {
  image_file_path: string;
  video_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1VideoImportCreateBodyAssets
 */
const SchemaIn$V1VideoImportCreateBodyAssets: z.ZodType<
  V1VideoImportCreateBodyAssets, // output type of this zod object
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
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1VideoImportCreateBodyAssets
 */
const SchemaOut$V1VideoImportCreateBodyAssets: z.ZodType<
  External$V1VideoImportCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1VideoImportCreateBodyAssets // the object to be transformed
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

export const Schemas$V1VideoImportCreateBodyAssets = {
  in: SchemaIn$V1VideoImportCreateBodyAssets,
  out: SchemaOut$V1VideoImportCreateBodyAssets,
};
