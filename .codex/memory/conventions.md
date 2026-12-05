# Conventions

- Use Switzer as the sole product font through the existing local font assets.
- Use `rounded-pill` for controls, `rounded-card` for panels, and `rounded-media` for media.
- Prefer existing primitives and approved libraries through small wrapper components.
- Keep section shells server-rendered; isolate hover, focus, and other state in small client leaves.
- Compose contact pages from server sections and keep form state in `features/contact/hooks/use-contact-form.ts`; FAQ interaction belongs in the accordion client leaf.
- Booking wizard UI uses a server page/sidebar plus a client FormProvider island, reducer/context step machine, per-step components, and an AbortController-backed availability hook; form data stays in memory only.
- Reusable form fields expose label, hint, error, and aria wiring through `features/booking/components/form-field.tsx`; shared shadcn primitives remain wrapped at the feature boundary.
- Booking pages that receive `searchParams` under `cacheComponents` keep the page shell static and await the promise only inside a Suspense-wrapped async child with a dimension-matched skeleton.
- Booking choice groups use the shared radio-based `ChoiceCards`/`FormFieldset` pattern; form controls receive ARIA ids and descriptions through the FormField render-prop.
- Landing destination content uses a typed `visaTracks` model with a stable country slug, visa type, short copy, and destination list so sliders and booking hrefs share one source.
- Booking UI dates use local `date-fns` formatting via `toDateKey` and `formatDateLong`; never derive displayed or submitted calendar keys with UTC `toISOString`.
