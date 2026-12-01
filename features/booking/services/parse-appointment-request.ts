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
    if (error instanceof ApiError) throw error;
    throw ApiError.badRequest("Invalid request body.");
  }
  const parsed = bookingSchema.safeParse(body);
  if (parsed.success) return { data: parsed.data };
  const fieldErrors = Object.fromEntries(
    parsed.error.issues.flatMap((issue) => (typeof issue.path[0] === "string" ? [[issue.path[0], issue.message]] : [])),
  );
  return {
    error: NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors },
      { status: 400 },
    ),
  };
}
