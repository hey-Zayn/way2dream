import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  MessageCircle,
  MessageCircleMore,
  MessageSquare,
  Plane,
  Plus,
  UserCheck,
  Users,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Highlight } from "@/components/ui/section-header";
import { getWhatsAppHref } from "@/config/site";
import { listServices, type ServiceDetail } from "../../data/services-data";
import { ServiceVisaRoutes } from "../service-visa-routes";
import { ServicesCta } from "../services-cta";

const icons: Record<ServiceDetail["icon"], typeof UserCheck> = {
  assessment: UserCheck,
  application: ClipboardCheck,
  documents: FileCheck2,
  interview: MessageSquare,
  visit: Plane,
  business: Briefcase,
  family: Users,
};

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const Icon = icons[service.icon];
  const otherServices = listServices().filter((item) => item.slug !== service.slug);
  const whatsappMessage = `Hello Way2Dream, I would like help with ${service.title}.`;

  return (
    <main>
      {/* Hero */}
      <Section tone="soft" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12">
        <Image
          src={service.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          aria-hidden="true"
          className="pointer-events-none object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-surface-soft/92 via-surface-soft/80 to-surface-soft/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 size-96 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-body">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5 text-body/60 rtl:rotate-180" aria-hidden="true" />
            <Link href="/services" className="transition-colors hover:text-primary">
              Services
            </Link>
            <ChevronRight className="size-3.5 text-body/60 rtl:rotate-180" aria-hidden="true" />
            <span className="font-semibold text-heading">{service.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card py-1.5 pe-4 ps-1.5 shadow-xs">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-white">
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Service {service.step}
                </span>
              </div>

              <h1 className="mt-5 font-heading text-h1 font-semibold tracking-tight text-heading">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-body sm:text-lg">{service.overview}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/book-appointment">
                    <span>Book this service</span>
                    <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="bg-card">
                  <a href={getWhatsAppHref(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                    <MessageCircleMore className="me-2 size-4 text-primary" aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-border/70 bg-linear-to-br from-brand-deep to-brand-bright shadow-float">
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-heading/65 via-transparent to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-heading/80 px-4 py-3 text-white backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold">{service.tagline}</span>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Step {service.step}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* What's included & Who it's for */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <span className="inline-flex rounded-pill bg-surface-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                What&apos;s included
              </span>
              <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
                Everything covered in <Highlight>{service.title}.</Highlight>
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.deliverables.map((item, index) => (
                  <li
                    key={item}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-card sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-surface-soft text-primary">
                        <CheckCircle2 className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.14em] text-body/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="font-heading text-base font-semibold leading-snug text-heading">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border/80 bg-surface-soft/75 p-6 shadow-xs sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Best suited for</p>
              <h3 className="mt-3 font-heading text-h3 font-semibold text-heading">Who this service is for</h3>
              <ul className="mt-5 space-y-3.5">
                {service.whoItIsFor.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-body">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-7 w-full">
                <Link href="/book-appointment">
                  <span>Book Free Assessment</span>
                  <ArrowRight className="ms-2 size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How this service works */}
      <section className="bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Step-by-step</p>
          <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">
            How we deliver {service.title}.
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {service.process.map((step, index) => (
              <li
                key={step.title}
                className="rounded-card border border-border/80 bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card sm:p-7"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-surface-soft font-heading text-sm font-semibold text-primary">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-heading text-h3 font-semibold text-heading">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Supported Visa Routes */}
      <ServiceVisaRoutes />

      {/* Service FAQs */}
      <section className="bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="inline-flex min-h-9 items-center rounded-pill bg-white px-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-xs">
                Questions, answered
              </p>
              <h2 className="mt-5 max-w-md font-heading text-h2 font-semibold tracking-tight text-heading">
                Questions about <Highlight>{service.title}.</Highlight>
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-body">
                Clear answers before you book your consultation.
              </p>

              <div className="mt-8 max-w-md rounded-3xl border border-border/70 bg-background p-6 shadow-sm">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MessageCircle aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-heading">Can&apos;t find your answer?</h3>
                <p className="mt-1.5 text-sm leading-6 text-body">
                  Message us on WhatsApp and we&apos;ll point you in the right direction.
                </p>
                <Button asChild className="mt-5">
                  <a href={getWhatsAppHref(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <Accordion type="single" collapsible defaultValue="faq-0" className="w-full space-y-3">
              {service.faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="rounded-2xl border border-border/70 bg-background px-5 shadow-sm transition-all duration-300 last:border-b data-[state=open]:border-primary/30 data-[state=open]:shadow-lg data-[state=open]:shadow-primary/10 sm:px-6"
                >
                  <AccordionTrigger className="group items-center gap-4 py-5 text-left text-base font-semibold leading-snug text-heading hover:no-underline sm:text-[1.05rem] [&>svg]:hidden">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-soft text-primary transition-colors duration-300 group-hover:bg-primary/10 group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground"
                    >
                      <Plus className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-45 motion-reduce:transition-none" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pe-12 text-[0.95rem] leading-7 text-body">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Explore more</p>
              <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">
                Other services we offer
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
            >
              <span>View all services</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item) => {
              const ItemIcon = icons[item.icon];
              return (
                <Card
                  key={item.slug}
                  className="group flex flex-col justify-between gap-0 border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-float"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        <ItemIcon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-surface-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-h3 font-semibold text-heading">{item.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body">{item.description}</p>
                  </div>
                  <Link
                    href={`/services/${item.slug}`}
                    className="mt-6 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-1.5 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <span>Explore service</span>
                    <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-background group-hover:text-primary">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <ServicesCta />
    </main>
  );
}
