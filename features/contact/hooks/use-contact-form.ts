"use client";

import { useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useContactStore } from "@/features/contact";
import type { ContactField } from "@/features/contact/types/contact-types";

type FieldElement = HTMLInputElement | HTMLTextAreaElement;

export function useContactForm() {
  const fields = useContactStore((state) => state.fields);
  const status = useContactStore((state) => state.status);
  const message = useContactStore((state) => state.message);
  const fieldErrors = useContactStore((state) => state.fieldErrors);
  const setField = useContactStore((state) => state.setField);
  const submit = useContactStore((state) => state.submit);
  const reset = useContactStore((state) => state.reset);
  const pending = status === "submitting";

  useEffect(() => {
    if (status !== "error") return;
    const firstError = Object.keys(fieldErrors).find((field) => fieldErrors[field as keyof typeof fieldErrors]);
    if (firstError) document.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
  }, [fieldErrors, status]);

  function getFieldProps(field: ContactField) {
    return {
      name: field,
      value: fields[field] ?? "",
      onChange: (event: ChangeEvent<FieldElement>) => setField(field, event.target.value),
      "aria-invalid": Boolean(fieldErrors[field as keyof typeof fieldErrors]),
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit();
  }

  return { fields, status, message, fieldErrors, pending, getFieldProps, handleSubmit, reset, setField };
}
