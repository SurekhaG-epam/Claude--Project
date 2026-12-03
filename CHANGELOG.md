# Changelog

## Unreleased

- Add agent role definitions, orchestration guidance, and a validated
  handoff-schema contract.
- Add PR templates, architecture/requirements/SDLC documentation, and agent
  operating rules.
- Add optional STLC pre-commit approval and sensitive-artifact checks.
- Add explicit gate status, test evidence, and final report records; release
  gates remain blocked pending approval and validation.
- Static checks passed; live Playwright workflows remain unrun pending STLC
  approval for access to authenticated portal data.
- Gate 3 approved for the `login` Playwright project only; 3 of 3 login tests
  passed on 2026-12-03. Dashboard and `setup` specs remain pending live
  sandbox validation.
- Gate 5 remains blocked: PR #1 was merged before Gates 4 and 5 were complete.
