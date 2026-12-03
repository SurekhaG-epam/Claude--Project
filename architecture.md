# Architecture

## System under test

This repository contains browser-based acceptance tests for the Prudent Plus
member portal; it does not contain the portal application or its backend.

## Test architecture

- **Playwright Test** is configured in `playwright.config.js`.
- The `login` project covers login-related checks; the `setup` project saves
  authenticated browser state; the `dashboard` project depends on setup and
  covers dashboard dialogs.
- `pages/` holds page objects, `data/expected.js` holds the CP-3 baseline,
  `tests/` holds executable specs, and `features/` holds Gherkin scenarios.
- Base and login URLs and credentials are supplied through environment
  configuration. `.env` and `playwright/.auth/` are ignored by Git.

## Boundaries

- Dashboard assertions are intended to be read-only and verify that no write
  requests are sent when opening the tested dialogs.
- Portal access is external and requires an authorized test account.
- Reports, screenshots, traces, and saved browser state may contain sensitive
  member information and must remain local/private.
- Benefits scenarios currently exist in Gherkin only; they are not executable
  Playwright coverage.
