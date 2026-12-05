## Repository boundaries

This repository is the active implementation of the new UAT validation workbench.

- uat-hub is a read-only reference for existing Snowflake queries, analytical methodology and validated business logic.
- uat-validation-workbench is a read-only reference for the preferred product experience and visual design.
- All new implementation and documentation must reside in uat-workbench-v2.
- Do not blindly inherit legacy architecture or technical debt.
- Preserve analytical correctness and establish parity before retiring existing capabilities.
- Follow the approved target solution design and implementation plan.
- Do not reopen agreed architectural decisions without a compelling, documented reason.
