import type { FieldErrors } from "react-hook-form";
import type { BookingFormValues } from "@/features/booking/types";

export function fieldError(errors: FieldErrors<BookingFormValues>, name: keyof BookingFormValues) {
  const message = errors[name]?.message;
  return typeof message === "string" ? message : undefined;
}
