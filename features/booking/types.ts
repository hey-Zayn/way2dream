import { z } from "zod";
import { bookingSchema } from "@/features/booking/schemas/booking-schema";

export type BookingFormValues = z.input<typeof bookingSchema>;
export type BookingInput = z.output<typeof bookingSchema>;
export type BookingInitialValues = Partial<BookingFormValues>;
export type SubmitStatus = "idle" | "submitting" | "success" | "error";
export type BookingErrorKind = "network" | "rate_limit" | "server" | "validation";

export type BookingResult = {
  referenceCode: string;
  appointment: {
    date: string;
    timeSlot: string;
    consultationType: BookingInput["consultationType"];
    planId: BookingInput["planId"];
  };
};

export type BookingApiBody = {
  ok?: boolean;
  referenceCode?: string;
  appointment?: BookingResult["appointment"];
  message?: string;
  code?: string;
  fieldErrors?: Record<string, string>;
};

export type BookingStep = 1 | 2 | 3 | 4 | 5 | 6;
