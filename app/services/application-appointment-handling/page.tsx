import type { Metadata } from "next";
import { getServiceBySlug, ServiceDetailPage } from "@/features/services";

const service = getServiceBySlug("application-appointment-handling")!;

export const metadata: Metadata = {
  title: `${service.title} | Way2Dream`,
  description: service.description,
  alternates: { canonical: `/services/${service.slug}` },
  openGraph: {
    title: `${service.title} | Way2Dream`,
    description: service.description,
    type: "article",
    url: `/services/${service.slug}`,
    images: [{ url: service.heroImage, alt: service.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${service.title} | Way2Dream`,
    description: service.description,
  },
};

export default function ApplicationAppointmentHandlingPage() {
  return <ServiceDetailPage service={service} />;
}
