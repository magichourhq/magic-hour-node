import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for image-to-video.
 */
export type V1ImageToVideoCreateBodyAssets = {
  /**
   * The image to use as the last frame of the video.
   *
   * * **`gemini-omni-1.2`**: Supports 360p, 720p, 1080p, 4k. Requires a duration of 10 seconds or less.
   * * **`happywan`**: Supports 480p, 720p, 1080p.
   * * **`kling-2.6`**: Supports 1080p.
   * * **`kling-3.0`**: Supports 720p, 1080p, 4k.
   * * **`kling-4.0`**: Supports 720p, 1080p.
   * * **`kling-4.5-preview`**: Supports 480p, 1080p.
   * * **`ltx-2.5`**: Supports 480p, 720p, 1080p.
   * * **`minimax-h3`**: Supports 480p, 720p, 1080p.
   * * **`seedance-1.5`**: Supports 480p, 720p, 1080p.
   * * **`seedance-2.0`**: Supports 480p, 720p, 1080p, 4k.
   * * **`seedance-2.0-fast`**: Supports 480p, 720p.
   * * **`seedance-2.0-mini`**: Not supported
   * * **`seedance-2.5`**: Supports 480p, 720p, 1080p, 4k.
   * * **`veo3.1`**: Supports 720p, 1080p. Requires a duration of 8 seconds or less.
   * * **`veo3.1-lite`**: Supports 720p, 1080p. Requires a duration of 8 seconds or less.
   * * **`wan-2.2`**: Not supported
   * * **`wan-3.0`**: Supports 480p, 720p, 1080p.
   *
   * Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  endImageFilePath?: string | undefined;
  /**
   * The path of the image file. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  imageFilePath: string;
};

/**
 * @internal
 * V1ImageToVideoCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1ImageToVideoCreateBodyAssets = {
  end_image_file_path?: string | undefined;
  image_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1ImageToVideoCreateBodyAssets
 */
const SchemaIn$V1ImageToVideoCreateBodyAssets: z.ZodType<
  V1ImageToVideoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    end_image_file_path: z.string().optional(),
    image_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      end_image_file_path: "endImageFilePath",
      image_file_path: "imageFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1ImageToVideoCreateBodyAssets
 */
const SchemaOut$V1ImageToVideoCreateBodyAssets: z.ZodType<
  External$V1ImageToVideoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1ImageToVideoCreateBodyAssets // the object to be transformed
> = z
  .object({
    endImageFilePath: z.string().optional(),
    imageFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      endImageFilePath: "end_image_file_path",
      imageFilePath: "image_file_path",
    });
  });

export const Schemas$V1ImageToVideoCreateBodyAssets = {
  in: SchemaIn$V1ImageToVideoCreateBodyAssets,
  out: SchemaOut$V1ImageToVideoCreateBodyAssets,
};
