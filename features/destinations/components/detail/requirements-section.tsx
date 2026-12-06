import { destinationVisaLabels } from "../../types";
import type { DestinationSectionProps } from "../../types";

export function RequirementsSection({ destination }: DestinationSectionProps) {
  if (!destination.requirements?.length) return null;
  return (
    <section className="bg-surface-soft py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Requirements</p>
        <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
          Prepare around your visa purpose.
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {destination.requirements.map((item) => (
            <div key={item.visaType} className="rounded-card bg-card p-6 shadow-card">
              <h3 className="font-heading text-h3 font-semibold text-heading">
                {destinationVisaLabels[item.visaType]}
              </h3>
              {item.intro && <p className="mt-3 text-body">{item.intro}</p>}
              <ul className="mt-5 space-y-3">
                {item.items.map((requirement) => (
                  <li key={requirement} className="border-s border-primary/30 ps-4 text-body">
                    {requirement}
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
