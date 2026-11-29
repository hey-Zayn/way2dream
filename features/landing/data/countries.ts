export type CountryRegion = "North America" | "Europe" | "Asia" | "Middle East" | "Oceania";

export type CountryItem = {
  slug: string;
  name: string;
  /** ISO 3166-1 alpha-2 code, used for the flag image */
  code: string;
  region: CountryRegion;
  /** Approximate centre, used to place the pin on the map */
  lat: number;
  lng: number;
  /** Featured countries always show a pin on the map */
  featured?: boolean;
};

/**
 * Placeholder list — edit freely. Slugs should match your /visas/[slug] pages.
 */
export const COUNTRIES: CountryItem[] = [
  // North America
  {
    slug: "united-states",
    name: "United States",
    code: "US",
    region: "North America",
    lat: 39,
    lng: -98,
    featured: true,
  },
  { slug: "canada", name: "Canada", code: "CA", region: "North America", lat: 57, lng: -101, featured: true },

  // Europe
  { slug: "austria", name: "Austria", code: "AT", region: "Europe", lat: 47.5, lng: 14.5 },
  { slug: "belgium", name: "Belgium", code: "BE", region: "Europe", lat: 50.6, lng: 4.6 },
  { slug: "czech-republic", name: "Czech Republic", code: "CZ", region: "Europe", lat: 49.8, lng: 15.5 },
  { slug: "denmark", name: "Denmark", code: "DK", region: "Europe", lat: 56, lng: 9.5 },
  { slug: "finland", name: "Finland", code: "FI", region: "Europe", lat: 63, lng: 26 },
  { slug: "france", name: "France", code: "FR", region: "Europe", lat: 46.6, lng: 2.4 },
  { slug: "germany", name: "Germany", code: "DE", region: "Europe", lat: 51, lng: 10.4, featured: true },
  { slug: "hungary", name: "Hungary", code: "HU", region: "Europe", lat: 47.2, lng: 19.4 },
  { slug: "ireland", name: "Ireland", code: "IE", region: "Europe", lat: 53.2, lng: -8 },
  { slug: "italy", name: "Italy", code: "IT", region: "Europe", lat: 42.8, lng: 12.5 },
  { slug: "netherlands", name: "Netherlands", code: "NL", region: "Europe", lat: 52.2, lng: 5.5 },
  { slug: "norway", name: "Norway", code: "NO", region: "Europe", lat: 62, lng: 9 },
  { slug: "poland", name: "Poland", code: "PL", region: "Europe", lat: 52, lng: 19.4 },
  { slug: "portugal", name: "Portugal", code: "PT", region: "Europe", lat: 39.6, lng: -8 },
  { slug: "spain", name: "Spain", code: "ES", region: "Europe", lat: 40.2, lng: -3.7 },
  { slug: "sweden", name: "Sweden", code: "SE", region: "Europe", lat: 62, lng: 16 },
  { slug: "switzerland", name: "Switzerland", code: "CH", region: "Europe", lat: 46.8, lng: 8.2 },
  { slug: "united-kingdom", name: "United Kingdom", code: "GB", region: "Europe", lat: 54, lng: -2.5, featured: true },

  // Asia
  { slug: "china", name: "China", code: "CN", region: "Asia", lat: 35, lng: 103 },
  { slug: "japan", name: "Japan", code: "JP", region: "Asia", lat: 36.5, lng: 138, featured: true },
  { slug: "malaysia", name: "Malaysia", code: "MY", region: "Asia", lat: 4, lng: 102, featured: true },
  { slug: "singapore", name: "Singapore", code: "SG", region: "Asia", lat: 1.35, lng: 103.8 },
  { slug: "south-korea", name: "South Korea", code: "KR", region: "Asia", lat: 36.5, lng: 128 },
  { slug: "thailand", name: "Thailand", code: "TH", region: "Asia", lat: 15, lng: 101 },

  // Middle East
  { slug: "qatar", name: "Qatar", code: "QA", region: "Middle East", lat: 25.3, lng: 51.2 },
  { slug: "saudi-arabia", name: "Saudi Arabia", code: "SA", region: "Middle East", lat: 24, lng: 45 },
  { slug: "turkey", name: "Turkey", code: "TR", region: "Middle East", lat: 39, lng: 35 },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    code: "AE",
    region: "Middle East",
    lat: 24,
    lng: 54.4,
    featured: true,
  },

  // Oceania
  { slug: "australia", name: "Australia", code: "AU", region: "Oceania", lat: -25, lng: 134, featured: true },
  { slug: "new-zealand", name: "New Zealand", code: "NZ", region: "Oceania", lat: -41.5, lng: 173 },
];
