// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactField } from "./contact-field";

describe("ContactField", () => {
  afterEach(cleanup);

  it("wires its label, invalid state, and error description", () => {
    render(<ContactField label="Email" name="email" value="bad" onChange={vi.fn()} required error="Please enter a valid email address." />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby");
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter a valid email address.");
    fireEvent.change(input, { target: { value: "good@example.com" } });
  });
});
