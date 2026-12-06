import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export const destinationVisaTypes = ["visit", "business", "family"] as const;
export const destinationRegions = ["North America", "Europe", "Asia", "Middle East", "Oceania"] as const;

export type DestinationVisaType = (typeof destinationVisaTypes)[number];
export const destinationVisaLabels: Record<DestinationVisaType, string> = {
  visit: "Visit Visa",
  business: "Business Visa",
  family: "Family Visa",
};
export type DestinationRegion = "North America" | "Europe" | "Asia" | "Middle East" | "Oceania";
export type DestinationStatus = "published" | "stub";

export type Destination = {
  slug: string;
  name: string;
  code: string;
  region: DestinationRegion;
  status: DestinationStatus;
  popular: boolean;
  order?: number;
  summary?: string;
  heroImage?: string;
  heroImageAlt?: string;
  visaTypes: DestinationVisaType[];
  seo?: { title: string; description: string };
  requirements?: { visaType: DestinationVisaType; intro?: string; items: string[] }[];
  process?: { title: string; text: string }[];
  documents?: string[];
  faqs?: { q: string; a: string }[];
  related: string[];
  lastReviewed?: string;
  body?: string;
};

export type DestinationSort = "popular" | "name";
export type DestinationCardProps = { destination: Destination };
export type DestinationGridProps = { destinations: Destination[] };
export type DestinationsHeroProps = { count: number; regionCount: number; visaTypeCount: number };
export type DestinationExplorerProps = { destinations: Destination[] };
export type DestinationFilterState = {
  query: string;
  region?: DestinationRegion;
  visaType?: DestinationVisaType;
  sort: DestinationSort;
  page: number;
};
export type ExplorerState = DestinationFilterState & { searchKey: number };
export type ExplorerAction =
  | { type: "SET_QUERY"; value: string }
  | { type: "SET_REGION"; value?: DestinationRegion }
  | { type: "SET_TYPE"; value?: DestinationVisaType }
  | { type: "SET_SORT"; value: DestinationSort }
  | { type: "SET_PAGE"; value: number }
  | { type: "CLEAR"; value?: "query" | "region" | "visaType" }
  | { type: "HYDRATE"; value: DestinationFilterState };
export type FacetCounts = { regions: Record<DestinationRegion, number>; visaTypes: Record<DestinationVisaType, number> };
export type ChipProps = {
  value: string;
  label: string;
  selected?: boolean;
  disabled?: boolean;
  count?: number;
  icon?: LucideIcon;
  onPressedChange?: (value: string) => void;
  onRemove?: () => void;
  removeLabel?: string;
};
export type DestinationSearchProps = { query: string; onQueryChange: (value: string) => void };
export type DestinationFilterBarProps = {
  query: string;
  region?: DestinationRegion;
  visaType?: DestinationVisaType;
  sort: DestinationSort;
  counts: FacetCounts;
  onQueryChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onVisaTypeChange: (value: string) => void;
  onSortChange: (value: string) => void;
};
export type ActiveFiltersProps = {
  query: string;
  region?: DestinationRegion;
  visaType?: DestinationVisaType;
  onClear: () => void;
  onRemoveQuery: () => void;
  onRemoveRegion: () => void;
  onRemoveVisaType: () => void;
};
export type DestinationPaginationProps = {
  page: number;
  totalPages: number;
  filters: DestinationFilterState;
  onPageChange: (page: number) => void;
};
export type DestinationsEmptyProps = { onClear: () => void };
export type DestinationResultsProps = { total: number; page: number; pageSize: number };
export type DestinationSectionProps = { destination: Destination };
export type DestinationFaqProps = { faqs: NonNullable<Destination["faqs"]> };
export type DestinationStructuredDataProps = { destination: Destination; canonical: string };
export type MdxContentProps = { code?: string };
export type MdxChildrenProps = { children?: ReactNode };
export type MdxStepsProps = { items: { title: string; text: string }[] };
export type MdxRequirementsProps = { items: string[]; intro?: string };
export type MdxVisaCtaProps = { country: string; visaType: DestinationVisaType; children?: ReactNode };
export type MdxModule = { default: (props: { components: Record<string, unknown> }) => ReactNode };
export type DestinationFlagProps = { code: string };
export type DestinationWithRelatedProps = DestinationSectionProps & { related: Destination[] };
export type DestinationRelatedProps = { related: Destination[] };
export type DestinationPageProps = DestinationWithRelatedProps & { canonical: string };
export type DestinationRouteContentProps = { params: Promise<{ slug: string }> };
