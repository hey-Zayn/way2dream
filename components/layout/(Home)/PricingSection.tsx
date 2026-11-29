import { Check } from "lucide-react";
import Link from "next/link";

import { SectionReveal } from "./SectionReveal";
import { pricingPlans } from "./landing-sections-data";

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-background py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionReveal className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Support, at your pace</p>
            <h2
              id="pricing-heading"
              className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-6xl"
            >
              Choose how you want to move forward.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-8 text-body">
              We start with your situation, then recommend the level of support that makes sense. Every plan begins with
              a conversation.
            </p>
          </div>
          <div className="border-t border-border">
            {pricingPlans.map((plan, index) => (
              <div
                key={plan.id}
                className={`grid gap-5 border-b border-border py-7 sm:grid-cols-[0.7fr_1fr_0.8fr] sm:items-center sm:gap-8 ${plan.featured ? "bg-surface-soft px-4 sm:-mx-4 sm:px-4" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <span className="font-heading text-sm font-semibold text-primary/60">0{index + 1}</span>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-heading">{plan.name}</h3>
                    <p className="mt-1 text-sm font-medium text-primary">{plan.audience}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm leading-7 text-body">{plan.description}</p>
                  <ul className="mt-4 space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm text-body">
                        <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sm:text-right">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.14em] text-body">
                    {plan.featured ? "Recommended" : "Start here"}
                  </span>
                  <Link
                    href="/book-appointment"
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Get a quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
