import { describe, expect, it } from "vitest";
import { reducer } from "@/features/booking/hooks/use-booking-wizard";

describe("booking wizard errors", () => {
  it("keeps an explicit error kind in state", () => {
    const state = reducer(
      { currentStep: 1, completed: [], status: "idle", availabilityVersion: 0 },
      { type: "error", message: "Try again", errorKind: "network" },
    );
    expect(state.errorKind).toBe("network");
  });
});
