"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { ContactField } from "@/features/contact/components/contact-field";
import { ContactFormSuccess } from "@/features/contact/components/contact-form-success";
import { ContactSubjectChips } from "@/features/contact/components/contact-subject-chips";
import { useContactForm } from "@/features/contact/hooks/use-contact-form";

export function ContactForm() {
  const form = useContactForm();
  if (form.status === "success")
    return <ContactFormSuccess message={form.message ?? "Thanks for reaching out."} reset={form.reset} />;
  const errorMessage = form.status === "error" ? form.message : undefined;
  const field = (name: keyof typeof form.fields) => form.getFieldProps(name);

  return (
    <Card className="rounded-card border border-border p-6 shadow-card sm:p-10">
      <form onSubmit={form.handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <ContactField
            label="Name"
            required
            autoComplete="name"
            placeholder="Your full name"
            maxLength={80}

            error={form.fieldErrors.name}
            {...field("name")}
          />
          <ContactField
            label="Email"
            required
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
            error={form.fieldErrors.email}
            {...field("email")}
          />
          <ContactField
            label="Phone"
            type="tel"
            autoComplete="tel"
            placeholder={siteConfig.phone}
            maxLength={30}
            error={form.fieldErrors.phone}
            {...field("phone")}
          />
          <div>
            <ContactField
              label="Subject"
              required
              placeholder="How can we help?"
              maxLength={120}
              error={form.fieldErrors.subject}
              {...field("subject")}
            />
            <ContactSubjectChips value={form.fields.subject} setField={form.setField} />
          </div>
          <div className="sm:col-span-2">
            <ContactField
              label="Message"
              required
              multiline
              minLength={20}
              maxLength={2000}
              placeholder="Tell us a little about your visa question or travel plans..."
              error={form.fieldErrors.message}
              {...field("message")}
            />
            <p className="mt-2 text-xs text-body/70">
              {form.fields.message.length}/2000 · Please write at least 20 characters.
            </p>
          </div>
          <input
            {...field("website")}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px opacity-0"
          />
        </div>
        <div className="mt-7 flex flex-col items-start gap-4">
          <Button type="submit" size="lg" disabled={form.pending}>
            {form.pending ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              "Send message"
            )}
          </Button>
          <p className="text-xs leading-5 text-body/70">
            We reply during business hours, Monday to Saturday. We use your details only to reply to your enquiry.
          </p>
          {errorMessage ? (
            <p className="text-sm font-medium text-danger" role="status">
              {errorMessage}
            </p>
          ) : null}
        </div>
      </form>
    </Card>
  );
}
