import { NextResponse } from "next/server";
import { bookingSchema } from "@/features/booking/schemas/booking-schema";
import { ApiError } from "@/lib/api/api-error";

const MAX_BODY_BYTES = 16 * 1024;

export async function parseAppointmentRequest(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES)
    throw ApiError.badRequest("Request body is too large.");
  let body: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > MAX_BODY_BYTES)
      throw ApiError.badRequest("Request body is too large.");
    body = JSON.parse(text) as unknown;
  } catch (error) {
    console.error("[booking] invalid request body", error);
    if (error instanceof ApiError) throw error;
    throw ApiError.badRequest("Invalid request body.");
  }
  const parsed = bookingSchema.safeParse(body);
  if (parsed.success) return { data: parsed.data };
  console.error("[booking] schema validation failed", parsed.error.issues);
  const fieldErrors = Object.fromEntries(
    parsed.error.issues.flatMap((issue) => (typeof issue.path[0] === "string" ? [[issue.path[0], issue.message]] : [])),
  );
  const rootMessage = parsed.error.issues.find((issue) => issue.path.length === 0)?.message;
  const message =
    Object.keys(fieldErrors).length > 0
      ? "Please check the highlighted fields."
      : (rootMessage ?? "Please check your submission and try again.");
  return {
    error: NextResponse.json({ ok: false, message, fieldErrors }, { status: 400 }),
  };
}
