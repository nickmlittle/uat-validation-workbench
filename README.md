# Meridian Risk Validation Workbench

A standalone UAT reference application for comparing synthetic legacy and Aladdin outputs. Six validation executions cover five valuation dates, two engines and twelve portfolios. The initial view compares the two executions for 18 March 2026.

## Run locally

Open **index.html** in a modern desktop browser. No install or network connection is required.

For live reload, use Node.js 20 or newer and run `npm run dev`. Open the localhost URL printed in the terminal. Set `PORT` to use another port. Run `npm run check` for syntax and analytical regression checks.

## Design

Pulse starts with change since a comparison run. Each count and observation opens the keys behind it. The investigation queue ranks detected populations using gross discrepancy, affected count, growth and persistence. The watchlist retains the denominator and comparison values in its detail views. North's cream, pine and fern palette and Manrope typography carry through the interface. Amber marks exceptions and pine marks improvement or passing checks. The system font fallback keeps the app usable offline.

Explore connects calculation groups, steps, instruments, portfolios and individual keys. The matrix, history, population attribution, distribution and scenario lenses share the investigation scope. Browser Back restores earlier views. The active execution defaults to comparison with its predecessor. Selecting a baseline pins it across run changes when possible. Use **⌘K** or **Ctrl+K** to find a page, finding, monitor or source key.

## Six workflows to try

| Workflow | Route and evidence |
| --- | --- |
| Morning assessment | Open **Pulse** on RUN-246 against RUN-245. Inspect newly aligned, new and persistent breaks, then open the expanding swap observation. Change the baseline to compare different valuation dates. |
| Systematic CDX discrepancy | Select RUN-245 in **Run history**. Open **CDX direction inversion** and select a position. Compare direction, factor, exposure ratio and provenance. Copy evidence, return to the population and draft a finding with a working hypothesis. Create a linked monitor from the finding. |
| CES coverage improvement | On RUN-246, select **All engines** and open **Counterparty coverage**. Check eligible and populated counts, the 15 repaired identifiers and four additional eligible agreements. Inspect the remaining missing IDs or a portfolio breakdown. |
| Intermittent FX membership | Open **FX hedge continuity**. Two portfolios are missing in each March 18 run, but membership changed. Select **Show exceptions** and compare Global Opportunities with European Credit. Select a matrix cell to inspect that execution. |
| Fix verification | On RUN-246, open **CDX exposure direction** and its related finding. All 82 original inversion keys remain matched and none has inverted signs. Record verification, then inspect the three residual CDX exposure breaks. |
| Emerging issue discovery | Open **Swap exposure scaling** from Pulse. Inspect a source record for the 1.10× ratio. Use **History** to see the population expand and **What-if → Normalise 1.10× swap factor** to estimate the effect. Capture the evidence as a separate finding. |

## Analytical conventions and limits

- Each key represents one DES position or CES agreement. A run contains the union of both sources. A missing side, a missing eligible counterparty ID or a matched exposure difference **greater than USD 1,000** breaks a key. The reconciliation rate is aligned keys divided by all keys. Each key counts once.
- Net difference is Aladdin less legacy. Gross difference sums the absolute differences at the key grain. Absent sides contribute zero to monetary aggregation and retain their absent status in the evidence. A zero legacy exposure has an undefined ratio.
- New, persistent and resolved breaks use identity across snapshots. A key absent from the active run is a departure. Coverage improvement and changes in the eligible population are shown separately.
- Monitor outcomes are evaluated from each stored snapshot. Thresholds use a maximum exception count or minimum coverage percentage. Informational monitors track a measure without a passing threshold. Fix verification checks the captured issue condition and continued presence of the original keys.
- Data, source lineage, run publication and defect references are simulated. DES and CES are implemented. Scenarios apply to an in-memory copy. Findings and monitors persist in browser local storage for the current origin. There is no external issue tracker, ingestion service or multi-user synchronisation.

The deterministic snapshots live in `data/runs.js`, shared analytical rules in `src/analysis.js`, and the interface in `src/app.js` and `src/style.css`.
