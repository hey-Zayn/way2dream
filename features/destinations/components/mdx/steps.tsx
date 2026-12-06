import type { MdxStepsProps } from "../../types";

export function Steps({ items }: MdxStepsProps) {
  return (
    <ol className="my-6 grid gap-4 sm:grid-cols-2">
      {items.map((item, index) => (
        <li key={item.title} className="rounded-card bg-surface-soft p-5">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Step {index + 1}</span>
          <h3 className="mt-2 font-heading text-h3 font-semibold text-heading">{item.title}</h3>
          <p className="mt-2 text-body">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
