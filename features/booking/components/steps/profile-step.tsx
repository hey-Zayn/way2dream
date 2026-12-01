"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import { FormField, FormFieldset } from "@/features/booking/components/form-field";
import { FormGrid } from "@/features/booking/components/form-grid";
import { StepLayout } from "@/features/booking/components/step-layout";
import { SelectField } from "@/features/booking/components/select-field";
import { fieldError } from "@/features/booking/components/field-error";
import { incomeRanges } from "@/config/booking";
import type { BookingFormValues } from "@/features/booking/types";

export function ProfileStep() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  const hasRefusal = watch("hasRefusal");
  return (
    <StepLayout
      step={4}
      title="Share your profile"
      description="Honest context helps us identify the right preparation priorities."
    >
      <FormGrid>
        <FormField id="occupation" label="Occupation" error={fieldError(errors, "occupation")}>
          {(props) => <Input {...props} {...register("occupation")} />}
        </FormField>
        <FormField id="employer" label="Employer (optional)" error={fieldError(errors, "employer")}>
          {(props) => <Input {...props} {...register("employer")} />}
        </FormField>
        <FormField id="incomeRange" label="Monthly income range" error={fieldError(errors, "incomeRange")}>
          {(props) => <SelectField name="incomeRange" placeholder="Choose a range" options={incomeRanges} {...props} />}
        </FormField>
        <FormField id="previousTravel" label="Previous travel (optional)" error={fieldError(errors, "previousTravel")}>
          {(props) => <Textarea rows={3} {...props} {...register("previousTravel")} />}
        </FormField>
        <FormGrid.Full>
          <FormFieldset id="hasRefusal" legend="Previous visa refusal" error={fieldError(errors, "hasRefusal")}>
            <ChoiceCards
              name="hasRefusal"
              booleanValues
              options={[
                { value: "false", label: "No previous refusal", description: "Continue with your current profile." },
                {
                  value: "true",
                  label: "Yes, I have a refusal",
                  description: "We will ask for a little more context.",
                },
              ]}
            />
          </FormFieldset>
        </FormGrid.Full>
        {hasRefusal ? (
          <FormGrid.Full>
            <FormField id="refusalDetails" label="Refusal details" error={fieldError(errors, "refusalDetails")}>
              {(props) => <Textarea rows={4} {...props} {...register("refusalDetails")} />}
            </FormField>
          </FormGrid.Full>
        ) : null}
      </FormGrid>
    </StepLayout>
  );
}
