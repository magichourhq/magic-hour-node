import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for lip-sync. For video, The `video_source` field determines whether `video_file_path` or `youtube_url` field is used
 */
export type V1LipSyncCreateBodyAssets = {
  /**
   * The path of the audio file. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  audioFilePath: string;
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
 * V1LipSyncCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1LipSyncCreateBodyAssets = {
  audio_file_path: string;
  video_file_path?: string | undefined;
  video_source: "file" | "youtube";
  youtube_url?: string | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1LipSyncCreateBodyAssets
 */
const SchemaIn$V1LipSyncCreateBodyAssets: z.ZodType<
  V1LipSyncCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    audio_file_path: z.string(),
    video_file_path: z.string().optional(),
    video_source: z.enum(["file", "youtube"]),
    youtube_url: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      audio_file_path: "audioFilePath",
      video_file_path: "videoFilePath",
      video_source: "videoSource",
      youtube_url: "youtubeUrl",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1LipSyncCreateBodyAssets
 */
const SchemaOut$V1LipSyncCreateBodyAssets: z.ZodType<
  External$V1LipSyncCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1LipSyncCreateBodyAssets // the object to be transformed
> = z
  .object({
    audioFilePath: z.string(),
    videoFilePath: z.string().optional(),
    videoSource: z.enum(["file", "youtube"]),
    youtubeUrl: z.string().optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      audioFilePath: "audio_file_path",
      videoFilePath: "video_file_path",
      videoSource: "video_source",
      youtubeUrl: "youtube_url",
    });
  });

export const Schemas$V1LipSyncCreateBodyAssets = {
  in: SchemaIn$V1LipSyncCreateBodyAssets,
  out: SchemaOut$V1LipSyncCreateBodyAssets,
};
