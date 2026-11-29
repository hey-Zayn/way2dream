"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ClipboardCheck,
  FileSearch,
  FileText,
  Flag,
  type LucideIcon,
} from "lucide-react";

import type { HowItWorksStep } from "./how-it-works-data";

/* Icon per step (matched by id — extend if you add steps) */
const icons: Record<string, LucideIcon> = {
  understand: ClipboardCheck,
  prepare: FileText,
  review: FileSearch,
  "move-forward": Flag,
};

/* Desktop wave geometry (viewBox 1000 × 400) — nodes sit on the curve */
const HIGH = 27.5; // % from top
const LOW = 72.5;
const WAVE_PATH =
  "M -20 300 C 40 300, 60 290, 125 290 C 250 290, 250 110, 375 110 C 500 110, 500 290, 625 290 C 750 290, 750 110, 875 110 C 940 110, 960 122, 1020 145";

export function HowItWorksMotion({ steps }: { steps: HowItWorksStep[] }) {
  const reduceMotion = useReducedMotion();
  const count = steps.length;
  const colWidth = 100 / count;

  const fade = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.5, delay: reduceMotion ? 0 : delay, ease: "easeOut" as const },
  });

  return (
    <>
      {/* ───────────── Desktop: flowing wave ───────────── */}
      <div className="relative mx-auto hidden h-[27rem] w-full max-w-6xl lg:block xl:h-[28rem]">
        {/* Wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full overflow-visible text-primary"
        >
          <defs>
            <linearGradient id="hiw-line" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="currentColor" stopOpacity="1" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.25" />
            </linearGradient>
            <filter id="hiw-glow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          {/* soft glow */}
          <motion.path
            d={WAVE_PATH}
            fill="none"
            stroke="url(#hiw-line)"
            strokeWidth={14}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity={0.35}
            filter="url(#hiw-glow)"
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.9, ease: "easeInOut" }}
          />
          {/* thin twin line, slightly offset (like the reference) */}
          <motion.path
            d={WAVE_PATH}
            transform="translate(0 7)"
            fill="none"
            className="stroke-sky-400"
            strokeOpacity={0.55}
            strokeWidth={1.25}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 2.1, ease: "easeInOut" }}
          />
          {/* main line */}
          <motion.path
            d={WAVE_PATH}
            fill="none"
            stroke="url(#hiw-line)"
            strokeWidth={2.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.9, ease: "easeInOut" }}
          />
        </svg>

        <ol className="absolute inset-0 m-0 list-none p-0">
          {steps.map((step, index) => {
            const Icon = icons[step.id] ?? ClipboardCheck;
            const isHigh = index % 2 === 1; // 2nd & 4th nodes sit on the crests
            const nodeY = isHigh ? HIGH : LOW;
            const delay = 0.35 + index * 0.4;

            return (
              <li key={step.id} className="contents">
                {/* Node */}
                <motion.div
                  {...fade(delay)}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${index * colWidth + colWidth / 2}%`,
                    top: `${nodeY}%`,
                  }}
                >
                  <HexNode icon={Icon} />
                </motion.div>

                {/* Copy: above the low nodes, below the high nodes */}
                <motion.div
                  {...fade(delay + 0.1)}
                  className="absolute isolate pe-8 ps-3"
                  style={{
                    left: `${index * colWidth}%`,
                    width: `${colWidth}%`,
                    ...(isHigh
                      ? { top: `calc(${HIGH}% + 3rem)` }
                      : { bottom: `calc(${100 - LOW}% + 3rem)` }),
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-9 end-2 -z-10 select-none font-heading text-[6.5rem] font-bold leading-none text-heading/[0.06]"
                  >
                    {Number(step.number)}
                  </span>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-heading">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-body">
                    {step.description}
                  </p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ───────────── Mobile / tablet: vertical flow ───────────── */}
      <ol className="relative mx-auto max-w-xl space-y-10 lg:hidden">
        <span
          aria-hidden="true"
          className="absolute start-8 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-primary/50 via-primary/25 to-primary/10 rtl:translate-x-1/2"
        />
        {steps.map((step, index) => {
          const Icon = icons[step.id] ?? ClipboardCheck;

          return (
            <motion.li
              key={step.id}
              {...fade(index * 0.08)}
              className="relative flex items-start gap-5"
            >
              <HexNode icon={Icon} />
              <div className="relative isolate min-w-0 flex-1 pt-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 end-0 -z-10 select-none font-heading text-7xl font-bold leading-none text-heading/[0.06]"
                >
                  {Number(step.number)}
                </span>
                <h3 className="font-heading text-xl font-semibold tracking-tight text-heading">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-body">
                  {step.description}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </>
  );
}

/* Rounded hexagon badge with a soft blue halo */
function HexNode({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="relative flex size-16 shrink-0 items-center justify-center">
      <span
        aria-hidden="true"
        className="absolute inset-2 rounded-full bg-primary/30 blur-xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 56 64"
        className="absolute inset-0 size-full drop-shadow-[0_10px_16px_rgb(0_0_0/0.12)]"
      >
        <path
          d="M28 7 L47 18 V46 L28 57 L9 46 V18 Z"
          strokeWidth={8}
          strokeLinejoin="round"
          className="fill-background stroke-background"
        />
      </svg>
      <Icon aria-hidden="true" className="relative size-6 text-primary" strokeWidth={1.8} />
    </span>
  );
}