"use client";

import { MessageCircle, Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Highlight } from "@/components/ui/section-header";
import { getWhatsAppHref } from "@/config/site";
import { faqItems } from "./landing-sections-data";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="landing-faq-heading" className="bg-surface-soft py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="inline-flex min-h-9 items-center rounded-pill bg-white px-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-xs">
              Questions, answered
            </p>
            <h2
              id="landing-faq-heading"
              className="mt-5 max-w-md font-heading text-h2 font-semibold tracking-tight text-heading"
            >
              A clearer path starts with <Highlight>good questions.</Highlight>
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-body">
              Quick answers on timelines, required documents, and what happens during your first assessment.
            </p>

            <div className="mt-8 max-w-md rounded-3xl border border-border/70 bg-background p-6 shadow-sm">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MessageCircle aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-heading">Can&apos;t find your answer?</h3>
              <p className="mt-1.5 text-sm leading-6 text-body">
                Message us on WhatsApp and we&apos;ll point you in the right direction.
              </p>
              <Button asChild className="mt-5">
                <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <Accordion type="single" collapsible defaultValue={faqItems[0]?.id} className="w-full space-y-3">
            {faqItems.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="rounded-2xl border border-border/70 bg-background px-5 shadow-sm transition-all duration-300 last:border-b data-[state=open]:border-primary/30 data-[state=open]:shadow-lg data-[state=open]:shadow-primary/10 sm:px-6"
              >
                <AccordionTrigger className="group items-center gap-4 py-5 text-left text-base font-semibold leading-snug text-heading hover:no-underline sm:text-[1.05rem] [&>svg]:hidden">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-soft text-primary transition-colors duration-300 group-hover:bg-primary/10 group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground"
                  >
                    <Plus className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-45 motion-reduce:transition-none" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pe-12 text-[0.95rem] leading-7 text-body">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
