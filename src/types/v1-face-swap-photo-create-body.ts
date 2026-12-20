import { zodTransform } from "make-api-request-js";
import * as z from "zod";

import {
  External$V1FaceSwapPhotoCreateBodyAssets,
  Schemas$V1FaceSwapPhotoCreateBodyAssets,
  V1FaceSwapPhotoCreateBodyAssets,
} from "./v1-face-swap-photo-create-body-assets";

/**
 * V1FaceSwapPhotoCreateBody
 */
export type V1FaceSwapPhotoCreateBody = {
  /**
   * Provide the assets for face swap photo
   */
  assets: V1FaceSwapPhotoCreateBodyAssets;
  /**
   * Give your image a custom name for easy identification.
   */
  name?: string | undefined;
  /**
   * 1k and higher require a paid account. Omit this field to keep the default resolution limit and flat rate.
   */
  resolution?: ("1k" | "2k" | "4k" | "640px") | undefined;
};

/**
 * @internal
 * V1FaceSwapPhotoCreateBody without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1FaceSwapPhotoCreateBody = {
  assets: External$V1FaceSwapPhotoCreateBodyAssets;
  name?: string | undefined;
  resolution?: ("1k" | "2k" | "4k" | "640px") | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1FaceSwapPhotoCreateBody
 */
const SchemaIn$V1FaceSwapPhotoCreateBody: z.ZodType<
  V1FaceSwapPhotoCreateBody, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    assets: Schemas$V1FaceSwapPhotoCreateBodyAssets.in,
    name: z.string().optional(),
    resolution: z.enum(["1k", "2k", "4k", "640px"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      name: "name",
      resolution: "resolution",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1FaceSwapPhotoCreateBody
 */
const SchemaOut$V1FaceSwapPhotoCreateBody: z.ZodType<
  External$V1FaceSwapPhotoCreateBody, // output type of this zod object
  z.ZodTypeDef,
  V1FaceSwapPhotoCreateBody // the object to be transformed
> = z
  .object({
    assets: Schemas$V1FaceSwapPhotoCreateBodyAssets.out,
    name: z.string().optional(),
    resolution: z.enum(["1k", "2k", "4k", "640px"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      name: "name",
      resolution: "resolution",
    });
  });

export const Schemas$V1FaceSwapPhotoCreateBody = {
  in: SchemaIn$V1FaceSwapPhotoCreateBody,
  out: SchemaOut$V1FaceSwapPhotoCreateBody,
};
