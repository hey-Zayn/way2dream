import { ApiError } from "./api-error";

export function assertSameOrigin(request: Request): void {
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !requestHost) throw ApiError.badRequest("Invalid request origin.");
  try {
    if (new URL(origin).host !== requestHost) throw ApiError.badRequest("Invalid request origin.");
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw ApiError.badRequest("Invalid request origin.");
  }
}
