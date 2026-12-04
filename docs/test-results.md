# Test and validation results

Scope and approval: `docs/stlc-approval.json` (approved 2026-12-04 by the human
approver for the `login`, `setup`, and read-only dashboard specs).

## Run 2 — 2026-12-04: dashboard and setup (executed)

Command: `npx playwright test --project=dashboard --reporter=list`, headless,
one worker, against the Prudent Plus portal configured in `.env`. The
`dashboard` project depends on `setup`, so `auth.setup.js` ran first and saved
session state locally to `playwright/.auth/user.json` (git-ignored).

| Project | Test | Result |
| --- | --- | --- |
| setup | Sign in and save authenticated session | Passed |
| dashboard | Active Policies: summary shows the count of five | Passed |
| dashboard | Active Policies: dialog lists the verified groups and coverages | Passed |
| dashboard | Active Policies: count equals the number of coverages, not groups | Passed |
| dashboard | Active Policies: opening the dialog is read-only | Passed |
| dashboard | Family Covered: summary shows self plus one member | Passed |
| dashboard | Family Covered: dialog shows both covered people | Passed |
| dashboard | Family Covered: self coverage lists all five coverages | Passed |
| dashboard | Family Covered: opening the dialog is read-only | Passed |

**Summary:** 9 passed, 0 failed, 0 skipped (`setup` 1, `dashboard` 8). Exit code 0.
The dashboard specs ran against live member data. Their values are not copied here.

**Sign-in count:** `setup` ran twice in this cycle, once as the dependency of
`dashboard` and once in the explicit run. Two sign-ins are recorded for the
lockout risk.

**Artifacts:** the HTML report at `playwright-report/` and the session file at
`playwright/.auth/user.json` are local and git-ignored. They may contain
member-related data. Delete them when no longer needed.

## Run 1 — 2026-12-03: login project (executed)

Command: `npx playwright test --project=login --reporter=list`, headless, one worker.

| Test | Result | Duration |
| --- | --- | --- |
| Valid credentials land on the dashboard | Passed | 18.3 s |
| Invalid password is rejected and the dashboard stays hidden | Passed | 4.5 s |
| Dashboard is not reachable without a session | Passed | 1.2 s |

**Summary:** 3 passed, 0 failed, 0 skipped. Exit code 0.

**Account caution:** the invalid-password test submits a wrong password to the
configured account. It passed, and the account was confirmed unlocked afterward.

## Combined results (authorized scope)

| Test group | Tests | Passed | Failed | Status |
| --- | --- | --- | --- | --- |
| Login (run 1) | 3 | 3 | 0 | Passed |
| Setup (run 2) | 1 | 1 | 0 | Passed |
| Active Policies (run 2) | 4 | 4 | 0 | Passed |
| Family Covered (run 2) | 4 | 4 | 0 | Passed |
| **Total** | **12** | **12** | **0** | **Passed** |

Static discovery (`npx playwright test --list`): 12 tests in 4 files. The
Gherkin benefits scenarios are not executable and are not counted.

## Test authorship

- The login, dashboard, and setup specs and the page objects were written in
  Claude Code sessions (commits `e0e2b5e`, `18285ad`, each with a
  `Co-Authored-By: Claude Code` trailer).
- The Confluence summary records that a `codemie --task` run failed, and the
  tests were then written manually. No agent in `agents/` is recorded as the author.

## Static and governance checks (2026-12-02, earlier run)

| Check | Result | Notes |
| --- | --- | --- |
| `npm test -- --list` | Passed | 12 tests in 4 files; discovery only. |
| `node --check` over project JavaScript and `hooks/pre-commit` | Passed | Syntax checks passed for 9 files. |
| Parse governance JSON and verify agent-manifest references | Passed | Schema, manifest, and approval record parsed. |
| STLC hook with an isolated temporary index | Passed | Staged test file blocked while approval was pending; documentation-only change allowed. |

## Exclusions

- Benefits scenarios are Gherkin-only; there is no executable benefits spec.
- No negative-password test was run against the dashboard or setup flow.

## Evidence hygiene

Record command, date, pass/fail, and relevant sanitized evidence. Do not copy
credentials, account state, member data, screenshots, traces, or report
contents into this file.
