import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Highlight } from "@/components/ui/section-header";
import { BookingSidebar } from "@/features/booking/components/booking-sidebar";
import { BookingWizard } from "@/features/booking/components/booking-wizard";
import { destinationCountries, planIds, visaTypes } from "@/config/booking";
import type { BookingInitialValues } from "@/features/booking/types";

export const metadata: Metadata = {
  title: "Book an Appointment | Way2Dream",
  description: "Start a conversation with Way2Dream about your visa plans and next steps.",
  alternates: { canonical: "/book-appointment" },
  openGraph: {
    title: "Book an Appointment | Way2Dream",
    description: "Start a conversation about your visa plans.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book an Appointment | Way2Dream",
    description: "Start a conversation about your visa plans.",
  },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BookAppointmentPage({ searchParams }: { searchParams: SearchParams }) {
  const query = await searchParams;
  const country = first(query.country);
  const visaType = first(query.visaType);
  const plan = first(query.plan);
  const planParam =
    plan === "consultation"
      ? "CONSULTATION"
      : plan === "complete-file"
        ? "COMPLETE_FILE"
        : plan === "premium-recovery"
          ? "PREMIUM"
          : plan;
  const initialValues: BookingInitialValues = {
    destinationCountry: country && destinationCountries.includes(country) ? country : undefined,
    visaType:
      visaType && visaTypes.includes(visaType as (typeof visaTypes)[number])
        ? (visaType as (typeof visaTypes)[number])
        : undefined,
    planId: planIds.includes(planParam as (typeof planIds)[number])
      ? (planParam as (typeof planIds)[number])
      : undefined,
  };
  return (
    <main>
      <Section tone="soft" className="pb-12 sm:pb-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Book appointment</p>
          <h1 className="mt-4 font-heading text-display font-semibold tracking-tight text-heading">
            Book your <Highlight>profile assessment</Highlight>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            Share a little about your plans and we&apos;ll help you understand the clearest next step.
          </p>
        </div>
      </Section>
      <Section className="pt-8 sm:pt-12">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.7fr)]">
          <div className="min-w-0">
            <BookingWizard initialValues={initialValues} />
          </div>
          <BookingSidebar />
        </div>
      </Section>
    </main>
  );
}
