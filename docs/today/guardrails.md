# Today's guardrails (read once per session)

## Purpose and references
- `uat-hub`: active development on a separate worktree; stable original remains operational. Preserve existing validated DES/CES extraction, matching and calculation logic.
- `JHI-UAT-workbench`: actual V2 frontend prototypes and design are the **product direction**; backend architecture is optional reference, not today's specification.
- `uat-validation-workbench`: synthetic PoC, optional source of reusable frontend code. Both reference repositories are read-only.
- Focus on a single analyst's investigation workflow, not a production platform. No new infrastructure, ledger, dbt migration, broad query rewrite, generic monitor framework or orchestration ceremony. Only introduce a dependency if demonstrably essential and approved for the work environment.

## Protect live investigations
- All changes in the dev worktree only. No modifications, clean/reset, branch switching, process restarts or global environment changes in the stable repo. Identify the original working commit and preserve uncommitted work. No auto-merge, push, PR or external data transfer.
- Inspect actual ignored files/config and path resolution. Separate ports, dev-local config/caches/results/temporary files/evidence/logs/findings; use an approved local copy of completed DES/CES extracts as the simple safe default if small enough. Otherwise reuse completed source extracts only with an enforceable read-only access mechanism and no partially-written reads. A junction, symlink or application convention alone is not access control. Do not point a writer at stable paths. No shared writable DB or registry. Do not copy credentials into tracked files.
- Use a separate dev runtime/venv when changes to shared dependencies would affect stable. Disable auto-refresh, cleanup and Snowflake extraction in dev by default; reuse existing data. No Snowflake writes. New extraction only with analyst authorisation. Keep real extracts, screenshots, logs and sensitive evidence out of Git; all code/data stay in approved work systems.
- If safe data sharing isn't straightforward, use an isolated copy of just the necessary completed datasets and label its dates/freshness. If no real data is accessible, report the precise blocker; never substitute synthetic numbers and call the app ready.

## Analytical safety (minimum, not a review framework)
- Reuse existing grain, keys, units, currency, matching and tolerance logic; don't casually rewrite or optimise them. Test changed financial logic with a small hand-verifiable case and compare representative real-data outputs with stable on the same extracts. No changing expected answers to pass a test. A detected old issue is not permission to silently change methodology.
- Distinguish missing, zero, unmatched, excluded, ambiguous, stale and aligned. Missing/blocked or vanished rows are not fixed; use common assessable populations for improvement claims. Do not aggregate unlike measures/groups or hide offsetting position breaks behind net totals.
- Date movement vs restatement only when evidence supports the distinction. Show data date, snapshot identity or extraction time as available; do not claim exact upstream execution/publication or reconstruct history that is missing. A read-only snapshot is not live data.
- Coverage: show numerator/denominator and common-population repaired/deteriorated versus arrivals/departures where reliable keys exist; otherwise show counts and caveat. CDX opposite-sign is distinct from near -1 inversion; exclude non-assessable ratios explicitly. Population continuity treats unobserved/incomplete dates as unknown, not missing. Observations/patterns are not confirmed defects; broad known-by-type links do not prove explanation.
- Actual DES and CES investigations must keep working. A browser smoke test on both engines, date switching and back/drill context matters more than screenshot polish. Check the source rows behind changed figures.

## Cost / process
- Targeted reading; no full repository census or rereading the whole V2 design. Actual prototype HTML/CSS/JS and existing app code first; relevant design sections second.
- One short plan, one small status file, no mandatory sub-agents or independent review loops. Sonnet Medium/default for normal work; High for one specific difficult task if available. Prefer deterministic tests to AI review. No mandatory formal PRs or per-slice sign-off. Commit coherent local code increments only if repo rules allow; otherwise report diff. No broad refactor, speculative fallback design or repeating passing evidence.
- If optional work stalls, leave a clear limitation, preserve runnable state and move on. Stop only affected work for genuine data/security/methodology blockers; escalate concisely. Never loosen a financial correctness check to ship. Timeboxes are goals, not guarantees.
