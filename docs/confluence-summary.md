# CP-3 Prudent Plus Portal - Test Automation Summary

**Date:** 2026-12-01
**Repository:** https://github.com/SurekhaG-epam/Claude--Project (local commits only; not yet pushed)
**Status:** Framework and scenarios delivered. Authenticated tests not yet executed.

## 1. Scope

Automated validation of the Prudent Plus member portal for Jira ticket CP-3:

- Login
- Active Policies breakdown
- Family Covered
- Sum Insured and Benefits (Gherkin scenarios only; no Playwright spec yet)

The Jira ticket itself was not read. Requirements were taken from the local `requirements.md` (FR-1 to FR-4, US-1 to US-4) in `PrudentEPAM_CapstoneProject`.

## 2. Deliverables

| Area | Item | State |
| --- | --- | --- |
| Gherkin | `features/CP-3-login.feature` (7 scenarios) | Written |
| Gherkin | `features/CP-3-dashboard.feature` (22 scenarios: policies, family, benefits) | Written |
| Playwright | Config with login / setup / dashboard projects | Done |
| Playwright | Page objects: `LoginPage`, `DashboardPage` | Done |
| Playwright | Specs: `login` (3), `active-policies` (4), `family-covered` (4), plus 1 auth setup | Done, 12 tests discovered |
| Docs | `README.md`, this summary | Done |

## 3. Test execution results

| Run | Result |
| --- | --- |
| Test discovery | 12 tests in 4 files |
| `dashboard is not reachable without a session` | 1 passed |
| Remaining 11 tests (sign-in, policies, family, wrong-password) | Not run: no password supplied |

No pass/fail claim can be made for the authenticated flows yet.

## 4. Expected values under test (CP-3 baseline)

- Active Policies count: 5 (3 groups, 5 coverages; the count is coverages, not groups)
- Family Covered: "Self + 1 Member(s)", with Ganamanthi Surekha and Baby of G. Surekha
- Self coverage: Group Mediclaim Policy, EPAM sponsored Group Personal Accident, EPAM sponsored Group Term Insurance, EPAM sponsored Critical Illness, EPAM Sponsored FSG Cover
- Benefits (Gherkin only): Sum Insured INR 15,00,000 and INR 10,00,000; Premium INR 58,000.00 and company contribution INR 48,000.00

## 5. Repository state

Three conventional commits on `main`, working tree clean:

- `c298ae8` chore: scaffold Playwright project for Prudent portal tests
- `e0e2b5e` test: add login, active policies and family covered specs
- `1bbed5e` docs: add Gherkin scenarios for CP-3 login and dashboard

Review found no credentials in tracked files. `.env`, saved sessions (`playwright/.auth/`), reports and traces are git-ignored.

## 6. Risks and open items

1. **Login selectors are unverified.** CP-3 does not describe the login form; `LoginPage.js` finds fields by label text. Failures at sign-in are likely to be selector issues first.
2. **Wrong-password test hits the real account.** `login.spec.js` submits a bad password for `ganamanthi_surekha@epam.com`; repeated runs could trigger an account lockout. Consider a dedicated test account or removing the test.
3. **Benefits has no Playwright coverage.** Only Gherkin exists. The capstone project already has a spec for it that could be ported.
4. **Quick actions (FR-4) are out of this repo's scope** and exist only in the older capstone project.
5. **Not pushed.** Commits are local only.
6. **`codemie --task` failed** (model `claude-sonnet-5-5[1m]` not found on `codemie-proxy`). Tests and commits were done manually instead.
7. **Reports contain member data.** Keep Playwright reports and traces private; do not attach them to Confluence or Jira.

## 7. Next steps

1. Add `PRUDENT_PASSWORD` to `.env` and run `npm test`; fix login selectors as needed.
2. Decide on a dedicated test account for negative login tests.
3. Port the benefits spec and add it to the `dashboard` project.
4. Push `main` after review.
