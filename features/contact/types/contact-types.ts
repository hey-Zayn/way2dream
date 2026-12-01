import type { ContactInput } from "@/features/contact/schemas/contact-schema";
import type { ChangeEvent, ComponentProps } from "react";

export type ContactField = keyof ContactInput;
export type ContactFieldErrors = Partial<Record<Exclude<ContactField, "website">, string>>;

export type ContactApiResponse = {
  ok: boolean;
  message: string;
  code?: string;
  fieldErrors?: ContactFieldErrors;
};

export type ContactSubmitStatus = "idle" | "submitting" | "success" | "error";
export type ContactFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  type?: ComponentProps<"input">["type"];
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  multiline?: boolean;
  rows?: number;
  className?: string;
};
