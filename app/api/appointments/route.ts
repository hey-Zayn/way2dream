import { after } from "next/server";
import { NextResponse } from "next/server";
import { isSlotBookable } from "@/features/booking/lib/slots";
import { createAppointment, SlotTakenError } from "@/features/booking/services/create-appointment";
import { notifyAdminAfterAppointment } from "@/features/booking/services/notify-admin";
import { parseAppointmentRequest } from "@/features/booking/services/parse-appointment-request";
import { ApiError } from "@/lib/api/api-error";
import { assertSameOrigin } from "@/lib/api/assert-same-origin";
import { clientKey } from "@/lib/api/client-key";
import { withApiErrorHandling } from "@/lib/api/with-api-error-handling";
import { withRedisRateLimit } from "@/lib/api/with-redis-rate-limit";
import { appointmentRateLimiter } from "@/lib/redis";

const slotTaken = () =>
  NextResponse.json(
    { ok: false, code: "SLOT_TAKEN", message: "That appointment slot is no longer available." },
    { status: 409 },
  );

async function postAppointment(request: Request) {
  assertSameOrigin(request);
  const parsed = await parseAppointmentRequest(request);
  if (parsed.error) return parsed.error;
  if (parsed.data.hpToken) throw ApiError.badRequest("Invalid request.");
  if (!isSlotBookable(parsed.data.appointmentDate, parsed.data.timeSlot)) return slotTaken();
  let appointment;
  try {
    appointment = await createAppointment(parsed.data);
  } catch (error) {
    if (error instanceof SlotTakenError) return slotTaken();
    throw error;
  }
  after(() =>
    notifyAdminAfterAppointment(
      {
        ...parsed.data,
        referenceCode: appointment.referenceCode,
        cnicLast4: appointment.cnicLast4,
        passportLast4: appointment.passportLast4,
      },
      appointment.id,
    ),
  );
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
