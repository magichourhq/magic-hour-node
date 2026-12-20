import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for video editing.
 */
export type V1AiVideoEditorCreateBodyAssets = {
  /**
   * The video to edit. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  videoFilePath: string;
};

/**
 * @internal
 * V1AiVideoEditorCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AiVideoEditorCreateBodyAssets = {
  video_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AiVideoEditorCreateBodyAssets
 */
const SchemaIn$V1AiVideoEditorCreateBodyAssets: z.ZodType<
  V1AiVideoEditorCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    video_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      video_file_path: "videoFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AiVideoEditorCreateBodyAssets
 */
const SchemaOut$V1AiVideoEditorCreateBodyAssets: z.ZodType<
  External$V1AiVideoEditorCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1AiVideoEditorCreateBodyAssets // the object to be transformed
> = z
  .object({
    videoFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      videoFilePath: "video_file_path",
    });
  });

export const Schemas$V1AiVideoEditorCreateBodyAssets = {
  in: SchemaIn$V1AiVideoEditorCreateBodyAssets,
  out: SchemaOut$V1AiVideoEditorCreateBodyAssets,
};
