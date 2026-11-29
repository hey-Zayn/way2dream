import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Highlight } from "@/components/ui/section-header";
import { getWhatsAppHref } from "@/config/site";
import { ContactFaq } from "@/features/contact/components/contact-faq";
import { ContactForm } from "@/features/contact/components/contact-form";
import { ContactInfoPanel } from "@/features/contact/components/contact-info-panel";

export function ContactMainSection() {
  return (
    <Section id="contact-form">
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <ContactInfoPanel />
        <ContactForm />
      </div>
    </Section>
  );
}

export function ContactFaqSection() {
  return (
    <Section tone="soft">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Intro — stays in view while you read the answers (desktop) */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="inline-flex min-h-9 items-center rounded-pill bg-white px-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Questions, answered
          </p>
          <h2 className="mt-5 max-w-md font-heading text-h2 font-semibold tracking-tight text-heading">
            A clearer path starts with <Highlight>good questions.</Highlight>
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-body">
            Quick answers to what people usually ask before getting in touch.
          </p>

          {/* Help card */}
          <div className="mt-8 max-w-md rounded-3xl border border-border/70 bg-background p-6 shadow-sm">
            <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MessageCircle aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-semibold text-heading">
              Can’t find your answer?
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-body">
              Message us on WhatsApp and we’ll point you in the right direction.
            </p>
            <Button asChild className="mt-5">
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* Accordion */}
        <ContactFaq />
      </div>
    </Section>
  );
}
