// @vitest-environment jsdom

import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useSlotAvailability } from "./use-slot-availability";

afterEach(() => vi.unstubAllGlobals());

describe("useSlotAvailability", () => {
  it("loads available slots", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(JSON.stringify({ ok: true, slots: [{ time: "10:00", available: true }] }), { status: 200 }),
        ),
    );
    const { result } = renderHook(() => useSlotAvailability("2030-01-07"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.slots).toEqual([{ time: "10:00", available: true }]);
  });

  it("exposes a safe error state", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));
    const { result } = renderHook(() => useSlotAvailability("2030-01-07"));
    await waitFor(() => expect(result.current.error).toBeTruthy());
    expect(result.current.slots).toEqual([]);
  });
});
