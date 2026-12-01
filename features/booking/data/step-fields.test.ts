import { describe, expect, it } from "vitest";
import { stepFields } from "./step-fields";

describe("booking step fields", () => {
  it("validates the identity fields on the step where they are rendered", () => {
    expect(stepFields[1]).toContain("cnic");
    expect(stepFields[1]).toContain("passportNumber");
    expect(stepFields[1]).toContain("passportExpiry");
    expect(stepFields[2]).not.toContain("cnic");
    expect(stepFields[2]).not.toContain("passportNumber");
    expect(stepFields[2]).not.toContain("passportExpiry");
  });
});
