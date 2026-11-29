import { describe, expect, it } from "vitest";
import { formatDateLong, toDateKey } from "@/features/booking/lib/dates";

describe("booking dates", () => {
  it("formats a local date without UTC day drift", () => {
    const date = new Date(2026, 11, 5);
    expect(toDateKey(date)).toBe("2026-12-05");
    expect(formatDateLong(date)).toBe("Saturday, 5 December 2026");
  });
});
