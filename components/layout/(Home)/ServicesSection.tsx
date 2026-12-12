import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ClipboardCheck,
  FileCheck2,
  MessageSquare,
  Plane,
  UserCheck,
  Users,
} from "lucide-react";
import { Highlight } from "@/components/ui/section-header";
import { visaServices, type ServiceIconName } from "./services-data";

const icons: Record<ServiceIconName, typeof UserCheck> = {
  assessment: UserCheck,
  application: ClipboardCheck,
  documents: FileCheck2,
  interview: MessageSquare,
  visit: Plane,
  business: Briefcase,
  family: Users,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-background py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 h-72 w-[36rem] max-w-full rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-xs sm:text-sm">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              Visa services
            </p>
            <h2
              id="services-heading"
              className="mt-5 font-heading text-h2 font-semibold leading-[1.12] tracking-tight text-heading"
            >
              Clear guidance, <Highlight>for every step of your visa journey.</Highlight>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-body sm:text-lg">
              From profile &amp; document assessment to interview readiness, every stage is structured around Visit,
              Business, and Family visas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Explore all services</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/book-appointment"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-cta transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span>Book a consultation</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180"
              />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {visaServices.map((service, index) => {
            const Icon = icons[service.icon];
            const step = String(index + 1).padStart(2, "0");

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-float sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-surface-soft px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-primary">
                      STEP {step}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight text-heading">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-body sm:text-base">{service.description}</p>
                </div>

                <Link
                  href={`/services/${service.id}`}
                  className="mt-7 flex min-h-11 items-center justify-between rounded-full bg-surface-soft ps-5 pe-1.5 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Explore {service.title}</span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-background group-hover:text-primary">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
