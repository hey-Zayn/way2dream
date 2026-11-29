import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { Highlight } from "@/components/ui/section-header";
import { getWhatsAppHref, siteConfig } from "@/config/site";

/**
 * Phone / email are shown only if your siteConfig has them.
 * If your keys are named differently (e.g. siteConfig.contact.phone),
 * change the two lines below.
 */
const { phone, email } = siteConfig as { phone?: string; email?: string };

const nextSteps = [
  "We read your message and review your situation.",
  "We get back to you with clear, practical next steps.",
  "If it’s a good fit, we book your profile assessment.",
] as const;

export function ContactInfoPanel() {
  return (
    <div>
      <h2 className="font-heading text-h2 font-semibold tracking-tight text-heading">
        How can we <Highlight>help?</Highlight>
      </h2>
      <p className="mt-5 max-w-sm text-base leading-relaxed text-body">
        Share a few details and our team will get back to you with clear,
        honest guidance.
      </p>

      <div className="mt-8 space-y-4 sm:mt-10">
        {/* ───────── Reach us directly ───────── */}
        <Card>
          <CardTitle icon={<MessageCircle className="size-5" />}>
            Reach us directly
          </CardTitle>
          <ul className="mt-4 divide-y divide-border/70">
            <DirectRow
              icon={<MessageCircle className="size-4" />}
              label="WhatsApp"
              value="Chat with our team"
              href={getWhatsAppHref()}
              external
            />
            {phone ? (
              <DirectRow
                icon={<Phone className="size-4" />}
                label="Call us"
                value={phone}
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              />
            ) : null}
            {email ? (
              <DirectRow
                icon={<Mail className="size-4" />}
                label="Email"
                value={email}
                href={`mailto:${email}`}
              />
            ) : null}
          </ul>
        </Card>



        {/* ───────── Offices ───────── */}
        {siteConfig.offices.length ? (
          <Card>
            <CardTitle icon={<MapPin className="size-5" />}>Our offices</CardTitle>
            <ul className="mt-4 divide-y divide-border/70">
              {siteConfig.offices.map((office) => (
                <li
                  key={office.name}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <span className="min-w-0 text-sm font-medium text-heading">
                    {office.name}
                  </span>
                  <Link
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-background py-1.5 pe-1.5 ps-3.5 text-xs font-semibold text-heading shadow-sm ring-1 ring-border/70 transition-colors hover:bg-primary hover:text-primary-foreground hover:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Directions
                    <span
                      aria-hidden="true"
                      className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-background group-hover:text-primary"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </span>
                    <span className="sr-only"> to {office.name} (opens in a new tab)</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : null}

        {/* ───────── What happens next ───────── */}
        <Card>
          <CardTitle icon={<ShieldCheck className="size-5" />}>
            What happens next
          </CardTitle>
          <ol className="relative mt-5 space-y-4">
            <span
              aria-hidden="true"
              className="absolute start-[0.8rem] top-3 bottom-3 w-px bg-primary/20"
            />
            {nextSteps.map((step, index) => (
              <li key={step} className="relative flex items-start gap-4">
                <span className="relative z-10 flex size-[1.65rem] shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground ring-4 ring-surface-soft">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-sm leading-6 text-body">{step}</p>
              </li>
            ))}
          </ol>
        </Card>


      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Small building blocks
   ────────────────────────────────────────────────────────────── */
function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-surface-soft p-5">
      {children}
    </div>
  );
}

function CardTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-primary shadow-sm ring-1 ring-border/60"
      >
        {icon}
      </span>
      <h3 className="font-heading text-lg font-semibold text-heading">
        {children}
      </h3>
    </div>
  );
}

function DirectRow({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <li className="first:pt-0 last:pb-0">
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-3 rounded-xl py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-primary ring-1 ring-border/60 transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary"
        >
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium text-body">{label}</span>
          <span className="block truncate text-sm font-semibold text-heading group-hover:text-primary">
            {value}
          </span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-body transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
        />
      </a>
    </li>
  );
}
