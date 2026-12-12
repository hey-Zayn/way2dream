import type { DestinationSectionProps } from "../../types";

export function ProcessSection({ destination }: DestinationSectionProps) {
  if (!destination.process?.length) return null;
  const gridCols = destination.process.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our process</p>
        <h2 className="mt-3 font-heading text-h2 font-semibold tracking-tight text-heading">
          A clearer path from profile to preparation.
        </h2>
        <ol className={`mt-8 grid gap-5 ${gridCols}`}>
          {destination.process.map((step, index) => (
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
  );
}
