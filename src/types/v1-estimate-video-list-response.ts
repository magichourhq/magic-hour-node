import * as z from "zod";

import { zodTransform } from "magic-hour/core";

/**
 * Success
 */
export type V1EstimateVideoListResponse = {
  /**
   * Credits a create request with these fields charges.
   */
  estimatedCredits: number;
  /**
   * Model used for `estimated_credits`. Only returned for `image-to-video` and `text-to-video`.
   */
  model?: string | undefined;
  /**
   * Resolution used for `estimated_credits`. Only returned for `image-to-video` and `text-to-video`.
   */
  resolution?: string | undefined;
};

/**
 * @internal
 * V1EstimateVideoListResponse without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1EstimateVideoListResponse = {
  estimated_credits: number;
  model?: string | undefined;
  resolution?: string | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1EstimateVideoListResponse
 */
const SchemaIn$V1EstimateVideoListResponse: z.ZodType<
  V1EstimateVideoListResponse, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    estimated_credits: z.number().int(),
    model: z.string().optional(),
    resolution: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      estimated_credits: "estimatedCredits",
      model: "model",
      resolution: "resolution",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1EstimateVideoListResponse
 */
const SchemaOut$V1EstimateVideoListResponse: z.ZodType<
  External$V1EstimateVideoListResponse, // output type of this zod object
  z.ZodTypeDef,
  V1EstimateVideoListResponse // the object to be transformed
> = z
  .object({
    estimatedCredits: z.number().int(),
    model: z.string().optional(),
    resolution: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      estimatedCredits: "estimated_credits",
      model: "model",
      resolution: "resolution",
    });
  });

export const Schemas$V1EstimateVideoListResponse = {
  in: SchemaIn$V1EstimateVideoListResponse,
  out: SchemaOut$V1EstimateVideoListResponse,
};
