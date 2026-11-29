import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  ClipboardCheck,
  FileText,
  MapPin,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import type { VisaDestination } from "./visa-categories-data";

type VisaDestinationCardProps = {
  destination: VisaDestination;
};

// What every destination guide covers (mirrors your Services section)
const highlights = [
  { icon: ClipboardCheck, label: "Profile review" },
  { icon: FileText, label: "Documents" },
  { icon: Briefcase, label: "Application" },
] as const;

export function VisaDestinationCard({ destination }: VisaDestinationCardProps) {
  return (
    <Card className="group relative h-full gap-0 overflow-hidden rounded-3xl border-border/70 bg-background p-3 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/15 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-primary has-[a:focus-visible]:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Inset image */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-soft">
        <Image
          src={destination.image}
          alt={destination.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-body">
          <MapPin aria-hidden="true" className="size-3.5 text-primary" />
          {destination.region}
        </p>

        <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-heading">
          {destination.country}
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-body">
          {destination.description}
        </p>

        {/* Highlights */}
        <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/60 pt-4">
          {highlights.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-1.5 text-xs font-medium text-body"
            >
              <Icon aria-hidden="true" className="size-4 text-primary" />
              {label}
            </li>
          ))}
        </ul>

        {/* Same pill + circle-arrow button as before.
            The stretched link makes the whole card clickable. */}
        <Link
          href={`/visas/${destination.slug}`}
          className="mt-5 flex min-h-12 items-center justify-between rounded-full bg-surface-soft ps-5 pe-1.5 text-sm font-semibold text-heading transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:bg-primary group-hover:text-primary-foreground focus-visible:outline-none"
        >
          <span>
            View guidance
            <span className="sr-only"> for {destination.country}</span>
          </span>
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-background group-hover:text-primary"
          >
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          </span>
        </Link>
      </div>
    </Card>
  );
}