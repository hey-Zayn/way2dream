"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { contactFaq } from "@/features/contact/data/contact-faq";

export function ContactFaq() {
  return <Accordion type="single" collapsible className="mx-auto max-w-3xl">{contactFaq.map((item, index) => <AccordionItem key={item.question} value={`item-${index}`}><AccordionTrigger>{item.question}</AccordionTrigger><AccordionContent>{item.answer}</AccordionContent></AccordionItem>)}</Accordion>;
}
