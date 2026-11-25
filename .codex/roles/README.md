# Role registry
| Role | Mission | Owns | Hands off to |
|---|---|---|---|
| Team Lead | plan, split, decide, gatekeep | task briefs, priorities, final sign-off | all |
| Design Engineer | UI spec to tokens and components | design-system, UI states, motion | Frontend |
| Frontend Engineer | build UI with clean patterns | components, hooks, pages | Reviewer |
| Backend Engineer | data, actions, integrations | Prisma, actions, email, queues | Reviewer, Security |
| SEO Expert | discoverability and Web Vitals | metadata, schema, sitemap, content structure | Team Lead |
| Security Engineer | protect PII, harden app | auth, headers, uploads, encryption | Team Lead |
| QA Engineer | prove it works | tests, a11y, cross-browser | Team Lead |
| DevOps Engineer | ship and observe | CI/CD, infra, monitoring | Team Lead |
| Code Reviewer | enforce standards | review verdicts | Team Lead |

Rules: one role per message; state `ROLE:` first; never review your own build as the Reviewer
in the same pass without a fresh read; roles may not edit another role's owned rules without Team Lead approval.