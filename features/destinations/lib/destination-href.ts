import { destinationVisaLabels, type DestinationVisaType } from "../types";

export function destinationHref(slug: string): string {
  return `/visas/${encodeURIComponent(slug)}`;
}

export function bookingHref(country: string, visaType?: DestinationVisaType): string {
  const params = new URLSearchParams({ country });
  if (visaType) params.set("visaType", destinationVisaLabels[visaType]);
  return `/book-appointment?${params.toString()}`;
}
