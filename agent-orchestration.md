# Agent orchestration

This repository uses a reviewable, human-governed workflow for changes to its
Playwright tests and project documentation. Agent role files are in `agents/`.
They describe responsibilities; they do not grant credentials, access to
member data, or permission to perform external side effects.

## Workflow

1. **Requirements** — the requirements agent identifies applicable CP-3
   acceptance criteria and records assumptions and out-of-scope items.
2. **Design** — the architecture and test approach are checked against the
   existing Playwright projects, page objects, and read-only constraints.
3. **Implementation** — changes remain scoped to approved requirements.
   Changes to test behavior, account access, or expected member values need
   explicit STLC approval before implementation or execution.
4. **Validation** — the test agent runs relevant safe checks and records the
   exact command, date, result, and exclusions in `docs/test-results.md`.
5. **Review** — an independent reviewer checks the diff, evidence, data
   handling, and `PR_REVIEW_CHECKLIST.md`.
6. **Release** — the release agent prepares the PR from a topic branch. A
   human verifies the final report and required gates before merging.

## Handoffs

Every agent-to-agent handoff must conform to `agent-handoff.schema.json`.
Handoffs identify the owner, objective, files, evidence, risks, and
unresolved decisions. A handoff is not an approval and cannot advance a gate
without the required human decision and evidence.

## Safety and authorization

- Never place credentials, saved browser state, member records, or report
  contents in a handoff, commit, issue, or PR description.
- Use only the configured test environment and approved account. Do not
  perform write actions against the portal.
- Do not retry failed authentication or run negative-password scenarios
  against a real account without explicit STLC approval and a dedicated
  non-production test account.
- Agents may prepare a PR but do not merge it. Merge requires a human to
  verify the release checklist, repository checks, and gates.
- If approval, credentials, or evidence is missing, record the gate as
  **blocked**; do not infer a pass.

## Gate mapping

| Gate | Decision | Minimum evidence |
| --- | --- | --- |
| 3 — STLC approval | Is the test scope, test data, and execution authorized? | Approved scope, approver, timestamp, and evidence in `docs/stlc-approval.json` |
| 4 — verification | Do the authorized checks pass? | Reproducible command and result in `docs/test-results.md`; failures and exclusions disclosed |
| 5 — release | Is the change reviewed and safe to merge? | Completed PR checklist, passing required checks, and human merge approval |

Gate state is recorded in `docs/gate-status.md`. Pending or blocked gates are
not represented as successful.
