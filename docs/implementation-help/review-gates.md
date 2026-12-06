# Pre-build review gates

Source: independent review of the recovered target solution design v0.1 (5 December 2026) against the project brief. These are review recommendations, not approved decisions. The design references below identify the affected original sections; update them when amendments are approved. The separate PR-level build plan and underlying repositories were not reviewed. Verify recovery markers and actual reference code in the approved environment.

## P0 — approval conditions

| ID | Risk / rationale | Required amendment / acceptance | Design refs |
|---|---|---|---|
| P0-01 | Same-ID, same-count content mutation can escape metadata probes | Establish per-dataset change-detection assurance; distinguish horizon and mutation window; test same-ID value changes and extraction races using the approved contract; expose degraded assurance | 6.2, 6.6, 7.2, 12.2 |
| P0-02 | Breaking → non-assessable may look cleared | Clearance requires current assessable alignment. Distinguish departure, unknown, stale, excluded, blocked and projected/filter clearance; update change-set conservation tests | 9.1, 9.5, 9.11, 12.4 |
| P0-03 | Observation time differs from visibility; queued checkpoints can capture another state | Atomic committed state with build ID/visibility time, bindings, tests, registry and relevant observation state; checkpoint pins viewed state; historical and drill tests reject failed/future/mixed states | 5.3, 7.5, 8.2, 8.6, 8.8 |
| P0-04 | Analytical deduplication can misattribute execution metadata; incomplete fingerprints invalidate reproducibility | Distinguish content, provenance, result and state identity; canonical null/decimal/schema/duplicate handling; full calculation dependency closure and preserved registry/code definitions; verify source version lineage | 6.4, 7.3, 8.3, 8.5, 12.1 |
| P0-05 | Four-engine intent vs two-engine initial implementation | Explicitly approve DES/CES initial scope and subsequent RiskMetrics/LiquidityMetrics releases without speculative abstractions | 1.2, 9.18, 14 |

M0 feasibility can establish the empirical answers needed for approval if authorised. Do not begin affected implementation until decisions and applicable fallbacks are approved.

## P1 — incorporate into the plan

| ID | Amendment and acceptance focus | Design refs |
|---|---|---|
| P1-01 | Early real-data DES vertical slice and early first monitor; milestone map preserves approved scope | 14 |
| P1-02 | Opposite sign ≠ near-exact inversion; eligible population, ratio distribution, one-sided counts and magnitude | 9.8, 10.2 |
| P1-03 | Type-only association ≠ explanation; residual discovery and readiness retain unexplained rows | 9.3, 9.8, 9.14 |
| P1-04 | Coverage attribution: common-population repair/deterioration, arrivals, departures, eligibility | 9.7, 9.12, 10.3 |
| P1-05 | Key-level breaking counts and gross absolute differences remain visible when product net aligns | 9.1, 9.5, 9.8 |
| P1-06 | Operational creation vs observed/validated/complete availability; no inferred manual intervention; qualify time-to-stability | 3.9, 9.15 |
| P1-07 | Independent financial oracles plus frozen-input parity and real-data source reconciliation; deliberate differences approved | 12.3, 14.1 |
| P1-08 | Distinguish test tolerances, analytical break policy and prioritisation; show provisional status and old/new impact | 9.2, 10.2, 15.3 |
| P1-09 | Functional browser tests: context, Back, stale responses, build consistency, drill tie-out, degraded states and keyboard | 12.1, 15.5 |
| P1-10 | Freeze legacy code, not operational records; explicit parity, workflow, migration, backup and analyst cutover gates | 1.3, 8.6, 14.1–14.2 |
| P1-11 | Interrupted-job recovery across object/assignment, registry/snapshot and result/swap; consistent restore | 5.3, 7.4, 8.6, 13.4 |
| P1-12 | Approved handling of all data including screenshots, registry, logs, URLs, AI tools, backups before landing | 8.6, 9.17, 13 |

## P2 — opportunistic; not a delivery gate unless explicitly promoted

Measure analyst time-to-evidence; constrained monitor creation; remove ambiguous “This run” language; test cause-ranking blind spots; definition-aware charts; measure storage; query-dependency traceability; distinguish live and permanent links.

## Deferred

No generic future-engine framework, rule DSL, automated root-cause inference, cross-engine readiness score, hosting/multi-user services, extra job infrastructure, Jira sync, comprehensive chart framework or premature storage optimisation.

## Disposition record (populate in approved plan or amendment log)

| ID | Status (open / accepted amendment / declined / deferred) | Decision / rationale | Approver / date | Approved design revision / section | Slice / acceptance IDs | Evidence |
|---|---|---|---|---|---|---|
| TBD | Open | TBD | TBD | TBD | TBD | TBD |
