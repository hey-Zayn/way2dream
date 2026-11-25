"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden bg-background py-16 sm:py-20 lg:py-28"
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <motion.div
          variants={stagger}
          className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20"
        >
          {/* ───────── Content column ───────── */}
          <motion.div variants={stagger} className="min-w-0">
            {/* <motion.p
              variants={reveal}
              className="flex items-center gap-3 text-sm font-semibold text-primary"
            >
              <span className="h-0.5 w-8 rounded-full bg-primary" aria-hidden="true" />
              About Way2Dream
            </motion.p> */}

            <motion.h2
              variants={reveal}
              id="about-heading"
              className="mt-4 font-heading text-[2rem] font-semibold leading-[1.15] tracking-tight text-heading min-[400px]:text-4xl sm:text-5xl lg:text-[3.25rem]"
            >
              Built for travelers,{" "}
              <span className="block text-body/55 ">backed by experience.</span>
            </motion.h2>

            <motion.p variants={reveal} className="mt-6 max-w-xl text-base leading-8 text-body sm:text-[1.0625rem]">
              We provide honest, profile-first visa guidance for students, families, and professionals. Our team helps you understand your options, prepare a clear file, and move forward with practical next steps—without promising a visa outcome.
            </motion.p>

            {/* CTA */}
            <motion.div variants={reveal} className="mt-8">
              <a
                href="#appointment"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto sm:text-base"
              >
                <span>Book a profile assessment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* ───────── Image column ───────── */}
          <motion.div
            variants={reveal}
            className="relative mx-auto w-full max-w-lg pb-6 lg:max-w-none lg:pb-0"
          >
            {/* Offset frame for depth */}
            <div
              className=""
              aria-hidden="true"
            />

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
              className="relative aspect-[2/1] w-full overflow-hidden bg-surface-soft"
            >
              <Image
                src="/images/a.png"
                alt="Illustrated world travel destinations with an airplane"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
            </motion.div>

          
          </motion.div>
        </motion.div>

    
      </div>
    </motion.section>
  );
}
