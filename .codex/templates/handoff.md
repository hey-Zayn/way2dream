ROLE: <from> → <to>
Status: APPROVED for code review handoff. `pnpm check` passes. Playwright is blocked only because the local Chromium executable is not installed.

Files changed: `app/contact/page.tsx`; contact section/form components, hook, FAQ data, `config/site.ts`, `components/ui/accordion.tsx`, `components/seo/json-ld.tsx`, contact Vitest tests, `tests/e2e/contact-form.spec.ts`, design rule, task brief, memory, and this handoff.

How to verify: `pnpm check` passed (ESLint, TypeScript, 6 Vitest files / 13 tests, production build). Run `pnpm exec playwright install chromium`, then `pnpm test:e2e tests/e2e/contact-form.spec.ts`; check `/contact` at 375px, 768px, and 1280px.

Visual changes: soft-sky hero with Contact us pill, highlighted h1 phrase, pill CTAs, floating contact-method cards, two-column info/form layout, pill inputs, subject chips, counter, success/error states, soft FAQ, and one brand CTA band. Existing copy and contact behavior remain intact.

Security and scope: protected contact store/API/action/route/schema/types, Prisma, and `lib/` have an empty diff. No endpoint, logging, persistence, or PII behavior changed. Honeypot and rate-limit paths remain untouched. External new-tab links use `noopener noreferrer`.

Client confirmation: phone `+92 300 1234567`, WhatsApp number/message, and office list are configuration values; offices are intentionally empty. Confirm FAQ wording. Navbar/Footer still hardcode phone/email and were intentionally not edited.

Deferred: Cloudflare Turnstile per rule 06; booking logic; office addresses/maps after confirmation; centralizing Navbar/Footer values; visual regression and axe coverage after browsers are installed.

Blocker: Playwright cannot start because the local Chromium executable is missing. The production build emitted pre-existing mixed-case workspace warnings but completed successfully.
