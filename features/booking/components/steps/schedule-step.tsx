"use client";

import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import { PlanPicker } from "@/features/booking/components/plan-picker";
import { BookingCalendar } from "@/features/booking/components/booking-calendar";
import { SlotPicker } from "@/features/booking/components/slot-picker";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import { useSlotAvailability } from "@/features/booking/hooks/use-slot-availability";
import { useBookingWizard } from "@/features/booking/hooks/use-booking-wizard";
import { bookingConfig, consultationTypes } from "@/config/booking";
import { siteConfig } from "@/config/site";
import type { BookingFormValues } from "@/features/booking/types";

const typeOptions = consultationTypes.map((value) => ({
  value,
  label: value.replaceAll("_", " "),
  description: value === "IN_PERSON" ? "Meet at our office" : value === "VIDEO" ? "Meet online" : "Speak by phone",
}));

export function ScheduleStep() {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  const { state } = useBookingWizard();
  const date = watch("appointmentDate");
  const time = watch("timeSlot");
  const availability = useSlotAvailability(date, state.availabilityVersion);
  const disabledDays = useMemo(() => {
    const today = new Date();
    const latest = new Date(today);
    latest.setDate(latest.getDate() + bookingConfig.maxAdvanceDays);
    return [{ dayOfWeek: [0] }, { before: today }, { after: latest }];
  }, []);
  return (
    <div className="grid gap-8">
      <StepHeading
        step={5}
        title="Choose a time that works"
        description="Select how you would like to meet, then choose an available Pakistan Standard Time slot."
      />
      <div className="grid gap-6">
        <FormField id="consultationType" label="Consultation type" error={fieldError(errors, "consultationType")}>
          <ChoiceCards name="consultationType" options={typeOptions} />
        </FormField>
        {siteConfig.offices.length ? (
          <FormField id="office" label="Office" error={fieldError(errors, "office")}>
            <SelectField
              name="office"
              placeholder="Choose an office"
              options={siteConfig.offices.map((office) => office.name)}
            />
          </FormField>
        ) : null}
        <FormField id="planId" label="Choose a support plan" error={fieldError(errors, "planId")}>
          <PlanPicker />
        </FormField>
        <FormField id="appointmentDate" label="Appointment date" error={fieldError(errors, "appointmentDate")}>
          <Controller
            name="appointmentDate"
            control={control}
            render={({ field }) => (
              <BookingCalendar
                mode="single"
                selected={field.value ? new Date(`${field.value}T00:00:00`) : undefined}
                onSelect={(day) => field.onChange(day?.toISOString().slice(0, 10) ?? "")}
                disabled={disabledDays}
              />
            )}
          />
        </FormField>
        <FormField
          id="timeSlot"
          label="Available time"
          hint="Times shown in Pakistan Standard Time"
          error={fieldError(errors, "timeSlot")}
        >
          <Controller
            name="timeSlot"
            control={control}
            render={({ field }) => <SlotPicker {...availability} value={time} onChange={field.onChange} />}
          />
        </FormField>
        <FormField id="notes" label="Anything else we should know?" hint="Optional" error={fieldError(errors, "notes")}>
          <Textarea id="notes" rows={4} {...register("notes")} />
        </FormField>
      </div>
    </div>
  );
}
