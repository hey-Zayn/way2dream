# Architecture
- Feature-first: `src/features/<domain>/{components,hooks,actions,schemas,types}` + `index.ts` public API.
- Import from a feature only through its `index.ts`. No deep imports across features.
- `components/ui` = dumb primitives (no business logic). `components/layout` = page shell.
- `lib/` = infrastructure (db, auth, email). Never import `features/*` from `lib/`.
- Server logic lives in Server Actions / route handlers, thin, delegating to `features/*/actions` and services.
- Env access only through `lib/env.ts` (Zod-validated). Never read `process.env` elsewhere.
- Dependency direction: app → features → components/ui, lib. Never backwards.