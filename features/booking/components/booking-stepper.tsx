"use client";

import { Check } from "lucide-react";
import { bookingSteps } from "@/features/booking/data/steps";
import type { BookingStep } from "@/features/booking/types";

export function BookingStepper({
  current,
  completed,
  onStepClick,
}: {
  current: BookingStep;
  completed: BookingStep[];
  onStepClick: (step: BookingStep) => void;
}) {
  return (
    <nav aria-label="Booking progress">
      <ol className="hidden items-start lg:flex">
        {bookingSteps.map((step, index) => {
          const done = completed.includes(step.id);
          const active = step.id === current;
          const circle = (
            <span
              className={`relative z-10 flex size-10 items-center justify-center rounded-pill text-sm font-semibold ${done ? "bg-primary text-primary-foreground" : active ? "border-2 border-primary bg-card text-primary" : "bg-surface-soft text-body"}`}
            >
              {done ? <Check className="size-5" aria-hidden="true" /> : step.id}
            </span>
          );
          return (
            <li key={step.id} className="relative flex min-w-0 flex-1 flex-col items-center gap-2">
              {index < bookingSteps.length - 1 ? (
                <span
                  className={`absolute top-5 start-1/2 end-0 h-0.5 ${done ? "bg-primary" : "bg-border"}`}
                  aria-hidden="true"
                />
              ) : null}
              {done ? (
                <button
                  type="button"
                  className="relative z-10 rounded-pill focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  aria-label={`Go to step ${step.id}: ${step.label}`}
                  onClick={() => onStepClick(step.id)}
                >
                  {circle}
                </button>
              ) : (
                <span aria-current={active ? "step" : undefined}>{circle}</span>
              )}
              <span className={`text-center text-xs font-semibold ${active ? "text-heading" : "text-body"}`}>
                {step.shortLabel}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="grid gap-2 lg:hidden">
        <div className="text-sm font-semibold text-heading">
          Step {current} of 6 · {bookingSteps[current - 1].shortLabel}
        </div>
        <div className="h-2 overflow-hidden rounded-pill bg-surface-soft">
          <div
            className="h-full rounded-pill bg-primary transition-[width] motion-reduce:transition-none"
            style={{ width: `${(current / bookingSteps.length) * 100}%` }}
          />
        </div>
      </div>
    </nav>
  );
}
