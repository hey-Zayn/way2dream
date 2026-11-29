import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

describe("contactSchema", () => {
  it("accepts a complete contact message", () => {
    const result = contactSchema.safeParse({
      name: "Aisha Khan",
      email: "aisha@example.com",
      phone: "+923001234567",
      subject: "Student visa guidance",
      message: "I would like to understand the next steps for my application.",
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects unknown keys and short messages", () => {
    const result = contactSchema.safeParse({
      name: "Aisha Khan",
      email: "aisha@example.com",
      subject: "Help",
      message: "Too short",
      extra: "unexpected",
    });

    expect(result.success).toBe(false);
  });
});
