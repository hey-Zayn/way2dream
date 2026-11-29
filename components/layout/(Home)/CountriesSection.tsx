"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

import {
    COUNTRIES,
    type CountryItem,
    type CountryRegion,
} from "./Countries-data";
import {
    MAP_COLS,
    MAP_ROWS,
    WORLD_DOTS_PATH,
    projectToMap,
} from "./World-map-dot";

const reveal: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
};

const byRegion = (region: CountryRegion) =>
    COUNTRIES.filter((country) => country.region === region);

// Soft fade on the edges, strongest at the bottom — the list sits right under it
const mapFade =
    "radial-gradient(ellipse 85% 95% at 50% 30%, #000 55%, transparent 100%)";

export function CountriesSection() {
    const reduceMotion = useReducedMotion();
    const [activeSlug, setActiveSlug] = useState<string | null>(null);

    // Featured countries always have a pin; the hovered country gets one too
    const pins = COUNTRIES.filter(
        (country) => country.featured || country.slug === activeSlug,
    );

    return (
        <section
            id="countries"
            aria-labelledby="countries-heading"
            className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
                {/* ───────── Header ───────── */}
                <motion.div
                    initial={reduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    variants={reveal}
                    className="mx-auto max-w-3xl text-center"
                >
                    <h2
                        id="countries-heading"
                        className="font-heading text-[2rem] font-semibold leading-[1.12] tracking-tight text-heading min-[400px]:text-4xl sm:text-5xl lg:text-[3.25rem]"
                    >
                        Wherever you&rsquo;re headed,{" "}
                        <span className="text-body/55">we&rsquo;re here to help.</span>
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
                        From Europe and North America to Asia, the Gulf and Oceania &mdash;
                        choose a destination and see how we can guide your application.
                    </p>
                </motion.div>

                {/* ───────── Dotted world map ───────── */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative mx-auto mt-10 w-full max-w-5xl sm:mt-14"
                    style={{ aspectRatio: `${MAP_COLS} / ${MAP_ROWS}` }}
                >
                    {/* Dots (masked so they fade out at the edges) */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{ maskImage: mapFade, WebkitMaskImage: mapFade }}
                    >
                        <svg
                            viewBox={`-0.5 -0.5 ${MAP_COLS} ${MAP_ROWS}`}
                            className="block h-full w-full text-heading/20"
                            role="presentation"
                        >
                            <path
                                d={WORLD_DOTS_PATH}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={0.62}
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>

                    {/* Pins */}
                    <div aria-hidden="true" className="absolute inset-0">
                        {pins.map((country) => (
                            <MapPin
                                key={country.slug}
                                country={country}
                                active={country.slug === activeSlug}
                                reduceMotion={Boolean(reduceMotion)}
                                onEnter={() => setActiveSlug(country.slug)}
                                onLeave={() => setActiveSlug(null)}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* ───────── Country lists ───────── */}
                <div className="relative z-10 -mt-2 sm:-mt-8 lg:-mt-14">
                    <h3 className="text-center font-heading text-xl font-semibold text-heading sm:text-2xl">
                        Choose your country
                    </h3>

                    <div className="mx-auto mt-8 grid max-w-5xl gap-x-10 gap-y-9 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Column 1 */}
                        <div className="space-y-8">
                            <RegionList
                                title="North America"
                                countries={byRegion("North America")}
                                onActive={setActiveSlug}
                            />
                            <RegionList
                                title="Oceania"
                                countries={byRegion("Oceania")}
                                onActive={setActiveSlug}
                            />
                        </div>

                        {/* Column 2 */}
                        <div className="space-y-8">
                            <RegionList
                                title="Asia"
                                countries={byRegion("Asia")}
                                onActive={setActiveSlug}
                            />
                            <RegionList
                                title="Middle East"
                                countries={byRegion("Middle East")}
                                onActive={setActiveSlug}
                            />
                        </div>

                        {/* Europe spans two columns */}
                        <div className="sm:col-span-2">
                            <RegionList
                                title="Europe"
                                countries={byRegion("Europe")}
                                onActive={setActiveSlug}
                                columns
                            />
                        </div>
                    </div>

                    {/* ───────── See all ───────── */}
                    <div className="mt-12 flex justify-center sm:mt-14">
                        <Link
                            href="/visas"
                            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-base"
                        >
                            See all countries
                            <ArrowRight
                                aria-hidden="true"
                                className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ──────────────────────────────────────────────────────────────
   Map pin
   ────────────────────────────────────────────────────────────── */
function MapPin({
    country,
    active,
    reduceMotion,
    onEnter,
    onLeave,
}: {
    country: CountryItem;
    active: boolean;
    reduceMotion: boolean;
    onEnter: () => void;
    onLeave: () => void;
}) {
    const { x, y } = projectToMap(country.lng, country.lat);

    return (
        <span
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${active ? "z-20" : "z-10"
                }`}
            style={{ left: `${x}%`, top: `${y}%` }}
        >
            <span className="relative flex items-center justify-center p-2">
                {active && !reduceMotion && (
                    <span className="absolute size-5 animate-ping rounded-full bg-primary/40" />
                )}
                <span
                    className={`relative rounded-full bg-primary ring-2 ring-background transition-transform duration-300 ${active
                        ? "size-3.5 scale-110 shadow-lg shadow-primary/40 sm:size-4"
                        : "size-2.5 shadow-md shadow-primary/30 sm:size-3"
                        }`}
                />
            </span>

            {active && (
                <span className="absolute start-1/2 bottom-full mb-0.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-heading px-3 py-1.5 text-xs font-semibold text-background shadow-lg rtl:translate-x-1/2">
                    {country.name}
                </span>
            )}
        </span>
    );
}

/* ──────────────────────────────────────────────────────────────
   Region list (flag + name)
   ────────────────────────────────────────────────────────────── */
function RegionList({
    title,
    countries,
    onActive,
    columns = false,
}: {
    title: string;
    countries: CountryItem[];
    onActive: (slug: string | null) => void;
    /** Lay the list out in several columns (used for Europe) */
    columns?: boolean;
}) {
    return (
        <div>
            <h4 className="border-b border-border/70 pb-2 text-sm font-semibold text-primary">
                {title}
            </h4>
            <ul
                className={`mt-3 grid gap-x-8 ${columns ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-2" : "grid-cols-1"
                    }`}
            >
                {countries.map((country) => (
                    <li key={country.slug}>
                        <Link
                            href={`/visas/${country.slug}`}
                            onMouseEnter={() => onActive(country.slug)}
                            onMouseLeave={() => onActive(null)}
                            onFocus={() => onActive(country.slug)}
                            onBlur={() => onActive(null)}
                            className="group flex min-h-9 items-center gap-2.5 rounded-md py-1 text-sm font-medium text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                                srcSet={`https://flagcdn.com/w80/${country.code.toLowerCase()}.png 2x`}
                                width={24}
                                height={16}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="h-4 w-6 shrink-0 rounded-[3px] object-cover ring-1 ring-black/10"
                            />
                            <span className="truncate">{country.name}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}