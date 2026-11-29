import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { getWhatsAppHref, siteConfig } from "@/config/site";

const methods = [
  { label: "Call", value: siteConfig.phone, helper: "Talk to our team", href: siteConfig.phoneHref, Icon: Phone },
  { label: "WhatsApp", value: "Message us", helper: "Quick questions welcome", href: getWhatsAppHref(), Icon: MessageCircle },
  { label: "Email", value: siteConfig.email, helper: "We read every enquiry", href: `mailto:${siteConfig.email}`, Icon: Mail },
  { label: "Visit / Remote", value: "Remote consultations", helper: "Guidance wherever you are", href: "#contact-form", Icon: MapPin },
] as const;

export function ContactMethods() {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{methods.map(({ label, value, helper, href, Icon }) => <Card key={label} className="rounded-card p-5 shadow-float transition-transform hover:-translate-y-1 hover:shadow-card"><Icon className="size-5 text-primary" aria-hidden="true" /><p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-body/70">{label}</p><Link href={href} target={href.startsWith("https://") ? "_blank" : undefined} rel={href.startsWith("https://") ? "noopener noreferrer" : undefined} className="mt-2 block min-h-11 text-base font-semibold text-heading underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{value}</Link><p className="mt-1 text-sm text-body">{helper}</p></Card>)}</div>;
}
