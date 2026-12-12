import { destinations } from "@/.velite";
import { COUNTRIES, type CountryItem } from "@/features/landing/data/countries";
import {
  destinationVisaTypes,
  type Destination,
  type DestinationVisaType,
} from "../types";

type ContentDestination = (typeof destinations)[number];
const contentBySlug = new Map(destinations.map((destination) => [destination.slug, destination]));
const allowedVisaTypes = new Set<string>(destinationVisaTypes);

function buildDefaultRequirements(countryName: string): NonNullable<Destination["requirements"]> {
  return [
    {
      visaType: "visit",
      intro: `Core requirements for a ${countryName} Visit Visa application.`,
      items: [
        "Valid passport with at least 6 months remaining validity",
        "Consistent 6-month bank statement & income or employment proof",
        "Day-by-day travel itinerary, hotel bookings, and return ties",
      ],
    },
    {
      visaType: "business",
      intro: `Key records for a ${countryName} Business Visa application.`,
      items: [
        `Official invitation letter from the host company or event in ${countryName}`,
        "Company registration, tax records, and active business bank statements",
        "Employer/company cover letter detailing meeting schedule and funding",
      ],
    },
    {
      visaType: "family",
      intro: `Supporting evidence for a ${countryName} Family Visa application.`,
      items: [
        `Invitation letter and legal status proof from your sponsor in ${countryName}`,
        "Documented relationship proof (FRC, birth, or marriage certificates)",
        "Accommodation details and sponsor/applicant financial support records",
      ],
    },
  ];
}

function buildDefaultProcess(countryName: string): NonNullable<Destination["process"]> {
  return [
    {
      title: "Profile & Document Assessment",
      text: `We review your travel history, finances, and home-country ties against ${countryName} expectations.`,
    },
    {
      title: "Supporting File Preparation",
      text: "We structure your cover letter, itinerary, financial summaries, and host/sponsor letters.",
    },
    {
      title: "Application & Appointment Handling",
      text: `We complete your ${countryName} visa forms accurately and book your available VAC or embassy slot.`,
    },
    {
      title: "Interview Preparations",
      text: "We run 1-on-1 mock Q&A sessions so you can explain your travel plans clearly and confidently.",
    },
  ];
}

function buildDefaultDocuments(countryName: string): string[] {
  return [
    "Valid passport, CNIC, and previous travel stamps or visas",
    "6-month personal or business bank statements with tax returns",
    "Employment letter, leave approval, or business registration proof",
    `Travel itinerary, hotel bookings, or ${countryName} host invitation`,
    "Family registration certificate (FRC) and home-ties evidence",
    "Tailored cover letter and visa application confirmation pack",
  ];
}

function buildDefaultFaqs(countryName: string): NonNullable<Destination["faqs"]> {
  return [
    {
      q: `Which ${countryName} visa types do you handle?`,
      a: `We provide profile-first guidance and file preparation for ${countryName} Visit Visas, Business Visas, and Family Visas.`,
    },
    {
      q: `Can you guarantee a ${countryName} visa approval?`,
      a: `No. Final decisions belong solely to the ${countryName} embassy or immigration authority. We focus on honest assessment and thorough preparation.`,
    },
    {
      q: `How early should I start my ${countryName} application?`,
      a: "Starting 6 to 8 weeks before your planned travel gives enough time to review gaps, prepare supporting documents, and secure an appointment slot.",
    },
    {
      q: "Do you help with embassy appointment booking and interview prep?",
      a: "Yes. We handle portal forms, coordinate available appointment slots, and conduct 1-on-1 mock interview sessions when required.",
    },
  ];
}

function defaultRelatedSlugs(country: CountryItem): string[] {
  const sameRegion = COUNTRIES.filter(
    (candidate) => candidate.slug !== country.slug && candidate.region === country.region,
  ).map((candidate) => candidate.slug);
  const fallback = COUNTRIES.filter(
    (candidate) => candidate.slug !== country.slug && !sameRegion.includes(candidate.slug),
  ).map((candidate) => candidate.slug);
  return [...sameRegion, ...fallback].slice(0, 3);
}

function normalize(country: CountryItem, content?: ContentDestination): Destination {
  const published = content?.status === "published" ? content : undefined;
  const filtered = (content?.visaTypes ?? []).filter((type): type is DestinationVisaType => allowedVisaTypes.has(type));
  const visaTypes: DestinationVisaType[] =
    filtered.length === destinationVisaTypes.length ? filtered : [...destinationVisaTypes];

  const publishedRequirements =
    published?.requirements?.filter((item) => allowedVisaTypes.has(item.visaType)) ?? [];
  const requirements =
    publishedRequirements.length >= destinationVisaTypes.length
      ? publishedRequirements
      : buildDefaultRequirements(country.name);

  return {
    slug: country.slug,
    name: country.name,
    code: country.code,
    region: country.region,
    status: "published",
    popular: content?.popular ?? country.featured ?? false,
    order: content?.order,
    summary:
      published?.summary ??
      `Profile-first guidance and structured file preparation for ${country.name} Visit, Business, and Family visas.`,
    heroImage: content?.heroImage,
    heroImageAlt: content?.heroImageAlt ?? `${country.name} visa guidance`,
    visaTypes,
    seo: published?.seo ?? {
      title: `${country.name} Visa Guidance | Way2Dream`,
      description: `Prepare your ${country.name} Visit, Business, or Family visa with profile-first guidance from Way2Dream.`,
    },
    requirements,
    process: published?.process?.length ? published.process : buildDefaultProcess(country.name),
    documents: published?.documents?.length ? published.documents : buildDefaultDocuments(country.name),
    faqs: published?.faqs?.length ? published.faqs : buildDefaultFaqs(country.name),
    related: content?.related?.length ? content.related : defaultRelatedSlugs(country),
    lastReviewed: published?.lastReviewed ?? "2026-12-06",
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
