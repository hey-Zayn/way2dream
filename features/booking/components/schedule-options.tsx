"use client";

import { Phone, UserRound, Video } from "lucide-react";
import type { FieldErrors } from "react-hook-form";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import { FormField, FormFieldset } from "@/features/booking/components/form-field";
import { FormGrid } from "@/features/booking/components/form-grid";
import { PlanPicker } from "@/features/booking/components/plan-picker";
import { SelectField } from "@/features/booking/components/select-field";
import { fieldError } from "@/features/booking/components/field-error";
import { siteConfig } from "@/config/site";
import type { BookingFormValues } from "@/features/booking/types";

const typeOptions = [
  { value: "IN_PERSON", label: "In person", description: "Meet at our office", icon: UserRound },
  { value: "PHONE", label: "Phone call", description: "Speak by phone", icon: Phone },
  { value: "VIDEO", label: "Video call", description: "Meet online", icon: Video },
] as const;

export function ScheduleOptions({ errors }: { errors: FieldErrors<BookingFormValues> }) {
  return (
    <>
      <FormGrid.Full>
        <FormFieldset id="consultationType" legend="Consultation type" error={fieldError(errors, "consultationType")}>
          <ChoiceCards name="consultationType" options={typeOptions} />
        </FormFieldset>
      </FormGrid.Full>
      {siteConfig.offices.length ? (
        <FormField id="office" label="Office" error={fieldError(errors, "office")}>
          {(props) => (
            <SelectField
              name="office"
              placeholder="Choose an office"
              options={siteConfig.offices.map((office) => office.name)}
              {...props}
            />
          )}
        </FormField>
      ) : null}
      <FormGrid.Full>
        <FormFieldset id="planId" legend="Choose a support plan" error={fieldError(errors, "planId")}>
          <PlanPicker />
        </FormFieldset>
      </FormGrid.Full>
    </>
  );
}
