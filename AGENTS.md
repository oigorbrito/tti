<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Canonical Project Governance

Before relevant repository changes, agents must read and obey the canonical documentation. `AGENTS.md` is the entrypoint and authority index; it must not duplicate the full documentation set.

Authority order:

1. `AGENTS.md`
2. `docs/AGENT_OPERATING_RULES.md`
3. `docs/DECISIONS.md`
4. `docs/PROJECT_BIBLE.md`
5. `docs/CANONICAL_PATHS.md`
6. `docs/LEGACY_REGISTER.md`
7. `docs/FEATURE_LIFECYCLE.md`
8. `docs/VERIFICATION.md`
9. `docs/AI_POLICY.md`
10. `docs/DOMAIN_GLOSSARY.md`
11. `docs/ROADMAP_PRIORITIES.md`
12. `docs/PRODUCT_PRINCIPLES.md`

Operational rules:

- The current checkout defines factual reality.
- Canonical documentation defines the approved direction.
- Divergence between checkout and documentation is debt or transition state, not automatic authorization for refactoring.
- Before creating a new capability, search for existing implementation.
- Do not create `Listing`, enum `ASSISTANT`, billing, SaaS structures, or parallel modules without an explicit decision.
- Do not expand `LEGACY`, `TRANSITIONAL`, or `PENDING` modules without a specific work unit.
- Preserve unrelated WIP. Unrelated WIP is protected state, not cleanup scope.
- Staging must be selective. Do not use `git add .`, `git add -A`, or broad equivalents when WIP exists outside the authorized unit.
- Follow `docs/VERIFICATION.md` for the applicable gates.
