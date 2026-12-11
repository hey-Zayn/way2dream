import type { Metadata } from "next";
import { TrustedBy } from "@/components/layout/(Home)/TrustedBy";
import {
  ServiceBreakdownSection,
  ServiceVisaRoutes,
  ServiceWorkflowSection,
  ServicesCta,
  ServicesFaqSection,
  ServicesHero,
} from "@/features/services";

export const metadata: Metadata = {
  title: "Visa Services | Way2Dream",
  description:
    "Explore Way2Dream visa services: Profile & Document Assessment, Application & Appointment Handling, Supporting File Preparation, and Interview Preparations.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Visa Services | Way2Dream",
    description:
      "Profile-first visa preparation for Visit, Business, and Family visas—from assessment to interview readiness.",
    type: "website",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visa Services | Way2Dream",
    description:
      "Profile-first visa preparation for Visit, Business, and Family visas—from assessment to interview readiness.",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <TrustedBy />
      <ServiceBreakdownSection />
      <ServiceVisaRoutes />
      <ServiceWorkflowSection />
      <ServicesFaqSection />
      <ServicesCta />
    </main>
  );
}
