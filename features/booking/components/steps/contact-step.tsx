"use client";

import PhoneInput from "react-phone-number-input";
import { Controller, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { FormField } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import { preferredContact } from "@/config/booking";
import type { BookingFormValues } from "@/features/booking/types";

export function ContactStep() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  return (
    <div className="grid gap-8">
      <StepHeading
        step={2}
        title="How should we reach you?"
        description="We use your preferred method to confirm the appointment request."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="email" label="Email address" error={fieldError(errors, "email")}>
          <Input id="email" type="email" {...register("email")} />
        </FormField>
        <FormField id="phone" label="Phone number" error={fieldError(errors, "phone")}>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <PhoneInput
                id="phone"
                defaultCountry="PK"
                international
                value={field.value}
                onChange={field.onChange}
                className="flex min-h-11 w-full rounded-pill border border-input bg-surface-soft px-4 text-sm focus-within:ring-2 focus-within:ring-ring/30"
              />
            )}
          />
        </FormField>
        <FormField id="whatsapp" label="WhatsApp number" hint="Optional" error={fieldError(errors, "whatsapp")}>
          <Controller
            name="whatsapp"
            control={control}
            render={({ field }) => (
              <PhoneInput
                id="whatsapp"
                defaultCountry="PK"
                international
                value={field.value}
                onChange={field.onChange}
                className="flex min-h-11 w-full rounded-pill border border-input bg-surface-soft px-4 text-sm focus-within:ring-2 focus-within:ring-ring/30"
              />
            )}
          />
        </FormField>
        <FormField
          id="preferredContact"
          label="Preferred contact method"
          error={fieldError(errors, "preferredContact")}
        >
          <SelectField name="preferredContact" placeholder="Choose a method" options={preferredContact} />
        </FormField>
      </div>
    </div>
  );
}
