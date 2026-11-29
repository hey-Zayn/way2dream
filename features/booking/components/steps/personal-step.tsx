"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { FormField } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import { genders, maritalStatuses } from "@/config/booking";
import type { BookingFormValues } from "@/features/booking/types";

export function PersonalStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  return (
    <div className="grid gap-8">
      <StepHeading
        step={1}
        title="Tell us about yourself"
        description="A few personal details help us prepare a focused first conversation."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="fullName" label="Full name" error={fieldError(errors, "fullName")}>
          <Input id="fullName" {...register("fullName")} />
        </FormField>
        <FormField id="fatherName" label="Father's name" error={fieldError(errors, "fatherName")}>
          <Input id="fatherName" {...register("fatherName")} />
        </FormField>
        <FormField id="dateOfBirth" label="Date of birth" error={fieldError(errors, "dateOfBirth")}>
          <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} />
        </FormField>
        <FormField id="city" label="City" error={fieldError(errors, "city")}>
          <Input id="city" {...register("city")} />
        </FormField>
        <FormField id="gender" label="Gender" error={fieldError(errors, "gender")}>
          <SelectField name="gender" placeholder="Select gender" options={genders} />
        </FormField>
        <FormField id="maritalStatus" label="Marital status" error={fieldError(errors, "maritalStatus")}>
          <SelectField name="maritalStatus" placeholder="Select status" options={maritalStatuses} />
        </FormField>
        <FormField
          id="cnic"
          label="CNIC"
          hint="Optional now, you can share these later"
          error={fieldError(errors, "cnic")}
        >
          <Input id="cnic" inputMode="numeric" placeholder="Optional" {...register("cnic")} />
        </FormField>
        <FormField
          id="passportNumber"
          label="Passport number"
          hint="Optional now, you can share these later"
          error={fieldError(errors, "passportNumber")}
        >
          <Input
            id="passportNumber"
            autoCapitalize="characters"
            placeholder="Optional"
            {...register("passportNumber")}
          />
        </FormField>
        <FormField
          id="passportExpiry"
          label="Passport expiry"
          hint="Optional now, you can share these later"
          error={fieldError(errors, "passportExpiry")}
        >
          <Input id="passportExpiry" type="date" {...register("passportExpiry")} />
        </FormField>
      </div>
    </div>
  );
}
