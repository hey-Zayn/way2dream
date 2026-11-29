export const bookingConfig = {
  timezone: "Asia/Karachi",
  utcOffset: "+05:00",
  workingDays: [1, 2, 3, 4, 5, 6] as const,
  dayStart: "10:00",
  dayEnd: "18:00",
  slotMinutes: 60,
  minLeadHours: 12,
  maxAdvanceDays: 60,
} as const;

// TODO(client): confirm appointment hours with the consultancy.

export const genders = ["MALE", "FEMALE", "NON_BINARY", "PREFER_NOT_TO_SAY"] as const;
export const maritalStatuses = ["SINGLE", "MARRIED", "DIVORCED", "WIDOWED", "PREFER_NOT_TO_SAY"] as const;
export const preferredContact = ["PHONE", "WHATSAPP", "EMAIL"] as const;
export const consultationTypes = ["IN_PERSON", "PHONE", "VIDEO"] as const;
export const planIds = ["CONSULTATION", "COMPLETE_FILE", "PREMIUM"] as const;
export const planNames = {
  CONSULTATION: "Consultation",
  COMPLETE_FILE: "Complete File",
  PREMIUM: "Premium / Refusal Recovery",
} as const;
export const incomeRanges = ["UNDER_50K", "50K_100K", "100K_250K", "250K_500K", "OVER_500K"] as const;
export const visaTypes = [
  "Tourist / Visit Visa",
  "Student Visa",
  "Work Permit",
  "Business Visa",
  "Family Sponsorship",
] as const;
export const visaFinderCountries = [
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Schengen (Europe)",
  "United Arab Emirates",
] as const;
export const destinationCountries = COUNTRIES.map((country) => country.name).concat(
  "Schengen (Europe)",
) as readonly string[];

export type BookingPlanId = (typeof planIds)[number];
export type ConsultationType = (typeof consultationTypes)[number];
import { COUNTRIES } from "@/features/landing/data/countries";
