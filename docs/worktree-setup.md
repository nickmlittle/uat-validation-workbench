This is the isolated uat-hub development worktree.

The original uat-hub directory remains my live DES and CES investigation environment.

Configure this worktree so that it can run the existing application against actual completed DES and CES extracts.

Reuse existing source data read-only where safe. Otherwise, create an isolated copy.

Keep generated outputs, findings, caches, temporary files and other mutable data separate.

Use the existing Python environment where appropriate, without modifying dependencies used by the operational application.

Configure a separate localhost port.

Disable automatic Snowflake extraction from this development instance by default.

Do not modify the original uat-hub working directory or interrupt its running application.

Keep this setup lightweight. Verify that both DES and CES work in the development environment, then proceed with today/01-review-design.md.
