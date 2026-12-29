---
name: test-scenario-book
license: MIT
metadata:
  version: "2.0.0"
description: Builds a manual QA test-scenario book (standalone interactive HTML or Markdown) from a project's source code: judgeable Action/Expectation rows with stable IDs, pass/fail tracking, progress, search and filters. Use when the user asks for test scenarios, manual test cases, a QA checklist or a test plan derived from code.
---

# Test Scenario Book

Generate a standalone, offline-ready manual QA test-scenario book by injecting a validated JSON data block (`schema: 2`) into the pre-built HTML template — never hand-write UI markup or CSS.

## Procedure

### 1. Collect the profile
Ask **only** for fields that cannot be inferred from the user's request or manifests inside the target paths:
- Target paths to read (or `demo` mode if no code is provided)
- Output format (`html` or `md`) and output path (default: `docs/qa/scenarios.html`)
- Document language and text direction (`en` + `ltr`, `fa` + `rtl`, etc.)

Infer project type and stack from manifests inside the target paths (e.g., `package.json`, `*.csproj`, `pyproject.toml`, `go.mod`, `Cargo.toml`). Defaults when unspecified:
- Theme: `auto`
- Numerals: `latn` (`arabext` only if requested)
- Output file: `docs/qa/scenarios.html`

### 2. Ask advanced options
Before reading any project code, ask the user **one** multi-select question covering the 5 optional features:
1. `source` — Attach source file and line references (`path:line`) to every checkable test.
2. `priority` — Add `P0`/`P1`/`P2` severity badges, filter chips, and optional preconditions (`pre`).
3. `results` — Enable the Test run panel (tester, build, environment) and JSON/CSV export & import.
4. `bugnotes` — Reveal failure note and safe bug link/ID inputs on failed rows.
5. `checklists` — Apply stack-specific coverage checklists (API, Mobile, Desktop/CLI, Library, Jobs/queues, Web SSR).

If the user skips or interactive questioning is unavailable, leave all 5 disabled (`meta.features: {}`).

### 3. Read references and author scenarios
- Follow [references/rules.md](./references/rules.md) for ground rules, reading priority, document structure, row rules, base coverage, delivery rules, and reporting.
- Follow [references/data-format.md](./references/data-format.md) for the exact `schema: 2` JSON shape, rich-text allowlist, escaping rules, and `I18N.en` label keys.
- If `checklists` was enabled, apply the matching sections from [references/checklists.md](./references/checklists.md).

### 4. Assemble the deliverable
- For **`html`**: copy [assets/scenarios.template.html](./assets/scenarios.template.html) byte-for-byte to the output path and replace **only** the JSON inside `<script type="application/json" id="tsp-data">...</script>`. Never edit HTML, CSS, or renderer JavaScript, and keep any `meta.palette` overrides restrained (no AI slop — see [references/rules.md](./references/rules.md)).
- For **`md`**: follow the Markdown delivery format in [references/rules.md](./references/rules.md).

### 5. Validate
Run the validator and fix every error before reporting:

```bash
python scripts/validate.py <output-file>
```

(Pass `--strict` to also enforce zero warnings. Resolve any path relative to this skill directory when invoking from another workspace.)

### 6. Report
Report concisely:
1. Output file path and enabled advanced options.
2. Counts: sections, checkable tests, reference rows, notes per kind (`info` / `warn` / `sec`), priority distribution (if enabled), rows with `src` (if enabled).
3. List of `decision` rows (ID + summary).
4. Files read and skipped (with reasons).
5. Validator output summary.
