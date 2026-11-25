import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { VisaDestination } from "./visa-categories-data";

type VisaDestinationCardProps = {
  destination: VisaDestination;
};

export function VisaDestinationCard({ destination }: VisaDestinationCardProps) {
  return (
    <Card className="group relative h-full gap-0 overflow-hidden rounded-3xl border-border/70 bg-background p-0 py-0 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/15 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-primary has-[a:focus-visible]:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Image with title on top of it */}
      <div className="relative aspect-[4/3.1] overflow-hidden bg-surface-soft">
        <Image
          src={destination.image}
          alt={destination.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
        />

        {/* Dark gradient so the white title is always readable */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
        />

        {/* Region chip */}
        <span className="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-heading shadow-md">
          <MapPin aria-hidden="true" className="size-3.5 text-primary" />
          {destination.region}
        </span>

        {/* Country name */}
        <h3 className="absolute inset-x-5 bottom-4 font-heading text-2xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-[1.65rem]">
          {destination.country}
        </h3>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-3 flex-1 text-sm leading-6 text-body">
          {destination.description}
        </p>

        {/* Stretched link: the whole card is clickable */}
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