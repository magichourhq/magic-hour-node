import { createHmac } from "crypto";
import { webhooks } from "magic-hour";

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

describe("webhooks.constructEvent", () => {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = sign(timestamp);

  afterEach(() => {
    delete process.env["MAGIC_HOUR_WEBHOOK_SECRET"];
  });

  test("should return the typed event of a request signed with the webhook secret", () => {
    for (const payload of [body, Buffer.from(body)]) {
      const event = webhooks.constructEvent(payload, signature, timestamp, {
        secret,
      });

      expect(event.type).toBe("video.completed");
      expect(event.payload.creditsCharged).toBe(450);
      expect(event.payload.downloads[0]?.expiresAt).toBe(
        "2024-01-02T00:00:00Z",
      );
    }
  });

  test("should read the secret from MAGIC_HOUR_WEBHOOK_SECRET unless one is passed", () => {
    process.env["MAGIC_HOUR_WEBHOOK_SECRET"] = secret;
    expect(webhooks.constructEvent(body, signature, timestamp).type).toBe(
      "video.completed",
    );

    process.env["MAGIC_HOUR_WEBHOOK_SECRET"] = "other";
    expect(() => webhooks.constructEvent(body, signature, timestamp)).toThrow(
      webhooks.WebhookVerificationError,
    );
    expect(
      webhooks.constructEvent(body, signature, timestamp, { secret }).type,
    ).toBe("video.completed");
  });

  test("should throw when there is no webhook secret", () => {
    const unsigned = createHmac("sha256", "")
      .update(`${timestamp}.${body}`)
      .digest("hex");

    expect(() => webhooks.constructEvent(body, unsigned, timestamp)).toThrow(
      "Missing the webhook secret",
    );
    process.env["MAGIC_HOUR_WEBHOOK_SECRET"] = "";
    expect(() => webhooks.constructEvent(body, unsigned, timestamp)).toThrow(
      "Missing the webhook secret",
    );
    expect(() =>
      webhooks.constructEvent(body, unsigned, timestamp, { secret: "" }),
    ).toThrow("Missing the webhook secret");
  });

  test("should throw for a request that does not match the signature", () => {
    expect(() =>
      webhooks.constructEvent(body + " ", signature, timestamp, { secret }),
    ).toThrow(webhooks.WebhookVerificationError);
    expect(() =>
      webhooks.constructEvent(body, signature, timestamp, { secret: "other" }),
    ).toThrow(webhooks.WebhookVerificationError);
    expect(() =>
      webhooks.constructEvent(body, undefined, timestamp, { secret }),
    ).toThrow(webhooks.WebhookVerificationError);
  });

  test("should throw for a timestamp outside the tolerance", () => {
    const stale = String(Math.floor(Date.now() / 1000) - 301);

    expect(() =>
      webhooks.constructEvent(body, sign(stale), stale, { secret }),
    ).toThrow(webhooks.WebhookVerificationError);
    expect(
      webhooks.constructEvent(body, sign(stale), stale, {
        secret,
        tolerance: 600,
      }).type,
    ).toBe("video.completed");
  });
});
