import { z } from "zod";
import { genders, maritalStatuses } from "@/config/booking";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD.");
const validBirthDate = isoDate.refine((value) => {
  const date = new Date(`${value}T00:00:00Z`);
  const now = new Date();
  const oldest = new Date(Date.UTC(now.getUTCFullYear() - 100, now.getUTCMonth(), now.getUTCDate()));
  return date <= now && date >= oldest;
}, "Enter a valid date of birth.");

export const personalSchema = z
  .object({
    fullName: z.string().trim().min(2).max(80),
    fatherName: z.string().trim().min(2).max(80),
    dateOfBirth: validBirthDate,
    gender: z.enum(genders),
    maritalStatus: z.enum(maritalStatuses),
    city: z.string().trim().min(2).max(60),
  })
  .strict();

export const personalFields = ["fullName", "fatherName", "dateOfBirth", "gender", "maritalStatus", "city"] as const;
