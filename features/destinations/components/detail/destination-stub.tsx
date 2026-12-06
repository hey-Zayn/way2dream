import Link from "next/link";
import { Button } from "@/components/ui/button";
import { bookingHref } from "../../lib/destination-href";
import type { DestinationWithRelatedProps } from "../../types";
import { DestinationHero } from "./destination-hero";
import { RelatedDestinations } from "./related-destinations";

export function DestinationStub({ destination, related }: DestinationWithRelatedProps) {
  return (
    <>
      <DestinationHero destination={destination} />
      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Guidance coming soon</p>
          <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
            We&apos;re preparing {destination.name} guidance.
          </h2>
          <p className="mt-5 leading-relaxed text-body">
            Our destination list includes {destination.name}. Speak with Way2Dream to discuss your profile and next step
            while the full guide is being prepared.
          </p>
          <Button asChild className="mt-7">
            <Link href={bookingHref(destination.name)}>Book an appointment</Link>
          </Button>
        </div>
      </section>
      <RelatedDestinations related={related} />
      <p className="mx-auto block max-w-7xl px-4 py-8 text-center text-xs text-body sm:px-6 md:px-8">
        Rules change; no outcome is guaranteed.
      </p>
    </>
  );
}
