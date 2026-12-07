# Session B — turn today's design into a short executable plan

Read `today/guardrails.md`, `today/design.md` and `.github/skills/ship-today/SKILL.md`. Read applicable repository instructions. Check the actual dev repo only where needed to confirm dependencies. Do not redo Session A or inspect all three repositories from scratch. The design is the target; the plan is a flexible sequence of local working increments, not formal milestones or PRs.

Target 5–10 minutes of planning. The end-of-day target is aspirational; optimise for the first 2–3 hours of useful implementation and allow later stretch work. Do not estimate conventional development weeks. Timebox difficult optional items rather than promise all features.

Write `today/plan.md` in a compact format, ideally 4–6 slices. Suggested order (adjust to verified design):
1. Safe dev setup, real extracts for both engines, launch on separate port and baseline smoke test. Never start by building a generic data layer.
2. V2 shell + both engines' existing Explore functionality, date/engine navigation and context restoration. First user-testable release; prefer wrapping existing working views.
3. Pulse / practical date changes and drill links using available data, prioritise DES and CES equally.
4. First concrete DES and CES monitors (CDX, coverage, continuity) with history and drill where data permits. Split into two independent packages if useful.
5. Integrate existing findings/readiness/operations or emerging patterns if time, and smoke-test the complete increment. A final polish pass is optional; don't withhold working functionality.

For each slice specify in 5–8 lines: ID, business outcome, priority (must/should/if time), concrete file/component paths and existing code to reuse, dependencies, small deliverables, 1–3 checks, timebox/stop-or-defer condition. Include stable-vs-dev setup, actual source of real data, and launch/test commands if known. Mark uncertainty instead of inventing commands or paths. No massive traceability table, architecture approvals, exhaustive test matrix or mandatory sub-agent handoffs. Maintain minimum financial correctness rules in guardrails. Make parallelism optional: at most two builders on disjoint files, no simultaneous changes to shared state, and parent owns integration.

Initialise `today/status.md` with only baseline commit, dev location/port if known, data source/read-only or copy status, next slice, completed work (none unless evidenced), blockers and latest check/launch instructions. Do not mark untested capabilities done.

Present the first two slices and any real blockers. Stop before application implementation; I will authorise shipping in the next session. No separate plan reviewer is required. If the design has a small inconsistency, resolve it within the agreed direction; ask only for a material decision.
