import { z } from "zod";
import { preferredContact } from "@/config/booking";
import { optionalField } from "./optional-field";
import { isoDate } from "./iso-date";

const phone = z.string().regex(/^\+[1-9]\d{7,14}$/, "Use international format.");
export const contactSchema = z
  .object({
    cnic: optionalField(
      z
        .string()
        .trim()
        .regex(/^\d{5}-?\d{7}-?\d$/, "Enter a valid CNIC.")
        .transform((value) => value.replaceAll("-", "")),
    ),
    passportNumber: optionalField(
      z
        .string()
        .trim()
        .regex(/^[A-Za-z0-9]{6,9}$/)
        .transform((value) => value.toUpperCase()),
    ),
    passportExpiry: optionalField(
      isoDate.refine((value) => new Date(`${value}T00:00:00Z`) > new Date(), "Passport must be valid."),
    ),
    email: z.string().trim().email().max(254),
    phone,
    whatsapp: optionalField(phone),
    preferredContact: z.enum(preferredContact),
  })
  .strict();

export const contactFields = ["email", "phone", "whatsapp", "preferredContact"] as const;
