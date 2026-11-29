import Link from "next/link";

const sectionLinks = [
  ["Services", "#services"],
  ["Why choose us", "#why-choose-us"],
  ["How it works", "#how-it-works"],
  ["Destinations", "#destinations"],
  ["Contact", "/contact"],
] as const;

export function Footer() {
  return (
    <footer className="bg-heading text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 sm:pb-10 sm:pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:gap-16">
          <div><Link href="#top" className="font-heading text-3xl font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground">Way2Dream</Link><p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/65">Profile-first visa guidance and practical preparation for your next journey.</p></div>
          <nav aria-label="Footer navigation"><h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/50">Explore</h2><ul className="mt-5 space-y-3">{sectionLinks.map(([label, href]) => <li key={href}><Link href={href} className="text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground">{label}</Link></li>)}</ul></nav>
          <div><h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/50">Contact</h2><ul className="mt-5 space-y-3 text-sm text-primary-foreground/75"><li><a href="mailto:hello@way2dream.com" className="transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground">hello@way2dream.com</a></li><li><a href="tel:+923001234567" className="transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground">+92 300 1234567</a></li><li>Mon–Sat · By appointment</li></ul></div>
        </div>
        <div className="mt-16 border-t border-primary-foreground/15 pt-6 text-xs leading-6 text-primary-foreground/50"><p>Way2Dream is an independent consultancy. Visa outcomes are decided by the relevant authorities and are never guaranteed.</p><p className="mt-2">© 2026 Way2Dream · Privacy, terms, and refund policy pages will be added before launch.</p></div>
      </div>
    </footer>
  );
}
