# Sub-agent task packet and return contract

Use this template for every delegated package. Fill it in from the approved plan and actual repository. Do not send placeholders, unrelated design text, secrets or raw financial data in prompts. Reference approved local files and evidence locations; if the worker cannot access them, stop or use approved synthetic fixtures. Copy the relevant mandatory invariants into the packet even if AGENTS.md is also referenced. A generic instruction such as “implement M2” is insufficient.

## Parent → sub-agent

```text
ROLE: [bounded expertise]
TASK: [milestone / slice / work-package ID and one concrete deliverable]
ANALYST VALUE: [question/workflow this enables]
AUTHORITY:
- Read [actual AGENTS.md path], [approved design path + revision + exact sections],
  [approved amendment IDs/paths], [plan path + slice + acceptance IDs].
- Base revision [SHA or exact local diff]; reference repo revisions [actual].
- Relevant existing code/SQL/tests to inspect [paths and purpose].
- Applicable decisions, unresolved assumptions and approved fallbacks [explicit].
SCOPE:
- Engine, analytical grain, keys, sides, population/date scope [explicit].
- Inputs/outputs, schema/API contracts, dependency state [explicit].
- You may write only [paths]; [paths/repositories] are read-only.
- Worktree / isolated fixture directory [actual]; do not edit shared state.
- Non-goals [explicit]. Do not redesign, broaden scope, push, merge or retire.
CORRECTNESS:
- [Relevant exact financial definitions and invariants, including missing vs zero,
  presence vs assessability, denominator, raw vs projected and comparable grain.]
- [Relevant temporal, identity, provenance, consistency and row-conservation rules.]
- [Relevant security and data handling constraints; no external transfers.]
ACCEPTANCE:
- [AC IDs, positive/negative examples, expected observable outcomes and oracle.]
- [Verified commands/browser steps, or discover actual commands; never invent results.]
- Use synthetic data unless specifically authorised to use bounded real data in
  the approved environment. No shared live warehouse, registry or extraction writes.
STOP IF:
- Contracts conflict, critical spec missing, methodology unresolved, unapproved
  parity difference, missing reliable source metadata, environment or permission
  blocker, or material change required. Report evidence and decision needed.
RETURN:
- Use the return contract below. Include exact changed paths/diff and actual test
  evidence. Do not mark the milestone accepted or spawn further agents.
```

For read-only verification, replace write permissions with “no source changes; approved test outputs only”, provide the integrated revision/diff and ask for independent expectations before inspecting implementation conclusions. Ask for concrete counterexamples rather than generic quality commentary.

## Sub-agent → parent

```text
PACKAGE / BASE REVISION / REVIEWED REVISION:
STATUS: Complete / Partial / Blocked
DELIVERED: [observable behaviour, not just filenames]
CHANGED PATHS: [actual paths or none; diff/commit locator if applicable]
CONTRACTS USED: [design sections, amendment and acceptance IDs]
REUSE: [actual reference paths, preserved semantics, any deviations]
VERIFICATION:
- AC-ID | command or manual step | exit code/outcome | evidence locator
- Independent expected vs actual safe summary
- Explicit failed, skipped, unavailable, or unrun checks and why
REVIEW FINDINGS: [severity, evidence, consequence, recommended fix]
UNRESOLVED DECISIONS: [smallest required decision, options, recommendation]
INTEGRATION NOTES: [dependencies, order, conflicting paths, migration/rollback]
SECURITY/SCOPE: [any concerns; no sensitive material in return]
```

The parent must inspect actual diffs, resolve integration and rerun required gates. Sub-agent self-reported status is never a substitute for verified acceptance.
