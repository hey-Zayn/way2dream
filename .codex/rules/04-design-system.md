# Design system: professional blue
Tokens live in `src/styles/tokens.css`. Never hardcode hex values in components.

| Token | Value | Use |
|---|---|---|
| --navy-900 | #0B1F4B | headings, footer, dark sections |
| --blue-600 | #1D4ED8 | primary actions, links |
| --blue-700 | #1E40AF | hover/active |
| --sky-50 | #EAF2FF | soft section backgrounds |
| --accent-500 | #F59E0B | single accent: main CTA highlights only |
| --slate-600 | #475569 | body text |
| --slate-200 | #E2E8F0 | borders |
| --white | #FFFFFF | surfaces |
| --success / --danger | #16A34A / #DC2626 | form states |

- Radius: `rounded-sm`  (cards, images). No `rounded-lg`/`xl`/`full` except avatars use `rounded-full` for buttons `rounded-sm` for inputs and `rounded-full` for inputs too.
- Spacing: 4px base scale; section padding `py-16 md:py-24`; max container 1200px.
- Type: headings serif (Fraunces/Playfair), body Inter; scale 14/16/18/24/32/48/64; line-height 1.5 body.
- Shadows: minimal; prefer 1px borders. One elevation level for cards on hover.
- One primary CTA per viewport. Accent color only on that CTA.
- Components use `cva` variants: `Button` (primary, secondary, ghost, link), sizes (sm, md, lg).
- Every interactive element: visible focus ring, hover, disabled and loading states.
- Contrast WCAG AA minimum; touch targets ≥ 44px; mobile-first breakpoints.
- Motion: 150-300ms ease-out, subtle fade/slide-up on scroll; disabled for reduced-motion.
- Copy tone: confident, plain, never guarantee visa approval.