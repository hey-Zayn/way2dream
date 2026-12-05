import { visaTracks } from "@/features/landing/data/destinations";
import { VisaTrackSection } from "./visa-track-section";

export function VisaTrackSections() {
  return (
    <>
      {visaTracks.map((track) => (
        <VisaTrackSection key={track.id} track={track} />
      ))}
    </>
  );
}
