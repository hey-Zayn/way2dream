import { ArrowRight } from "lucide-react";

import { ServicesMotion } from "./ServicesMotion";
import { visaServices } from "./services-data";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-28"
    >
      {/* Soft decorative glow (same language as the destinations section) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 h-72 w-[36rem] max-w-full rounded-full bg-primary/10 blur-3xl"
      />

      <ServicesMotion
        services={visaServices}
        header={
          <div className="max-w-3xl">
            {/* Eyebrow pill — identical to the other sections */}
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-xs sm:text-sm">
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              Visa services
            </p>

            {/* Heading */}
            <h2
              id="services-heading"
              className="mt-5 font-heading text-[2rem] font-semibold leading-[1.12] tracking-tight text-heading min-[400px]:text-4xl sm:text-5xl lg:text-[3.25rem]"
            >
              Clear guidance,{" "}
              <span className="text-body/55">
                for every step of your visa journey.
              </span>
            </h2>

            {/* Supporting copy */}
            <p className="mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
              From your first profile review to your final preparation, we help
              you build a stronger, better-organized application with
              confidence.
            </p>

            {/* CTA */}
            <div className="mt-7 flex flex-col items-stretch gap-4 min-[480px]:flex-row min-[480px]:items-center sm:mt-8 sm:gap-5">
              <a
                href="#appointment"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-7 sm:text-base"
              >
                Book a consultation
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                />
              </a>
              <p className="text-sm leading-6 text-body min-[480px]:max-w-[14rem]">
                Not sure which service fits? We&rsquo;ll help you choose.
              </p>
            </div>
          </div>
        }
      />
    </section>
  );
}