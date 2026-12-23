import * as z from "zod";

import { zodTransform } from "magic-hour/core";

import {
  External$V1AudioProjectsGetResponseDownloadsItem,
  Schemas$V1AudioProjectsGetResponseDownloadsItem,
  V1AudioProjectsGetResponseDownloadsItem,
} from "./v1-audio-projects-get-response-downloads-item";
import {
  External$V1AudioProjectsGetResponseError,
  Schemas$V1AudioProjectsGetResponseError,
  V1AudioProjectsGetResponseError,
} from "./v1-audio-projects-get-response-error";

/**
 * Success
 */
export type V1AudioProjectsGetResponse = {
  createdAt: string;
  /**
   * The amount of credits deducted from your account to generate the audio. We charge credits right when the request is made.
   *
   * If an error occurred while generating the audio, credits will be refunded and this field will be updated to include the refund.
   */
  creditsCharged: number;
  downloads: V1AudioProjectsGetResponseDownloadsItem[];
  /**
   * Measured duration in seconds of the completed audio. Omitted when no measurement is available.
   */
  durationSeconds?: number | undefined;
  /**
   * Whether this resource is active. If false, it is deleted.
   */
  enabled: boolean;
  /**
   * In the case of an error, this object will contain the error encountered during video render
   */
  error: V1AudioProjectsGetResponseError | null;
  /**
   * Unique ID of the audio. Use it with the [Get audio Project API](https://docs.magichour.ai/api-reference/audio-projects/get-audio-details) to fetch status and downloads.
   */
  id: string;
  /**
   * The name of the audio.
   */
  name: string | null;
  /**
   * The status of the audio.
   *
   * - `draft` - the project was created but has not been submitted for rendering
   * - `queued` - the job is waiting for an available server
   * - `rendering` - the job is being processed; the `audio.started` webhook event fires when rendering begins
   * - `complete` - the job finished successfully; fires `audio.completed`
   * - `error` - the job failed during processing; fires `audio.errored`
   * - `canceled` - the job was manually canceled (for example from the Magic Hour web app)
   *
   * **Note:** `rendering`, `complete`, and `error` have matching webhook events; `canceled` does not - a canceled job emits no webhook event, so poll this endpoint to detect cancellation.
   */
  status: "canceled" | "complete" | "draft" | "error" | "queued" | "rendering";
  /**
   * The type of the audio project. Possible values are AUDIO_TRANSLATOR, VOICE_GENERATOR, VOICE_CHANGER, VOICE_CLONER, VIDEO_TO_AUDIO, MUSIC_GENERATOR, SOUND_EFFECT_GENERATOR, VOICE_ENHANCER
   */
  type: string;
};

/**
 * @internal
 * V1AudioProjectsGetResponse without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AudioProjectsGetResponse = {
  created_at: string;
  credits_charged: number;
  downloads: External$V1AudioProjectsGetResponseDownloadsItem[];
  duration_seconds?: number | undefined;
  enabled: boolean;
  error: External$V1AudioProjectsGetResponseError | null;
  id: string;
  name: string | null;
  status: "canceled" | "complete" | "draft" | "error" | "queued" | "rendering";
  type: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AudioProjectsGetResponse
 */
const SchemaIn$V1AudioProjectsGetResponse: z.ZodType<
  V1AudioProjectsGetResponse, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    created_at: z.string(),
    credits_charged: z.number().int(),
    downloads: z.array(Schemas$V1AudioProjectsGetResponseDownloadsItem.in),
    duration_seconds: z.number().optional(),
    enabled: z.boolean(),
    error: Schemas$V1AudioProjectsGetResponseError.in.nullable(),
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
      credits_charged: "creditsCharged",
      downloads: "downloads",
      duration_seconds: "durationSeconds",
      enabled: "enabled",
      error: "error",
      id: "id",
      name: "name",
      status: "status",
      type: "type",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AudioProjectsGetResponse
 */
const SchemaOut$V1AudioProjectsGetResponse: z.ZodType<
  External$V1AudioProjectsGetResponse, // output type of this zod object
  z.ZodTypeDef,
  V1AudioProjectsGetResponse // the object to be transformed
> = z
  .object({
    createdAt: z.string(),
    creditsCharged: z.number().int(),
    downloads: z.array(Schemas$V1AudioProjectsGetResponseDownloadsItem.out),
    durationSeconds: z.number().optional(),
    enabled: z.boolean(),
    error: Schemas$V1AudioProjectsGetResponseError.out.nullable(),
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
      creditsCharged: "credits_charged",
      downloads: "downloads",
      durationSeconds: "duration_seconds",
      enabled: "enabled",
      error: "error",
      id: "id",
      name: "name",
      status: "status",
      type: "type",
    });
  });

export const Schemas$V1AudioProjectsGetResponse = {
  in: SchemaIn$V1AudioProjectsGetResponse,
  out: SchemaOut$V1AudioProjectsGetResponse,
};
