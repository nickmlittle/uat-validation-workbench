# Independent Architecture and Product Rationalisation Review

Act as an independent expert software engineering consultant, data architect, financial risk analytics engineer and UX designer.

Review the following:

- `uat-hub` — our existing production-oriented validation workbench.
- `uat-validation-workbench` — our independently developed PoC representing the preferred target product experience.
- `uat-hub/docs/product-evolution-review.md` — the previous comparative review of both implementations.

Use the previous review as context, but independently verify its conclusions and challenge its recommendations where appropriate.

## Objective

We want to transition towards the new workbench whilst rationalising the underlying architecture and eliminating accumulated technical debt.

The existing application has evolved through numerous iterations, resulting in potential query bloat, duplicated processing, redundant datasets and unnecessary complexity.

If you were an expert consultant commissioned to build this application today, knowing our business requirements, available upstream data and preferred product experience, what would you build?

Do not allow existing implementation decisions or sunk development effort to unnecessarily constrain your recommendations.

## Existing implementation

Trace the complete data flow through uat-hub, from Snowflake extraction to the rendered application.

Review:

- Snowflake queries and extraction processes.
- Data models, analytical grains and reconciliation keys.
- Python processing and analytical logic.
- Intermediate datasets and generated outputs.
- Historical data and trend analysis.
- DES and CES implementations.
- Shared workbench architecture.
- Frontend functionality.

Identify valuable domain logic alongside duplication, unnecessary complexity, historical workarounds and redundant functionality.

## Snowflake query rationalisation

Pay particular attention to accumulated query bloat.

Create an inventory of existing queries, documenting their purpose, source datasets, output grain and downstream consumers.

Challenge whether each query is necessary.

Consider:

- Overlapping data extraction.
- Repeated joins, filters and transformations.
- Redundant aggregation queries.
- Unnecessary columns or populations.
- Opportunities to derive multiple analytical outputs from common foundational datasets.
- Whether processing occurs at the appropriate layer.
- Historical data extraction and reuse.
- Snowflake consumption and execution performance.

Recommend which queries should be retained, simplified, consolidated, replaced or retired.

Do not sacrifice analytical correctness, calculation semantics, data lineage or historical reproducibility for the sake of reducing query count.

## Target product and architecture

Treat uat-validation-workbench as the preferred product and UX direction, but not necessarily the definitive technical architecture.

Determine the simplest reliable architecture capable of supporting:

- Run-over-run change assessment.
- Validation monitors.
- Historical population consistency.
- Data coverage analysis.
- Emerging issue discovery.
- Hierarchical reconciliation and source-level investigation.
- Finding management and fix verification.
- UAT readiness assessment.

Identify where the PoC relies on synthetic or simulated analytical functionality requiring genuine implementation.

Consider using the new frontend as the foundation, retaining validated upstream logic from uat-hub and redesigning the intermediate analytical and data delivery layers where appropriate.

Establish a clear separation between shared capabilities and engine-specific requirements.

Challenge unnecessary abstractions, dependencies and infrastructure.

## Recommendations

Classify significant existing capabilities as:

- KEEP — valuable and appropriately implemented.
- SIMPLIFY — necessary but unnecessarily complex.
- CONSOLIDATE — duplicated or overlapping functionality.
- REPLACE — a superior approach is justified.
- RETIRE — no longer required.

Provide specific evidence, including references to relevant files, queries and functions.

Explain the benefits, risks and trade-offs of each significant recommendation.

## Migration strategy

Recommend how to transition towards the new workbench whilst maintaining analytical correctness and continuity of UAT delivery.

Consider whether incremental migration or a clean replacement using retained upstream logic would be preferable.

Prioritise immediate analyst productivity, simplicity, performance and maintainability.

Define how analytical parity will be established before retiring existing functionality.

## Deliverables

Produce a consultancy-style assessment covering:

1. Executive summary and principal recommendations.
2. Existing architecture and end-to-end data flow.
3. Snowflake query inventory and rationalisation opportunities.
4. Technical debt and unnecessary complexity.
5. Keep, simplify, consolidate, replace and retire recommendations.
6. Proposed target architecture and data contracts.
7. Analytical capability gaps.
8. Recommended migration strategy and prioritised roadmap.
9. Testing and analytical correctness strategy.
10. Outstanding decisions requiring my input.

Be critical, evidence-led and opinionated. Do not merely describe the existing implementation or repeat the previous product evolution review.

Save the assessment to `uat-hub/docs/architecture-rationalisation-review.md`.

This is a read-only consultancy exercise. Do not modify application code or execute additional Snowflake queries without approval.

Stop for my review before proceeding with implementation.
