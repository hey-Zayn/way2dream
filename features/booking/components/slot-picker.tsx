"use client";

import { Button } from "@/components/ui/button";
import type { AvailableSlot } from "@/features/booking/hooks/use-slot-availability";

export function SlotPicker({
  slots,
  loading,
  error,
  value,
  onChange,
}: {
  slots: AvailableSlot[];
  loading: boolean;
  error: string | null;
  value?: string;
  onChange: (value: string) => void;
}) {
  if (loading)
    return (
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-label="Loading appointment times">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="h-11 animate-pulse rounded-pill bg-surface-soft" />
        ))}
      </div>
    );
  if (error)
    return (
      <p role="alert" className="rounded-card bg-danger/10 p-4 text-sm text-danger">
        {error}
      </p>
    );
  if (!slots.length)
    return (
      <p className="rounded-card bg-surface-soft p-4 text-sm text-body">
        No appointment times are available for this date.
      </p>
    );
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {slots.map((slot) => (
        <Button
          key={slot.time}
          type="button"
          size="sm"
          variant={value === slot.time ? "primary" : "secondary"}
          disabled={!slot.available}
          onClick={() => onChange(slot.time)}
          aria-pressed={value === slot.time}
        >
          {slot.time}
        </Button>
      ))}
    </div>
  );
}
