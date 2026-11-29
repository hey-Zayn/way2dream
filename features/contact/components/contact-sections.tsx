import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Highlight, SectionHeader } from "@/components/ui/section-header";
import { ContactFaq } from "@/features/contact/components/contact-faq";
import { ContactForm } from "@/features/contact/components/contact-form";
import { ContactInfoPanel } from "@/features/contact/components/contact-info-panel";

export function ContactMainSection() {
  return <Section id="contact-form"><div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"><ContactInfoPanel /><ContactForm /></div></Section>;
}

export function ContactFaqSection() {
  return <Section tone="soft"><SectionHeader eyebrow="Questions, answered" title={<>A clearer path starts with <Highlight>good questions.</Highlight></>} /><div className="mx-auto mt-12 max-w-3xl"><ContactFaq /></div></Section>;
}

export function ContactCta() {
  return <Section tone="brand"><div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">Prefer a quicker route?</p><h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-primary-foreground">Book a profile assessment.</h2></div><Button asChild variant="inverse" size="lg"><Link href="/book-appointment">Book an appointment <ArrowRight aria-hidden="true" /></Link></Button></div></Section>;
}
