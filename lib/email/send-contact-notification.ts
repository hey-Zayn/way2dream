import { env } from "@/lib/env";
import { transporter } from "./transporter";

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
    ]
      .filter(Boolean)
      .join("\n"),
  });
}
