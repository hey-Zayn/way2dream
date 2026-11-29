import nodemailer from "nodemailer";
import { env } from "@/lib/env";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.EMAIL_USER,
    pass: env.EMAIL_PASS,
  },
});

export async function sendContactNotification(input: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  await transporter.sendMail({
    from: env.EMAIL_USER,
    to: env.ADMIN_EMAIL,
    replyTo: input.email,
    subject: `New contact enquiry: ${input.subject}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      input.phone ? `Phone: ${input.phone}` : null,
      `Subject: ${input.subject}`,
      "",
      input.message,
    ].filter(Boolean).join("\n"),
  });
}
