"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { BookingFormValues, SelectFieldProps } from "@/features/booking/types";

export function SelectField({ name, placeholder, options, id, ...aria }: SelectFieldProps) {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Select value={(field.value as string | undefined) ?? ""} onValueChange={field.onChange}>
          <SelectTrigger id={id ?? name} className="w-full" {...aria}>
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
