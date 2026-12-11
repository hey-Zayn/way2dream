"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Quote, Star } from "lucide-react";

import { testimonials, type Testimonial } from "./landing-sections-data";
import { VideoTestimonialsSlider } from "./VideoTestimonialsSlider";

/* Split into two rows; the second row starts from the other end for variety */
const half = Math.ceil(testimonials.length / 2);
const rowOne = testimonials.slice(0, half);
const rowTwo = testimonials.slice(half).reverse();

// Soft fade on the left / right edges
const edgeFade =
    "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)";

export function TestimonialsSection() {
    const reduceMotion = useReducedMotion();
    const [paused, setPaused] = useState(false);

    return (
        <section
            id="testimonials"
            aria-labelledby="testimonials-heading"
            data-paused={paused}
            className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-28"
        >
            {/* Marquee animation (CSS only — smooth, no JS per frame) */}
            <style>{`
        @keyframes tm-left  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
        @keyframes tm-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .tm-track {
          display: flex;
          width: max-content;
          animation-name: var(--tm-name);
          animation-duration: var(--tm-dur);
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .tm-row:hover .tm-track,
        .tm-row:focus-within .tm-track,
        [data-paused="true"] .tm-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .tm-track { animation: none; }
          .tm-row { overflow-x: auto; }
        }
      `}</style>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
                {/* ───────── Header ───────── */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-xs sm:text-sm">
                        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                        Testimonials
                    </p>
                    <h2
                        id="testimonials-heading"
                        className="mt-5 font-heading text-[2rem] font-semibold leading-[1.12] tracking-tight text-heading min-[400px]:text-4xl sm:text-5xl lg:text-[3.25rem]"
                    >
                        Trusted by travelers,{" "}
                        <span className="text-body/55">in their own words.</span>
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
                        See how clients feel about preparing their applications with
                        clearer guidance and honest advice.
                    </p>
                </motion.div>
            </div>

            {/* ───────── Marquee rows (full-bleed) ───────── */}
            <div className="mt-12 space-y-4 sm:mt-14 sm:space-y-5" role="region" aria-label="Client testimonials">
                <MarqueeRow items={rowOne} direction="left" duration={55} />
                <MarqueeRow items={rowTwo} direction="right" duration={65} />
            </div>

            <div className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 md:px-8">
                <div className="mx-auto mb-8 max-w-2xl text-center">
                    <span className="inline-flex rounded-full bg-surface-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                        Video stories
                    </span>
                    <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-heading sm:text-3xl">
                        Hear directly from our travelers
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                        Click any story below to watch in our video player.
                    </p>
                </div>
                <VideoTestimonialsSlider />
            </div>

            {/* Pause control (WCAG: moving content must be pausable) */}
            {!reduceMotion && (
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setPaused((value) => !value)}
                        aria-pressed={paused}
                        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-body transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                        {paused ? (
                            <Play aria-hidden="true" className="size-4" />
                        ) : (
                            <Pause aria-hidden="true" className="size-4" />
                        )}
                        {paused ? "Play testimonials" : "Pause testimonials"}
                    </button>
                </div>
            )}
        </section>
    );
}

/* ──────────────────────────────────────────────────────────────
   One marquee row. The set is rendered twice, and the track slides
   by exactly half its width, so the loop is seamless.
   ────────────────────────────────────────────────────────────── */
function MarqueeRow({
    items,
    direction,
    duration,
}: {
    items: Testimonial[];
    direction: "left" | "right";
    duration: number;
}) {
    // Repeat the items so one copy is always wider than the screen
    const copy = [...items, ...items];

    return (
        <div
            dir="ltr"
            className="tm-row relative overflow-hidden py-2"
            style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
        >
            <div
                className="tm-track"
                style={
                    {
                        "--tm-name": direction === "left" ? "tm-left" : "tm-right",
                        "--tm-dur": `${duration}s`,
                    } as CSSProperties
                }
            >
                {[0, 1].map((loop) => (
                    <div key={loop} className="flex shrink-0" aria-hidden={loop === 1}>
                        {copy.map((item, index) => (
                            <TestimonialCard key={`${loop}-${index}-${item.id}`} item={item} />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ──────────────────────────────────────────────────────────────
   Card
   ────────────────────────────────────────────────────────────── */
function TestimonialCard({ item }: { item: Testimonial }) {
    const rating = item.rating ?? 5;

    return (
        <article className="relative me-4 flex w-[18.5rem] shrink-0 flex-col rounded-3xl border border-border/80 bg-card p-6 shadow-xs transition-all duration-300 hover:border-primary/30 hover:shadow-float sm:me-5 sm:w-[22.5rem] sm:p-7">
            <Quote
                aria-hidden="true"
                className="absolute end-6 top-6 size-9 text-primary/10 sm:end-7 sm:top-7"
                strokeWidth={1.5}
            />

            <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                        key={index}
                        aria-hidden="true"
                        className={`size-4 ${index < rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-border text-border"
                            }`}
                    />
                ))}
            </span>

            <blockquote className="mt-4 flex-1 text-[0.95rem] leading-7 text-heading/90">
                &ldquo;{item.quote}&rdquo;
            </blockquote>

            <footer className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
                <Avatar src={item.avatar} name={item.name} />
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-heading">{item.name}</p>
                    <p className="mt-0.5 inline-flex max-w-full truncate rounded-full bg-surface-soft px-2.5 py-0.5 text-[11px] font-medium text-primary">
                        {item.role}
                    </p>
                </div>
            </footer>
        </article>
    );
}

/* Photo with an initials fallback if the image is missing */
function Avatar({ src, name }: { src: string; name: string }) {
    const [failed, setFailed] = useState(false);
    const initials = name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-sm font-semibold text-primary ring-2 ring-background ring-offset-1 ring-offset-border/60">
            {failed ? (
                <span aria-hidden="true">{initials}</span>
            ) : (
                <Image
                    src={src}
                    alt=""
                    width={44}
                    height={44}
                    onError={() => setFailed(true)}
                    className="size-full object-cover"
                />
            )}
        </span>
    );
}
