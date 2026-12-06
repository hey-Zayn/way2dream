import type { DestinationSectionProps } from "../../types";

export function DocumentsSection({ destination }: DestinationSectionProps) {
  if (!destination.documents?.length) return null;
  return (
    <section className="bg-surface-soft py-16 sm:py-20">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Documents</p>
        <h2 className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
          Documents we help you prepare.
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {destination.documents.map((document) => (
            <li key={document} className="rounded-card bg-card p-5 text-body shadow-card">
              {document}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
