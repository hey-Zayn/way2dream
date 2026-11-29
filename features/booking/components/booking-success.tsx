"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, MessageCircleMore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import type { BookingResult } from "@/features/booking/types";

const consultationLabels = { IN_PERSON: "In person", PHONE: "Phone call", VIDEO: "Video call" };

export function BookingSuccess({ result, onReset }: { result: BookingResult; onReset: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    panelRef.current?.focus();
  }, []);
  async function copyReference() {
    await navigator.clipboard.writeText(result.referenceCode);
    setCopied(true);
  }
  return (
    <Card
      ref={panelRef}
      tabIndex={-1}
      className="gap-0 border-primary/20 p-2 focus:outline-none focus:ring-2 focus:ring-ring"
    >
      <CardHeader className="items-center text-center">
        <span className="flex size-14 items-center justify-center rounded-pill bg-success/10 text-success">
          <Check className="size-7" />
        </span>
        <CardTitle className="mt-4 text-h2 text-heading">Request received</CardTitle>
        <p className="text-sm leading-relaxed text-body">
          We will review your request and confirm it by your preferred contact method.
        </p>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="flex items-center justify-between gap-3 rounded-pill bg-surface-soft px-4 py-3">
          <span className="text-sm font-semibold text-heading">{result.referenceCode}</span>
          <Button type="button" size="sm" variant="ghost" onClick={copyReference}>
            <Copy aria-hidden="true" /> {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        <div className="grid gap-2 text-sm text-body">
          <p>
            <strong className="text-heading">Date:</strong> {result.appointment.date}
          </p>
          <p>
            <strong className="text-heading">Time:</strong> {result.appointment.timeSlot} PKT
          </p>
          <p>
            <strong className="text-heading">Type:</strong> {consultationLabels[result.appointment.consultationType]}
          </p>
        </div>
        <div className="rounded-card bg-surface-soft p-4 text-sm leading-relaxed text-body">
          <strong className="text-heading">What happens next:</strong> We review the request and confirm by your
          preferred contact method.
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="secondary" className="flex-1">
            <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
              <MessageCircleMore aria-hidden="true" /> WhatsApp us
            </a>
          </Button>
          <Button type="button" variant="ghost" onClick={onReset}>
            Book another request
          </Button>
        </div>
        <p className="text-center text-xs text-body">
          Need help? {siteConfig.phone} · {siteConfig.email}
        </p>
      </CardContent>
    </Card>
  );
}
