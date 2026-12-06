import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { destinationHref } from "../../lib/destination-href";
import type { DestinationCardProps } from "../../types";

export const DestinationCard = memo(function DestinationCard({ destination }: DestinationCardProps) {
  const isStub = destination.status === "stub";
  return (
    <Card className="group h-full gap-0 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-float motion-reduce:transition-none motion-reduce:hover:translate-y-0 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-2">
      <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-surface-soft">
        {destination.heroImage ? (
          <Image
            src={destination.heroImage}
            alt={destination.heroImageAlt ?? ""}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex size-full items-center justify-center bg-linear-to-br from-brand-deep to-brand-bright text-4xl font-semibold text-white"
            aria-hidden="true"
          >
            {destination.name.charAt(0)}
          </div>
        )}
        {isStub && (
          <span className="absolute start-3 top-3 rounded-pill bg-card/90 px-3 py-1 text-xs font-semibold text-heading backdrop-blur-sm">
            Guidance coming soon
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-body">
          <MapPin className="size-3.5 text-primary" aria-hidden="true" />
          {destination.region}
        </p>
        <h2 className="mt-2 font-heading text-h3 font-semibold tracking-tight text-heading">{destination.name}</h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-body">
          {destination.summary ?? "Explore a clear starting point for your visa plans."}
        </p>
        <Link
          href={destinationHref(destination.slug)}
          className="mt-5 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-2 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span>View destination</span>
          <span className="flex size-8 items-center justify-center rounded-pill bg-primary text-primary-foreground group-hover:bg-card group-hover:text-heading">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </Card>
  );
});
