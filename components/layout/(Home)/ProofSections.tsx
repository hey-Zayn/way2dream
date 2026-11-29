import { ArrowUpRight } from "lucide-react";

import { SectionReveal } from "./SectionReveal";
import { successStories } from "./landing-sections-data";

/**
 * The testimonials marquee needs client-side state, so it lives in its own
 * "use client" file. Re-exporting it here keeps existing imports working:
 *   import { SuccessStoriesSection, TestimonialsSection } from "./ProofSections";
 */
export { TestimonialsSection } from "./TestimonialsSection";

export function SuccessStoriesSection() {
  return (
    <section
      id="success-stories"
      aria-labelledby="success-heading"
      className="bg-surface-soft py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionReveal className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Preparation in practice
            </p>
            <h2
              id="success-heading"
              className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-6xl"
            >
              The value of a clearer file.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-8 text-body">
              Anonymized examples of how focused preparation can make the next
              step easier to understand.
            </p>
            <a
              href="#appointment"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Discuss your case{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="border-t border-border">
            {successStories.map((story, index) => (
              <article
                key={story.id}
                className="grid gap-4 border-b border-border py-7 sm:grid-cols-[4rem_0.8fr_1.2fr] sm:items-start sm:gap-6"
              >
                <span className="font-heading text-3xl font-semibold text-primary/40">
                  0{index + 1}
                </span>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
                  {story.tag}
                </p>
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-heading">
                    {story.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-body">
                    {story.detail}
                  </p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-body">
                    Anonymized example
                  </p>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
