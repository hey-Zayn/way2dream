import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Globe,
  Headphones,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { FooterNewsletter } from "./FooterNewsletter";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Destinations", href: "/visas" },
  { label: "Book Appointment", href: "/book-appointment" },
  { label: "Contact Us", href: "/contact" },
] as const;

const serviceLinks = [
  { label: "Profile & Document Assessment", href: "/services/profile-document-assessment" },
  { label: "Application & Appointment Handling", href: "/services/application-appointment-handling" },
  { label: "Supporting File Preparation", href: "/services/supporting-file-preparation" },
  { label: "Interview Preparations", href: "/services/interview-preparations" },
  { label: "Visit Visa", href: "/services/visit-visa" },
  { label: "Business Visa", href: "/services/business-visa" },
  { label: "Family Visa", href: "/services/family-visa" },
] as const;

const destinationLinks = [
  { label: "USA", href: "/book-appointment?country=United+States" },
  { label: "Canada", href: "/book-appointment?country=Canada" },
  { label: "UK", href: "/book-appointment?country=United+Kingdom" },
  { label: "Australia", href: "/book-appointment?country=Australia" },
  { label: "Schengen", href: "/book-appointment?country=Schengen+(Europe)" },
  { label: "UAE", href: "/book-appointment?country=United+Arab+Emirates" },
] as const;

const socialLinks = [
  {
    label: "Facebook",
    href: "#facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "#x",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#linkedin",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#youtube",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 1.96 12a28.6 28.6 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.59.46-4.81.46-4.81s0-3.22-.46-4.81zM10 15.11V8.89L15.4 12 10 15.11z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
] as const;

const trustBadges = [
  { label: "Secure & Trusted", Icon: ShieldCheck },
  { label: "Global Assistance", Icon: Globe },
  { label: "24/7 Support", Icon: Headphones },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-white text-body">
      {/* Panoramic skyline background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-64 sm:h-72 lg:h-80">
        <Image
          src="/images/Footer.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-white to-transparent" />
      </div>

      {/* Subtle bottom-right blue ribbon accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -end-16 hidden h-40 w-72 -rotate-12 rounded-full bg-linear-to-r from-brand-bright/20 via-primary to-brand-deep opacity-90 sm:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.85fr_0.95fr_0.95fr_1.45fr] lg:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Way2Dream — home"
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Image
                src="/images/logo/logot.png"
                alt="Way2Dream"
                width={180}
                height={56}
                className="h-11 w-auto object-contain sm:h-12"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-body">
              Your trusted visa partner for global travel. We make your dream of studying, working and living abroad a
              reality.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-border/80 bg-surface-soft text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick Links">
            <h2 className="font-heading text-base font-semibold text-heading">Quick Links</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight
                      className="size-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Our Services */}
          <nav aria-label="Our Services">
            <h2 className="font-heading text-base font-semibold text-heading">Our Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight
                      className="size-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Popular Destinations */}
          <nav aria-label="Popular Destinations">
            <h2 className="font-heading text-base font-semibold text-heading">Popular Destinations</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {destinationLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter & Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="font-heading text-base font-semibold text-heading">Subscribe to Our Newsletter</h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              Get the latest visa updates, travel tips and exclusive offers.
            </p>
            <FooterNewsletter />

            <div className="mt-6 grid grid-cols-1 gap-4 min-[440px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={siteConfig.phoneHref}
                className="group flex items-center gap-3 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border/80 bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-heading">{siteConfig.phone}</span>
                  <span className="block text-[11px] text-body">Call Us Anytime</span>
                </span>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-3 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border/80 bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-heading">{siteConfig.email}</span>
                  <span className="block text-[11px] text-body">Drop Us a Message</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright & trust bar */}
      <div className="relative z-10  bg-primary/90 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm md:text-base text-white md:justify-start md:text-start">
            <span>© 2026 Way2Dream. All rights reserved.</span>

          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl px-4 py-2 text-xs font-medium text-white shadow-xs md:justify-end">
            {trustBadges.map(({ label, Icon }, index) => (
              <div key={label} className="flex items-center gap-4">
                {index > 0 ? (
                  <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
                ) : null}
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="size-3.5 text-white" aria-hidden="true" />
                  <span>{label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
