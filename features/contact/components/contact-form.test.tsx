// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useContactStore } from "@/features/contact";
import { ContactForm } from "./contact-form";

vi.mock("@/features/contact/api/contact-api", () => ({ submitContact: vi.fn(), getContactApiError: vi.fn() }));

describe("ContactForm", () => {
  beforeEach(() => useContactStore.getState().reset());
  afterEach(cleanup);

  it("renders store field errors", () => {
    useContactStore.setState({ status: "error", fieldErrors: { name: "Please enter your name." }, message: "Fix the highlighted fields." });
    render(<ContactForm />);
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter your name.");
    expect(screen.getByRole("status")).toHaveTextContent("Fix the highlighted fields.");
  });

  it("shows the success panel and resets from its action", () => {
    useContactStore.setState({ status: "success", message: "Thanks, we will reply soon." });
    render(<ContactForm />);
    expect(screen.getByText("Thanks, we will reply soon.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Send another message" }));
    expect(useContactStore.getState().status).toBe("idle");
  });

  it("disables submit while pending", () => {
    useContactStore.setState({ status: "submitting" });
    render(<ContactForm />);
    expect(screen.getAllByRole("button", { name: /Sending/ })[0]).toBeDisabled();
  });
});
