import { zodTransform } from "make-api-request-js";
import * as z from "zod";

import {
  External$V1VideoProjectsListResponseItemsItem,
  Schemas$V1VideoProjectsListResponseItemsItem,
  V1VideoProjectsListResponseItemsItem,
} from "./v1-video-projects-list-response-items-item";

/**
 * V1VideoProjectsListResponse
 */
export type V1VideoProjectsListResponse = {
  items: V1VideoProjectsListResponseItemsItem[];
  /**
   * Cursor for the next page, or null when there are no more videos.
   */
  nextCursor: string | null;
};

/**
 * @internal
 * V1VideoProjectsListResponse without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1VideoProjectsListResponse = {
  items: External$V1VideoProjectsListResponseItemsItem[];
  next_cursor: string | null;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1VideoProjectsListResponse
 */
const SchemaIn$V1VideoProjectsListResponse: z.ZodType<
  V1VideoProjectsListResponse, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    items: z.array(Schemas$V1VideoProjectsListResponseItemsItem.in),
    next_cursor: z.string().nullable(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      items: "items",
      next_cursor: "nextCursor",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1VideoProjectsListResponse
 */
const SchemaOut$V1VideoProjectsListResponse: z.ZodType<
  External$V1VideoProjectsListResponse, // output type of this zod object
  z.ZodTypeDef,
  V1VideoProjectsListResponse // the object to be transformed
> = z
  .object({
    items: z.array(Schemas$V1VideoProjectsListResponseItemsItem.out),
    nextCursor: z.string().nullable(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      items: "items",
      nextCursor: "next_cursor",
    });
  });

export const Schemas$V1VideoProjectsListResponse = {
  in: SchemaIn$V1VideoProjectsListResponse,
  out: SchemaOut$V1VideoProjectsListResponse,
};
