import type { Ratelimit } from "@upstash/ratelimit";
import { tryCatch } from "@/lib/async/try-catch";
import { ApiError } from "@/lib/api/api-error";

type ApiHandler = (request: Request) => Promise<Response>;
type RateLimiter = Pick<Ratelimit, "limit">;

type RateLimitOptions = {
  limiter: RateLimiter;
  key: (request: Request) => string;
};

export function withRedisRateLimit(handler: ApiHandler, options: RateLimitOptions): ApiHandler {
  return async (request) => {
    const identifier = options.key(request).trim();

    if (!identifier) {
      throw ApiError.serviceUnavailable();
    }

    const result = await tryCatch(options.limiter.limit(identifier));

    if (result.error || result.data === null) {
      throw ApiError.serviceUnavailable();
    }

    const limitResult = result.data;

    if (!limitResult.success) {
      return Response.json(
        { ok: false, message: "Too many messages. Please try again later.", code: "RATE_LIMITED" },
        {
          status: 429,
          headers: { "Retry-After": String(Math.max(1, Math.ceil((limitResult.reset - Date.now()) / 1000))) },
        },
      );
    }

    return handler(request);
  };
}
