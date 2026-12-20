import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem
 */
export type V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem = {
  /**
   * The face image that will be used to replace the face in the `original_face`. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  newFace: string;
  /**
   * Use the exact face `path` returned by [Get face detection details](https://docs.magichour.ai/api-reference/files/get-face-detection-details) for the target image or video.
   */
  originalFace: string;
};

/**
 * @internal
 * V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem = {
  new_face: string;
  original_face: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem
 */
const SchemaIn$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem: z.ZodType<
  V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    new_face: z.string(),
    original_face: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      new_face: "newFace",
      original_face: "originalFace",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem
 */
const SchemaOut$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem: z.ZodType<
  External$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem, // output type of this zod object
  z.ZodTypeDef,
  V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem // the object to be transformed
> = z
  .object({
    newFace: z.string(),
    originalFace: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      newFace: "new_face",
      originalFace: "original_face",
    });
  });

export const Schemas$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem = {
  in: SchemaIn$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem,
  out: SchemaOut$V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem,
};
