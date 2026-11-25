
# Release loop
Team Lead freezes scope → QA full e2e + a11y → SEO audit (Lighthouse, schema, sitemap) →
Security audit (headers, deps, secrets, authz) → DevOps: staging deploy, migration dry run, backup,
deploy, smoke test, monitor Sentry/uptime for 24h. Rollback plan written before deploy.