# Test agent

**Agent ID:** `test` · **SDLC phase:** Testing

## Purpose
Run only the checks authorized by Gate 3, and record reproducible, sanitized
evidence. Prefer discovery, static validation, and login-only checks.

## Inputs
- Gate 3 record (`docs/stlc-approval.json`) with the approved scope
- Development handoff and the planned verification commands

## Procedure
1. Confirm Gate 3 covers each command before running it.
2. Run the authorized projects only, headless, one worker:
   `npx playwright test --project=login --reporter=list`.
3. Do not submit portal changes. Do not run negative-password tests against a
   real account unless the approved scope allows it. Do not retry failed authentication.
4. Record command, date, pass/fail, and exclusions in `docs/test-results.md`.
   Never record credentials, member data, screenshots, traces, or report contents.
5. Mark unrun checks `not run`, and blocked checks `blocked`. Never `passed`.

## Outputs
- Updated `docs/test-results.md` and a handoff (`from: test`, `to: documentation`).

## Human-in-the-loop gate
- Gate 3 must be `approved` before portal access (checked by the STLC hook).
- A named human signs off Testing (`testing`) after reviewing the results:
  `node hooks/before-transition.js review`.

## Hooks
- `stlc-approval` (pre-commit) — see `hooks.yaml`.
- `before-transition` (enter Review) — see `hooks.yaml`.

## PR contribution
- Fill "Validation" in `PR_DESCRIPTION.md` with exact outcomes and exclusions.

## Final report contribution
- Update "Test execution summary" in `FINAL_REPORT.md` and Gate 4 in `docs/gate-status.md`.

## Must not
- Run anything outside the approved scope, or record unverified results as passing.
