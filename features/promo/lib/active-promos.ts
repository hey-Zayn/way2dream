import type { PromoTicket } from "../types";

export function getActivePromos(promos: PromoTicket[], date: Date): PromoTicket[] {
  return promos.filter((promo) => {
    const starts = promo.startsAt ? new Date(promo.startsAt) : undefined;
    const ends = promo.endsAt ? new Date(promo.endsAt) : undefined;
    return (!starts || date >= starts) && (!ends || date <= ends);
  });
}
