"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { NavbarCta } from "./NavbarCta";
import { navLinks } from "./navbar-data";

export function NavbarMobileMenu({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const reduceMotion = useReducedMotion();

    return (
        <AnimatePresence initial={false}>
            {open ? (
                <motion.div
                    id="mobile-navigation"
                    key="mobile-navigation-panel"
                    initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                    className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-border bg-background px-4 pb-5 pt-3 shadow-lg sm:px-6 lg:hidden"
                >
                    <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={onClose}
                                className="group flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium text-heading transition-colors hover:bg-surface-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                {link.label}
                                <ChevronRight
                                    aria-hidden="true"
                                    className="size-4 text-body transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                                />
                            </Link>
                        ))}
                    </nav>

                    <div className="mx-auto mt-4 grid max-w-7xl gap-2 border-t border-border/70 pt-4 text-sm text-body">
                        <a
                            href={siteConfig.phoneHref}
                            className="inline-flex min-h-10 items-center gap-3 rounded-lg px-1 hover:text-primary"
                        >
                            <Phone aria-hidden="true" className="size-4 text-primary" />
                            {siteConfig.phone}
                        </a>
                        <a
                            href={`mailto:${siteConfig.email}`}
                            className="inline-flex min-h-10 items-center gap-3 rounded-lg px-1 hover:text-primary"
                        >
                            <Mail aria-hidden="true" className="size-4 text-primary" />
                            {siteConfig.email}
                        </a>
                    </div>

                    <div className="mx-auto mt-4 max-w-7xl">
                        <NavbarCta variant="menu" />
                    </div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
