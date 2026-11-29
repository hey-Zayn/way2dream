"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import type { FAQItem } from "./faq-types";

export function FaqAccordion({ items }: { items: FAQItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => {
        const isOpen = activeId === item.id;
        const panelId = `faq-answer-${item.id}`;

        return (
          <div key={item.id}>
            <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setActiveId(isOpen ? null : item.id)} className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left font-semibold text-heading transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              {item.question}
              <ChevronDown className={`size-5 shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div id={panelId} hidden={!isOpen}>
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-7 text-body">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
