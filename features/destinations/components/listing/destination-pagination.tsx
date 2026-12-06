"use client";

import { memo, type MouseEvent } from "react";
import { getPageRange } from "../../lib/paginate";
import { toSearchString } from "../../lib/filter-params";
import type { DestinationPaginationProps } from "../../types";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

export const DestinationPagination = memo(function DestinationPagination({ page, totalPages, filters, onPageChange }: DestinationPaginationProps) {
  if (totalPages <= 1) return null;
  const href = (nextPage: number) => `/visas${toSearchString({ ...filters, page: nextPage })}`;
  const change = (event: MouseEvent<HTMLAnchorElement>, nextPage: number) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault(); onPageChange(nextPage);
  };
  return <Pagination aria-label="Destinations pagination" className="mt-8"><PaginationContent>
    <PaginationItem><PaginationPrevious href={href(Math.max(1, page - 1))} aria-disabled={page === 1} tabIndex={page === 1 ? -1 : undefined} onClick={(event) => change(event, page - 1)} /></PaginationItem>
    {getPageRange(page, totalPages).map((item, index) => item === "ellipsis" ? <PaginationItem key={`ellipsis-${index}`}><PaginationEllipsis /></PaginationItem> : <PaginationItem key={item}><PaginationLink href={href(item)} isActive={item === page} onClick={(event) => change(event, item)}>{item}</PaginationLink></PaginationItem>)}
    <PaginationItem><PaginationNext href={href(Math.min(totalPages, page + 1))} aria-disabled={page === totalPages} tabIndex={page === totalPages ? -1 : undefined} onClick={(event) => change(event, page + 1)} /></PaginationItem>
  </PaginationContent></Pagination>;
});
