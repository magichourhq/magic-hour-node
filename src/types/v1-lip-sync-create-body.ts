import * as z from "zod";

import { zodTransform } from "magic-hour/core";

import {
  External$V1LipSyncCreateBodyAssets,
  Schemas$V1LipSyncCreateBodyAssets,
  V1LipSyncCreateBodyAssets,
} from "./v1-lip-sync-create-body-assets";
import {
  External$V1LipSyncCreateBodyStyle,
  Schemas$V1LipSyncCreateBodyStyle,
  V1LipSyncCreateBodyStyle,
} from "./v1-lip-sync-create-body-style";

/**
 * V1LipSyncCreateBody
 */
export type V1LipSyncCreateBody = {
  /**
   * Provide the assets for lip-sync. For video, The `video_source` field determines whether `video_file_path` or `youtube_url` field is used
   */
  assets: V1LipSyncCreateBodyAssets;
  /**
   * End time of your clip (seconds). Must be greater than start_seconds.
   */
  endSeconds: number;
  /**
   * `height` is deprecated and no longer influences the output video's resolution.
   *
   * This field is retained only for backward compatibility and will be removed in a future release.
   */
  height?: number | null | undefined;
  /**
   * Caps the output frame rate. This does not change the price.
   */
  maxFpsLimit?: number | undefined;
  /**
   * Give your video a custom name for easy identification.
   */
  name?: string | undefined;
  /**
   * Defaults to 480p. 720p and higher require a paid plan, a qualifying credit pack purchase or a successful Auto Reload. Each started second is billed at the selected resolution. The source video limits output resolution.
   */
  resolution?: ("1080p" | "480p" | "4k" | "720p") | undefined;
  /**
   * Start time of your clip (seconds). Must be ≥ 0.
   */
  startSeconds: number;
  /**
   * Attributes used to dictate the style of the output
   */
  style?: V1LipSyncCreateBodyStyle | undefined;
  /**
   * `width` is deprecated and no longer influences the output video's resolution.
   *
   * This field is retained only for backward compatibility and will be removed in a future release.
   */
  width?: number | null | undefined;
};

/**
 * @internal
 * V1LipSyncCreateBody without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1LipSyncCreateBody = {
  assets: External$V1LipSyncCreateBodyAssets;
  end_seconds: number;
  height?: number | null | undefined;
  max_fps_limit?: number | undefined;
  name?: string | undefined;
  resolution?: ("1080p" | "480p" | "4k" | "720p") | undefined;
  start_seconds: number;
  style?: External$V1LipSyncCreateBodyStyle | undefined;
  width?: number | null | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1LipSyncCreateBody
 */
const SchemaIn$V1LipSyncCreateBody: z.ZodType<
  V1LipSyncCreateBody, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    assets: Schemas$V1LipSyncCreateBodyAssets.in,
    end_seconds: z.number(),
    height: z.number().int().nullable().optional(),
    max_fps_limit: z.number().optional(),
    name: z.string().optional(),
    resolution: z.enum(["1080p", "480p", "4k", "720p"]).optional(),
    start_seconds: z.number(),
    style: Schemas$V1LipSyncCreateBodyStyle.in.optional(),
    width: z.number().int().nullable().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      end_seconds: "endSeconds",
      height: "height",
      max_fps_limit: "maxFpsLimit",
      name: "name",
      resolution: "resolution",
      start_seconds: "startSeconds",
      style: "style",
      width: "width",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1LipSyncCreateBody
 */
const SchemaOut$V1LipSyncCreateBody: z.ZodType<
  External$V1LipSyncCreateBody, // output type of this zod object
  z.ZodTypeDef,
  V1LipSyncCreateBody // the object to be transformed
> = z
  .object({
    assets: Schemas$V1LipSyncCreateBodyAssets.out,
    endSeconds: z.number(),
    height: z.number().int().nullable().optional(),
    maxFpsLimit: z.number().optional(),
    name: z.string().optional(),
    resolution: z.enum(["1080p", "480p", "4k", "720p"]).optional(),
    startSeconds: z.number(),
    style: Schemas$V1LipSyncCreateBodyStyle.out.optional(),
    width: z.number().int().nullable().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      endSeconds: "end_seconds",
      height: "height",
      maxFpsLimit: "max_fps_limit",
      name: "name",
      resolution: "resolution",
      startSeconds: "start_seconds",
      style: "style",
      width: "width",
    });
  });

export const Schemas$V1LipSyncCreateBody = {
  in: SchemaIn$V1LipSyncCreateBody,
  out: SchemaOut$V1LipSyncCreateBody,
};
