import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Highlight } from "@/components/ui/section-header";
import { SectionReveal } from "./SectionReveal";
import { pricingPlans } from "./landing-sections-data";

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-surface-soft py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-xs">
              Support, at your pace
            </p>
            <h2
              id="pricing-heading"
              className="mt-5 font-heading text-h2 font-semibold leading-[1.1] tracking-tight text-heading"
            >
              Choose how you want to <Highlight>move forward.</Highlight>
            </h2>
            <p className="mt-4 text-base leading-7 text-body sm:text-lg">
              We start with your situation, then recommend the level of support that makes sense. Every plan begins
              with a conversation.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            {pricingPlans.map((plan, index) => {
              const featured = Boolean(plan.featured);
              return (
                <article
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                    featured
                      ? "border-2 border-primary bg-card shadow-float"
                      : "border border-border/80 bg-card shadow-xs hover:border-primary/30 hover:shadow-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex size-9 items-center justify-center rounded-full bg-surface-soft font-heading text-xs font-semibold text-primary">
                        0{index + 1}
                      </span>
                      {featured ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                          <Sparkles className="size-3.5" aria-hidden="true" />
                          <span>Recommended</span>
                        </span>
                      ) : (
                        <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-primary">
                          Start here
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-semibold text-heading">{plan.name}</h3>
                    <p className="mt-1.5 text-sm font-medium text-primary">{plan.audience}</p>
                    <p className="mt-3 text-sm leading-relaxed text-body">{plan.description}</p>

                    <ul className="mt-6 space-y-3 border-t border-border/70 pt-5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-heading">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/book-appointment?plan=${encodeURIComponent(plan.id)}`}
                    className={`mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      featured
                        ? "bg-primary text-primary-foreground shadow-cta hover:bg-primary-hover"
                        : "border border-primary/30 bg-surface-soft text-heading hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    <span>Get a quote</span>
                    <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
