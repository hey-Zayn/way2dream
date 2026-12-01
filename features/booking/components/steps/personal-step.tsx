"use client";

import { Lock } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { FormField } from "@/features/booking/components/form-field";
import { FormGrid } from "@/features/booking/components/form-grid";
import { StepLayout } from "@/features/booking/components/step-layout";
import { SelectField } from "@/features/booking/components/select-field";
import { fieldError } from "@/features/booking/components/field-error";
import { genders, maritalStatuses } from "@/config/booking";
import { toDateKey } from "@/features/booking/lib/dates";
import type { BookingFormValues } from "@/features/booking/types";

export function PersonalStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  return (
    <StepLayout
      step={1}
      title="Tell us about yourself"
      description="A few personal details help us prepare a focused first conversation."
    >
      <FormGrid>
        <FormField id="fullName" label="Full name" error={fieldError(errors, "fullName")}>
          {(props) => <Input autoComplete="name" {...props} {...register("fullName")} />}
        </FormField>
        <FormField id="fatherName" label="Father's name" error={fieldError(errors, "fatherName")}>
          {(props) => <Input autoComplete="name" {...props} {...register("fatherName")} />}
        </FormField>
        <FormField id="dateOfBirth" label="Date of birth" error={fieldError(errors, "dateOfBirth")}>
          {(props) => <Input type="date" max={toDateKey(new Date())} {...props} {...register("dateOfBirth")} />}
        </FormField>
        <FormField id="city" label="City" error={fieldError(errors, "city")}>
          {(props) => <Input autoComplete="address-level2" {...props} {...register("city")} />}
        </FormField>
        <FormField id="gender" label="Gender" error={fieldError(errors, "gender")}>
          {(props) => <SelectField name="gender" placeholder="Select gender" options={genders} {...props} />}
        </FormField>
        <FormField id="maritalStatus" label="Marital status" error={fieldError(errors, "maritalStatus")}>
          {(props) => (
            <SelectField name="maritalStatus" placeholder="Select status" options={maritalStatuses} {...props} />
          )}
        </FormField>
        <FormGrid.Full>
          <div className="mt-2 grid gap-5 rounded-media border border-border bg-surface-soft p-5 sm:p-6 sm:grid-cols-2">
            <div className="flex items-start gap-3 sm:col-span-2">
              <Lock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-heading">Optional now</h3>
                <p className="text-sm text-body">Stored encrypted. You can share these later.</p>
              </div>
            </div>
            <FormField id="cnic" label="CNIC (optional)" error={fieldError(errors, "cnic")}>
              {(props) => (
                <Input inputMode="numeric" autoComplete="off" placeholder="Optional" {...props} {...register("cnic")} />
              )}
            </FormField>
            <FormField
              id="passportNumber"
              label="Passport number (optional)"
              error={fieldError(errors, "passportNumber")}
            >
              {(props) => (
                <Input
                  autoCapitalize="characters"
                  autoComplete="off"
                  placeholder="Optional"
                  {...props}
                  {...register("passportNumber")}
                />
              )}
            </FormField>
            <FormField
              id="passportExpiry"
              label="Passport expiry (optional)"
              error={fieldError(errors, "passportExpiry")}
            >
              {(props) => <Input type="date" min={toDateKey(new Date())} {...props} {...register("passportExpiry")} />}
            </FormField>
          </div>
        </FormGrid.Full>
      </FormGrid>
    </StepLayout>
  );
}
