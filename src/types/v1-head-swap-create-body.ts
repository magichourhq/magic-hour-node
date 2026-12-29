import * as z from "zod";

import { zodTransform } from "magic-hour/core";

import {
  External$V1HeadSwapCreateBodyAssets,
  Schemas$V1HeadSwapCreateBodyAssets,
  V1HeadSwapCreateBodyAssets,
} from "./v1-head-swap-create-body-assets";

/**
 * V1HeadSwapCreateBody
 */
export type V1HeadSwapCreateBody = {
  /**
   * Provide the body and head images for head swap
   */
  assets: V1HeadSwapCreateBodyAssets;
  /**
   * Deprecated: use `resolution`. Still accepted with Qwen Edit as a larger-dimension cap, limited by your plan (up to 2048px). Ignored when `resolution` is provided.
   */
  maxResolution?: number | undefined;
  /**
   * Give your image a custom name for easy identification.
   */
  name?: string | undefined;
  /**
   * Use `640px` or omit all size settings for Qwen Image 2.1. It keeps the body image's shape with a 640px long edge. In group photos it targets the largest detected person, and other people may also change. `1k` and `2k` use Qwen Edit and require a paid account.
   */
  resolution?: ("1k" | "2k" | "640px") | undefined;
};

/**
 * @internal
 * V1HeadSwapCreateBody without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1HeadSwapCreateBody = {
  assets: External$V1HeadSwapCreateBodyAssets;
  max_resolution?: number | undefined;
  name?: string | undefined;
  resolution?: ("1k" | "2k" | "640px") | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1HeadSwapCreateBody
 */
const SchemaIn$V1HeadSwapCreateBody: z.ZodType<
  V1HeadSwapCreateBody, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    assets: Schemas$V1HeadSwapCreateBodyAssets.in,
    max_resolution: z.number().int().optional(),
    name: z.string().optional(),
    resolution: z.enum(["1k", "2k", "640px"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      max_resolution: "maxResolution",
      name: "name",
      resolution: "resolution",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1HeadSwapCreateBody
 */
const SchemaOut$V1HeadSwapCreateBody: z.ZodType<
  External$V1HeadSwapCreateBody, // output type of this zod object
  z.ZodTypeDef,
  V1HeadSwapCreateBody // the object to be transformed
> = z
  .object({
    assets: Schemas$V1HeadSwapCreateBodyAssets.out,
    maxResolution: z.number().int().optional(),
    name: z.string().optional(),
    resolution: z.enum(["1k", "2k", "640px"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      maxResolution: "max_resolution",
      name: "name",
      resolution: "resolution",
    });
  });

export const Schemas$V1HeadSwapCreateBody = {
  in: SchemaIn$V1HeadSwapCreateBody,
  out: SchemaOut$V1HeadSwapCreateBody,
};
