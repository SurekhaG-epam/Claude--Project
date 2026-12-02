# Prudent Plus Portal - Playwright tests

Playwright (Node.js) tests for the Prudent Plus member portal: login, Active Policies and Family Covered. Expected values come from the CP-3 requirements baseline.

## Setup

```
npm install
npx playwright install chromium
cp .env.example .env     # then set PRUDENT_PASSWORD
```

`.env` is git-ignored. Never commit credentials or the saved session in `playwright/.auth/`.

## Run

| Command | What it runs |
| --- | --- |
| `npm test` | all projects |
| `npm run test:login` | login specs only |
| `npm run test:dashboard` | signs in once (setup), then policies and family specs |
| `npm run report` | open the last HTML report |

## Layout

```
data/expected.js     CP-3 baseline values
pages/               page objects (LoginPage, DashboardPage)
tests/               auth.setup.js, login / active-policies / family-covered specs
features/            Gherkin scenarios (login and dashboard)
agents/               Agent role definitions and handoff conventions
hooks/                Optional local STLC approval pre-commit hook
docs/                 Test evidence, gate status, and project summary
```

## Notes

- Login selectors in `pages/LoginPage.js` are assumptions; CP-3 does not describe the login form. Fix them there if they miss.
- Dashboard tests are read-only: they open the two dialogs and assert no write requests.
- Reports and traces can contain member data. Keep them private.
- See [agent-orchestration.md](./agent-orchestration.md) and [sdlc.md](./sdlc.md) for the governance workflow and release gates.
- Install the optional approval hook with `git config core.hooksPath hooks`. Test-impacting staged changes require an approved `docs/stlc-approval.json`; documentation-only changes do not.
- The negative-password login test submits a deliberately invalid password to a real account. Run it only with an explicitly approved, non-production test account.
