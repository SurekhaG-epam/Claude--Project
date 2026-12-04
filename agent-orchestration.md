# Agent orchestration

This repository uses a reviewable, human-governed workflow for changes to its
Playwright tests and project documentation. Agent role files are in `agents/`.
They describe responsibilities; they do not grant credentials, access to
member data, or permission to perform external side effects.

## Workflow

1. **Analysis** — the analysis agent identifies applicable CP-3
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
6. **Deployment** — the deployment agent prepares the PR from a topic branch. A
   human verifies the final report and required gates before merging.

## Phases, sign-offs, and hooks

Each SDLC phase has one owner agent (or a human) and one human sign-off
recorded in `docs/phase-signoffs.json`. Agents draft evidence; only a named
human can set a phase to `approved`.

| Phase | Owner | Human sign-off | Enforced by |
| --- | --- | --- | --- |
| Analysis | analysis agent | Before Planning | `hooks/before-transition.js planning` |
| Planning | planning agent | Before Design | `hooks/before-transition.js design` |
| Design | design agent | Before Testing (also Gate 3) | `hooks/before-transition.js testing` |
| Development | human (agents assist under review) | Before Review | `hooks/before-transition.js review` |
| Testing | test agent | Before Review | `hooks/before-transition.js review` |
| Review | documentation, code-review agents | Before Deployment | `hooks/before-transition.js deployment` |
| Deployment | deployment agent | Before merge | `hooks/pre-merge-validation.js --pr-body PR_DESCRIPTION.md` |

`hooks/before-transition.js` refuses to enter a phase unless all earlier
phases have a valid human sign-off. Entering `testing` also needs Gate 3 in
`docs/stlc-approval.json`. `hooks/pre-merge-validation.js` requires every phase
to be signed off and the PR body to be complete. A passing hook never merges a
PR; a human still does.

Hooks are local checks. They are not enforced by GitHub unless branch
protection or CI runs them, so the human merging is responsible for running
them first.

## Hooks in detail

Four scripts enforce the workflow. Each one only checks recorded evidence; none
of them approves anything.

### 1. `hooks/stlc-approval-hook.js` — pre-commit (STLC approval)

- **When it runs:** on every `git commit`, once enabled with
  `git config core.hooksPath hooks`. It can also be run directly with
  `node hooks/stlc-approval-hook.js`, which checks what is currently staged.
- **What it blocks:**
  - Staged sensitive or generated files: `.env` and `.env.*`, `playwright/.auth/`,
    `test-results/`, `playwright-report/`, and `blob-report/`.
  - Staged test-impacting changes (`tests/`, `features/`, `pages/`, `data/`,
    `playwright.config.js`, `package.json`, `package-lock.json`,
    `.github/workflows/`) unless `docs/stlc-approval.json` has `status: "approved"`
    with a non-empty `scope`, `approver`, a full ISO-8601 `approved_at`
    timestamp (date-only is rejected), and at least one `evidence` entry.
- **What it allows:** commits that touch only documentation pass with the
  message "documentation-only change; approval check not required."
- **Who uses it:** `development` and `test`.
- **Limit:** it checks the record, not the substance of the approval. It also
  does not run on merges or on pushes. Removing or bypassing the hook does not
  satisfy governance.

### 2. `hooks/before-transition.js <phase>` — phase entry

- **When it runs:** before work begins on a phase, with the phase name as the
  argument: `analysis`, `planning`, `design`, `development`, `testing`,
  `review`, or `deployment`.
- **What it checks:** every earlier phase in the order above has a valid human
  sign-off in `docs/phase-signoffs.json`. `testing` also needs Gate 3 in
  `docs/stlc-approval.json`.
- **Result:** exit 0 with "allowed," or exit 1 naming the phases that are missing
  sign-offs. It changes no state.
- **Example:** `node hooks/before-transition.js design` fails until `analysis`
  and `planning` are signed off.
- **Who uses it:** `analysis`, `planning`, `design`, `development`, `test`,
  `code-review`, and `deployment`.

### 3. `hooks/pre-merge-validation.js [--pr-body <file>]` — before merge

- **When it runs:** before a PR is merged, run by the human merging or by CI
  if it is configured.
- **What it checks:**
  - All seven phases have a valid human sign-off.
  - With `--pr-body PR_DESCRIPTION.md`: the PR body has no unfilled template
    placeholders such as `<short title>` (HTML comments are ignored), and no
    unchecked `- [ ]` items remain.
  - A missing `--pr-body` path, or a file that does not exist, is an error.
- **Result:** exit 0 with "merge checks passed," or exit 1 listing every failure.
  It never performs the merge.
- **Who uses it:** `documentation`, `code-review`, and `deployment`.

### 4. `hooks/governance-lib.js` — shared rule

Not run directly. The three hooks above use it to decide whether a sign-off is valid.
A sign-off is valid only when all of these hold:

- `status` is `approved`.
- `approver` is a non-empty name that is not an agent ID (such as `analysis`
  or `deployment`) and does not contain the words "agent", "claude", "bot", or
  "assistant".
- `approved_at` is a full ISO-8601 datetime that parses.
- `evidence` has at least one non-empty entry.

### Current state

| Hook | Active? | Current result |
| --- | --- | --- |
| `stlc-approval` | Only after `core.hooksPath` is set | Not active; `core.hooksPath` is unset |
| `before-transition` | Yes, when run | `analysis` passes; every later phase fails (no sign-offs) |
| `pre-merge-validation` | Yes, when run | Fails (no sign-offs; template placeholders in `PR_DESCRIPTION.md`) |

None of the hooks runs automatically on GitHub. Enforcement depends on running
them locally or in CI.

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
