import { z } from "zod";
import { contactSchema } from "./contact-schema";
import { personalSchema } from "./personal-schema";
import { profileSchema } from "./profile-schema";
import { scheduleSchema } from "./schedule-schema";
import { visaSchema } from "./visa-schema";

export const bookingSchema = z
  .object({
    ...personalSchema.shape,
    ...contactSchema.shape,
    ...visaSchema.shape,
    ...profileSchema.shape,
    ...scheduleSchema.shape,
    consent: z.literal(true),
    website: z.string().max(200).optional(),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.hasRefusal && !value.refusalDetails)
      context.addIssue({ code: "custom", path: ["refusalDetails"], message: "Please describe the refusal." });
  });

export type BookingInput = z.infer<typeof bookingSchema>;
