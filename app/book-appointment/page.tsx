import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircleMore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Book an Appointment | Way2Dream",
  description: "Start a conversation with Way2Dream about your visa plans and next steps.",
  alternates: { canonical: "/book-appointment" },
  openGraph: {
    title: "Book an Appointment | Way2Dream",
    description: "Start a conversation about your visa plans.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book an Appointment | Way2Dream",
    description: "Start a conversation about your visa plans.",
  },
};

export default function BookAppointmentPage() {
  return (
    <main>
      <Section tone="soft" className="min-h-[70svh]">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-display font-semibold tracking-tight text-heading">Book an appointment</h1>
          <SectionHeader
            className="mt-5"
            title="Booking opens soon"
            description="We are preparing a simple way to book your profile assessment. Until then, contact our team and we will help you choose the next step."
          />
          <div className="mt-8 flex flex-col justify-center gap-3 min-[480px]:flex-row">
            <Button asChild variant="primary" size="lg">
              <Link href="/contact">
                Contact our team
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
                WhatsApp us
                <MessageCircleMore aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
