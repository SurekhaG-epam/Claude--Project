# PR: <short title>

## Summary
<!-- What changed and why. -->

## Scope and handoffs
- Requirements: <handoff ID or N/A>
- Design: <handoff ID or N/A>
- Implementation: <handoff ID or N/A>
- Verification: <handoff ID or N/A>
- Review: <handoff ID or N/A>

## Validation
| Command/check | Result | Evidence |
| --- | --- | --- |
| `<command>` | <pass/fail/not run> | <docs/test-results.md entry> |

## Gates
- Gate 3 — STLC approval: <state and evidence>
- Gate 4 — verification: <state and evidence>
- Gate 5 — release: <state and evidence>

## Phase sign-offs (human only)
<!-- Mirror docs/phase-signoffs.json. Agents never sign off a phase. -->
| Phase | Owner agent | Human approver | Approved at | Evidence |
| --- | --- | --- | --- | --- |
| Analysis | analysis | <name or pending> | <ISO timestamp or pending> | <link> |
| Planning | planning | <name or pending> | <ISO timestamp or pending> | <link> |
| Design | design | <name or pending> | <ISO timestamp or pending> | <link> |
| Development | development (human sign-off) | <name or pending> | <ISO timestamp or pending> | <link> |
| Testing | test | <name or pending> | <ISO timestamp or pending> | <link> |
| Review | documentation, code-review | <name or pending> | <ISO timestamp or pending> | <link> |
| Deployment | deployment | <name or pending> | <ISO timestamp or pending> | <link> |

## Risk, exclusions, and data handling
<!-- Include blocked checks and exclusions. Never include credentials, member data, or report contents. -->

## Checklist
- [ ] `PR_REVIEW_CHECKLIST.md` completed
- [ ] `FINAL_REPORT.md` updated
- [ ] No secrets, saved sessions, or generated reports are included
- [ ] `node hooks/pre-merge-validation.js --pr-body PR_DESCRIPTION.md` passes
