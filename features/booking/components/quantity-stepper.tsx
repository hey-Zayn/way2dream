"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FormControlProps } from "@/features/booking/components/form-field";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  ...props
}: { value: number; onChange: (value: number) => void; min?: number; max?: number } & Partial<FormControlProps>) {
  const update = (next: number) => onChange(Math.max(min, Math.min(max, next)));
  return (
    <div
      {...props}
      role="spinbutton"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowLeft") {
          event.preventDefault();
          update(value - 1);
        }
        if (event.key === "ArrowUp" || event.key === "ArrowRight") {
          event.preventDefault();
          update(value + 1);
        }
      }}
      className="flex min-h-12 w-full items-center justify-between rounded-pill border border-input bg-card px-1 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
    >
      <Button
        type="button"
        variant="secondary"
        size="icon"
        aria-label="Decrease travelers"
        disabled={value <= min}
        onClick={() => update(value - 1)}
      >
        <Minus aria-hidden="true" />
      </Button>
      <span className="px-3 text-base font-semibold text-heading">{value}</span>
      <Button
        type="button"
        variant="secondary"
        size="icon"
        aria-label="Increase travelers"
        disabled={value >= max}
        onClick={() => update(value + 1)}
      >
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
}
