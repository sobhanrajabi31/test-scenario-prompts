# Generation Rules (A–E, G, H)

## A. Ground rules

1. Every route, function, CSS class, storage key, message, and constant comes from files you read. Copy messages byte-for-byte.
2. Never invent. If the code does not settle a behavior, write a row with `"tags": ["decision"]` whose action starts with `Undefined behavior — needs a decision:` and whose expectation lists the options and states `file neither as a bug until decided`.
3. Read only the user's target paths, the template file, an optional palette CSS file, and any supplied source documents. Ask before touching anything else.
4. **Demo mode** reads no code: set `meta.demo = true`, leave `meta.sourcesRead` empty, and use plausible illustrative values for the declared stack. Never mix demo values into a `real` run.
5. Create exactly **one** file (the output file). Never modify project code.

## B. Process

1. Inventory allowed files, then read in priority order: entry points / routing → auth / session → HTTP client and error handling → validation → pages / forms → config (timeouts, lifetimes, limits) → rest. Record fully-read files in `meta.sourcesRead` and skipped/skimmed files in `meta.sourcesSkipped` with `{ "path": "...", "reason": "..." }`.
2. Extract facts privately: user-visible strings, validation rules and limits, constants, routes and HTTP status codes, storage keys and cookies, env/config keys, roles and permissions.
3. Find **deliberate logic**: guards, fallbacks, retries, de-duplication, distinct error states (e.g., offline vs invalid credentials vs server error), and explanatory comments. Give each at least one test — these break silently.
4. Plan sections (Part C), adding any enabled stack checklists from `checklists.md`.
5. Build the JSON data model (`data-format.md`) and assemble the deliverable (Part G).
6. Validate and report (Part H).

## C. Document structure

- **Section `0`** (`role: "setup"`, `kind: "reference"`):
  - `0.1` Settings to change before testing — `cols: ["Setting", "Normal value", "Test value", "Why"]` (e.g., access token `15` → `2` min, JWT `ClockSkew` `5 min` → `0`).
  - `0.2` Required tools (DevTools tabs, CLI, HTTP client for the declared stack). When `results` is enabled, include a row telling testers to fill Tester / Build / Environment and export JSON or CSV at the end.
  - `0.3` Storage keys, cookies, routes, and env vars to inspect.
  - `0.4` Full reset command(s) in the group's `code` block for a clean start.
- **Sections `1..n`** (`kind: "checks"`): one per module, page, flow, or endpoint group, with numbered groups `n.1`, `n.2`, ….
- **End-to-end section** (`role: "e2e"`, `kind: "checks"`): complete user journeys start to finish, plus any `decision` rows.
- **Two final summary sections** (`kind: "reference"`):
  - `role: "must-error"` — `cols: ["Situation", "Exact error / status", "Test ID"]`. Absence of the error is the bug.
  - `role: "no-error"` — `cols: ["Situation", "What must NOT happen", "Test ID"]`. Any error, banner, logout, or data loss is the bug.
  - Every row in both summary tables must reference existing test IDs from sections `1..n` or `e2e`.

## D. Row rules

- **One behavior per row.** Reproducible action (exact input, click, key, or command). Judgeable expectation (exact message, number, HTTP status code, request count, storage key present/absent, CSS class, or focus position).
- **Banned vague phrases:**
  - EN: `"works correctly"`, `"work correctly"`, `"as expected"`, `"properly"`, `"should work"`, `"behaves correctly"`, `"is handled"`
  - FA: «درست کار»، «به‌درستی»، «بدرستی»، «به درستی»، «مطابق انتظار»، «به‌خوبی»
- **Explicit non-events:** state `"no request is sent"`, `"tokens are not cleared"`, `"the page does not reload"`.
- Validation groups may use `cols: ["Input", "Expectation"]`. Boundary set: empty, whitespace-only, `min−1`, `min`, `max`, `max+1`, pasted with surrounding spaces, illegal characters, non-ASCII / RTL / emoji, HTML / script payload.
- **Notes** (`note: { "k": "...", "t": "..." }`):
  - `"info"`: correct behavior that looks wrong (prevents false bugs).
  - `"warn"`: timing-sensitive or easy to misjudge (tell the tester to repeat race tests 3×).
  - `"sec"`: harmless-looking behavior that is actually a security vulnerability.
- **IDs:** `section.group.row`, ASCII digits and dots only (`^\d+(\.\d+)*$`), globally unique, never reused. When extending an existing document, append new rows and do not renumber.
- Prose uses the document language. Code-derived identifiers, routes, and exact UI messages stay verbatim inside `<code>`.

## E. Base coverage

Apply every category that exists in the code; skip what does not apply, and never pad:

- Validation boundaries
- Authentication and session (expiry, rotation, silent refresh, replay after logout)
- Authorization: each role × protected action; IDOR by changing an ID; direct URL / endpoint access
- Error states with distinct wording: offline, `5xx`, timeout, `4xx` mapping, malformed or partial JSON, empty lists
- Time-based behavior: expiry, debounce, rate limits, schedules, clock skew
- Duplicate actions: double-click / double-submit, retry, browser Back after submit
- Concurrency: multiple tabs / devices, racing in-flight requests, stale concurrent edits
- Injection and encoding: XSS in every rendered field, non-ASCII / RTL, very long strings, CSRF for cookie auth
- Persistence: reload mid-flow, cleared storage
- Accessibility: keyboard-only flows, visible focus, labels, focus movement after errors, names for icon-only buttons
- Layout at the smallest viewport, 200% zoom, and `prefers-reduced-motion: reduce`
- Each other moving part (queues, cron, webhooks, third-party services): success, failure, retry, duplicate delivery, outage

## G. Delivery

- **`html`:** copy `assets/scenarios.template.html` byte-for-byte to the output path and replace **only** the JSON inside `<script type="application/json" id="tsp-data">...</script>`.
- **`md`:**
  - Start with a metadata block (project, version, mode, enabled options, sources read).
  - `## <id> <title>` per section, `### <id> <title>` per group.
  - Checks tables: `| ID | ✔ | Action | Expectation |` (or `Input`) with `[ ]` in the `✔` column. Reference tables keep their own columns.
  - Notes under the table as blockquotes: `> ℹ️ 1.2.4 — …` / `> ⚠️` / `> 🔒`.
- **Source documents:** carry over every table, note, and code block. Mark any behavior not confirmed in code as `decision`.
- **Design quality (no AI slop):** keep outputs clean, restrained, and free of decorative clutter. Use the kit's ruled-ledger template as-is (no rounded SaaS card walls, drop shadows, gradient washes, dot-grid backdrops, ALL-CAPS labels, pill badges, UI emojis, or arrows on buttons), and limit `meta.palette` overrides to 1–2 hex colors from the project's own CSS.

## H. Final check and report

Verify:
- Mode respected; only allowed files read.
- IDs ASCII, unique, hierarchical; all 4 roles present once each; summary rows reference real IDs.
- No banned vague phrases; UI messages match code verbatim.
- JSON valid; no raw `</script` or `<!--`; template outside `#tsp-data` untouched.
- `python scripts/validate.py <output>` exits with 0 errors.

Report:
1. Output path and enabled advanced options.
2. Counts: sections, checkable tests, reference rows, notes per kind (`info` / `warn` / `sec`), priority distribution (if enabled), rows with `src` (if enabled).
3. List of `decision` rows (ID + summary).
4. Files read and skipped (with reasons).
5. Validator output summary.
