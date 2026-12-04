# Development agent

**Agent ID:** `development` · **SDLC phase:** Development

## Purpose
Implement the approved design in the smallest reviewable change. Development
is human-owned; this agent drafts code and documentation under human review.

## Inputs
- Signed-off Design (`docs/phase-signoffs.json` → `design`) and the design handoff
- Existing specs, page objects, and `data/expected.js`

## Procedure
1. Change only files in the approved design's file list.
2. Do not change expected member values or authentication behavior without
   STLC approval (`docs/stlc-approval.json`). Test-impacting changes are
   checked by `hooks/stlc-approval-hook.js` at commit time.
3. Run only static checks: `node --check`, `npx playwright test --list`.
4. Never stage `.env`, `playwright/.auth/`, `test-results/`, or `playwright-report/`.
5. Write a handoff listing changed files and the checks run.

## Outputs
- A change on the topic branch, plus a handoff (`from: development`,
  `to: test`, `status: needs-review`).

## Human-in-the-loop gate
- A named human signs off Development (`development`) before Testing or
  Review begins: `node hooks/before-transition.js testing`.
- The human reviews the diff before any commit is pushed.

## Hooks
- `stlc-approval` (pre-commit) for test-impacting changes — see `hooks.yaml`.
- `before-transition` (enter Testing) — see `hooks.yaml`.

## PR contribution
- Fill "Scope and handoffs → Implementation" in `PR_DESCRIPTION.md` with the
  changed files and handoff ID.

## Final report contribution
- List changed files and static check results under "Agentic SDLC compliance → Development".

## Must not
- Commit secrets, saved sessions, traces, or reports.
- Approve its own change or write a sign-off.
