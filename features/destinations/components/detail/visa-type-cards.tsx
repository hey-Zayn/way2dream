import Link from "next/link";
import { ArrowUpRight, Briefcase, Plane, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { bookingHref } from "../../lib/destination-href";
import { destinationVisaLabels, type DestinationSectionProps, type DestinationVisaType } from "../../types";

const visaMeta: Record<DestinationVisaType, { icon: typeof Plane; description: string }> = {
  visit: {
    icon: Plane,
    description: "Organize your travel itinerary, financial ties, and supporting file for a clear visit application.",
  },
  business: {
    icon: Briefcase,
    description: "Prepare invitation letters, company records, and meeting schedules for smooth business travel.",
  },
  family: {
    icon: Users,
    description: "Structure relationship evidence, sponsor documents, and interview readiness for family visits.",
  },
};

export function VisaTypeCards({ destination }: DestinationSectionProps) {
  const validVisaTypes = destination.visaTypes.filter((visaType) => visaType in visaMeta);
  if (!validVisaTypes.length) return null;
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Visa types we handle</p>
        <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">
          Choose a starting point for {destination.name}.
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {validVisaTypes.map((visaType) => {
            const { icon: Icon, description } = visaMeta[visaType];
            return (
              <Card
                key={visaType}
                className="group flex flex-col justify-between gap-0 border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-float"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-surface-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {destination.region}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-h3 font-semibold text-heading">
                    {destinationVisaLabels[visaType]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">{description}</p>
                </div>
                <Link
                  href={bookingHref(destination.name, visaType)}
                  className="mt-6 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-1.5 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span>Book this consultation</span>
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
