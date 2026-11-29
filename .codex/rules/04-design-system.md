# Design system: Way2Dream (soft blue, pill-shaped, editorial)

Source of truth: this file + tokens in `app/globals.css`. No hex values or arbitrary
sizes in components. If a pattern is missing, add a token/primitive first.

## Look

Bright and trustworthy: white and soft-sky surfaces, navy headings, one royal-blue
action color, pill controls, large-radius cards, one sans family (Switzer).

## Color

| Token                     | Use                                                 |
| ------------------------- | --------------------------------------------------- |
| heading (#0B1F4B)         | headings, footer                                    |
| primary / primary-hover   | buttons, links, emphasised words                    |
| surface-soft (#EAF2FF)    | alternate sections, inner pills, selects            |
| body / border             | text, 1px borders                                   |
| brand-deep → brand-bright | the single gradient band (stats/CTA), once per page |
| accent (amber)            | rating star and small highlights only, never a CTA  |
| success / danger          | form states only                                    |

## Shape (three levels only)

| Element                                                     | Class                                                      |
| ----------------------------------------------------------- | ---------------------------------------------------------- |
| Buttons, inputs, selects, chips, badges, search/finder bars | `rounded-pill`                                             |
| Cards, panels, floating containers                          | `rounded-card`                                             |
| Images/media inside cards                                   | `rounded-media` (inner radius = card radius minus padding) |
| Textareas                                                    | `rounded-media`                                             |
| Flags, tiny tags                                            | `rounded-sm`                                               |
| Never `rounded-md/lg/xl` or `rounded-[..]`.                 |

## Typography (Switzer only)

- Headings: `font-semibold tracking-tight`; sizes `text-display` (hero), `text-h2`, `text-h3`.
- Two-tone headings: base text `text-heading`, ONE emphasised phrase via `<Highlight>`
  (primary blue, or muted for the quiet variant). Hero emphasis gets a blue underline stroke.
- Body `text-base`/`text-lg leading-relaxed text-body`. Eyebrow: `text-xs uppercase tracking-[0.16em] font-semibold`.

## Layout

- `<Section tone="default|soft|brand">` + `<Container>` only: `max-w-7xl px-4 sm:px-6 md:px-8`,
  `py-16 sm:py-20 lg:py-28`.
- Alternate default → soft → default. One brand band per page.
- `<SectionHeader eyebrow title description />`: centered, max `3xl`.
- Hero: text left, image bleeding right, `lg:min-h-[100svh]`; the Visa finder floats over its bottom edge.

## Components (reuse, never hand-roll)

Button, Eyebrow/Badge, Chip (filter + count), SearchField, Card, IconCircle, StatItem,
SectionHeader, Highlight, Section, Container, Reveal.
Every interactive element: `min-h-11`, `focus-visible:ring-2 ring-ring ring-offset-2`,
hover, disabled, loading.

## Elevation (three named shadows)

`shadow-card` (cards, hover lift of -translate-y-1), `shadow-float` (floating finder bar),
`shadow-cta` (primary button). No `shadow-xl/2xl`.

## Imagery

`next/image` with `sizes`; `priority` only on the hero image; webp; landmark composites
keep one consistent photographic style; destination cards use a fixed aspect ratio.

## Motion

Only via `<Reveal>` or `staggerChildren: 0.1`. Opacity plus y ≤ 18px, 400-550ms easeOut,
`once: true`, `useReducedMotion` disables it. Animate transform/opacity only.
Marquee pauses on hover and reduced motion.

## Trust and content

No third-party logos, numbers or testimonials unless the client confirmed them.
All facts come from `config/site.ts`. Never promise a visa outcome.

## RTL (Urdu)

Logical classes (`ms-`, `ps-`, `text-start`); directional arrows get `rtl:rotate-180`.
