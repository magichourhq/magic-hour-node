import { zodTransform } from "make-api-request-js";
import * as z from "zod";

import {
  External$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem,
  Schemas$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem,
  V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem,
} from "./v1-face-swap-photo-create-body-assets-face-mappings-item";

/**
 * Provide the assets for face swap photo
 */
export type V1FaceSwapPhotoCreateBodyAssets = {
  /**
   * This is the array of face mappings used for multiple face swap. The value is required if `face_swap_mode` is `individual-faces`.
   */
  faceMappings?: V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem[] | undefined;
  /**
   * Choose how to swap faces:
   * - **all-faces** (recommended) — swap all detected faces using one replacement image
   * - **individual-faces** — specify exact mappings using `face_mappings`
   */
  faceSwapMode?: ("all-faces" | "individual-faces") | undefined;
  /**
   * This is the image from which the face is extracted. The value is required if `face_swap_mode` is `all-faces`.
   *
   * Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  sourceFilePath?: string | undefined;
  /**
   * This is the image where the face from the source image will be placed. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  targetFilePath: string;
};

/**
 * @internal
 * V1FaceSwapPhotoCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1FaceSwapPhotoCreateBodyAssets = {
  face_mappings?:
    | External$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem[]
    | undefined;
  face_swap_mode?: ("all-faces" | "individual-faces") | undefined;
  source_file_path?: string | undefined;
  target_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1FaceSwapPhotoCreateBodyAssets
 */
const SchemaIn$V1FaceSwapPhotoCreateBodyAssets: z.ZodType<
  V1FaceSwapPhotoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    face_mappings: z
      .array(Schemas$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem.in)
      .optional(),
    face_swap_mode: z.enum(["all-faces", "individual-faces"]).optional(),
    source_file_path: z.string().optional(),
    target_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      face_mappings: "faceMappings",
      face_swap_mode: "faceSwapMode",
      source_file_path: "sourceFilePath",
      target_file_path: "targetFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1FaceSwapPhotoCreateBodyAssets
 */
const SchemaOut$V1FaceSwapPhotoCreateBodyAssets: z.ZodType<
  External$V1FaceSwapPhotoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1FaceSwapPhotoCreateBodyAssets // the object to be transformed
> = z
  .object({
    faceMappings: z
      .array(Schemas$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem.out)
      .optional(),
    faceSwapMode: z.enum(["all-faces", "individual-faces"]).optional(),
    sourceFilePath: z.string().optional(),
    targetFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      faceMappings: "face_mappings",
      faceSwapMode: "face_swap_mode",
      sourceFilePath: "source_file_path",
      targetFilePath: "target_file_path",
    });
  });

export const Schemas$V1FaceSwapPhotoCreateBodyAssets = {
  in: SchemaIn$V1FaceSwapPhotoCreateBodyAssets,
  out: SchemaOut$V1FaceSwapPhotoCreateBodyAssets,
};
