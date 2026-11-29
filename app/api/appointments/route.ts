import { after } from "next/server";
import { NextResponse } from "next/server";
import { bookingSchema } from "@/features/booking/schemas/booking-schema";
import { createAppointment, SlotTakenError } from "@/features/booking/services/create-appointment";
import { isSlotBookable } from "@/features/booking/lib/slots";
import { sendAppointmentEmails } from "@/lib/email";
import { db } from "@/lib/db";
import { ApiError } from "@/lib/api/api-error";
import { assertSameOrigin } from "@/lib/api/assert-same-origin";
import { withApiErrorHandling } from "@/lib/api/with-api-error-handling";
import { withRedisRateLimit } from "@/lib/api/with-redis-rate-limit";
import { appointmentRateLimiter } from "@/lib/redis";

const MAX_BODY_BYTES = 16 * 1024;
const clientKey = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";
const fieldErrors = (issues: { path: PropertyKey[]; message: string }[]) =>
  Object.fromEntries(
    issues.flatMap((issue) => (typeof issue.path[0] === "string" ? [[issue.path[0], issue.message]] : [])),
  );

async function postAppointment(request: Request) {
  assertSameOrigin(request);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES)
    throw ApiError.badRequest("Request body is too large.");
  let body: unknown;
  try {
    const bodyText = await request.text();
    if (new TextEncoder().encode(bodyText).byteLength > MAX_BODY_BYTES)
      throw ApiError.badRequest("Request body is too large.");
    body = JSON.parse(bodyText) as unknown;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw ApiError.badRequest("Invalid request body.");
  }
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors: fieldErrors(parsed.error.issues) },
      { status: 400 },
    );
  if (parsed.data.website)
    return NextResponse.json({ ok: true, message: "Thanks - your request has been received." }, { status: 201 });
  if (!isSlotBookable(parsed.data.appointmentDate, parsed.data.timeSlot))
    return NextResponse.json(
      { ok: false, code: "SLOT_UNAVAILABLE", message: "That appointment slot is no longer available." },
      { status: 409 },
    );
  let appointment;
  try {
    appointment = await createAppointment(parsed.data);
  } catch (error) {
    if (error instanceof SlotTakenError)
      return NextResponse.json(
        { ok: false, code: "SLOT_TAKEN", message: "That appointment slot is no longer available." },
        { status: 409 },
      );
    throw error;
  }
  after(async () => {
    try {
      const result = await sendAppointmentEmails({
        ...parsed.data,
        referenceCode: appointment.referenceCode,
        date: parsed.data.appointmentDate,
        cnicLast4: appointment.cnicLast4,
        passportLast4: appointment.passportLast4,
      });
      const now = new Date();
      if (result.admin)
        await db.appointment.update({ where: { id: appointment.id }, data: { adminNotifiedAt: now } });
      if (result.applicant)
        await db.appointment.update({ where: { id: appointment.id }, data: { confirmationSentAt: now } });
      if (!result.admin || !result.applicant)
        console.error("Appointment email failure", {
          referenceCode: appointment.referenceCode,
          errorName: "EmailDeliveryError",
        });
    } catch {
      console.error("Appointment email failure", {
        referenceCode: appointment.referenceCode,
        errorName: "EmailDeliveryError",
      });
    }
  });
  return NextResponse.json(
    {
      ok: true,
      referenceCode: appointment.referenceCode,
      appointment: {
        date: parsed.data.appointmentDate,
        timeSlot: parsed.data.timeSlot,
        consultationType: parsed.data.consultationType,
        planId: parsed.data.planId,
      },
    },
    { status: 201 },
  );
}

export const POST = withApiErrorHandling(
  withRedisRateLimit(postAppointment, {
    limiter: appointmentRateLimiter,
    key: (request) => `appointment:${clientKey(request)}`,
  }),
);
