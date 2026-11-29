"use client";

import { ContactStep } from "@/features/booking/components/steps/contact-step";
import { PersonalStep } from "@/features/booking/components/steps/personal-step";
import { ProfileStep } from "@/features/booking/components/steps/profile-step";
import { ScheduleStep } from "@/features/booking/components/steps/schedule-step";
import { VisaStep } from "@/features/booking/components/steps/visa-step";
import { ReviewStep } from "@/features/booking/components/review-step";
import type { BookingFormValues, BookingStep } from "@/features/booking/types";

export function BookingStepContent({
  step,
  values,
  onEdit,
}: {
  step: BookingStep;
  values: BookingFormValues;
  onEdit: (step: BookingStep) => void;
}) {
  if (step === 1) return <PersonalStep />;
  if (step === 2) return <ContactStep />;
  if (step === 3) return <VisaStep />;
  if (step === 4) return <ProfileStep />;
  if (step === 5) return <ScheduleStep />;
  return <ReviewStep data={values} onEdit={onEdit} />;
}
