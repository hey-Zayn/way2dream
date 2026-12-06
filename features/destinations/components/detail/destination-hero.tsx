import Image from "next/image";
import { Section } from "@/components/ui/section";
import type { DestinationSectionProps } from "../../types";
import { DestinationFlag } from "./destination-flag";

export function DestinationHero({ destination }: DestinationSectionProps) {
  return (
    <Section tone="soft" className="pb-12 pt-10 sm:pb-16 sm:pt-16">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center overflow-hidden rounded-pill bg-card ring-1 ring-border">
              <DestinationFlag code={destination.code} />
            </span>
            <span className="text-sm font-semibold text-body">{destination.region}</span>
          </div>
          <h1 className="mt-5 font-heading text-h1 font-semibold tracking-tight text-heading">
            {destination.name} visa guidance
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            {destination.summary ?? "Guidance for starting your visa plans."}
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-linear-to-br from-brand-deep to-brand-bright">
          {destination.heroImage ? (
            <Image
              src={destination.heroImage}
              alt={destination.heroImageAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center font-heading text-display font-semibold text-white/90">
              {destination.code}
            </span>
          )}
        </div>
      </div>
    </Section>
  );
}
