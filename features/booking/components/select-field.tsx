"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { BookingFormValues } from "@/features/booking/types";

type SelectFieldProps = { name: keyof BookingFormValues; placeholder: string; options: readonly string[] };

export function SelectField({ name, placeholder, options }: SelectFieldProps) {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Select value={(field.value as string | undefined) ?? ""} onValueChange={field.onChange}>
          <SelectTrigger id={name} className="w-full">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    />
  );
}
