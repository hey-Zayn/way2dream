import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Highlight } from "@/components/ui/section-header";
import { WhyChooseUsMotion } from "./WhyChooseUsMotion";
import { whyChoosePoints } from "./why-choose-us-data";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-surface-soft py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-xs">
              A clearer way forward
            </p>
            <h2
              id="why-choose-us-heading"
              className="mt-5 font-heading text-h2 font-semibold leading-[1.12] tracking-tight text-heading"
            >
              Guidance that <Highlight>respects your story.</Highlight>
            </h2>
            <p className="mt-4 text-base leading-7 text-body sm:text-lg">
              Good preparation is personal. We make the process easier to understand, easier to organize, and easier to
              act on.
            </p>
          </div>
          <Link
            href="/book-appointment"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-cta transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span>Talk to an advisor</span>
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 sm:mt-12">
          <WhyChooseUsMotion points={whyChoosePoints} />
        </div>
      </div>
    </section>
  );
}
