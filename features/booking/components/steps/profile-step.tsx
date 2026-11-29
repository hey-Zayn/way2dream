"use client";

import { useFormContext } from "react-hook-form";
import { Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import { incomeRanges } from "@/config/booking";
import type { BookingFormValues } from "@/features/booking/types";

export function ProfileStep() {
  const {
    register,
    watch,
    control,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  const hasRefusal = watch("hasRefusal");
  return (
    <div className="grid gap-8">
      <StepHeading
        step={4}
        title="Share your profile"
        description="Honest context helps us identify the right preparation priorities."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="occupation" label="Occupation" error={fieldError(errors, "occupation")}>
          <Input id="occupation" {...register("occupation")} />
        </FormField>
        <FormField id="employer" label="Employer" hint="Optional" error={fieldError(errors, "employer")}>
          <Input id="employer" {...register("employer")} />
        </FormField>
        <FormField id="incomeRange" label="Monthly income range" error={fieldError(errors, "incomeRange")}>
          <SelectField name="incomeRange" placeholder="Choose a range" options={incomeRanges} />
        </FormField>
        <FormField
          id="previousTravel"
          label="Previous travel"
          hint="Optional"
          error={fieldError(errors, "previousTravel")}
        >
          <Textarea id="previousTravel" rows={3} {...register("previousTravel")} />
        </FormField>
        <div className="sm:col-span-2">
          <Controller
            name="hasRefusal"
            control={control}
            render={({ field }) => (
              <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-pill border border-border bg-surface-soft px-4 text-sm font-semibold text-heading">
                <Checkbox checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} /> Have
                you had a previous visa refusal?
              </label>
            )}
          />
        </div>
        {hasRefusal ? (
          <div className="sm:col-span-2">
            <FormField id="refusalDetails" label="Refusal details" error={fieldError(errors, "refusalDetails")}>
              <Textarea id="refusalDetails" rows={4} {...register("refusalDetails")} />
            </FormField>
          </div>
        ) : null}
      </div>
    </div>
  );
}
