"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormFieldset } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import { StepHeading } from "@/features/booking/components/step-heading";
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
    <div className="grid gap-y-6">
      <StepHeading
        step={4}
        title="Share your profile"
        description="Honest context helps us identify the right preparation priorities."
      />
      <div className="grid gap-5 sm:grid-cols-2">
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
        <div className="sm:col-span-2">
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
        </div>
        {hasRefusal ? (
          <div className="sm:col-span-2">
            <FormField id="refusalDetails" label="Refusal details" error={fieldError(errors, "refusalDetails")}>
              {(props) => <Textarea rows={4} {...props} {...register("refusalDetails")} />}
            </FormField>
          </div>
        ) : null}
      </div>
    </div>
  );
}
