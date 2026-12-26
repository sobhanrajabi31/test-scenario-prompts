# Changelog

All notable changes to **Test Scenario Prompts** are documented in this file.

## [2.0.0] — 2026-12-26

Complete rebuild into a template-driven kit with prompts (base & advanced, EN & FA), a standalone pre-built HTML template, a Python validator, an Agent Skill package, and real interactive demo outputs.

### Added

- **Pre-built standalone HTML template** (`skills/test-scenario-book/assets/scenarios.template.html`) — zero external dependencies, offline system font fallbacks, dark/light/auto themes with a persistent in-page theme toggle, RTL/LTR layout, `latn`/`arabext` numeral conversion, incremental progress counters, cross-tab `storage` sync, print stylesheet, and `prefers-reduced-motion` support.
- **Python validator** (`skills/test-scenario-book/scripts/validate.py`, stdlib only) — verifies JSON schema v2, template byte-integrity outside `#tsp-data`, absence of external URLs or raw `<!--`, unique hierarchical ASCII IDs, required section roles, banned vague phrases, summary ID cross-references, and Markdown `[ ]` tables. Supports `--strict`.
- **Advanced prompts** (`prompts/test-scenario-prompt-advanced.md`, `prompts/test-scenario-prompt-advanced-fa.md`) — interactively ask the user which of 5 optional features to enable: `source` (file:line refs), `priority` (`P0`–`P2` + preconditions), `results` (Test run metadata + JSON/CSV export/import), `bugnotes` (failure notes + safe `http`/`https` bug links), and `checklists` (API, Mobile, Desktop/CLI, Library, Jobs/queues, Web SSR).
- **Agent Skill package** (`skills/test-scenario-book/`) with `SKILL.md`, `references/rules.md`, `references/data-format.md`, `references/checklists.md`, `assets/scenarios.template.html`, and `scripts/validate.py`.
- **Interactive demo files** in `examples/`:
  - `catalog-service-demo.en.html` (English, LTR, dark theme, 11 sections, 113 checkable tests, 64 reference rows).
  - `catalog-service-demo.fa.html` (Persian, RTL, Persian numerals, light theme, matching 113 checkable tests).
  - `filled-profile.example.md` showing a completed `PROFILE` block.
- **Authorization & security coverage** in base prompts: role × protected action matrix, IDOR checks, direct URL/endpoint access, CSRF for cookie auth, rate limits, and token replay.

### Changed

- Prompts now use `<<FILL: hint>>` placeholders and lettered parts (`A`–`H` base; `0`, `A`–`I` advanced) so prompt instructions never collide with numbered output document sections (`0`–`n`).
- Output data model moved from a hand-written JavaScript `SECTIONS` array to a single `<script type="application/json" id="tsp-data">` object (`schema: 2`).
- `localStorage` key changed to `tsp:v2:<slug(project)>:<slug(version)>` so different documents opened over `file://` in Chromium no longer overwrite each other's progress.
- Renamed the deliverable terminology from "Manual QA / Unit Test" to "Manual QA Scenario Book" (manual QA, not automated unit tests).
- Defined explicit `real` vs `demo` modes and `meta.sourcesRead` / `meta.sourcesSkipped` tracking for reading order and honesty.
- Rewrote `README.md` and `README_FA.md` with working cross-links, verified counts, and links to both interactive demos.

### Fixed

- Fixed broken language links in both READMEs (removed dead `README_EN.md` references and linked `README.md` ↔ `README_FA.md`).
- Fixed the missing reference output claim by committing both working HTML demos.
- Fixed the contradictory "exactly two columns" rule (separated `kind: "checks"` from `kind: "reference"` so Setup and Summary tables can have 3–4 columns).
- Fixed the misleading `\x3Cscript` escaping rule (now requires `\u003c` for non-allowed `<` in JSON and forbids raw `</script` and `<!--`).
- Fixed missing `textContent` vs inline-HTML specification by documenting the exact rich-text allowlist (`<b>`, `<strong>`, `<i>`, `<em>`, `<code>`, `<kbd>`, `<br>`, no attributes) and warning against double-escaping.
- Fixed the missing `Source documents` and `smallest viewport` fields in the `PROFILE`.
- Removed all 49 pairs of invisible bidi isolate characters (`U+2068`/`U+2069`) from the Persian prompt.
- Fixed search in Persian/Arabic documents by normalizing `۰–۹`/`٠–٩`, `ي`/`ك`, ZWNJ, and diacritics.
- Fixed offline font rendering with safe system fallback stacks.
- Fixed the old palette conflict by scoping `meta.palette` to hex accent/status colors only while background/text follow `theme`.

### Removed

- Removed `examples/test-scenario-prompt-with-example-data.md` (replaced by `examples/filled-profile.example.md` and actual HTML demos).

### Migration from v1

- Replace `[~…~]` placeholders with `<<FILL: …>>`.
- Switch from the inline JS `SECTIONS` array to JSON `schema: 2` inside `scenarios.template.html`.
- Existing browser progress stored under v1 keys will not transfer automatically to `tsp:v2:<project>:<version>`.
