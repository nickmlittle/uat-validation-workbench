# Session A — rapid review and end-of-day design

Read `today/guardrails.md` and applicable repo instructions. I am using the existing `uat-hub` for live DES/CES investigations while you work in the development worktree. I want to adopt the **actual frontend proposal in JHI-UAT-workbench**, not design a new look. The full V2 backend rebuild is suspended. Deliver a short, implementable end-of-day design, not a new solution architecture.

## Inspect just enough (target 10–15 minutes)
1. Confirm you are in the dev worktree, identify stable path/commit, dev port options and data paths. Inspect run commands, git-ignored data/config paths and writes. Determine a safe, practical way to use existing real DES/CES extracts without touching live data or repeating queries. Do not start/stop the stable app, change configuration or copy data in this design-only session.
2. Locate and inspect the actual V2 frontend prototypes in sibling `JHI-UAT-workbench` (especially shell, Pulse, Explore, timeline and Findings). Use the relevant parts of the target solution design only as needed; inspect `uat-validation-workbench` PoC code selectively if reuse helps.
3. Inspect current `uat-hub` UI entry points and existing DES/CES view/data contracts. Identify what can be mounted, wrapped, adapted or reused directly. Identify existing date/history/coverage and evidence outputs. No exhaustive query catalogue, no new architecture review, no oracle reviews.

## Design where we should get to today
- **First shippable increment:** independent dev app using completed real extracts; V2 shell, engine switch, date context and Explore wrapping existing real DES and CES views. Preserve existing investigation paths; keep the old UI accessible in dev if needed. Visual alignment means actual prototype tokens/layout/navigation, not merely recolouring the existing dashboard. Aim for cohesive integration without changing financial logic.
- **Next:** actionable Pulse using existing change/history data, with drills into Explore; restore investigation context on Back. Identify new/persistent/cleared/unassessable/departed separately where supported. Show date movement versus revision only when known.
- **Next:** specific, lightweight monitors for DES CDX sign and ratio behaviour; CES counterparty/issuer coverage and portfolio/netting-group continuity (including share class hedging). Prefer both engines getting a useful monitor over polishing one. Reuse existing analytics. Make each observation drillable and visible across available dates. No general monitor builder.
- **If time:** integrate existing Findings, Readiness and Operations, improve emerging unexplained patterns, polish and extend. Do not create nonfunctional navigation placeholders or synthetic real-data views. If an experience isn't ready, link to existing equivalent or clearly label unavailable.

Use what the code actually supports to reorder optional items. Make an explicit **must / should / if time** distinction. The must-have is independent working DES and CES in a recognisably V2-style shell with usable investigation, not all six pages completed. Identify any direct prototype assets/components to reuse. Preserve the V2 visual identity and existing financial logic. Avoid new frameworks, data migrations or redesigning reconciliation.

## Output
Write `today/design.md` (aim 60–100 lines; maximum roughly two pages of substantive content):
- current application and actual reference prototype paths, specific reusable components/data contracts;
- dev isolation/data setup and exact proposed launch method, or what must be checked first;
- end-of-day target UI and workflow, including the first usable increment;
- short capability mapping (existing → V2 experience → smallest necessary change);
- must/should/if-time backlog with both engines represented, dependencies and evidence gaps;
- explicit non-goals, risks and 3–5 practical acceptance checks.

Use local file references rather than copying source code or the V2 design. State what you could not inspect. Do not create another detailed specification, independent review, build plan or application code. Stop after producing the design and a brief summary for me to glance at. If the timebox runs short, deliver the best grounded short design you have rather than extend discovery.
