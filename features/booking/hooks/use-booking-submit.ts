"use client";
import type { BookingErrorKind, BookingFormValues, SubmitMethods, WizardAction } from "@/features/booking/types";
import { fieldStep } from "@/features/booking/data/step-fields";
import { createAppointment, getBookingApiError, getBookingApiStatus } from "@/features/booking/api/booking-api";
function showError(dispatch: React.Dispatch<WizardAction>, message: string, errorKind: BookingErrorKind) {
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
      try {
        const body = await createAppointment(values);
        if (body.ok && body.referenceCode && body.appointment) {
          onSuccess?.();
          dispatch({ type: "success", result: { referenceCode: body.referenceCode, appointment: body.appointment } });
          return;
        }
        showError(dispatch, body.message ?? "We could not send your request. Please try again.", "server");
      } catch (error: unknown) {
        const status = getBookingApiStatus(error);
        const body = getBookingApiError(error);
        console.error("[booking] submit failed", { status, body, error });
        if (status === 400 && body?.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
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
        if (status === 409 && body?.code === "SLOT_TAKEN") {
          methods.setValue("timeSlot", "");
          dispatch({ type: "refreshAvailability" });
          dispatch({ type: "go", step: 5 });
          showError(dispatch, "That time was just taken, please choose another.", "server");
          return;
        }
        const message =
          status === 429
            ? "Too many attempts, try again later."
            : (body?.message ?? "We could not send your request. Please try again.");
        showError(dispatch, message, status === 429 ? "rate_limit" : status ? "server" : "network");
      }
    },
    (errors) => {
      console.error("[booking] client validation failed", errors);
      showError(dispatch, "Please complete the required fields before sending your request.", "validation");
    },
  );
}
