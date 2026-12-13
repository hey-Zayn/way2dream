import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  MessageCircleMore,
  Plane,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Highlight, SectionHeader } from "@/components/ui/section-header";
import { getWhatsAppHref } from "@/config/site";
import { guidePreviews } from "./landing-sections-data";

const eligibilityRoutes = [
  {
    icon: Plane,
    title: "Visit Visa",
    points: [
      "Clear travel itinerary & return dates",
      "Consistent bank statements & income proof",
      "Employment, business, or family ties at home",
    ],
    href: "/book-appointment?visaType=Visit+Visa",
  },
  {
    icon: Briefcase,
    title: "Business Visa",
    points: [
      "Host company invitation or event details",
      "Active company registration & tax records",
      "Clear purpose linking your role to the trip",
    ],
    href: "/book-appointment?visaType=Business+Visa",
  },
  {
    icon: Users,
    title: "Family Visa",
    points: [
      "Sponsor invitation & legal status proof",
      "Documented family relationship records",
      "Accommodation & financial support clarity",
    ],
    href: "/book-appointment?visaType=Family+Visa",
  },
] as const;

const teamRoles = [
  {
    role: "Profile & Strategy Advisor",
    focus: "Profile & Document Assessment",
    experience: "8+ yrs advisory",
    specialties: ["Visit Visas", "Gap Review", "Home Ties"],
    description: "Evaluates travel history, financial standing, and home-country ties before you commit to an application.",
    avatar: "/images/a.png",
  },
  {
    role: "Documentation Specialist",
    focus: "Supporting File Preparation",
    experience: "6+ yrs file prep",
    specialties: ["Business Files", "Cover Letters", "Financials"],
    description: "Structures cover letters, itineraries, sponsor records, and financial summaries into one coherent file.",
    avatar: "/images/a.png",
  },
  {
    role: "Application & Interview Coach",
    focus: "Handling & Interview Preparations",
    experience: "7+ yrs coaching",
    specialties: ["Family Visas", "Appointments", "Mock Q&A"],
    description: "Manages portal forms, appointment slots, and 1-on-1 mock sessions for embassy interview readiness.",
    avatar: "/images/a.png",
  },
] as const;

export function EligibilitySection() {
  return (
    <section id="eligibility" className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionHeader
          eyebrow="Eligibility & readiness"
          title={
            <>
              Know what strengthens your <Highlight>application</Highlight>
            </>
          }
          description="Before applying for a Visit, Business, or Family visa, check the core pillars embassies look for."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {eligibilityRoutes.map(({ icon: Icon, title, points, href }) => (
            <Card
              key={title}
              className="group flex flex-col justify-between gap-0 border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-float sm:p-7"
            >
              <div>
                <span className="flex size-11 items-center justify-center rounded-2xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-h3 font-semibold text-heading">{title}</h3>
                <ul className="mt-4 space-y-3 border-t border-border/70 pt-4">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-body">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={href}
                className="mt-6 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-1.5 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Check {title} readiness</span>
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-background group-hover:text-primary">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RefusalRecoverySection() {
  return (
    <section id="refusal-recovery" className="bg-surface-soft py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-pill bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-xs">
              <RefreshCw className="size-3.5" aria-hidden="true" />
              <span>Previous refusal support</span>
            </span>
            <h2 className="mt-5 font-heading text-h2 font-semibold tracking-tight text-heading">
              Had a visa refusal? <Highlight>Fix the gaps</Highlight> before reapplying.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              Reapplying immediately with the same paperwork rarely changes the outcome. We review your refusal notice,
              identify what was unclear or under-documented, and rebuild your supporting file carefully.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Line-by-line review of your refusal grounds",
                "Financial, employment, and home-ties gap analysis",
                "Restructured cover letter and supporting file",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-heading">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/services/profile-document-assessment">
                  <span>Book a refusal review</span>
                  <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white">
                <Link href="/contact">Ask our team</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-border/80 bg-navy-900 p-7 text-white shadow-float sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Gap review checklist</p>
            <h3 className="mt-2 font-heading text-2xl font-semibold">From refusal to a stronger next file</h3>
            <div className="mt-6 space-y-4">
              {[
                { label: "Refusal notice & previous forms", status: "Reviewed" },
                { label: "Bank & income explanation", status: "Clarified" },
                { label: "Supporting file & interview prep", status: "Structured" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.07] px-4 py-3.5 ring-1 ring-white/10"
                >
                  <span className="text-sm font-medium text-white/90">{row.label}</span>
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GuidesSection() {
  return (
    <section id="guides" className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            align="start"
            className="mx-0"
            eyebrow="Preparation guides"
            title={
              <>
                Practical reading before you <Highlight>apply</Highlight>
              </>
            }
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            <span>Explore our services</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {guidePreviews.map((guide) => (
            <Card
              key={guide.id}
              className="group flex flex-col justify-between gap-0 border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-float"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-surface-soft text-primary">
                    <BookOpen className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-surface-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {guide.category}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-heading">{guide.title}</h3>
              </div>
              <Link
                href="/services/profile-document-assessment"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-primary-hover"
              >
                <span>Read preparation approach</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section id="team" className="bg-surface-soft/60 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            align="start"
            className="mx-0"
            eyebrow="Our advisory team"
            title={
              <>
                Focused specialists behind <Highlight>every file</Highlight>
              </>
            }
            description="Your application is handled by dedicated advisors across assessment, documentation, and interview readiness."
          />
          <Button asChild size="lg" className="shrink-0">
            <Link href="/book-appointment">
              <span>Meet with an advisor</span>
              <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {teamRoles.map((member) => (
            <Card
              key={member.role}
              className="group flex flex-col justify-between overflow-hidden gap-0 border border-border/80 bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-float"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border/60 bg-linear-to-r from-surface-soft via-surface-soft/60 to-primary/10 px-6 py-4">
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary shadow-2xs">
                    {member.experience}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-heading">
                    <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
                    <span>Verified advisor</span>
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border-2 border-primary/20 bg-surface-soft shadow-xs">
                      <Image src={member.avatar} alt={member.role} fill sizes="64px" className="object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{member.focus}</p>
                      <h3 className="mt-1 font-heading text-lg font-semibold text-heading">{member.role}</h3>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-body">{member.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {member.specialties.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-surface-soft px-3 py-1 text-xs font-medium text-heading"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-border/60 px-6 py-4 sm:px-7">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-primary-hover"
                >
                  <span>Book with this specialist</span>
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section id="final-cta" className="pb-16 pt-6 sm:pb-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-deep px-6 py-12 text-white shadow-float sm:px-10 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14">
          <Image
            src="/images/TW.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 1280px, 100vw"
            aria-hidden="true"
            className="pointer-events-none object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-deep/92 via-[#0b4bb0]/85 to-primary/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-white/10 blur-3xl"
          />
          <div className="relative max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              Start with clarity
            </p>
            <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-white">
              Ready to plan your next visa step?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              Book a profile &amp; document assessment for Visit, Business, or Family visas—or message us on WhatsApp.
            </p>
          </div>
          <div className="relative mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Button asChild variant="inverse" size="lg">
              <Link href="/book-appointment">
                <span>Book Free Assessment</span>
                <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/45 bg-white/10 text-white hover:bg-white hover:text-heading"
            >
              <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
                <MessageCircleMore className="me-2 size-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
