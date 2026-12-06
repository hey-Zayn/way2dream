import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/section";
import type { DestinationsHeroProps } from "../../types";

export const VISAS_HERO_IMAGE = "/images/Visas.webp";

export function DestinationsHero({ count, regionCount, visaTypeCount }: DestinationsHeroProps) {
  return (
    <section className="relative isolate min-h-96 overflow-hidden py-20 sm:py-28 lg:py-32">
      <Image src={VISAS_HERO_IMAGE} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 -z-0 bg-linear-to-b from-heading/85 via-heading/70 to-heading/90" />
      <Container className="relative z-10 max-w-4xl text-center text-white">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80">
          <Link href="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span>Visa destinations</span>
        </nav>
        <p className="mx-auto inline-flex rounded-pill border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold backdrop-blur-md">
          Visa destinations
        </p>
        <h1 className="mt-5 font-heading text-h1 font-semibold tracking-tight text-white">
          Find your next destination with a clearer plan.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Explore guidance for every country in our network and find the right starting point for your visa plans.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <span className="rounded-pill border border-white/25 bg-white/15 px-4 py-2 backdrop-blur-md">
            {count} destinations
          </span>
          <span className="rounded-pill border border-white/25 bg-white/15 px-4 py-2 backdrop-blur-md">
            {regionCount} regions
          </span>
          <span className="rounded-pill border border-white/25 bg-white/15 px-4 py-2 backdrop-blur-md">
            {visaTypeCount} visa types
          </span>
        </div>
      </Container>
    </section>
  );
}
