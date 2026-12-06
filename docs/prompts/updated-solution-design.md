# UAT Workbench V2 — Final Target Solution Design Refinement

## Role

Act as a principal software engineer, data architect, financial risk analytics engineer and product designer.

We have completed extensive product discovery, prototyping, architectural rationalisation and independent review.

The fundamental product direction and architecture are approved in principle. This is a targeted design refinement exercise, not another opportunity to redesign the application.

## Required reading

Read the following repository files before commencing:

- `AGENTS.md`
- `docs/target-solution-design.md`
- `docs/delivery/review-gates.md`
- `docs/delivery/chunking.md`

Consult the existing product evolution review, architectural rationalisation review, reference prototypes and reference repositories where necessary to resolve specific questions.

Treat `uat-hub` and `uat-validation-workbench` as read-only references.

## Objective

Amend the existing target solution design to address the independent pre-implementation review findings.

Preserve the agreed product experience, architecture, analytical methodology and existing design decisions unless an amendment is necessary to resolve a documented finding.

## Required work

### 1. Resolve approval conditions

Address every P0 finding in `docs/delivery/review-gates.md`.

Where resolution depends on upstream metadata, environment feasibility or empirical testing that cannot yet be established, define:

- The assumption.
- The evidence required.
- The verification procedure.
- The acceptable outcome.
- The approved fallback, if any.
- The implementation activities that must not proceed until resolved.

Do not present an unverified assumption as an established fact.

### 2. Incorporate material improvements

Review every P1 finding.

Incorporate the necessary amendments into the relevant design sections, including analytical definitions, data contracts, architecture, workflows, testing and delivery principles.

Pay particular attention to:

- Correct upstream change detection.
- Historical reproducibility and analytical visibility boundaries.
- Genuine discrepancy clearance versus loss of assessability.
- Source provenance and analytical result identity.
- Emerging issue discovery.
- Population-aware coverage analysis.
- Independent analytical correctness.
- Operational monitoring.
- Early delivery of useful DES functionality.

### 3. Refine delivery sequencing

Use `docs/delivery/chunking.md` to inform the milestone-level delivery strategy.

Prioritise:

1. Environment and upstream feasibility.
2. A bounded, real-data DES vertical slice.
3. Historical change intelligence.
4. The first useful reusable analytical monitor.
5. DES analytical completeness and cutover.
6. CES implementation and cutover.
7. Remaining product capabilities.

Do not produce the detailed implementation plan at this stage.

The target solution design should define the intended system, architectural contracts, analytical behaviour and delivery objectives. PR-level implementation sequencing belongs in the subsequent implementation plan.

### 4. Maintain internal consistency

Review affected sections, schemas, pseudocode, analytical definitions, workflows, tests and acceptance criteria for consistency following the amendments.

Do not merely append a list of review findings to the document.

Where a decision changes an existing definition, update all dependent sections and cross-references.

### 5. Produce an amendment log

Create `docs/design-amendment-log.md`.

For each P0 and P1 finding, record:

- Finding ID.
- Disposition.
- Design sections amended.
- Summary of the resolution.
- Outstanding verification or approval requirements.

Classify each finding as resolved, verification required, approval required or explicitly deferred with rationale.

## Constraints

- No speculative architectural redesign.
- No new technology or infrastructure without demonstrated necessity.
- No implementation code.
- No unnecessary expansion of product scope.
- No silent changes to validated financial methodology.
- Preserve analytical correctness over visual polish.
- Preserve the existing design's level of specificity.

## Deliverables

- Amended `docs/target-solution-design.md`.
- `docs/design-amendment-log.md`.
- A concise summary of outstanding approval decisions.
- A recommendation on whether the design is ready for implementation planning.

The objective is convergence. Do not commission another broad review or extend discovery unnecessarily.

Stop once the amended design is ready for approval.
