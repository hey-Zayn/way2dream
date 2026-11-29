import { describe, expect, it } from "vitest";
import { parseInitialValues } from "@/features/booking/lib/parse-initial-values";

describe("parseInitialValues", () => {
  it("accepts validated query values and plan slugs", () => {
    expect(parseInitialValues({ country: "Canada", visaType: "Student Visa", plan: "complete-file" })).toEqual({
      destinationCountry: "Canada",
      visaType: "Student Visa",
      planId: "COMPLETE_FILE",
    });
  });

  it("ignores invalid and repeated values", () => {
    expect(parseInitialValues({ country: ["Unknown", "Canada"], visaType: "bad", plan: "bad" })).toEqual({
      destinationCountry: undefined,
      visaType: undefined,
      planId: undefined,
    });
  });
});
