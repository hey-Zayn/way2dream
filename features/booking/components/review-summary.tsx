import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReviewSummary({
  title,
  items,
  editLabel,
  onEdit,
}: {
  title: string;
  items: string[][];
  editLabel: string;
  onEdit: () => void;
}) {
  return (
    <section className="rounded-media border border-border bg-surface-soft p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-base font-semibold text-heading">{title}</h3>
        <Button type="button" variant="ghost" size="sm" aria-label={editLabel} onClick={onEdit}>
          <Pencil aria-hidden="true" /> Edit
        </Button>
      </div>
      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        {items.map(([term, detail]) => (
          <div key={term} className="min-w-0">
            <dt className="text-xs text-body">{term}</dt>
            <dd className="break-words font-medium text-heading">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
