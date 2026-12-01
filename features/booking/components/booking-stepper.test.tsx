// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BookingStepper } from "@/features/booking/components/booking-stepper";

describe("BookingStepper", () => {
  it("lets completed steps jump back", () => {
    const onStepClick = vi.fn();
    render(<BookingStepper current={3} completed={[1, 2]} onStepClick={onStepClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to step 1: Personal" }));
    expect(onStepClick).toHaveBeenCalledWith(1);
    expect(screen.queryByRole("button", { name: "Go to step 4: Profile" })).not.toBeInTheDocument();
  });
});
