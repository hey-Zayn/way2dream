import { COUNTRIES } from "./countries";
import type { Destination, DestinationSlug, VisaTrack } from "@/features/landing/types";

const names = new Map(COUNTRIES.map((country) => [country.slug, country.name]));
// TODO(client): review copy
const countryRows: Array<[DestinationSlug, string, string, string]> = [
  ["united-kingdom", "UK.webp", "GB", "Plan study documents around your chosen course."],
  ["united-states", "USA.webp", "US", "Prepare a clear student or visitor application."],
  ["canada", "Canada.webp", "CA", "Organise funds, purpose and supporting documents."],
  ["australia", "Australia.webp", "AU", "Build a focused application for your next step."],
  ["germany", "Germany.webp", "DE", "Prepare your documents for study or employment."],
  ["united-arab-emirates", "UAE.webp", "AE", "Clarify your purpose and documents before applying."],
  ["japan", "Japan.webp", "JP", "Keep your travel or study purpose well documented."],
  ["malaysia", "Malaysia.webp", "MY", "Prepare a practical visitor or student file."],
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
    id: "study",
    eyebrow: "Study destinations",
    heading: { before: "Build your next chapter with a", highlight: "study visa", after: "." },
    description: "Prepare funds, admission and documents for a focused student application.",
    visaType: "Student Visa",
    destinations: [
      { slug: "united-kingdom", blurb: "Plan funds, admission and documents for a UK student file." },
      { slug: "australia", blurb: "Prepare study plans and paperwork for Australia." },
      { slug: "canada", blurb: "Organise admission and funds for a Canada study file." },
      { slug: "germany", blurb: "Prepare enrolment and documents for Germany study plans." },
      { slug: "united-states", blurb: "Set out your study purpose and supporting documents for the US." },
      { slug: "malaysia", blurb: "Organise admission details and documents for Malaysia study." },
      { slug: "japan", blurb: "Prepare study plans and documents for a Japan application." },
    ],
  },
  // TODO(client): review copy
  {
    id: "work",
    eyebrow: "Work destinations",
    heading: { before: "Make room for your", highlight: "next opportunity", after: "." },
    description: "Organise your work permit documents around your role, employer and plans.",
    visaType: "Work Permit",
    destinations: [
      { slug: "canada", blurb: "Match your role and paperwork to Canada's work options." },
      { slug: "germany", blurb: "Match your role and paperwork to Germany's work options." },
      { slug: "united-arab-emirates", blurb: "Organise your role details and documents for the UAE." },
      { slug: "australia", blurb: "Prepare your work plans and paperwork for Australia." },
      { slug: "united-kingdom", blurb: "Set out your role and documents for a UK work file." },
      { slug: "japan", blurb: "Clarify your role and documents for Japan work plans." },
    ],
  },
  // TODO(client): review copy
  {
    id: "tour",
    eyebrow: "Tour destinations",
    heading: { before: "See more of the world with", highlight: "clearer plans", after: "." },
    description: "Prepare a visitor application that clearly explains your purpose and plans.",
    visaType: "Tourist / Visit Visa",
    destinations: [
      { slug: "united-arab-emirates", blurb: "Organise your itinerary and documents for a UAE visit." },
      { slug: "malaysia", blurb: "Plan your itinerary and supporting documents for Malaysia." },
      { slug: "japan", blurb: "Organise your itinerary and documents for a Japan visit." },
      { slug: "united-kingdom", blurb: "Prepare your itinerary and documents for a UK visit." },
      { slug: "united-states", blurb: "Set out your itinerary and documents for a US visit." },
      { slug: "germany", blurb: "Organise travel plans and documents for a Germany visit." },
    ],
  },
];
export function getDestination(slug: DestinationSlug) {
  return destinations.find((item) => item.slug === slug) as Destination;
}
export function getCountryName(slug: string) {
  return names.get(slug) ?? slug;
}
