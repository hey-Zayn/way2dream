import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * "band"  → white pill that sits on the blue navigation band
 * "menu"  → full-width blue button inside the mobile menu
 */
export function NavbarCta({ variant = "band" }: { variant?: "band" | "menu" }) {
    if (variant === "menu") {
        return (
            <Link
                href="/book-appointment"
                className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
                Book Appointment
                <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                />
            </Link>
        );
    }

    return (
        <Link
            href="/book-appointment"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-background px-4 text-xs font-semibold text-primary shadow-md shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-5 sm:text-sm"
        >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Appointment</span>
            <ArrowRight
                aria-hidden="true"
                className="hidden size-4 transition-transform group-hover:translate-x-1 sm:block"
            />
        </Link>
    );
}