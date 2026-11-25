"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";

interface PartnerLogo {
  name: string;
  renderLogo: () => ReactNode;
}

const PARTNERS: readonly PartnerLogo[] = [
  {
    name: "Upwork",
    renderLogo: () => (
      <span className="inline-flex items-baseline text-2xl font-bold tracking-tight text-logo-upwork">
        <span>up</span>
        <span className="font-semibold">work</span>
      </span>
    ),
  },
  {
    name: "Microsoft",
    renderLogo: () => (
      <span className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-logo-microsoft">
        <span className="grid h-4 w-4 grid-cols-2 gap-0.5" aria-hidden="true">
          <span className="bg-logo-microsoft-red" />
          <span className="bg-logo-microsoft-green" />
          <span className="bg-logo-microsoft-blue" />
          <span className="bg-logo-microsoft-yellow" />
        </span>
        <span>Microsoft</span>
      </span>
    ),
  },
  {
    name: "Shopify",
    renderLogo: () => (
      <span className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-logo-shopify">
        <span className="flex h-6 w-5 items-center justify-center rounded-sm bg-logo-shopify text-xs font-extrabold text-primary-foreground">
          S
        </span>
        <span className="italic">shopify</span>
      </span>
    ),
  },
  {
    name: "Google",
    renderLogo: () => (
      <span className="inline-flex items-center text-2xl font-semibold tracking-tight">
        <span className="text-logo-google-blue">G</span><span className="text-logo-google-red">o</span><span className="text-logo-google-yellow">o</span><span className="text-logo-google-blue">g</span><span className="text-logo-google-green">l</span><span className="text-logo-google-red">e</span>
      </span>
    ),
  },
  {
    name: "monday.com",
    renderLogo: () => (
      <span className="inline-flex items-center gap-1.5 text-xl tracking-tight text-logo-monday">
        <span className="inline-flex items-end gap-0.5" aria-hidden="true">
          <span className="h-3.5 w-1.5 -rotate-12 rounded-sm bg-logo-monday-red" />
          <span className="h-3.5 w-1.5 -rotate-12 rounded-sm bg-logo-monday-yellow" />
          <span className="h-2.5 w-1.5 -rotate-12 rounded-sm bg-logo-monday-green" />
        </span>
        <span className="font-bold">monday</span>
        <span className="text-base font-normal text-body">.com</span>
      </span>
    ),
  },
  {
    name: "Productboard",
    renderLogo: () => (
      <span className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-logo-productboard">
        <span className="inline-flex flex-col" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-sm bg-logo-productboard-orange" />
          <span className="h-2.5 w-2.5 rounded-sm bg-logo-productboard-red" />
        </span>
        <span>productboard</span>
      </span>
    ),
  },
];

export function TrustedBy() {
  const [hasEntered, setHasEntered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      aria-labelledby="trusted-by-heading"
      className="relative overflow-hidden border-y border-border bg-background py-10 md:py-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      onViewportEnter={() => setHasEntered(true)}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2
          id="trusted-by-heading"
          className="text-center font-heading text-xl font-medium tracking-tight text-heading sm:text-2xl"
        >
          We are Trusted by
        </h2>

        <div className="relative mt-7 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28"
          />

          <motion.div
            className="flex w-max items-center gap-0"
            animate={hasEntered && !shouldReduceMotion ? { x: ["0%", "-50%"] } : undefined}
            transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          >
            {[0, 1].map((loopIndex) => (
              <ul
                key={loopIndex}
                aria-hidden={loopIndex === 1}
                className="flex shrink-0 items-center gap-12 sm:gap-14"
              >
                {PARTNERS.map((partner) => (
                  <motion.li
                    key={`${loopIndex}-${partner.name}`}
                    aria-label={loopIndex === 0 ? partner.name : undefined}
                    className="flex shrink-0 items-center justify-center transition-opacity duration-200 hover:opacity-80"
                    variants={{
                      hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
                      visible: (index: number) => ({
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: shouldReduceMotion ? 0 : 0.45,
                          delay: shouldReduceMotion ? 0 : index * 0.08,
                          ease: "easeOut",
                        },
                      }),
                    }}
                    custom={loopIndex === 0 ? PARTNERS.indexOf(partner) : PARTNERS.length + PARTNERS.indexOf(partner)}
                  >
                    {partner.renderLogo()}
                  </motion.li>
                ))}
              </ul>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
