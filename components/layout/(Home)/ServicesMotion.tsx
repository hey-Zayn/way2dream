"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Plane,
  RefreshCw,
  User,
} from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import type { ServiceIconName, VisaService } from "./services-data";

/* ──────────────────────────────────────────────────────────────
   Themes — everything stays inside the site's blue / white / navy
   palette and reuses the destination-card language:
   rounded-3xl, soft border, "pill + circle arrow" footer.
   Each card differs by surface treatment + its own illustration.
   ────────────────────────────────────────────────────────────── */
type Theme = {
  card: string;
  title: string;
  body: string;
  pill: string;
  circle: string;
  focus: string;
  art: () => ReactNode;
};

const lightPill =
  "bg-background text-heading ring-1 ring-border/70 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary";
const lightCircle =
  "bg-primary text-primary-foreground group-hover:bg-background group-hover:text-primary";

const themes: Record<ServiceIconName, Theme> = {
  // Soft blue gradient
  profile: {
    card: "border border-border/70 bg-gradient-to-br from-primary/15 via-primary/[0.07] to-surface-soft",
    title: "text-heading",
    body: "text-body",
    pill: lightPill,
    circle: lightCircle,
    focus: "has-[a:focus-visible]:ring-primary",
    art: ProfileArt,
  },
  // Clean white card (same as the destination cards)
  documents: {
    card: "border border-border/70 bg-background shadow-sm",
    title: "text-heading",
    body: "text-body",
    pill: "bg-surface-soft text-heading ring-1 ring-border/70 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary",
    circle: lightCircle,
    focus: "has-[a:focus-visible]:ring-primary",
    art: DocumentsArt,
  },
  // Brand blue (same family as the stats band & CTA banner)
  application: {
    card: "border border-transparent bg-primary",
    title: "text-primary-foreground",
    body: "text-primary-foreground/80",
    pill: "bg-background text-heading group-hover:bg-navy-900 group-hover:text-white",
    circle: "bg-primary text-primary-foreground",
    focus: "has-[a:focus-visible]:ring-background",
    art: ApplicationArt,
  },
  // Deep navy
  refusal: {
    card: "border border-transparent bg-navy-900",
    title: "text-white",
    body: "text-white/70",
    pill: "bg-white/10 text-white ring-1 ring-white/15 group-hover:bg-primary group-hover:ring-primary",
    circle: "bg-primary text-primary-foreground group-hover:bg-white group-hover:text-primary",
    focus: "has-[a:focus-visible]:ring-white",
    art: RefusalArt,
  },
  // White fading into soft blue
  student: {
    card: "border border-border/70 bg-gradient-to-b from-background via-background to-primary/15",
    title: "text-heading",
    body: "text-body",
    pill: lightPill,
    circle: lightCircle,
    focus: "has-[a:focus-visible]:ring-primary",
    art: StudentArt,
  },
  // Flat blue tint
  family: {
    card: "border border-border/70 bg-primary/10",
    title: "text-heading",
    body: "text-body",
    pill: lightPill,
    circle: lightCircle,
    focus: "has-[a:focus-visible]:ring-primary",
    art: FamilyArt,
  },
};

/** Small floating label shown on top of a card's photo */
const badges: Record<ServiceIconName, string> = {
  profile: "Profile reviewed",
  documents: "Documents organised",
  application: "Application on track",
  refusal: "Gap review done",
  student: "Study plan ready",
  family: "Family visit",
};

type ServicesMotionProps = {
  services: VisaService[];
  /** Server-rendered heading block shown on the left of the controls */
  header: ReactNode;
};

type ScrollState = {
  canPrev: boolean;
  canNext: boolean;
  pos: number; // scroll progress (0–1)
};

const pad = (value: number) => String(value).padStart(2, "0");

export function ServicesMotion({ services, header }: ServicesMotionProps) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLUListElement>(null);
  const frame = useRef<number | null>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const [dragging, setDragging] = useState(false);
  // If a photo is missing or fails to load, the card falls back to its illustration
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [scroll, setScroll] = useState<ScrollState>({
    canPrev: false,
    canNext: true,
    pos: 0,
  });

  const activeIndex = Math.round(scroll.pos * (services.length - 1));

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const current = Math.abs(el.scrollLeft);
    setScroll({
      canPrev: current > 4,
      canNext: current < max - 4,
      pos: max > 0 ? Math.min(1, current / max) : 0,
    });
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      update();
    });
  }, [update]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [update]);

  function scrollByCard(direction: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const second = el.children[1] as HTMLElement | undefined;
    if (!first) return;
    const step = second
      ? Math.abs(second.offsetLeft - first.offsetLeft)
      : first.offsetWidth;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({
      left: direction * step * (rtl ? -1 : 1),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  /* ───────── Mouse drag-to-scroll (touch & trackpad scroll natively) ───────── */
  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    const el = trackRef.current;
    if (!state.active || !el) return;
    const dx = event.clientX - state.startX;

    if (!state.moved && Math.abs(dx) > 5) {
      state.moved = true;
      setDragging(true);
      el.setPointerCapture(event.pointerId);
    }
    if (state.moved) el.scrollLeft = state.startScroll - dx;
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    const el = trackRef.current;
    if (!state.active || !el) return;
    state.active = false;
    if (state.moved) {
      setDragging(false);
      if (el.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    }
  }

  // Swallow the click that follows a drag so links don't fire
  function onClickCapture(event: MouseEvent<HTMLUListElement>) {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  }

  const controls = (
    <Controls
      current={activeIndex + 1}
      total={services.length}
      canPrev={scroll.canPrev}
      canNext={scroll.canNext}
      onPrev={() => scrollByCard(-1)}
      onNext={() => scrollByCard(1)}
    />
  );

  return (
    <motion.div
      role="region"
      aria-roledescription="carousel"
      aria-label="Visa services"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative [--gutter:1rem] sm:[--gutter:1.5rem] md:[--gutter:2rem] min-[1280px]:[--gutter:calc((100%-80rem)/2+2rem)]"
    >
      {/* Header row: copy on the left, controls on the right (desktop) */}
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="min-w-0">{header}</div>
        <div className="hidden shrink-0 md:block">{controls}</div>
      </div>

      {/* Full-bleed track, left edge aligned with the page container */}
      <ul
        ref={trackRef}
        onScroll={scheduleUpdate}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className={`mt-8 flex gap-4 overflow-x-auto overscroll-x-contain px-[var(--gutter)] py-6 [scrollbar-width:none] scroll-px-[var(--gutter)] sm:mt-10 sm:gap-5 [&::-webkit-scrollbar]:hidden ${dragging
            ? "cursor-grabbing select-none snap-none"
            : "cursor-grab snap-x snap-mandatory"
          }`}
      >
        {services.map((service, index) => {
          const theme = themes[service.icon];
          const showImage = Boolean(service.image) && !failedImages.has(service.id);

          return (
            <li
              key={service.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${services.length}`}
              className="w-[86%] max-w-[22rem] shrink-0 snap-start sm:w-[22rem] lg:w-[24rem] lg:max-w-none"
            >
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/15 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-inset motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${theme.card} ${theme.focus}`}
              >
                {/* Copy */}
                <div>
                  <h3
                    className={`font-heading text-2xl font-semibold leading-tight tracking-tight sm:text-[1.65rem] ${theme.title}`}
                  >
                    {service.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-7 sm:text-[0.95rem] ${theme.body}`}>
                    {service.description}
                  </p>
                </div>

                {/* Photo (when provided) — otherwise the illustration */}
                {showImage ? (
                  <div className="relative mt-6 h-56 overflow-hidden rounded-2xl bg-surface-soft ring-1 ring-black/5">
                    <Image
                      src={service.image as string}
                      alt={service.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 1024px) 384px, (min-width: 640px) 352px, 86vw"
                      draggable={false}
                      onError={() =>
                        setFailedImages((prev) => new Set(prev).add(service.id))
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 start-3 inline-flex items-center gap-2 rounded-full bg-background py-1.5 pe-3.5 ps-1.5 text-xs font-semibold text-heading shadow-md"
                    >
                      <span className={`${tick} size-5`}>
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {badges[service.icon]}
                    </span>
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="relative -mx-6 mt-6 h-56 overflow-hidden sm:-mx-7"
                  >
                    {theme.art()}
                  </div>
                )}

                {/* Footer — same pill + circle arrow as the destination cards.
                    The stretched link makes the whole card clickable. */}
                <a
                  href="#appointment"
                  draggable={false}
                  className={`mt-5 flex min-h-12 items-center justify-between rounded-full ps-5 pe-1.5 text-sm font-semibold transition-colors duration-300 after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none ${theme.pill}`}
                >
                  <span>
                    Learn more
                    <span className="sr-only"> about {service.title}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-9 items-center justify-center rounded-full transition-colors duration-300 ${theme.circle}`}
                  >
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </a>
              </article>
            </li>
          );
        })}
      </ul>

      {/* Controls on small screens sit under the track */}
      <div className="mx-auto flex max-w-7xl justify-end px-4 sm:px-6 md:hidden">
        {controls}
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Illustrations — plain markup, blue / white / navy only
   ────────────────────────────────────────────────────────────── */

const sheet =
  "absolute inset-x-6 top-2 rounded-t-2xl bg-background p-5 shadow-[0_-10px_30px_-14px_rgb(0_0_0/0.2)] ring-1 ring-border/60 transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0";

const tick =
  "flex items-center justify-center rounded-full bg-primary text-primary-foreground";

/** 1 · Profile assessment — strength score + checklist */
function ProfileArt() {
  const rows = [
    { label: "Financial history", done: true },
    { label: "Travel history", done: true },
    { label: "Ties to home country", done: false },
  ];

  return (
    <div className={sheet}>
      <div className="flex items-center gap-4">
        <div className="relative size-14 shrink-0">
          <svg viewBox="0 0 56 56" className="size-14 -rotate-90">
            <circle cx="28" cy="28" r="22" fill="none" strokeWidth="6" className="stroke-border" />
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="138.2"
              strokeDashoffset="25"
              className="stroke-primary"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-heading">
            82
          </span>
        </div>
        <div>
          <p className="text-sm font-semibold text-heading">Profile strength</p>
          <p className="text-xs text-body">Strong · 1 area to improve</p>
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center gap-2.5 text-xs font-medium text-heading">
            <span className={`size-5 ${row.done ? tick : "rounded-full border border-border"}`}>
              {row.done && <Check className="size-3" strokeWidth={3} />}
            </span>
            {row.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 2 · Document preparation — floating document pills */
function DocumentsArt() {
  const pill =
    "absolute flex items-center gap-2.5 rounded-full bg-background py-2 pe-4 ps-2 text-sm font-medium text-heading shadow-md ring-1 ring-border/70 transition-transform duration-500 ease-out motion-reduce:transition-none";
  const icon =
    "flex size-7 items-center justify-center rounded-full bg-primary/10 text-primary";

  return (
    <>
      {/* faint dotted backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px]"
      />
      <div className={`${pill} start-7 top-3 group-hover:translate-x-2`}>
        <span className={icon}><FileText className="size-3.5" /></span>
        Passport
        <span className={`${tick} size-4`}><Check className="size-2.5" strokeWidth={3.5} /></span>
      </div>
      <div className={`${pill} end-7 top-[4.75rem] group-hover:-translate-x-2`}>
        <span className={icon}><FileText className="size-3.5" /></span>
        Bank statement
        <span className={`${tick} size-4`}><Check className="size-2.5" strokeWidth={3.5} /></span>
      </div>
      <div className={`${pill} start-14 top-[9rem] group-hover:translate-x-2`}>
        <span className={icon}><FileText className="size-3.5" /></span>
        Cover letter
        <span className={`${tick} size-4`}><Check className="size-2.5" strokeWidth={3.5} /></span>
      </div>
    </>
  );
}

/** 3 · Application support — step tracker on brand blue */
function ApplicationArt() {
  const steps = [
    { label: "Application forms", state: "done" },
    { label: "Supporting statement", state: "done" },
    { label: "Appointment booking", state: "active" },
    { label: "Final submission", state: "todo" },
  ] as const;

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute -end-12 -top-12 size-48 rounded-full bg-primary-foreground/10 blur-2xl"
      />
      <div className={sheet}>
        <ol>
          {steps.map((step, index) => (
            <li
              key={step.label}
              className={`relative flex items-center gap-3 py-1.5 text-xs font-medium ${step.state === "todo" ? "text-body/60" : "text-heading"
                } ${index < steps.length - 1
                  ? "after:absolute after:start-[0.7rem] after:top-[1.9rem] after:h-3 after:w-px after:bg-primary/25"
                  : ""
                }`}
            >
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full ${step.state === "done"
                    ? "bg-primary text-primary-foreground"
                    : step.state === "active"
                      ? "bg-primary ring-4 ring-primary/20"
                      : "border border-border"
                  }`}
              >
                {step.state === "done" && <Check className="size-3.5" strokeWidth={3} />}
                {step.state === "active" && (
                  <span className="size-2 rounded-full bg-primary-foreground" />
                )}
              </span>
              {step.label}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/** 4 · Refusal recovery — from refusal to next application (navy) */
function RefusalArt() {
  return (
    <>
      <RefreshCw
        strokeWidth={1}
        className="absolute -end-8 -top-6 size-44 text-white/[0.06] transition-transform duration-700 ease-out group-hover:rotate-180 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
      />
      <div className="absolute inset-x-6 top-2 rounded-t-2xl bg-white/[0.07] p-5 ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-white/60">Previous application</span>
          <span className="rounded-full bg-red-500/20 px-2.5 py-1 font-semibold text-red-300">
            Refused
          </span>
        </div>

        <div className="my-4 h-px bg-white/10" />

        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-white/60">Gap review</span>
          <span className="font-semibold text-white">75%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-3/4 rounded-full bg-primary" />
        </div>

        <div className="my-4 h-px bg-white/10" />

        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-white/60">Next application</span>
          <span className="rounded-full bg-primary px-2.5 py-1 font-semibold text-primary-foreground">
            Planning
          </span>
        </div>
      </div>
    </>
  );
}

/** 5 · Student visa — cap badge + readiness chips */
function StudentArt() {
  const chip =
    "absolute flex items-center gap-2 rounded-full bg-background py-1.5 pe-3.5 ps-1.5 text-xs font-semibold text-heading shadow-sm ring-1 ring-border/70 transition-transform duration-500 ease-out motion-reduce:transition-none";

  return (
    <>
      <div className="absolute start-1/2 top-4 flex size-24 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-500 ease-out group-hover:-translate-y-1 rtl:translate-x-1/2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <GraduationCap className="size-11" strokeWidth={1.5} />
      </div>
      <div className={`${chip} end-6 top-8 group-hover:-translate-x-1.5`}>
        <span className={`${tick} size-5`}><Check className="size-3" strokeWidth={3} /></span>
        Offer letter
      </div>
      <div className={`${chip} start-6 top-[8.5rem] group-hover:translate-x-1.5`}>
        <span className={`${tick} size-5`}><Check className="size-3" strokeWidth={3} /></span>
        Proof of funds
      </div>
      <div className={`${chip} end-10 top-[10.5rem] group-hover:-translate-x-1.5`}>
        <span className="size-5 rounded-full border border-border bg-background" />
        Interview prep
      </div>
    </>
  );
}

/** 6 · Family & visit visas — people + trip */
function FamilyArt() {
  const people = ["bg-primary", "bg-navy-900", "bg-sky-400", "bg-primary-hover"];

  return (
    <>
      <div className="absolute inset-x-0 top-5 flex justify-center -space-x-3 transition-transform duration-500 ease-out group-hover:-translate-y-1 rtl:space-x-reverse motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        {people.map((color) => (
          <span
            key={color}
            className={`flex size-16 items-center justify-center rounded-full text-white ring-4 ring-background ${color}`}
          >
            <User className="size-7" strokeWidth={1.8} />
          </span>
        ))}
      </div>

      <div className="absolute inset-x-0 top-[7.5rem] flex justify-center">
        <div className="flex items-center gap-3 rounded-full bg-background py-2 pe-5 ps-2 shadow-md ring-1 ring-border/70">
          <span className={`${tick} size-9`}>
            <Plane className="size-4 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 rtl:-scale-x-100 motion-reduce:transition-none" />
          </span>
          <span className="text-sm font-semibold text-heading">Family visit</span>
        </div>
      </div>

      <div className="absolute inset-x-0 top-[11rem] flex justify-center">
        <span className="rounded-full bg-background/70 px-3.5 py-1.5 text-xs font-medium text-body ring-1 ring-border/60">
          Documents ready
        </span>
      </div>
    </>
  );
}

/* ──────────────────────────────────────────────────────────────
   Slider controls
   ────────────────────────────────────────────────────────────── */
function Controls({
  current,
  total,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: {
  current: number;
  total: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  const buttonClass =
    "flex size-11 items-center justify-center rounded-full border border-border bg-background text-heading transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-35";

  return (
    <div className="flex items-center gap-4">
      <p aria-live="polite" className="text-sm font-medium tabular-nums text-body">
        <span className="text-heading">{pad(current)}</span>
        <span aria-hidden="true"> / {pad(total)}</span>
        <span className="sr-only"> of {total}</span>
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          aria-label="Previous services"
          className={buttonClass}
        >
          <ChevronLeft aria-hidden="true" className="size-5 rtl:-scale-x-100" />
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          aria-label="Next services"
          className={buttonClass}
        >
          <ChevronRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  );
}