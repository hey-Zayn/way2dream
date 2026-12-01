import type { ReactNode } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { LucideIcon } from "lucide-react";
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
export type SubmitMethods = UseFormReturn<BookingFormValues, unknown, BookingInput>;
export type AvailableSlot = { time: string; available: boolean };
export type SlotState = { slots: AvailableSlot[]; loading: boolean; error: string | null; refetch: () => void };
export type WizardState = {
  currentStep: BookingStep;
  completed: BookingStep[];
  status: SubmitStatus;
  result?: BookingResult;
  message?: string;
  errorKind?: BookingErrorKind;
  availabilityVersion: number;
};
export type WizardAction =
  | { type: "next" }
  | { type: "back" }
  | { type: "go"; step: BookingStep }
  | { type: "submit" }
  | { type: "success"; result: BookingResult }
  | { type: "error"; message: string; errorKind: BookingErrorKind }
  | { type: "refreshAvailability" }
  | { type: "reset" };
export type FormControlProps = { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean };
export type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: FormControlProps) => ReactNode;
};
export type FormFieldsetProps = { id?: string; legend: string; hint?: string; error?: string; children: ReactNode };
export type SelectFieldProps = {
  name: keyof BookingFormValues;
  placeholder: string;
  options: readonly string[];
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};
export type ChoiceCardsProps = {
  name: keyof BookingFormValues;
  options: readonly { value: string; label: string; description?: string; icon?: LucideIcon }[];
  booleanValues?: boolean;
  columns?: 2 | 3;
  id?: string;
} & Partial<FormControlProps>;
export type AvailabilityApiResponse = { ok?: boolean; slots?: AvailableSlot[] };
