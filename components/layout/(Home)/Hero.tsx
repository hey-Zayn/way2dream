"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileText,
  Globe,
  MessageCircleMore,
  Search,
  Star,
  Users,
} from "lucide-react";

const countries = [
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Schengen (Europe)",
  "United Arab Emirates",
] as const;

const visaTypes = [
  "Tourist / Visit Visa",
  "Student Visa",
  "Work Permit",
  "Business Visa",
  "Family Sponsorship",
] as const;

const heroContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function Hero() {
  const [country, setCountry] = useState("");
  const [visaType, setVisaType] = useState("");
  const shouldReduceMotion = useReducedMotion();

  function handleVisaSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Update URL query so the appointment section can prefill values
    const params = new URLSearchParams();
    if (country) params.set("country", country);
    if (visaType) params.set("visaType", visaType);
    const query = params.toString();
    window.history.replaceState(null, "", `${query ? `?${query}` : ""}#appointment`);

    document
      .getElementById("appointment")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="top"
      className="relative flex items-center overflow-hidden bg-surface-soft lg:min-h-[100svh]"
    >
      {/*
        NOTE: the container is intentionally NOT `relative`, so the image wrapper
        below (absolute on lg+) is positioned against the full-width <section>
        and bleeds to the right edge of the screen.
      */}
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 md:px-8 lg:py-20">
        {/* Text column — takes the left half on lg+, so it never overlaps the image */}
        <motion.div
          className="relative z-10 w-full lg:w-1/2 lg:pe-10"
          variants={heroContainerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          {/* Trust Pill Badge */}
          <motion.div
            variants={heroItemVariants}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/20 bg-background px-3.5 py-1.5 text-xs font-semibold text-heading shadow-xs sm:px-4 sm:text-sm"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 fill-primary text-primary-foreground"
              aria-hidden="true"
            />
            <span className="truncate">Trusted visa guidance in Pakistan</span>
          </motion.div>

          {/* Display Heading with Curved Accent Underline */}
          <motion.h1 variants={heroItemVariants} className="mt-5 font-heading text-[2rem] font-semibold leading-[1.15] tracking-tight text-heading min-[400px]:text-4xl sm:mt-6 sm:text-5xl lg:text-[2.75rem] xl:text-[3.4rem] 2xl:text-[3.65rem]">
            Your dream to travel, our expert{" "}
            <span className="relative inline-block text-primary">
               guidance.
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                fill="none"
                preserveAspectRatio="none"
                className="mt-1 block h-3 w-full max-sm:w-35 text-primary sm:h-3"
              >
                <path
                  d="M3 10.5C88 2.5 224 1.5 317 9.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
            {" "}
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={heroItemVariants} className="mt-4 max-w-lg text-base leading-relaxed text-body sm:mt-5 sm:text-lg">
            Get professional visa assistance for your desired country with
            profile-first guidance and clear next steps.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div variants={heroItemVariants} className="mt-7 flex flex-col items-stretch gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center sm:mt-8 sm:gap-4">
            <a
              href="#appointment"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-7 sm:text-base"
            >
              <span>Check visa requirements</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </a>

            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-2 py-2 text-sm font-semibold text-heading transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-base"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background text-primary shadow-md transition-transform group-hover:-translate-y-0.5">
                <MessageCircleMore
                  className="ms-0.5 h-8 w-8 fill-green-600 text-white border-none outline-none "
                  aria-hidden="true"
                
                />
              </span>
              <span>Chat on WhatsApp</span>
            </a>
          </motion.div>

          {/* Trust Metrics Strip with Dividers */}
          <motion.div variants={heroItemVariants} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-10 sm:gap-x-7">
            <Metric
              icon={<Users className="h-5 w-5" aria-hidden="true" />}
              value="7,500+"
              label="Happy clients"
            />
            <div
              className="hidden h-9 w-px bg-border sm:block"
              aria-hidden="true"
            />
            <Metric
              icon={
                <Star className="h-5 w-5 fill-current" aria-hidden="true" />
              }
              value="4.9/5"
              label="Google rating"
              accent
            />
            <div
              className="hidden h-9 w-px bg-border sm:block"
              aria-hidden="true"
            />
            <Metric
              icon={<Globe className="h-5 w-5" aria-hidden="true" />}
              value="50+"
              label="Countries"
            />
          </motion.div>
        </motion.div>

       
          <div className="relative max-sm:hidden mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-soft shadow-md sm:mt-10 sm:aspect-[16/9] lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:w-full lg:rounded-none lg:border-0 lg:shadow-none">
          <Image
            src="/images/hero.webp"
            alt="Airplane flying over an illustrated world of travel destinations"
            fill
            priority
            sizes="(min-width: 1024px) 100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/70 to-transparent sm:h-44"
          />
        </div>

        {/* Visa Finder Bar */}
        <motion.form
          onSubmit={handleVisaSearch}
          className="relative z-10 mt-8 rounded-3xl border border-border/80 bg-background p-4 shadow-xl sm:mt-10 sm:p-5 lg:mt-14 lg:rounded-full lg:px-6 lg:py-3.5 max-sm:hidden"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView="visible"
          variants={heroItemVariants}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-1 items-center gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_auto] lg:gap-5">
            {/* Search Icon + Title */}
            <div className="flex items-center gap-3.5 px-1 md:col-span-2 lg:col-span-1">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md shadow-primary/25 sm:h-12 sm:w-12">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold text-heading">Visa finder</p>
                <p className="text-xs text-body">
                  Find requirements for your destination
                </p>
              </div>
            </div>

            <FinderSelect
              icon={<Globe className="h-4 w-4" aria-hidden="true" />}
              label="Select country"
              value={country}
              onChange={setCountry}
              options={countries}
            />

            <FinderSelect
              icon={<FileText className="h-4 w-4" aria-hidden="true" />}
              label="Select visa type"
              value={visaType}
              onChange={setVisaType}
              options={visaTypes}
            />

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:col-span-2 lg:col-span-1 lg:w-auto"
            >
              <span>Check requirements</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Metric({
  icon,
  value,
  label,
  accent = false,
}: {
  icon: ReactNode;
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          accent ? "bg-amber-500/15 text-amber-500" : "bg-primary/10 text-primary"
        }`}
      >
        {icon}
      </div>
      <div>
        <p className="text-lg font-bold leading-none text-heading">{value}</p>
        <p className="mt-1 text-xs font-medium text-body">{label}</p>
      </div>
    </div>
  );
}

function FinderSelect({
  icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  return (
    <div className="relative min-w-0">
      <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-body">
        {icon}
      </span>
      <select
        aria-label={label}
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none truncate rounded-full border border-border bg-surface-soft ps-11 pe-10 text-sm font-medium text-heading transition-colors hover:border-primary focus:border-primary focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
      >
        <option value="" disabled>
          {label}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-body"
        aria-hidden="true"
      />
    </div>
  );
}
