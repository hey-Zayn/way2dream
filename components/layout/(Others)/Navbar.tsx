const links = [
  ["Services", "#services"],
  ["Destinations", "#destinations"],
  ["Pricing", "#pricing"],
  ["Guides", "#guides"],
  ["FAQ", "#faq"],
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a
          href="#top"
          className="shrink-0 font-heading text-xl font-semibold tracking-tight text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Way2Dream
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+923001234567"
            className="hidden text-sm font-medium text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary xl:inline"
          >
            +92 300 1234567
          </a>
          <a
            href="#appointment"
            className="inline-flex min-h-11 items-center rounded-sm bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book Appointment
          </a>
          <details className="relative lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-sm border border-border px-3 text-sm font-semibold text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              Menu
            </summary>
            <nav
              className="absolute right-0 top-14 grid min-w-48 gap-1 rounded-sm border border-border bg-background p-2 shadow-sm"
              aria-label="Mobile navigation"
            >
              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-sm px-3 py-2 text-sm font-medium text-body hover:bg-surface-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
