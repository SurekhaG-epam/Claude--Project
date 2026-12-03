# Requirements baseline

## Source and confidence

The executable expected values in `data/expected.js` are the local CP-3
baseline. The original Jira ticket and upstream `requirements.md` cited in
`docs/confluence-summary.md` are not present in this repository. Therefore,
this document records the locally available scope and labels unverified
assumptions; it does not claim to replace the authoritative product
requirements.

## In scope

- **FR-1 — Active Policies:** show five coverages across three policy groups
  and display each coverage under its expected group.
- **FR-2 — Family Covered:** show `Self + 1 Member(s)`, two covered people,
  and the five expected self coverages.
- **FR-3 — Benefits:** Gherkin scenarios specify the approved sum-insured and
  premium values. No automated Playwright benefits spec is currently present.
- **Read-only behavior:** dashboard detail checks must not submit changes or
  issue write requests.

## Assumptions and limitations

- Login selectors and login behavior are assumptions; login is not specified
  by the available CP-3 baseline.
- Expected member names and coverage values are sensitive and must not be
  copied into public reports, PR comments, or agent handoffs.
- FR-4 quick actions and benefits automation are outside current executable
  coverage.
- Any change to accounts, credentials, expected values, or authentication
  behavior requires explicit STLC approval and a suitable test account.
