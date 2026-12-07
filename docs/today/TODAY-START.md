# UAT Hub — today's delivery kit

**Goal:** keep investigating DES and CES in the stable application while Copilot evolves a separate development worktree towards the actual V2 frontend. Get useful real-data increments today. The whole V2 architecture is not the target for today.

## 1. Set up once (before breakfast)

From your existing `uat-hub` directory in PowerShell:

```powershell
git status --short
git worktree list
git worktree add -b feature/meridian-today ../uat-hub-dev HEAD
cd ../uat-hub-dev
```

Use a fresh branch/path if those names already exist; never force or reset the existing worktree. HEAD includes committed changes only. If important working code is uncommitted, preserve it and decide which commit/changes the dev worktree should start from; do not blindly commit local data or secrets. Leave the original app running. Extract this kit **into the development worktree root**, preserving `.github/skills/` and `today/`. Do not extract over the stable application. The kit does not replace AGENTS.md. Existing repo instructions apply; if they mandate a conflicting process, resolve that conflict explicitly rather than silently ignoring it.

Start Copilot in the dev worktree. All three repositories and real data must remain in the approved corporate environment. The worktree is code isolation, not a filesystem security boundary: keep dev outputs/config writable only in dev paths and prefer copies of completed extracts unless safe read-only access can be enforced and verified. No shared writable caches or findings. Never install dependencies or change global/shared environment settings in a way that interrupts the stable app.

## 2. Run the three sessions

| Session | Paste / invoke | Suggested model effort | Target effort (not a guarantee) |
|---|---|---|---|
| A — review + design | `Read today/01-review-design.md and execute it.` | Claude Sonnet High | 10–15 min |
| B — lightweight plan | `Read today/02-build-plan.md and execute it.` | Claude Sonnet Medium | 5–10 min |
| C — build | `Read today/03-ship.md and execute it using /ship-today.` | Claude Sonnet Medium | Main development block; ship increments |

Use Sonnet High only for a specific hard matching, data or UI integration problem. These are suggested settings if available, not required model identifiers. Fresh sessions are useful between A/B/C; reuse the same build session if efficient. Do not start more planning/review sessions. Approve the design/plan with a quick glance at the outputs; no independent acceptance review unless a specific material risk warrants it.

A writes `today/design.md`; B writes `today/plan.md` and initialises `today/status.md`; C updates the status and leaves working local code. After C, if interrupted or continuing later: `Use /ship-today to resume from today/status.md and deliver the next useful increment within the remaining timebox.`

Copilot CLI: `/skills list` to verify `ship-today`; `/skills reload` if added during an active session. If discovery is unavailable, tell it to read `.github/skills/ship-today/SKILL.md` directly and follow it. This is an instruction skill, not an executable scheduler. GitHub documentation: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills

## 3. What you should get

- A dev app on a separate localhost port, with actual DES and CES data, and an untouched stable app.
- An integrated V2-inspired shell and Explore workflow, not another standalone dashboard.
- Useful Pulse and specific DES/CES monitors as capacity permits, using existing data and financial logic.
- A concise launch command, evidence of checks and an honest list of what's not ready.

Build in the order agreed in the plan, keeping both engines accessible. You can try each completed increment without moving your operational investigation to it. Do not merge/promote automatically; use an explicit analyst decision. Avoid two agents editing the same files or operating the same mutable data. Optional parallel work is limited to clearly disjoint tasks after shared contracts are settled. No pushes, external uploads, or PR creation required for today's local work.

Timeboxes guide prioritisation, not promises. If a capability is too expensive or unsupported, ship a smaller honest increment instead. If stable data or validated calculations are at risk, stop the affected work and preserve everything else.
