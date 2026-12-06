# UAT Workbench V2 — implementation plan

> TEMPLATE — copy to `docs/implementation-plan.md`, populate and obtain approval. Do not treat placeholders or illustrative ordering as authorisation to build.

| Field | Value |
|---|---|
| Plan revision / status | TBD / Draft |
| Approved target design path / revision / commit | TBD |
| Approved amendment record | TBD |
| Analyst approval / date | TBD |
| Delivery progress log | `docs/delivery/progress.md` |
| Active repository / reference revisions | TBD |
| Approved environment, data location and backup policy | TBD |

## 1. Delivery objective and scope

Describe initial DES and CES delivery; explicitly state subsequent RiskMetrics and LiquidityMetrics scope. List included workflows and excluded features. Define first useful real-data DES investigation and first reusable monitor. State how `uat-hub` remains operational until each engine's approved cutover.

## 2. Approval and readiness ledger

Copy the IDs from `docs/delivery/review-gates.md`. Link each to the approved design amendment or affected slice and executable acceptance evidence. Resolve P0 design decisions before affected implementation; M0 may establish empirical facts needed for approval. Do not silently mark unresolved issues accepted.

| ID | Decision / assumption | Owner | Status | Design section / evidence | Gate |
|---|---|---|---|---|---|
| TBD | TBD | TBD | Open | TBD | TBD |

For M0, explicitly address upstream immutability/mutation, horizon, stability, consistency, source timestamps, version retention, expected populations, tolerance/test mappings, dependencies, SSO, data governance, backup location and golden inputs. Include approved fallback or stop for each material unverified assumption. Do not assume permission to install or access sources.

## 3. Milestone dependency map

Use actual approved milestone IDs. Prefer early real-data DES delivery and CDX monitor as described in `docs/delivery/chunking.md`; reconcile against design §14. Include a mapping of original milestones/capabilities to revised slices so no approved requirement disappears.

| Milestone | Analyst-visible outcome | Depends on | Slices | Gate / evidence | Approval required |
|---|---|---|---|---|---|
| M0 | Feasibility and decisions | — | TBD | TBD | TBD |
| TBD | First actual DES drill | M0 | TBD | TBD | TBD |
| TBD | DES historical change intelligence | TBD | TBD | TBD | TBD |
| TBD | First reusable CDX monitor | TBD | TBD | TBD | TBD |
| TBD | DES complete / cutover decision | TBD | TBD | TBD | Analyst |
| TBD | CES implementation / cutover decision | TBD | TBD | TBD | Analyst |
| TBD | Remaining approved capabilities | TBD | TBD | TBD | TBD |

## 4. Repeat for each milestone

### [M#] — [outcome]

- **Goal / demo:** What the analyst can actually do; describe what remains unavailable.
- **Design / amendments:** Exact sections, review IDs and applicable approved contracts.
- **Dependencies:** Accepted milestone/slice IDs, reference revisions, prerequisites and environment assumptions.
- **Scope / non-goals:** Engine, date/partition, grain, data sides, affected views, explicit exclusions.
- **Acceptance:** Evidence required for each claim, including unrun check policy.
- **Stop conditions:** Financial, data, architecture, safety and gate-specific blockers.
- **Rollback / compatibility:** Preserve last good state and legacy operations; migration and recovery expectations.
- **Milestone exit:** Required slices accepted; integrated tests; analyst demo; explicit approvals; no unresolved blockers to exit. Define which checks are required live versus fixture-only.

#### Slice [M#-S##] — [bounded deliverable]

| Field | Specification |
|---|---|
| Status / dependencies | Planned; TBD |
| Objective and analyst question | TBD |
| Design references and review IDs | TBD |
| Reference code / query / test reuse | Actual path, revision and port/adapt/retire decision |
| Interfaces / invariants | Inputs, keys/grain, schema, outputs, lineage and state semantics |
| Write ownership | Explicit file paths or bounded directories |
| Non-goals / forbidden changes | TBD |
| Implementation steps | Minimal sequence, including tests and integration |
| Environment / data | Synthetic fixtures vs approved real data; source scope and authority |
| Verification | Actual commands, browser steps, expected results; mark TBD until verified |
| Evidence location | Approved ignored paths for sensitive evidence; safe summary in progress log |
| Stop / rollback | TBD |

Acceptance matrix (use unique IDs; mark N/A only with rationale):

| Criterion ID | Given / when | Expected observable result | Test or demo | Required evidence |
|---|---|---|---|---|
| AC-01 | TBD | TBD | TBD | TBD |
| AC-02 | Negative/adversarial case | TBD | TBD | TBD |
| AC-03 | Historical / population / provenance case if applicable | TBD | TBD | TBD |
| AC-04 | Regression / parity if applicable | TBD | TBD | TBD |
| AC-05 | Browser workflow if applicable | TBD | TBD | TBD |

Sub-agent work packages (optional; use only if useful):

| Package | Role | Owned paths / read-only | Depends on | Acceptance IDs | Integration order |
|---|---|---|---|---|---|
| WP-01 | TBD | TBD | TBD | TBD | TBD |

Repeat for each slice. Do not leave substantive analytical definitions as “agent to decide”. For real-data checks, record a secure locator, not raw data or sensitive identifiers in the plan.

## 5. Cross-milestone validation matrix

Map every approved design acceptance case and amendment to a slice. Include design §12 temporal scenarios, parity, principles, performance, browser workflow and §14 retirement requirements. Do not duplicate conflicting calculation definitions here; reference their approved owner.

| Requirement / test ID | First slice | Regression gate | Oracle / expected behaviour | Status |
|---|---|---|---|---|
| TBD | TBD | TBD | TBD | Planned |

Explicitly cover same-ID mutation when relevant, extraction consistency, no duplicate results, partial/stale/blocked states, false clearance, historical visibility, checkpoint fidelity, population repairs/departures, offsets, CDX sign metrics, independent parity, read-only registry transition, crash recovery, data handling and browser context. Test applicability follows the approved upstream contract.

## 6. Per-engine cutover

Require extraction and financial parity, independent analytical correctness, approved differences, real-data refresh/restatement, applicable existing and new workflows, registry/evidence migration reconciliation, backup/restore and analyst approval. Keep `uat-hub` available. The implementation agent cannot authorise retirement. Document what remains intentionally deferred and whether it prevents operational use.

## 7. Decision log and progress

Keep `docs/delivery/progress.md` current, with milestone/slice status, exact reviewed revision, acceptance evidence, test failures/skips, deviations and next decision. Link approved changes back to the plan and design, not just chat. Do not record sensitive financial values or keys in committed logs.
