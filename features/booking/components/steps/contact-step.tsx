"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { Controller, useFormContext, type Control } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import { FormField, FormFieldset } from "@/features/booking/components/form-field";
import { FormGrid } from "@/features/booking/components/form-grid";
import { StepLayout } from "@/features/booking/components/step-layout";
import { fieldError } from "@/features/booking/components/field-error";
import type { BookingFormValues } from "@/features/booking/types";
import { useWhatsAppSync } from "@/features/booking/hooks/use-whatsapp-sync";

const contactOptions = [
  { value: "PHONE", label: "Phone call", icon: Phone },
  { value: "WHATSAPP", label: "WhatsApp", icon: MessageCircle },
  { value: "EMAIL", label: "Email", icon: Mail },
] as const;

function PhoneField({
  name,
  control,
  error,
}: {
  name: "phone" | "whatsapp";
  control: Control<BookingFormValues>;
  error?: string;
}) {
  const id = name;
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
              autoComplete="tel"
              limitMaxLength
              countrySelectProps={{ "aria-label": `${name === "phone" ? "Phone" : "WhatsApp"} country` }}
              value={field.value}
              onChange={field.onChange}
              className="phone-field"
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
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  const phone = watch("phone");
  const { sameAsPhone, setSameAsPhone } = useWhatsAppSync(phone, setValue);
  return (
    <StepLayout
      step={2}
      title="How should we reach you?"
      description="We use your preferred method to confirm the appointment request."
    >
      <FormGrid>
        <FormField id="email" label="Email address" error={fieldError(errors, "email")}>
          {(props) => <Input type="email" inputMode="email" autoComplete="email" {...props} {...register("email")} />}
        </FormField>
        <PhoneField name="phone" control={control} error={fieldError(errors, "phone")} />
        <PhoneField name="whatsapp" control={control} error={fieldError(errors, "whatsapp")} />
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-heading">
          <Checkbox checked={sameAsPhone} onCheckedChange={(checked) => setSameAsPhone(checked === true)} />
          <span>My WhatsApp number is the same as my phone</span>
        </label>
        <FormGrid.Full>
          <FormFieldset
            id="preferredContact"
            legend="Preferred contact method"
            error={fieldError(errors, "preferredContact")}
          >
            <ChoiceCards name="preferredContact" options={contactOptions} columns={3} />
          </FormFieldset>
        </FormGrid.Full>
      </FormGrid>
    </StepLayout>
  );
}
