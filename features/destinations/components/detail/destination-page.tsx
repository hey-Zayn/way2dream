import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingHref } from "../../lib/destination-href";
import { DestinationCta } from "./destination-cta";
import { DestinationFlag } from "./destination-flag";
import { DestinationHero } from "./destination-hero";
import { DestinationStructuredData } from "./destination-structured-data";
import { DocumentsSection } from "./documents-section";
import { FaqSection } from "./faq-section";
import { MdxContent } from "../mdx/mdx-content";
import { ProcessSection } from "./process-section";
import { RelatedDestinations } from "./related-destinations";
import { RequirementsSection } from "./requirements-section";
import { VisaTypeCards } from "./visa-type-cards";
import type { DestinationPageProps } from "../../types";

export function DestinationPage({ destination, related, canonical }: DestinationPageProps) {
  return (
    <>
      <DestinationStructuredData destination={destination} canonical={canonical} />
      <DestinationHero destination={destination} />
      <VisaTypeCards destination={destination} />
      <RequirementsSection destination={destination} />
      <ProcessSection destination={destination} />
      <DocumentsSection destination={destination} />
      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70 bg-surface-soft shadow-card">
              <Image
                src={destination.heroImage ?? "/images/Visa.webp"}
                alt={destination.heroImageAlt ?? `${destination.name} visa guidance`}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-heading/45 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-heading/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                <span className="flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/30">
                  <DestinationFlag code={destination.code} />
                </span>
                <span>{destination.name}</span>
              </div>
            </div>

            <div>
              <span className="inline-flex rounded-pill bg-surface-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Country overview
              </span>
              {destination.body ? (
                <div className="mt-4 [&>h2]:mt-0">
                  <MdxContent code={destination.body} />
                </div>
              ) : (
                <div className="mt-4">
                  <h2 className="font-heading text-h2 font-semibold tracking-tight text-heading">
                    {destination.name} visa preparation
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-body">
                    Whether you are planning a Visit, Business, or Family trip to {destination.name}, we help you
                    organize your supporting file, verify financial and home-ties records, handle application forms and
                    appointments, and prepare for any required interview.
                  </p>
                </div>
              )}
              <Button asChild className="mt-7">
                <Link href={bookingHref(destination.name, destination.visaTypes[0])}>
                  <span>Book {destination.name} consultation</span>
                  <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <FaqSection faqs={destination.faqs ?? []} />
      <RelatedDestinations related={related} />
      <DestinationCta destination={destination} />
      <p className="mx-auto block max-w-7xl px-4 py-8 text-center text-xs text-body sm:px-6 md:px-8">
        Rules change; no outcome is guaranteed. Last reviewed:{" "}
        {destination.lastReviewed ? new Date(destination.lastReviewed).toLocaleDateString("en-GB") : "not yet reviewed"}
        .
      </p>
    </>
  );
}
