# Pull request review checklist

## Scope and correctness
- [ ] The change maps to documented requirements and stays within scope.
- [ ] Page-object and Playwright project conventions are preserved.
- [ ] Test assertions use approved expected values; assumptions are identified.
- [ ] Failure states are visible and not converted into silent passes.

## Validation and governance
- [ ] Relevant commands and exact outcomes are recorded in `docs/test-results.md`.
- [ ] Gate 3 approval is present for test-impacting changes and execution.
- [ ] Gate 4 evidence is complete; skipped, blocked, and unrun tests are disclosed.
- [ ] Gate 5 is approved by a human; pending gates are not treated as passing.
- [ ] Agent handoffs conform to `agent-handoff.schema.json`.

## Phase sign-offs (human)
- [ ] `docs/phase-signoffs.json` has a human approver, ISO timestamp, and evidence for every phase.
- [ ] No agent is recorded as an approver, and no agent wrote `approved` itself.
- [ ] `node hooks/before-transition.js <phase>` passes for each phase entered.
- [ ] `node hooks/pre-merge-validation.js --pr-body PR_DESCRIPTION.md` passes.

## Privacy and security
- [ ] No credentials, tokens, browser storage, member data, traces, or reports are committed.
- [ ] Tests do not write to the portal or use an unapproved account.
- [ ] No negative authentication test was run against a real account without explicit approval.

## Release
- [ ] Required CI checks pass.
- [ ] `FINAL_REPORT.md` and `CHANGELOG.md` accurately describe the change.
- [ ] PR description includes handoffs, validation, gate states, and limitations.
- [ ] Merge is performed only after human release approval.
