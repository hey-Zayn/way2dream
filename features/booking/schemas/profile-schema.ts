import { z } from "zod";
import { incomeRanges } from "@/config/booking";

export const profileSchema = z
  .object({
    occupation: z.string().trim().min(2).max(80),
    employer: z.string().trim().max(120).optional(),
    incomeRange: z.enum(incomeRanges),
    previousTravel: z.string().trim().max(500).optional(),
    hasRefusal: z.boolean(),
    refusalDetails: z.string().trim().max(1000).optional(),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.hasRefusal && !value.refusalDetails)
      context.addIssue({ code: "custom", path: ["refusalDetails"], message: "Please describe the refusal." });
  });

export const profileFields = [
  "occupation",
  "employer",
  "incomeRange",
  "previousTravel",
  "hasRefusal",
  "refusalDetails",
] as const;
