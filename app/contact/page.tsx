import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/features/contact/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Way2Dream | Visa guidance",
  description: "Have a visa question? Contact Way2Dream for practical, profile-first guidance for your next journey.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Way2Dream | Visa guidance", description: "Talk with Way2Dream about your visa plans and next steps.", type: "website" },
  twitter: { card: "summary_large_image", title: "Contact Way2Dream", description: "Talk with Way2Dream about your visa plans and next steps." },
};

export default function ContactPage() {
  return (
    <main>
      <section className="bg-surface-soft py-16 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Start a conversation</p>
            <h1 className="mt-5 max-w-xl font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-heading sm:text-6xl lg:text-7xl">Let’s make your next step clearer.</h1>
          </div>
          <p className="max-w-lg text-lg leading-8 text-body">Tell us where you are in your journey. We’ll listen to your situation, answer your questions, and point you toward a practical next step.</p>
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="bg-background py-16 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 md:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <h2 id="contact-form-heading" className="font-heading text-3xl font-semibold tracking-tight text-heading sm:text-4xl">How can we help?</h2>
            <p className="mt-5 max-w-sm text-base leading-8 text-body">Share a few details and our team will get back to you with clear, honest guidance.</p>
            <div className="mt-10 border-t border-border pt-7">
              <ul className="space-y-5 text-sm text-body">
                <li className="flex gap-3"><Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /><a href="mailto:hello@way2dream.com" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">hello@way2dream.com</a></li>
                <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /><a href="tel:+923001234567" className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">+92 300 1234567</a></li>
                <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /><span>Pakistan · Remote consultations available</span></li>
              </ul>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="bg-heading py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:px-8 md:flex-row md:items-center md:justify-between">
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">Prefer a quicker route?</p><h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Book a profile assessment.</h2></div>
          <Link href="/#appointment" className="group inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-primary-foreground px-6 py-3 text-sm font-semibold text-heading transition-colors hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-heading">Book an appointment <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
