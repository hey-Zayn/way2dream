import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { TrustedBy } from "@/components/layout/(Home)/TrustedBy";
import { DestinationsHero, DestinationsExplorer, listDestinations } from "@/features/destinations";

export const metadata: Metadata = {
  title: "Visa Destinations | Way2Dream",
  description:
    "Explore Way2Dream visa destinations, filter by purpose, and find a clearer starting point for your plans.",
  alternates: { canonical: "/visas" },
};

export default function VisasPage() {
  const destinations = listDestinations();
  const regionCount = new Set(destinations.map((item) => item.region)).size;
  const visaTypeCount = new Set(destinations.flatMap((item) => item.visaTypes)).size;
  return (
    <main>
      <DestinationsHero count={destinations.length} regionCount={regionCount} visaTypeCount={visaTypeCount} />
      <TrustedBy />
      <Section>
        <DestinationsExplorer destinations={destinations} />
      </Section>
    </main>
  );
}
