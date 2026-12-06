import { Container, Section } from "@/components/ui/section";
import type { DestinationsHeroProps } from "../../types";

export function DestinationsHero({ count }: DestinationsHeroProps) {
  return (
    <Section tone="soft" className="pb-12 pt-16 sm:pb-16 sm:pt-24">
      <Container className="max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Visa destinations</p>
        <h1 className="mt-4 font-heading text-h1 font-semibold tracking-tight text-heading">
          Find your next destination with a clearer plan.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
          Explore guidance for every country in our network and find the right starting point for your visa plans.
        </p>
        <p className="mt-6 text-sm font-semibold text-heading">{count} destinations to explore</p>
      </Container>
    </Section>
  );
}
