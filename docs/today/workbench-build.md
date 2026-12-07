# Financial Risk UAT Validation Workbench — Product Design and Implementation Brief

## 1. Your role

Act as an exceptional principal product designer, senior frontend engineer and analytical application architect specialising in sophisticated, data-intensive financial applications.

Design a best-in-class investment risk validation and investigation workbench.

Think from first principles. Do not default to conventional dashboards, generic administrative interfaces or traditional business intelligence reports.

The quality of the product will be judged primarily by how effectively it accelerates real analytical workflows, and secondarily by its visual sophistication.

## 2. Business context

An investment management organisation is migrating its investment risk data and calculations from legacy systems to Aladdin.

The Financial Risk team must validate that target system outputs are accurate, complete, consistent and suitable for production use.

The validation workbench supports several analytical engines:

- DES — Derivatives Exposure Service.
- CES — Counterparty Exposure Service.
- RiskMetrics — portfolio risk measures including VaR and tracking error.
- LiquidityMetrics — portfolio and instrument liquidity analytics.

DES and CES are the initial reference implementations.

Validation involves comparing legacy and Aladdin outputs at different analytical grains, investigating numerical discrepancies, identifying data quality issues, documenting defects and assessing readiness for go-live.

New validation runs are produced regularly, potentially including multiple runs for the same valuation date following technology fixes.

There may be thousands of discrepancies, many of which originate from the same underlying issue.

The analyst has limited time and must prioritise investigations effectively.

## 3. Primary product objective

Maximise analyst productivity throughout UAT.

The application should dramatically reduce:

- Time to understand what changed following a new validation run.
- Time to identify emerging issues.
- Time to establish whether known issues persist.
- Time to isolate the causes of discrepancies.
- Time to quantify the impact of issues.
- Time to communicate evidence to technology teams.
- Time to verify that fixes have worked.
- Time to assess outstanding barriers to sign-off.

This is not an executive reporting dashboard.

It is a daily working environment for an investment risk analyst conducting complex investigations.

The application should actively surface useful analytical observations rather than relying on the analyst to manually navigate tables and discover every issue independently.

## 4. Core product principles

### Investigation over reporting

Every visualisation, metric and analytical component should help the user answer a meaningful question or take an action.

### Issues over individual rows

A single underlying defect may affect hundreds of instruments or portfolios. Help the analyst identify systematic patterns and investigate populations collectively, while retaining the ability to inspect individual source records.

### Change over static state

The first question following a new validation run is usually: what has changed?

Historical comparison should underpin the entire experience rather than exist as an isolated reporting feature.

### Evidence over inference

Clearly distinguish objective observations from possible explanations and confirmed findings.

Never present an inferred root cause as an established fact.

### Progressive discovery

As large systematic issues are addressed, smaller previously obscured discrepancies should become easier to identify.

### Persistent context

Users should move between summary information, historical analysis, reconciliation, source records, monitors and findings without repeatedly rebuilding filters or losing their investigation context.

### Compounding productivity

Investigations performed today should make subsequent validation runs easier to assess.

## 5. Conceptual model

Establish clear distinctions between the following entities.

**Observation**

An objectively detected characteristic of the data, such as opposite exposure signs, missing positions or inconsistent portfolio coverage.

**Hypothesis**

A potential explanation for one or more observations, such as a difference in buy/sell direction conventions.

**Finding**

An analyst-reviewed and documented issue, supported by evidence and potentially linked to a technology defect.

**Monitor**

A reusable analytical question, condition or metric that is automatically evaluated against subsequent validation runs.

A monitor does not have to represent a defect.

Observations, findings and monitors may be related, but must not be treated as interchangeable.

## 6. Primary experience — Pulse

Create an actionable assessment of the latest validation run.

This should be the natural starting point for an analyst at the beginning of the working day.

The experience should immediately answer:

- What has changed?
- Are we in a better or worse position?
- Have known issues improved or deteriorated?
- Have new issues emerged?
- Has data coverage improved?
- Are there unexpected changes in population?
- What should I investigate next?
- What might I have missed?

Provide a meaningful run-over-run change assessment, including:

- Newly breaking comparisons.
- Previously breaking comparisons that are now aligned.
- Persistent discrepancies.
- Materially improved or worsened discrepancies.
- Newly missing or returning populations.
- Changes in known issue behaviour.
- Newly apparent patterns in the residual unexplained population.

Prioritise actionable observations based on materiality, novelty, persistence and affected population.

Allow each observation to open a relevant, prefiltered investigation.

Include historical context where useful, without overwhelming the user with generic KPI cards and decorative charts.

Clearly distinguish a valuation date from a validation execution or publication. Support comparisons between different valuation dates and between separate runs for the same valuation date.

Do not classify a disappeared position as a resolved discrepancy merely because it is absent from the latest run.

## 7. Primary experience — Monitors

Create a monitoring experience for recurring analytical questions.

Example monitors include:

### CDX exposure direction

Question: Are CDX positions still exhibiting inverted exposure signs in Aladdin compared with legacy?

Evaluate:

- Number of matched positions.
- Percentage exhibiting opposite signs.
- Distribution of Aladdin-to-legacy exposure ratios.
- Affected portfolios and instruments.
- Net and absolute discrepancy magnitude.
- Historical evolution.
- Whether the issue persists or appears resolved.

### CES counterparty data coverage

Question: Is counterparty information becoming more complete and reliable?

Evaluate:

- Eligible population.
- Populated and missing counterparty identifiers.
- Coverage percentage.
- Changes in missing populations.
- Coverage by relevant categories.
- Historical improvement or deterioration.

Distinguish improved coverage from changes in the eligible population.

### FX forward share class hedging consistency

Question: Are the portfolios represented in the share class hedging netting group consistent through time?

Compare portfolio membership in legacy and Aladdin across valuation dates.

Identify:

- Persistently missing portfolios.
- Intermittently missing portfolios.
- Newly appearing portfolios.
- Returning portfolios.
- Unexpected population churn.

Use population continuity matrices and other suitable analytical representations where they communicate more than aggregate trend charts.

Account for legitimate changes in underlying positions.

### Monitor creation

Allow the analyst to create a monitor directly from an investigation.

A monitor should capture, where applicable:

- Name and analytical question.
- Relevant engine and dataset.
- Analytical grain.
- Population filters.
- Metric or validation condition.
- Expected behaviour.
- Materiality and tolerance.
- Historical baseline.
- Related finding or external defect reference.
- Conditions indicating improvement or potential resolution.

Support both informational monitors and monitors with explicit pass/fail conditions.

Show the latest outcome, change from baseline, historical behaviour and affected population.

Allow the analyst to open the underlying evidence directly.

Do not require complex configuration for straightforward monitors.

## 8. Primary experience — Explore

Provide a powerful analytical workspace for investigating observations, monitors and discrepancies.

Support both directed investigations originating elsewhere in the application and open-ended exploration.

Include hierarchical reconciliation between Aladdin and legacy at multiple analytical grains.

For DES, support hierarchies including:

- Calculation group.
- Calculation step.
- Instrument type.
- Product or portfolio.
- Instrument or reconciliation key.
- Underlying source records.

Preserve full outer join reconciliation semantics, explicitly distinguishing:

- Matched populations.
- Aladdin-only populations.
- Legacy-only populations.
- Numerical discrepancies within matched populations.

Support relevant analytical measures including:

- Aladdin exposure.
- Legacy exposure.
- Absolute difference.
- Relative difference.
- Exposure ratio.
- Source-record counts.
- Materiality.
- Pattern indicators.
- Associated findings.
- Historical behaviour.

Provide multiple complementary analytical lenses, including:

- Hierarchical reconciliation table.
- Product-by-instrument or equivalent analytical matrix.
- Historical trend analysis.
- Population and coverage analysis.
- Discrepancy distribution.
- Pattern detection.
- Source-record comparison.

### Discrepancy attribution

Help distinguish population-driven differences from matched-population calculation differences.

Allow the analyst to inspect the populations contributing to each component.

Clearly explain the attribution basis and ensure totals reconcile where components are mutually exclusive.

Avoid double counting overlapping patterns or candidate causes.

### Pattern discovery

Surface meaningful observations such as:

- Sign inversions.
- Constant exposure ratios.
- Systematic scaling differences.
- Missing calculation steps.
- Missing or intermittent populations.
- Repeated input discrepancies.
- Portfolio concentrations.
- Instrument-type concentrations.
- Changes in previously stable relationships.
- Patterns newly visible after other issues are resolved.

Prefer transparent, explainable analytical rules over opaque intelligence.

Show the evidence supporting each suggested pattern and allow the analyst to inspect the affected population.

### Source-level investigation

Allow drill-through into individual Aladdin and legacy source records.

Provide:

- Side-by-side comparisons.
- Calculation inputs and outputs.
- Calculator or methodology identifiers.
- Warnings and exceptions.
- Highlighted differences.
- Record lineage and provenance.
- Relevant historical behaviour.
- Concise, factual summaries of observed differences.

Enable the analyst to copy investigation context and draft findings from the evidence.

### What-if analysis

Where supported, allow analysts to explore hypothetical corrections, exclusions or adjustments.

Clearly distinguish hypothetical outcomes from actual validation results.

Never silently alter source data or recorded validation outcomes.

## 9. Primary experience — Findings and readiness

Provide an issue-centric view of investigated and documented findings.

Each finding should support:

- A clear title and description.
- Observed behaviour.
- Expected behaviour.
- Supporting evidence.
- Affected population.
- Estimated impact.
- Associated monitors.
- Historical behaviour.
- External defect reference.
- Investigation and remediation status.
- Fix verification.

Distinguish suspected, confirmed, acknowledged, fixed and verified issues where appropriate.

A known or acknowledged defect is not equivalent to a passing validation check.

Support readiness assessment, including:

- Total breaking comparisons.
- Material unexplained discrepancies.
- Known issues.
- Accepted or immaterial discrepancies.
- Outstanding investigations.
- Population coverage issues.
- Potential impact of resolving known defects.
- Progress through time.

Avoid misleading aggregation across calculation groups or grains where the same underlying issue is represented multiple times.

Allow the analyst to identify the largest remaining barriers to sign-off.

## 10. Historical analysis

Historical behaviour is fundamental to the product.

Support analysis across valuation dates and validation runs, including:

- Exposure trends.
- Discrepancy magnitude.
- Reconciliation rates.
- Data completeness.
- Population membership.
- Monitor outcomes.
- Finding impact.
- New and recurring issues.

Historical analysis should be context-sensitive.

When investigating an instrument, product, calculation step, finding or monitor, relevant historical behaviour should be available without abandoning the investigation.

Also support broader exploratory historical analysis where appropriate.

Distinguish missing data, zero values, absent positions and genuinely aligned results.

## 11. End-to-end reference workflows

Design and demonstrate the following workflows using realistic representative data.

### Workflow A — Morning validation assessment

A new run has completed.

The analyst identifies what changed, reviews known monitor outcomes and selects the most important emerging issue to investigate.

### Workflow B — Systematic CDX discrepancy

The analyst discovers a population exhibiting opposite exposure signs.

They inspect the affected population, drill into representative source records, formulate a hypothesis, document a finding and create a monitor.

### Workflow C — Coverage improvement

The analyst reviews CES counterparty coverage, understands whether quality has improved and investigates remaining missing data.

### Workflow D — Intermittent FX hedging population

The analyst identifies unexpected portfolio membership changes through time, isolates intermittently missing portfolios and drills into relevant evidence.

### Workflow E — Technology fix verification

A new run is produced following a technology fix.

The analyst evaluates the associated monitor, checks that the affected population is still present, verifies the improvement and investigates any residual discrepancies.

### Workflow F — Emerging issue discovery

A large systematic defect is resolved.

The analyst identifies smaller discrepancies that were previously obscured, investigates their patterns and prioritises the next issue.

These workflows should feel connected rather than like separate demonstrations of individual features.

## 12. User experience requirements

Optimise the application for repeated daily use by an experienced analyst.

Prioritise:

- Low cognitive load.
- Minimal unnecessary navigation.
- Fast access to meaningful information.
- Persistent investigation state.
- Clear analytical scope.
- Consistent filtering and selection.
- Contextual drill-through.
- Progressive disclosure.
- Useful keyboard interactions.
- Efficient evidence capture.
- Clear distinctions between observed, inferred and confirmed information.

Users should always understand:

- What population they are looking at.
- Which run and valuation date are selected.
- What comparison baseline is being used.
- Which filters and tolerances apply.
- What analytical grain is represented.
- How to return to their previous investigation.

## 13. Visual design direction

Create an exceptionally polished desktop analytical application.

Take inspiration from the product craftsmanship of Linear, Raycast, Vercel and Datadog, alongside sophisticated professional financial analytics tools.

Do not copy their interfaces directly.

The product should have its own coherent visual identity.

Balance information density with comfortable readability and strong visual hierarchy.

Use deliberate typography, restrained but meaningful colour, sophisticated tables, high-quality charts, consistent components and thoughtful interaction states.

Avoid:

- Generic AI-generated dashboards.
- Excessive KPI cards.
- Repeated information.
- Unnecessary visual boundaries.
- Decorative charts.
- Huge empty spaces.
- Spreadsheet-like visual monotony.
- Uniformly tiny typography.
- Excessive navigation.
- Visual complexity without analytical benefit.

Do not confuse minimalism with blandness or information density with productivity.

Exercise strong design judgement and create a distinctive, cohesive experience.

## 14. Architecture and extensibility

The product must support multiple validation engines through a shared workbench foundation.

Common capabilities should include:

- Application shell and design system.
- Run selection and comparison.
- Historical analysis.
- Monitoring framework.
- Change assessment.
- Investigation state.
- Tables and analytical visualisations.
- Evidence capture.
- Findings management.

Engine-specific implementations should define relevant datasets, grains, metrics, analytical rules, monitor templates and investigation requirements.

Do not force fundamentally different engines into an identical analytical model.

Separate reusable capabilities from engine-specific logic.

Avoid premature abstraction and unnecessary complexity.

## 15. Definition of success

The application is successful if an analyst can rapidly understand a new validation run, identify the most important issues, investigate them efficiently, document defensible evidence and verify subsequent fixes.

The analyst should not need to manually reconstruct the same investigations every day.

The interface must feel like a cohesive product rather than a collection of disconnected analytical features.

Make every significant design decision with these objectives in mind.
