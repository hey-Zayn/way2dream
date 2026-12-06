import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { bookingHref } from "../../lib/destination-href";
import { destinationVisaLabels } from "../../types";
import type { DestinationSectionProps } from "../../types";

export function VisaTypeCards({ destination }: DestinationSectionProps) {
  if (!destination.visaTypes.length) return null;
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Visa types we handle</p>
        <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
          Choose a starting point for {destination.name}.
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destination.visaTypes.map((visaType) => (
            <Card key={visaType} className="group gap-0 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{destination.region}</p>
              <h3 className="mt-3 font-heading text-h3 font-semibold text-heading">
                {destinationVisaLabels[visaType]}
              </h3>
              <p className="mt-3 text-body">
                Start with a profile assessment and understand your next preparation step.
              </p>
              <Link
                href={bookingHref(destination.name, visaType)}
                className="mt-6 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-2 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Book this consultation
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
