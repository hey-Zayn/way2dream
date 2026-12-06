import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { destinationHref } from "../../lib/destination-href";
import type { DestinationRelatedProps } from "../../types";

export function RelatedDestinations({ related }: DestinationRelatedProps) {
  if (!related.length) return null;
  return (
    <section className="bg-surface-soft py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Keep exploring</p>
        <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">Related destinations</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <Card key={item.slug} className="gap-0 p-6">
              <p className="text-sm text-body">{item.region}</p>
              <h3 className="mt-2 font-heading text-h3 font-semibold text-heading">{item.name}</h3>
              <Link
                href={destinationHref(item.slug)}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-pill bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                View destination
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
