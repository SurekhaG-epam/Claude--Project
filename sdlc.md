# Software development lifecycle

## Lifecycle

1. **Intake:** link the change to this repository's CP-3 scope and identify
   assumptions, data sensitivity, and external side effects.
2. **Analysis and Planning:** define the affected page objects/specs and safe verification
   commands; create schema-valid agent handoffs where responsibility changes.
3. **Approve (Gate 3):** record test scope and STLC approval before changing
   test behavior or accessing the portal. Negative-login execution requires a
   dedicated non-production account.
4. **Implement:** make the smallest change that satisfies the approved scope.
5. **Verify (Gate 4):** run appropriate non-destructive checks, record exact
   outcomes, and explicitly list exclusions.
6. **Review:** complete `PR_REVIEW_CHECKLIST.md`; reviewers check correctness,
   test evidence, and privacy.
7. **Release (Gate 5):** prepare a PR, confirm required checks and human
   release approval, then merge. Agents do not self-approve or merge.

## Phase sign-offs

Each phase (Analysis, Planning, Design, Development, Testing, Review, Deployment) has a
human sign-off in `docs/phase-signoffs.json`. Agents never write `approved`.
`hooks/before-transition.js` checks sign-offs before a phase is entered, and
`hooks/pre-merge-validation.js` checks all of them before merge. The phase
owners are listed in `agent-orchestration.md`.

## Evidence and gate states

The `docs/gate-status.md` file is the current state record. Each test run is
recorded in `docs/test-results.md`. Use only **passed**, **failed**,
**blocked**, or **not run** for check outcomes. A missing result is not a pass.

## Test data and privacy

Use environment variables for credentials and `.env` locally. Never commit
`.env`, storage state, traces, screenshots, or reports. Treat all portal
outputs as sensitive. Do not include personal or account data in test output
or external collaboration systems.
