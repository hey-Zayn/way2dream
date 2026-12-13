"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  ClipboardCheck,
  FileCheck2,
  MessageSquare,
  Plane,
  UserCheck,
  Users,
} from "lucide-react";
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

type FilterKey = "all" | "preparation" | "handling" | "visas";

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: `All Services (${visaServices.length})` },
  { key: "preparation", label: "Pre-Application" },
  { key: "handling", label: "Filing & Interview" },
  { key: "visas", label: "Visa Routes" },
];

const categoryMap: Record<ServiceIconName, Exclude<FilterKey, "all">> = {
  assessment: "preparation",
  documents: "preparation",
  application: "handling",
  interview: "handling",
  visit: "visas",
  business: "visas",
  family: "visas",
};

export function ServicesGridClient() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const visibleServices =
    activeFilter === "all"
      ? visaServices
      : visaServices.filter((service) => categoryMap[service.icon] === activeFilter);

  return (
    <>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-xl text-sm leading-7 text-body sm:text-base">
          From initial profile evaluation to embassy submission and interview preparation, we guide you every step of
          the way.
        </p>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services">
          {filters.map((filter) => {
            const active = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter.key)}
                className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-card text-body hover:border-primary/40 hover:text-heading"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleServices.map((service) => {
          const Icon = icons[service.icon];
          const stepNumber = visaServices.findIndex((item) => item.id === service.id) + 1;
          const step = String(stepNumber).padStart(2, "0");
          const featured = stepNumber === 1;

          return (
            <article
              key={service.id}
              className={`group flex flex-col justify-between rounded-3xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-float ${
                featured ? "border-primary/40 shadow-card" : "border-border/80 shadow-xs"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex size-11 items-center justify-center rounded-xl transition-colors ${
                      featured
                        ? "bg-primary text-white"
                        : "bg-surface-soft text-primary group-hover:bg-primary group-hover:text-white"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-surface-soft px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-primary">
                    STEP {step}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-heading">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{service.description}</p>
              </div>

              <Link
                href={`/services/${service.id}`}
                className="mt-6 flex min-h-10 items-center justify-between gap-2 rounded-full bg-surface-soft ps-4 pe-1.5 text-xs font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="truncate">Explore {service.title}</span>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-2xs transition-colors group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            </article>
          );
        })}

        {/* 8th CTA Card */}
        <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-brand-bright to-primary p-6 text-white shadow-float">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-10 -top-10 size-32 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white text-primary shadow-xs">
                <CalendarCheck className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                Free assessment
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold leading-snug text-white">
              Not Sure Where to Begin?
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-white/85">
              Get a free, honest consultation with our lead visa experts today.
            </p>
          </div>

          <Link
            href="/book-appointment"
            className="relative mt-6 flex min-h-10 items-center justify-between gap-2 rounded-full bg-white ps-4 pe-1.5 text-xs font-semibold text-heading shadow-sm transition-colors hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <span>Book Free Consultation</span>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        </article>
      </div>
    </>
  );
}
