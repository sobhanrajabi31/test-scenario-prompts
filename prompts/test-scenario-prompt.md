# TASK: Build a "Manual QA / Unit Test" document from this project's code

## 0. Project profile

Fill each marked value before running this prompt. Anything between [~ and ~] is a
placeholder to be replaced; everything else is fixed instruction.

- Target paths (files or folders to read): [~YOUR PROMPT~]
- Project type: [~YOUR PROMPT~]
- Backend stack: [~YOUR PROMPT~]
- Frontend stack: [~YOUR PROMPT~]
- Other moving parts (queues, cron, external services): [~YOUR PROMPT~]
- Document language: [~YOUR PROMPT~]
- Text direction: [~YOUR PROMPT~]  (LTR | RTL)
- Body font: [~YOUR PROMPT~]  ·  Code/ID font: [~YOUR PROMPT~]
- Numeral style in rendered output: [~YOUR PROMPT~]
- Theme: [~YOUR PROMPT~]
- Output format: [~YOUR PROMPT~]  (html | md)
- Output file name: [~YOUR PROMPT~]

Use the stack values above to pick the right tooling in Section 1 (e.g. which terminal
commands, which storage mechanism, which HTTP client) instead of assuming a stack.

## 1. Read the code first

- Read the target files completely. Do not guess.
- Take real names from the code: functions, variables, CSS classes, storage keys, API
  routes, error message strings, and constants (timeouts, token lifetimes, code length,
  min length, …).
- **Never invent an API, function, or message that isn't in the code.** If something is
  genuinely ambiguous, record it as a test titled "undefined behavior — needs a decision".
- Find the deliberate logic: guards, fallbacks, and the distinctions the author drew
  between error states (e.g. offline vs. invalid). These are the highest-value tests,
  because when they break they break silently.

## 2. Test content

Document structure:

- **Section 0 — Environment setup:** settings to change before testing (e.g. shortening
  token lifetimes so expiry tests take minutes, not hours), required browser/terminal
  tools, storage keys and env vars, and a "full reset" command for a clean start.
  For each setting give: normal value, suggested test value, and **why**.
- **Body sections:** one per module / page / flow, each numbered, with numbered
  subsections (3.1, 3.2, …).
- **End-to-end section:** complete flows from start to finish.
- **Two summary tables at the end:**
  "An error MUST appear" (absence of the error is the bug) and
  "No error MAY appear" (any error or logout here is the bug).

Rules for every test:

- Exactly two columns: **Action** and **Expectation**. For validation tables the first
  column may be **Input**.
- The Expectation must be **judgeable**: a number, the exact message text, a request
  count, the presence or absence of a storage key. Vague wording like "works correctly"
  is not allowed.
- Every test gets a stable ID (3.8.1) so bug reports can reference it.
- Where "nothing should happen" is the point, say it explicitly: **"no request is sent"**,
  "tokens are not cleared", "the page does not reload".
- Add the design rationale next to any test where correct behavior looks wrong (so the
  tester doesn't file a false bug), and mark with a red note any case where seemingly
  harmless behavior is actually a **security bug**.
- Cover these categories wherever they apply: input validation boundaries (empty,
  whitespace-only, one under, one over, paste, illegal characters); offline / server-down;
  time-based expiry; rapid double-click and duplicate requests; partial or malformed
  server responses; XSS and non-ASCII input; concurrency (multiple tabs or in-flight
  requests); keyboard accessibility; responsive layout; `prefers-reduced-motion`.

## 3. Deliverable

- **One standalone file** in the output format from Section 0, written next to the project
  code under the given file name. No build step, no package installs, no side files.
- If the format is `html`: it must open on double-click, and the whole document must be
  rendered from **a single JavaScript data model** at the bottom of the file (an array of
  sections and rows), not hand-written markup. Goal: adding a test = adding one array row.
- If the format is `md`: plain tables and headings only, IDs kept in the first cell, and
  a checkbox column (`[ ]`) in place of the interactive controls in Section 4.
- **Drop nothing.** If I gave you a source document, every table, note, and code block in
  it must carry over.

## 4. Required interactive features (html output only)

- Three buttons per test row: **✓ pass / ✕ fail / – N/A**. Clicking the active one clears
  it. The whole row changes color with its state.
- Persist all states to `localStorage` under one explicit versioned key, so closing the
  page doesn't lose progress.
- A sticky progress bar with live pass / fail / N/A / remaining counts.
- A mini progress bar and a "done/total" counter on each section header.
- Live search across test text, plus filters: all / not-done / pass / fail.
- Collapsible sections, an expand-all toggle, a table-of-contents sidebar that highlights
  the active section on scroll, a back-to-top button, and a reset-all button with
  confirmation.

## 5. Design

- Use the body font from Section 0 for all prose, and the code font for code and IDs only.
  Give code `direction:ltr` and `unicode-bidi:isolate` so it never scrambles inside
  surrounding prose.
- Apply the direction and theme from Section 0 to the whole layout.
- **Take the color palette from the project itself** (its existing CSS variables) so the
  document matches the product; if there is none, pick a restrained professional palette
  matching the chosen theme.
- Readability over decoration: generous line height, clear hierarchy, card-like rows with
  soft borders, and meaningful note colors (blue = info, amber = warning, red =
  danger/security).
- Responsive down to [~YOUR PROMPT~] (columns stack; sticky headers give up stickiness on mobile).
- Print stylesheet: all sections expanded, controls and sidebar hidden.
- Respect `prefers-reduced-motion: reduce`, and render numerals using the numeral style
  from Section 0.

## 6. Final rules

- Render all model data via `textContent` or proper escaping — the document itself must not
  be injectable.
- Inside JavaScript strings, write the closing script tag as `\x3Cscript` so the file
  can't break.
- When done, report the total test count and section count, and create only that one file
  (no extra markdown or side output unless I ask).
- Only use the paths and files that have been provided to you.
  Do not explore or access any other locations without explicit permission.
