import { siteConfig } from "@/config/site";
import { env } from "@/lib/env";
import { transporter } from "./transporter";
import { appointmentAdminTemplate, maskCnic, maskPassport } from "./templates/appointment-admin";
import { appointmentApplicantTemplate } from "./templates/appointment-applicant";
import { cleanSubject } from "./templates/escape";

export type AppointmentEmailInput = {
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  preferredContact: string;
  date: string;
  timeSlot: string;
  consultationType: string;
  planId: string;
  office?: string | null;
  destinationCountry: string;
  visaType: string;
  travelPurpose?: string | null;
  plannedTravelDate?: string | null;
  travelers: number;
  occupation: string;
  employer?: string | null;
  incomeRange: string;
  previousTravel?: string | null;
  hasRefusal: boolean;
  refusalDetails?: string | null;
  notes?: string | null;
  cnicLast4?: string | null;
  passportLast4?: string | null;
};

export async function sendAppointmentEmails(input: AppointmentEmailInput) {
  const admin = appointmentAdminTemplate({
    Reference: input.referenceCode,
    Status: "PENDING",
    Date: input.date,
    Time: `${input.timeSlot} PKT`,
    Type: input.consultationType,
    Plan: input.planId,
    Office: input.office,
    Applicant: input.fullName,
    Contact: input.email,
    Phone: input.phone,
    PreferredContact: input.preferredContact,
    Country: input.destinationCountry,
    Visa: input.visaType,
    Purpose: input.travelPurpose,
    PlannedTravel: input.plannedTravelDate,
    Travelers: input.travelers,
    Occupation: input.occupation,
    Employer: input.employer,
    Income: input.incomeRange,
    PreviousTravel: input.previousTravel,
    Refusal: input.hasRefusal,
    RefusalDetails: input.refusalDetails,
    Notes: input.notes,
    CNIC: maskCnic(input.cnicLast4),
    Passport: maskPassport(input.passportLast4),
  });
  const applicant = appointmentApplicantTemplate({
    reference: input.referenceCode,
    fullName: input.fullName,
    date: input.date,
    time: input.timeSlot,
    type: input.consultationType,
    contact: input.email,
    phone: input.phone,
    email: siteConfig.email,
  });
  const results = await Promise.allSettled([
    transporter.sendMail({
      from: env.EMAIL_USER,
      to: env.ADMIN_EMAIL,
      replyTo: input.email,
      subject: cleanSubject(
        `New appointment request: ${input.fullName} · ${input.destinationCountry} · ${input.date} ${input.timeSlot} (${input.referenceCode})`,
      ),
      text: admin.text,
      html: admin.html,
    }),
    transporter.sendMail({
      from: env.EMAIL_USER,
      to: input.email,
      replyTo: siteConfig.email,
      subject: cleanSubject(`Your Way2Dream appointment request (${input.referenceCode})`),
      text: applicant.text,
      html: applicant.html,
    }),
  ]);
  return { admin: results[0].status === "fulfilled", applicant: results[1].status === "fulfilled" };
}
