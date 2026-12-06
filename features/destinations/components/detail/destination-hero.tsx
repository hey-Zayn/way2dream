import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, MessageCircleMore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { getWhatsAppHref } from "@/config/site";
import { bookingHref } from "../../lib/destination-href";
import type { DestinationSectionProps } from "../../types";
import { DestinationFlag } from "./destination-flag";

export function DestinationHero({ destination }: DestinationSectionProps) {
  const whatsappMessage = `Hello Way2Dream, I would like help with my ${destination.name} visa plans.`;

  return (
    <Section tone="soft" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12">
      <Image
        src={destination.heroImage ?? "/images/hero.webp"}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-surface-soft/95 via-surface-soft/88 to-surface-soft/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 size-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs font-medium text-body">
          <Link href="/visas" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            Visas
          </Link>
          <ChevronRight className="size-3.5 text-body/60 rtl:rotate-180" aria-hidden="true" />
          <span className="font-semibold text-heading">{destination.name}</span>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card py-1.5 pe-4 ps-1.5 shadow-xs">
              <span className="flex size-7 items-center justify-center overflow-hidden rounded-full ring-1 ring-border/80">
                <DestinationFlag code={destination.code} />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {destination.region}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-h1 font-semibold tracking-tight text-heading">
              {destination.name} visa guidance
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {destination.summary ?? "Profile-first guidance for preparing a clear, well-structured visa application."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href={bookingHref(destination.name, destination.visaTypes[0])}>
                  <span>Book {destination.name} assessment</span>
                  <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-card">
                <a href={getWhatsAppHref(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                  <MessageCircleMore className="me-2 size-4 text-primary" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-border/70 bg-linear-to-br from-brand-deep to-brand-bright shadow-float">
            {destination.heroImage ? (
              <Image
                src={destination.heroImage}
                alt={destination.heroImageAlt ?? `${destination.name} visa guidance`}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center font-heading text-display font-semibold text-white/90">
                {destination.code}
              </span>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-heading/60 via-transparent to-transparent"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-heading/75 px-4 py-3 text-white backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/30">
                  <DestinationFlag code={destination.code} />
                </span>
                <span className="text-sm font-semibold">{destination.name}</span>
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                {destination.visaTypes.length} {destination.visaTypes.length === 1 ? "route" : "routes"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
