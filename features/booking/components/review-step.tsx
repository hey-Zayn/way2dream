"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Controller, useFormContext } from "react-hook-form";
import { StepHeading } from "@/features/booking/components/step-heading";
import { formatDateLong } from "@/features/booking/lib/dates";
import { planNames } from "@/config/booking";
import type { BookingFormValues, BookingStep } from "@/features/booking/types";
import { ReviewSummary } from "@/features/booking/components/review-summary";

function value(input: unknown) {
  return input === undefined || input === "" ? "Not provided" : String(input);
}
function mask(input?: string) {
  return input ? `••••${input.slice(-4)}` : "Not provided";
}
const consultationLabels = { IN_PERSON: "In person", PHONE: "Phone call", VIDEO: "Video call" };

export function ReviewStep({ data, onEdit }: { data: BookingFormValues; onEdit: (step: BookingStep) => void }) {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <div className="grid gap-y-6">
      <StepHeading
        step={6}
        title="Review your request"
        description="Check your details, agree to the consent statement, and send your appointment request."
      />
      <div className="grid gap-3">
        <ReviewSummary
          title="Personal"
          editLabel="Edit personal details"
          onEdit={() => onEdit(1)}
          items={[
            ["Name", value(data.fullName)],
            ["City", value(data.city)],
            ["CNIC", mask(data.cnic)],
            ["Passport", mask(data.passportNumber)],
          ]}
        />
        <ReviewSummary
          title="Contact"
          editLabel="Edit contact details"
          onEdit={() => onEdit(2)}
          items={[
            ["Email", value(data.email)],
            ["Phone", value(data.phone)],
            ["Preferred", value(data.preferredContact)],
          ]}
        />
        <ReviewSummary
          title="Visa and travel"
          editLabel="Edit visa and travel details"
          onEdit={() => onEdit(3)}
          items={[
            ["Destination", value(data.destinationCountry)],
            ["Visa type", value(data.visaType)],
            ["Travelers", `${value(data.travelers)} traveler(s)`],
          ]}
        />
        <ReviewSummary
          title="Profile"
          editLabel="Edit profile details"
          onEdit={() => onEdit(4)}
          items={[
            ["Occupation", value(data.occupation)],
            ["Income", value(data.incomeRange)],
            ["Refusal", data.hasRefusal ? "Previous refusal shared" : "No previous refusal"],
          ]}
        />
        <ReviewSummary
          title="Schedule"
          editLabel="Edit schedule details"
          onEdit={() => onEdit(5)}
          items={[
            ["Date", data.appointmentDate ? formatDateLong(data.appointmentDate) : "Not provided"],
            ["Time", `${value(data.timeSlot)} PKT`],
            [
              "Meeting",
              `${consultationLabels[data.consultationType as keyof typeof consultationLabels] ?? value(data.consultationType)} · ${planNames[data.planId as keyof typeof planNames] ?? value(data.planId)}`,
            ],
          ]}
        />
      </div>
      <Controller
        name="consent"
        control={control}
        render={({ field, fieldState }) => (
          <div>
            <label className="flex min-h-14 cursor-pointer items-start gap-3 rounded-media border border-border bg-surface-soft p-4 text-sm leading-relaxed text-heading">
              <Checkbox
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                aria-invalid={fieldState.error ? true : undefined}
              />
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
