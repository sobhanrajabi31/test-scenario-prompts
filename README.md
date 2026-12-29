<div align="center">

# 🧪 Test Scenario Book (Agent Skill & Prompts)

**An Agent Skill — plus standalone fallback prompts — that turns any codebase into an offline, interactive Manual QA Scenario Book.**

Install the skill once (or paste a standalone prompt in tools without Skill support). Point your AI coding agent at your source files (or use `demo` mode). It writes a validated JSON data block into a pre-built, tested HTML template — giving you judgeable **Action / Expectation** scenarios, live progress, search, filters, and persistent pass/fail tracking with zero dependencies.

These docs and demos were created with AI assistance.

[![Type](https://img.shields.io/badge/type-Agent%20Skill%20%2B%20Prompts-8957e5?style=flat-square)](#quick-start)
[![Version](https://img.shields.io/badge/version-2.0.0-4c8dff?style=flat-square)](./CHANGELOG.md)
[![Output](https://img.shields.io/badge/output-standalone%20HTML%20%7C%20MD-2ea043?style=flat-square)](#what-is-in-the-kit)
[![Deps](https://img.shields.io/badge/dependencies-zero-8b949e?style=flat-square)](#what-is-in-the-kit)
[![Stack](https://img.shields.io/badge/stack-agnostic-d29922?style=flat-square)](#faq)
[![License](https://img.shields.io/badge/license-MIT-f85149?style=flat-square)](#license)

**[English](./README.md)** · **[فارسی](./README_FA.md)**

**Live site:** [sobhanrajabi31.github.io/test-scenario-prompts](https://sobhanrajabi31.github.io/test-scenario-prompts/) ·
**Live demos** (download or open via Pages):
[English dark demo (`catalog-service-demo.en.html`)](./examples/catalog-service-demo.en.html) ·
[Persian RTL dark/light demo (`catalog-service-demo.fa.html`)](./examples/catalog-service-demo.fa.html)

</div>

---

## 📸 ScreenShots

<p align="center">
  <img src="./assets/screenshot-en-dark.png" alt="English dark-mode demo (catalog-service)" width="100%" />
</p>

---

## 📋 Table of contents

- [What's new in v2](#-whats-new-in-v2)
- [Why this exists](#-why-this-exists)
- [What is in the kit](#-what-is-in-the-kit)
- [Quick start](#-quick-start)
- [Validating output](#-validating-output)
- [Profile fields](#-profile-fields)
- [Anatomy of a good test row](#-anatomy-of-a-good-test-row)
- [The JSON data model](#-the-json-data-model)
- [Template features (base vs advanced)](#-template-features-base-vs-advanced)
- [Demos](#-demos)
- [Tips that make a real difference](#-tips-that-make-a-real-difference)
- [FAQ](#-faq)
- [Maintaining this repo](#-maintaining-this-repo)
- [License](#-license)

---

## ✨ What's new in v2

In v1, the LLM had to rewrite the entire HTML/CSS/JS UI from scratch every time. **v2 separates the UI from the data:**

- **Agent Skill packaging** lets you install the kit once and invoke it by description (standalone prompts are kept for tools without Skill support).
- A **single pre-built HTML template** handles rendering, XSS escaping, RTL/LTR, numerals, themes, search, filters, persistence, and print styles.
- The model writes **only a `schema: 2` JSON object** inside `<script type="application/json" id="tsp-data">`.
- A **Python validator** verifies template integrity, unique hierarchical IDs, required section roles, banned vague phrases, and summary cross-references.
- **Advanced prompts** ask which of 5 optional features to turn on (`source`, `priority`, `results`, `bugnotes`, `checklists`).

See [CHANGELOG.md](./CHANGELOG.md) for the full list of fixes and migration notes.

---

## 🎯 Why this exists

Manual QA documents rot for three predictable reasons:

| Problem | What it looks like in practice |
| :-- | :-- |
| **Vague expectations** | "Login works correctly." Two testers read that two ways, and neither can file a precise bug. |
| **Invented behavior** | The doc references an endpoint, message, or flag that never existed in the code. Testers chase ghosts. |
| **Untracked runs** | 200 rows in a spreadsheet — nobody knows what was actually run, and closing the tab wipes progress. |

This kit prevents all three by construction:

- **Every expectation must be judgeable** — an exact string, number, HTTP status, request count, CSS class, or storage key. Vague wording is explicitly banned and flagged by `validate.py`.
- **Nothing may be invented** — routes, messages, and constants come straight from real code. Genuine ambiguity becomes a `decision` row instead of fiction.
- **Progress is persisted safely** — stored in `localStorage` under `tsp:v2:<project>:<version>`, so separate HTML files opened via `file://` never overwrite each other.

> [!NOTE]
> The highest-value tests hunt for **deliberate logic**: guards, fallbacks, retries, de-duplication, and distinctions between error states. When "offline" and "invalid password" collapse into the same message, nothing crashes — the product just quietly gets worse.

---

## 📦 What is in the kit

```text
test-scenario-prompts/
├── .nojekyll                                # GitHub Pages static marker
├── index.html                               # GitHub Pages landing site (EN/FA, Dark/Light)
├── site/
│   ├── styles.css                           # Blueprint UI theme & responsive layout
│   └── app.js                               # Interactive workbench, linter & configurator
├── assets/
│   ├── screenshot-en-dark.png               # English dark-mode screenshot
│   └── screenshot-fa-dark.png               # Persian RTL dark-mode screenshot
├── skills/
│   └── test-scenario-book/
│       ├── SKILL.md                         # Agent Skill entry point (primary)
│       ├── assets/
│       │   └── scenarios.template.html      # THE single standalone HTML template
│       ├── scripts/
│       │   └── validate.py                  # Stdlib-only Python validator
│       └── references/
│           ├── rules.md                     # Generation rules (A–E, G, H)
│           ├── data-format.md               # schema: 2 spec & I18N.en keys
│           └── checklists.md                # API / Mobile / CLI / Library / Jobs / SSR
├── prompts/                                 # Fallback copy-paste prompts (no Skill support)
│   ├── test-scenario-prompt.md              # EN base prompt
│   ├── test-scenario-prompt-fa.md           # FA base prompt
│   ├── test-scenario-prompt-advanced.md     # EN advanced prompt (asks 5 options)
│   └── test-scenario-prompt-advanced-fa.md  # FA advanced prompt (asks 5 options)
├── examples/
│   ├── catalog-service-demo.en.html         # Complete EN dark demo (113 tests)
│   ├── catalog-service-demo.fa.html         # Complete FA RTL light demo (113 tests)
│   └── filled-profile.example.md            # Example filled PROFILE block
├── CHANGELOG.md
├── LICENSE
├── README.md                                # English
└── README_FA.md                             # Persian
```

---

## 🚀 Quick start

Pick whichever workflow fits your tool:

### Option 1 — Agent Skill (recommended)

Install with the cross-platform Agent Skills CLI:

```bash
npx skills add sobhanrajabi31/test-scenario-prompts --skill test-scenario-book
```

Or copy `skills/test-scenario-book/` manually into your agent's skills directory:

- **Antigravity:** `.agents/skills/test-scenario-book/` (global: `~/.gemini/config/skills/test-scenario-book/`)
- **Claude Code:** `.claude/skills/test-scenario-book/` (global: `~/.claude/skills/test-scenario-book/`)
- **Cursor:** `.cursor/skills/test-scenario-book/` (global: `~/.cursor/skills/test-scenario-book/`)
- **Codex:** `.agents/skills/test-scenario-book/` (global: `~/.codex/skills/test-scenario-book/`)
- **GitHub Copilot:** `.github/skills/test-scenario-book/`

Then ask your agent: *"Build a manual QA scenario book for `src/auth/` and `src/api/`."* It will infer the stack, ask which advanced options you want, inject JSON into the template, and run `validate.py`.

### Option 2 — Standalone base prompt (fallback)

For chat interfaces or editors without Agent Skill support, open [prompts/test-scenario-prompt.md](./prompts/test-scenario-prompt.md) (or [Persian](./prompts/test-scenario-prompt-fa.md)), replace every `<<FILL: …>>` in `PROFILE`, point `Template file` at `skills/test-scenario-book/assets/scenarios.template.html`, and paste it into your coding agent.

### Option 3 — Standalone advanced prompt (fallback)

For tools without Skill support when you want the 5 optional features, use [prompts/test-scenario-prompt-advanced.md](./prompts/test-scenario-prompt-advanced.md) (or [Persian](./prompts/test-scenario-prompt-advanced-fa.md)). With `Advanced options: ask`, the agent pauses before reading any code and asks one multi-select question covering `source`, `priority`, `results`, `bugnotes`, and `checklists`.

See [examples/filled-profile.example.md](./examples/filled-profile.example.md) for a completed `PROFILE`.

---

## ✅ Validating output

Requires Python 3.8+ (standard library only, no `pip install`):

```bash
python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html
python skills/test-scenario-book/scripts/validate.py docs/qa/scenarios.html --strict
```

The validator checks:

- Valid JSON inside `<script type="application/json" id="tsp-data">` with no raw `<!--` or `</script`.
- Byte-level integrity of the HTML template outside `#tsp-data` (and zero external `http` references).
- `schema == 2`, valid `meta` enums, and matching `features`/`palette` keys.
- ASCII-only, unique, hierarchical IDs (`section` → `group` → `row`).
- All four required section roles (`setup`, `e2e`, `must-error`, `no-error`) used exactly once.
- Banned vague phrases in expectations (EN & FA), unknown tags, and summary rows referencing nonexistent IDs.
- Markdown outputs (`.md`) for unique first-column IDs and `[ ]` checkboxes.

---

## 🧩 Profile fields

| Field | Required | Purpose |
| :-- | :-- | :-- |
| `Mode` | yes | `real` (read code at `Target paths`) or `demo` (no code read, warning banner enabled). |
| `Target paths` | real | Only project files/folders the agent may read. |
| `Template file` | html | Path to `skills/test-scenario-book/assets/scenarios.template.html`. |
| `Validator` | no | Path to `validate.py` so the agent verifies its own output. |
| `Source documents` | no | Existing test docs/specs to carry over verbatim. |
| `Project name` | yes | Slug source for the versioned `localStorage` key. |
| `Project type` | yes | `web-spa`, `web-ssr`, `api`, `mobile`, `desktop`, `cli`, `library`, or `other`. |
| `Backend / Frontend stack` | yes | Picks the right tools, storage keys, HTTP client, and reset commands. |
| `Other moving parts` | yes | Queues, cron, webhooks, third-party services (or `none`). |
| `Supported browsers / devices / smallest viewport` | no | Sets responsive and compatibility targets (e.g. `360px`). |
| `Document language` / `Text direction` / `Numerals` | yes | `en`/`fa`/other, `ltr`/`rtl`, `latn` (`0-9`) or `arabext` (`۰-۹`). |
| `Fonts` | no | Family names only; template adds offline system fallbacks. |
| `Theme` / `Palette source` | yes / no | `dark`, `light`, or `auto`; optional CSS file for hex accent/status colors. |
| `Output format` / `Output file` | yes | `html` or `md`, written to one standalone file. |
| `Advanced options` | advanced prompt | `ask`, `none`, or any combination of `source`, `priority`, `results`, `bugnotes`, `checklists`. |

---

## 🔍 Anatomy of a good test row

```diff
- Action:      Test the login form
- Expectation: Should work correctly
```

```diff
+ ID:          1.1.2
+ Action:      Email of three spaces "   ", then click Sign in.
+ Expectation: Inline message `Email is required.` under the field; the field gets
+              class `.field--error`; no request is sent (Network tab stays empty).
```

And the two highest-value annotations:

> [!NOTE]
> **ℹ️ Design rationale** — `1.2.4` · A password of 8 spaces is sent verbatim, not trimmed. *Trimming a password would silently change a credential a user may legitimately have chosen. Only the email is trimmed.*

> [!CAUTION]
> **🔒 Security** — `1.2.7` · Wrong password and unknown email must return HTTP `401` with byte-identical `Invalid email or password.`. *Any wording difference is a user-enumeration vulnerability.*

---

## 🗂 The JSON data model

Everything renders from one JSON object inside `<script type="application/json" id="tsp-data">`:

```json
{
  "id": "2.4.3",
  "p": "P0",
  "src": "src/web/js/api.js:40-53",
  "pre": "Access token expired.",
  "a": "Trigger three expired requests at once (open three items quickly).",
  "e": "Exactly <b>one</b> <code>POST /api/auth/refresh</code>, not three; all three item requests then succeed with <code>200</code>.",
  "note": {
    "k": "info",
    "t": "Design rationale: the refresh call is de-duplicated behind a single in-flight promise. More than one refresh in the Network tab is the bug."
  }
}
```

The template escapes all HTML by default, then restores only the allowlisted tags (`<b>`, `<strong>`, `<i>`, `<em>`, `<code>`, `<kbd>`, `<br>`, no attributes). Full schema and all `I18N.en` label keys live in [skills/test-scenario-book/references/data-format.md](./skills/test-scenario-book/references/data-format.md).

---

## 🛠 Template features (base vs advanced)

| Feature | Base | Advanced flag | What it does |
| :-- | :-- | :-- | :-- |
| ✓ / ✕ / – row states & click-to-clear | Yes | — | Recolors rows + updates `aria-pressed` and non-color state symbols |
| Versioned per-project `localStorage` | Yes | — | Key `tsp:v2:<project>:<version>` with cross-tab `storage` sync |
| Sticky progress bar + section mini bars | Yes | — | Live `pass / fail / N-A / remaining / %` counts |
| Search & status filters | Yes | — | Debounced; normalizes `۰–۹`/`٠–٩`, `ي`/`ك`, ZWNJ, and diacritics |
| Collapsible sections, TOC sidebar, back-to-top | Yes | — | Scroll-highlighted TOC via `IntersectionObserver`, reset with confirmation |
| Offline-safe fonts, themes, responsive 360 px, print | Yes | — | Dark/light/auto with persistent toolbar toggle, `prefers-reduced-motion`, print stylesheet expands all |
| Source references (`src`) | — | `source` | Displays LTR code chips (`path:line`) under each row |
| Priority & preconditions (`p`, `pre`) | — | `priority` | `P0`/`P1`/`P2` badges + AND-combined filter chips + precondition line |
| Run metadata & export/import | — | `results` | Tester/Build/Environment panel, JSON export/import, CSV export (BOM + formula guard) |
| Bug notes on failed rows | — | `bugNotes` | Failure note + bug link input (clickable only for `http:`/`https:`), unnoted-fail counter |
| Stack-specific checklists | — | `checklists` | Extra coverage for API, Mobile, Desktop/CLI, Library, Jobs/queues, Web SSR |

---

## 🖼 Demos

Both demos were generated from the exact same template and validated with `validate.py --strict` (`0 error(s), 0 warning(s)`):

- [examples/catalog-service-demo.en.html](./examples/catalog-service-demo.en.html) — English, LTR, dark theme, `latn` numerals.
- [examples/catalog-service-demo.fa.html](./examples/catalog-service-demo.fa.html) — Persian, RTL, light theme, `arabext` numerals (`۰–۹`).

| Section | Title | Rows |
| :-- | :-- | :-- |
| `0` | Environment setup | 24 reference rows |
| `1` | Login form — input validation | 18 tests |
| `2` | Authentication, JWT lifetime, and session | 25 tests |
| `3` | Catalog list — search, filtering, and paging | 14 tests |
| `4` | Item create / edit form | 19 tests |
| `5` | Offline, server-down, and malformed responses | 10 tests |
| `6` | Concurrency, double-click, and multiple tabs | 8 tests |
| `7` | Accessibility, keyboard, layout, and motion | 10 tests |
| `8` | End-to-end flows (incl. 2 `decision` rows) | 9 tests |
| `9` | Summary — An error MUST appear | 19 reference rows |
| `10` | Summary — No error MAY appear | 21 reference rows |

Total per demo: **11 sections · 113 checkable tests · 64 reference rows · notes (info=3, warn=3, sec=6) · decisions=2 · priority (P0=19, P1=44, P2=50) · with_src=113**.

Sample rows verbatim from `catalog-service-demo.en.html`:

| ID | Action | Expectation |
| :-- | :-- | :-- |
| `1.1.6` | Paste `  User@Example.COM  ` with spaces | Accepted. Request body carries `"user@example.com"` — trimmed and lower-cased. Verify in Network → Payload. |
| `2.4.1` | Idle past the token lifetime (2 min 10 s), then click an item | `401` → one `POST /api/auth/refresh` `200` → original request retried `200`. **The user is not sent to the login view** and sees no error. |
| `5.1.1` | DevTools → Offline, then submit login | `You appear to be offline. Check your connection.` — and **tokens are not cleared**. |
| `6.2.3` | Let the token expire, act in two tabs in the same second. | Each tab refreshes at most once; the resulting token is valid in **both** tabs. |
| `8.3.1` | Undefined behavior — needs a decision: a draft exists while a different user signs in. | Not specified in the code. Decide: (a) clear drafts on sign-in, or (b) namespace per user ID. Until decided, file neither as a bug. |

---

## 💡 Tips that make a real difference

**Shorten the clocks first.** A 15-minute access token makes expiry tests unrunnable in practice. Two minutes makes them real. That is why section `0.1` demands *normal value → test value → why*.

**Zero out `ClockSkew`.** ASP.NET Core's default 5-minute skew accepts expired tokens well past expiry, making valid expiry tests look broken.

**Keep DevTools on Network the whole run.** Request counts like "exactly one refresh, not three" (`2.4.3`) are invisible from the UI alone.

**Trust the red notes.** Security rows catch failures that look fine on screen — a `200` when replaying a refresh token after logout (`2.3.4`) means logout doesn't revoke sessions.

**Bump `meta.version` when rows change.** Renumbering or editing rows without bumping the version attaches old verdicts to new tests.

**Repeat race rows three times.** `3.2.6` and `6.2.3` are intermittent by nature; one clean pass proves very little.

---

## ❓ FAQ

<details>
<summary><b>Does it work without giving it any code?</b></summary>

Yes. Set `Mode: demo`. It reads no code, displays a warning banner at the top, leaves `meta.sourcesRead` empty, and fills realistic illustrative data for your declared stack. Never mix demo values into a `real` run.

</details>

<details>
<summary><b>Which stacks does it support?</b></summary>

Any. Declare your stack in `PROFILE` and enable `checklists` in the advanced prompt for dedicated API, Mobile, Desktop/CLI, Library, Jobs/queues, and Web SSR coverage.

</details>

<details>
<summary><b>Why one HTML file instead of a SaaS test manager?</b></summary>

A single HTML file opens offline on any machine, needs no account or server, commits right next to the code, and diffs cleanly in pull requests.

</details>

<details>
<summary><b>Does this replace automated unit/E2E tests?</b></summary>

No — it complements them. It focuses on what automation covers poorly or expensively: real-clock expiry, offline transitions, multi-tab races, 360 px layout, keyboard focus traps, `prefers-reduced-motion`, and exact human-facing error wording.

</details>

<details>
<summary><b>Where is progress saved, and can I share it?</b></summary>

Progress lives in `localStorage` under `tsp:v2:<slug(project)>:<slug(version)>`. Enable the `results` feature in the advanced prompt (or Skill) to export/import portable JSON files and download Excel-safe CSV reports (UTF-8 BOM + formula-injection guard).

</details>

<details>
<summary><b>Do fonts work completely offline?</b></summary>

Yes. The template makes zero external network requests. Declared font names (like `Inter`, `Vazirmatn`, or `JetBrains Mono`) are used if installed locally; otherwise it falls back cleanly to system UI/monospace stacks.

</details>

<details>
<summary><b>Can I get Markdown instead of HTML?</b></summary>

Yes — set `Output format: md`. You get plain headings, `[ ]` checkbox columns, and blockquoted notes that render directly on GitHub, and `validate.py` validates them too.

</details>

<details>
<summary><b>How do I extend an existing HTML document later?</b></summary>

Scroll to `#tsp-data`, append new row objects without renumbering existing IDs, bump `meta.version`, and run `validate.py`.

</details>

---

## 🔧 Maintaining this repo

When updating rules, schema fields, or labels, keep these files in sync:

1. `skills/test-scenario-book/assets/scenarios.template.html` (source of truth for rendering & `I18N` keys)
2. `skills/test-scenario-book/scripts/validate.py`
3. `skills/test-scenario-book/references/` (`rules.md`, `data-format.md`, `checklists.md`)
4. All 4 prompts in `prompts/` (`base` + `advanced`, EN + FA)
5. Both demos in `examples/` (re-validate with `--strict`)

---

## 📄 License

MIT — see [LICENSE](./LICENSE).
