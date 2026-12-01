import { contactFields } from "@/features/booking/schemas/contact-schema";
import { personalFields } from "@/features/booking/schemas/personal-schema";
import { profileFields } from "@/features/booking/schemas/profile-schema";
import { scheduleFields } from "@/features/booking/schemas/schedule-schema";
import { visaFields } from "@/features/booking/schemas/visa-schema";
import type { BookingStep } from "@/features/booking/types";

export const stepFields = {
  1: [...personalFields, "cnic", "passportNumber", "passportExpiry"] as const,
  2: contactFields,
  3: visaFields,
  4: profileFields,
  5: scheduleFields,
} as const;
export const fieldStep: Record<string, BookingStep> = Object.fromEntries(
  Object.entries(stepFields).flatMap(([step, fields]) => fields.map((field) => [field, Number(step)])),
) as Record<string, BookingStep>;
