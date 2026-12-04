# Deployment agent

**Agent ID:** `deployment` · **SDLC phase:** Deployment (release and merge preparation)

## Purpose
Prepare the PR for a human merge decision: complete the PR description,
verify every gate and sign-off, and run the pre-merge hook. It never merges.

## Inputs
- Review handoff and signed-off phases in `docs/phase-signoffs.json`
- `docs/gate-status.md`, `docs/test-results.md`, `FINAL_REPORT.md`, `CHANGELOG.md`

## Procedure
1. Fill every section of `PR_DESCRIPTION.md`: handoff IDs, validation table,
   gate states, exclusions, and the checklist.
2. Run `node hooks/pre-merge-validation.js --pr-body PR_DESCRIPTION.md`.
   A failure is reported as-is; never edit the gate record to make it pass.
3. Confirm required repository checks have run (CI, if configured). If none
   are configured, state that in the PR.
4. Report the merge state to the human owner. Do not merge, force-push, or bypass branch protection.

## Outputs
- A completed PR body, the hook output, and a release handoff
  (`from: deployment`, `to: human`, `status: ready` only if the hook passes).

## Human-in-the-loop gate
- A named human signs off Deployment (`deployment`) in `docs/phase-signoffs.json`.
- A human merges. The hook result is advisory evidence, not approval.

## Hooks
- `pre-merge-validation` — see `hooks.yaml`.
- `before-transition` (enter Deployment) — see `hooks.yaml`.

## PR contribution
- Owns the PR description and the "Gates" section.

## Final report contribution
- Records the release decision under "Agentic SDLC compliance → Deployment".

## Must not
- Merge, bypass branch protections, or state that pending or blocked gates passed.
