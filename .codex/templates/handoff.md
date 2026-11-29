ROLE: <from> → <to>
Done: Scopes A-E implemented; reviewer fix round 1 completed. `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.
Files changed: `app/globals.css`, `StatsBar`, UI primitives, `features/landing` CountriesSection split, `eslint.config.mjs`, and memory seed files.
How to verify: Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, then `pnpm build` with documented non-secret CI placeholders. Run visual smoke checks for `/` and `/contact`.
Open issues / decisions needed: Local `pnpm build` fails in Next 16.4.6 Webpack's Windows `WasmHash._updateWithBuffer` under Node 22.17.0 before route validation. Re-run in Linux CI/Node 20 or approve a build-toolchain change before marking the task done.
Ideas deferred (out of scope): Repository-wide legacy radius/hex cleanup, redesign of sections other than CountriesSection, and adding `country-flag-icons`.
