export type DestinationSlug =
  | "united-kingdom"
  | "united-states"
  | "canada"
  | "australia"
  | "germany"
  | "united-arab-emirates"
  | "japan"
  | "malaysia";
export type VisaType = "Student Visa" | "Work Permit" | "Tourist / Visit Visa";
export type Destination = {
  slug: DestinationSlug;
  image: string;
  flagCode: string;
  tagline: string;
};
export type VisaTrack = {
  id: "study" | "work" | "tour";
  eyebrow: string;
  heading: { before: string; highlight: string; after?: string };
  description: string;
  visaType: VisaType;
  destinations: Array<{ slug: DestinationSlug; blurb: string }>;
};
export type DestinationCardProps = {
  country: Destination;
  name: string;
  blurb: string;
  visaType: VisaType;
};
export type CountryFlagProps = { code: string };
export type DestinationSliderProps = {
  slides: Array<{ key: string; content: ReactNode }>;
  heading: ReactNode;
  description: string;
  trackName: string;
  visaType: VisaType;
};
export type VisaTrackSectionProps = { track: VisaTrack };
import type { ReactNode } from "react";

export type BackdropVariant = "study" | "work" | "tour";
export type SectionBackdropProps = { variant: BackdropVariant };
export type TrustStripProps = { visaType: VisaType };
