"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PromoTicketProps } from "../types";

const BARCODE_PATTERN =
  "repeating-linear-gradient(90deg,currentColor 0 3px,transparent 3px 5px,currentColor 5px 6px,transparent 6px 9px,currentColor 9px 13px,transparent 13px 15px,currentColor 15px 17px,transparent 17px 21px,currentColor 21px 22px,transparent 22px 24px,currentColor 24px 28px,transparent 28px 31px)";

export function PromoTicket({ ticket, onActionClick }: PromoTicketProps) {
  const royal = ticket.theme === "royal";
  const external = ticket.cta.href.startsWith("http");

  const cta = external ? (
    <a href={ticket.cta.href} target="_blank" rel="noopener noreferrer">
      <span>{ticket.cta.label}</span>
      <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
    </a>
  ) : (
    <Link href={ticket.cta.href}>
      <span>{ticket.cta.label}</span>
      <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
    </Link>
  );

  return (
    <article
      className={`overflow-visible rounded-card shadow-float ${
        royal
          ? "bg-linear-to-b from-[#072652] via-[#0344a6] to-[#0059d6] text-white"
          : "border border-border bg-card text-heading"
      }`}
    >
      {/* Upper boarding-pass section */}
      <div
        className={`relative rounded-t-card px-5 pb-7 pt-5 [mask-image:radial-gradient(circle_at_0_100%,transparent_0.8rem,black_0.84rem),radial-gradient(circle_at_100%_100%,transparent_0.8rem,black_0.84rem)] ${
          royal ? "bg-linear-to-b from-[#072652] to-[#0244a4]" : "bg-card"
        }`}
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5" aria-hidden="true">
            <span className="flex gap-1">
              {[1, 2, 3, 4, 5].map((stripe) => (
                <i
                  key={stripe}
                  className={`h-2.5 w-1.5 -skew-x-[20deg] rounded-[1px] ${royal ? "bg-white/95" : "bg-brand-bright"}`}
                />
              ))}
            </span>
            <span className={`h-2.5 flex-1 rounded-[2px] ${royal ? "bg-white/95" : "bg-brand-bright/15"}`} />
          </div>
          <p
            className={`text-end text-[10px] font-medium uppercase tracking-[0.14em] ${
              royal ? "text-white/90" : "text-body"
            }`}
          >
            FLIGHT : {ticket.ticketCode} / GATE NO : {ticket.gate}
          </p>
        </div>

        <div className="relative mt-3 min-h-64 overflow-hidden rounded-lg bg-linear-to-b from-[#1e88e5] via-[#42a5f5] to-[#90caf9] sm:min-h-72">
          {ticket.image && (
            <Image
              src={ticket.image}
              alt={ticket.imageAlt ?? ""}
              fill
              sizes="(max-width: 640px) 90vw, 24rem"
              className="object-cover object-center"
              loading="lazy"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-sky-950/15 via-transparent to-transparent"
          />
          <div className="relative z-10 p-4 sm:p-5">
            <p
              className={`text-lg font-extrabold uppercase leading-tight tracking-tight sm:text-xl ${
                ticket.image ? "text-[#0b4fd4]" : "text-white/95"
              }`}
            >
              {ticket.eyebrow}
            </p>
            <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tight text-white drop-shadow-sm sm:text-[2.25rem]">
              {ticket.headline}
            </h2>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/95 drop-shadow-sm">
              {ticket.subheadline}
            </p>
          </div>
        </div>
      </div>

      {/* Lower boarding-pass stub */}
      <div
        className={`relative -mt-4 rounded-b-card px-5 pb-5 pt-8 [mask-image:radial-gradient(circle_at_0_0,transparent_0.8rem,black_0.84rem),radial-gradient(circle_at_100%_0,transparent_0.8rem,black_0.84rem)] ${
          royal ? "bg-linear-to-b from-[#0244a4] to-[#0059d6]" : "bg-card"
        }`}
      >
        <div
          className={`absolute inset-x-5 top-4 border-t-2 border-dashed ${
            royal ? "border-white/50" : "border-border"
          }`}
          aria-hidden="true"
        />

        <div className="flex items-center justify-center gap-4 text-center text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
          <span>{ticket.routeFrom}</span>
          <ChevronRight
            className={`size-6 shrink-0 stroke-[3] rtl:rotate-180 ${royal ? "text-white" : "text-primary"}`}
            aria-hidden="true"
          />
          <span>{ticket.routeTo}</span>
        </div>

        <div
          className={`mt-5 grid grid-cols-3 divide-x text-center ${
            royal ? "divide-white/25" : "divide-border"
          }`}
        >
          {ticket.meta.map((item) => (
            <div key={item.label} className="px-2">
              <p
                className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                  royal ? "text-white/75" : "text-body"
                }`}
              >
                {item.label}
              </p>
              <p className="mt-1 text-xs font-semibold sm:text-sm">{item.value}</p>
            </div>
          ))}
        </div>

        <div
          className={`mt-5 h-10 w-full opacity-95 sm:h-11 ${royal ? "text-white" : "text-heading"}`}
          style={{ backgroundImage: BARCODE_PATTERN }}
          aria-hidden="true"
        />

        <Button
          asChild
          className={`mt-4 w-full font-semibold ${
            royal
              ? "bg-white text-[#072652] hover:bg-white/90"
              : "bg-primary text-primary-foreground hover:bg-primary-hover"
          }`}
          onClick={onActionClick}
        >
          {cta}
        </Button>
      </div>
    </article>
  );
}
