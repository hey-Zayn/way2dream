// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BookingWizard } from "./booking-wizard";

const notifyToast = vi.hoisted(() => vi.fn());
vi.mock("@/components/ui/sonner-notify", () => ({ notifyToast }));

describe("BookingWizard", () => {
  it("does not advance when the current step is invalid", async () => {
    render(<BookingWizard />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByRole("heading", { name: "Tell us about yourself" })).toBeVisible();
    expect(screen.getAllByText("Step 1 of 6").length).toBeGreaterThan(0);
    expect(notifyToast).toHaveBeenCalledWith("error", "Please fix 6 fields to continue.");
  });
});
