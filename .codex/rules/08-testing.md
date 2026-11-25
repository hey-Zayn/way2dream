# Testing
- Unit (Vitest): schemas, utils, hooks. Component tests (RTL): behavior, not implementation.
- E2E (Playwright): contact form, full booking flow, language switch, admin login.
- Bug fix = failing test first, then fix.
- Coverage target: 80% on `features/*/schemas|actions|hooks`.
- Accessibility: axe checks in Playwright on key pages.