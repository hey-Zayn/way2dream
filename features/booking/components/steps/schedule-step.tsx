"use client";

import { Phone, UserRound, Video } from "lucide-react";
import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormFieldset } from "@/features/booking/components/form-field";
import { SelectField } from "@/features/booking/components/select-field";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import { PlanPicker } from "@/features/booking/components/plan-picker";
import { BookingCalendar } from "@/features/booking/components/booking-calendar";
import { SlotPicker } from "@/features/booking/components/slot-picker";
import { StepHeading } from "@/features/booking/components/step-heading";
import { fieldError } from "@/features/booking/components/field-error";
import { useSlotAvailability } from "@/features/booking/hooks/use-slot-availability";
import { useBookingWizard } from "@/features/booking/hooks/use-booking-wizard";
import { siteConfig } from "@/config/site";
import { formatDateLong, getBookingDateBounds, toDateKey } from "@/features/booking/lib/dates";
import type { BookingFormValues } from "@/features/booking/types";

const typeOptions = [
  { value: "IN_PERSON", label: "In person", description: "Meet at our office", icon: UserRound },
  { value: "PHONE", label: "Phone call", description: "Speak by phone", icon: Phone },
  { value: "VIDEO", label: "Video call", description: "Meet online", icon: Video },
] as const;

export function ScheduleStep() {
  const {
    control,
    watch,
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  const { state } = useBookingWizard();
  const date = watch("appointmentDate");
  const availability = useSlotAvailability(date, state.availabilityVersion);
  const bounds = useMemo(() => getBookingDateBounds(), []);
  const disabledDays = useMemo(
    () => [{ dayOfWeek: [0] }, { before: bounds.today }, { after: bounds.latest }],
    [bounds],
  );
  return (
    <div className="grid gap-y-6">
      <StepHeading
        step={5}
        title="Choose a time that works"
        description="Select how you would like to meet, then choose an available Pakistan Standard Time slot."
      />
      <div className="grid gap-5">
        <FormFieldset id="consultationType" legend="Consultation type" error={fieldError(errors, "consultationType")}>
          <ChoiceCards name="consultationType" options={typeOptions} />
        </FormFieldset>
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
        <FormFieldset id="planId" legend="Choose a support plan" error={fieldError(errors, "planId")}>
          <PlanPicker />
        </FormFieldset>
        <FormField id="appointmentDate" label="Appointment date" error={fieldError(errors, "appointmentDate")}>
          {(props) => (
            <Controller
              name="appointmentDate"
              control={control}
              render={({ field }) => (
                <div {...props} className="rounded-media bg-surface-soft p-2 sm:p-3">
                  <BookingCalendar
                    mode="single"
                    selected={field.value ? new Date(`${field.value}T00:00:00`) : undefined}
                    onSelect={(day) => field.onChange(day ? toDateKey(day) : "")}
                    disabled={disabledDays}
                  />
                </div>
              )}
            />
          )}
        </FormField>
        {date ? <p className="-mt-2 text-sm font-semibold text-heading">Chosen date: {formatDateLong(date)}</p> : null}
        <FormField id="timeSlot" label="Available time" error={fieldError(errors, "timeSlot")}>
          {() => (
            <Controller
              name="timeSlot"
              control={control}
              render={({ field }) => (
                <SlotPicker
                  {...availability}
                  value={field.value}
                  onChange={field.onChange}
                  hasDate={Boolean(date)}
                  onRetry={availability.refetch}
                />
              )}
            />
          )}
        </FormField>
        <FormField id="notes" label="Anything else we should know? (optional)" error={fieldError(errors, "notes")}>
          {(props) => <Textarea rows={4} {...props} {...register("notes")} />}
        </FormField>
      </div>
    </div>
  );
}
