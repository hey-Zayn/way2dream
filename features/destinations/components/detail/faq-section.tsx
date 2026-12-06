"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { DestinationFaqProps } from "../../types";

export function FaqSection({ faqs }: DestinationFaqProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Questions</p>
        <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
          Questions about this destination.
        </h2>
        <Accordion type="single" collapsible className="mt-8">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={`faq-${index}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
