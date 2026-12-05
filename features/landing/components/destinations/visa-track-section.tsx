import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Highlight, SectionHeader } from "@/components/ui/section-header";
import { SectionReveal } from "@/components/layout/(Home)/SectionReveal";
import { getCountryName, getDestination } from "@/features/landing/data/destinations";
import type { VisaTrackSectionProps } from "@/features/landing/types";
import { DestinationSlider } from "./destination-slider";

export function VisaTrackSection({ track, reverse = false }: VisaTrackSectionProps) {
  const headingId = `${track.id}-visa-heading`;
  return (
    <Section id={`${track.id}-visa`} tone={track.id === "work" ? "default" : "soft"} aria-labelledby={headingId}>
      <div
        className={`grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-16 ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}
      >
        <SectionReveal>
          <SectionHeader
            align="start"
            eyebrow={track.eyebrow}
            title={
              <>
                {track.heading.before} <Highlight>{track.heading.highlight}</Highlight>
                {track.heading.after}
              </>
            }
            description={track.description}
            id={headingId}
            className="mx-0"
          />
          {/* TODO(client): review copy */}
          <Button asChild variant="link" size="md" className="mt-7 px-0">
            <Link href="#countries">
              Explore all countries <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </Button>
        </SectionReveal>
        <SectionReveal>
          <DestinationSlider
            label={`${track.eyebrow} destinations`}
            visaType={track.visaType}
            destinations={track.destinations.map(({ slug, blurb }) => ({
              country: getDestination(slug),
              name: getCountryName(slug),
              blurb,
            }))}
          />
        </SectionReveal>
      </div>
    </Section>
  );
}
