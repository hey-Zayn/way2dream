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
      className="group relative block aspect-[4/5] overflow-hidden rounded-card bg-heading shadow-card ring-offset-2 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-safe:hover:-translate-y-1"
    >
      <Image
        src={country.image}
        alt=""
        fill
        sizes="(min-width:1280px) 26vw, (min-width:1024px) 30vw, (min-width:640px) 46vw, 78vw"
        className="object-cover transition-transform motion-safe:group-hover:scale-105"
      />
      <span
        className="absolute inset-0 bg-linear-to-t from-heading/90 via-heading/40 to-transparent"
        aria-hidden="true"
      />
      <span className="absolute start-5 top-5 inline-flex items-center gap-2 rounded-pill border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
        <span className="size-5 overflow-hidden rounded-full">
          <CountryFlag code={country.flagCode} />
        </span>
        {visaLabels[visaType]}
      </span>
      <span className="absolute inset-x-0 bottom-0 p-5 text-start">
        <span className="block font-heading text-2xl font-semibold text-white text-balance">{name}</span>
        <span className="mt-2 block text-sm leading-6 text-white/90">{blurb}</span>
        <span className="mt-4 flex justify-end">
          <span className="inline-flex size-11 items-center justify-center rounded-pill bg-white text-heading transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
          </span>
        </span>
      </span>
    </Link>
  );
}
