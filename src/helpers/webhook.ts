import { createHmac, timingSafeEqual } from "crypto";
import * as z from "zod";

import { Schemas$V1AudioProjectsGetResponse } from "magic-hour/types/v1-audio-projects-get-response";
import { Schemas$V1ImageProjectsGetResponse } from "magic-hour/types/v1-image-projects-get-response";
import { Schemas$V1VideoProjectsGetResponse } from "magic-hour/types/v1-video-projects-get-response";

const WebhookEventSchema = z.union([
  z.object({
    type: z.enum(["video.started", "video.completed", "video.errored"]),
    payload: Schemas$V1VideoProjectsGetResponse.in,
  }),
  z.object({
    type: z.enum(["image.started", "image.completed", "image.errored"]),
    payload: Schemas$V1ImageProjectsGetResponse.in,
  }),
  z.object({
    type: z.enum(["audio.started", "audio.completed", "audio.errored"]),
    payload: Schemas$V1AudioProjectsGetResponse.in,
  }),
]);

/**
 * A webhook event. `payload` has the same shape as the matching
 * `videoProjects.get`, `imageProjects.get` or `audioProjects.get` response.
 */
export type WebhookEvent = z.infer<typeof WebhookEventSchema>;

/**
 * A webhook request that was not signed with the webhook secret, or whose
 * timestamp is outside the tolerance.
 */
export class WebhookVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WebhookVerificationError";
  }
}

/**
 * The headers of a webhook request: a Fetch `Headers` object, or the plain
 * object that Node and Express expose as `req.headers`.
 */
export type WebhookHeaders =
  | { get(name: string): string | null | undefined }
  | Record<string, string | string[] | undefined>;

function readHeader(headers: WebhookHeaders, name: string): string | undefined {
  if (typeof headers.get === "function") {
    return headers.get(name) ?? undefined;
  }
  for (const [key, value] of Object.entries(
    headers as Record<string, string | string[] | undefined>,
  )) {
    if (key.toLowerCase() === name) {
      return Array.isArray(value) ? value[0] : value;
    }
  }
  return undefined;
}

/**
 * Verify a webhook request and return its typed event.
 *
 * Pass the raw request body, before any JSON parsing, and the request
 * headers. The signature and timestamp are read from the
 * `magic-hour-event-signature` and `magic-hour-event-timestamp` headers.
 * The webhook secret is read from the `MAGIC_HOUR_WEBHOOK_SECRET` environment
 * variable unless `options.secret` is set.
 *
 * Throws `WebhookVerificationError` if the signature does not match or the
 * timestamp is more than `options.tolerance` seconds from now (default 300).
 * Throws if there is no webhook secret, or if the body is not a `video.*`,
 * `image.*` or `audio.*` event known to this SDK version.
 */
export function constructEvent(
  payload: string | Buffer,
  headers: WebhookHeaders,
  options: { secret?: string | undefined; tolerance?: number | undefined } = {},
): WebhookEvent {
  const secret = options.secret ?? process.env["MAGIC_HOUR_WEBHOOK_SECRET"];
  const tolerance = options.tolerance ?? 300;
  if (!secret) {
    throw new Error(
      "Missing the webhook secret. Set MAGIC_HOUR_WEBHOOK_SECRET or pass `secret`.",
    );
  }
  const signature = readHeader(headers, "magic-hour-event-signature");
  const timestamp = readHeader(headers, "magic-hour-event-timestamp");
  if (!signature || !timestamp) {
    throw new WebhookVerificationError(
      "Missing the magic-hour-event-signature or magic-hour-event-timestamp header.",
    );
  }

  const expected = Buffer.from(
    createHmac("sha256", secret)
      .update(`${timestamp}.`)
      .update(payload)
      .digest("hex"),
  );
  const received = Buffer.from(signature);
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    throw new WebhookVerificationError(
      "The signature does not match the payload.",
    );
  }

  if (!(Math.abs(Date.now() / 1000 - Number(timestamp)) <= tolerance)) {
    throw new WebhookVerificationError(
      "The timestamp is outside the tolerance.",
    );
  }

  return WebhookEventSchema.parse(JSON.parse(payload.toString()));
}
