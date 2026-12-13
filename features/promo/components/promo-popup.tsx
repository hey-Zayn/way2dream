"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircleMore, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { usePromoPopup } from "../hooks/use-promo-popup";

export function PromoPopup() {
  const { activePromos, open, setOpen } = usePromoPopup();
  if (!activePromos.length) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md items-center justify-center border-none bg-transparent p-4 shadow-none">
        <div className="relative w-full overflow-hidden rounded-3xl border border-border bg-white shadow-2xl">
          <button
            type="button"
            aria-label="Close popup"
            onClick={() => setOpen(false)}
            className="absolute end-4 top-4 z-20 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-heading shadow-sm backdrop-blur-xs transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          {/* Clean top visual */}
          <div className="relative h-40 w-full overflow-hidden bg-brand-deep">
            <Image
              src="/images/TW.webp"
              alt="Way2Dream visa consultation"
              fill
              sizes="(max-width: 640px) 92vw, 28rem"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-brand-deep/90 via-brand-deep/55 to-brand-deep/30"
            />
            <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
              <span className="inline-flex w-fit rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-xs">
                Visit · Business · Family
              </span>
              <DialogTitle className="mt-2 font-heading text-2xl font-semibold leading-tight text-white">
                Plan your visa with confidence
              </DialogTitle>
            </div>
          </div>

          {/* Simple content + Contact & WhatsApp buttons */}
          <div className="p-6">
            <DialogDescription className="text-sm leading-relaxed text-body">
              Have questions about your Visit, Business, or Family visa? Reach out to our team directly for clear,
              honest guidance.
            </DialogDescription>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Button asChild size="lg" className="w-full" onClick={() => setOpen(false)}>
                <Link href="/contact">
                  <Phone className="me-2 size-4" aria-hidden="true" />
                  <span>Contact Us</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-primary/30 bg-surface-soft/70 text-heading hover:border-primary hover:bg-primary hover:text-white"
                onClick={() => setOpen(false)}
              >
                <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
                  <MessageCircleMore className="me-2 size-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4 text-xs text-body">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-1 font-medium text-heading hover:text-primary">
                  <Phone className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1 font-medium text-heading hover:text-primary"
                >
                  <Mail className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </div>
              <Link
                href="/book-appointment"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-semibold text-primary hover:text-primary-hover"
              >
                <span>Book assessment</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
