"use client";

import { memo } from "react";
import { X } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import type { ActiveFiltersProps } from "../../types";

export const ActiveFilters = memo(function ActiveFilters({ query, region, visaType, onClear, onRemoveQuery, onRemoveRegion, onRemoveVisaType }: ActiveFiltersProps) {
  if (!query && !region && !visaType) return null;
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {query && <Chip value={query} label={`Search: ${query}`} onRemove={onRemoveQuery} removeLabel={`Remove search ${query}`} />}
      {region && <Chip value={region} label={region} onRemove={onRemoveRegion} removeLabel={`Remove filter ${region}`} />}
      {visaType && <Chip value={visaType} label={visaType} onRemove={onRemoveVisaType} removeLabel={`Remove filter ${visaType}`} />}
      <button type="button" onClick={onClear} className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-sm font-semibold text-primary outline-none hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <X className="size-4" aria-hidden="true" /> Clear all
      </button>
    </div>
  );
});
