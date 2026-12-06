import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Pagination({ className, ...props }: ComponentProps<"nav">) { return <nav aria-label="pagination" className={cn("mx-auto flex w-full justify-center", className)} {...props} />; }
export function PaginationContent({ className, ...props }: ComponentProps<"ul">) { return <ul className={cn("flex items-center gap-1", className)} {...props} />; }
export function PaginationItem(props: ComponentProps<"li">) { return <li {...props} />; }
export function PaginationLink({ className, isActive, ...props }: ComponentProps<typeof Link> & { isActive?: boolean }) { return <Link aria-current={isActive ? "page" : undefined} className={cn("inline-flex min-h-11 min-w-11 items-center justify-center rounded-pill px-3 text-sm font-semibold text-heading outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", isActive && "bg-primary text-primary-foreground", className)} {...props} />; }
export function PaginationPrevious({ ...props }: ComponentProps<typeof Link>) { return <PaginationLink {...props}><span aria-hidden="true">←</span><span className="sr-only">Previous page</span></PaginationLink>; }
export function PaginationNext({ ...props }: ComponentProps<typeof Link>) { return <PaginationLink {...props}><span className="sr-only">Next page</span><span aria-hidden="true">→</span></PaginationLink>; }
export function PaginationEllipsis() { return <span className="inline-flex min-h-11 min-w-11 items-center justify-center text-body" aria-hidden="true">…</span>; }
