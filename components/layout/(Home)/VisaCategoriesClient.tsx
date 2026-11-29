"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { VisaDestinationCard } from "./VisaDestinationCard";
import { VISA_DESTINATIONS, VISA_REGIONS } from "./visa-categories-data";

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

type Region = (typeof VISA_REGIONS)[number];

export function VisaCategoriesClient() {
  const [region, setRegion] = useState<Region>("All");
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const searchId = useId();

  const normalizedQuery = query.trim().toLowerCase();

  // Destinations matching the search text only (used for the per-region counts)
  const queryMatches = useMemo(
    () =>
      VISA_DESTINATIONS.filter(
        (destination) =>
          !normalizedQuery ||
          [destination.country, destination.region, destination.description].some(
            (value) => value.toLowerCase().includes(normalizedQuery),
          ),
      ),
    [normalizedQuery],
  );

  const filteredDestinations = useMemo(
    () =>
      region === "All"
        ? queryMatches
        : queryMatches.filter((destination) => destination.region === region),
    [queryMatches, region],
  );

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = { All: queryMatches.length };
    for (const destination of queryMatches) {
      counts[destination.region] = (counts[destination.region] ?? 0) + 1;
    }
    return counts;
  }, [queryMatches]);

  const hasFilters = region !== "All" || query !== "";

  function resetFilters() {
    setRegion("All");
    setQuery("");
  }

  return (
    <section
      id="destinations"
      aria-labelledby="visa-categories-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
    >
      {/* Soft decorative glows (purely visual) */}
      <div
        aria-hidden="true"
        className="pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* ───────── Header ───────── */}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          variants={reveal}
          className="mx-auto max-w-2xl text-center"
        >
          {/* <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-xs sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Explore your options
          </p> */}
          <h2
            id="visa-categories-heading"
            className="mt-5 font-heading text-[2rem] font-semibold leading-[1.15] tracking-tight text-heading min-[400px]:text-4xl sm:text-5xl"
          >
            Popular visa{" "}
            <span className="text-primary">destinations</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-body sm:text-lg sm:leading-8">
            Browse popular destinations and start with guidance shaped around
            your purpose, profile, and next step.
          </p>
        </motion.div>

        {/* ───────── Filter bar ───────── */}
        <div className="mt-10 rounded-3xl border border-border/70 bg-background p-3 shadow-sm sm:mt-12 sm:p-4 lg:flex lg:items-center lg:justify-between lg:gap-6 lg:rounded-full lg:py-3 lg:pe-4 lg:ps-4">
          {/* Region pills — scroll sideways on small screens */}
          <div
            role="group"
            aria-label="Filter destinations by region"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {VISA_REGIONS.map((item) => {
              const isActive = region === item;
              const count = regionCounts[item] ?? 0;

              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setRegion(item)}
                  className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${isActive
                    ? "text-primary-foreground"
                    : "bg-surface-soft text-body hover:text-primary"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="visa-region-indicator"
                      className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/25"
                      transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 text-[0.7rem] font-bold tabular-nums leading-none ${isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-background text-body"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative mt-3 w-full lg:mt-0 lg:max-w-xs xl:max-w-sm">
            <label htmlFor={searchId} className="sr-only">
              Search destinations
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-body"
            />
            <Input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a country or region"
              className="h-12 rounded-full border-border bg-surface-soft ps-11 pe-11 text-sm text-heading placeholder:text-body focus-visible:border-primary focus-visible:bg-background focus-visible:ring-primary/30 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute end-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-body transition-colors hover:bg-background hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Result count + reset */}
        <div className="mt-5 flex items-center justify-between gap-3 px-1 text-sm text-body">
          <p role="status" aria-live="polite">
            Showing{" "}
            <span className="font-semibold text-heading">
              {filteredDestinations.length}
            </span>{" "}
            {filteredDestinations.length === 1 ? "destination" : "destinations"}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full px-2 py-1 font-semibold text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* ───────── Destination grid ───────── */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence initial={false} mode="popLayout">
            {filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination.slug}
                layout={!reduceMotion}
                initial={reduceMotion ? false : "hidden"}
                animate="visible"
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                variants={reveal}
                transition={{
                  duration: 0.3,
                  delay: Math.min(index * 0.04, 0.16),
                  ease: "easeOut",
                }}
                className="h-full"
              >
                <VisaDestinationCard destination={destination} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredDestinations.length === 0 && (
          <div className="mt-5 flex flex-col items-center rounded-3xl border border-dashed border-border bg-background px-6 py-14 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Search aria-hidden="true" className="size-6" />
            </div>
            <h3 className="mt-5 font-heading text-2xl font-semibold text-heading">
              No destinations found
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-body">
              Try another search or reset the filters to browse every
              destination.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 min-h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* ───────── Bottom CTA banner ───────── */}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          variants={reveal}
          className="relative mt-14 overflow-hidden rounded-3xl bg-primary/50 px-6 py-10 text-primary-foreground sm:mt-16 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14"
        >
          <Image
            src="/images/TW.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 1152px, 100vw"
            aria-hidden="true"
            className="pointer-events-none object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-16 -top-16 size-56 rounded-full bg-primary-foreground/10 blur-2xl"
          />
          <div className="relative max-w-xl">
            <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Not sure where to start?
            </h3>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/80 sm:text-base">
              Share your profile and we will point you to the destinations and
              visa types that fit best.
            </p>
          </div>
          <div className="relative mt-6 flex flex-col gap-3 min-[480px]:flex-row lg:mt-0 lg:shrink-0">
            <a
              href="#appointment"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-primary shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Book a free assessment
            </a>
            <Link
              href="/visas"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Explore all visa destinations
              <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
