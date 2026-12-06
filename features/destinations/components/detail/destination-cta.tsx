import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getWhatsAppHref } from "@/config/site";
import { bookingHref } from "../../lib/destination-href";
import type { DestinationSectionProps } from "../../types";

export function DestinationCta({ destination }: DestinationSectionProps) {
  const message = `Hello Way2Dream, I would like help with my ${destination.name} visa plans.`;
  return (
    <section className="bg-brand-deep py-16 text-primary-foreground sm:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 md:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-surface-soft">
            Ready for your next step?
          </p>
          <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight">
            Start your {destination.name} visa conversation.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="inverse">
            <Link href={bookingHref(destination.name, destination.visaTypes[0])}>Book an appointment</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-heading"
          >
            <a href={getWhatsAppHref(message)} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
