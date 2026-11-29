# Testing

## Where tests live

- Unit and component tests sit next to their source: `foo.ts` → `foo.test.ts(x)`.
- E2E tests live in `tests/e2e/*.spec.ts` (Playwright). Integration tests in `tests/integration/`.
- Shared helpers: `tests/setup.ts`, `tests/mocks/`, `tests/utils/`.
- Never put tests inside `app/` route folders.

## What to test

- Always: Zod schemas, utils, custom hooks, server actions, API wrappers.
- Components with behavior: forms, filters, wizard steps (test behavior, not implementation).
- Skip: presentational sections, static data, shadcn primitives. Cover them with E2E smoke.
- E2E flows: contact form, full booking flow, language switch, admin login.

## Rules

- Bug fix = failing test first, then the fix.
- Test files may exceed 200 lines; split by `describe` when they pass ~250.
- Coverage target: 80% on `features/*/schemas|actions|hooks` and `lib/`.
- Accessibility: axe checks in Playwright on key pages.
- Vitest runs `*.test.*` only; Playwright runs `*.spec.*` only.
