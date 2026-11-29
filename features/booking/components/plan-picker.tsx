"use client";

import { Check } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { pricingPlans } from "@/components/layout/(Home)/landing-sections-data";
import type { BookingFormValues } from "@/features/booking/types";

const planMap = {
  consultation: "CONSULTATION",
  "complete-file": "COMPLETE_FILE",
  "premium-recovery": "PREMIUM",
} as const;

export function PlanPicker() {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <Controller
      name="planId"
      control={control}
      render={({ field }) => (
        <div className="grid gap-3">
          {pricingPlans.map((plan) => {
            const value = planMap[plan.id as keyof typeof planMap];
            const selected = field.value === value;
            return (
              <Button
                type="button"
                variant="secondary"
                key={plan.id}
                onClick={() => field.onChange(value)}
                className={`h-auto min-h-20 w-full justify-start rounded-card p-4 text-start whitespace-normal transition-colors ${selected ? "border-primary bg-primary/5" : "border-border bg-surface-soft hover:border-primary/50"}`}
                aria-pressed={selected}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-heading text-base font-semibold text-heading">{plan.name}</span>
                  {selected ? <Check className="size-5 text-primary" aria-hidden="true" /> : null}
                </span>
                <span className="text-xs leading-relaxed text-body">{plan.description}</span>
              </Button>
            );
          })}
        </div>
      )}
    />
  );
}
