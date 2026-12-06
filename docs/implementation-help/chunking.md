# Delivery slicing and sequencing

This is a delivery method, not an amendment to the approved target design. Reconcile the proposed sequence below with section 14 and get the revised plan approved. Use the plan's actual milestone IDs, not the illustrative labels in this guide.

## The unit of work

- **Milestone:** a coherent demonstrable capability with an explicit exit gate. One invocation of `ship-build-plan` targets one milestone.
- **Slice / PR-sized unit:** independently testable, integrated change delivering an observable result or proving a necessary assumption. Each slice has a unique stable ID (e.g. M2-S03), dependencies, allowed paths/contracts, acceptance tests and evidence.
- **Task:** small implementation or verification activity inside a slice, not a second planning phase. Delegate when bounded enough to give a sub-agent exact ownership and a testable output.

Do not split merely by layer (all Snowflake SQL, all dbt, all UI). Start from a real analytical question, then implement the minimum contracts needed end to end. A prerequisite-only slice is legitimate when it proves feasibility or protects evidence. An incomplete slice must not be presented as operational capability.

## Proposed delivery order to approve

| Stage (illustrative) | Demonstrable outcome | Key acceptance / boundary |
|---|---|---|
| A — M0 feasibility | Approved runtime, source contract, scoped golden evidence | Dependency/SSO checks; read-only metadata verification; immutability or mutation-detection contract; scope and backup decisions; no broad extracts |
| B — First DES vertical slice | One agreed date × product, both sides, real-data reconciliation and source drill | Minimal correct ledger/identity/landing; extraction equivalence; pure DES calculation; row and amount tie-out; exact drill; same inputs do not duplicate results. Partial scope is explicit, not sign-off evidence. |
| C — DES change intelligence | Historical restatement visible in Pulse and Explore | Repeat/no-change, same-ID mutation per contract, stability, withdrawal, stale state, committed visibility and historical checkpoint tests; real old/new version example |
| D — First reusable monitor | CDX opposite-sign and near-inversion measures with affected-population drill and basic finding association | Eligible population, ratio/magnitude, unknown/one-sided separation; raw outcomes independent of findings; read-only registry until cutover |
| E — DES completeness | Steps, remaining checks, causes, coverage, readiness, evidence and fix assessment | All applicable DES parity, independent analytical correctness, regressions, browser workflows and approved differences; operational gate and explicit analyst cutover |
| F — CES vertical slice then completeness | Canonical matcher, issuer coverage, population churn and CES-F002 reconstruction | Effective-dated matching, ambiguity/no fan-out, L0–L6, attribution, mapped tests or clearly Not mapped; parity and analyst cutover |
| G — Remaining approved capabilities | Additional monitors, assessments, operations and investigation polish | Deliver only outstanding approved features; avoid scope expansion; future risk engines are separately planned |

Map this to the approved M0–M5 design rather than creating two competing plans. Bring the first real-data DES drill and first useful monitor forward. Use the existing `uat-hub` as primary operational fallback until each engine's gate. Retain the original milestone acceptance cases and track moved capabilities by explicit IDs.

## How to write a slice

A good slice: “For one approved DES date/product, land both frozen extracts, reproduce the product and key comparisons, store versioned evidence and open the source drill. Prove row conservation and repeat-run identity.”

A poor slice: “Implement the entire data architecture and all marts.” It has no bounded analytical demonstration and hides integration risk.

For each slice:

1. State the analyst question and what is demonstrable at its end; specify engine, grain, side and scope. Identify what's intentionally absent.
2. Cite exact design sections and approved amendment IDs; identify reference code, query templates and tests to port. Include known deviations and pending assumptions.
3. Define interface inputs/outputs, ownership, dependencies, and which files the agent may modify. Include any fixture/oracle preparation before dependent implementation.
4. Specify executable assertions with expected results, negative cases, regression commands and browser steps. Use actual verified commands or mark command discovery as a prerequisite; never invent pass evidence.
5. Set an acceptance gate, stop conditions and rollback path. Record performance only against representative scope; no silent lowering of budgets.

## Parallelism and integration

Parent agent owns the contract and milestone. Delegate independent read-only discovery or review in parallel. Parallel writers require disjoint ownership, separate approved worktrees or equivalent isolation, and a fixed contract/base revision. If they share schemas, result identity, ledger migrations, SQL macros, registries, routing or global frontend state, serialise them. Never let two agents run live extraction, warehouse or registry mutations against the same data directory. Use synthetic fixtures for parallel workers.

Integrate one slice at a time in dependency order. Parent reviews actual diff, runs integration tests in the approved environment, resolves merge conflicts without rewriting semantics and records evidence before marking accepted. If isolation is unavailable, work serially. Do not spawn a large team for a small task.

## Acceptance layers

| Layer | Evidence |
|---|---|
| Feasibility | Runtime, dependencies, permissions, source assumptions, query profiles, approved data location |
| Unit / analytical | Hand-verified calculations, missing/zero/duplicate/ambiguous cases, grain and conservation |
| Temporal / integration | Stable landing, historical revisions, result identity, failed builds, reproducibility and interrupted-job retry |
| Real-data / parity | Same frozen source inputs, old vs new output comparison at agreed grains, approved differences only |
| API / browser | Count-to-drill tie-out, context restoration, stale/partial states, same-state results, keyboard and actual workflow |
| Operational | Approved backup/restore, performance budgets, no secrets, actual analyst approval for cutover |

Not all layers apply to every slice. Explicitly mark not applicable with reason. Unexecuted applicable acceptance is pending, not passed. A milestone may have a verified implementation-ready exit distinct from analyst approval; it must not be called accepted until its required gates are met.
