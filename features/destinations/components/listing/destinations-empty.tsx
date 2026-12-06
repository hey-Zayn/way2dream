"use client";

import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DestinationsEmptyProps } from "../../types";

export function DestinationsEmpty({ onClear }: DestinationsEmptyProps) {
  return (
    <div className="rounded-card bg-surface-soft px-6 py-12 text-center" role="status">
      <SearchX className="mx-auto size-8 text-primary" aria-hidden="true" />
      <h2 className="mt-4 font-heading text-h3 font-semibold text-heading">No destinations match those filters.</h2>
      <p className="mx-auto mt-3 max-w-lg text-body">Try clearing a filter or contact us for help choosing your next step.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={onClear}>Clear filters</Button>
        <Button asChild variant="secondary"><Link href="/contact">Contact Way2Dream</Link></Button>
      </div>
    </div>
  );
}
