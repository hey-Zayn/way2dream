import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Highlight } from "@/components/ui/section-header";
import { SectionReveal } from "@/components/layout/(Home)/SectionReveal";
import { getWhatsAppHref } from "@/config/site";
import { ContactMethods } from "@/features/contact/components/contact-methods";

export function ContactHero() {
  return <><Section tone="soft" className="pb-24 lg:pb-36"><div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end"><div><p className="inline-flex min-h-9 items-center rounded-pill bg-white px-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Contact us</p><h1 className="mt-5 max-w-2xl font-heading text-display font-semibold tracking-tight text-heading">Let’s make your <Highlight>next step clearer.</Highlight></h1><p className="mt-6 max-w-xl text-lg leading-relaxed text-body">Tell us where you are in your journey. We’ll listen to your situation, answer your questions, and point you toward a practical next step.</p><div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg"><Link href="#contact-form">Send a message</Link></Button><Button asChild variant="secondary" size="lg"><a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></Button></div></div></div></Section><div className="relative z-10 -mt-16"><div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8"><SectionReveal><ContactMethods /></SectionReveal></div></div></>;
}
