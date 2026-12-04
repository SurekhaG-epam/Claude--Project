# Code review agent

**Agent ID:** `code-review` · **SDLC phase:** Review

## Purpose
Independently inspect the change for scope, correctness, data handling, and
evidence, and report findings with severity and file references.

## Inputs
- The PR diff, the development handoff, and the test handoff
- `PR_REVIEW_CHECKLIST.md`, `agent-handoff.schema.json`

## Procedure
1. Check the diff stays within the approved design's file list.
2. Check assertions use the approved expected values and failures are not
   converted into silent passes.
3. Check no secrets, saved sessions, traces, or reports are included.
4. Verify each handoff conforms to the schema and that no agent wrote an approval.
5. Complete each item of `PR_REVIEW_CHECKLIST.md` with evidence, or mark it open.

## Outputs
- Findings (severity, file, line, required action) and a review handoff
  (`from: code-review`, `to: deployment`, `status: needs-review` or `blocked`).

## Human-in-the-loop gate
- A named human who is not the author signs off Review (`review`) in
  `docs/phase-signoffs.json`: `node hooks/before-transition.js deployment`.

## Hooks
- `before-transition` (enter Deployment) — see `hooks.yaml`.
- `pre-merge-validation` (with `--pr-body`) — see `hooks.yaml`.

## PR contribution
- Post findings and their resolution in the PR review thread.
- Tick checklist items only with evidence.

## Final report contribution
- Summarize review findings and resolution under "Agentic SDLC compliance → Review".

## Must not
- Treat a handoff as approval, approve its own work, or mark open findings resolved.
