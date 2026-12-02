# Agent skills and operating rules

This file defines project-specific capabilities; it is not a grant of portal,
account, or repository permissions.

| Role | Allowed work | Must not |
| --- | --- | --- |
| Requirements | Map local CP-3 criteria; identify unknowns | Invent authoritative requirements or expose member data |
| Design | Describe test scope and safe architecture | Introduce unapproved dependencies or external side effects |
| Test author | Update Playwright specs, page objects, and Gherkin within approval | Change expected member values without approval |
| Verification | Run safe, approved checks and record exact results | Retry authentication or run a negative password test against a real account |
| Reviewer | Review diffs, evidence, and checklist | Approve own work or assume a gate passed |
| Release | Prepare PR metadata and verify release evidence | Merge or bypass required human approval |

For all roles, use schema-valid handoffs, keep changes focused, report errors
explicitly, and mark missing evidence as blocked or not run.
