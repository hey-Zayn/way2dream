# Visa Consultant Website: Agent Instructions

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui + Prisma/PostgreSQL.
Blue professional theme (Switzer font, pill controls, soft-sky surfaces). Product: visa
consultancy site with 3 service plans, a contact form, and a multi-step Book Appointment form.

## Start of every task (mandatory)

1. Read `.codex/memory/MEMORY.md`, then any memory file it links that relates to the task.
2. Read `.codex/rules/00-core.md` and the rule files relevant to the task (see table).
3. Pick a role from `.codex/roles/README.md` and read that role file.
4. Run the library check (`.codex/rules/10-libraries-and-structure.md`) before writing any UI behavior.
5. Follow the matching workflow in `.codex/workflows/`.

## Which rules to read

| Touching…                                       | Read               |
| ----------------------------------------------- | ------------------ |
| any component                                   | 01, 02, 03, 04, 10 |
| new UI behavior (slider, modal, tabs, marquee…) | 10                 |
| adding a dependency                             | 10                 |
| pages / metadata                                | 05                 |
| forms, DB, server actions                       | 06, 07             |
| tests                                           | 08                 |
| commits / PRs                                   | 09                 |

## Commands

- `pnpm dev` | `pnpm check` (lint + typecheck + test + build) | `pnpm test:e2e`
- Never claim "done" until `pnpm check` passes.

## Hard rules (never break)

- Server Components by default; `'use client'` only on the smallest leaf.
- No hardcoded colors, sizes or radii. Use tokens: `rounded-pill` (buttons, inputs, chips),
  `rounded-card` (cards), `rounded-media` (images). Read `04-design-system.md` before any UI work.
- Never write a feature or section in one big file. One component per file, split markup,
  hooks, data, types and schemas into separate files (limits in rule 10).
- Don't build from scratch what a maintained library already solves (carousels/sliders, galleries,
  marquees, accordions, tabs, dialogs, tooltips, selects, date pickers, toasts, tables, charts).
  Order: shadcn/ui → Radix → approved library (rule 10) → propose a new library → custom code last.
- Use libraries only through our own small wrapper component (e.g. `ImageCarousel`), never import
  them directly in pages or sections.
- One library per job (icons = `lucide-react` only; HTTP = `fetch`). A new dependency needs a
  note in `.codex/memory/decisions.md` first.
- Validate every input with Zod on the server. Never trust the client.
- Never log or commit secrets, CNIC, passport numbers or any PII.
- Reuse before you write: search `components/`, `features/`, `hooks/`, `lib/` first.
  Use `Button`, `Section`, `SectionHeader`, `Card`; never hand-roll them.
- Do not change existing store/state logic unless the task says so.
- Stay in scope. Note extra ideas in the handoff; don't implement them.

## Roles

Act as one role at a time. State it at the top of your reply: `ROLE: Frontend Engineer`.
Hand off with `.codex/templates/handoff.md`. Registry: `.codex/roles/README.md`.

## Auto memorization (end of every task)

Update `.codex/memory/` per `.codex/memory/MEMORY.md` rules before finishing.

## Definition of done

Acceptance criteria met, `pnpm check` green, review loop passed, memory updated,
task file moved to `.codex/tasks/done/`. No file over the size limits, and no hand-rolled
widget where a library exists.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
