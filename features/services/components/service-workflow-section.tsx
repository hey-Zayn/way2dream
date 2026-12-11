import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    title: "Profile & Document Assessment",
    text: "We start by reviewing your background, travel history, and documents to map out realistic options.",
  },
  {
    number: "02",
    title: "Supporting File Preparation",
    text: "Your cover letter, itinerary, financial summaries, and sponsor records are organized into one clear file.",
  },
  {
    number: "03",
    title: "Application & Appointment Handling",
    text: "We complete your forms accurately and schedule your embassy or visa center appointment on time.",
  },
  {
    number: "04",
    title: "Interview Preparations",
    text: "Before your appointment, we walk through likely questions so you present your plans with confidence.",
  },
] as const;

export function ServiceWorkflowSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70 bg-surface-soft shadow-card">
            <Image
              src="/images/hero.webp"
              alt="Way2Dream visa preparation consultation"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-heading/65 via-transparent to-transparent"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-heading/80 px-4 py-3 text-white backdrop-blur-md">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">Profile-first preparation</p>
                <p className="text-xs text-white/80">Honest guidance with zero false promises</p>
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex rounded-pill bg-surface-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              How it works
            </span>
            <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
              One structured workflow from start to submission.
            </h2>
            <ol className="mt-7 space-y-5">
              {steps.map((step) => (
                <li key={step.number} className="flex items-start gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-soft font-heading text-xs font-semibold text-primary">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-heading">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-body">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button asChild size="lg" className="mt-8">
              <Link href="/book-appointment">
                <span>Start with an assessment</span>
                <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
