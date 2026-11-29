import { useId } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type ContactFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  type?: React.ComponentProps<"input">["type"];
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  multiline?: boolean;
  rows?: number;
  className?: string;
};

export function ContactField({
  label,
  name,
  value,
  onChange,
  error,
  required,
  type = "text",
  autoComplete,
  placeholder,
  maxLength,
  minLength,
  multiline,
  rows = 6,
  className,
}: ContactFieldProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const describedBy = error ? errorId : undefined;
  const common = {
    id: inputId,
    name,
    value,
    onChange,
    required,
    autoComplete,
    placeholder,
    maxLength,
    minLength,
    "aria-invalid": Boolean(error),
    "aria-required": required,
    "aria-describedby": describedBy,
  };

  return (
    <label className={cn("block text-sm font-medium text-heading", className)} htmlFor={inputId}>
      {label}{" "}
      {required ? (
        <span className="text-primary">*</span>
      ) : (
        <span className="font-normal text-body/70">(optional)</span>
      )}
      {multiline ? (
        <textarea
          {...common}
          rows={rows}
          className="mt-2 min-h-12 w-full resize-y rounded-media border border-border bg-white px-4 py-3 text-base leading-relaxed text-heading outline-none transition-colors placeholder:text-body/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
        />
      ) : (
        <Input {...common} type={type} className="mt-2 min-h-12 bg-white text-base  border border-black/10" />
      )}
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </label>
  );
}
