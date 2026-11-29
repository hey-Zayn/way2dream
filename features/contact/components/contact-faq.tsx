"use client";

import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { contactFaq } from "@/features/contact/data/contact-faq";

export function ContactFaq() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="item-0"
      className="w-full space-y-3"
    >
      {contactFaq.map((item, index) => (
        <AccordionItem
          key={item.question}
          value={`item-${index}`}
          className="rounded-2xl border border-border/70 bg-background px-5 shadow-sm transition-all duration-300 last:border-b data-[state=open]:border-primary/30 data-[state=open]:shadow-lg data-[state=open]:shadow-primary/10 sm:px-6"
        >
          <AccordionTrigger className="group items-center gap-4 py-5 text-left text-base font-semibold leading-snug text-heading hover:no-underline sm:text-[1.05rem] [&>svg]:hidden">
            <span>{item.question}</span>

            {/* Custom plus icon — turns into a blue "×" when open */}
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-soft text-primary transition-colors duration-300 group-hover:bg-primary/10 group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground"
            >
              <Plus className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-45 motion-reduce:transition-none" />
            </span>
          </AccordionTrigger>

          <AccordionContent className="pb-6 pe-12 text-[0.95rem] leading-7 text-body">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}