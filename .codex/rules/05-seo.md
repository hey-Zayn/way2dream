# SEO
- Every page exports `generateMetadata` (title ≤ 60, description ≤ 155, canonical, OG, Twitter).
- One `<h1>` per page; logical heading order; descriptive link text; image `alt` always.
- JSON-LD: Organization + LocalBusiness (site-wide), FAQPage, Service, Article, BreadcrumbList.
- Country pages: `/visas/[country]` and `/visas/[country]/[type]` via `generateStaticParams`.
- `sitemap.ts` and `robots.ts` generated; `noindex` on `/admin`, thank-you and booking-success pages.
- hreflang for EN/UR. Clean, lowercase, hyphenated URLs; 301 on slug changes.
- Internal linking: each guide links to its country page and the booking CTA.
- Core Web Vitals are an SEO requirement (see 03-performance).