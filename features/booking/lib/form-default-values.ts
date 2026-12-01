import type { BookingFormValues, BookingInitialValues } from "@/features/booking/types";

export function bookingDefaultValues(initialValues?: BookingInitialValues): Partial<BookingFormValues> {
  return {
    ...initialValues,
    travelers: initialValues?.travelers ?? 1,
    hasRefusal: initialValues?.hasRefusal ?? false,
    consent: false as true,
    hpToken: "",
  };
}
