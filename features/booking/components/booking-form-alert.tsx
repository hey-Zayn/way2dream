"use client";

import { Button } from "@/components/ui/button";
import type { BookingErrorKind } from "@/features/booking/types";

export function BookingFormAlert({
  message,
  errorKind,
  onRetry,
}: {
  message?: string;
  errorKind?: BookingErrorKind;
  onRetry: () => void;
}) {
  if (!message) return null;
  return (
    <div role="alert" className="mx-5 mt-5 rounded-media bg-danger/10 p-4 text-sm font-medium text-danger sm:mx-8">
      {message}
      {errorKind === "network" ? (
        <Button type="button" variant="link" className="ms-2 min-h-11 p-0" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
