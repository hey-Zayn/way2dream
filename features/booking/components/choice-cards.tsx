"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Check } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { BookingFormValues } from "@/features/booking/types";
import type { LucideIcon } from "lucide-react";
import type { FormControlProps } from "@/features/booking/components/form-field";

type ChoiceCardsProps = {
  name: keyof BookingFormValues;
  options: readonly { value: string; label: string; description?: string; icon?: LucideIcon }[];
  booleanValues?: boolean;
  columns?: 2 | 3;
} & Partial<FormControlProps>;

export function ChoiceCards({ name, options, booleanValues = false, columns = 2, id, ...aria }: ChoiceCardsProps) {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <RadioGroup
          value={booleanValues ? String(field.value) : (field.value as string | undefined)}
          onValueChange={(value) => field.onChange(booleanValues ? value === "true" : value)}
          id={id}
          {...aria}
          className={`grid gap-3 ${columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
        >
          {options.map((option) => (
            <label
              key={option.value}
              htmlFor={`${name}-${option.value}`}
              className="flex min-h-14 cursor-pointer items-start gap-3 rounded-media border border-border bg-surface-soft p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
            >
              <RadioGroupItem id={`${name}-${option.value}`} value={option.value} className="mt-0.5" />
              <span className="grid min-w-0 gap-1">
                {option.icon ? <option.icon className="size-5 text-primary" aria-hidden="true" /> : null}
                <span className="text-sm font-semibold text-heading">{option.label}</span>
                {option.description ? (
                  <span className="text-xs leading-relaxed text-body">{option.description}</span>
                ) : null}
              </span>
              {String(field.value) === option.value ? (
                <Check className="ms-auto size-5 shrink-0 text-primary" aria-hidden="true" />
              ) : null}
            </label>
          ))}
        </RadioGroup>
      )}
    />
  );
}
