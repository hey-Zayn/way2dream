import { z } from "zod";
import { destinationCountries, visaTypes } from "@/config/booking";

export const visaSchema = z
  .object({
    destinationCountry: z
      .string()
      .refine((value) => destinationCountries.includes(value), "Choose a supported destination."),
    visaType: z.enum(visaTypes),
    travelPurpose: z.string().trim().max(500).optional(),
    plannedTravelDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine(
        (value) => new Date(`${value}T00:00:00Z`) >= new Date(new Date().toISOString().slice(0, 10)),
        "Date cannot be in the past.",
      )
      .optional(),
    travelers: z.number().int().min(1).max(10),
  })
  .strict();

export const visaFields = [
  "destinationCountry",
  "visaType",
  "travelPurpose",
  "plannedTravelDate",
  "travelers",
] as const;
