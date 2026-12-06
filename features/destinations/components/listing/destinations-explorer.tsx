"use client";

import { useCallback, useRef } from "react";
import { DestinationFilterBar } from "./destination-filter-bar";
import { ActiveFilters } from "./active-filters";
import { DestinationGrid } from "./destination-grid";
import { DestinationPagination } from "./destination-pagination";
import { DestinationsEmpty } from "./destinations-empty";
import { useDestinationExplorer } from "../../hooks/use-destination-explorer";
import type { DestinationExplorerProps, DestinationRegion, DestinationVisaType } from "../../types";

export function DestinationsExplorer({ destinations }: DestinationExplorerProps) {
  const { state, dispatch, items, total, totalPages, page, counts, clear } = useDestinationExplorer(destinations);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const changePage = useCallback((nextPage: number) => {
    dispatch({ type: "SET_PAGE", value: nextPage });
    requestAnimationFrame(() => { headingRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); headingRef.current?.focus(); });
  }, [dispatch]);
  const onQueryChange = useCallback((value: string) => dispatch({ type: "SET_QUERY", value }), [dispatch]);
  const onRegionChange = useCallback((value: string) => dispatch({ type: "SET_REGION", value: value as DestinationRegion || undefined }), [dispatch]);
  const onVisaTypeChange = useCallback((value: string) => dispatch({ type: "SET_TYPE", value: value as DestinationVisaType || undefined }), [dispatch]);
  const onSortChange = useCallback((value: string) => dispatch({ type: "SET_SORT", value: value === "name" ? "name" : "popular" }), [dispatch]);
  const rangeStart = total ? (page - 1) * 12 + 1 : 0;
  const rangeEnd = Math.min(page * 12, total);
  return <div className="space-y-6">
    <DestinationFilterBar key={state.searchKey} query={state.query} region={state.region} visaType={state.visaType} sort={state.sort} counts={counts} onQueryChange={onQueryChange} onRegionChange={onRegionChange} onVisaTypeChange={onVisaTypeChange} onSortChange={onSortChange} />
    <ActiveFilters query={state.query} region={state.region} visaType={state.visaType} onClear={() => clear()} onRemoveQuery={() => clear("query")} onRemoveRegion={() => clear("region")} onRemoveVisaType={() => clear("visaType")} />
    <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-28 text-sm font-semibold text-heading outline-none" aria-live="polite">Showing {rangeStart}-{rangeEnd} of {total} {total === 1 ? "destination" : "destinations"}</h2>
    {items.length ? <><DestinationGrid destinations={items} /><DestinationPagination page={page} totalPages={totalPages} filters={state} onPageChange={changePage} /></> : <DestinationsEmpty onClear={() => clear()} />}
  </div>;
}
