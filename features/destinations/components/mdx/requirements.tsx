import type { MdxRequirementsProps } from "../../types";

export function Requirements({ items, intro }: MdxRequirementsProps) {
  return (
    <div className="my-6">
      {intro && <p className="mb-3 text-body">{intro}</p>}
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="rounded-card border border-border bg-card p-4 text-body">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
