# Python Selenium Automation Studio

A local Python web app for non-technical users to design and run browser automations using a visual block editor.

## Quick navigation

- Setup: [Quick start](#quick-start)
- Start/stop server: [Lifecycle management](#lifecycle-management)
- Frontend quality checks: [JavaScript linting](#javascript-linting)
- Canvas behavior: [Canvas interaction model](#canvas-interaction-model)
- Driver setup: [WebDriver configuration](#webdriver-configuration)
- Troubleshooting: [Troubleshooting](#troubleshooting)

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Design](docs/DESIGN.md)
- [Workflow Data Model](docs/WORKFLOW_DATA_MODEL.md)
- [Roadmap / Plan](docs/PLAN.md)
- [App.js Modularization Plan](docs/PLAN_APP_JS.md)
- [Quality Gates and PR Checklist](docs/QUALITY_GATES.md)
- [Architecture Decision Records](docs/adr/)

## Data Source of Truth

| Concern | Source of truth | Location | How to manage |
| --- | --- | --- | --- |
| Workflow definitions | JSON files | `data/workflows/*.json` | UI save/import/export, `POST /api/workflows`, `GET /api/workflows/{id}/export` |
| Global variables | JSON file | `data/global_variables.json` | UI Variables panel, `GET/POST /api/variables/global` |
| Run history (status + timestamps) | SQLite | `data/runs.sqlite3` (`runs` table) | UI run panel, `GET /api/runs`, `GET /api/runs/{id}` |
| Run logs | SQLite | `data/runs.sqlite3` (`run_logs` table) | UI Execution Logs, `GET /api/runs/{id}` |
| Run artifacts metadata | SQLite | `data/runs.sqlite3` (`run_artifacts` table) | `GET /api/runs/{id}` |
| Debug run exports | JSON files | `data/runs/run_<run_id>.json` | `GET /api/runs/{id}/export`, `scripts/run_db_admin.py export-run <run_id>` |
| Screenshots | PNG files | `data/runs/*.png` | Produced by `screenshot` node during execution |
| Run DB maintenance | SQLite operations | `data/runs.sqlite3` | UI buttons, `POST /api/system/run-db/vacuum`, `POST /api/system/run-db/prune`, `scripts/run_db_admin.py` |

## External libraries

Runtime libraries:

- Flask
  - Why: lightweight Python web framework for local API and page serving.
  - Where used: backend routes and API handlers.

- Selenium
  - Why: browser automation engine for executing workflow steps.
  - Where used: node execution logic for navigation, waits, clicks, typing, and screenshots.

- LiteGraph
  - Why: visual node-editor canvas for non-technical workflow authoring.
  - Where used: front-end graph rendering and connection interactions.

Testing libraries:

- pytest
  - Why: automated validation of run orchestration, API behavior, and normalization rules.
  - Where used: tests under the tests directory.

## What this MVP supports

- Visual block-based workflow designer (similar in spirit to n8n)
- Workflow save/load/edit
- JSON export/import for sharing workflows
- Selenium-driven execution of workflow steps
- Run logs with persisted history in SQLite and replay in UI
- Browser options (Chrome/Edge, headless toggle)
- Run DB operations in UI/CLI (stats, prune, vacuum, export-run)

## Supported node types

- `start`
- `decision`
- `open_url`
- `wait_for_element`
- `click`
- `type_text`
- `wait`
- `screenshot`
- `set_variable`
- `end`

## Programmatic workflow authoring

You can create and run workflows without using the UI canvas.

Suggested sequence:

1. `GET /api/workflows/schema` to fetch node and edge contract metadata.
2. Build a workflow JSON payload.
3. `POST /api/workflows/validate` to get machine-readable validation results.
4. `POST /api/workflows` to save when valid.
5. `POST /api/workflows/{id}/run` to execute.

Validation and save failures return clear error details and a schema path to support automatic repair-and-retry loops by an agent.

Run APIs are queue-backed. Start-run returns `202` when accepted, `429` when queue capacity is full (with a persisted rejected run record).

CLI example script:

```powershell
# Validate and save only
.venv\Scripts\python.exe scripts\workflow_cli_example.py

# Validate, save, run, and wait for completion
.venv\Scripts\python.exe scripts\workflow_cli_example.py --run --wait
```

Workflow run scripts (existing workflows):

```powershell
# Run by exact workflow name (queue-only)
.venv\Scripts\python.exe scripts\run_workflow.py --workflow-name "Demo 1 - Hello World: Basic Visit & Screenshot"

# Run by workflow id and wait for terminal status
.venv\Scripts\python.exe scripts\run_workflow.py --workflow-id <workflow_id> --wait --timeout 900

# While waiting, auto-resolve manual wait gates
.venv\Scripts\python.exe scripts\run_workflow.py --workflow-name "Demo 11 - Human-in-the-Loop Approval Gate" --wait --wait-gate-action continue

# Cancel a queued/running run by run id
.venv\Scripts\python.exe scripts\run_workflow.py --workflow-id <workflow_id> --cancel-run-id <run_id>

# Simpler runner variant (exact name match only)
.venv\Scripts\python.exe scripts\run_workflow_cli.py --workflow-name "Demo 3 - E-Commerce Product Scout" --wait
```

Interactive menu (text UI):

```powershell
# Launch interactive workflow menu
.venv\Scripts\python.exe scripts\workflow_cli_menu.py

# Use a non-default server
.venv\Scripts\python.exe scripts\workflow_cli_menu.py --base-url http://127.0.0.1:5001
```

The interactive menu supports listing workflows, running workflows, queue summary,
run status JSON, run log viewing, run watching, and run cancellation.

Run DB management (SQLite source of truth):

```powershell
# Show DB stats
.venv\Scripts\python.exe scripts\run_db_admin.py status

# Vacuum DB
.venv\Scripts\python.exe scripts\run_db_admin.py vacuum

# Keep most recent 200 runs
.venv\Scripts\python.exe scripts\run_db_admin.py prune --keep-last 200
```

Run log and DB maintenance semantics:

- Vacuum: compacts and rebuilds the SQLite run database file to remove fragmentation and reclaim free pages. Best used as periodic maintenance, especially after large prune operations.
- Prune: deletes persisted older run history from the run database based on a retention target (for example keep last N runs).
- Clear logs (UI): clears the current on-screen Execution Logs view only. It does not delete persisted run history from SQLite.

Typical workflow:

1. Prune to enforce history retention.
2. Vacuum to reclaim file space.
3. Clear logs only when you want to declutter the current UI view.

## Project structure

- `run.py` - app entrypoint
- `app/main.py` - Flask API and routes
- `app/storage.py` - workflow and run persistence
- `app/run_manager.py` - bounded run queue, worker pool, cancellation orchestration
- `app/engine.py` - Selenium workflow execution engine
- `app/workflow_contract.py` - schema metadata, canonical labels, workflow validation
- `templates/index.html` - UI shell
- `static/app.js` - frontend editor and API calls
- `static/styles.css` - styling
- `data/workflows/` - saved workflow JSON files
- `data/runs.sqlite3` - source of truth for run history, logs, and artifacts
- `data/runs/` - debug artifacts (run JSON exports, screenshots)

## Lifecycle management

`manage.ps1` is the recommended way to start, stop, and maintain the server.
It tracks the server process via a `.server.pid` file and captures all output to `.server.log`.

### Commands

| Command | Description |
| --- | --- |
| `.\manage.ps1 start` | Start the server in the background |
| `.\manage.ps1 stop` | Stop the running server |
| `.\manage.ps1 restart` | Stop then start |
| `.\manage.ps1 status` | Show PID, uptime, port state, log size, and artifact count |
| `.\manage.ps1 cleanup` | List and optionally delete run artifacts in `data\runs\` |
| `.\manage.ps1 logs` | Live-tail the server log (Ctrl+C to exit) |

### Options

| Flag | Default | Description |
| --- | --- | --- |
| `-Port` | `5000` | TCP port to bind |
| `-BindHost` | `127.0.0.1` | Bind address |
| `-ChromeDriverPath` | _(empty)_ | Path to `chromedriver.exe` |
| `-EdgeDriverPath` | _(empty)_ | Path to `msedgedriver.exe` |
| `-FlaskDebug` | on | Enable Flask debug mode explicitly (already default) |
| `-NoFlaskDebug` | off | Disable Flask debug mode |
| `-KeepLogs` | off | Retain `.server.log` on stop/restart |

### Examples

```powershell
# Basic start
.\manage.ps1 start

# Start with explicit driver paths (debug is on by default)
.\manage.ps1 start `
    -ChromeDriverPath "C:\Code\ChromeDriver\chromedriver.exe" `
  -EdgeDriverPath   "C:\Code\EdgeDriver\msedgedriver.exe"

# Start with debug disabled
.\manage.ps1 start -NoFlaskDebug

# Check what's running
.\manage.ps1 status

# Watch live server output
.\manage.ps1 logs

# Restart after a code change
.\manage.ps1 restart

# Clean up old run artifacts
.\manage.ps1 cleanup
```

### Generated files

| File | Purpose |
| --- | --- |
| `.server.pid` | PID of the running server process; deleted on stop |
| `.server.log` | Combined stdout/stderr from Flask; deleted on stop (unless `-KeepLogs`) |

Both files are git-ignored.

## Quick start

### 1. Install dependencies

```powershell
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

> **Artifactory pip mirror** — this environment is configured to pull from an internal PyPI mirror via `.venv\pip.ini`.
> The `.venv` directory must exist before adding the file, and the URL must include `/api/pypi/`.

### 2. Start the server

```powershell
.\manage.ps1 start `
    -ChromeDriverPath "C:\Code\ChromeDriver\chromedriver.exe" `
    -EdgeDriverPath   "C:\Code\EdgeDriver\msedgedriver.exe"
```

### 3. Open the app

```text
http://127.0.0.1:5000
```

### After making code changes

```powershell
.\manage.ps1 restart `
    -ChromeDriverPath "C:\Code\ChromeDriver\chromedriver.exe" `
    -EdgeDriverPath   "C:\Code\EdgeDriver\msedgedriver.exe"
```

## JavaScript linting

The project uses ESLint for frontend code quality checks in `static/**/*.js`.

```powershell
# Run lint checks
npm run lint

# Auto-fix safe issues
npm run lint:fix

# CI mode (fails on warnings)
npm run lint:ci

# Legacy audit for static/app.js (reports warning debt)
npm run lint:app:audit
```

Notes:

- ESLint config is defined in `eslint.config.cjs` (flat config).
- Third-party `static/litegraph.js` is excluded from linting.
- `static/app.js` currently uses a legacy override for `no-unused-vars` and `no-redeclare`; new files under `static/**/*.js` use stricter recommended defaults.

## JavaScript tests

JavaScript tests run with Vitest in Node and currently focus on frontend script safety checks.

```powershell
# Run JS tests once
npm run test:js

# Watch mode while developing
npm run test:js:watch

# Combined JS quality gate (CI-friendly)
npm run check:js

# Full repo quality gate (frontend + backend tests)
npm run check:all

# Frontend tests with coverage threshold enforcement
npm run test:js -- --coverage
```

Notes:

- Test config is defined in `vitest.config.cjs`.
- JS tests live under `tests-js/**/*.test.cjs`.
- DOM interaction tests use jsdom (for example, user-agent preset control behavior).
- Coverage groups include editor/workflow CRUD/search/sort/status rendering and workflow import/export action/error paths.
- Coverage groups include run lifecycle and observability behavior: run start/polling/backoff/timeout, run history replay/session dividers, screenshot-hint forwarding, log rendering, and artifact-link extraction.
- Coverage groups include browser/settings behavior: profile defaults, positive-int coercion, schema-driven user-agent preset loading/filtering/rebuild/apply/sync, and alignment-warning/HAR-hint flows.
- Coverage groups include canvas and geometry behavior: grid/pixel transforms, snap rounding, path-point sampling, decision edge-label overlays, connector insertion logic/menu/plus-controls, drag-to-empty insertion from connection anchors, and zoom/grid synchronization controls.
- Coverage groups include panel and UI controls: run-button busy state, metrics visibility toggles, log-panel follow/verbosity/metrics actions, panel collapse/resize restore/drag behavior, and logs-panel resize persistence/collapse-snap behavior.
- Coverage groups include helper and normalization behavior: variable typing/parse/serialize roundtrips, decision expression normalization/stringification, screenshot mode/config normalization, node-category resolution, and API JSON parse diagnostics.
- Coverage groups include system stats and maintenance behavior: run metrics chips, storage buffer stats formatting, node-plugin stats/warning state, run-db refresh/vacuum/prune action flows, and stats polling lifecycle.
- Coverage groups include bootstrap/theme/tooltip behavior: seeded-vs-scaffold initialization branches, startup warning-log fallbacks, night-mode preference apply/persist fallbacks, and tooltip lifecycle/reposition flows.
- Frontend source-attributed suites execute real `static/app.js` logic with bootstrap neutralized in-test.
- Coverage thresholds are enforced when running with `--coverage` (see `vitest.config.cjs`).
- Harness-retirement status (2026-07-29): legacy extracted-function frontend harness suites have been retired. Frontend coverage suites now execute real `static/app.js` source with bootstrap neutralized in-test, plus two intentional static checks (`tests-js/frontend_wiring.test.cjs`, `tests-js/static_app_sanity.test.cjs`).
- Latest source-attributed coverage snapshot (2026-07-29): Statements 46.85%, Branches 44.09%, Functions 48.85%, Lines 47.92%.

### JavaScript test hardening checklist

Use this checklist when adding or refactoring frontend tests to keep the suite stable and low-flake.

- Control startup side effects: when source-attributed tests execute `static/app.js`, neutralize the trailing bootstrap call in-test so assertions are not coupled to app startup network/timer behavior.
- Recreate state per test: reset DOM and test doubles in `beforeEach` to avoid cross-test leakage.
- Keep mocks realistic: for import flows, use real `File` objects and `FormData`-compatible inputs instead of plain object stand-ins.
- Stabilize async assertions: wait through microtasks and at least one macrotask tick before asserting post-event async outcomes.
- Assert behavior, not internals: prefer assertions on observable outcomes (rendered HTML fragments, callback effects, state transitions) over private implementation details.
- Avoid locale/timezone brittleness: for timestamp formatting, assert shape/patterns where possible instead of one exact locale-rendered string.
- Use tolerant error assertions: when runtime wraps errors (for example `Error: ...`), assert meaningful substrings unless exact text is part of the contract.
- Keep source pilots incremental: convert high-value paths in small slices and rerun coverage/check gates after each slice.
- Always run the gate: validate with `npm run check:js`; for coverage work, also run `npm run test:js -- --coverage` and record metric changes.

## Canvas interaction model

- Grid snap uses a top-left anchor point on each node.
- The anchor visualization (diamond + crosshair) is only shown for the selected node.
- Zoom controls visible grid density and snap precision together:
  - zooming in increases intersection density and allows finer snap placement
  - zooming out decreases intersection density and uses coarser snap placement
- Re-center computes bounds from rendered node rectangles so centering stays accurate at any zoom and pan level.
- Node creation is canvas-first:
  - double-click empty canvas to open Add Node
  - right-click empty canvas to open the canvas menu
  - click connector plus buttons to insert along an edge
- Canvas menu controls are context-menu based (not fixed toolbar based):
  - zoom in, zoom out, reset zoom, and re-center
  - snap enable and disable
  - day and night mode toggle
  - grid intensity slider
- Node context menus support multi-select actions:
  - collapse and expand
  - copy (session clipboard)
  - clone
  - remove
- Clipboard behavior:
  - copy stores nodes in memory for cross-workflow paste in the same session
  - connector-plus paste performs edge insertion and strips Start/End clipboard nodes before reconnecting

Wait-node editor behavior:

- Wait node form fields are mode-aware in the canvas editor:
  - `duration` mode shows `seconds`.
  - `manual` mode shows `timeout_seconds` and `timeout_action`.
- Switching mode updates field visibility immediately.

## WebDriver configuration

If run logs show "Unable to obtain driver", provide an explicit driver path.

**Option 1 — manage.ps1 flags** (recommended):

```powershell
.\manage.ps1 start `
    -ChromeDriverPath "C:\Code\ChromeDriver\chromedriver.exe" `
    -EdgeDriverPath   "C:\Code\EdgeDriver\msedgedriver.exe"
```

**Option 2 — environment variables** (manual fallback):

```powershell
$env:CHROMEDRIVER_PATH = "C:\Code\ChromeDriver\chromedriver.exe"
$env:EDGEDRIVER_PATH   = "C:\Code\EdgeDriver\msedgedriver.exe"
.venv\Scripts\python.exe run.py
```

Notes:

- The driver version must match your installed browser major version.
- Leave path fields blank to use Selenium Manager auto-resolution.

## Troubleshooting

### Server does not start

- Check status:

```powershell
.\manage.ps1 status
```

- View logs:

```powershell
.\manage.ps1 logs
```

- Restart with explicit driver paths:

```powershell
.\manage.ps1 restart `
  -ChromeDriverPath "C:\Code\ChromeDriver\chromedriver.exe" `
  -EdgeDriverPath   "C:\Code\EdgeDriver\msedgedriver.exe"
```

### Increase server log verbosity

Use `APP_LOG_LEVEL` to control server-side application log detail.

```powershell
$env:APP_LOG_LEVEL = "DEBUG"
.\manage.ps1 restart
```

Common values: `DEBUG`, `INFO`, `WARNING`, `ERROR`.

### Unable to obtain driver

- Verify `chromedriver.exe` or `msedgedriver.exe` exists at the configured path.
- Confirm browser and driver major versions match.
- If using env vars, set them in the same terminal session before startup.

## Example workflow ideas

- Reserve workstation:
  - `start -> open_url -> wait_for_element -> click -> type_text -> click -> screenshot -> end`
- Open ServiceNow ticket:
  - `start -> open_url -> wait_for_element -> type_text -> type_text -> click -> screenshot -> end`
- Timesheet entry:
  - `start -> open_url -> wait_for_element -> click -> type_text -> click -> end`

## Run Artifact Retention

- Run history source of truth is SQLite: `data/runs.sqlite3`.
- `data/runs/*.json` and `data/runs/*.png` are debug artifacts and are git-ignored.
- This keeps repository history clean while allowing local troubleshooting.
- If you need medium-term metrics, periodically export summarized run metadata (for example: workflow name, status, started_at, finished_at, duration) to a separate tracked dataset or analytics sink.

## Current verification baseline

- Automated tests: `25 passed` (latest local run).

## Notes and next enhancements

- Runs now execute through a bounded background queue with status polling and cancellation.
- Add credential vault support and secret field masking before real enterprise rollout.
- Add role-based access, audit history, workflow versioning, and approval flows.
- Add reusable sub-workflows and richer condition/branch nodes.

### Quick Ops

Port conflict search:

```powershell
Get-NetTCPConnection -LocalPort 5000 -State Listen -ErrorAction SilentlyContinue | Select-Object OwningProcess ; netstat -ano | findstr ":5000"
```

Stop process command:

```powershell
Stop-Process -Id 32892 -Force ; Start-Sleep -Milliseconds 1000
```
