import { z } from "zod";
import { consultationTypes, planIds } from "@/config/booking";

export const scheduleSchema = z
  .object({
    consultationType: z.enum(consultationTypes),
    office: z.string().trim().max(100).optional(),
    planId: z.enum(planIds),
    appointmentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    timeSlot: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    notes: z.string().trim().max(1000).optional(),
  })
  .strict();

export const scheduleFields = ["consultationType", "office", "planId", "appointmentDate", "timeSlot", "notes"] as const;
