import { Briefcase, GraduationCap, Plane } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Highlight, SectionHeader } from "@/components/ui/section-header";
import { getCountryName, getDestination } from "@/features/landing/data/destinations";
import type { VisaTrackSectionProps } from "@/features/landing/types";
import { DestinationCard } from "./destination-card";
import { DestinationSlider } from "./destination-slider";
import { SectionBackdrop } from "./section-backdrop";

const trackIcons = { study: GraduationCap, work: Briefcase, tour: Plane };

export function VisaTrackSection({ track }: VisaTrackSectionProps) {
  const headingId = `${track.id}-visa-heading`;
  const TrackIcon = trackIcons[track.id];
  return (
    <Section
      id={`${track.id}-visa`}
      tone={track.id === "work" ? "default" : "soft"}
      className="relative overflow-x-clip"
      aria-labelledby={headingId}
    >
      <SectionBackdrop variant={track.id} />
      <div className="relative">
        <DestinationSlider
          trackName={track.id === "tour" ? "Tour" : track.id.charAt(0).toUpperCase() + track.id.slice(1)}
          visaType={track.visaType}
          description={track.description}
          heading={
            <>
              <p className="inline-flex items-center gap-2 rounded-pill bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <TrackIcon aria-hidden="true" className="size-4" />
                {track.eyebrow}
              </p>
              <SectionHeader
                align="start"
                id={headingId}
                className="mx-0"
                title={
                  <>
                    {track.heading.before} <Highlight>{track.heading.highlight}</Highlight>
                    {track.heading.after}
                  </>
                }
              />
            </>
          }
          slides={track.destinations.map(({ slug, blurb }) => ({
            key: slug,
            content: (
              <DestinationCard
                country={getDestination(slug)}
                name={getCountryName(slug)}
                blurb={blurb}
                visaType={track.visaType}
              />
            ),
          }))}
        />
      </div>
    </Section>
  );
}
