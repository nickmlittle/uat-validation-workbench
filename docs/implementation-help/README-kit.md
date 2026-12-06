# UAT Workbench V2 — implementation starter kit

Copy these files into the approved work repository, preserving paths (including `.github`). Review/merge any existing `AGENTS.md` rather than overwriting repository-specific instructions. This pack does not include or replace the recovered target solution design, original references, real data, or an approved build plan. It is a proposed operating framework derived from the review.

## Set up once

1. Place the approved, amended design at `docs/target-solution-design.md` (or adjust the instructions to the actual authoritative path). Preserve the review disposition in the approved amendment record; verify original recovery gaps locally.
2. Use `docs/delivery/review-gates.md` to resolve P0 conditions and map P1 items to plan slices. Authorise scoped M0 checks as needed. Use `docs/delivery/chunking.md` for sequencing.
3. Copy `docs/implementation-plan.template.md` to `docs/implementation-plan.md`. Ask your agent to populate it from the approved design and actual reference repos, verify feasibility and get your approval. Copy `docs/delivery/progress.template.md` to `docs/delivery/progress.md` when approved.
4. The project skill lives at `.github/skills/ship-build-plan/SKILL.md`, a supported GitHub Copilot CLI project skill location. Keep `handoff.md` alongside it. Verify skill discovery in your installed CLI. Other agent harnesses may require their own skill path or explicit loading; if so, point them at the same files rather than maintaining divergent versions. Native sub-agent invocation is runtime-specific; the skill instructs the parent to use available tools or work serially if unsupported.

## Suggested prompts

**Plan preparation:**

> Read AGENTS.md, the amended target solution design, review gates and delivery slicing guide. Populate docs/implementation-plan.md from its template, using actual repository references and test commands where verified. Resolve P0 conditions or identify the smallest required decisions. Map every approved capability and review amendment to a slice and acceptance gate. Bring forward the first actual DES drill and useful monitor. Do not start implementation; present the plan for approval.

**First milestone:**

> Use the ship-build-plan skill to execute M0 only, against the approved implementation plan. Delegate bounded tasks where useful, verify actual outcomes and update the progress log. Stop at the milestone exit gate. Do not push, merge or start the next milestone.

**Subsequent milestones:**

> Use ship-build-plan to execute [approved milestone ID] only. Read the progress log and confirm predecessors and required decisions are accepted. Use sub-agents with the explicit handoff contract, integrate and independently verify each slice. Stop at the milestone gate and report evidence and any decisions needed.

**Resume after a context reset:**

> Resume the currently authorised milestone using ship-build-plan. Re-read the approved plan, progress log and actual Git diff. Revalidate prior acceptance if the code has changed. Continue the next unaccepted slice only; do not start another milestone.

## Contents

- `AGENTS.md`: enduring engineering, product, analytical and security rules.
- `docs/implementation-plan.template.md`: executable plan structure and acceptance matrix.
- `docs/delivery/chunking.md`: proposed vertical slicing and integration method.
- `docs/delivery/review-gates.md`: P0/P1 review findings and disposition register.
- `docs/delivery/progress.template.md`: resumable milestone/slice ledger.
- `.github/skills/ship-build-plan/SKILL.md`: parent delivery orchestration.
- `.github/skills/ship-build-plan/handoff.md`: complete sub-agent task and return contracts.

The sequence is a proposal pending approved design/plan amendments. No skill has been executed against your work environment, and no employer permissions, dependencies, repository paths or actual test commands have been verified by this kit. Keep all project use within the approved organisation environment.
