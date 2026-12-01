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
 * Check that a webhook request was sent by Magic Hour.
 *
 * Pass the raw request body, before any JSON parsing, and the
 * `magic-hour-event-signature` and `magic-hour-event-timestamp` headers.
 */
export function verifyWebhookSignature({
  body,
  signature,
  timestamp,
  secret,
  toleranceSeconds = 300,
}: {
  body: string | Buffer;
  signature: string | null | undefined;
  timestamp: string | null | undefined;
  secret: string;
  toleranceSeconds?: number;
}): boolean {
  if (!signature || !timestamp) return false;

  const expected = Buffer.from(
    createHmac("sha256", secret)
      .update(`${timestamp}.`)
      .update(body)
      .digest("hex"),
  );
  const received = Buffer.from(signature);
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    return false;
  }

  return Math.abs(Date.now() / 1000 - Number(timestamp)) <= toleranceSeconds;
}

/**
 * Parse the raw body of a webhook request into a typed event.
 * Verify the request with `verifyWebhookSignature` first.
 */
export function parseWebhookEvent(body: string | Buffer): WebhookEvent {
  const event = JSON.parse(body.toString());
  return WebhookEventSchema.parse({
    ...event,
    // The webhook reference leaves out these two deprecated project fields.
    payload: { download: null, total_frame_cost: 0, ...event.payload },
  });
}
