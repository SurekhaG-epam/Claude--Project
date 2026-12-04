# Local hooks

- `pre-commit` (`stlc-approval-hook.js`): blocks committing local credentials
  or generated Playwright artifacts, and requires a recorded STLC approval for
  staged test-impacting changes.
- `before-transition.js <phase>`: refuses to enter an SDLC phase unless every
  earlier phase has a valid human sign-off in `docs/phase-signoffs.json`.
  Entering `testing` also requires Gate 3.
- `pre-merge-validation.js [--pr-body <file>]`: requires every phase to be
  signed off. With `--pr-body`, also rejects template placeholders and
  unchecked checklist items.
- `governance-lib.js`: shared check. A sign-off counts only if a named human
  approver, an ISO timestamp, and evidence are present. Agent IDs and
  agent-like approver names are rejected.

Run the phase checks with:

```sh
node hooks/before-transition.js testing
node hooks/pre-merge-validation.js --pr-body PR_DESCRIPTION.md
```

Enable it with:

```sh
git config core.hooksPath hooks
```

The hook checks `docs/stlc-approval.json`. Leave the record pending until the
authorized approver records the approved scope, timestamp, and evidence.
Removing or bypassing the hook does not satisfy the repository's governance
requirements.

To run its checks directly:

```sh
node hooks/stlc-approval-hook.js
```

Documentation-only staged changes do not require STLC approval.
