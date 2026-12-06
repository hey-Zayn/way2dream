export type PromoTheme = "royal" | "light";

export type PromoMeta = { label: string; value: string };

export type PromoTicket = {
  id: string;
  theme: PromoTheme;
  ticketCode: string;
  gate: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  routeFrom: string;
  routeTo: string;
  image?: string;
  imageAlt?: string;
  meta: [PromoMeta, PromoMeta, PromoMeta];
  cta: { label: string; href: string };
  startsAt?: string;
  endsAt?: string;
};

export type PromoTicketProps = { ticket: PromoTicket; onActionClick: () => void };
