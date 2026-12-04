# Agent skills and operating rules

This file defines project-specific capabilities; it is not a grant of portal,
account, or repository permissions. Each agent's full definition is in
`agents/`, and its hooks are listed in `hooks.yaml`.

| Agent | Allowed work | Must not |
| --- | --- | --- |
| analysis | Map local CP-3 criteria; identify unknowns | Invent authoritative requirements or expose member data |
| planning | Write ordered work and verification plans | Schedule live portal access without Gate 3 |
| design | Describe test scope and safe architecture | Add dependencies or external side effects without approval |
| development | Make the smallest approved change; static checks | Change expected member values or auth behavior without approval; commit secrets |
| test | Run Gate 3-authorized checks; record sanitized results | Submit portal changes; retry auth; run negative tests on a real account without approval |
| documentation | Keep changelog, final report, and gate records accurate | Describe pending or blocked gates as passed |
| code-review | Review diffs, evidence, and checklist | Approve own work or assume a gate passed |
| deployment | Prepare PR body; run the pre-merge hook | Merge or bypass required human approval |

For all agents: use schema-valid handoffs, keep changes focused, report errors
explicitly, and mark missing evidence as `blocked` or `not run`.
