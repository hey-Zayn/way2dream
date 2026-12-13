import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { Highlight } from "@/components/ui/section-header";
import { BookingSidebar } from "@/features/booking/components/booking-sidebar";
import { BookingWizard } from "@/features/booking/components/booking-wizard";
import { BookingWizardSkeleton } from "@/features/booking/components/booking-wizard-skeleton";
import { parseInitialValues } from "@/features/booking/lib/parse-initial-values";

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

async function BookingWizardWithPrefill({ searchParams }: { searchParams: SearchParams }) {
  return <BookingWizard initialValues={parseInitialValues(await searchParams)} />;
}

export default function BookAppointmentPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      <Section tone="soft" className="relative isolate overflow-hidden pb-12 sm:pb-16">
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-surface-soft via-surface-soft/90 to-surface-soft/35"
        />
        <div className="relative z-10 max-w-3xl">
          <p className="inline-flex rounded-pill bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Book appointment
          </p>
          <h1 className="mt-4 font-heading text-h1 font-semibold tracking-tight text-heading">
            Book your <Highlight>profile assessment</Highlight>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            Share a little about your plans and we&apos;ll help you understand the clearest next step.
          </p>
        </div>
      </Section>

      <Section className="pt-8 sm:pt-12">
        <div className="grid min-w-0 items-start gap-8 lg:-mt-24 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
          <div className="min-w-0">
            <Suspense fallback={<BookingWizardSkeleton />}>
              <BookingWizardWithPrefill searchParams={searchParams} />
            </Suspense>
          </div>
          <BookingSidebar />
        </div>
      </Section>
    </main>
  );
}
