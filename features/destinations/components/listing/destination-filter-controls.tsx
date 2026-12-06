"use client";

import { RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  destinationRegions,
  destinationVisaTypes,
  type DestinationFilterControlsProps,
  type DestinationVisaType,
} from "../../types";

const visaLabels: Record<DestinationVisaType, string> = {
  study: "Study",
  work: "Work",
  visit: "Visit",
  business: "Business",
  family: "Family",
};

export function DestinationFilterControls({
  query,
  region,
  visaType,
  sort,
  hasFilters,
  onUpdate,
  onClear,
}: DestinationFilterControlsProps) {
  return (
    <div className="rounded-card bg-card p-4 shadow-card sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search destinations</span>
          <Search
            className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-body"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => onUpdate("q", event.target.value)}
            placeholder="Search by country, region or visa type"
            className="ps-11"
          />
        </label>
        <Select value={sort} onValueChange={(value) => onUpdate("sort", value)}>
          <SelectTrigger aria-label="Sort destinations">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Popular first</SelectItem>
            <SelectItem value="name">A to Z</SelectItem>
          </SelectContent>
        </Select>
        {hasFilters && (
          <Button type="button" variant="ghost" onClick={onClear}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Clear filters
          </Button>
        )}
      </div>
      <div className="mt-5 flex gap-2 overflow-x-auto pb-1" aria-label="Filter by region">
        {destinationRegions.map((item) => (
          <Button
            key={item}
            type="button"
            size="sm"
            variant={region === item ? "primary" : "secondary"}
            onClick={() => onUpdate("region", region === item ? "" : item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Filter by visa type">
        {destinationVisaTypes.map((item) => (
          <Button
            key={item}
            type="button"
            size="sm"
            variant={visaType === item ? "primary" : "secondary"}
            onClick={() => onUpdate("type", visaType === item ? "" : item)}
          >
            {visaLabels[item]}
          </Button>
        ))}
      </div>
    </div>
  );
}
