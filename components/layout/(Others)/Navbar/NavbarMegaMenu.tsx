"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
import { visaServices, type ServiceIconName } from "@/components/layout/(Home)/services-data";
import { VISA_DESTINATIONS } from "@/components/layout/(Home)/visa-categories-data";
import { CountryFlag } from "@/features/landing/components/destinations/country-flag";

export type MegaMenuKey = "services" | "destinations";

const destinationFlagCodes: Record<string, string> = {
  "united-kingdom": "GB",
  germany: "DE",
  canada: "CA",
  australia: "AU",
  "united-states": "US",
  "united-arab-emirates": "AE",
  japan: "JP",
  malaysia: "MY",
};

const serviceIcons: Record<ServiceIconName, typeof UserCheck> = {
  assessment: UserCheck,
  application: ClipboardCheck,
  documents: FileCheck2,
  interview: MessageSquare,
  visit: Plane,
  business: Briefcase,
  family: Users,
};

export function NavbarMegaMenu({
  activeMenu,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: {
  activeMenu: MegaMenuKey | null;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {activeMenu ? (
        <motion.div
          key={activeMenu}
          initial={reduceMotion ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="absolute inset-x-0 top-full z-40 hidden border-y border-border bg-white shadow-[0_24px_48px_-16px_rgba(8,59,138,0.18)] lg:block"
        >
          <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 md:px-8">
            {activeMenu === "services" ? (
              <div className="grid grid-cols-[1fr_20rem] gap-8">
                <div>
                  <div className="flex items-center justify-between border-b border-border/80 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our Services</p>
                      <p className="mt-0.5 text-xs text-body">
                        Practical, profile-first visa guidance from assessment to submission.
                      </p>
                    </div>
                    <Link
                      href="/services"
                      onClick={onClose}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>View all services</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {visaServices.map((service) => {
                      const Icon = serviceIcons[service.icon];
                      return (
                        <Link
                          key={service.id}
                          href={`/services/${service.id}`}
                          onClick={onClose}
                          className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-colors hover:border-border/80 hover:bg-surface-soft/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-heading transition-colors group-hover:text-primary">
                              {service.title}
                            </span>
                            <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-body">
                              {service.description}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-brand-deep via-[#0b4bb0] to-primary p-6 text-white shadow-card">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-10 -top-10 size-36 rounded-full bg-white/10 blur-2xl"
                  />
                  <div className="relative">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Free Assessment</p>
                    <h3 className="mt-2 font-heading text-xl font-semibold leading-snug text-white">
                      Not sure which service fits?
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                      Share your profile and get a clear, honest roadmap before you submit an application.
                    </p>
                  </div>
                  <Link
                    href="/book-appointment"
                    onClick={onClose}
                    className="relative mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-heading shadow-sm transition-colors hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  >
                    <span>Book Free Assessment</span>
                    <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-[1fr_20rem] gap-8">
                <div>
                  <div className="flex items-center justify-between border-b border-border/80 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                        Popular Destinations
                      </p>
                      <p className="mt-0.5 text-xs text-body">
                        Select a country to prefill your consultation request.
                      </p>
                    </div>
                    <Link
                      href="/visas"
                      onClick={onClose}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>View all destinations</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {VISA_DESTINATIONS.map((destination) => {
                      const flagCode = destinationFlagCodes[destination.slug];
                      return (
                        <Link
                          key={destination.slug}
                          href={`/book-appointment?country=${encodeURIComponent(destination.country)}`}
                          onClick={onClose}
                          className="group flex items-start gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-border/80 hover:bg-surface-soft/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <span className="size-9 shrink-0 overflow-hidden rounded-full border border-border/80 bg-surface-soft shadow-xs">
                            {flagCode ? <CountryFlag code={flagCode} /> : null}
                          </span>
                          <span className="min-w-0">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-heading transition-colors group-hover:text-primary">
                                {destination.country}
                              </span>
                              <span className="rounded-full bg-surface-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                                {destination.region}
                              </span>
                            </span>
                            <span className="mt-0.5 line-clamp-1 block text-xs text-body">
                              {destination.description}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-brand-deep via-[#0b4bb0] to-primary p-6 text-white shadow-card">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-10 -top-10 size-36 rounded-full bg-white/10 blur-2xl"
                  />
                  <div className="relative">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Visa Finder</p>
                    <h3 className="mt-2 font-heading text-xl font-semibold leading-snug text-white">
                      Explore all destinations
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                      Filter destinations by region or book a consultation tailored to your target country.
                    </p>
                  </div>
                  <div className="relative mt-6 grid gap-2.5">
                    <Link
                      href="/visas"
                      onClick={onClose}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-heading shadow-sm transition-colors hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    >
                      <span>View All Destinations</span>
                      <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/book-appointment"
                      onClick={onClose}
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/50 bg-white/15 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      Book Appointment
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
