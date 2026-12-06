import { getWhatsAppHref } from "@/config/site";
import type { PromoTicket } from "../types";

// TODO(client): confirm offers, dates, "free" and "24/7" claims, and the UAE visa change service
export const promos: PromoTicket[] = [
  {
    id: "winter-travel-2026",
    theme: "royal",
    ticketCode: "W2D-350",
    gate: "C",
    eyebrow: "FLY WITH",
    headline: "CONFIDENCE",
    subheadline: "SMART PLANNING, SMOOTH FLYING",
    routeFrom: "WINTER",
    routeTo: "TRAVEL",
    image: "/images/promo-plane.jpg",
    imageAlt: "Commercial airplane flying diagonally across a bright blue sky with white clouds",
    meta: [
      { label: "DATE", value: "20/12" },
      { label: "SEAT", value: "25A" },
      { label: "CABIN", value: "FIRST CLASS" },
    ],
    cta: { label: "Book Free Assessment", href: "/book-appointment" },
  },
  {
    id: "visa-change-by-flight",
    theme: "light",
    ticketCode: "W2D-DXB",
    gate: "A2",
    eyebrow: "EXPRESS",
    headline: "VISA CHANGE",
    subheadline: "BY FLIGHT • 30 & 60 DAYS",
    routeFrom: "LAHORE",
    routeTo: "DUBAI, UAE",
    meta: [
      { label: "PACKAGE", value: "30 / 60 DAYS" },
      { label: "OFFICE", value: "LAHORE" },
      { label: "SUPPORT", value: "24/7" },
    ],
    cta: { label: "Chat on WhatsApp", href: getWhatsAppHref() },
  },
];
