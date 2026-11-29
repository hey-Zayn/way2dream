"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import { destinationCountries, visaTypes } from "@/config/booking";
import { toDateKey } from "@/features/booking/lib/dates";
import type { BookingFormValues } from "@/features/booking/types";

export function VisaStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  return (
    <div className="grid gap-y-6">
      <StepHeading
        step={3}
        title="Tell us about your travel plans"
        description="This gives your consultant the context to make the first meeting useful."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="destinationCountry" label="Destination country" error={fieldError(errors, "destinationCountry")}>
          {(props) => (
            <SelectField
              name="destinationCountry"
              placeholder="Choose a country"
              options={destinationCountries}
              {...props}
            />
          )}
        </FormField>
        <FormField id="visaType" label="Visa type" error={fieldError(errors, "visaType")}>
          {(props) => <SelectField name="visaType" placeholder="Choose a visa type" options={visaTypes} {...props} />}
        </FormField>
        <FormField
          id="plannedTravelDate"
          label="Planned travel date (optional)"
          error={fieldError(errors, "plannedTravelDate")}
        >
          {(props) => <Input type="date" min={toDateKey(new Date())} {...props} {...register("plannedTravelDate")} />}
        </FormField>
        <FormField id="travelers" label="Number of travelers" error={fieldError(errors, "travelers")}>
          {(props) => (
            <Input
              type="number"
              inputMode="numeric"
              min={1}
              max={10}
              {...props}
              {...register("travelers", { valueAsNumber: true })}
            />
          )}
        </FormField>
        <div className="sm:col-span-2">
          <FormField
            id="travelPurpose"
            label="Purpose of travel (optional)"
            hint="Up to 500 characters"
            error={fieldError(errors, "travelPurpose")}
          >
            {(props) => <Textarea rows={4} {...props} {...register("travelPurpose")} />}
          </FormField>
        </div>
      </div>
    </div>
  );
}
