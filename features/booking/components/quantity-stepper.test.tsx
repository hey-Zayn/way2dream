// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QuantityStepper } from "@/features/booking/components/quantity-stepper";

describe("QuantityStepper", () => {
  it("stops at both bounds", () => {
    let value = 1;
    const { rerender } = render(
      <QuantityStepper
        value={value}
        onChange={(next) => {
          value = next;
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Decrease travelers" }));
    expect(value).toBe(1);
    value = 10;
    rerender(
      <QuantityStepper
        value={value}
        onChange={(next) => {
          value = next;
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Increase travelers" }));
    expect(value).toBe(10);
  });
});
