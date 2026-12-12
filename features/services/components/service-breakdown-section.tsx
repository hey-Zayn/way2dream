import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  MessageSquare,
  Plane,
  UserCheck,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Highlight, SectionHeader } from "@/components/ui/section-header";
import { serviceDetails, type ServiceDetail } from "../data/services-data";

const icons: Record<ServiceDetail["icon"], typeof UserCheck> = {
  assessment: UserCheck,
  application: ClipboardCheck,
  documents: FileCheck2,
  interview: MessageSquare,
  visit: Plane,
  business: Briefcase,
  family: Users,
};

export function ServiceBreakdownSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionHeader
          eyebrow="What we do"
          title={
            <>
              Four focused services for a <Highlight>stronger application</Highlight>
            </>
          }
          description="Every step is designed to replace guesswork with clear, documented preparation."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {serviceDetails.map((service) => {
            const Icon = icons[service.icon];
            return (
              <Card
                key={service.id}
                id={service.id}
                className="group flex flex-col justify-between gap-0 border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-float sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-surface-soft px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-primary">
                      STEP {service.step}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    {service.tagline}
                  </p>
                  <h2 className="mt-2 font-heading text-h3 font-semibold text-heading">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">{service.description}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-heading">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/services/${service.id}`}
                  className="mt-7 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-1.5 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
  );
}
