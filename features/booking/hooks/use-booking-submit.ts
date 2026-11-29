"use client";

import type { UseFormReturn } from "react-hook-form";
import { bookingSchema } from "@/features/booking/schemas/booking-schema";
import type { BookingFormValues, BookingInput, BookingResult } from "@/features/booking/types";
import type { WizardAction } from "@/features/booking/hooks/use-booking-wizard";
import { fieldStep } from "@/features/booking/data/step-fields";

type SubmitMethods = UseFormReturn<BookingFormValues, unknown, BookingInput>;
type ApiBody = {
  ok?: boolean;
  referenceCode?: string;
  appointment?: BookingResult["appointment"];
  message?: string;
  code?: string;
  fieldErrors?: Record<string, string>;
};

export function useBookingSubmit(methods: SubmitMethods, dispatch: React.Dispatch<WizardAction>) {
  return methods.handleSubmit(async (values) => {
    dispatch({ type: "submit" });
    const parsed = bookingSchema.safeParse(values);
    if (!parsed.success) {
      dispatch({ type: "error", message: "Please check the highlighted fields.", errorKind: "validation" });
      return;
    }
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await response.json()) as ApiBody;
      if (response.status === 201 && body.ok && body.referenceCode && body.appointment) {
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
        dispatch({
          type: "error",
          message: body.message ?? "Please check the highlighted fields.",
          errorKind: "validation",
        });
        return;
      }
      if (response.status === 409 && body.code === "SLOT_TAKEN") {
        methods.setValue("timeSlot", "");
        dispatch({ type: "refreshAvailability" });
        dispatch({ type: "go", step: 5 });
        dispatch({ type: "error", message: "That time was just taken, please choose another.", errorKind: "server" });
        return;
      }
      dispatch({
        type: "error",
        errorKind: response.status === 429 ? "rate_limit" : "server",
        message:
          response.status === 429
            ? "Too many attempts, try again later."
            : (body.message ?? "We could not send your request. Please try again."),
      });
    } catch {
      dispatch({ type: "error", message: "We could not connect. Please try again.", errorKind: "network" });
    }
  });
}
