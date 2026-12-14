import { zodTransform } from "make-api-request-js";
import * as z from "zod";

import {
  External$V1VideoImportCreateBodyAssets,
  Schemas$V1VideoImportCreateBodyAssets,
  V1VideoImportCreateBodyAssets,
} from "./v1-video-import-create-body-assets";

/**
 * V1VideoImportCreateBody
 */
export type V1VideoImportCreateBody = {
  assets: V1VideoImportCreateBodyAssets;
  /**
   * End time of your clip (seconds). Must be greater than start_seconds.
   */
  endSeconds: number;
  /**
   * Give your video a custom name for easy identification.
   */
  name?: string | undefined;
};

/**
 * @internal
 * V1VideoImportCreateBody without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1VideoImportCreateBody = {
  assets: External$V1VideoImportCreateBodyAssets;
  end_seconds: number;
  name?: string | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1VideoImportCreateBody
 */
const SchemaIn$V1VideoImportCreateBody: z.ZodType<
  V1VideoImportCreateBody, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    assets: Schemas$V1VideoImportCreateBodyAssets.in,
    end_seconds: z.number(),
    name: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      end_seconds: "endSeconds",
      name: "name",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1VideoImportCreateBody
 */
const SchemaOut$V1VideoImportCreateBody: z.ZodType<
  External$V1VideoImportCreateBody, // output type of this zod object
  z.ZodTypeDef,
  V1VideoImportCreateBody // the object to be transformed
> = z
  .object({
    assets: Schemas$V1VideoImportCreateBodyAssets.out,
    endSeconds: z.number(),
    name: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      endSeconds: "end_seconds",
      name: "name",
    });
  });

export const Schemas$V1VideoImportCreateBody = {
  in: SchemaIn$V1VideoImportCreateBody,
  out: SchemaOut$V1VideoImportCreateBody,
};
