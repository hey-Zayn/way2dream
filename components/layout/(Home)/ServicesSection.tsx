import { Highlight } from "@/components/ui/section-header";
import { ServicesGridClient } from "./ServicesGridClient";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-surface-soft/50 py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 h-72 w-[36rem] max-w-full rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="mb-4 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-1.5 text-xs font-semibold text-primary shadow-xs sm:text-sm">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Visa services
          </p>
          <h2
            id="services-heading"
            className="mt-5 font-heading text-h2 font-semibold leading-[1.12] tracking-tight text-heading"
          >
            Clear guidance, <Highlight>for every step of your visa journey.</Highlight>
          </h2>
        </div>

        <ServicesGridClient />
      </div>
    </section>
  );
}
