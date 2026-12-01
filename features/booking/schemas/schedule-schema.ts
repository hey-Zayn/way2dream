import { z } from "zod";
import { consultationTypes, planIds } from "@/config/booking";
import { optionalField } from "./optional-field";
import { isoDate } from "./iso-date";

export const scheduleSchema = z
  .object({
    consultationType: z.enum(consultationTypes),
    office: optionalField(z.string().trim().max(100)),
    planId: z.enum(planIds),
    appointmentDate: isoDate,
    timeSlot: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    notes: optionalField(z.string().trim().max(1000)),
  })
  .strict();

export const scheduleFields = ["consultationType", "office", "planId", "appointmentDate", "timeSlot", "notes"] as const;
