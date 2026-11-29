import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { WhyChooseUsMotion } from "./WhyChooseUsMotion";
import { whyChoosePoints } from "./why-choose-us-data";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-surface-soft py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">A clearer way forward</p>
            <h2
              id="why-choose-us-heading"
              className="mt-4 font-heading text-[2rem] font-semibold leading-[1.15] tracking-tight text-heading min-[400px]:text-4xl sm:text-5xl"
            >
              Guidance that respects your story.
            </h2>
            <p className="mt-5 text-base leading-8 text-body sm:text-lg">
              Good preparation is personal. We make the process easier to understand, easier to organize, and easier to
              act on.
            </p>
          </div>
          <Link
            href="/book-appointment"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Talk to an advisor
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 sm:mt-12">
          <WhyChooseUsMotion points={whyChoosePoints} />
        </div>
      </div>
    </section>
  );
}
