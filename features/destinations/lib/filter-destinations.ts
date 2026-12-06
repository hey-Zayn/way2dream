import { destinationVisaLabels, type Destination, type DestinationRegion, type DestinationVisaType } from "../types";

export type DestinationFilters = { query?: string; region?: DestinationRegion; visaType?: DestinationVisaType };

export function filterDestinations(destinations: Destination[], filters: DestinationFilters): Destination[] {
  const words = filters.query?.trim().toLowerCase().split(/\s+/).filter(Boolean) ?? [];
  return destinations.filter((destination) => {
    const searchable = `${destination.name} ${destination.region} ${destination.visaTypes
      .map((type) => `${type} ${destinationVisaLabels[type]}`)
      .join(" ")}`.toLowerCase();
    const matchesQuery =
      words.length === 0 || words.every((word) => searchable.includes(word));
    const matchesRegion = !filters.region || destination.region === filters.region;
    const matchesVisa = !filters.visaType || destination.visaTypes.includes(filters.visaType);
    return matchesQuery && matchesRegion && matchesVisa;
  });
}
