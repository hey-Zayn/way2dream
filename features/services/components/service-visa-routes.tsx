import Link from "next/link";
import { ArrowUpRight, Briefcase, Check, Plane, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Highlight, SectionHeader } from "@/components/ui/section-header";
import { supportedVisaRoutes, type SupportedVisaRoute } from "../data/services-data";

const routeIcons: Record<SupportedVisaRoute["icon"], typeof Plane> = {
  visit: Plane,
  business: Briefcase,
  family: Users,
};

export function ServiceVisaRoutes() {
  return (
    <section className="bg-surface-soft py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionHeader
          eyebrow="Visa categories"
          title={
            <>
              Dedicated support for <Highlight>Visit, Business &amp; Family</Highlight> visas
            </>
          }
          description="We specialize in short-stay and family travel routes so every supporting file matches embassy expectations."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {supportedVisaRoutes.map((route) => {
            const Icon = routeIcons[route.icon];
            return (
              <Card
                key={route.visaType}
                className="group flex flex-col justify-between gap-0 border border-border/80 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-float sm:p-7"
              >
                <div>
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-h3 font-semibold text-heading">{route.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">{route.description}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-4">
                    {route.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2.5 text-sm text-heading">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-soft text-primary">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/book-appointment?visaType=${encodeURIComponent(route.visaType)}`}
                  className="mt-6 flex min-h-11 items-center justify-between rounded-pill bg-surface-soft ps-4 pe-1.5 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span>Apply for {route.title}</span>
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
