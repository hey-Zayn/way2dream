import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionReveal } from "@/components/layout/(Home)/SectionReveal";
import { getWhatsAppHref } from "@/config/site";
import { ContactMethods } from "@/features/contact/components/contact-methods";
import { MessageCircle } from "lucide-react";

export function ContactHero() {
  return (
    <>
      <section
        aria-labelledby="contact-hero-heading"
        className="relative isolate overflow-hidden bg-navy-900 pb-24 pt-16 sm:pt-20 lg:pb-36 lg:pt-28"
      >
        {/* Background image (file lives in /public/images/Visa.webp) */}
        <Image
          src="/images/contact-hero.webp"
          alt=""
          fill
          priority
          // sizes="100vw"
          className="w-full  -z-20 object-cover object-center"
        />

        {/* Blue overlay — darker on the text side so the copy stays readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/90 via-primary/80 to-primary/55"
        />

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="inline-flex min-h-9 items-center rounded-pill bg-white px-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Contact us
              </p>
              <h1
                id="contact-hero-heading"
                className="mt-5 max-w-2xl font-heading text-display font-semibold tracking-tight text-white"
              >
                Let’s make your{" "}
                <span className="text-sky-200">next step clearer.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
                Tell us where you are in your journey. We’ll listen to your
                situation, answer your questions, and point you toward a
                practical next step.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">

                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="group h-12 gap-3 border border-white/30 bg-white/10 ps-2 pe-6 text-white shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/20 hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
                    <span
                      aria-hidden="true"
                      className="flex size-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-black/20 transition-transform duration-300 group-hover:scale-110"
                    >
                      <MessageCircle className="size-4" />
                    </span>
                    Chat on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Button>


              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
          <SectionReveal>
            <ContactMethods />
          </SectionReveal>
        </div>
      </div>
    </>
  );
}
