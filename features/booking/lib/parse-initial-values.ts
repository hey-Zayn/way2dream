import { destinationCountries, planIds, visaTypes } from "@/config/booking";
import type { BookingInitialValues } from "@/features/booking/types";

type SearchValue = string | string[] | undefined;
type SearchParams = Record<string, SearchValue>;

function first(value: SearchValue) {
  return Array.isArray(value) ? value[0] : value;
}

function parsePlan(value?: string) {
  const aliases = { consultation: "CONSULTATION", "complete-file": "COMPLETE_FILE", "premium-recovery": "PREMIUM" };
  const normalized = value ? (aliases[value as keyof typeof aliases] ?? value) : undefined;
  return planIds.includes(normalized as (typeof planIds)[number])
    ? (normalized as (typeof planIds)[number])
    : undefined;
}

export function parseInitialValues(query: SearchParams): BookingInitialValues {
  const country = first(query.country);
  const visaType = first(query.visaType);
  return {
    destinationCountry: destinationCountries.includes(country ?? "") ? country : undefined,
    visaType: visaTypes.includes(visaType as (typeof visaTypes)[number])
      ? (visaType as (typeof visaTypes)[number])
      : undefined,
    planId: parsePlan(first(query.plan)),
  };
}
