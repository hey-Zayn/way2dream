export const VISA_REGIONS = [
  "All",
  "Asia",
  "Europe",
  "Middle East",
  "North America",
  "Oceania",
] as const;

export type VisaRegion = Exclude<(typeof VISA_REGIONS)[number], "All">;

export type VisaDestination = {
  slug: string;
  country: string;
  region: VisaRegion;
  description: string;
  image: string;
  imageAlt: string;
};

export const VISA_DESTINATIONS: VisaDestination[] = [
  {
    slug: "united-kingdom",
    country: "United Kingdom",
    region: "Europe",
    description: "Build a clear visitor, study, or work application plan for the UK.",
    image: "/images/countries/UK.webp",
    imageAlt: "Illustrated travel destinations and an airplane",
  },
  {
    slug: "germany",
    country: "Germany",
    region: "Europe",
    description: "Understand the documents and preparation steps for Germany.",
    image: "/images/countries/Germany.webp",
    imageAlt: "Illustrated travel route across Europe",
  },
  {
    slug: "canada",
    country: "Canada",
    region: "North America",
    description: "Explore a profile-first route toward your Canadian visa goals.",
    image: "/images/countries/Canada.webp",
    imageAlt: "Illustrated world map for international travel",
  },
  {
    slug: "australia",
    country: "Australia",
    region: "Oceania",
    description: "Get practical guidance for a well-prepared Australia application.",
    image: "/images/countries/Australia.webp",
    imageAlt: "Illustrated travel destinations and an airplane",
  },
  {
    slug: "united-states",
    country: "United States",
    region: "North America",
    description: "Prepare your documents and interview story with clear next steps.",
    image: "/images/countries/USA.webp",
    imageAlt: "Illustrated travel route across North America",
  },
  {
    slug: "united-arab-emirates",
    country: "United Arab Emirates",
    region: "Middle East",
    description: "Find focused support for visiting, working, or joining family in the UAE.",
    image: "/images/countries/UAE.webp",
    imageAlt: "Illustrated world map for international travel",
  },
  {
    slug: "japan",
    country: "Japan",
    region: "Asia",
    description: "Map your Japan visa preparation around your travel purpose and profile.",
    image: "/images/countries/Japan.webp",
    imageAlt: "Illustrated travel destinations and an airplane",
  },
  {
    slug: "malaysia",
    country: "Malaysia",
    region: "Asia",
    description: "Get a straightforward checklist for your Malaysia application journey.",
    image: "/images/countries/Malaysia.webp",
    imageAlt: "Illustrated travel route across Asia",
  },
];
