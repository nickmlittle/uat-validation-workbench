# UAT Workbench V2 — agent operating instructions

## Mission

Build Meridian, a daily financial risk UAT investigation workbench. Reduce time to identify, isolate, quantify, communicate and retest discrepancies; do not optimise for dashboard completeness or cosmetic polish at the expense of analytical integrity.

Initial delivery is DES then CES. RiskMetrics and LiquidityMetrics are subsequent engine releases, subject to explicit scope approval. Do not implement speculative engines or generic infrastructure for them.

## Authority and start-up

1. Read this file, `docs/target-solution-design.md` (the approved design and amendments), `docs/implementation-plan.md` (the approved executable plan), and `docs/delivery/progress.md` if present. Read `docs/delivery/review-gates.md` before planning or implementing relevant work. If a path differs, locate the exact authoritative file and record the mapping.
2. Check approval status, design revision, plan revision, current branch, working-tree status, last accepted milestone and unresolved blockers. Do not assume a proposed design is approved. A missing or unapproved plan blocks production implementation, not expressly authorised M0 feasibility work or plan preparation.
3. The approved design governs product and architecture; approved amendments supersede affected passages. The build plan governs sequence and acceptance, but cannot override the design. Review gates are proposed amendments until approved. Resolve conflicts with the analyst; do not silently choose between conflicting definitions. Recovery markers in the transcribed design are not specifications.
4. Use `docs/delivery/chunking.md` to organise work. Use the `ship-build-plan` skill to deliver one authorised milestone at a time. Never treat a previous chat or a sub-agent summary as authoritative.

## Repository boundaries

| Repository | Purpose | Access |
|---|---|---|
| `uat-workbench-v2` | Implementation and approved specifications | Read/write within assigned scope |
| `uat-hub` | Operational fallback; validated queries, financial logic, mappings, tests and retained evidence | Read-only for implementation agents |
| `uat-validation-workbench` (Meridian PoC) | Product experience, visual language and workflow reference, synthetic data | Read-only |

Freeze legacy application code only after the agreed handover; the analyst's operational records may continue evolving in the legacy system until engine cutover. Never edit, move, delete or synchronise reference-repo contents. Verify actual reference paths and revisions rather than inventing them. Adopt PoC interaction patterns and tokens; follow the approved reuse map, not wholesale code copying. Port validated financial functions and their tests before altering semantics.

## Architecture and implementation

- Snowflake is authoritative and read-only. Use approved SSO, role, templates and bounded queries. Consolidate overlapping extraction only where grain, population, lineage and financial meaning are preserved. Never run expensive probes or unrestricted extracts merely to test a feature.
- Follow the approved Python, immutable evidence, DuckDB ledger, engine, result, dbt warehouse, API and plain ES module boundaries. Use the approved SQL runner fallback only if its preconditions are satisfied. No new dependency, service, framework or external call without a justified need and required approval.
- Keep engine-specific financial matching and calculation semantics in the engine; use shared analytical definitions for Pulse, Explore, Monitors, Findings and Readiness. The browser renders and manages interaction state, not financial semantics. Avoid duplicate implementations.
- Keep business date, execution, publication, observation, validation result and committed analytical state separate. Detect historical changes within the approved horizon; an identical republication need not duplicate analytical content. Preserve original source provenance and historical results. An unsuccessful or no-change refresh must not invent new analytical results.
- Build narrow vertical slices using actual approved data early. Synthetic fixtures establish correctness, not real-data readiness. Do not build a general framework before a real use case proves it.

## Financial invariants — never trade these for speed

- Explicit grain, unique keys and full outer reconciliation where specified. Preserve both, Aladdin-only and Legacy-only populations; assert no join fan-out and row conservation. Distinguish true absence, unknown scope, zero, null, invalid, stale and blocked data.
- Separate analytical break tolerance, agreed test criteria and optional investigation materiality. Provisional definitions are visibly provisional. Confirmed rules and what-ifs never change raw values or official outcomes.
- A disappeared, unassessable or filtered position is not a cleared break. A known or accepted discrepancy is not a pass. Type-only associations are not proof of explanation. Findings require analyst review; monitors and observations are not defects.
- Use eligible denominators and comparable populations. Show population changes separately from genuine repair. Never sum incompatible groups or non-additive measures. Surface key-level offsets even if aggregate results align.
- Every figure must tie to its drill at the same immutable context; evidence must resolve to actual source versions. Reconstruct only what was visible at the selected time; compare under one explicit definition set. No silently mixed builds.
- Distinguish opposite sign from near-exact inversion; verify actual fix populations and residuals. Resolution supported and sign-off require analyst attestation, never automatic status changes.

## Engineering and verification

Keep changes scoped to the authorised slice. Test the actual failure modes, not only happy paths. Use existing test conventions and the approved environment; record exact commands and outcomes. Implement or update tests for each changed contract. Include hand-calculated fixtures, temporal scenarios, source extraction equivalence, parity with frozen legacy outputs and API drill tie-outs where relevant. For UI slices, exercise browser state, Back, filters, historical context, asynchronous refresh and degraded states; screenshots alone do not prove behaviour.

Do not weaken assertions, skip tests, change expected values or alter methodology merely to achieve green results. Approved intentional differences must have an entry in the expected-differences register with cause, impact, evidence and analyst approval. Never claim a test, browser check or live-data operation ran unless it did.

## Autonomy and escalation

Proceed independently on routine code structure, SQL implementation, test helpers and local presentation decisions within approved contracts. Fix implementation defects and re-run affected tests. Stop affected work for:

- unapproved architectural or product deviations, financial methodology ambiguity, unapproved parity differences;
- missing or unreliable metadata affecting detection, completeness or historical truth; data-quality failures, failed acceptance or a blocked environment with no approved fallback;
- conflicting design/plan instructions, missing critical specification text, security/permission issues or proposed widening of data access;
- changing agreed tests, tolerances, finding semantics, source of record, cutover or retirement.

Record the smallest decision needed, alternatives, consequences, and a recommendation in the progress log. Independent unblocked tasks within the current milestone may continue only if they do not hide or depend on the blocker. Never proceed to the next milestone until the current exit gate is satisfied and the next is authorised.

## Data, security and Git

All work and data must stay in the approved work environment, including agent sessions, logs, screenshots, fixture material, evidence, backups and reference-repo access. No external AI/cloud transfer, external connector, telemetry, personal repository, or public PR containing work material unless explicitly approved by the organisation. Use synthetic examples in committed fixtures/docs; actual evidence belongs only in approved ignored paths. Follow the approved registry content policy; no sensitive source keys, credentials or raw data in Git. Redact logs, summaries, URLs and screenshots. Verify `.gitignore` and path containment before extraction. Keep SSO secrets out of files and prompts. No Snowflake writes.

Do not reset, stash, overwrite or commit unrelated changes. Do not push, merge, deploy, alter branch protection or retire the legacy application unless explicitly authorised. Local commits are optional only when requested or permitted by the plan; inspect staged content for secrets and sensitive data. Record the actual revision/diff reviewed.

## Definition of done

The assigned slice is implemented and integrated, acceptance criteria have evidence, relevant regression checks pass, unrun checks and blockers are explicit, scope has not expanded, and the delivery record points to the exact reviewed revision. The analyst can reproduce the outcome. A milestone is not complete merely because code exists or a sub-agent reports success.
