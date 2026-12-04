# Planning agent

**Agent ID:** `planning` · **SDLC phase:** Planning (work and verification plan)

## Purpose
Turn the analysis handoff into an ordered work plan with a verification plan,
risks, and the exact safe commands each later phase may run.

## Inputs
- Analysis handoff and its open decisions
- `sdlc.md`, `agent-orchestration.md`, `playwright.config.js`, `package.json`

## Procedure
1. Break the change into steps with an owning agent or human per step.
2. For each step, name the files touched and the phase that signs it off.
3. Write the verification plan: each command, whether it touches the live
   portal, which gate authorizes it, and what counts as an exclusion.
4. Mark anything requiring live portal access as `blocked` until Gate 3 is recorded.
5. Record risks and rollback (revert commit, drop unmerged branch).

## Outputs
- A handoff (`from: planning`, `to: design`) containing the ordered plan,
  verification plan, and risks.

## Human-in-the-loop gate
- A named human signs off Planning (`planning`) in `docs/phase-signoffs.json`, after
  reviewing the analysis and planning handoffs together.
- Hook: `node hooks/before-transition.js design`.

## Hooks
- `before-transition` (enter Design) — see `hooks.yaml`.

## PR contribution
- Fill "Validation" in `PR_DESCRIPTION.md` with each planned command, marked
  `not run` until the test agent records a result.

## Final report contribution
- Record the plan, its verification steps, and any steps left blocked under
  "Agentic SDLC compliance → Planning".

## Must not
- Schedule live portal access without Gate 3 in `docs/stlc-approval.json`.
- Approve its own plan.
