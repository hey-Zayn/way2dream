import { CheckCircle2 } from "lucide-react";
import { destinationVisaLabels, type DestinationSectionProps } from "../../types";

export function RequirementsSection({ destination }: DestinationSectionProps) {
  const requirements = destination.requirements?.filter((item) => item.visaType in destinationVisaLabels) ?? [];
  if (!requirements.length) return null;
  const gridCols = requirements.length === 1 ? "lg:grid-cols-1 max-w-3xl" : "lg:grid-cols-2";

  return (
    <section className="bg-surface-soft py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Requirements</p>
        <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">
          Prepare around your visa purpose.
        </h2>
        <div className={`mt-8 grid gap-6 ${gridCols}`}>
          {requirements.map((item) => (
            <div key={item.visaType} className="rounded-card border border-border/70 bg-card p-6 shadow-card sm:p-8">
              <span className="inline-flex rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {destination.name}
              </span>
              <h3 className="mt-3 font-heading text-h3 font-semibold text-heading">
                {destinationVisaLabels[item.visaType]}
              </h3>
              {item.intro ? <p className="mt-2.5 text-sm leading-relaxed text-body">{item.intro}</p> : null}
              <ul className="mt-6 space-y-3.5">
                {item.items.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-3 text-sm leading-relaxed text-body">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
