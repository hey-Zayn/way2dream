"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Building2, Globe, Users } from "lucide-react";

interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: typeof Users;
}

const STAT_METRICS: readonly StatMetric[] = [
  {
    id: "happy-clients",
    value: 7500,
    suffix: "+",
    label: "Happy customers served",
    icon: Users,
  },
  {
    id: "destinations",
    value: 50,
    suffix: "+",
    label: "Visa destinations covered",
    icon: Globe,
  },
  {
    id: "offices",
    value: 4,
    suffix: "",
    label: "Offices across Pakistan",
    icon: Building2,
  },
  {
    id: "community",
    value: 58500,
    suffix: "+",
    label: "Community subscribers",
    icon: Users,
  },
];

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export function StatsBar() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Key consultancy metrics"
      className="border-y border-border/70 bg-linear-to-r from-brand-deep via-brand-bright to-brand-deep py-9 text-white sm:py-11"
    >
      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-7 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:gap-6"
      >
        {STAT_METRICS.map((item) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={item.id}
              variants={rowVariants}
              className="flex items-center gap-4"
            >
              {/* Circular Icon Badge */}
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white shadow-inner backdrop-blur-xs"
              >
                <IconComponent className="h-6 w-6" />
              </div>

              {/* Number + Uppercase Label */}
              <div className="min-w-0">
                <p className="font-heading text-2xl font-bold leading-none tabular-nums tracking-tight text-white sm:text-3xl">
                  <AnimatedNumber value={item.value} />
                  <span className="text-sky-200">{item.suffix}</span>
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-blue-100/90">
                  {item.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) return;

    const controls = animate(0, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, value]);

  const renderedValue = reduceMotion ? value : displayValue;
  return <span ref={ref}>{renderedValue.toLocaleString("en-US")}</span>;
}
