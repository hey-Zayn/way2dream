import type { DestinationSectionProps } from "../../types";

export function ProcessSection({ destination }: DestinationSectionProps) {
  if (!destination.process?.length) return null;
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our process</p>
        <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
          A clearer path from profile to preparation.
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {destination.process.map((step, index) => (
            <li key={step.title} className="rounded-card border border-border bg-card p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">0{index + 1}</span>
              <h3 className="mt-4 font-heading text-h3 font-semibold text-heading">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
