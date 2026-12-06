import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingHref } from "../../lib/destination-href";
import type { DestinationWithRelatedProps } from "../../types";
import { DestinationCta } from "./destination-cta";
import { DestinationHero } from "./destination-hero";
import { RelatedDestinations } from "./related-destinations";
import { VisaTypeCards } from "./visa-type-cards";

export function DestinationStub({ destination, related }: DestinationWithRelatedProps) {
  return (
    <>
      <DestinationHero destination={destination} />
      <VisaTypeCards destination={destination} />
      <section className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 md:px-8">
          <div className="rounded-3xl border border-border/80 bg-surface-soft/75 p-8 text-center shadow-xs sm:p-10">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-card text-primary shadow-xs ring-1 ring-border/70">
              <Clock3 className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Guidance coming soon</p>
            <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">
              We&apos;re preparing {destination.name} guidance.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-body sm:text-base">
              Our destination list includes {destination.name}. Speak with Way2Dream to discuss your profile and next
              step while the full country guide is being finalized.
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link href={bookingHref(destination.name, destination.visaTypes[0])}>
                <span>Book an appointment</span>
                <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <RelatedDestinations related={related} />
      <DestinationCta destination={destination} />
      <p className="mx-auto block max-w-7xl px-4 py-8 text-center text-xs text-body sm:px-6 md:px-8">
        Rules change; no outcome is guaranteed.
      </p>
    </>
  );
}
