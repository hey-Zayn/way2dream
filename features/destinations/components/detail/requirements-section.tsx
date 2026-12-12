import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, Plane, Users } from "lucide-react";
import { bookingHref } from "../../lib/destination-href";
import { destinationVisaLabels, type DestinationSectionProps, type DestinationVisaType } from "../../types";

const routeIcons: Record<DestinationVisaType, typeof Plane> = {
  visit: Plane,
  business: Briefcase,
  family: Users,
};

export function RequirementsSection({ destination }: DestinationSectionProps) {
  const requirements = destination.requirements?.filter((item) => item.visaType in destinationVisaLabels) ?? [];
  if (!requirements.length) return null;

  const gridCols =
    requirements.length === 1
      ? "lg:grid-cols-1 max-w-3xl"
      : requirements.length === 2
        ? "lg:grid-cols-2"
        : "lg:grid-cols-3";

  return (
    <section className="bg-surface-soft py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Requirements</p>
        <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">
          Prepare around your visa purpose.
        </h2>
        <div className={`mt-8 grid gap-6 ${gridCols}`}>
          {requirements.map((item) => {
            const Icon = routeIcons[item.visaType];
            return (
              <div
                key={item.visaType}
                className="flex flex-col justify-between rounded-card border border-border/70 bg-card p-6 shadow-card sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-surface-soft text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                      {destination.name}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-h3 font-semibold text-heading">
                    {destinationVisaLabels[item.visaType]}
                  </h3>
                  {item.intro ? <p className="mt-2 text-sm leading-relaxed text-body">{item.intro}</p> : null}
                  <ul className="mt-5 space-y-3 border-t border-border/70 pt-5">
                    {item.items.map((requirement) => (
                      <li key={requirement} className="flex items-start gap-2.5 text-sm leading-relaxed text-body">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={bookingHref(destination.name, item.visaType)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  <span>Prepare {destinationVisaLabels[item.visaType]}</span>
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
