import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for video-to-video. For video, The `video_source` field determines whether `video_file_path` or `youtube_url` field is used
 */
export type V1VideoToVideoCreateBodyAssets = {
  /**
   * Required for v3: an uploaded reference image path, or a completed image output owned by you. The caller supplies this image; the API does not generate it.
   */
  initialImagePath?: string | undefined;
  /**
   * Your video file. Required if `video_source` is `file`. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  videoFilePath?: string | undefined;
  /**
   * Choose your video source.
   */
  videoSource: "file" | "youtube";
  /**
   * YouTube URL (required if `video_source` is `youtube`).
   */
  youtubeUrl?: string | undefined;
};

/**
 * @internal
 * V1VideoToVideoCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1VideoToVideoCreateBodyAssets = {
  initial_image_path?: string | undefined;
  video_file_path?: string | undefined;
  video_source: "file" | "youtube";
  youtube_url?: string | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1VideoToVideoCreateBodyAssets
 */
const SchemaIn$V1VideoToVideoCreateBodyAssets: z.ZodType<
  V1VideoToVideoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    initial_image_path: z.string().optional(),
    video_file_path: z.string().optional(),
    video_source: z.enum(["file", "youtube"]),
    youtube_url: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      initial_image_path: "initialImagePath",
      video_file_path: "videoFilePath",
      video_source: "videoSource",
      youtube_url: "youtubeUrl",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1VideoToVideoCreateBodyAssets
 */
const SchemaOut$V1VideoToVideoCreateBodyAssets: z.ZodType<
  External$V1VideoToVideoCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1VideoToVideoCreateBodyAssets // the object to be transformed
> = z
  .object({
    initialImagePath: z.string().optional(),
    videoFilePath: z.string().optional(),
    videoSource: z.enum(["file", "youtube"]),
    youtubeUrl: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      initialImagePath: "initial_image_path",
      videoFilePath: "video_file_path",
      videoSource: "video_source",
      youtubeUrl: "youtube_url",
    });
  });

export const Schemas$V1VideoToVideoCreateBodyAssets = {
  in: SchemaIn$V1VideoToVideoCreateBodyAssets,
  out: SchemaOut$V1VideoToVideoCreateBodyAssets,
};
