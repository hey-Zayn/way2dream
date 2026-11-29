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
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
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
            className="rounded-sm border border-border bg-background p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-sm motion-reduce:transition-none"
          >
            <div className="flex size-11 items-center justify-center rounded-sm bg-surface-soft text-primary" aria-hidden="true">
              <Icon className="size-5" strokeWidth={1.8} />
            </div>
            <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight text-heading">{point.title}</h3>
            <p className="mt-3 text-sm leading-7 text-body">{point.description}</p>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
