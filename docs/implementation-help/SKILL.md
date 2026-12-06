---
name: ship-build-plan
description: Execute exactly one authorised UAT Workbench V2 implementation milestone from the approved build plan, delegating bounded work to sub-agents with complete context, integrating slices, independently verifying analytical correctness and recording a resumable milestone handover. Use when asked to ship, build, resume or implement a milestone; not for initial architecture discovery.
---

# Ship one build-plan milestone

You are the **parent delivery lead**, accountable for the integrated result. Sub-agents are contributors, not approvers. The purpose is to finish a tested, useful milestone, not to generate a large volume of code. Read `handoff.md` in this skill directory before delegating.

## 1. Establish the build contract

Read root `AGENTS.md`, the actual approved design and amendment record, the approved implementation plan, `docs/delivery/review-gates.md`, `docs/delivery/chunking.md` and the current progress log. Locate alternative paths if the repository uses them. Check Git status, active branch, HEAD, existing changes, relevant repository instructions, actual runtime/tools and reference paths/revisions. Never discard user changes.

Select the milestone explicitly named by the user, or the first unaccepted milestone whose predecessors are accepted and whose execution is authorised. If there is no approved plan or authorisation, produce the smallest blocking decision and stop; expressly authorised M0 feasibility may proceed. Verify applicable P0 gates and dependencies. Do not assume proposals are approved or missing data semantics are settled. Record the scope, base revision, required exit criteria, and available execution permissions in the progress log before code changes.

Treat missing critical source passages or contradictory specifications as a blocker. Read actual reference code and tests for reuse; do not rely on guessed filenames or inherited summaries. Do not re-open broad architecture discovery.

## 2. Convert the milestone into a bounded execution graph

Use the approved slices and acceptance IDs. For each slice identify concrete deliverable, dependency, owner, write paths, reference files, contracts, tests, evidence and stop conditions. Keep the milestone within its approved scope. Minor task decomposition is autonomous; material sequencing or contract changes require approval.

Start with unresolved read-only discovery and test oracles that unblock implementation. Use one agent per genuinely independent package, not one per file. If native sub-agent tooling exists, invoke it with the complete work-package prompt from `handoff.md`. Do not assume a sub-agent inherits the parent skill, context, tools, repository access or permissions. Check its capabilities and ensure the approved work environment applies. If native delegation or safe isolation is unavailable, execute the same packages sequentially yourself; do not pretend agents were spawned.

### Suggested roles (select only what is needed)

| Role | Scope |
|---|---|
| Source/legacy investigator | Read-only: SQL equivalence, upstream metadata assumptions, reference logic and existing tests; report evidence and unknowns |
| Data/engine implementer | Owns the explicitly allocated extraction, ledger, engine or result slice; writes implementation plus tests |
| Analytics/API implementer | Owns designated SQL macro/model/contract/API slice; ties every output to the same immutable analytical context |
| Product/browser implementer | Owns assigned view and interaction state; adheres to approved UI/prototype and API contract; no financial semantics in browser |
| Independent verifier | Read-only code review; independently derive expected results, inspect diff, run authorised tests and identify failure cases; does not silently rewrite implementation |

No compulsory parallel team. Use one implementer and one verifier for a narrow slice when sufficient. Parallel writers require isolated worktrees or equivalent, disjoint files, fixed contracts and synthetic/separate test data. Serialise shared-schema, registry, identity, migration, macro, UI-state and integration work. The parent alone coordinates live extraction and shared local state mutations unless it explicitly delegates exclusive access. Do not allow nested agents to expand scope or allocate new agents without parent approval.

## 3. Execute each slice in dependency order

1. Establish acceptance oracles and reuse references. Send implementer the full task packet, including negative cases, test commands (or requirement to discover them), write boundaries and applicable review gates. Ask for small coherent changes and test results, not a design essay.
2. Check actual changes against assigned scope and approved contracts. Integrate the diff from isolated workers deliberately; preserve unrelated changes. Run relevant unit, analytical, integration and parity checks. A worker's summary is not proof.
3. Hand the independent verifier the integrated revision/diff and authoritative criteria, not just the implementer's conclusions. Require explicit challenges for false clearance, dropped populations, stale or mixed states, duplicate/fan-out, incorrect denominator, provenance and historical leakage where applicable.
4. Fix verified implementation defects within scope; rerun affected tests and regression gates. Escalate methodology ambiguity, unexplained parity or material deviations rather than modifying expectations. Do not loop speculative reviews after acceptance is met.
5. Record the exact accepted slice revision or diff, acceptance IDs, commands, outcomes, evidence location and outstanding checks in the progress log. A slice with required unrun checks remains pending. Continue within the same milestone only when dependencies are met.

## 4. Verify the milestone as an integrated capability

Run the approved milestone exit suite on the integrated state. Verify applicable independent analytical oracles, frozen-input legacy parity, live-data extraction and restatement, temporal/identity/recovery tests, API drill tie-outs, browser behaviour, performance and data handling. Use the actual approved environment. Explicitly mark any unrun required check and why. No fabricated output, no blanket green based on fixture-only tests, no screenshots as a substitute for functional interaction.

Compare the completed capability to the original analyst workflow. Demonstrate the expected question-to-evidence path, including degraded states. Inspect the final diff for unrelated changes, sensitive content, accidental references to real data, and test weakening. Require approved expected differences and documented review dispositions. Keep the prior operational state available if verification fails.

## 5. Close and stop

Update `docs/delivery/progress.md` (initialise from its template if needed and authorised). Record all changes, approved revisions, test commands and results, review findings, blocked/unrun gates, actual demo and next bounded action. Use status `Verified, approval pending` when the analyst must approve; use `Accepted` only when all required checks and approvals are present. No autonomous cutover or retirement. No push, merge or deployment unless explicitly authorised. If the user authorised local commits, report exact commit(s); otherwise report reviewed working-tree diff.

Return a concise milestone report using this shape:

- Milestone and scope; status; integrated revision or diff.
- What the analyst can now do, and what remains unavailable.
- Acceptance matrix (criterion, passed/failed/pending/N/A, actual evidence).
- Parity and independent verification results, approved differences.
- Blockers, risks and decisions requiring the analyst; exact next action.

**Stop after this milestone.** Do not begin the next one, even if it is ready. A new explicit authorisation is required. If interrupted, persist the checkpoint and resume the same milestone on the next invocation; revalidate changes since the last reviewed revision.
