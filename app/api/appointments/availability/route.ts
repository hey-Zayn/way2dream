import { NextResponse } from "next/server";
import { z } from "zod";
import { generateDaySlots, isSlotBookable, toStartsAt } from "@/features/booking/lib/slots";
import { db } from "@/lib/db";
import { withApiErrorHandling } from "@/lib/api/with-api-error-handling";
import { withRedisRateLimit } from "@/lib/api/with-redis-rate-limit";
import { availabilityRateLimiter } from "@/lib/redis";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime()), "Invalid date.");
const clientKey = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";

async function getAvailability(request: Request) {
  const date = dateSchema.safeParse(new URL(request.url).searchParams.get("date"));
  if (!date.success) return NextResponse.json({ ok: false, message: "Please provide a valid date." }, { status: 400 });
  const slots = generateDaySlots(date.data);
  const taken = await db.appointment.findMany({
    where: { appointmentDate: new Date(`${date.data}T00:00:00Z`), status: { not: "CANCELLED" } },
    select: { startsAt: true },
  });
  const takenTimes = new Set(taken.map(({ startsAt }) => startsAt.getTime()));
  const response = NextResponse.json({
    ok: true,
    date: date.data,
    slots: slots.map((time) => ({
      time,
      available: isSlotBookable(date.data, time) && !takenTimes.has(toStartsAt(date.data, time).getTime()),
    })),
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const GET = withApiErrorHandling(
  withRedisRateLimit(getAvailability, {
    limiter: availabilityRateLimiter,
    key: (request) => `availability:${clientKey(request)}`,
  }),
);
