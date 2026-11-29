- 2026-11-25: Initial audit found Prisma 8 RC with no schema/generated client while `lib/db.ts` imports `PrismaClient`; establish the schema and generation path before adding database-backed features.
- Prisma 7 runtime error from a bare client → Always configure the PostgreSQL driver adapter in `lib/db.ts` and verify a real server action path, not only TypeScript generation.
 - CI/Vercel dependency installation failed because pnpm was unpinned and Prisma CLI config required runtime `DATABASE_URL` during `prisma generate` → pin pnpm in `package.json` and use a non-secret generation fallback while keeping application runtime env validation strict.
 - Tailwind production CSS disappeared when webpack ignored a Turbopack-only loader → use the Tailwind PostCSS plugin for webpack builds and verify emitted `.next/static/css` selectors in CI/local checks.
 - CI typecheck failed because `app/layout.tsx` used Next's generated global `LayoutProps` before the build created it → use an explicit `ReactNode` children prop in root layouts.
 - CI build imported the contact route before email/Redis variables existed → provide non-secret CI build placeholders and keep real credentials in deployment environment settings.

- `.gitignore` does not remove files already tracked by Git -> audit tracked files separately and remove only demonstrably unused starter assets/components.
- 2026-11-29: A design-system refactor can preserve behavior by moving stateful map/list rendering behind one client island while keeping the section shell server-rendered.
- 2026-11-29: Next 16 local Windows builds can fail before application validation when checkout path casing differs and a parent package-lock is discovered; verify the same build in Linux CI before changing application code.
