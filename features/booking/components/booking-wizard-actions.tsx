"use client";

import { Button } from "@/components/ui/button";
import type { BookingStep, SubmitStatus } from "@/features/booking/types";
import { bookingZonePadding } from "@/features/booking/lib/layout";

export function BookingWizardActions({
  currentStep,
  status,
  onBack,
}: {
  currentStep: BookingStep;
  status: SubmitStatus;
  onBack: () => void;
}) {
  return (
    <div
      className={`sticky bottom-0 z-10 flex items-center justify-between gap-3 border-t border-border bg-card py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:static sm:py-5 ${bookingZonePadding}`}
    >
      {currentStep === 1 ? (
        <span aria-hidden="true" />
      ) : (
        <Button type="button" variant="secondary" disabled={status === "submitting"} onClick={onBack}>
          Back
        </Button>
      )}
      <Button type="submit" size="lg" className="flex-1 sm:min-w-44 sm:flex-none" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : currentStep === 6 ? "Send request" : "Continue"}
      </Button>
    </div>
  );
}
