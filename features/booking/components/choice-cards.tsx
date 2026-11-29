"use client";

import { Controller, useFormContext } from "react-hook-form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { BookingFormValues } from "@/features/booking/types";

type ChoiceCardsProps = {
  name: keyof BookingFormValues;
  options: readonly { value: string; label: string; description?: string }[];
};

export function ChoiceCards({ name, options }: ChoiceCardsProps) {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <RadioGroup
          value={field.value as string | undefined}
          onValueChange={field.onChange}
          className="grid gap-3 sm:grid-cols-3"
        >
          {options.map((option) => (
            <label
              key={option.value}
              htmlFor={`${name}-${option.value}`}
              className="flex min-h-20 cursor-pointer gap-3 rounded-card border border-border bg-surface-soft p-4 transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
            >
              <RadioGroupItem id={`${name}-${option.value}`} value={option.value} className="mt-0.5" />
              <span className="grid gap-1">
                <span className="text-sm font-semibold text-heading">{option.label}</span>
                {option.description ? (
                  <span className="text-xs leading-relaxed text-body">{option.description}</span>
                ) : null}
              </span>
            </label>
          ))}
        </RadioGroup>
      )}
    />
  );
}
