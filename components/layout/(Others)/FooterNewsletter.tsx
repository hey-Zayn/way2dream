"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";

export function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="mt-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 min-[440px]:flex-row min-[440px]:items-center">
        <div className="relative flex-1">
          <Mail
            className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-body/70"
            aria-hidden="true"
          />
          <label htmlFor="footer-newsletter-email" className="sr-only">
            Your Email Address
          </label>
          <input
            id="footer-newsletter-email"
            type="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Your Email Address"
            className="h-11 w-full rounded-full border border-border bg-white/95 pe-4 ps-10 text-sm text-heading placeholder:text-body/65 shadow-xs transition-colors focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-cta transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Subscribe
        </button>
      </form>
      {submitted ? (
        <p role="status" className="mt-2 text-xs font-medium text-success">
          Thanks for subscribing! We&apos;ll share visa updates and offers soon.
        </p>
      ) : null}
    </div>
  );
}
