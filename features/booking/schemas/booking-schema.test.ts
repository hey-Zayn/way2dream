import { describe, expect, it } from "vitest";
import { bookingSchema } from "./booking-schema";

const valid = {
  fullName: "Test Applicant",
  fatherName: "Test Father",
  dateOfBirth: "2000-01-01",
  gender: "PREFER_NOT_TO_SAY",
  maritalStatus: "SINGLE",
  city: "Lahore",
  cnic: "42101-1234567-1",
  passportNumber: "AB123456",
  passportExpiry: "2030-01-01",
  email: "test@example.com",
  phone: "+923001234567",
  preferredContact: "EMAIL",
  destinationCountry: "Canada",
  visaType: "Tourist / Visit Visa",
  travelers: 1,
  occupation: "Consultant",
  incomeRange: "50K_100K",
  hasRefusal: false,
  consultationType: "VIDEO",
  planId: "CONSULTATION",
  appointmentDate: "2026-12-14",
  timeSlot: "10:00",
  consent: true,
};

describe("booking schema", () => {
  it("accepts valid data and normalizes identity fields", () => {
    const result = bookingSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.cnic).toBe("4210112345671");
  });

  it("enforces passport and conditional refusal details", () => {
    expect(bookingSchema.safeParse({ ...valid, passportNumber: "bad!" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, hasRefusal: true }).success).toBe(false);
    expect(
      bookingSchema.safeParse({ ...valid, hasRefusal: true, refusalDetails: "Previous refusal details" }).success,
    ).toBe(true);
    expect(bookingSchema.safeParse({ ...valid, unknown: true }).success).toBe(false);
  });

  it("accepts browser-empty optional fields", () => {
    const result = bookingSchema.safeParse({
      ...valid,
      cnic: "",
      passportNumber: "",
      passportExpiry: "",
      whatsapp: "",
    });

    expect(result.success).toBe(true);
  });
});
