# Tech phase: system design lenses

Think like the person who will be paged at 2am for this feature. Go through every lens.
When a lens doesn't apply, write a one-line "not relevant because…" rather than skipping
it silently. A silent skip is where problems hide.

## Diagrams (Mermaid, in `tech.diagrams`)
Always:
- a **sequence diagram** of the main flow (UI → API → DB → jobs)

When relevant:
- a **state diagram** for changing statuses
- a **component / data-flow diagram** showing what is new and what is touched
- an **ER diff** if the schema changes

Keep each diagram small enough to read. Two clear diagrams beat one giant one.

## Lenses (one entry each in `tech.lenses`)
- **Source of truth:** where each value is computed and stored. Is anything computed in
  two places that could disagree?
- **Frontend:**
  - components, new vs shared (shared needs approval)
  - state, routing
  - re-render cost: timers, lists
  - accessibility (never colour alone), i18n/RTL, responsive layout
- **Backend:**
  - endpoints, validation
  - where business logic lives
  - jobs/cron and their timing, idempotency
- **Data / DB:**
  - schema changes, migration and backfill of old rows
  - indexes for new queries
  - reporting needs, retention
- **API contract:**
  - exact types and nullability
  - backward compatibility with old clients
  - a mock so the frontend can start now
- **DevOps / CI:**
  - env vars, feature flags
  - migration order in the deploy
  - CI labels and required checks
- **Performance:**
  - hot paths, N+1 queries
  - polling vs push, payload size, ticking clocks
- **Cost:** extra infra, third-party or AI calls, storage growth.
- **Security / privacy:**
  - PII and sensitive data (health, finance)
  - role checks on server *and* client
  - audit trail
- **Observability:**
  - what to log
  - how you would debug a wrong value in production
- **Rollout:**
  - feature flag or not
  - is the deploy safe in either order (frontend/backend)
  - rollback plan
- **Testing:**
  - unit / integration / e2e split
  - test data, and the scenario from the ticket

## Decisions (`tech.decisions`, ADR-lite)
For each non-obvious choice record:
- context
- 2 options with their trade-offs
- the decision
- why
- consequences

**Deep mode:** do this for every key decision. **Sprint mode:** only for the risky ones.

## Output of the phase
- **Summary:** what changes, in 5 lines.
- **Diagrams.**
- **Lens verdicts.**
- **API contract.** Write it as a code block the backend owner can approve.
- **Decisions.**
- **Risks.**
- **The message to the backend owner** proposing the contract.
