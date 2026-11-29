"use client";

import { Check } from "lucide-react";
import { bookingSteps } from "@/features/booking/data/steps";
import type { BookingStep } from "@/features/booking/types";

export function BookingStepper({ current, completed }: { current: BookingStep; completed: BookingStep[] }) {
  return (
    <div aria-label="Booking progress">
      <div className="hidden items-start lg:flex">
        {bookingSteps.map((step, index) => {
          const done = completed.includes(step.id);
          const active = step.id === current;
          return (
            <div key={step.id} className="relative flex min-w-0 flex-1 flex-col items-center gap-2">
              {index < bookingSteps.length - 1 ? (
                <span
                  className={`absolute top-4 start-1/2 end-0 h-px ${done ? "bg-primary" : "bg-border"}`}
                  aria-hidden="true"
                />
              ) : null}
              <span
                className={`relative z-10 flex size-9 items-center justify-center rounded-pill text-sm font-semibold ${done ? "bg-primary text-primary-foreground" : active ? "border-2 border-primary bg-card text-primary" : "bg-surface-soft text-body"}`}
              >
                {done ? <Check className="size-4" aria-hidden="true" /> : step.id}
              </span>
              <span
                className={`text-center text-xs font-semibold ${active ? "text-heading" : "text-body"} ${active ? "xl:block" : "hidden xl:block"}`}
              >
                {step.label}
              </span>
              <span className="sr-only">{step.label}</span>
            </div>
          );
        })}
      </div>
      <div className="grid gap-2 lg:hidden">
        <div className="flex items-center justify-between gap-3 text-sm font-semibold text-heading">
          <span>
            Step {current} of 6 · {bookingSteps[current - 1].label}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-pill bg-surface-soft">
          <div
            className="h-full rounded-pill bg-primary transition-[width] motion-reduce:transition-none"
            style={{ width: `${(current / bookingSteps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
