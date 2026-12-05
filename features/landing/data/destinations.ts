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
const track = (
  id: VisaTrack["id"],
  eyebrow: string,
  heading: VisaTrack["heading"],
  description: string,
  visaType: VisaTrack["visaType"],
  slugs: DestinationSlug[],
): VisaTrack => ({
  id,
  eyebrow,
  heading,
  description,
  visaType,
  destinations: slugs.map((slug) => ({
    slug,
    blurb: `${names.get(slug)} guidance for a well-prepared application file.`,
  })),
});
export const visaTracks: VisaTrack[] = [
  // TODO(client): review copy
  track(
    "study",
    "Study destinations",
    { before: "Build your next chapter with a", highlight: "study visa", after: "." },
    "Prepare funds, admission and documents for a focused student application.",
    "Student Visa",
    ["united-kingdom", "australia", "canada", "germany", "united-states", "malaysia", "japan"],
  ),
  // TODO(client): review copy
  track(
    "work",
    "Work destinations",
    { before: "Make room for your", highlight: "next opportunity", after: "." },
    "Organise your work permit documents around your role, employer and plans.",
    "Work Permit",
    ["canada", "germany", "united-arab-emirates", "australia", "united-kingdom", "japan"],
  ),
  // TODO(client): review copy
  track(
    "tour",
    "Tour destinations",
    { before: "See more of the world with", highlight: "clearer plans", after: "." },
    "Prepare a visitor application that clearly explains your purpose and plans.",
    "Tourist / Visit Visa",
    ["united-arab-emirates", "malaysia", "japan", "united-kingdom", "united-states", "germany"],
  ),
];
export function getDestination(slug: DestinationSlug) {
  return destinations.find((item) => item.slug === slug) as Destination;
}
export function getCountryName(slug: string) {
  return names.get(slug) ?? slug;
}
