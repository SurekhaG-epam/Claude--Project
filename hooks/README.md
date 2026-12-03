# Local hooks

The optional `pre-commit` hook prevents committing local credentials or
generated Playwright artifacts and requires a recorded STLC approval for
staged test-impacting changes.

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
