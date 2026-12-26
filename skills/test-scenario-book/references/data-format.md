# Data Format (`schema: 2`)

Place exactly one JSON object inside:

```html
<script type="application/json" id="tsp-data">
{ ... }
</script>
```

Keep the exact attribute order `type="application/json" id="tsp-data"` — the validator locates the block with that pattern.

## Top-level schema

```json
{
  "schema": 2,
  "meta": { ... },
  "sections": [ ... ]
}
```

### `meta`

| Field | Type | Required | Notes |
| :-- | :-- | :-- | :-- |
| `title` | string | yes | Document title shown in header and `<title>`. |
| `project` | string | yes | Short slug source for `localStorage` key `tsp:v2:<project>:<version>`. |
| `version` | string | yes | Bump whenever rows change so stale verdicts never attach to new IDs. |
| `generated` | string | no | ISO date (`YYYY-MM-DD`). |
| `lang` | string | yes | Language code (`"en"`, `"fa"`, or any BCP-47 tag). |
| `dir` | `"ltr" \| "rtl"` | yes | Applies to `<html dir>`. |
| `numerals` | `"latn" \| "arabext"` | yes | `"arabext"` converts prose and counter digits `0–9` → `۰–۹`; IDs, code, and inputs remain ASCII. |
| `theme` | `"dark" \| "light" \| "auto"` | yes | `"auto"` follows OS `prefers-color-scheme`. |
| `fonts` | `{ body?: string, code?: string }` | no | Family names only; template adds offline system fallbacks. Characters `;{}<>` are stripped. |
| `palette` | object | no | Hex values only (`^#[0-9a-fA-F]{3,8}$`). Allowed keys: `accent`, `pass`, `fail`, `na`, `info`, `warn`, `sec`. |
| `demo` | boolean | no | Set `true` when no real code was read. Shows a warning banner. |
| `sourcesRead` | `string[]` | no | Files read in full. Empty in demo mode. |
| `sourcesSkipped` | `{ path, reason }[]` | no | Files skipped or skimmed, with reasons. |
| `features` | object | no | Boolean flags: `source`, `priority`, `results`, `bugNotes`. All default to `false`. |
| `labels` | object | no | Override any `I18N` key below (required when `lang` is neither `"en"` nor `"fa"`). |

### `sections[]`

| Field | Type | Required | Notes |
| :-- | :-- | :-- | :-- |
| `id` | string | yes | ASCII digits and dots (`^\d+(\.\d+)*$`), unique across entire document. |
| `title` | string | yes | Section title. |
| `kind` | `"checks" \| "reference"` | no | Defaults to `"checks"`. |
| `role` | `"setup" \| "e2e" \| "must-error" \| "no-error"` | once each | Required roles must each appear exactly once across the document. |
| `intro` | string (rich text) | no | Short lead-in paragraph. |
| `groups` | `Group[]` | yes | Non-empty array. |

### `groups[]`

| Field | Type | Required | Notes |
| :-- | :-- | :-- | :-- |
| `id` | string | yes | Must start with `<section.id>.` and be unique. |
| `title` | string | yes | Group heading. |
| `cols` | `string[]` | ref: yes / checks: optional | Reference tables need >=1 label; checks groups accept exactly 2 (default: Action, Expectation). |
| `intro` | string (rich text) | no | Lead-in text. |
| `code` | string (plain) | no | Rendered as `<pre><code>` (LTR isolated). |
| `note` | `{ k, t }` | no | Group-level callout (`k`: `"info" \| "warn" \| "sec"`). |
| `rows` | `Row[]` | yes | Row objects matching the section's `kind`. |

### `rows[]`

**Checks row** (`kind: "checks"`):

| Field | Type | Required | Notes |
| :-- | :-- | :-- | :-- |
| `id` | string | yes | Must start with `<group.id>.` and be unique. |
| `a` | string (rich text) | yes | Action or Input. |
| `e` | string (rich text) | yes | Judgeable Expectation. |
| `note` | `{ k: "info" \| "warn" \| "sec", t: string }` | no | Inline colored callout beneath the row. |
| `tags` | `string[]` | no | Allowlisted tag: `"decision"`. |
| `p` | `"P0" \| "P1" \| "P2"` | when `features.priority` | Severity badge and filter chip. |
| `pre` | string (rich text) | optional with `features.priority` | Precondition rendered above the action. |
| `src` | `string \| string[]` | when `features.source` | Code reference(s), e.g., `"src/auth.js:48-56"`. |

**Reference row** (`kind: "reference"`):

| Field | Type | Required | Notes |
| :-- | :-- | :-- | :-- |
| `id` | string | yes | Must start with `<group.id>.` and be unique. |
| `cells` | `string[]` (rich text) | yes | Length must equal the group's `cols.length`. |

## Rich-text and escaping rules

- Allowed inline tags (with **no attributes**): `<b>`, `<strong>`, `<i>`, `<em>`, `<code>`, `<kbd>`, `<br>`.
- Everything else is HTML-escaped by the template via `escapeHtml` before allowlisted tags are restored.
- **Do not** pre-escape `&`, `<`, or `>` as `&amp;`, `&lt;`, or `&gt;` inside JSON strings (that causes double-escaping).
- Inside the JSON text itself, escape any `<` that is **not** part of an allowed tag (for example, XSS test payloads like `<img ...>` or `<script>...`) as `\u003c`.
- Raw `</script` and `<!--` must **never** appear anywhere inside `#tsp-data`.

## Storage & results formats

- **Browser state key:** `tsp:v2:<slug(project)>:<slug(version)>`
- **Browser state value:** `{ "v": 2, "states": { id: "pass"|"fail"|"na" }, "notes": { id: { note, link } }, "run": { tester, build, environment }, "theme"?: "dark"|"light"|"auto", "updated": ISO }`
- **Export JSON:** `{ "format": "tsp-results", "v": 2, "project", "version", "exported", "run", "states", "notes", "summary": { pass, fail, na, remaining, total } }`
- **Export CSV:** UTF-8 BOM, header `id,section,group,priority,state,action,expectation,precondition,source,note,bug_link`, formula-injection guard prefixes values starting with `= + - @` with `'`.

## Built-in `I18N.en` label keys

For languages other than `"en"` and `"fa"`, copy and translate these keys into `meta.labels`:

```json
{
  "pass": "Pass",
  "fail": "Fail",
  "na": "N/A",
  "remaining": "Remaining",
  "done": "done",
  "all": "All",
  "todo": "Not done",
  "search": "Search",
  "searchPlaceholder": "Search IDs, actions, expectations, notes…",
  "expandAll": "Expand all",
  "collapseAll": "Collapse all",
  "resetAll": "Reset all",
  "resetConfirm": "Clear all recorded pass/fail/N/A states and bug notes for this document version?",
  "backToTop": "Back to top",
  "contents": "Contents",
  "skipToContent": "Skip to content",
  "action": "Action",
  "expectation": "Expectation",
  "input": "Input",
  "precondition": "Precondition",
  "priority": "Priority",
  "source": "Source",
  "noteInfo": "Design rationale",
  "noteWarn": "Warning",
  "noteSec": "Security",
  "decision": "Needs decision",
  "demoBanner": "Demo mode: example data only — values were not verified against a real codebase.",
  "storageUnavailable": "localStorage is unavailable. Results are kept in memory only until this tab closes.",
  "noResults": "No matching scenarios found.",
  "sourcesRead": "Sources read",
  "sourcesSkipped": "Skipped / skimmed",
  "noSourcesWarning": "Warning: this is not marked as demo mode, yet no source files are listed in meta.sourcesRead.",
  "run": "Test run",
  "tester": "Tester",
  "build": "Build / version",
  "environment": "Environment",
  "exportJson": "Export JSON",
  "importJson": "Import JSON",
  "exportCsv": "Export CSV",
  "importDone": "Import complete: {imported} applied, {ignored} ignored.",
  "importMismatchProject": "Project mismatch (file: \"{file}\", doc: \"{doc}\"). Import matching IDs anyway?",
  "importMismatchVersion": "Version mismatch (file: \"{file}\", doc: \"{doc}\"). Import matching IDs anyway?",
  "importInvalid": "Invalid results file: expected format \"tsp-results\".",
  "note": "Failure note",
  "bugLink": "Bug link / ID",
  "openLink": "Open",
  "failsWithoutNote": "Fails without note",
  "theme": "Theme",
  "themeDark": "Dark",
  "themeLight": "Light",
  "themeAuto": "Auto",
  "dataError": "Could not parse embedded JSON data"
}
```
