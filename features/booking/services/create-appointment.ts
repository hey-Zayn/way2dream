import { randomInt } from "node:crypto";
import { AppointmentPlan, ConsultationType, Gender, MaritalStatus, PreferredContact } from "@prisma/client";
import { db } from "@/lib/db";
import { encryptField } from "@/lib/crypto";
import type { BookingInput } from "@/features/booking/schemas/booking-schema";
import { toStartsAt } from "@/features/booking/lib/slots";

const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const referenceCode = () => `W2D-${Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join("")}`;

export class SlotTakenError extends Error {
  name = "SlotTakenError";
}

function isUniqueError(error: unknown) {
  return (
    typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "P2002"
  );
}

export async function createAppointment(input: BookingInput) {
  const data = {
    referenceCode: referenceCode(),
    fullName: input.fullName,
    fatherName: input.fatherName,
    dateOfBirth: new Date(`${input.dateOfBirth}T00:00:00Z`),
    gender: input.gender as Gender,
    maritalStatus: input.maritalStatus as MaritalStatus,
    city: input.city,
    cnicEnc: input.cnic ? encryptField(input.cnic) : null,
    cnicLast4: input.cnic?.slice(-4) ?? null,
    passportNumberEnc: input.passportNumber ? encryptField(input.passportNumber) : null,
    passportLast4: input.passportNumber?.slice(-4) ?? null,
    passportExpiry: input.passportExpiry ? new Date(`${input.passportExpiry}T00:00:00Z`) : null,
    email: input.email,
    phone: input.phone,
    whatsapp: input.whatsapp ?? null,
    preferredContact: input.preferredContact as PreferredContact,
    destinationCountry: input.destinationCountry,
    visaType: input.visaType,
    travelPurpose: input.travelPurpose ?? null,
    plannedTravelDate: input.plannedTravelDate ? new Date(`${input.plannedTravelDate}T00:00:00Z`) : null,
    travelers: input.travelers,
    occupation: input.occupation,
    employer: input.employer ?? null,
    incomeRange: input.incomeRange,
    previousTravel: input.previousTravel ?? null,
    hasRefusal: input.hasRefusal,
    refusalDetails: input.refusalDetails ?? null,
    consultationType: input.consultationType as ConsultationType,
    office: input.office ?? null,
    planId: input.planId as AppointmentPlan,
    appointmentDate: new Date(`${input.appointmentDate}T00:00:00Z`),
    timeSlot: input.timeSlot,
    startsAt: toStartsAt(input.appointmentDate, input.timeSlot),
    notes: input.notes ?? null,
    consentAt: new Date(),
  };

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await db.appointment.create({ data });
    } catch (error) {
      if (!isUniqueError(error)) throw error;
      if (attempt === 2) throw new SlotTakenError();
      data.referenceCode = referenceCode();
    }
  }
  throw new Error("Unable to create appointment.");
}
