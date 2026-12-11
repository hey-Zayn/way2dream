import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircleMore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppHref } from "@/config/site";

export function ServicesCta() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-deep px-6 py-10 text-white shadow-float sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14">
          <Image
            src="/images/TW.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 1280px, 100vw"
            aria-hidden="true"
            className="pointer-events-none object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-deep/92 via-[#0b4bb0]/85 to-primary/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-white/10 blur-3xl"
          />
          <div className="relative max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              Ready to get started?
            </p>
            <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-white">
              Book your profile &amp; document assessment.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              Share your Visit, Business, or Family visa plans and receive a clear, honest preparation roadmap.
            </p>
          </div>
          <div className="relative mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Button asChild variant="inverse" size="lg">
              <Link href="/book-appointment">
                <span>Book an appointment</span>
                <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/45 bg-white/10 text-white hover:bg-white hover:text-heading"
            >
              <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
                <MessageCircleMore className="me-2 size-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
