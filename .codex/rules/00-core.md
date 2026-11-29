# Core rules

1. Clarity over cleverness. Small functions, one responsibility, descriptive names.
2. DRY after the second duplicate. Extract on the third use, not earlier.
3. TypeScript strict. No `any`; use `unknown` + narrowing or Zod inference.
4. Derive types from schemas (`z.infer`) and Prisma, never retype by hand.
5. Early returns over nested ifs. No magic numbers; put them in `config/`.
6. Every async path handles loading, empty, error and success states.
7. Accessibility is not optional: semantic HTML, labels, focus states, WCAG AA contrast.
8. Comments explain why, not what. Delete dead code.
9. Files under ~200 lines; components under ~120. Split if larger.
10. No new dependency without a note in `memory/decisions.md`.
11. No new dependency without following `10-libraries-and-structure.md`.
