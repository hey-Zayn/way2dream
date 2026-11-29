import { SectionReveal } from "./SectionReveal";
import { FaqAccordion } from "./FaqAccordion";
import { faqItems } from "./landing-sections-data";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-surface-soft py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
        <SectionReveal className="max-w-md"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Questions, answered</p><h2 id="faq-heading" className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-6xl">Start with what you need to know.</h2><p className="mt-6 text-base leading-8 text-body sm:text-lg">If your question is not here, bring it to a profile assessment and we’ll help you find a clear answer.</p></SectionReveal>
        <SectionReveal className="self-start"><FaqAccordion items={faqItems} /></SectionReveal>
      </div>
    </section>
  );
}
