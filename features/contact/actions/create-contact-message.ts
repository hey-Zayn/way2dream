import { db } from "@/lib/db";
import { sendContactNotification } from "@/lib/email";
import type { ContactInput } from "@/features/contact/schemas/contact-schema";

export async function createContactMessage(input: ContactInput) {
  const { name, email, phone, subject, message } = input;

  await db.contactMessage.create({
    data: { name, email, phone: phone || null, subject, message },
  });

  await sendContactNotification({ name, email, phone, subject, message });
}
