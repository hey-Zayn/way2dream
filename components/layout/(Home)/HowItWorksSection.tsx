import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { HowItWorksMotion } from "./HowItWorksMotion";
import { howItWorksSteps } from "./how-it-works-data";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-28"
    >
      {/* Soft glow behind the wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-1/2 top-1/2 hidden h-72 w-[70rem] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/[0.06] blur-3xl lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-xs sm:text-sm">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-5 font-heading text-[2rem] font-semibold leading-[1.12] tracking-tight text-heading min-[400px]:text-4xl sm:text-5xl lg:text-[3.25rem]"
          >
            From first questions, <span className="text-body/55">to clear next steps.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
            Every application is different. Our process keeps the work focused, transparent, and easy to follow.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <HowItWorksMotion steps={howItWorksSteps} />
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center sm:mt-14 lg:mt-10">
          <Link
            href="/book-appointment"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-base"
          >
            Start with a profile assessment
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
