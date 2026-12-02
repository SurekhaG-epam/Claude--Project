# Test and validation results

**Run date:** 2026-12-02
**Scope:** governance documentation, agent definitions, and STLC hook

| Check | Result | Notes |
| --- | --- | --- |
| `npm test -- --list` | Passed | Playwright discovered 12 tests in 4 files; discovery only, no browser tests executed. |
| `node --check` over project JavaScript and `hooks/pre-commit` | Passed | Syntax checks passed for 9 files. |
| Parse governance JSON and verify agent-manifest references | Passed | Schema, manifest, and approval record parsed; all listed agent definitions exist. |
| STLC hook with an isolated temporary index | Passed | A staged test file was blocked while approval was pending; a staged documentation-only change was allowed. |
| Browser test suite / portal workflows | Not run | Gate 3 approval is pending; the suite accesses a live portal and authenticated member data. |
| Compile/build task | Not applicable | `package.json` defines no compile or build script. |

## Exclusions

- The wrong-password login test is excluded because it submits an invalid
  password to a real account and may cause account lockout. Run only with an
  explicitly approved, dedicated non-production account.
- The dashboard project uses authenticated portal state and can expose member
  data in local reports. No live portal run is recorded here.
- Benefits scenarios are Gherkin-only; there is no executable benefits spec.

## Evidence hygiene

Record command, date, pass/fail, and relevant sanitized evidence. Do not copy
credentials, account state, member data, screenshots, traces, or report
contents into this file.
