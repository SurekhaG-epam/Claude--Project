# Agent definitions

The role files in this folder are the project-level operating contract for
agent-assisted work. Follow `agent-orchestration.md`, `skills.md`, the
handoff schema, and `hooks.yaml`. A role definition does not grant
credentials or approval.

| Agent | File | SDLC phase | Hooks |
| --- | --- | --- | --- |
| analysis | `analysis.md` | Analysis | before-transition |
| planning | `planning.md` | Planning | before-transition |
| design | `design.md` | Design | before-transition |
| development | `development.md` | Development | stlc-approval, before-transition |
| test | `test.md` | Testing | stlc-approval, before-transition |
| documentation | `documentation.md` | Review | pre-merge-validation |
| code-review | `code-review.md` | Review | before-transition, pre-merge-validation |
| deployment | `deployment.md` | Deployment | pre-merge-validation, before-transition |

Every agent: draft evidence only, never write `approved` in
`docs/phase-signoffs.json`, and record its PR and final-report contribution.
