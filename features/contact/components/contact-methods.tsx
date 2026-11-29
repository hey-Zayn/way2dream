import { ArrowDown, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { getWhatsAppHref, siteConfig } from "@/config/site";

const methods = [
  { label: "Call", value: siteConfig.phone, helper: "Talk to our team", href: siteConfig.phoneHref, Icon: Phone },
  {
    label: "WhatsApp",
    value: "Message us",
    helper: "Quick questions welcome",
    href: getWhatsAppHref(),
    Icon: MessageCircle,
  },
  {
    label: "Email",
    value: siteConfig.email,
    helper: "We read every enquiry",
    href: `mailto:${siteConfig.email}`,
    Icon: Mail,
  },
  {
    label: "Visit / Remote",
    value: "Remote consultations",
    helper: "Guidance wherever you are",
    href: "#contact-form",
    Icon: MapPin,
  },
] as const;

export function ContactMethods() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {methods.map(({ label, value, helper, href, Icon }) => {
        const external = href.startsWith("https://");
        const anchor = href.startsWith("#");
        const ActionIcon = anchor ? ArrowDown : ArrowUpRight;

        return (
          <li key={label}>
            <Card className="group relative h-full gap-0 rounded-card border-border/70 bg-background p-6 py-6 shadow-float transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-card has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-primary has-[a:focus-visible]:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              {/* Icon + action arrow */}
              <div className="flex items-start justify-between">
                <span
                  aria-hidden="true"
                  className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/30"
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-surface-soft text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  <ActionIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                </span>
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-body/70">
                {label}
              </p>

              {/* Stretched link: the whole card is clickable */}
              <Link
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="mt-1.5 block break-words text-lg font-semibold leading-snug text-heading transition-colors after:absolute after:inset-0 after:rounded-card after:content-[''] group-hover:text-primary focus-visible:outline-none"
              >
                <span className="sr-only">{label}: </span>
                {value}
              </Link>

              <p className="mt-1.5 text-sm leading-6 text-body">{helper}</p>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}