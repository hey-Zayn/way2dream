import type { Destination, DestinationRegion, DestinationVisaType } from "../types";

export type DestinationFilters = { query?: string; region?: DestinationRegion; visaType?: DestinationVisaType };

export function filterDestinations(destinations: Destination[], filters: DestinationFilters): Destination[] {
  const query = filters.query?.trim().toLowerCase();
  return destinations.filter((destination) => {
    const matchesQuery =
      !query ||
      `${destination.name} ${destination.region} ${destination.visaTypes.join(" ")}`.toLowerCase().includes(query);
    const matchesRegion = !filters.region || destination.region === filters.region;
    const matchesVisa = !filters.visaType || destination.visaTypes.includes(filters.visaType);
    return matchesQuery && matchesRegion && matchesVisa;
  });
}
