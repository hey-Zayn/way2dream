import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { destinationHref } from "../../lib/destination-href";
import type { DestinationRelatedProps } from "../../types";
import { DestinationFlag } from "./destination-flag";

export function RelatedDestinations({ related }: DestinationRelatedProps) {
  if (!related.length) return null;
  return (
    <section className="bg-surface-soft py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Keep exploring</p>
        <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">Related destinations</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <Card
              key={item.slug}
              className="group flex flex-col justify-between gap-0 border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-float"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border/80 bg-surface-soft">
                    <DestinationFlag code={item.code} />
                  </span>
                  <span className="rounded-full bg-surface-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {item.region}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-h3 font-semibold text-heading">{item.name}</h3>
                {item.summary ? (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body">{item.summary}</p>
                ) : null}
              </div>
              <Link
                href={destinationHref(item.slug)}
                className="mt-6 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-1.5 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span>View destination</span>
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-background group-hover:text-primary">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
