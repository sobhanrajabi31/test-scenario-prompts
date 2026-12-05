<div align="center">

# 🧪 Test Scenario Prompts

**A single prompt that turns any codebase into a complete, interactive manual-QA test book.**

Feed it your source files. Get back one standalone HTML file — hundreds of judgeable test cases in Action and Expected Result format,
pass/fail tracking, live progress, search, filters, and persistence. No build step. No dependencies.

Fill each marked value before running this prompts. Anything between [~ and ~] is a
placeholder to be replaced; everything else is fixed instruction.

These pages were created with AI assistance.

[![Prompt](https://img.shields.io/badge/type-LLM%20prompt-4c8dff?style=flat-square)](#)
[![Output](https://img.shields.io/badge/output-standalone%20HTML-2ea043?style=flat-square)](#)
[![Deps](https://img.shields.io/badge/dependencies-zero-8b949e?style=flat-square)](#)
[![Stack](https://img.shields.io/badge/stack-agnostic-d29922?style=flat-square)](#)
[![License](https://img.shields.io/badge/license-MIT-f85149?style=flat-square)](#-license)

**[English](./README_EN.md)** · **[فارسی](./README.md)**

<img width="1798" height="875" alt="screenshot2" src="https://github.com/user-attachments/assets/98686af0-10c5-4065-8fe0-b4e070f8589d" />

</div>

---

## 📋 Table of contents

- [Why this exists](#-why-this-exists)
- [What you get](#-what-you-get)
- [Quick start](#-quick-start)
- [The prompt, section by section](#-the-prompt-section-by-section)
- [Anatomy of a good test row](#-anatomy-of-a-good-test-row)
- [The data model](#-the-data-model)
- [Example output](#-example-output)
- [Tips that make a real difference](#-tips-that-make-a-real-difference)
- [FAQ](#-faq)
- [License](#-license)

---

## 🎯 Why this exists

Manual QA documents rot for three predictable reasons:

| Problem | What it looks like in practice |
| :-- | :-- |
| **Vague expectations** | "Login works correctly." Two testers read that two ways, and neither can file a precise bug. |
| **Invented behavior** | The doc describes an endpoint, a message, or a flag that never existed in the code. The tester chases ghosts. |
| **Untracked runs** | 200 rows in a spreadsheet, nobody knows which were actually executed, progress dies when the tab closes. |

This prompt fixes all three by construction:

- **Every expectation must be judgeable** — an exact string, a number, a request count, the presence or absence of a storage key. `"works correctly"` is explicitly banned.
- **Nothing may be invented** — names, routes, messages and constants are lifted from the real code. Genuine ambiguity becomes a test titled `undefined behavior — needs a decision` instead of a guess.
- **Progress is persisted** — pass/fail/N-A per row, saved to `localStorage` under one versioned key, with live counters and per-section progress.

> [!NOTE]
> The highest-value tests are the ones the prompt hunts for on purpose: **guards, fallbacks, and the distinctions the author drew between error states.** When "offline" and "invalid password" collapse into the same message, nothing crashes and no test fails — the product just quietly gets worse. Those are the bugs this catches.

---

## 📦 What you get

One file. Opens on double-click. Works offline.

```
your-project/
├── src/
└── scenarios.html   ← the entire deliverable
```

<table>
<tr><td width="50%" valign="top">

**Tracking**
- ✓ pass / ✕ fail / – N/A per row
- Click the active button to clear it
- Whole row recolors with its state
- Saved to `localStorage`, versioned key

</td><td width="50%" valign="top">

**Navigation**
- Sticky bar: pass / fail / N-A / remaining
- Mini progress + `done/total` per section
- Live search across all test text
- Filters: all / not-done / pass / fail

</td></tr>
<tr><td valign="top">

**Structure**
- Collapsible sections + expand-all
- Sidebar TOC, highlights on scroll
- Back-to-top, reset-all with confirm
- Stable IDs (`3.8.1`) for bug reports

</td><td valign="top">

**Craft**
- Palette taken from your project's CSS
- Responsive to 360 px, print stylesheet
- Respects `prefers-reduced-motion`
- Rendered from one JS array, XSS-safe

</td></tr>
</table>

---

## 🚀 Quick start

**1. Copy the prompt** into your agent (Claude Code, Cursor, Copilot Chat — anything that can read files and write one).

**2. Fill in the profile** at the top. Every `[~…~]` placeholder gets replaced; everything else stays exactly as written.

```diff
- Target paths (files or folders to read): [~…~]
+ Target paths (files or folders to read): src/auth/, src/api/client.js, appsettings.json

- Backend stack: [~…~]
+ Backend stack: ASP.NET Core 8 (C#), EF Core, JWT auth

- Frontend stack: [~…~]
+ Frontend stack: vanilla JS + HTML/CSS, no framework, no build step

- Output file name: [~…~]
+ Output file name: scenarios.html
```

**3. Run it.** The agent reads your code, then writes the single output file next to it.

**4. Open `scenarios.html`** and start testing. Progress saves itself.

> [!TIP]
> Point *Target paths* at the files that hold the interesting logic — auth, the HTTP client, validation, error handling. Pointing it at an entire monorepo produces a shallower document, not a better one.

---

## 🧩 The prompt, section by section

<details open>
<summary><b>Section 0 — Project profile</b></summary>

<br>

The switchboard. Everything downstream reads from here, which is what makes the prompt stack-agnostic.

| Field | Why it matters |
| :-- | :-- |
| `Target paths` | The only files the agent may read. Also a guardrail — it must not wander. |
| `Project type` | Decides whether the doc needs browser tests, CLI tests, or both. |
| `Backend / Frontend stack` | Picks the tooling: `dotnet ef database drop` vs `npx prisma migrate reset`, `localStorage` vs `SecureStore`, `curl` vs `.http` files. |
| `Other moving parts` | Queues, cron, webhooks. Each one adds a section — timing and retry bugs live here. |
| `Document language` / `direction` | Full localization, including RTL layout. |
| `Body font` / `Code font` | Prose vs. code/IDs. Code gets `direction:ltr` + `unicode-bidi:isolate` so it never scrambles inside RTL prose. |
| `Numeral style` | Western Arabic `0-9` or Eastern Arabic `٠-٩`. |
| `Theme` / `Output format` | `dark`/`light`, `html`/`md`. |

</details>

<details>
<summary><b>Section 1 — Read the code first</b></summary>

<br>

The rule that makes the output trustworthy. Four constraints:

1. **Read completely, do not guess.**
2. **Take real names** — functions, CSS classes, storage keys, routes, error strings, constants (timeouts, token lifetimes, min lengths).
3. **Never invent** an API, function, or message. Ambiguity becomes `undefined behavior — needs a decision`, not fiction.
4. **Find the deliberate logic** — guards, fallbacks, and the author's distinctions between error states.

> [!IMPORTANT]
> Rule 3 is what separates a useful document from a plausible-sounding one. An invented error message costs a tester an hour and destroys their trust in every other row.

</details>

<details>
<summary><b>Section 2 — Test content</b></summary>

<br>

**Document structure**

- **Section 0 — Environment setup.** Settings to change before testing, each with *normal value → test value → **why***. Shortening a token lifetime from 15 minutes to 2 turns an unrunnable expiry test into a runnable one. Also: required tools, storage keys, env vars, and a full-reset command.
- **Body sections** — one per module / page / flow, numbered, with numbered subsections.
- **End-to-end section** — complete flows, start to finish.
- **Two summary tables** — see below.

**Rules for every row**

| Rule | In practice |
| :-- | :-- |
| Exactly two columns | **Action** and **Expectation** (or **Input** for validation tables). |
| Judgeable expectation | A number, an exact message, a request count, a storage key. Vague wording is not allowed. |
| Stable ID | `3.8.1`, so a bug report can cite it. |
| Explicit non-events | Say **"no request is sent"**, "tokens are not cleared", "the page does not reload". |
| Design rationale | Wherever correct behavior *looks* wrong, so nobody files a false bug. |
| Red security note | Wherever harmless-looking behavior is actually a vulnerability. |

**Coverage checklist** — validation boundaries (empty, whitespace-only, one under, one over, paste, illegal chars) · offline / server-down · time-based expiry · rapid double-click · partial or malformed responses · XSS and non-ASCII · concurrency (tabs, in-flight requests) · keyboard accessibility · responsive layout · `prefers-reduced-motion`.

**The two summary tables** are the part people copy into their own docs:

| Table | The rule |
| :-- | :-- |
| 🔴 **An error MUST appear** | Absence of the error is the bug. |
| 🟢 **No error MAY appear** | Any error, banner, or logout here is the bug. |

The second table is the one nobody writes on their own — and it's where silent regressions get caught. A logout on a network hiccup breaks no test and throws no exception. It just teaches users to retype their password whenever the wifi stutters.

</details>

<details>
<summary><b>Section 3 — Deliverable</b></summary>

<br>

One standalone file, written next to the code. No build step, no installs, no side files.

- **`html`** — must open on double-click, and the whole document must render from **a single JavaScript data model** at the bottom. Goal: *adding a test = adding one array row.*
- **`md`** — plain tables and headings, IDs in the first cell, a `[ ]` checkbox column replacing the interactive controls.
- **Drop nothing.** If you supplied a source document, every table, note, and code block in it carries over.

</details>

<details>
<summary><b>Section 4 — Interactive features (HTML only)</b></summary>

<br>

Three buttons per row · click-to-clear · row-level coloring · `localStorage` under one **versioned** key · sticky progress bar with live counts · per-section mini bar and `done/total` · live search · all/not-done/pass/fail filters · collapsible sections · expand-all · sidebar TOC with scroll highlighting · back-to-top · reset-all with confirmation.

The version in the storage key matters: bump it and every tester starts clean instead of inheriting verdicts that referred to different rows.

</details>

<details>
<summary><b>Section 5 — Design</b></summary>

<br>

- Body font for prose, code font for **code and IDs only**.
- Code gets `direction:ltr` and `unicode-bidi:isolate` — non-negotiable in RTL documents, where a bare `/api/auth/refresh` otherwise renders scrambled.
- **Palette taken from the project's own CSS variables**, so the doc looks like it belongs to the product. No variables? A restrained professional palette for the chosen theme.
- Readability over decoration: generous line height, clear hierarchy, card-like rows, soft borders.
- Meaningful note colors — 🔵 info · 🟡 warning · 🔴 danger/security.
- Responsive to **360 px** (columns stack, sticky headers give up stickiness). Print stylesheet: everything expanded, controls and sidebar hidden. Respects `prefers-reduced-motion`.

</details>

<details>
<summary><b>Section 6 — Final rules</b></summary>

<br>

| Rule | Why |
| :-- | :-- |
| Render via `textContent` or proper escaping | The QA document about XSS must not itself be injectable. |
| Write `\x3Cscript` inside JS strings | A literal `</script>` in a string terminates the block and breaks the file. |
| Report total test and section count | Your first sanity check on coverage. |
| Create only that one file | No stray markdown, no side output. |
| Use only the given paths | The agent must not explore elsewhere without permission. |

</details>

---

## 🔍 Anatomy of a good test row

The difference between a row a tester can act on and a row they'll skip:

```diff
- Action:      Test the login form
- Expectation: Should work correctly
```

```diff
+ ID:          1.1.2
+ Action:      Email of three spaces "   ", then click Sign in
+ Expectation: Inline message `Email is required.` under the field; the field gets
+              class `.field--error`; no request is sent (Network tab stays empty).
```

Three things changed. The action is **reproducible** (exact input, exact click). The expectation names the **exact string** and the **exact CSS class**. And the non-event is **explicit** — "no request is sent" is the actual assertion, verifiable in the Network tab.

Now the two annotation types, which is where the prompt earns its keep:

> [!NOTE]
> **ℹ️ Design rationale** — `1.2.4` · A password of only spaces is sent as typed, not trimmed.
> *Trimming a password would silently change a credential a user may legitimately have chosen. Only the email is trimmed.*
> Without this note, a thorough tester files "password not trimmed" as a bug and someone spends an afternoon on it.

> [!CAUTION]
> **🔒 Security** — `1.2.7` · The message for a wrong password and for an unknown account must be **byte-identical**.
> *Any wording difference is a user-enumeration vulnerability.*
> This looks like a copywriting nitpick. It is an account-harvesting vector.

---

## 🗂 The data model

Everything in the HTML output renders from one array. Adding a test is adding one object:

```js
{
  id: '2.4.3',
  a:  'Trigger three expired requests at once (open three items quickly)',
  e:  'Exactly <b>one</b> <code>POST /api/auth/refresh</code>, not three; ' +
      'all three item requests then succeed.',
  note: {
    k: 'info',   // 'info' | 'warn' | 'sec'
    t: 'Design rationale: the refresh call is de-duplicated behind a single ' +
       'in-flight promise. More than one refresh in the Network tab is the bug.'
  }
}
```

Rows nest into groups, groups into sections:

```js
const SECTIONS = [
  { id: '2', title: 'Authentication, JWT lifetime and session', groups: [
    { id: '2.4', title: 'Access-token expiry and silent refresh',
      cols: ['Action', 'Expectation'],
      rows: [ /* … */ ] }
  ]},
  // kind:'plain' → reference table, no pass/fail buttons
  { id: '9', title: 'Summary — "An error MUST appear"', kind: 'plain', groups: [ /* … */ ] }
];
```

Escaping is handled centrally: every string is escaped, then a fixed allowlist of inline tags (`<b>`, `<code>`, `<kbd>`, `<i>`) is re-enabled. Authoring stays comfortable; the document stays non-injectable.

---

## 🖼 Example output

The reference run in this repo targets a `catalog-service` SPA — ASP.NET Core 8 + EF Core + JWT, vanilla JS frontend:

```
113 checkable tests · 11 sections

0   Environment setup ................. 22 reference rows
1   Login form — input validation ..... 18 tests
2   Authentication, JWT and session ... 25 tests
3   Catalog list — search, paging ..... 14 tests
4   Item create / edit form ........... 19 tests
5   Offline, server-down, malformed ... 10 tests
6   Concurrency, double-click, tabs ...  8 tests
7   Accessibility, keyboard, layout ... 10 tests
8   End-to-end flows ..................  9 tests   ← incl. 2 "needs a decision"
9   Summary — an error MUST appear .... 19 rows
10  Summary — no error MAY appear ..... 21 rows
```

Sample rows, verbatim:

| ID | Action | Expectation |
| :-- | :-- | :-- |
| `1.1.6` | Paste `  User@Example.COM  ` with spaces | Accepted. Request body carries `"user@example.com"` — trimmed and lower-cased. Verify in Network → Payload. ℹ️ *The visible input keeps original casing; only the payload is normalized.* |
| `2.4.1` | Idle past the token lifetime, then click an item | `401` → one `POST /api/auth/refresh` `200` → original request retried `200`. **The user is not sent to the login view** and sees no error. |
| `5.1.1` | DevTools → Offline, then submit login | `You appear to be offline. Check your connection.` — and **tokens are not cleared**. ⚠️ *Offline and invalid-credentials must never share wording.* |
| `6.2.3` | Let the token expire, act in two tabs in the same second | Each tab refreshes at most once; the resulting token is valid in **both** tabs. ⚠️ *Classic rotation bug — repeat 3 times.* |
| `8.3.1` | **undefined behavior — needs a decision:** a draft exists while a different user signs in | Not specified in the code. Decide: (a) clear drafts on sign-in, or (b) namespace per user id. Until decided, file neither as a bug. |

---

## 💡 Tips that make a real difference

**Shorten the clocks first.** A 15-minute access token makes expiry tests unrunnable in practice — nobody sits through it, so the row gets marked pass without being executed. Two minutes makes it real. Same for refresh lifetimes and rate-limit windows. This is why Section 0 demands *normal → test → why* for every setting.

**Kill the clock skew.** A default 5-minute `ClockSkew` accepts tokens well past expiry, so a correct expiry test appears to fail. Set it to `0` before testing anything time-based, or you'll chase a bug that isn't there.

**Keep DevTools on Network the whole run.** Roughly a third of the expectations are request counts. "Exactly one refresh, not three" is invisible from the UI — the page looks identical either way.

**Trust the red notes.** 🔒 rows are where the product looks fine and isn't. A `200` in `2.3.4` — replaying a token after logout — means logout doesn't log anyone out.

**Bump the storage version when rows change.** Renumbering tests while testers hold old verdicts silently attaches yesterday's results to today's rows.

**Re-run race rows several times.** `3.2.6` and `6.2.3` are intermittent by nature. One clean pass proves very little; three do.

---

## ❓ FAQ

<details>
<summary><b>Does it work without giving it any code?</b></summary>

<br>

Yes, but read the result carefully. With no target paths it produces a well-shaped document populated with plausible **example** values for your declared stack — real-looking routes, messages, and storage keys that were never verified against anything. Useful as a skeleton or a demo; swap every constant against the actual code before a release run. The reference output in this repo was generated exactly this way, and says so up front.

</details>

<details>
<summary><b>Which stacks does it support?</b></summary>

<br>

Any. The stack fields in Section 0 drive every tooling decision — reset commands, storage mechanism, HTTP client, whether browser tests apply at all. It has no opinion about your framework; describe it accurately and the tooling follows.

</details>

<details>
<summary><b>Why one file instead of a proper test-management tool?</b></summary>

<br>

Because it survives. A single HTML file opens on any machine, needs no account, no server, and no install, commits alongside the code it tests, and diffs in review. When the QA doc lives in a SaaS tool, it drifts from the code within a release or two.

</details>

<details>
<summary><b>Is this a replacement for automated tests?</b></summary>

<br>

No — it's the complement. It targets what automation covers poorly or expensively: real-clock expiry, offline behavior, multi-tab races, layout at 360 px, keyboard focus order, `prefers-reduced-motion`, and whether an error message says the right thing to a human. Several rows also double as a spec for tests you *should* automate.

</details>

<details>
<summary><b>Can I get Markdown instead?</b></summary>

<br>

Set `Output format: md`. You get plain tables and headings, IDs in the first cell, and a `[ ]` checkbox column in place of the interactive controls. You lose persistence, search, filters, and live progress — the tradeoff for something that renders directly on GitHub.

</details>

<details>
<summary><b>How do I extend the output later?</b></summary>

<br>

Open the file, scroll to `SECTIONS` at the bottom, add one object. That constraint is deliberate: the entire document is generated from that array, so a new test is one row and never a markup edit.

</details>

---

## 📄 License

MIT. Feel free to use it.

<div align="center">
<br>

**Found it useful?** ⭐ the repo.

<sub>Prompt-driven QA · stack-agnostic · zero dependencies</sub>

</div>

