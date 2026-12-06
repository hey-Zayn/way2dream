import { COUNTRIES } from "./countries";
import type { Destination, DestinationSlug, VisaTrack } from "@/features/landing/types";

const names = new Map(COUNTRIES.map((country) => [country.slug, country.name]));
// TODO(client): review copy
const countryRows: Array<[DestinationSlug, string, string, string]> = [
  ["united-kingdom", "UK.webp", "GB", "Plan visit, business, or family documents clearly."],
  ["united-states", "USA.webp", "US", "Prepare a clear visitor, business, or family file."],
  ["canada", "Canada.webp", "CA", "Organise funds, purpose and supporting documents."],
  ["australia", "Australia.webp", "AU", "Build a focused application for your next trip."],
  ["germany", "Germany.webp", "DE", "Prepare your documents for business or family travel."],
  ["united-arab-emirates", "UAE.webp", "AE", "Clarify your purpose and documents before applying."],
  ["japan", "Japan.webp", "JP", "Keep your travel or business purpose well documented."],
  ["malaysia", "Malaysia.webp", "MY", "Prepare a practical visit or family visa file."],
];
export const destinations: Destination[] = countryRows.map(([slug, image, flagCode, tagline]) => ({
  slug,
  image: `/images/countries/${image}`,
  flagCode,
  tagline,
}));
export const visaTracks: VisaTrack[] = [
  // TODO(client): review copy
  {
    id: "visit",
    eyebrow: "Visit destinations",
    heading: { before: "See more of the world with", highlight: "clearer plans", after: "." },
    description: "Prepare a visit visa file that clearly explains your itinerary, ties, and travel purpose.",
    visaType: "Visit Visa",
    destinations: [
      { slug: "united-arab-emirates", blurb: "Organise your itinerary and documents for a UAE visit." },
      { slug: "malaysia", blurb: "Plan your itinerary and supporting documents for Malaysia." },
      { slug: "japan", blurb: "Organise your itinerary and documents for a Japan visit." },
      { slug: "united-kingdom", blurb: "Prepare your itinerary and documents for a UK visit." },
      { slug: "united-states", blurb: "Set out your itinerary and documents for a US visit." },
      { slug: "germany", blurb: "Organise travel plans and documents for a Germany visit." },
    ],
  },
  // TODO(client): review copy
  {
    id: "business",
    eyebrow: "Business destinations",
    heading: { before: "Prepare smoothly for your", highlight: "business travel", after: "." },
    description: "Organise invitation letters, company documents, and supporting files for international meetings.",
    visaType: "Business Visa",
    destinations: [
      { slug: "united-kingdom", blurb: "Prepare invitation and company records for UK business travel." },
      { slug: "germany", blurb: "Organise trade fair or meeting documents for Germany." },
      { slug: "united-states", blurb: "Prepare your US business trip file and interview readiness." },
      { slug: "united-arab-emirates", blurb: "Clarify your business purpose and documents for the UAE." },
      { slug: "canada", blurb: "Match your business itinerary and paperwork for Canada." },
      { slug: "japan", blurb: "Keep your business meeting documents well structured for Japan." },
    ],
  },
  // TODO(client): review copy
  {
    id: "family",
    eyebrow: "Family destinations",
    heading: { before: "Reunite with loved ones through", highlight: "family visas", after: "." },
    description: "Build a clear, well-documented family visa file with relationship and sponsorship evidence.",
    visaType: "Family Visa",
    destinations: [
      { slug: "united-kingdom", blurb: "Organise sponsorship and relationship records for a UK family visa." },
      { slug: "canada", blurb: "Prepare family ties and supporting evidence for Canada." },
      { slug: "australia", blurb: "Structure your family visa documents clearly for Australia." },
      { slug: "united-states", blurb: "Prepare relationship evidence and interview readiness for the US." },
      { slug: "germany", blurb: "Organise family reunion paperwork and appointments for Germany." },
      { slug: "united-arab-emirates", blurb: "Clarify sponsorship and family travel documents for the UAE." },
    ],
  },
];
export function getDestination(slug: DestinationSlug) {
  return destinations.find((item) => item.slug === slug) as Destination;
}
export function getCountryName(slug: string) {
  return names.get(slug) ?? slug;
}
