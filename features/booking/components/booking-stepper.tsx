"use client";

import { Check } from "lucide-react";
import { bookingSteps } from "@/features/booking/data/steps";
import type { BookingStep } from "@/features/booking/types";

export function BookingStepper({ current, completed }: { current: BookingStep; completed: BookingStep[] }) {
  return (
    <div aria-label="Booking progress">
      <div className="hidden items-center justify-between gap-2 lg:flex">
        {bookingSteps.map((step) => (
          <div key={step.id} className="flex items-center gap-2">
            <span
              className={`flex size-9 items-center justify-center rounded-pill text-sm font-semibold ${completed.includes(step.id) ? "bg-primary text-primary-foreground" : step.id === current ? "border-2 border-primary text-primary" : "bg-surface-soft text-body"}`}
            >
              {completed.includes(step.id) ? <Check className="size-4" /> : step.id}
            </span>
            <span className={`text-xs font-semibold ${step.id === current ? "text-heading" : "text-body"}`}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
      <div className="grid gap-2 lg:hidden">
        <div className="flex items-center justify-between text-sm font-semibold text-heading">
          <span>Step {current} of 6</span>
          <span className="text-body">{bookingSteps[current - 1].shortLabel}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-pill bg-surface-soft">
          <div
            className="h-full rounded-pill bg-primary transition-[width]"
            style={{ width: `${(current / bookingSteps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
