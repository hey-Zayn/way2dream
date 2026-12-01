import type { BookingInput } from "@/features/booking/types";
import { env } from "@/lib/env";
import { transporter } from "@/lib/email/transporter";
import { appointmentAdminTemplate, maskCnic, maskPassport } from "@/lib/email/templates/appointment-admin";
import { cleanSubject } from "@/lib/email/templates/escape";
import { db } from "@/lib/db";

type AdminNotificationInput = Omit<BookingInput, "hpToken"> & {
  referenceCode: string;
  cnicLast4: string | null;
  passportLast4: string | null;
};

export async function notifyAdmin(input: AdminNotificationInput) {
  const email = appointmentAdminTemplate({
    Request: { Reference: input.referenceCode, Status: "PENDING" },
    Applicant: {
      Name: input.fullName,
      "Father name": input.fatherName,
      "Date of birth": input.dateOfBirth,
      Gender: input.gender,
      "Marital status": input.maritalStatus,
      City: input.city,
      CNIC: maskCnic(input.cnicLast4),
      Passport: maskPassport(input.passportLast4),
      "Passport expiry": input.passportExpiry,
    },
    Contact: {
      Email: input.email,
      Phone: input.phone,
      WhatsApp: input.whatsapp,
      "Preferred contact": input.preferredContact,
    },
    Travel: {
      Country: input.destinationCountry,
      "Visa type": input.visaType,
      Purpose: input.travelPurpose,
      "Planned travel date": input.plannedTravelDate,
      Travelers: input.travelers,
      "Previous travel": input.previousTravel,
      "Has refusal": input.hasRefusal,
      "Refusal details": input.refusalDetails,
    },
    Consultation: {
      Type: input.consultationType,
      Office: input.office,
      Plan: input.planId,
      Occupation: input.occupation,
      Employer: input.employer,
      Income: input.incomeRange,
      Date: input.appointmentDate,
      Time: `${input.timeSlot} PKT`,
      Notes: input.notes,
      Consent: input.consent ? "Yes" : "No",
    },
  });
  await transporter.sendMail({
    from: `"Way2Dream" <${env.EMAIL_USER}>`,
    to: env.ADMIN_EMAIL,
    replyTo: input.email,
    subject: cleanSubject(
      `New appointment request: ${input.fullName} · ${input.destinationCountry} · ${input.appointmentDate} ${input.timeSlot} (${input.referenceCode})`,
    ),
    text: email.text,
    html: email.html,
  });
}

export async function notifyAdminAfterAppointment(input: AdminNotificationInput, appointmentId: string) {
  try {
    await notifyAdmin(input);
    await db.appointment.update({ where: { id: appointmentId }, data: { adminNotifiedAt: new Date() } });
  } catch {
    console.error("[email] admin notification failed", { referenceCode: input.referenceCode });
  }
}
