export type NavLink = {
    label: string;
    href: string;
};

/**
 * "/#section" links also work when you are on another page (e.g. /contact),
 * unlike a bare "#section" which only works on the home page.
 */
export const navLinks: readonly NavLink[] = [
    { label: "Services", href: "/#services" },
    { label: "Destinations", href: "/#destinations" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Contact", href: "/contact" },
];