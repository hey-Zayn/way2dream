import { destinations } from "@/.velite";
import { COUNTRIES } from "@/features/landing/data/countries";
import { destinationVisaTypes, type Destination, type DestinationStatus, type DestinationVisaType } from "../types";

const allowedVisaTypes = new Set<string>(destinationVisaTypes);

type ContentDestination = (typeof destinations)[number];
const contentBySlug = new Map(destinations.map((destination) => [destination.slug, destination]));

function normalize(country: (typeof COUNTRIES)[number], content?: ContentDestination): Destination {
  const published = content?.status === "published" ? content : undefined;
  const status: DestinationStatus = published ? "published" : "stub";
  const filtered = (content?.visaTypes ?? []).filter((type): type is DestinationVisaType => allowedVisaTypes.has(type));
  const visaTypes: DestinationVisaType[] =
    filtered.length === destinationVisaTypes.length ? filtered : [...destinationVisaTypes];
  return {
    slug: country.slug,
    name: country.name,
    code: country.code,
    region: country.region,
    status,
    popular: content?.popular ?? country.featured ?? false,
    order: content?.order,
    summary: published?.summary,
    heroImage: content?.heroImage,
    heroImageAlt: content?.heroImageAlt,
    visaTypes,
    seo: published?.seo,
    requirements: published?.requirements?.filter((item) => allowedVisaTypes.has(item.visaType)),
    process: published?.process,
    documents: published?.documents,
    faqs: published?.faqs,
    related: content?.related ?? [],
    lastReviewed: published?.lastReviewed,
    body: published?.body,
  };
}

export function listDestinations(): Destination[] {
  return COUNTRIES.map((country) => normalize(country, contentBySlug.get(country.slug)));
}

export function getDestination(slug: string): Destination | undefined {
  const country = COUNTRIES.find((item) => item.slug === slug);
  return country ? normalize(country, contentBySlug.get(slug)) : undefined;
}

export function listStubs(): Destination[] {
  return listDestinations().filter((destination) => destination.status === "stub");
}

export function getRelated(slug: string): Destination[] {
  const destination = getDestination(slug);
  if (!destination) return [];
  return destination.related
    .map((relatedSlug) => getDestination(relatedSlug))
    .filter((item): item is Destination => Boolean(item));
}
