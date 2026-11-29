import type { Ratelimit } from "@upstash/ratelimit";
import { describe, expect, it } from "vitest";
import { withApiErrorHandling } from "./with-api-error-handling";
import { withRedisRateLimit } from "./with-redis-rate-limit";

const request = new Request("http://localhost/api/test");
const handler = async () => Response.json({ ok: true });

function createLimiter(result: Awaited<ReturnType<Ratelimit["limit"]>>): Pick<Ratelimit, "limit"> {
  return { limit: async () => result };
}

describe("withRedisRateLimit", () => {
  it("allows requests inside the limit", async () => {
    const route = withRedisRateLimit(handler, {
      limiter: createLimiter({ success: true, limit: 3, remaining: 2, reset: Date.now() + 60_000, pending: Promise.resolve() }),
      key: () => "contact:test-ip",
    });

    const response = await route(request);
    expect(response.status).toBe(200);
  });

  it("returns 429 when the limit is reached", async () => {
    const route = withRedisRateLimit(handler, {
      limiter: createLimiter({ success: false, limit: 3, remaining: 0, reset: Date.now() + 60_000, pending: Promise.resolve() }),
      key: () => "contact:test-ip",
    });

    const response = await route(request);
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBeTruthy();
  });

  it("maps Redis failures to a safe 503 response", async () => {
    const route = withApiErrorHandling(withRedisRateLimit(handler, {
      limiter: { limit: async () => { throw new Error("redis secret"); } },
      key: () => "contact:test-ip",
    }));

    const response = await route(request);
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      message: "The service is temporarily unavailable.",
      code: "SERVICE_UNAVAILABLE",
    });
  });
});
