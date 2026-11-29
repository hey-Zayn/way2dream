import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z.string().trim().max(30, "Phone number is too long.").optional(),
  subject: z.string().trim().min(3, "Please add a subject.").max(120, "Subject is too long."),
  message: z.string().trim().min(20, "Please share a little more detail.").max(2000, "Message is too long."),
  website: z.string().max(200).optional(),
}).strict();

export type ContactInput = z.infer<typeof contactSchema>;
