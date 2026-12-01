"use client";

import type { UseFormReturn } from "react-hook-form";
import { bookingSchema } from "@/features/booking/schemas/booking-schema";
import type { BookingApiBody, BookingErrorKind, BookingFormValues, BookingInput } from "@/features/booking/types";
import type { WizardAction } from "@/features/booking/hooks/use-booking-wizard";
import { fieldStep } from "@/features/booking/data/step-fields";
import { notifyToast } from "@/components/ui/sonner-notify";

type SubmitMethods = UseFormReturn<BookingFormValues, unknown, BookingInput>;
function showError(dispatch: React.Dispatch<WizardAction>, message: string, errorKind: BookingErrorKind) {
  notifyToast("error", message);
  dispatch({ type: "error", message, errorKind });
}

export function useBookingSubmit(
  methods: SubmitMethods,
  dispatch: React.Dispatch<WizardAction>,
  onSuccess?: () => void,
) {
  return methods.handleSubmit(
    async (values) => {
      dispatch({ type: "submit" });
      const parsed = bookingSchema.safeParse(values);
      if (!parsed.success) {
        showError(dispatch, "Please check the highlighted fields.", "validation");
        return;
      }
      try {
        const response = await fetch("/api/appointments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        const body = (await response.json()) as BookingApiBody;
        if (response.status === 201 && body.ok && body.referenceCode && body.appointment) {
          notifyToast("success", "Your appointment request was saved.");
          onSuccess?.();
          dispatch({ type: "success", result: { referenceCode: body.referenceCode, appointment: body.appointment } });
          return;
        }
        if (response.status === 400 && body.fieldErrors) {
          Object.entries(body.fieldErrors).forEach(([field, message]) =>
            methods.setError(field as keyof BookingFormValues, { message }),
          );
          const first = Object.keys(body.fieldErrors)
            .map((field) => fieldStep[field])
            .find(Boolean);
          dispatch({ type: "go", step: first ?? 1 });
          showError(dispatch, body.message ?? "Please check the highlighted fields.", "validation");
          return;
        }
        if (response.status === 409 && body.code === "SLOT_TAKEN") {
          methods.setValue("timeSlot", "");
          dispatch({ type: "refreshAvailability" });
          dispatch({ type: "go", step: 5 });
          showError(dispatch, "That time was just taken, please choose another.", "server");
          return;
        }
        const message =
          response.status === 429
            ? "Too many attempts, try again later."
            : (body.message ?? "We could not send your request. Please try again.");
        showError(dispatch, message, response.status === 429 ? "rate_limit" : "server");
      } catch {
        showError(dispatch, "We could not connect. Please try again.", "network");
      }
    },
    () => {
      showError(dispatch, "Please complete the required fields before sending your request.", "validation");
    },
  );
}
