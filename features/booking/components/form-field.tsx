import { CircleAlert } from "lucide-react";
import type { FormFieldProps, FormFieldsetProps } from "@/features/booking/types";

export function FormField({ id, label, hint, error, children }: FormFieldProps) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-heading">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-sm leading-relaxed text-body">
          {hint}
        </p>
      ) : null}
      {children({ id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1 text-sm font-medium text-danger">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function FormFieldset({ id, legend, hint, error, children }: FormFieldsetProps) {
  const base = id ?? "fieldset";
  const describedBy =
    [hint ? `${base}-hint` : null, error ? `${base}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset className="flex flex-col gap-2" aria-describedby={describedBy} aria-invalid={error ? true : undefined}>
      <legend className="text-sm font-semibold text-heading">{legend}</legend>
      {hint ? (
        <p id={`${base}-hint`} className="text-sm leading-relaxed text-body">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${base}-error`} role="alert" className="flex items-center gap-1 text-sm font-medium text-danger">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
