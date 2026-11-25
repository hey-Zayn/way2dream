# Performance
Targets: LCP < 2.5s, INP < 200ms, CLS < 0.1, Lighthouse ≥ 95 (mobile), initial JS as small as possible.
- Server Components first; client components only for interactivity, kept as leaves.
- Static/ISR for marketing, country and blog pages (`generateStaticParams`, `revalidate`).
- Stream slow sections with `<Suspense>` + skeletons sized to avoid layout shift.
- `next/image` always: explicit width/height, `priority` only on the LCP image, `sizes` set.
- `next/font` with `display: swap`; max 2 families.
- Lazy-load below-the-fold and heavy widgets with `next/dynamic` (calendar, charts, rich editors).
- Third-party scripts via `next/script` (`lazyOnload` / `afterInteractive`); GTM only after consent.
- Memoization: measure first. Use `React.memo`/`useMemo`/`useCallback` only for proven hot paths (or rely on React Compiler if enabled).
- Lists > 100 rows virtualize (TanStack Virtual). Admin tables paginate server-side.
- Debounce search/validation inputs; avoid re-render storms with state colocation and selector-based stores.
- Fetch in parallel (`Promise.all`), never in waterfalls. Cache with tags and revalidate on mutation.
- DB: select only needed columns, index filter/sort columns, no N+1 (use `include` deliberately).
- Bundle check in CI (`@next/bundle-analyzer`); a PR adding > 20 KB gz needs justification.
- Animations: transform/opacity only; honor `prefers-reduced-motion`.