"use client";

import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormFieldset } from "@/features/booking/components/form-field";
import { FormGrid } from "@/features/booking/components/form-grid";
import { StepLayout } from "@/features/booking/components/step-layout";
import { ScheduleOptions } from "@/features/booking/components/schedule-options";
import { BookingCalendar } from "@/features/booking/components/booking-calendar";
import { SlotPicker, formatSlotLabel } from "@/features/booking/components/slot-picker";
import { fieldError } from "@/features/booking/components/field-error";
import { useSlotAvailability } from "@/features/booking/hooks/use-slot-availability";
import { useBookingWizard } from "@/features/booking/hooks/use-booking-wizard";
import { formatDateLong, getBookingDateBounds, toDateKey } from "@/features/booking/lib/dates";
import type { BookingFormValues } from "@/features/booking/types";

export function ScheduleStep() {
  const {
    control,
    watch,
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();
  const { state } = useBookingWizard();
  const date = watch("appointmentDate");
  const time = watch("timeSlot");
  const availability = useSlotAvailability(date, state.availabilityVersion);
  const bounds = useMemo(() => getBookingDateBounds(), []);
  const disabledDays = useMemo(
    () => [{ dayOfWeek: [0] }, { before: bounds.today }, { after: bounds.latest }],
    [bounds],
  );
  return (
    <StepLayout
      step={5}
      title="Choose a time that works"
      description="Select how you would like to meet, then choose an available Pakistan Standard Time slot."
    >
      <FormGrid>
        <ScheduleOptions errors={errors} />
        <FormGrid.Full>
          <FormFieldset id="appointmentDate" legend="Appointment date" error={fieldError(errors, "appointmentDate")}>
            <Controller
              name="appointmentDate"
              control={control}
              render={({ field }) => (
                <div className="rounded-media border border-border bg-surface-soft p-2 sm:p-3">
                  <BookingCalendar
                    mode="single"
                    selected={field.value ? new Date(`${field.value}T00:00:00`) : undefined}
                    onSelect={(day) => field.onChange(day ? toDateKey(day) : "")}
                    disabled={disabledDays}
                  />
                </div>
              )}
            />
          </FormFieldset>
        </FormGrid.Full>
        <FormGrid.Full>
          <FormFieldset
            id="timeSlot"
            legend="Available time"
            hint="Times shown in Pakistan Standard Time"
            error={fieldError(errors, "timeSlot")}
          >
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
          </FormFieldset>
        </FormGrid.Full>
        {date && time ? (
          <FormGrid.Full>
            <div className="rounded-media border border-primary/20 bg-primary/5 p-4 text-sm font-semibold text-heading">
              {formatDateLong(date)} · {formatSlotLabel(time)} (PKT)
            </div>
          </FormGrid.Full>
        ) : null}
        <FormGrid.Full>
          <FormField id="notes" label="Anything else we should know? (optional)" error={fieldError(errors, "notes")}>
            {(props) => <Textarea rows={4} {...props} {...register("notes")} />}
          </FormField>
        </FormGrid.Full>
      </FormGrid>
    </StepLayout>
  );
}
