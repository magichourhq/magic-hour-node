import * as z from "zod";

import { zodTransform } from "magic-hour/core";

/**
 * Success
 */
export type V1VideoProjectsListResponseItemsItem = {
  createdAt: string;
  /**
   * Unique ID of the video. Use it with the [Get video Project API](https://docs.magichour.ai/api-reference/video-projects/get-video-details) to fetch status and downloads.
   */
  id: string;
  /**
   * The name of the video.
   */
  name: string | null;
  /**
   * The status of the video. Use Get video details to follow one video.
   */
  status: "canceled" | "complete" | "draft" | "error" | "queued" | "rendering";
  /**
   * The type of the video project. Possible values are ANIMATION, AUTO_SUBTITLE, VIDEO_TO_VIDEO, FACE_SWAP, TEXT_TO_VIDEO, IMAGE_TO_VIDEO, LIP_SYNC, TALKING_PHOTO, AVATAR, VIDEO_UPSCALER, VIDEO_EDITOR, CHARACTER_REPLACE, VIDEO_COLORIZER, VIDEO_WATERMARK_REMOVER, VIDEO_COLOR_GRADER, VIDEO_TRANSLATOR, MUSIC_VIDEO, VIDEO_REMIXER, MOTION_GRAPHICS, TRANSITIONS, VIDEO_IMPORT, MUSIC_VIDEO_STORYBOARD, EXTEND, AUDIO_TO_VIDEO, VIDEO_EXPANDER, UGC_AD
   */
  type: string;
};

/**
 * @internal
 * V1VideoProjectsListResponseItemsItem without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1VideoProjectsListResponseItemsItem = {
  created_at: string;
  id: string;
  name: string | null;
  status: "canceled" | "complete" | "draft" | "error" | "queued" | "rendering";
  type: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1VideoProjectsListResponseItemsItem
 */
const SchemaIn$V1VideoProjectsListResponseItemsItem: z.ZodType<
  V1VideoProjectsListResponseItemsItem, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    created_at: z.string(),
    id: z.string(),
    name: z.string().nullable(),
    status: z.enum([
      "canceled",
      "complete",
      "draft",
      "error",
      "queued",
      "rendering",
    ]),
    type: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      created_at: "createdAt",
      id: "id",
      name: "name",
      status: "status",
      type: "type",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1VideoProjectsListResponseItemsItem
 */
const SchemaOut$V1VideoProjectsListResponseItemsItem: z.ZodType<
  External$V1VideoProjectsListResponseItemsItem, // output type of this zod object
  z.ZodTypeDef,
  V1VideoProjectsListResponseItemsItem // the object to be transformed
> = z
  .object({
    createdAt: z.string(),
    id: z.string(),
    name: z.string().nullable(),
    status: z.enum([
      "canceled",
      "complete",
      "draft",
      "error",
      "queued",
      "rendering",
    ]),
    type: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      createdAt: "created_at",
      id: "id",
      name: "name",
      status: "status",
      type: "type",
    });
  });

export const Schemas$V1VideoProjectsListResponseItemsItem = {
  in: SchemaIn$V1VideoProjectsListResponseItemsItem,
  out: SchemaOut$V1VideoProjectsListResponseItemsItem,
};
