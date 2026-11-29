import type { BookingStep } from "@/features/booking/types";

export const bookingSteps: readonly { id: BookingStep; label: string; shortLabel: string }[] = [
  { id: 1, label: "Personal", shortLabel: "Personal" },
  { id: 2, label: "Contact", shortLabel: "Contact" },
  { id: 3, label: "Visa and travel", shortLabel: "Visa" },
  { id: 4, label: "Profile", shortLabel: "Profile" },
  { id: 5, label: "Schedule", shortLabel: "Schedule" },
  { id: 6, label: "Review and consent", shortLabel: "Review" },
];
