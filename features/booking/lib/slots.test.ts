import { describe, expect, it } from "vitest";
import { generateDaySlots, isSlotBookable, toStartsAt } from "./slots";

const now = new Date("2026-01-02T00:00:00Z");

describe("appointment slots", () => {
  it("rejects Sundays and generates working-hour boundaries", () => {
    expect(generateDaySlots("2026-01-04")).toEqual([]);
    expect(generateDaySlots("2026-01-05")).toEqual([
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
    ]);
    expect(toStartsAt("2026-01-05", "10:00").toISOString()).toBe("2026-01-05T05:00:00.000Z");
  });

  it("rejects past, too-soon, out-of-hours and over-advance slots", () => {
    expect(isSlotBookable("2026-01-01", "10:00", now)).toBe(false);
    expect(isSlotBookable("2026-01-02", "10:00", new Date("2026-01-01T23:00:00Z"))).toBe(false);
    expect(isSlotBookable("2026-01-05", "09:00", now)).toBe(false);
    expect(isSlotBookable("2026-03-10", "10:00", now)).toBe(false);
    expect(isSlotBookable("2026-01-05", "10:00", now)).toBe(true);
  });
});
