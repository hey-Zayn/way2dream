import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export function ServicesHero() {
  return (
    <section className="relative isolate min-h-96 overflow-hidden py-20 sm:py-28 lg:py-32">
      <Image src="/images/Visa.webp" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 -z-0 bg-linear-to-b from-heading/85 via-heading/75 to-heading/90" />
      <Container className="relative z-10 max-w-4xl text-center text-white">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80">
          <Link href="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span>Services</span>
        </nav>
        <p className="mx-auto inline-flex rounded-pill border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-md">
          Our Services
        </p>
        <h1 className="mt-5 font-heading text-h1 font-semibold tracking-tight text-white">
          Structured visa preparation, from assessment to interview.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Focused support for Visit, Business, and Family visas—combining honest profile review, organized supporting
          files, appointment handling, and interview readiness.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <span className="rounded-pill border border-white/25 bg-white/15 px-4 py-2 backdrop-blur-md">
            7 specialized services
          </span>
          <span className="rounded-pill border border-white/25 bg-white/15 px-4 py-2 backdrop-blur-md">
            Visit · Business · Family
          </span>
          <span className="rounded-pill border border-white/25 bg-white/15 px-4 py-2 backdrop-blur-md">
            1-on-1 guidance
          </span>
        </div>
        <div className="mt-8 flex justify-center">
          <Button asChild variant="inverse" size="lg">
            <Link href="/book-appointment">
              <span>Book Free Assessment</span>
              <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
