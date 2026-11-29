"use client";

import { Check, Circle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AvailableSlot } from "@/features/booking/hooks/use-slot-availability";

export function formatSlotLabel(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${String(minutes).padStart(2, "0")} ${period}`;
}

export function SlotPicker({
  slots,
  loading,
  error,
  value,
  onChange,
  hasDate,
  onRetry,
}: {
  slots: AvailableSlot[];
  loading: boolean;
  error: string | null;
  value?: string;
  onChange: (value: string) => void;
  hasDate: boolean;
  onRetry?: () => void;
}) {
  if (!hasDate)
    return <p className="rounded-media bg-surface-soft p-4 text-sm text-body">Select a date to see available times.</p>;
  if (loading)
    return (
      <div
        className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4"
        aria-label="Loading appointment times"
      >
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="h-12 animate-pulse rounded-pill bg-surface-soft" />
        ))}
      </div>
    );
  if (error)
    return (
      <div
        className="flex flex-wrap items-center gap-3 rounded-media bg-danger/10 p-4 text-sm text-danger"
        role="alert"
      >
        <span>{error}</span>
        {onRetry ? (
          <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
            <RefreshCw aria-hidden="true" /> Retry
          </Button>
        ) : null}
      </div>
    );
  if (!slots.length)
    return (
      <p className="rounded-media bg-surface-soft p-4 text-sm text-body">
        No appointment times are available for this date.
      </p>
    );
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:grid-cols-4">
        {slots.map((slot) => (
          <Button
            key={slot.time}
            type="button"
            size="sm"
            variant={value === slot.time ? "primary" : "secondary"}
            disabled={!slot.available}
            onClick={() => onChange(slot.time)}
            aria-pressed={value === slot.time}
            className={!slot.available ? "line-through" : ""}
          >
            {value === slot.time ? <Check aria-hidden="true" /> : null}
            {formatSlotLabel(slot.time)}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-body" aria-label="Time slot legend">
        <span className="inline-flex items-center gap-1">
          <Circle className="size-2 fill-primary text-primary" /> Available
        </span>
        <span className="inline-flex items-center gap-1">
          <Check className="size-3 text-primary" /> Selected
        </span>
        <span className="line-through">Booked</span>
        <span>Times shown in Pakistan Standard Time</span>
      </div>
    </div>
  );
}
