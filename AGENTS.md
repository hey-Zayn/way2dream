# Visa Consultant Website: Agent Instructions

Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui + Prisma/PostgreSQL.
Blue professional theme. Product: visa consultancy site with 3 service plans,
a contact form, and a multi-step Book Appointment form.

## Start of every task (mandatory)
1. Read `.codex/memory/MEMORY.md`, then any memory file it links that relates to the task.
2. Read `.codex/rules/00-core.md` and the rule files relevant to the task (see table).
3. Pick a role from `.codex/roles/README.md` and read that role file.
4. Follow the matching workflow in `.codex/workflows/`.

## Which rules to read
| Touching…                 | Read                                  |
|---------------------------|---------------------------------------|
| any component             | 01, 02, 03, 04                        |
| pages / metadata          | 05                                    |
| forms, DB, server actions | 06, 07                                |
| tests                     | 08                                    |
| commits / PRs             | 09                                    |

## Commands
- `pnpm dev` | `pnpm check` (lint + typecheck + test + build) | `pnpm test:e2e`
- Never claim "done" until `pnpm check` passes.

## Hard rules (never break)
- Server Components by default; `'use client'` only on the smallest leaf.
- No hardcoded colors, spacing or radii. Use tokens. Radius is `rounded-sm` and of the buttons use `rounded-full`.
- Validate every input with Zod on the server. Never trust the client.
- Never log or commit secrets, CNIC, passport numbers or any PII.
- Reuse before you write: search `components/`, `features/`, `hooks/`, `lib/` first.
- Do not change existing store/state logic unless the task says so.
- Stay in scope. Note extra ideas in the handoff; don't implement them.

## Roles
Act as one role at a time. State it at the top of your reply: `ROLE: Frontend Engineer`.
Hand off with `.codex/templates/handoff.md`. Registry: `.codex/roles/README.md`.

## Auto memorization (end of every task)
Update `.codex/memory/` per `.codex/memory/MEMORY.md` rules before finishing.

## Definition of done
Acceptance criteria met, `pnpm check` green, review loop passed, memory updated,
task file moved to `.codex/tasks/done/`.