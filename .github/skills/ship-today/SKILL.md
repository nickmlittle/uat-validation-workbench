---
name: ship-today
description: Execute or resume the lean UAT Hub daily delivery plan in an isolated worktree, shipping real-data DES and CES investigation improvements with minimal ceremony.
---
# Ship today

Use this skill for today's incremental `uat-hub` work, not for the old greenfield V2 build. The product direction is the actual `JHI-UAT-workbench` frontend; retain the existing financial engine. Follow applicable repo instructions and `today/guardrails.md`. If those conflict with the authorised plan, surface the specific conflict instead of overriding instructions. Do not invoke the old ship-build-plan skill.

## Start (one short pass)
Read `today/design.md`, `today/plan.md`, `today/status.md` and guardrails. Check current branch/worktree and diff. Recover the next incomplete task and confirm dev paths/ports. Never assume stable data is writable or that a worktree isolates runtime data. Confirm real inputs and safe dev setup before starting the app. If design/plan is missing, request the missing input instead of inventing a large specification. No review or re-planning ceremony.

## Build loop
1. Pick the next highest-value executable slice. Clarify implementation details locally if needed; do not reopen the design. Scope to a working capability, not a horizontal infrastructure layer.
2. Reuse existing app and actual V2 prototype components. Build the smallest change that works across the required engines. Do not rewrite matching, financial calculations or query logic unless necessary and authorised where methodology changes.
3. Run relevant existing tests and small deterministic tests for changed behaviour. For changed analytics check known expected values, same-source stable comparisons, presence/missing semantics and drill counts; report differences, do not adjust tests to hide them. Run browser smoke tests on actual dev data where possible; verify DES and CES can still be used, correct date/engine and navigation context. If a check cannot run, say so and don't claim it passed.
4. Fix material failures once, then rerun targeted checks. If optional work stalls, defer it and retain a usable app. A material correctness risk blocks the affected capability; don't display it as verified. No repeated AI review passes. Independent verification only if a concrete high-risk analytical change warrants it, targeted to the actual question.
5. Keep coherent local commits if allowed (no mandatory PR); update `today/status.md` after each working slice: ID, changes, launch command/port, real-data source/date, check evidence, remaining issues, next task. Do not publish/push/merge/promote without explicit approval. Avoid committing data, evidence or secrets.
6. Continue to the next useful slice without requesting routine acceptance. Use the user-specified session time/credit budget; if no clock/budget control is available, keep work bounded and report actual elapsed/usage only if observable. Reserve effort for final smoke checks; never burn remaining credits on optional polish or review loops. On interruption, leave usable state and a short resume point.

## Optional parallelism (not required)
Default one builder. Use at most two concurrent builders only if files, runtime outputs and dependencies are genuinely disjoint (for example, a read-only DES monitor computation and a CES coverage computation after contracts settle). Parent owns shared shell/state, common files and integration. If isolation isn't possible, run sequentially. No sub-agent chains or review-of-review. Use equivalent approved models where available; Sonnet Medium/default first, High only for a bounded hard problem. Never assume a requested model was selected.

Handoff (short, explicit):
- one task ID/outcome and why it matters today;
- relevant files/design excerpt, real data schema/grain/keys and expected behaviour;
- exact files owned, read-only dependencies, prohibited live paths, separate dev output locations;
- scope/non-goals, timebox, 1–3 acceptance checks and stop conditions;
- return changed files, commands/check results, caveats/blockers; no independent push/merge or edits to shared plan/status.

Parent inspects actual diff, integrates sequentially and runs targeted checks. Do not simply accept summaries. If native sub-agents unavailable, do the work directly.

## Stop / report
Stop only affected work for unclear financial methodology, unsafe source access, material regression or unresolved discrepancy in changed calculations. Report the concrete evidence and decision needed; continue independent work safely. Do not sacrifice correctness to fit the timebox. Finish when authorised scope/time/credits are exhausted or no safe useful work remains. Record what is actually runnable, known limitations and exact launch command. Keep original app available for live investigations; dev is not the system of record. No automatic cutover.
