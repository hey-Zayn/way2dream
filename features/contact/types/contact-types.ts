import type { ContactInput } from "@/features/contact/schemas/contact-schema";

export type ContactField = keyof ContactInput;
export type ContactFieldErrors = Partial<Record<Exclude<ContactField, "website">, string>>;

export type ContactApiResponse = {
  ok: boolean;
  message: string;
  code?: string;
  fieldErrors?: ContactFieldErrors;
};

export type ContactSubmitStatus = "idle" | "submitting" | "success" | "error";
