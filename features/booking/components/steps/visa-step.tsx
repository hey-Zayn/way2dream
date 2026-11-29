"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import { destinationCountries, visaTypes } from "@/config/booking";
import type { BookingFormValues } from "@/features/booking/types";

export function VisaStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  return (
    <div className="grid gap-8">
      <StepHeading
        step={3}
        title="Tell us about your travel plans"
        description="This gives your consultant the context to make the first meeting useful."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="destinationCountry" label="Destination country" error={fieldError(errors, "destinationCountry")}>
          <SelectField name="destinationCountry" placeholder="Choose a country" options={destinationCountries} />
        </FormField>
        <FormField id="visaType" label="Visa type" error={fieldError(errors, "visaType")}>
          <SelectField name="visaType" placeholder="Choose a visa type" options={visaTypes} />
        </FormField>
        <FormField
          id="plannedTravelDate"
          label="Planned travel date"
          hint="Optional"
          error={fieldError(errors, "plannedTravelDate")}
        >
          <Input id="plannedTravelDate" type="date" {...register("plannedTravelDate")} />
        </FormField>
        <FormField id="travelers" label="Number of travelers" error={fieldError(errors, "travelers")}>
          <Input id="travelers" type="number" min={1} max={10} {...register("travelers", { valueAsNumber: true })} />
        </FormField>
        <div className="sm:col-span-2">
          <FormField
            id="travelPurpose"
            label="Purpose of travel"
            hint="Optional · 500 characters maximum"
            error={fieldError(errors, "travelPurpose")}
          >
            <Textarea id="travelPurpose" rows={4} {...register("travelPurpose")} />
          </FormField>
        </div>
      </div>
    </div>
  );
}
