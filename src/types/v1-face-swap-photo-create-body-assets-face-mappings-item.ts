import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem
 */
export type V1FaceSwapPhotoCreateBodyAssetsFaceMappingsItem = {
  /**
   * The face image that will be used to replace the face in the `original_face`. This value is either
   * - a direct URL to the file. The URL path must end in a supported file extension.
   * - `file_path` field from the response of the [upload urls API](https://docs.magichour.ai/api-reference/files/generate-asset-upload-urls).
   *
   * See the [file upload guide](https://docs.magichour.ai/api-reference/files/generate-asset-upload-urls#input-file) for details.
   *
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
