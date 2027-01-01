import * as z from "zod";

import { zodTransform } from "magic-hour/core";

import {
  External$V1AiImageGeneratorCreateBodyStyle,
  Schemas$V1AiImageGeneratorCreateBodyStyle,
  V1AiImageGeneratorCreateBodyStyle,
} from "./v1-ai-image-generator-create-body-style";

/**
 * V1AiImageGeneratorCreateBody
 */
export type V1AiImageGeneratorCreateBody = {
  /**
   * The aspect ratio of the output image(s). If not specified, defaults to `1:1` (square).
   */
  aspectRatio?: ("16:9" | "1:1" | "9:16") | undefined;
  /**
   * Number of images to generate. Maximum varies by model.
   */
  imageCount: number;
  /**
   * The AI model to use for image generation. Each model has different capabilities and costs.
   *
   * **Models:**
   * - `default` - Use the model we recommend, which will change over time. This is recommended unless you need a specific model. This is the default behavior.
   * - `flux-2-klein` - from 5 credits/image
   *   - Supported resolutions: 640px, 1k, 2k
   *   - Available for tiers: free, creator, pro, business
   *   - Image count allowed: 1
   * - `flux-3-klein` - from 5 credits/image
   *   - Supported resolutions: 640px, 1k, 2k
   *   - Available for tiers: free, creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `flux-schnell` - from 5 credits/image
   *   - Supported resolutions: 640px, 1k, 2k
   *   - Available for tiers: free, creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `gpt-image-2` - from 50 credits/image
   *   - Supported resolutions: 640px, 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `gpt-image-2.5-flare` - from 100 credits/image
   *   - Supported resolutions: 640px, 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `gpt-image-2.6-sunburst` - from 100 credits/image
   *   - Supported resolutions: 1k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `krea-2` - from 10 credits/image
   *   - Supported resolutions: 640px, 1k
   *   - Available for tiers: free, creator, pro, business
   *   - Image count allowed: 1
   * - `mai-image-2.7` - from 75 credits/image
   *   - Supported resolutions: 1k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `mai-image-2.7-flash` - from 25 credits/image
   *   - Supported resolutions: 1k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `nano-banana` - from 50 credits/image
   *   - Supported resolutions: 640px, 1k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `nano-banana-2` - from 100 credits/image
   *   - Supported resolutions: 640px, 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 4, 9, 16
   * - `nano-banana-2-lite` - from 50 credits/image
   *   - Supported resolutions: 640px, 1k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `nano-banana-2.1` - from 50 credits/image
   *   - Supported resolutions: 640px, 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 4, 9, 16
   * - `nano-banana-3` - from 50 credits/image
   *   - Supported resolutions: 640px, 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 4, 9, 16
   * - `nano-banana-pro` - from 150 credits/image
   *   - Supported resolutions: 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 4, 9, 16
   * - `qwen-image-2.1` - from 10 credits/image
   *   - Supported resolutions: 640px, 1k, 2k
   *   - Available for tiers: free, creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `seedream-v4` - from 40 credits/image
   *   - Supported resolutions: 640px, 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `seedream-v4.5` - from 50 credits/image
   *   - Supported resolutions: 640px, 1k, 2k, 4k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `seedream-v5-flash` - from 30 credits/image
   *   - Supported resolutions: 640px, 1k, 2k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `seedream-v5-pro` - from 75 credits/image
   *   - Supported resolutions: 640px, 1k, 2k
   *   - Available for tiers: creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   * - `z-image-turbo` - from 5 credits/image
   *   - Supported resolutions: 640px, 1k, 2k
   *   - Available for tiers: free, creator, pro, business
   *   - Image count allowed: 1, 2, 3, 4
   *
   * **Deprecated Enum Values:**
   * - `seedream` - Use `seedream-v4` instead.
   *
   */
  model?:
    | (
        | "default"
        | "flux-2-klein"
        | "flux-3-klein"
        | "flux-schnell"
        | "gpt-image-2"
        | "gpt-image-2.5-flare"
        | "gpt-image-2.6-sunburst"
        | "krea-2"
        | "mai-image-2.7"
        | "mai-image-2.7-flash"
        | "nano-banana"
        | "nano-banana-2"
        | "nano-banana-2-lite"
        | "nano-banana-2.1"
        | "nano-banana-3"
        | "nano-banana-pro"
        | "qwen-image-2.1"
        | "seedream"
        | "seedream-v4"
        | "seedream-v4.5"
        | "seedream-v5-flash"
        | "seedream-v5-pro"
        | "z-image-turbo"
      )
    | undefined;
  /**
   * Give your image a custom name for easy identification.
   */
  name?: string | undefined;
  /**
   * DEPRECATED: Use `aspect_ratio` instead.
   *
   * The orientation of the output image(s). `aspect_ratio` takes precedence when `orientation` if both are provided.
   */
  orientation?: ("landscape" | "portrait" | "square") | undefined;
  /**
   * Maximum resolution (longest edge) for the output image.
   *
   * **Options:**
   * - `640px` — up to 640px
   * - `1k` — up to 1024px
   * - `2k` — up to 2048px
   * - `4k` — up to 4096px
   * - `auto` — **Deprecated.** Mapped server-side from your subscription tier to the best matching resolution the model supports
   *
   * **Per-model support:**
   * - `flux-2-klein` - 640px, 1k, 2k
   * - `flux-3-klein` - 640px, 1k, 2k
   * - `flux-schnell` - 640px, 1k, 2k
   * - `gpt-image-2` - 640px, 1k, 2k, 4k
   * - `gpt-image-2.5-flare` - 640px, 1k, 2k, 4k
   * - `gpt-image-2.6-sunburst` - 1k
   * - `krea-2` - 640px, 1k
   * - `mai-image-2.7` - 1k
   * - `mai-image-2.7-flash` - 1k
   * - `nano-banana` - 640px, 1k
   * - `nano-banana-2` - 640px, 1k, 2k, 4k
   * - `nano-banana-2-lite` - 640px, 1k
   * - `nano-banana-2.1` - 640px, 1k, 2k, 4k
   * - `nano-banana-3` - 640px, 1k, 2k, 4k
   * - `nano-banana-pro` - 1k, 2k, 4k
   * - `qwen-image-2.1` - 640px, 1k, 2k
   * - `seedream-v4` - 640px, 1k, 2k, 4k
   * - `seedream-v4.5` - 640px, 1k, 2k, 4k
   * - `seedream-v5-flash` - 640px, 1k, 2k
   * - `seedream-v5-pro` - 640px, 1k, 2k
   * - `z-image-turbo` - 640px, 1k, 2k
   *
   * Note: Resolution availability depends on the model and your subscription tier.
   */
  resolution?: ("1k" | "2k" | "4k" | "640px" | "auto") | undefined;
  /**
   * The art style to use for image generation.
   */
  style: V1AiImageGeneratorCreateBodyStyle;
};

/**
 * @internal
 * V1AiImageGeneratorCreateBody without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AiImageGeneratorCreateBody = {
  aspect_ratio?: ("16:9" | "1:1" | "9:16") | undefined;
  image_count: number;
  model?:
    | (
        | "default"
        | "flux-2-klein"
        | "flux-3-klein"
        | "flux-schnell"
        | "gpt-image-2"
        | "gpt-image-2.5-flare"
        | "gpt-image-2.6-sunburst"
        | "krea-2"
        | "mai-image-2.7"
        | "mai-image-2.7-flash"
        | "nano-banana"
        | "nano-banana-2"
        | "nano-banana-2-lite"
        | "nano-banana-2.1"
        | "nano-banana-3"
        | "nano-banana-pro"
        | "qwen-image-2.1"
        | "seedream"
        | "seedream-v4"
        | "seedream-v4.5"
        | "seedream-v5-flash"
        | "seedream-v5-pro"
        | "z-image-turbo"
      )
    | undefined;
  name?: string | undefined;
  orientation?: ("landscape" | "portrait" | "square") | undefined;
  resolution?: ("1k" | "2k" | "4k" | "640px" | "auto") | undefined;
  style: External$V1AiImageGeneratorCreateBodyStyle;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AiImageGeneratorCreateBody
 */
const SchemaIn$V1AiImageGeneratorCreateBody: z.ZodType<
  V1AiImageGeneratorCreateBody, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    aspect_ratio: z.enum(["16:9", "1:1", "9:16"]).optional(),
    image_count: z.number().int(),
    model: z
      .enum([
        "default",
        "flux-2-klein",
        "flux-3-klein",
        "flux-schnell",
        "gpt-image-2",
        "gpt-image-2.5-flare",
        "gpt-image-2.6-sunburst",
        "krea-2",
        "mai-image-2.7",
        "mai-image-2.7-flash",
        "nano-banana",
        "nano-banana-2",
        "nano-banana-2-lite",
        "nano-banana-2.1",
        "nano-banana-3",
        "nano-banana-pro",
        "qwen-image-2.1",
        "seedream",
        "seedream-v4",
        "seedream-v4.5",
        "seedream-v5-flash",
        "seedream-v5-pro",
        "z-image-turbo",
      ])
      .optional(),
    name: z.string().optional(),
    orientation: z.enum(["landscape", "portrait", "square"]).optional(),
    resolution: z.enum(["1k", "2k", "4k", "640px", "auto"]).optional(),
    style: Schemas$V1AiImageGeneratorCreateBodyStyle.in,
  })
  .transform((obj) => {
    return zodTransform(obj, {
      aspect_ratio: "aspectRatio",
      image_count: "imageCount",
      model: "model",
      name: "name",
      orientation: "orientation",
      resolution: "resolution",
      style: "style",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AiImageGeneratorCreateBody
 */
const SchemaOut$V1AiImageGeneratorCreateBody: z.ZodType<
  External$V1AiImageGeneratorCreateBody, // output type of this zod object
  z.ZodTypeDef,
  V1AiImageGeneratorCreateBody // the object to be transformed
> = z
  .object({
    aspectRatio: z.enum(["16:9", "1:1", "9:16"]).optional(),
    imageCount: z.number().int(),
    model: z
      .enum([
        "default",
        "flux-2-klein",
        "flux-3-klein",
        "flux-schnell",
        "gpt-image-2",
        "gpt-image-2.5-flare",
        "gpt-image-2.6-sunburst",
        "krea-2",
        "mai-image-2.7",
        "mai-image-2.7-flash",
        "nano-banana",
        "nano-banana-2",
        "nano-banana-2-lite",
        "nano-banana-2.1",
        "nano-banana-3",
        "nano-banana-pro",
        "qwen-image-2.1",
        "seedream",
        "seedream-v4",
        "seedream-v4.5",
        "seedream-v5-flash",
        "seedream-v5-pro",
        "z-image-turbo",
      ])
      .optional(),
    name: z.string().optional(),
    orientation: z.enum(["landscape", "portrait", "square"]).optional(),
    resolution: z.enum(["1k", "2k", "4k", "640px", "auto"]).optional(),
    style: Schemas$V1AiImageGeneratorCreateBodyStyle.out,
  })
  .transform((obj) => {
    return zodTransform(obj, {
      aspectRatio: "aspect_ratio",
      imageCount: "image_count",
      model: "model",
      name: "name",
      orientation: "orientation",
      resolution: "resolution",
      style: "style",
    });
  });

export const Schemas$V1AiImageGeneratorCreateBody = {
  in: SchemaIn$V1AiImageGeneratorCreateBody,
  out: SchemaOut$V1AiImageGeneratorCreateBody,
};
