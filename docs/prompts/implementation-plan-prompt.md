# UAT Workbench V2 — Autonomous Implementation Plan

## Role

Act as a principal software engineering delivery lead with expertise in data engineering, financial risk analytics, analytical applications and agent-driven software development.

Your responsibility is to translate the approved target solution design into a comprehensive, executable implementation plan.

The product and architectural discovery phases are complete.

Do not redesign the application.

## Required reading

Read all of the following before creating the plan:

- `AGENTS.md`
- `docs/target-solution-design.md`
- `docs/design-amendment-log.md`
- `docs/delivery/review-gates.md`
- `docs/delivery/chunking.md`
- `docs/implementation-plan.template.md`
- `docs/delivery/progress.template.md`
- `.github/skills/ship-build-plan/SKILL.md`
- `.github/skills/ship-build-plan/handoff.md`

Inspect the current repository state.

Consult `uat-hub` and `uat-validation-workbench` as read-only reference repositories to establish accurate reuse decisions, implementation dependencies and migration requirements.

Do not assume that the reference repositories have the architecture required by V2.

## Objective

Produce an implementation plan that can be executed autonomously by the ship-build-plan skill, one milestone at a time.

The plan must deliver the approved target solution design while maximising early analytical productivity, protecting financial analytical correctness and minimising unnecessary engineering effort.

## Planning principles

### 1. Design authority

The approved target solution design governs implementation.

The independent review gates and amendment log establish additional verification and approval requirements.

Where these documents appear inconsistent, explicitly identify the conflict. Do not silently select a different architectural or financial interpretation.

### 2. Deliver vertical slices

Organise delivery into:

- Milestones representing meaningful working capabilities.
- Slices representing independently testable, integrated changes.
- Work packages representing bounded tasks suitable for delegation.

Follow the delivery principles in `docs/delivery/chunking.md`.

Avoid organising the entire build around horizontal technical layers.

The first substantive milestone following feasibility verification should demonstrate an actual DES population moving from Snowflake extraction through preserved source evidence and validated comparison to usable source-level investigation.

### 3. Prioritise analytical productivity

Prioritise the following delivery outcomes:

- Real-data DES investigation.
- Reliable historical reprocessing detection.
- Reproducible comparison and evidence.
- CDX sign discrepancy monitoring.
- Emerging issue discovery.
- Findings and fix verification.
- DES analytical parity and operational cutover.
- CES analytical workflows and parity.

Do not defer all reusable analytical monitors until both engines have been migrated.

Do not build speculative functionality for future engines.

### 4. Preserve validated business logic

For each significant capability inherited from `uat-hub`, identify:

- Existing implementation location.
- Existing behaviour and analytical semantics.
- Whether to keep, simplify, consolidate, replace or retire it.
- Relevant existing tests.
- Required parity and independent correctness evidence.

Distinguish changes to implementation mechanics from changes to financial methodology.

### 5. Define contracts before parallel work

Identify interfaces that must be established before dependent work packages can proceed.

These include, where relevant:

- Extract schemas.
- Analytical grains and unique keys.
- Engine input and output contracts.
- Temporal and result identity contracts.
- Warehouse model contracts.
- API request and response contracts.
- Frontend investigation context.

Do not create unnecessary abstractions solely to facilitate parallel development.

### 6. Make every milestone independently verifiable

Use the supplied implementation plan template.

Every milestone must contain:

- Objective and business value.
- Dependencies and prerequisites.
- Applicable target solution design sections.
- Applicable review-gate references.
- Scope and explicit non-goals.
- Implementation slices.
- Acceptance criteria.
- Required verification evidence.
- Stop conditions.
- Definition of done.

Every implementation slice must contain:

- Stable slice ID.
- Specific deliverables.
- Relevant existing code and reuse decisions.
- Expected repository changes.
- Interface dependencies.
- Analytical acceptance criteria.
- Technical acceptance criteria.
- Applicable browser acceptance criteria.
- Required tests and evidence.
- Integration dependencies.

Acceptance criteria must be objectively testable wherever possible.

Avoid vague statements such as "implement the analytics layer" or "ensure historical correctness".

### 7. Design for sub-agent execution

The implementation plan will be executed using the ship-build-plan skill.

Ensure that milestones and slices provide sufficient information for the parent agent to construct complete sub-agent handoffs using the supplied handoff contract.

Identify:

- Work that can safely proceed in parallel.
- Work that must be sequential.
- Shared contracts that require coordination.
- File or component ownership boundaries.
- Integration responsibilities.
- Independent verification responsibilities.

Do not prescribe sub-agent delegation where a task is too small or tightly coupled to justify it.

The parent agent retains responsibility for integration, actual verification and milestone acceptance.

### 8. Protect analytical integrity

The implementation plan must include explicit gates for:

- Upstream metadata and environment feasibility.
- Extraction equivalence.
- Population conservation.
- Join cardinality.
- Financial calculation correctness.
- Historical reprocessing.
- Same-version content mutation, where applicable.
- Historical reconstruction without look-ahead.
- Missing, stale and incomparable data.
- Independent analytical correctness.
- Legacy parity.
- Browser workflow behaviour.
- Interrupted-job recovery.
- Evidence handling and backup.
- Engine-specific operational cutover.

A passing parity report is not sufficient evidence of analytical correctness.

Unapproved parity differences must not be resolved by modifying expected results.

### 9. Define autonomous decision boundaries

The implementation agent should exercise autonomy over routine engineering decisions.

It must stop for:

- Material deviations from the approved architecture.
- Unresolved financial methodology.
- Significant upstream data-quality or availability issues.
- Unapproved analytical parity differences.
- Changes to the intended product experience.
- Unresolved review-gate conditions.
- Engine cutover and retirement decisions.

Identify which prerequisites require analyst approval, which require empirical verification and which can be resolved autonomously.

### 10. Maintain realistic scope

Separate mandatory capabilities from later enhancements.

Do not invent additional infrastructure, frameworks, services or abstractions.

Do not require the entire application to be built before useful functionality becomes available.

Avoid unnecessary documentation duplication. Reference authoritative design sections rather than repeating them.

## Deliverables

### 1. Implementation plan

Create `docs/implementation-plan.md` using the supplied template.

It must contain the complete milestone map and dependency structure.

Provide detailed executable slices for the initial milestones. Define sufficient acceptance criteria for later milestones, with detailed refinement permitted before their execution where earlier empirical evidence is genuinely required.

### 2. Review-gate traceability

Map every P0 and P1 review finding to its design resolution and the implementation slices responsible for verifying or delivering it.

No material finding should disappear between design and implementation.

### 3. Delivery progress

Initialise `docs/delivery/progress.md` using the supplied template.

Record the current repository state, outstanding prerequisites and the first executable milestone.

Do not mark implementation work complete unless supported by actual evidence.

### 4. Planning summary

Present:

- Proposed milestone sequence.
- Earliest point at which the workbench delivers meaningful analytical value.
- Critical dependencies.
- Outstanding assumptions and decisions.
- Opportunities for safe parallel execution.
- Principal delivery risks.
- Recommendation on implementation readiness.

## Final instruction

Do not commence implementation.

Produce the plan for approval.

The next execution stage will use the ship-build-plan skill to deliver the first authorised milestone.

The objective is a reliable, bounded and autonomous implementation process, not another speculative design exercise.
