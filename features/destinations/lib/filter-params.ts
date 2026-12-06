import {
  destinationRegions,
  destinationVisaTypes,
  type DestinationFilterState,
  type DestinationRegion,
  type DestinationVisaType,
} from "../types";

function region(value: string | null): DestinationRegion | undefined {
  return value && destinationRegions.includes(value as DestinationRegion) ? (value as DestinationRegion) : undefined;
}

function visaType(value: string | null): DestinationVisaType | undefined {
  return value && destinationVisaTypes.includes(value as DestinationVisaType)
    ? (value as DestinationVisaType)
    : undefined;
}

export function parseFilters(search: string): DestinationFilterState {
  const params = new URLSearchParams(search);
  const page = Number(params.get("page"));
  return {
    query: params.get("q") ?? "",
    region: region(params.get("region")),
    visaType: visaType(params.get("type")),
    sort: params.get("sort") === "name" ? "name" : "popular",
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
  };
}

export function toSearchString(state: DestinationFilterState): string {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.region) params.set("region", state.region);
  if (state.visaType) params.set("type", state.visaType);
  if (state.sort !== "popular") params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));
  const value = params.toString();
  return value ? `?${value}` : "";
}
