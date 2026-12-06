import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildApplyHref } from "@/features/landing/lib/destination-href";
import type { DestinationCardProps } from "@/features/landing/types";
import { CountryFlag } from "./country-flag";

const visaLabels = {
  "Student Visa": "Student visa",
  "Work Permit": "Work visa",
  "Tourist / Visit Visa": "Visit visa",
} as const;

export function DestinationCard({ country, name, blurb, visaType }: DestinationCardProps) {
  const label = `Book a ${visaLabels[visaType].toLowerCase()} consultation for ${name}`;

  return (
    <Link
      href={buildApplyHref({ country: country.slug, visaType })}
      aria-label={label}
      className="group relative block aspect-[4/5] overflow-hidden rounded-card bg-heading shadow-card ring-offset-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-safe:hover:-translate-y-1.5 motion-safe:hover:shadow-xl motion-safe:hover:shadow-primary/20"
    >
      <Image
        src={country.image}
        alt=""
        fill
        sizes="(min-width:1280px) 26vw, (min-width:1024px) 30vw, (min-width:640px) 46vw, 78vw"
        className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
      />

      {/* Top shade keeps the label readable on bright photos */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-heading/40 to-transparent"
      />
      {/* Bottom shade for the text */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-heading/95 via-heading/45 to-transparent"
      />

      {/* Flag + visa type */}
      <span className="absolute start-4 top-4 inline-flex items-center gap-2 rounded-pill border border-white/25 bg-white/15 py-1 pe-3.5 ps-1 text-xs font-semibold text-white backdrop-blur-md">
        <span className="size-6 shrink-0 overflow-hidden rounded-full ring-2 ring-white/70">
          <CountryFlag code={country.flagCode} />
        </span>
        {visaLabels[visaType]}
      </span>

      {/* Copy + action */}
      <span className="absolute inset-x-0 bottom-0 p-5 text-start">
        <span className="block font-heading text-2xl font-semibold leading-tight text-white text-balance">
          {name}
        </span>
        <span className="mt-2 line-clamp-2 block text-sm leading-6 text-white/85">
          {blurb}
        </span>

        {/* Same pill + circle-arrow button language as the rest of the site */}
        <span className="mt-5 flex items-center justify-between rounded-pill border border-white/25 bg-white/15 py-1.5 pe-1.5 ps-4 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-white/25">
          Book a consultation
          <span className="flex size-9 items-center justify-center rounded-full bg-white text-heading transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
            />
          </span>
        </span>
      </span>
    </Link>
  );
}