import { NextResponse } from "next/server";
import { createContactMessage } from "@/features/contact/actions/create-contact-message";
import { CONTACT_MAX_BODY_BYTES } from "@/features/contact/config/contact-config";
import { contactSchema } from "@/features/contact/schemas/contact-schema";
import type { ContactFieldErrors } from "@/features/contact/types/contact-types";
import { ApiError } from "@/lib/api/api-error";
import { tryCatch } from "@/lib/async/try-catch";
import { withApiErrorHandling } from "@/lib/api/with-api-error-handling";
import { contactRateLimiter } from "@/lib/redis";
import { withRedisRateLimit } from "@/lib/api/with-redis-rate-limit";

function getClientKey(requestHeaders: Headers) {
  return requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim()
    ?? requestHeaders.get("x-real-ip")
    ?? "unknown";
}

function getFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const fieldErrors: ContactFieldErrors = {};
  const fields = new Set(["name", "email", "phone", "subject", "message"]);

  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && fields.has(field)) {
      fieldErrors[field as keyof ContactFieldErrors] ??= issue.message;
    }
  }

  return fieldErrors;
}

async function postContact(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > CONTACT_MAX_BODY_BYTES) {
    throw ApiError.badRequest("Request body is too large.");
  }

  const bodyResult = await tryCatch(request.json());
  if (bodyResult.error) {
    throw ApiError.badRequest("Invalid request body.");
  }

  const parsed = contactSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors: getFieldErrors(parsed.error.issues) },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true, message: "Thanks - your message has been sent." });
  }

  await createContactMessage(parsed.data);
  return NextResponse.json({ ok: true, message: "Thanks - your message has been sent. We'll be in touch soon." });
}

export const POST = withApiErrorHandling(
  withRedisRateLimit(postContact, {
    limiter: contactRateLimiter,
    key: (request) => getClientKey(request.headers),
  }),
);
