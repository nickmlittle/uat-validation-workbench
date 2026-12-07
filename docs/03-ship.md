# Session C — ship useful increments today

Use `/ship-today` (or read `.github/skills/ship-today/SKILL.md` directly if skill discovery is unavailable). Execute the approved `today/plan.md` in this development worktree, following `today/guardrails.md` and the end-of-day design. Start implementation immediately; no further design or plan review.

I am investigating live DES and CES in the stable `uat-hub` application. Keep that operational and do not modify its data, environment, working tree or processes. Establish safe dev data access and a separate port, then get both engines working in the V2-inspired frontend early. Keep the dev app runnable after each increment. Use real existing extracts, not synthetic results, and preserve validated financial logic.

Treat the next 2–3 hours as the main delivery timebox, not a promise or reason to wait. Prioritise must-have slices, then should-have slices, then optional work as time permits. Ship a smaller working result if the full target is too ambitious. Use Sonnet Medium/default; escalate only a specific hard problem if needed and available. Prefer one builder, deterministic tests and browser smoke checks; optionally delegate a disjoint task with a small handoff. No repeated AI reviews, oracle loops, generic framework, formal milestone gates or per-slice PR ceremony.

Work through multiple useful increments in this session without asking me to approve each. Update `today/status.md` after each working increment with launch instructions and checks so I can try the dev app while you continue. Never claim an unverified result or silently change methodology. Stop affected work for an actual blocker, and continue independent work where safe. Stop the session at the available time/credit limit, when the useful target is delivered, or when no safe work remains. Don't merge into stable or push anywhere.

Start now with the first incomplete slice. At the end report what works on actual DES/CES data, exact launch commands/port, checks performed, limitations, and the next highest-value task.
