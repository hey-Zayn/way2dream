"use client";

import { startTransition, useEffect, useState } from "react";

export type AvailableSlot = { time: string; available: boolean };
type SlotState = { slots: AvailableSlot[]; loading: boolean; error: string | null; refetch: () => void };

export function useSlotAvailability(date?: string, refreshToken = 0): SlotState {
  const [retry, setRetry] = useState(0);
  const [state, setState] = useState<Omit<SlotState, "refetch"> & { refetch?: () => void }>({
    slots: [],
    loading: false,
    error: null,
  });
  useEffect(() => {
    if (!date) {
      startTransition(() => setState({ slots: [], loading: false, error: null }));
      return;
    }
    const controller = new AbortController();
    startTransition(() => setState({ slots: [], loading: true, error: null }));
    fetch(`/api/appointments/availability?date=${encodeURIComponent(date)}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then(async (response) => {
        const body = (await response.json()) as { ok?: boolean; slots?: AvailableSlot[] };
        if (!response.ok || !body.ok) throw new Error("Availability unavailable.");
        return body.slots ?? [];
      })
      .then((slots) => setState({ slots, loading: false, error: null }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState({ slots: [], loading: false, error: "We could not load times. Please try again." });
      });
    return () => controller.abort();
  }, [date, refreshToken, retry]);
  return { ...state, refetch: () => setRetry((value) => value + 1) };
}
