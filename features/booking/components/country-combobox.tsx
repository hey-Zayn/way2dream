"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useMemo, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { destinationCountries } from "@/config/booking";
import { COUNTRIES } from "@/features/landing/data/countries";
import type { FormControlProps } from "@/features/booking/components/form-field";
import type { BookingFormValues } from "@/features/booking/types";

const regionOrder = ["North America", "Europe", "Asia", "Middle East", "Oceania", "Other"] as const;

function regionFor(country: string) {
  return country === "Schengen (Europe)"
    ? "Europe"
    : (COUNTRIES.find((item) => item.name === country)?.region ?? "Other");
}

export function CountryCombobox(props: Partial<FormControlProps>) {
  const { control } = useFormContext<BookingFormValues>();
  const [open, setOpen] = useState(false);
  const groups = useMemo(
    () =>
      regionOrder
        .map((region) => ({
          region,
          countries: destinationCountries.filter((country) => regionFor(country) === region),
        }))
        .filter((group) => group.countries.length),
    [],
  );
  return (
    <Controller
      name="destinationCountry"
      control={control}
      render={({ field }) => (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="secondary"
              role="combobox"
              aria-expanded={open}
              className="min-h-12 w-full justify-between rounded-pill border border-input bg-card text-base font-normal hover:border-primary/40"
              {...props}
            >
              {field.value || "Choose a country"}
              <ChevronsUpDown className="size-4 shrink-0 text-body" aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] rounded-card p-0">
            <Command>
              <CommandInput placeholder="Search countries..." />
              <CommandList>
                <CommandEmpty>No country found.</CommandEmpty>
                {groups.map((group) => (
                  <CommandGroup key={group.region} heading={group.region}>
                    {group.countries.map((country) => (
                      <CommandItem
                        key={country}
                        value={country}
                        onSelect={() => {
                          field.onChange(country);
                          setOpen(false);
                        }}
                      >
                        {country}
                        {field.value === country ? (
                          <Check className="ms-auto size-4 text-primary" aria-hidden="true" />
                        ) : null}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      )}
    />
  );
}
