# Feature loop
1. Team Lead: create `.codex/tasks/active/<id>-<slug>.md` from the task brief template.
2. Design Engineer: UI spec (if UI work). Skip for pure backend.
3. Builder (Frontend/Backend): search for reusable code, implement, run `pnpm check`.
   Self-check loop: max 5 iterations. If still red, stop and report the blocker.
4. Review gate, in order: Code Reviewer → SEO (pages) → Security (forms/endpoints/uploads) → QA.
   Each reviewer returns a verdict; reviewers do not edit code.
5. Fix loop: builder addresses numbered findings only (no new scope). Max 3 rounds,
   then ESCALATE: summarise the disagreement and options for the human.
6. Memory update (see memory rules). Move task file to `done/`.
7. Team Lead sign-off: APPROVED.

## Loop guardrails
- Every loop has a max iteration count and an exit condition.
- Same failure twice → change approach, don't repeat.
- Stop and ask the human on: ambiguous requirements, new dependency, schema change,
  security-critical decision, or anything that contradicts a rule.