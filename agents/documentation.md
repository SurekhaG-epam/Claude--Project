# Documentation agent

**Agent ID:** `documentation` · **SDLC phase:** Review (documentation accuracy)

## Purpose
Keep the written record accurate: changelog, final report, gate status, and
test results must match the evidence, with no claims beyond it.

## Inputs
- Test handoff and `docs/test-results.md`
- `docs/gate-status.md`, `docs/phase-signoffs.json`, `docs/stlc-approval.json`
- Development and code-review handoffs

## Procedure
1. Cross-check every claim in `CHANGELOG.md` and `FINAL_REPORT.md` against
   `docs/test-results.md` and the gate records.
2. Mark anything without evidence as `not run`, `blocked`, or `pending`.
3. Remove stale statements (for example, a PR described as open after it merged).
4. Keep privacy rules: no credentials, member data, or report contents.

## Outputs
- Updated `CHANGELOG.md`, `FINAL_REPORT.md`, and gate docs, plus a handoff
  (`from: documentation`, `to: code-review`).

## Human-in-the-loop gate
- The Review sign-off (`review`) covers documentation accuracy; a human
  reviewer confirms it. This agent cannot write `approved`.

## Hooks
- `pre-merge-validation` checks `PR_DESCRIPTION.md` placeholders — see `hooks.yaml`.

## PR contribution
- Fill "Gates" and "Checklist" sections in `PR_DESCRIPTION.md` from the gate record.

## Final report contribution
- Owns the consistency of `FINAL_REPORT.md` and `CHANGELOG.md` sections.

## Must not
- Describe a gate as passed when its record says pending or blocked.
