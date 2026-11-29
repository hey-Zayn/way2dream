import { env } from "@/lib/env";
import { ApiError } from "./api-error";

export function assertSameOrigin(request: Request): void {
  if (env.NODE_ENV === "development") return;
  const origin = request.headers.get("origin");
  try {
    if (!origin || new URL(origin).host !== new URL(env.NEXT_PUBLIC_SITE_URL).host)
      throw ApiError.badRequest("Invalid request origin.");
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw ApiError.badRequest("Invalid request origin.");
  }
}
