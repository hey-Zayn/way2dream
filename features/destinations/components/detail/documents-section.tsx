import { CheckCircle2, FileCheck2 } from "lucide-react";
import type { DestinationSectionProps } from "../../types";

export function DocumentsSection({ destination }: DestinationSectionProps) {
  if (!destination.documents?.length) return null;
  return (
    <section className="bg-surface-soft py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <span className="inline-flex rounded-pill bg-card px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-xs">
              Documents checklist
            </span>
            <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
              Documents we help you prepare.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-body sm:text-base">
              We review and organize your supporting file so every record aligns with your {destination.name} travel
              purpose before submission.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {destination.documents.map((document, index) => (
              <li
                key={document}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-card sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <FileCheck2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.14em] text-body/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <p className="font-heading text-base font-semibold leading-snug text-heading">{document}</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <CheckCircle2 className="size-3.5" aria-hidden="true" />
                    <span>Reviewed in your file</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
