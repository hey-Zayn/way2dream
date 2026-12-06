import type { Metadata } from "next";
import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { DestinationsHero, DestinationFilters, DestinationsSkeleton, listDestinations } from "@/features/destinations";

export const metadata: Metadata = {
  title: "Visa Destinations | Way2Dream",
  description:
    "Explore Way2Dream visa destinations, filter by purpose, and find a clearer starting point for your plans.",
  alternates: { canonical: "/visas" },
};

export default function VisasPage() {
  const destinations = listDestinations();
  return (
    <main>
      <DestinationsHero count={destinations.length} />
      <Section>
        <Suspense fallback={<DestinationsSkeleton />}>
          <DestinationFilters destinations={destinations} />
        </Suspense>
      </Section>
    </main>
  );
}
