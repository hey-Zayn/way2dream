"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { filterDestinations } from "../../lib/filter-destinations";
import {
  destinationRegions,
  destinationVisaTypes,
  type DestinationFiltersProps,
  type DestinationRegion,
  type DestinationSort,
  type DestinationVisaType,
} from "../../types";
import { DestinationFilterControls } from "./destination-filter-controls";
import { DestinationGrid } from "./destination-grid";

function isRegion(value: string | null): value is DestinationRegion {
  return Boolean(value && destinationRegions.includes(value as DestinationRegion));
}
function isVisaType(value: string | null): value is DestinationVisaType {
  return Boolean(value && destinationVisaTypes.includes(value as DestinationVisaType));
}

export function DestinationFilters({ destinations }: DestinationFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const regionParam = searchParams.get("region");
  const visaTypeParam = searchParams.get("type");
  const region = isRegion(regionParam) ? regionParam : undefined;
  const visaType = isVisaType(visaTypeParam) ? visaTypeParam : undefined;
  const sort = (searchParams.get("sort") === "name" ? "name" : "popular") as DestinationSort;
  const update = (key: "q" | "region" | "type" | "sort", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };
  const filtered = filterDestinations(destinations, { query, region, visaType }).sort((a, b) =>
    sort === "name"
      ? a.name.localeCompare(b.name)
      : Number(b.popular) - Number(a.popular) || a.name.localeCompare(b.name),
  );
  const hasFilters = Boolean(query || region || visaType || searchParams.get("sort"));
  return (
    <div className="space-y-8">
      <DestinationFilterControls
        query={query}
        region={region}
        visaType={visaType}
        sort={sort}
        hasFilters={hasFilters}
        onUpdate={update}
        onClear={() => router.replace(pathname, { scroll: false })}
      />
      <p className="text-sm font-semibold text-heading" aria-live="polite">
        Showing {filtered.length} destinations
      </p>
      {filtered.length ? (
        <DestinationGrid destinations={filtered} />
      ) : (
        <div className="rounded-card bg-surface-soft px-6 py-12 text-center">
          <h2 className="font-heading text-h3 font-semibold text-heading">No destinations match those filters.</h2>
          <p className="mx-auto mt-3 max-w-lg text-body">
            Try clearing a filter or contact us for help choosing your next step.
          </p>
          <Button asChild className="mt-6">
            <Link href="/contact">Contact Way2Dream</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
