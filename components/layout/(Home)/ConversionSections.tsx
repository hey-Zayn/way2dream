import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

import { EligibilityChecker } from "./EligibilityChecker";
import { SectionReveal } from "./SectionReveal";
import { guidePreviews } from "./landing-sections-data";

export function EligibilitySection() {
  return (
    <section
      id="eligibility"
      aria-labelledby="eligibility-heading"
      className="bg-heading py-20 text-primary-foreground sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-24">
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/65">
            A useful first step
          </p>
          <h2
            id="eligibility-heading"
            className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Find your starting point.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-primary-foreground/70 sm:text-lg">
            Answer two simple questions to organize your thoughts before you
            speak with an advisor.
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm text-primary-foreground/70">
            <ShieldCheck
              className="size-5 text-primary-foreground"
              aria-hidden="true"
            />{" "}
            Nothing is submitted or stored here.
          </div>
        </SectionReveal>
        <SectionReveal>
          <div className="text-heading">
            <EligibilityChecker />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export function RefusalRecoverySection() {
  return (
    <section
      id="refusal-recovery"
      aria-labelledby="refusal-heading"
      className="bg-primary py-16 text-primary-foreground sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-[1fr_auto] sm:items-end sm:px-6 md:px-8">
        <SectionReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/65">
            A refusal is a reason to review
          </p>
          <h2
            id="refusal-heading"
            className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl"
          >
            There is a next question worth asking.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-primary-foreground/75 sm:text-lg">
            Understand the concerns raised, identify what needs more work, and
            plan a thoughtful next step. No outcome is guaranteed.
          </p>
        </SectionReveal>
        <a
          href="#appointment"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-primary hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          Request a case review{" "}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function GuidesSection() {
  return (
    <section
      id="guides"
      aria-labelledby="guides-heading"
      className="bg-background py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionReveal className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Guides for the journey
            </p>
            <h2
              id="guides-heading"
              className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-6xl"
            >
              Useful context before you apply.
            </h2>
          </div>
          <div className="border-t border-border">
            {guidePreviews.map((guide, index) => (
              <a
                key={guide.id}
                href="#guides"
                className="group grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_0.7fr_1.3fr_auto] sm:items-center sm:gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="font-heading text-xl font-semibold text-primary/50">
                  0{index + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {guide.category}
                </span>
                <h3 className="font-heading text-2xl font-semibold text-heading transition-colors group-hover:text-primary">
                  {guide.title}
                </h3>
                <ArrowUpRight
                  className="size-5 text-body transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-surface-soft py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-24 md:px-8">
        <SectionReveal className="flex aspect-[4/3] max-w-lg items-end bg-heading p-6 text-primary-foreground sm:p-10">
          <div>
            <span className="font-heading text-7xl font-semibold tracking-tighter text-primary-foreground/15 sm:text-9xl">
              W2D
            </span>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/60">
              The team portrait is coming soon
            </p>
          </div>
        </SectionReveal>
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            The people behind the process
          </p>
          <h2
            id="team-heading"
            className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-6xl"
          >
            Thoughtful guidance. Human conversations.
          </h2>
          <p className="mt-6 text-base leading-8 text-body sm:text-lg">
            Our approach is simple: listen carefully, explain clearly, and help
            you prepare with purpose.
          </p>
          <a
            href="#appointment"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Start a conversation{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="bg-background py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 md:px-8">
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Ready when you are
          </p>
          <h2
            id="final-cta-heading"
            className="mx-auto mt-5 max-w-4xl font-heading text-5xl font-semibold leading-[1.02] tracking-tight text-heading sm:text-6xl lg:text-8xl"
          >
            A clearer next step starts here.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-body sm:text-lg">
            Tell us where you are in the journey. We’ll help you understand what
            to prepare next, without promising a particular visa outcome.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 min-[480px]:flex-row">
            <a
              href="#appointment"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Book an appointment{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="tel:+923001234567"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-heading hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Call +92 300 1234567
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
