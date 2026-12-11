"use client";

import { CheckCircle2, ClipboardCheck, FileCheck2, Headphones, Lightbulb, MessageCircle, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

import type { WhyChooseIconName, WhyChoosePoint } from "./why-choose-us-data";

const icons: Record<WhyChooseIconName, LucideIcon> = {
  profile: ClipboardCheck,
  clarity: MessageCircle,
  documents: FileCheck2,
  communication: Headphones,
  planning: Lightbulb,
  support: CheckCircle2,
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: index * 0.05, ease: "easeOut" },
  }),
};

export function WhyChooseUsMotion({ points }: { points: WhyChoosePoint[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {points.map((point, index) => {
        const Icon = icons[point.icon];

        return (
          <motion.article
            key={point.id}
            custom={index}
            variants={reveal}
            className="group rounded-3xl border border-border/80 bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-float motion-reduce:transition-none sm:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <div
                className="flex size-12 items-center justify-center rounded-2xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white"
                aria-hidden="true"
              >
                <Icon className="size-5" strokeWidth={1.8} />
              </div>
              <span className="text-xs font-semibold tracking-[0.14em] text-body/65">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight text-heading">{point.title}</h3>
            <p className="mt-2.5 text-sm leading-7 text-body">{point.description}</p>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
