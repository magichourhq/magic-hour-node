import { createHmac } from "crypto";
import { webhooks } from "magic-hour";
import { Headers } from "node-fetch";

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

function sign(timestamp: string, key = secret) {
  return createHmac("sha256", key).update(`${timestamp}.${body}`).digest("hex");
}

function signedHeaders(timestamp: string, key = secret) {
  return {
    "magic-hour-event-signature": sign(timestamp, key),
    "magic-hour-event-timestamp": timestamp,
  };
}

describe("webhooks.constructEvent", () => {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const headers = signedHeaders(timestamp);

  afterEach(() => {
    delete process.env["MAGIC_HOUR_WEBHOOK_SECRET"];
  });

  test("should return the typed event of a request signed with the webhook secret", () => {
    for (const payload of [body, Buffer.from(body)]) {
      const event = webhooks.constructEvent(payload, headers, { secret });

      expect(event.type).toBe("video.completed");
      expect(event.payload.creditsCharged).toBe(450);
      expect(event.payload.downloads[0]?.expiresAt).toBe(
        "2024-01-02T00:00:00Z",
      );
    }
  });

  test("should read the signature and timestamp from any kind of request headers", () => {
    const fetchHeaders = new Headers(headers);
    const mixedCase = {
      "Content-Type": "application/json",
      "Magic-Hour-Event-Signature": [headers["magic-hour-event-signature"]],
      "Magic-Hour-Event-Timestamp": timestamp,
    };

    for (const requestHeaders of [fetchHeaders, mixedCase]) {
      expect(
        webhooks.constructEvent(body, requestHeaders, { secret }).type,
      ).toBe("video.completed");
    }
  });

  test("should read the secret from MAGIC_HOUR_WEBHOOK_SECRET unless one is passed", () => {
    process.env["MAGIC_HOUR_WEBHOOK_SECRET"] = secret;
    expect(webhooks.constructEvent(body, headers).type).toBe("video.completed");

    process.env["MAGIC_HOUR_WEBHOOK_SECRET"] = "other";
    expect(() => webhooks.constructEvent(body, headers)).toThrow(
      webhooks.WebhookVerificationError,
    );
    expect(webhooks.constructEvent(body, headers, { secret }).type).toBe(
      "video.completed",
    );
  });

  test("should throw when there is no webhook secret", () => {
    const unsigned = signedHeaders(timestamp, "");

    expect(() => webhooks.constructEvent(body, unsigned)).toThrow(
      "Missing the webhook secret",
    );
    process.env["MAGIC_HOUR_WEBHOOK_SECRET"] = "";
    expect(() => webhooks.constructEvent(body, unsigned)).toThrow(
      "Missing the webhook secret",
    );
    expect(() =>
      webhooks.constructEvent(body, unsigned, { secret: "" }),
    ).toThrow("Missing the webhook secret");
  });

  test("should throw for a request that does not match the signature", () => {
    expect(() =>
      webhooks.constructEvent(body + " ", headers, { secret }),
    ).toThrow(webhooks.WebhookVerificationError);
    expect(() =>
      webhooks.constructEvent(body, headers, { secret: "other" }),
    ).toThrow(webhooks.WebhookVerificationError);
    expect(() =>
      webhooks.constructEvent(
        body,
        { "magic-hour-event-timestamp": timestamp },
        { secret },
      ),
    ).toThrow("Missing the magic-hour-event-signature");
  });

  test("should throw for a timestamp outside the tolerance", () => {
    const stale = signedHeaders(String(Math.floor(Date.now() / 1000) - 301));

    expect(() => webhooks.constructEvent(body, stale, { secret })).toThrow(
      webhooks.WebhookVerificationError,
    );
    expect(
      webhooks.constructEvent(body, stale, { secret, tolerance: 600 }).type,
    ).toBe("video.completed");
  });
});
