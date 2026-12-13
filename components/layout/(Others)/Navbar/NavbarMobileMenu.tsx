"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  Mail,
  MessageSquare,
  Phone,
  Plane,
  UserCheck,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { visaServices, type ServiceIconName } from "@/components/layout/(Home)/services-data";
import { VISA_DESTINATIONS } from "@/components/layout/(Home)/visa-categories-data";
import { CountryFlag } from "@/features/landing/components/destinations/country-flag";
import { NavbarCta } from "./NavbarCta";
import { navLinks } from "./navbar-data";

const serviceIcons: Record<ServiceIconName, typeof UserCheck> = {
  assessment: UserCheck,
  application: ClipboardCheck,
  documents: FileCheck2,
  interview: MessageSquare,
  visit: Plane,
  business: Briefcase,
  family: Users,
};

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

export function NavbarMobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState<"Services" | "Destinations" | null>("Services");

  function toggleSection(section: "Services" | "Destinations") {
    setExpanded((prev) => (prev === section ? null : section));
  }

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id="mobile-navigation"
          key="mobile-navigation-panel"
          initial={reduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-border bg-white px-4 pb-6 pt-4 shadow-xl sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-2">
            {navLinks.map((link) => {
              const isExpandable = link.label === "Services" || link.label === "Destinations";
              const isOpen = expanded === link.label;

              if (!isExpandable) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={onClose}
                    className="group flex min-h-12 items-center justify-between rounded-2xl border border-border/70 bg-surface-soft/50 px-4 text-base font-semibold text-heading transition-colors hover:border-primary/30 hover:bg-surface-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 text-body transition-transform group-hover:translate-x-0.5 group-hover:text-primary rtl:rotate-180"
                    />
                  </Link>
                );
              }

              return (
                <div
                  key={link.label}
                  className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(link.label as "Services" | "Destinations")}
                    className="flex min-h-12 w-full items-center justify-between px-4 text-start text-base font-semibold text-heading transition-colors hover:bg-surface-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>{link.label}</span>
                    <span className="flex size-7 items-center justify-center rounded-full bg-surface-soft text-primary">
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  {isOpen && link.label === "Services" ? (
                    <div className="border-t border-border/70 bg-surface-soft/40 p-2.5">
                      <div className="grid gap-1">
                        {visaServices.map((service) => {
                          const Icon = serviceIcons[service.icon];
                          return (
                            <Link
                              key={service.id}
                              href={`/services/${service.id}`}
                              onClick={onClose}
                              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-white hover:text-primary"
                            >
                              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-2xs ring-1 ring-border/60">
                                <Icon className="size-4" aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1 truncate">{service.title}</span>
                              <ArrowUpRight className="size-3.5 shrink-0 text-body/60" aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        href="/services"
                        onClick={onClose}
                        className="mt-2 flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
                      >
                        <span>View all services</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}

                  {isOpen && link.label === "Destinations" ? (
                    <div className="border-t border-border/70 bg-surface-soft/40 p-2.5">
                      <div className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2">
                        {VISA_DESTINATIONS.map((destination) => {
                          const flagCode = destinationFlagCodes[destination.slug];
                          return (
                            <Link
                              key={destination.slug}
                              href={`/visas/${destination.slug}`}
                              onClick={onClose}
                              className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-sm font-medium text-heading ring-1 ring-border/60 transition-colors hover:ring-primary/40 hover:text-primary"
                            >
                              <span className="size-6 shrink-0 overflow-hidden rounded-full border border-border/80 bg-surface-soft">
                                {flagCode ? <CountryFlag code={flagCode} /> : null}
                              </span>
                              <span className="min-w-0 flex-1 truncate">{destination.country}</span>
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        href="/visas"
                        onClick={onClose}
                        className="mt-2.5 flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
                      >
                        <span>Explore all destinations</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="mx-auto mt-4 grid max-w-7xl gap-2 rounded-2xl border border-border/70 bg-surface-soft/50 p-3.5 text-sm text-body sm:grid-cols-2">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-10 items-center gap-2.5 rounded-lg px-2 font-medium text-heading hover:text-primary"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-white text-primary shadow-2xs">
                <Phone aria-hidden="true" className="size-4" />
              </span>
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-10 items-center gap-2.5 rounded-lg px-2 font-medium text-heading hover:text-primary"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-white text-primary shadow-2xs">
                <Mail aria-hidden="true" className="size-4" />
              </span>
              <span className="truncate">{siteConfig.email}</span>
            </a>
          </div>

          <div className="mx-auto mt-4 max-w-7xl">
            <NavbarCta variant="menu" />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
