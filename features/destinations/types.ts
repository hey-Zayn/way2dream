import type { ReactNode } from "react";

export const destinationVisaTypes = ["study", "work", "visit", "business", "family"] as const;
export const destinationRegions = ["North America", "Europe", "Asia", "Middle East", "Oceania"] as const;

export type DestinationVisaType = (typeof destinationVisaTypes)[number];
export const destinationVisaLabels: Record<DestinationVisaType, string> = {
  study: "Student Visa",
  work: "Work Permit",
  visit: "Tourist / Visit Visa",
  business: "Business Visa",
  family: "Family Sponsorship",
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
export type DestinationsHeroProps = { count: number };
export type DestinationFiltersProps = { destinations: Destination[] };
export type DestinationFilterKey = "q" | "region" | "type" | "sort";
export type DestinationFilterControlsProps = {
  query: string;
  region?: DestinationRegion;
  visaType?: DestinationVisaType;
  sort: DestinationSort;
  hasFilters: boolean;
  onUpdate: (key: DestinationFilterKey, value: string) => void;
  onClear: () => void;
};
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
