"use client";

import { useController, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/features/booking/components/form-field";
import { FormGrid } from "@/features/booking/components/form-grid";
import { StepLayout } from "@/features/booking/components/step-layout";
import { SelectField } from "@/features/booking/components/select-field";
import { fieldError } from "@/features/booking/components/field-error";
import { visaTypes } from "@/config/booking";
import { toDateKey } from "@/features/booking/lib/dates";
import { CountryCombobox } from "@/features/booking/components/country-combobox";
import { QuantityStepper } from "@/features/booking/components/quantity-stepper";
import type { BookingFormValues } from "@/features/booking/types";

export function VisaStep() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  const travelers = useController({ name: "travelers", control });
  return (
    <StepLayout
      step={3}
      title="Tell us about your travel plans"
      description="This gives your consultant the context to make the first meeting useful."
    >
      <FormGrid>
        <FormField id="destinationCountry" label="Destination country" error={fieldError(errors, "destinationCountry")}>
          {(props) => <CountryCombobox {...props} />}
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
            <QuantityStepper {...props} value={travelers.field.value ?? 1} onChange={travelers.field.onChange} />
          )}
        </FormField>
        <FormGrid.Full>
          <FormField
            id="travelPurpose"
            label="Purpose of travel (optional)"
            hint="Up to 500 characters"
            error={fieldError(errors, "travelPurpose")}
          >
            {(props) => <Textarea rows={4} {...props} {...register("travelPurpose")} />}
          </FormField>
        </FormGrid.Full>
      </FormGrid>
    </StepLayout>
  );
}
