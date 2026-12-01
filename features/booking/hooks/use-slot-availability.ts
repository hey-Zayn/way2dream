"use client";

import { startTransition, useEffect, useState } from "react";
import { fetchAvailability } from "@/features/booking/api/booking-api";
import type { SlotState } from "@/features/booking/types";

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
    fetchAvailability(date, controller.signal)
      .then((slots) => setState({ slots, loading: false, error: null }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState({ slots: [], loading: false, error: "We could not load times. Please try again." });
      });
    return () => controller.abort();
  }, [date, refreshToken, retry]);
  return { ...state, refetch: () => setRetry((value) => value + 1) };
}
