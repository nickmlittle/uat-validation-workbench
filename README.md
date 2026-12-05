# Financial Risk UAT Validation Workbench

Standalone proof of concept using entirely synthetic financial risk data. The repository is prepared for local development; application behavior and design are intentionally left to the implementation phase.

## Requirements

- Node.js 20 or newer
- npm

## Start development

```sh
npm install
npm run dev
```

Open <http://127.0.0.1:5173>. The lightweight server watches files and reloads the browser when they change. No external service, API, credentials, or proprietary data is required.

## Repository layout

- `src/` — application code, including `components/` for shared UI when needed
- `data/` — synthetic data and fixtures
- `docs/` — project documentation
- `tests/` — automated and browser verification
- `scripts/` — small development utilities

The directories are intentionally unpopulated until product requirements are supplied.

## Verification

Use the configured browser tooling to open the local server and capture screenshots during visual review. Store durable visual evidence only when explicitly needed; generated screenshots and test output are ignored by Git. See [AGENTS.md](AGENTS.md) for the visual verification expectations.
