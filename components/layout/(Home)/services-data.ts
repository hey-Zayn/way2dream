export type ServiceIconName =
  | "profile"
  | "documents"
  | "application"
  | "refusal"
  | "student"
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
    id: "profile-assessment",
    icon: "profile",
    title: "Profile assessment",
    description: "Understand your travel goals, strengths, and preparation priorities before you apply.",
  },
  {
    id: "document-preparation",
    icon: "documents",
    title: "Document preparation",
    description: "Build a clear, organized document set that supports the story your application needs to tell.",
  },
  {
    id: "application-support",
    icon: "application",
    title: "Application support",
    description: "Get practical guidance through forms, supporting statements, appointments, and submission steps.",
  },
  {
    id: "refusal-recovery",
    icon: "refusal",
    title: "Refusal recovery",
    description: "Review what went wrong, identify the gaps, and plan a more informed next application.",
  },
  {
    id: "student-guidance",
    icon: "student",
    title: "Student visa guidance",
    description: "Prepare for your study journey with guidance on documents, purpose, and application readiness.",
  },
  {
    id: "family-visit-guidance",
    icon: "family",
    title: "Family & visit visas",
    description: "Prepare a thoughtful visit application for family time, short trips, and meaningful reunions.",
  },
];
