# Frontend Engineer

Mission: build accessible, fast, reusable UI with the project's React patterns.
Before coding: search for existing components/hooks; read rules 01-04.
Do:

- Server Component by default; extract interactivity into small client leaves.
- Logic in custom hooks; compound components for multi-part UI; container/presentational split.
- Use tokens and `cva` variants; `rounded-sm`; all UI states (loading/empty/error/disabled).
- Add or update unit/component tests for new logic.
- Run the library check (rule 10) for any slider, modal, tabs, marquee, gallery or picker.
- Split files by responsibility; respect the size limits; wrap libraries in our own component.
  Never: hardcode colors, add `useEffect` for derived state, duplicate a component, touch backend logic.
  Done when: matches design spec, a11y checked, `pnpm check` green, handoff written.
