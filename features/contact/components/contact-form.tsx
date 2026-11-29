"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useContactStore } from "@/features/contact";
import type { ContactField } from "@/features/contact/types/contact-types";

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1.5 text-sm text-danger">{message}</p> : null;
}

export function ContactForm() {
  const fields = useContactStore((state) => state.fields);
  const status = useContactStore((state) => state.status);
  const message = useContactStore((state) => state.message);
  const fieldErrors = useContactStore((state) => state.fieldErrors);
  const setField = useContactStore((state) => state.setField);
  const submit = useContactStore((state) => state.submit);
  const pending = status === "submitting";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit();
  }

  function inputProps(field: ContactField) {
    return {
      name: field,
      value: fields[field] ?? "",
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setField(field, event.target.value),
      "aria-invalid": Boolean(fieldErrors[field as keyof typeof fieldErrors]),
    };
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-border pt-7" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-heading">
          Name <span className="text-primary">*</span>
          <input {...inputProps("name")} required autoComplete="name" maxLength={80} className="mt-2 h-12 w-full rounded-sm border border-border bg-background px-4 text-base text-heading outline-none transition-colors placeholder:text-body/50 focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Your full name" />
          <FieldError message={fieldErrors.name} />
        </label>
        <label className="text-sm font-medium text-heading">
          Email <span className="text-primary">*</span>
          <input {...inputProps("email")} type="email" required autoComplete="email" maxLength={254} className="mt-2 h-12 w-full rounded-sm border border-border bg-background px-4 text-base text-heading outline-none transition-colors placeholder:text-body/50 focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="you@example.com" />
          <FieldError message={fieldErrors.email} />
        </label>
        <label className="text-sm font-medium text-heading">
          Phone <span className="font-normal text-body/70">(optional)</span>
          <input {...inputProps("phone")} type="tel" autoComplete="tel" maxLength={30} className="mt-2 h-12 w-full rounded-sm border border-border bg-background px-4 text-base text-heading outline-none transition-colors placeholder:text-body/50 focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="+92 300 1234567" />
          <FieldError message={fieldErrors.phone} />
        </label>
        <label className="text-sm font-medium text-heading">
          Subject <span className="text-primary">*</span>
          <input {...inputProps("subject")} required maxLength={120} className="mt-2 h-12 w-full rounded-sm border border-border bg-background px-4 text-base text-heading outline-none transition-colors placeholder:text-body/50 focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="How can we help?" />
          <FieldError message={fieldErrors.subject} />
        </label>
        <label className="text-sm font-medium text-heading sm:col-span-2">
          Message <span className="text-primary">*</span>
          <textarea {...inputProps("message")} required minLength={20} maxLength={2000} rows={6} className="mt-2 w-full resize-y rounded-sm border border-border bg-background px-4 py-3 text-base leading-7 text-heading outline-none transition-colors placeholder:text-body/50 focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Tell us a little about your visa question or travel plans..." />
          <FieldError message={fieldErrors.message} />
        </label>
        <input {...inputProps("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      </div>
      <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60 sm:w-auto">
          {pending ? "Sending…" : "Send message"}
        </button>
        <p className="text-xs leading-5 text-body/70">We reply during business hours, Monday to Saturday.</p>
      </div>
      {message ? <p role="status" className={`mt-5 text-sm font-medium ${status === "success" ? "text-success" : "text-danger"}`}>{message}</p> : null}
    </form>
  );
}
