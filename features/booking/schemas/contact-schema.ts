import { z } from "zod";
import { preferredContact } from "@/config/booking";

const phone = z.string().regex(/^\+[1-9]\d{7,14}$/, "Use international format.");
export const contactSchema = z
  .object({
    cnic: z
      .string()
      .trim()
      .regex(/^\d{5}-?\d{7}-?\d$/, "Enter a valid CNIC.")
      .transform((value) => value.replaceAll("-", ""))
      .optional(),
    passportNumber: z
      .string()
      .trim()
      .regex(/^[A-Za-z0-9]{6,9}$/)
      .transform((value) => value.toUpperCase())
      .optional(),
    passportExpiry: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine((value) => new Date(`${value}T00:00:00Z`) > new Date(), "Passport must be valid.")
      .optional(),
    email: z.string().trim().email().max(254),
    phone,
    whatsapp: phone.optional(),
    preferredContact: z.enum(preferredContact),
  })
  .strict();

export const contactFields = [
  "cnic",
  "passportNumber",
  "passportExpiry",
  "email",
  "phone",
  "whatsapp",
  "preferredContact",
] as const;
