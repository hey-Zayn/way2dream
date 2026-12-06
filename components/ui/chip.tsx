"use client";

import { X } from "lucide-react";
import { memo } from "react";
import { cn } from "@/lib/utils";
import type { ChipProps } from "@/features/destinations/types";

export const Chip = memo(function Chip({ value, label, selected, disabled, count, icon: Icon, onPressedChange, onRemove, removeLabel }: ChipProps) {
  return (
    <button type="button" value={value} aria-pressed={selected} aria-disabled={disabled} disabled={disabled} aria-label={removeLabel} onClick={() => (onPressedChange ? onPressedChange(value) : onRemove?.())} className={cn("inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill px-4 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", selected ? "bg-primary text-primary-foreground" : "bg-surface-soft text-heading hover:bg-primary/10", disabled && "cursor-not-allowed opacity-40")}>
      {Icon && <Icon className="size-4" aria-hidden="true" />}
      {label}
      {count !== undefined && <span className="rounded-pill bg-card/60 px-2 py-0.5 text-xs">{count}</span>}
      {onRemove && <X className="size-4" aria-hidden="true" />}
    </button>
  );
});
