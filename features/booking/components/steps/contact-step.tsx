"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import PhoneInput from "react-phone-number-input";
import { Controller, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { FormField, FormFieldset } from "@/features/booking/components/form-field";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import type { BookingFormValues } from "@/features/booking/types";

const contactOptions = [
  { value: "PHONE", label: "Phone call", icon: Phone },
  { value: "WHATSAPP", label: "WhatsApp", icon: MessageCircle },
  { value: "EMAIL", label: "Email", icon: Mail },
] as const;

function PhoneField({
  name,
  id,
  control,
  error,
}: {
  name: "phone" | "whatsapp";
  id: string;
  control: import("react-hook-form").Control<BookingFormValues>;
  error?: string;
}) {
  return (
    <FormField id={id} label={name === "phone" ? "Phone number" : "WhatsApp number (optional)"} error={error}>
      {(props) => (
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <PhoneInput
              {...props}
              id={id}
              defaultCountry="PK"
              international
              value={field.value}
              onChange={field.onChange}
              className="flex min-h-12 w-full min-w-0 rounded-pill border border-input bg-surface-soft px-4 text-base focus-within:ring-2 focus-within:ring-ring/30"
            />
          )}
        />
      )}
    </FormField>
  );
}

export function ContactStep() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  return (
    <div className="grid gap-y-6">
      <StepHeading
        step={2}
        title="How should we reach you?"
        description="We use your preferred method to confirm the appointment request."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="email" label="Email address" error={fieldError(errors, "email")}>
          {(props) => <Input type="email" inputMode="email" autoComplete="email" {...props} {...register("email")} />}
        </FormField>
        <PhoneField name="phone" id="phone" control={control} error={fieldError(errors, "phone")} />
        <PhoneField name="whatsapp" id="whatsapp" control={control} error={fieldError(errors, "whatsapp")} />
        <FormFieldset
          id="preferredContact"
          legend="Preferred contact method"
          error={fieldError(errors, "preferredContact")}
        >
          <ChoiceCards name="preferredContact" options={contactOptions} />
        </FormFieldset>
      </div>
    </div>
  );
}
