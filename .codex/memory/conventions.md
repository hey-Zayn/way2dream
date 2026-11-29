# Conventions

- Use Switzer as the sole product font through the existing local font assets.
- Use `rounded-pill` for controls, `rounded-card` for panels, and `rounded-media` for media.
- Prefer existing primitives and approved libraries through small wrapper components.
- Keep section shells server-rendered; isolate hover, focus, and other state in small client leaves.
- Compose contact pages from server sections and keep form state in `features/contact/hooks/use-contact-form.ts`; FAQ interaction belongs in the accordion client leaf.
- Booking wizard UI uses a server page/sidebar plus a client FormProvider island, reducer/context step machine, per-step components, and an AbortController-backed availability hook; form data stays in memory only.
- Reusable form fields expose label, hint, error, and aria wiring through `features/booking/components/form-field.tsx`; shared shadcn primitives remain wrapped at the feature boundary.
