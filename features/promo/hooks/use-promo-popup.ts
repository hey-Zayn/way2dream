"use client";

import { useEffect, useState } from "react";
import { promos } from "../data/promos";
import { getActivePromos } from "../lib/active-promos";
import type { PromoTicket } from "../types";

export const PROMO_DELAY_MS = 6000;
const SESSION_KEY = "w2d-promo-seen";

export function usePromoPopup() {
  const [open, setOpen] = useState(false);
  const [activePromos, setActivePromos] = useState<PromoTicket[]>([]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {
      seen = false;
    }
    if (seen) return;
    const timer = window.setTimeout(() => {
      const active = getActivePromos(promos, new Date());
      if (!active.length) return;
      setActivePromos(active);
      setOpen(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // Storage can be unavailable; this load still opens once.
      }
    }, PROMO_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return { activePromos, open, setOpen };
}
