import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { buildApplyHref } from "@/features/landing/lib/destination-href";
import type { DestinationCardProps } from "@/features/landing/types";
import { CountryFlag } from "./country-flag";

export function DestinationCard({ country, name, blurb, visaType }: DestinationCardProps) {
  const href = buildApplyHref({ country: country.slug, visaType });
  const label = `Book a${visaType ? ` ${visaType.toLowerCase()}` : ""} consultation for ${name}`;
  return (
    <Card className="group relative h-full border border-border p-3 shadow-none transition-colors transition-transform motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-card hover:border-primary/30 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring">
      <div className="relative aspect-[4/3] overflow-hidden rounded-media">
        <Image
          src={country.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 42vw, 80vw"
          className="object-cover transition-transform motion-safe:group-hover:scale-105"
        />
        <span className="absolute inset-block-end-[-1.25rem] start-4 size-10 overflow-hidden rounded-full bg-card p-1 ring-4 ring-card shadow-sm">
          <CountryFlag code={country.flagCode} />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-8">
        <h3 className="font-heading text-lg font-semibold text-heading">{name}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-6 text-body">{blurb}</p>
        <div className="mt-4 flex justify-end">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </span>
        </div>
      </div>
      <Link href={href} aria-label={label} className="after:absolute after:inset-0">
        <span className="sr-only">{label}</span>
      </Link>
    </Card>
  );
}
