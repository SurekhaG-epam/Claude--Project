# Test and validation results

**Run date:** 2026-12-03
**Scope:** Playwright `login` project against the existing Prudent Plus portal (from `.env`), plus static checks from the governance change.

## Playwright run: `login` project (executed)

Command: `npx playwright test --project=login --reporter=list` (headless, 1 worker).

| Test | Result | Duration |
| --- | --- | --- |
| Valid credentials land on the dashboard | Passed | 18.3 s |
| Invalid password is rejected and the dashboard stays hidden | Passed | 4.5 s |
| Dashboard is not reachable without a session | Passed | 1.2 s |

**Summary:** 3 passed, 0 failed, 0 skipped. Exit code 0.

**Account caution:** the invalid-password test submits a wrong password to the
configured account. It passed, but repeated failed attempts can trigger lockout.
Confirm the account is not locked before the next run.

**Test authorship:** the `login` spec and its page object were written in
Claude Code sessions (commits `e0e2b5e` and `18285ad`, each with a
`Co-Authored-By: Claude Code` trailer). The Confluence summary records that a
`codemie --task` attempt failed and the tests were written manually. No agent
definition in `agents/` is recorded as the author.

## Playwright run: not executed (pending live sandbox validation)

| Project | Specs | Status |
| --- | --- | --- |
| `setup` | `auth.setup.js` (signs in and saves session state) | Not run. Not approved; it signs in again and stores an authenticated session. |
| `dashboard` | `active-policies.spec.js` (4 tests), `family-covered.spec.js` (4 tests) | Not run. Read member/insurance data. Pending live sandbox validation. |

Static review (discovery only, `npx playwright test --list`): 12 tests in 4
files, all discovered. Discovery confirms the files load, not that the
assertions match live data.

## Static and governance checks (2026-12-02, earlier run)

| Check | Result | Notes |
| --- | --- | --- |
| `npm test -- --list` | Passed | 12 tests in 4 files; discovery only. |
| `node --check` over project JavaScript and `hooks/pre-commit` | Passed | Syntax checks passed for 9 files. |
| Parse governance JSON and verify agent-manifest references | Passed | Schema, manifest, and approval record parsed; all listed agent definitions exist. |
| STLC hook with an isolated temporary index | Passed | A staged test file was blocked while approval was pending; a staged documentation-only change was allowed. |
| Compile/build task | Not applicable | `package.json` defines no compile or build script. |

## Exclusions

- Benefits scenarios are Gherkin-only; there is no executable benefits spec.
- The dashboard specs and `setup` project are excluded from live runs until a
  sandbox or explicit approval for member-data access is recorded.

## Evidence hygiene

Record command, date, pass/fail, and relevant sanitized evidence. Do not copy
credentials, account state, member data, screenshots, traces, or report
contents into this file.
