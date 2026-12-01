import { z } from "zod";
import { incomeRanges } from "@/config/booking";
import { optionalField } from "./optional-field";

export const profileSchema = z
  .object({
    occupation: z.string().trim().min(2).max(80),
    employer: optionalField(z.string().trim().max(120)),
    incomeRange: z.enum(incomeRanges),
    previousTravel: optionalField(z.string().trim().max(500)),
    hasRefusal: z.boolean(),
    refusalDetails: optionalField(z.string().trim().max(1000)),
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
