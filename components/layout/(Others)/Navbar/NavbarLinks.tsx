"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "./navbar-data";

/** Desktop links — white text on the blue band. */
export function NavbarLinks({ className = "" }: { className?: string }) {
    const pathname = usePathname();

    return (
        <nav
            aria-label="Primary navigation"
            className={`hidden items-center gap-1 lg:flex xl:gap-2 ${className}`}
        >
            {navLinks.map((link) => {
                const active = link.href === pathname;

                return (
                    <Link
                        key={link.label}
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-full px-4 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${active ? "bg-white/20" : "text-white/85 hover:bg-white/15 hover:text-white"
                            }`}
                    >
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
}