import * as z from "zod";

import { zodTransform } from "magic-hour/core";

import {
  External$V1FaceSwapCreateBodyAssets,
  Schemas$V1FaceSwapCreateBodyAssets,
  V1FaceSwapCreateBodyAssets,
} from "./v1-face-swap-create-body-assets";
import {
  External$V1FaceSwapCreateBodyStyle,
  Schemas$V1FaceSwapCreateBodyStyle,
  V1FaceSwapCreateBodyStyle,
} from "./v1-face-swap-create-body-style";

/**
 * V1FaceSwapCreateBody
 */
export type V1FaceSwapCreateBody = {
  /**
   * Provide the assets for face swap. For video, The `video_source` field determines whether `video_file_path` or `youtube_url` field is used
   */
  assets: V1FaceSwapCreateBodyAssets;
  /**
   * End time of your clip (seconds). Must be greater than start_seconds and no later than the end of the video.
   */
  endSeconds: number;
  /**
   * `height` is deprecated and no longer influences the output video's resolution.
   *
   * This field is retained only for backward compatibility and will be removed in a future release.
   */
  height?: number | null | undefined;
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
   * Style of the face swap video.
   */
  style?: V1FaceSwapCreateBodyStyle | undefined;
  /**
   * `width` is deprecated and no longer influences the output video's resolution.
   *
   * This field is retained only for backward compatibility and will be removed in a future release.
   */
  width?: number | null | undefined;
};

/**
 * @internal
 * V1FaceSwapCreateBody without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1FaceSwapCreateBody = {
  assets: External$V1FaceSwapCreateBodyAssets;
  end_seconds: number;
  height?: number | null | undefined;
  name?: string | undefined;
  resolution?: ("1080p" | "480p" | "4k" | "720p") | undefined;
  start_seconds: number;
  style?: External$V1FaceSwapCreateBodyStyle | undefined;
  width?: number | null | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1FaceSwapCreateBody
 */
const SchemaIn$V1FaceSwapCreateBody: z.ZodType<
  V1FaceSwapCreateBody, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    assets: Schemas$V1FaceSwapCreateBodyAssets.in,
    end_seconds: z.number(),
    height: z.number().int().nullable().optional(),
    name: z.string().optional(),
    resolution: z.enum(["1080p", "480p", "4k", "720p"]).optional(),
    start_seconds: z.number(),
    style: Schemas$V1FaceSwapCreateBodyStyle.in.optional(),
    width: z.number().int().nullable().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      end_seconds: "endSeconds",
      height: "height",
      name: "name",
      resolution: "resolution",
      start_seconds: "startSeconds",
      style: "style",
      width: "width",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1FaceSwapCreateBody
 */
const SchemaOut$V1FaceSwapCreateBody: z.ZodType<
  External$V1FaceSwapCreateBody, // output type of this zod object
  z.ZodTypeDef,
  V1FaceSwapCreateBody // the object to be transformed
> = z
  .object({
    assets: Schemas$V1FaceSwapCreateBodyAssets.out,
    endSeconds: z.number(),
    height: z.number().int().nullable().optional(),
    name: z.string().optional(),
    resolution: z.enum(["1080p", "480p", "4k", "720p"]).optional(),
    startSeconds: z.number(),
    style: Schemas$V1FaceSwapCreateBodyStyle.out.optional(),
    width: z.number().int().nullable().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      assets: "assets",
      endSeconds: "end_seconds",
      height: "height",
      name: "name",
      resolution: "resolution",
      startSeconds: "start_seconds",
      style: "style",
      width: "width",
    });
  });

export const Schemas$V1FaceSwapCreateBody = {
  in: SchemaIn$V1FaceSwapCreateBody,
  out: SchemaOut$V1FaceSwapCreateBody,
};
