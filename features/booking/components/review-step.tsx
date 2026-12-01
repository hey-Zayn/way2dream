"use client";

import { CircleAlert } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Controller, useFormContext } from "react-hook-form";
import { formatDateLong } from "@/features/booking/lib/dates";
import { formatSlotLabel } from "@/features/booking/components/slot-picker";
import { FormGrid } from "@/features/booking/components/form-grid";
import { StepLayout } from "@/features/booking/components/step-layout";
import { planNames } from "@/config/booking";
import type { BookingFormValues, BookingStep } from "@/features/booking/types";
import { ReviewSummary } from "@/features/booking/components/review-summary";

const contactLabels = { PHONE: "Phone call", WHATSAPP: "WhatsApp", EMAIL: "Email" };
const consultationLabels = { IN_PERSON: "In person", PHONE: "Phone call", VIDEO: "Video call" };
const value = (input: unknown) => (input === undefined || input === "" ? "Not provided" : String(input));
const mask = (input?: string) => (input ? `••••${input.slice(-4)}` : "Not provided");

export function ReviewStep({ data, onEdit }: { data: BookingFormValues; onEdit: (step: BookingStep) => void }) {
  const { control } = useFormContext<BookingFormValues>();
  return (
    <StepLayout
      step={6}
      title="Review your request"
      description="Check your details, agree to the consent statement, and send your appointment request."
    >
      <FormGrid>
        <FormGrid.Full>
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
                ["WhatsApp", value(data.whatsapp)],
                [
                  "Preferred",
                  contactLabels[data.preferredContact as keyof typeof contactLabels] ?? value(data.preferredContact),
                ],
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
                ["Planned travel", data.plannedTravelDate ? formatDateLong(data.plannedTravelDate) : "Not provided"],
                ["Purpose", value(data.travelPurpose)],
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
                ["Time", data.timeSlot ? `${formatSlotLabel(data.timeSlot)} PKT` : "Not provided"],
                [
                  "Meeting",
                  `${consultationLabels[data.consultationType as keyof typeof consultationLabels] ?? value(data.consultationType)} · ${planNames[data.planId as keyof typeof planNames] ?? value(data.planId)}`,
                ],
                ["Notes", value(data.notes)],
              ]}
            />
          </div>
        </FormGrid.Full>
        <FormGrid.Full>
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
                  <p role="alert" className="mt-2 flex items-center gap-1 text-sm font-medium text-danger">
                    <CircleAlert className="size-4" aria-hidden="true" />
                    {fieldState.error.message}
                  </p>
                ) : null}
              </div>
            )}
          />
        </FormGrid.Full>
      </FormGrid>
    </StepLayout>
  );
}
