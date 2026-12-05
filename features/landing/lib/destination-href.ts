import { getCountryName } from "@/features/landing/data/destinations";
import type { VisaType } from "@/features/landing/types";

export function buildApplyHref({ country, visaType }: { country?: string; visaType?: VisaType }) {
  const params = new URLSearchParams();
  if (country) params.set("country", getCountryName(country));
  if (visaType) params.set("visaType", visaType);
  return `/book-appointment?${params.toString()}`;
}
