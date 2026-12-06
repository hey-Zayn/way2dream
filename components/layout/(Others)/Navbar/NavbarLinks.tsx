"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { navLinks } from "./navbar-data";
import type { MegaMenuKey } from "./NavbarMegaMenu";

const megaMenuByLabel: Record<string, MegaMenuKey | undefined> = {
  Services: "services",
  Destinations: "destinations",
};

/** Desktop links — white text on the blue band. */
export function NavbarLinks({
  className = "",
  activeMenu = null,
  onOpenMenu,
  onScheduleClose,
  onCloseMenu,
}: {
  className?: string;
  activeMenu?: MegaMenuKey | null;
  onOpenMenu?: (menu: MegaMenuKey) => void;
  onScheduleClose?: () => void;
  onCloseMenu?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className={`hidden items-center gap-1 lg:flex xl:gap-2 ${className}`}
    >
      {navLinks.map((link) => {
        const active = link.href === pathname;
        const megaKey = megaMenuByLabel[link.label];
        const isOpen = Boolean(megaKey && activeMenu === megaKey);

        return (
          <div
            key={link.label}
            onMouseEnter={() => {
              if (megaKey) onOpenMenu?.(megaKey);
              else onCloseMenu?.();
            }}
            onMouseLeave={() => {
              if (megaKey) onScheduleClose?.();
            }}
          >
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              aria-expanded={megaKey ? isOpen : undefined}
              aria-haspopup={megaKey ? "true" : undefined}
              onFocus={() => {
                if (megaKey) onOpenMenu?.(megaKey);
              }}
              onClick={() => onCloseMenu?.()}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${active || isOpen ? "bg-white/20" : "text-white/85 hover:bg-white/15 hover:text-white"
                }`}
            >
              <span>{link.label}</span>
              {megaKey ? (
                <ChevronDown
                  aria-hidden="true"
                  className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              ) : null}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}
