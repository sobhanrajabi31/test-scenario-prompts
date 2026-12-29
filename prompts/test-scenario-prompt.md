# Test Scenario Book: generator prompt (v2, base)

> Replace every `<<FILL: …>>` in the PROFILE. Optional fields may be `-`. Do not edit anything below the PROFILE.
> Needs the kit's template: `skills/test-scenario-book/assets/scenarios.template.html` (copy it into your project or give its path).

## PROFILE

- Mode: <<FILL: real | demo>>  (real = scenarios from the code at Target paths; demo = no code read, clearly labelled example data)
- Target paths: <<FILL: files/folders to read, relative to the project root>>
- Template file: <<FILL: path to scenarios.template.html>>
- Validator (optional): <<FILL: path to validate.py, or ->>
- Source documents to carry over (optional): <<FILL: existing test docs/specs, or ->>
- Project name: <<FILL: short name, e.g. catalog-service>>
- Project type: <<FILL: web-spa | web-ssr | api | mobile | desktop | cli | library | other>>
- Backend stack: <<FILL>>
- Frontend / client stack: <<FILL>>
- Other moving parts (queues, cron, webhooks, third-party services): <<FILL: … or none>>
- Supported browsers / devices / smallest viewport (optional): <<FILL: e.g. Chrome+Firefox, 360px, or ->>
- Document language: <<FILL: e.g. English, Persian>>
- Text direction: <<FILL: ltr | rtl>>
- Numerals: <<FILL: latn (0-9) | arabext (۰-۹)>>
- Fonts (optional): body <<FILL>> · code <<FILL>>
- Theme: <<FILL: dark | light | auto>>
- Palette source (optional): <<FILL: a CSS file inside Target paths with the product's color variables, or ->>
- Output format: <<FILL: html | md>>
- Output file: <<FILL: e.g. docs/qa/scenarios.html>>

## A. Ground rules

1. Every route, function, CSS class, storage key, message, and constant comes from files you read. Copy messages byte-for-byte.
2. Never invent. If the code does not settle a behavior, write a row with `"tags": ["decision"]` whose action starts with `Undefined behavior — needs a decision:` and whose expectation lists the options and states `file neither as a bug until decided`.
3. Read only **Target paths**, **Template file**, **Palette source**, and **Source documents**. Ask before touching anything else.
4. **Demo mode** reads no code: set `meta.demo = true`, leave `meta.sourcesRead` empty, and use plausible illustrative values for the declared stack. Never mix demo values into a `real` run.
5. Create exactly **one** file (the Output file). Never modify project code.
6. If any required PROFILE field still contains `<<FILL`, stop and ask before proceeding.

## B. Process

1. Inventory the allowed files, then read in priority order: entry points / routing → auth / session → HTTP client and error handling → validation → pages / forms → config (timeouts, lifetimes, limits) → rest. Record every fully-read file in `meta.sourcesRead` and every skipped or skimmed file in `meta.sourcesSkipped` with `{ "path": "...", "reason": "..." }`.
2. Extract facts privately: user-visible strings, validation rules and limits, constants, routes and HTTP status codes, storage keys and cookies, env/config keys, roles and permissions.
3. Find **deliberate logic**: guards, fallbacks, retries, de-duplication, distinct error states (such as offline vs invalid credentials vs server error), and explanatory comments. Give each at least one test — these break silently.
4. Plan the output document sections (Part C).
5. Write the data model (Part F) and assemble the deliverable (Part G).
6. Run the self-check, run the validator if provided, and report (Part H).

## C. Document structure

- **Section `0`** (`role: "setup"`, `kind: "reference"`):
  - `0.1` Settings to change before testing — `cols: ["Setting", "Normal value", "Test value", "Why"]` (e.g. access token `15` → `2` min, JWT `ClockSkew` `5 min` → `0`).
  - `0.2` Required tools (DevTools tabs, CLI, HTTP client appropriate for the declared stack).
  - `0.3` Storage keys, cookies, routes, and env vars to inspect.
  - `0.4` Full reset command(s) in the group's `code` block for a clean start.
- **Sections `1..n`** (`kind: "checks"`): one section per module, page, flow, or endpoint group, with numbered groups `n.1`, `n.2`, ….
- **End-to-end section** (`role: "e2e"`, `kind: "checks"`): complete user journeys from start to finish, plus any `decision` rows.
- **Two final summary sections** (`kind: "reference"`):
  - `role: "must-error"` — `cols: ["Situation", "Exact error / status", "Test ID"]`. Absence of the error is the bug.
  - `role: "no-error"` — `cols: ["Situation", "What must NOT happen", "Test ID"]`. Any error, banner, logout, or data loss is the bug.
  - Every row in both summary tables must reference existing test IDs from sections `1..n` or `e2e`.

## D. Row rules

- **One behavior per row.** The action is reproducible (exact input, click, key, or command). The expectation is **judgeable**: exact message, number, HTTP status code, request count, storage key present/absent, CSS class, or focus position.
- **Banned vague phrases:** `"works correctly"`, `"work correctly"`, `"as expected"`, `"properly"`, `"should work"`, `"behaves correctly"`, `"is handled"`, or any wording two testers could judge differently.
- **State non-events explicitly:** `"no request is sent"`, `"tokens are not cleared"`, `"the page does not reload"`.
- Validation groups may use `cols: ["Input", "Expectation"]`. Boundary set: empty, whitespace-only, `min−1`, `min`, `max`, `max+1`, pasted with surrounding spaces, illegal characters, non-ASCII / RTL / emoji, HTML / script payload.
- **Notes** (`note: { "k": "...", "t": "..." }`):
  - `"info"`: correct behavior that looks wrong (prevents false bug reports).
  - `"warn"`: timing-sensitive or easy to misjudge (tell the tester to repeat race tests 3×).
  - `"sec"`: harmless-looking behavior that is actually a security vulnerability.
- **IDs** follow `section.group.row` — ASCII digits and dots only (`^\d+(\.\d+)*$`), globally unique, never reused. When extending an existing document, append new rows and do not renumber.
- Prose uses the Document language. Code-derived identifiers, routes, and exact UI messages stay verbatim inside `<code>`.

## E. Coverage

Apply every category that exists in the code; skip the ones that do not apply, and never pad:

- Validation boundaries
- Authentication and session (expiry, rotation, silent refresh, replay after logout)
- Authorization: each role × protected action; IDOR by changing an ID; direct URL / endpoint access
- Error states, each with distinct wording: offline, `5xx`, timeout, `4xx` mapping, malformed or partial JSON, empty lists
- Time-based behavior: expiry, debounce, rate limits, schedules, clock skew
- Duplicate actions: double-click / double-submit, retry, browser Back after submit
- Concurrency: multiple tabs / devices, racing in-flight requests, stale concurrent edits
- Injection and encoding: XSS in every rendered field, non-ASCII / RTL, very long strings, CSRF for cookie auth
- Persistence: reload mid-flow, cleared storage
- Accessibility: keyboard-only flows, visible focus, labels, focus movement after errors, names for icon-only buttons
- Layout at the smallest viewport, 200% zoom, and `prefers-reduced-motion: reduce`
- Each other moving part (queues, cron, webhooks, third-party services): success, failure, retry, duplicate delivery, outage

## F. Data format (`schema: 2`)

Embed a single JSON object inside `<script type="application/json" id="tsp-data">`:

```json
{
  "schema": 2,
  "meta": {
    "title": "catalog-service — Manual QA Scenario Book",
    "project": "catalog-service",
    "version": "2026-12-26.1",
    "generated": "2026-12-26",
    "lang": "en",
    "dir": "ltr",
    "numerals": "latn",
    "theme": "dark",
    "fonts": { "body": "Inter", "code": "JetBrains Mono" },
    "palette": { "accent": "#4c8dff" },
    "demo": false,
    "sourcesRead": ["src/login.js"],
    "sourcesSkipped": [],
    "features": {},
    "labels": {}
  },
  "sections": [
    {
      "id": "0",
      "title": "Environment setup",
      "kind": "reference",
      "role": "setup",
      "groups": [
        {
          "id": "0.1",
          "title": "Settings",
          "cols": ["Setting", "Normal value", "Test value", "Why"],
          "code": "localStorage.clear(); location.reload();",
          "rows": [
            { "id": "0.1.1", "cells": ["<code>AccessTokenMinutes</code>", "<code>15</code>", "<code>2</code>", "Runs expiry checks in 2 min."] }
          ]
        }
      ]
    },
    {
      "id": "1",
      "title": "Login",
      "kind": "checks",
      "groups": [
        {
          "id": "1.1",
          "title": "Email boundaries",
          "cols": ["Input", "Expectation"],
          "rows": [
            {
              "id": "1.1.1",
              "a": "Enter three spaces <code>   </code> and click <b>Sign in</b>.",
              "e": "<code>Email is required.</code>; <b>no request is sent</b>.",
              "note": { "k": "info", "t": "Only email is trimmed; passwords are not." }
            }
          ]
        }
      ]
    }
  ]
}
```

- **Section kinds:** `"checks"` (interactive pass/fail/N-A rows) and `"reference"` (read-only table using `cols` + `cells`).
- **Required section roles** (each used exactly once): `"setup"`, `"e2e"`, `"must-error"`, `"no-error"`.
- **Rich-text allowlist** (in `a`, `e`, `note.t`, `intro`, `cells`): only `<b>`, `<strong>`, `<i>`, `<em>`, `<code>`, `<kbd>`, `<br>` with **no attributes**.
- Do **not** pre-escape `&`, `<`, or `>` as `&amp;`/`&lt;`/`&gt;` inside JSON strings — the template escapes them automatically. For any literal `<` outside the allowed tags (such as XSS payloads), serialize it as `\u003c` in the JSON text. Raw `</script` and `<!--` must never appear inside the data block.
- Bump `meta.version` whenever rows change — it forms part of the `localStorage` key (`tsp:v2:<project>:<version>`).
- `meta.palette`: hex values only (`#RGB`–`#RRGGBBAA`), allowed keys `accent`, `pass`, `fail`, `na`, `info`, `warn`, `sec`, taken from **Palette source**. Background and text colors come from `theme`.
- `meta.labels`: built in for `en` and `fa`. For other languages, copy the `I18N.en` keys from the template and translate them here.
- `meta.fonts`: family names only; the template adds offline system fallbacks.
- In this base prompt, leave `meta.features` as `{}`.

## G. Delivery

- **`html`:** copy the **Template file** byte-for-byte to **Output file** and replace **only** the JSON inside `<script type="application/json" id="tsp-data">...</script>`. Do not modify HTML, CSS, or renderer JS.
- **`md`:**
  - Start with a metadata block (project, version, mode, sources read).
  - Use `## <id> <title>` for sections and `### <id> <title>` for groups.
  - Checks tables: `| ID | ✔ | Action | Expectation |` (or `Input`) with `[ ]` in the `✔` column. Reference tables keep their own columns.
  - Place row notes directly under the table as blockquotes: `> ℹ️ 1.2.4 — …` / `> ⚠️` / `> 🔒`.
- **Source documents:** carry over every table, note, and code block. Any behavior from a source document not confirmed in code becomes a `decision` row.
- **Design quality (no AI slop):** always use the kit's clean, ruled-ledger template without adding decorative bloat. Any customization, palette override, or standalone/Markdown presentation must stay restrained and intentional:
  - Avoid generic SaaS rounded-card walls, identical drop shadows, radial gradient washes, and dot-grid backdrops.
  - Avoid tracked-out ALL-CAPS eyebrows/labels, glowing pill badges, decorative emojis in UI chrome or headings, middle-dot metadata strings, and arrows tacked onto button text.
  - Prefer crisp hairline rules, sentence-case typography, high-contrast restrained colors (at most 1–2 hex overrides in `meta.palette` taken from the project's own CSS), clear hierarchy, and motion only in direct response to user actions.

## H. Final check and report

Verify before replying:

- No `<<FILL` remains in the profile.
- Mode respected; only allowed files were read.
- IDs are ASCII, unique, and hierarchical; all 4 roles (`setup`, `e2e`, `must-error`, `no-error`) exist once each; summary tables reference real IDs.
- No banned vague phrases; UI messages match the code verbatim.
- JSON is valid; no raw `</script` or `<!--`; template outside `#tsp-data` is untouched.
- If **Validator** was provided, run `python <validator> <output> --template <template>` and fix until it reports **0 errors**.

Reply concisely with:

1. Output file path.
2. Counts: sections, checkable tests, reference rows, notes per kind (`info` / `warn` / `sec`).
3. List of `decision` rows (ID + summary).
4. Files read and skipped (with reasons).
5. Validator output summary.

Create no other files.
