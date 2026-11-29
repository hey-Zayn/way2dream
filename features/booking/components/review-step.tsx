"use client";

import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Controller, useFormContext } from "react-hook-form";
import { StepHeading } from "@/features/booking/components/step-heading";
import { planNames } from "@/config/booking";
import type { BookingFormValues, BookingStep } from "@/features/booking/types";

function value(value: unknown) {
  return value === undefined || value === "" ? "Not provided" : String(value);
}
function mask(value?: string) {
  return value ? `••••${value.slice(-4)}` : "Not provided";
}

export function ReviewStep({ data, onEdit }: { data: BookingFormValues; onEdit: (step: BookingStep) => void }) {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <div className="grid gap-8">
      <StepHeading
        step={6}
        title="Review your request"
        description="Check your details, agree to the consent statement, and send your appointment request."
      />
      <div className="grid gap-3">
        <Summary
          title="Personal"
          onEdit={() => onEdit(1)}
          lines={[
            value(data.fullName),
            value(data.city),
            `CNIC: ${mask(data.cnic)}`,
            `Passport: ${mask(data.passportNumber)}`,
          ]}
        />
        <Summary
          title="Contact"
          onEdit={() => onEdit(2)}
          lines={[value(data.email), value(data.phone), `Preferred: ${value(data.preferredContact)}`]}
        />
        <Summary
          title="Visa and travel"
          onEdit={() => onEdit(3)}
          lines={[value(data.destinationCountry), value(data.visaType), `${value(data.travelers)} traveler(s)`]}
        />
        <Summary
          title="Profile"
          onEdit={() => onEdit(4)}
          lines={[
            value(data.occupation),
            `Income: ${value(data.incomeRange)}`,
            data.hasRefusal ? "Previous refusal shared" : "No previous refusal",
          ]}
        />
        <Summary
          title="Schedule"
          onEdit={() => onEdit(5)}
          lines={[
            value(data.appointmentDate),
            `${value(data.timeSlot)} PKT`,
            `${value(data.consultationType)} · ${planNames[data.planId as keyof typeof planNames] ?? value(data.planId)}`,
          ]}
        />
      </div>
      <Controller
        name="consent"
        control={control}
        render={({ field, fieldState }) => (
          <div>
            <label className="flex items-start gap-3 rounded-card border border-border bg-surface-soft p-4 text-sm leading-relaxed text-heading">
              <Checkbox checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} />{" "}
              <span>I agree that Way2Dream may use these details to arrange my appointment and contact me.</span>
            </label>
            {fieldState.error?.message ? (
              <p role="alert" className="mt-2 text-xs font-medium text-danger">
                {fieldState.error.message}
              </p>
            ) : null}
          </div>
        )}
      />
    </div>
  );
}

function Summary({ title, lines, onEdit }: { title: string; lines: string[]; onEdit: () => void }) {
  return (
    <div className="rounded-card border border-border bg-surface-soft p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-base font-semibold text-heading">{title}</h3>
        <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
          <Pencil aria-hidden="true" /> Edit
        </Button>
      </div>
      <div className="mt-2 grid gap-1 text-sm text-body">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
