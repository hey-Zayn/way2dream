export type ServiceIconName =
  | "assessment"
  | "application"
  | "documents"
  | "interview"
  | "visit"
  | "business"
  | "family";

export type VisaService = {
  id: string;
  icon: ServiceIconName;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

export const visaServices: VisaService[] = [
  {
    id: "profile-document-assessment",
    icon: "assessment",
    title: "Profile & Document Assessment",
    description: "Evaluate your travel profile, financial history, and key documents before you apply.",
  },
  {
    id: "application-appointment-handling",
    icon: "application",
    title: "Application & Appointment Handling",
    description: "End-to-end handling of visa forms, embassy appointment slots, and submission timelines.",
  },
  {
    id: "supporting-file-preparation",
    icon: "documents",
    title: "Supporting File Preparation",
    description: "Organize a clear, embassy-ready supporting file with cover letters, itineraries, and proof of ties.",
  },
  {
    id: "interview-preparations",
    icon: "interview",
    title: "Interview Preparations",
    description: "Targeted 1-on-1 mock sessions to help you answer embassy questions clearly and confidently.",
  },
  {
    id: "visit-visa",
    icon: "visit",
    title: "Visit Visa",
    description: "Structured preparation for tourism, holidays, and short personal trips with strong home-country ties.",
  },
  {
    id: "business-visa",
    icon: "business",
    title: "Business Visa",
    description: "Focused file preparation for conferences, trade fairs, and client meetings backed by company records.",
  },
  {
    id: "family-visa",
    icon: "family",
    title: "Family Visa",
    description: "Clear documentation for family visits and reunions, aligning sponsor status and relationship proof.",
  },
];
