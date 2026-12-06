"use client";
import { memo, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { Input } from "@/components/ui/input";
import type { DestinationSearchProps } from "../../types";
export const DestinationSearch = memo(function DestinationSearch({ query, onQueryChange }: DestinationSearchProps) {
  const [draft, setDraft] = useState(query); const inputRef = useRef<HTMLInputElement>(null); const debounced = useDebouncedValue(draft);
  useEffect(() => { if (debounced !== query) onQueryChange(debounced); }, [debounced, query, onQueryChange]);
  useEffect(() => { const listener = (event: KeyboardEvent) => { const target = event.target as HTMLElement; if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) { event.preventDefault(); inputRef.current?.focus(); } if (event.key === "Escape") setDraft(""); }; window.addEventListener("keydown", listener); return () => window.removeEventListener("keydown", listener); }, []);
  return <div className="flex min-h-14 items-center rounded-pill border border-border bg-card px-4 shadow-card"><Search className="me-3 size-5 shrink-0 text-body" aria-hidden="true" /><Input ref={inputRef} type="search" inputMode="search" enterKeyHint="search" autoComplete="off" spellCheck={false} aria-label="Search destinations" placeholder="Search by country, region or visa type" value={draft} onChange={(event) => setDraft(event.target.value)} className="min-h-11 border-0 bg-transparent px-0 text-base shadow-none focus-visible:ring-0" />{draft && <button type="button" className="ms-2 flex size-11 items-center justify-center rounded-pill text-body hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-ring" aria-label="Clear search" onClick={() => setDraft("")}><X className="size-5" aria-hidden="true" /></button>}</div>;
});
