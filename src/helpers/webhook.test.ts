import { createHmac } from "crypto";
import { parseWebhookEvent, verifyWebhookSignature } from "magic-hour";

const secret = "whsec_test";
const body = JSON.stringify({
  type: "video.completed",
  payload: {
    id: "video-123",
    name: null,
    status: "complete",
    type: "TEXT_TO_VIDEO",
    created_at: "2024-01-01T00:00:00Z",
    width: 512,
    height: 960,
    enabled: true,
    start_seconds: 0,
    end_seconds: 5,
    total_frame_cost: 450,
    credits_charged: 450,
    fps: 30,
    error: null,
    downloads: [
      {
        url: "https://videos.magichour.ai/video-123/output.mp4",
        expires_at: "2024-01-02T00:00:00Z",
      },
    ],
    download: {
      url: "https://videos.magichour.ai/video-123/output.mp4",
      expires_at: "2024-01-02T00:00:00Z",
    },
  },
});

function sign(timestamp: string) {
  return createHmac("sha256", secret)
    .update(`${timestamp}.${body}`)
    .digest("hex");
}

describe("verifyWebhookSignature", () => {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = sign(timestamp);

  test("should accept a request signed with the webhook secret", () => {
    expect(verifyWebhookSignature({ body, signature, timestamp, secret })).toBe(
      true,
    );
    expect(
      verifyWebhookSignature({
        body: Buffer.from(body),
        signature,
        timestamp,
        secret,
      }),
    ).toBe(true);
  });

  test("should reject a request that does not match the signature", () => {
    expect(
      verifyWebhookSignature({
        body: body + " ",
        signature,
        timestamp,
        secret,
      }),
    ).toBe(false);
    expect(
      verifyWebhookSignature({ body, signature, timestamp, secret: "other" }),
    ).toBe(false);
    expect(
      verifyWebhookSignature({ body, signature: null, timestamp, secret }),
    ).toBe(false);
  });

  test("should reject a timestamp outside the tolerance", () => {
    const stale = String(Math.floor(Date.now() / 1000) - 301);

    expect(
      verifyWebhookSignature({
        body,
        signature: sign(stale),
        timestamp: stale,
        secret,
      }),
    ).toBe(false);
  });
});

describe("parseWebhookEvent", () => {
  test("should return the event with a typed payload", () => {
    const event = parseWebhookEvent(body);

    expect(event.type).toBe("video.completed");
    expect(event.payload.creditsCharged).toBe(450);
    expect(event.payload.downloads[0]?.expiresAt).toBe("2024-01-02T00:00:00Z");
  });
});
