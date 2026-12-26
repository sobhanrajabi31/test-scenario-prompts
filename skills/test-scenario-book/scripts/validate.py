#!/usr/bin/env python3
"""Validate a test-scenario-book output file (.html, .json, or .md).

Usage:
    python validate.py <file.html|file.json|file.md> [--template PATH] [--strict]
"""

import argparse
import json
import re
import sys
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

DATA_RE = re.compile(
    r'(<script type="application/json" id="tsp-data">)(.*?)(</script>)',
    re.DOTALL,
)
ID_RE = re.compile(r"^\d+(\.\d+)*$")
REF_ID_RE = re.compile(r"\b\d+\.\d+\.\d+\b")
HEX_RE = re.compile(r"^#[0-9a-fA-F]{3,8}$")
EXT_REF_RE = re.compile(r'(?:src="http|href="http|@import|url\(http)', re.IGNORECASE)

REQUIRED_ROLES = ("setup", "e2e", "must-error", "no-error")
ALLOWED_KINDS = ("checks", "reference")
ALLOWED_NOTE_KINDS = ("info", "warn", "sec")
ALLOWED_PRIORITIES = ("P0", "P1", "P2")
ALLOWED_TAGS = ("decision",)
ALLOWED_FEATURES = ("source", "priority", "results", "bugNotes")
ALLOWED_PALETTE_KEYS = ("accent", "pass", "fail", "na", "info", "warn", "sec")

VAGUE_PHRASES_EN = (
    "works correctly",
    "work correctly",
    "as expected",
    "properly",
    "should work",
    "behaves correctly",
    "is handled",
)
VAGUE_PHRASES_FA = (
    "درست کار",
    "به‌درستی",
    "بدرستی",
    "به درستی",
    "مطابق انتظار",
    "به‌خوبی",
)


def normalize_lines(text: str):
    return [line.rstrip() for line in text.replace("\r\n", "\n").replace("\r", "\n").split("\n")]


def check_template_integrity(html: str, template_html: str, errors: list):
    m_out = DATA_RE.search(html)
    m_tpl = DATA_RE.search(template_html)
    if not m_out:
        return
    if not m_tpl:
        errors.append("[template] Could not locate #tsp-data block in reference template.")
        return

    out_shell = html[: m_out.start(2)] + html[m_out.end(2) :]
    tpl_shell = template_html[: m_tpl.start(2)] + template_html[m_tpl.end(2) :]

    ext = EXT_REF_RE.search(out_shell)
    if ext:
        errors.append(
            f"[template] External resource reference found outside data block: {ext.group(0)!r}"
        )

    out_lines = normalize_lines(out_shell)
    tpl_lines = normalize_lines(tpl_shell)
    max_len = max(len(out_lines), len(tpl_lines))
    for idx in range(max_len):
        o = out_lines[idx] if idx < len(out_lines) else "<EOF>"
        t = tpl_lines[idx] if idx < len(tpl_lines) else "<EOF>"
        if o != t:
            errors.append(
                f"[template] template outside data block was modified (first diff at line {idx + 1})"
            )
            break


def strip_tags(text: str) -> str:
    return re.sub(r"</?(?:b|strong|i|em|code|kbd|br)\s*/?>", " ", text, flags=re.IGNORECASE)


def validate_doc(doc, errors: list, warnings: list):
    stats = {
        "sections": 0,
        "checks": 0,
        "reference": 0,
        "notes": {"info": 0, "warn": 0, "sec": 0},
        "decisions": 0,
        "priority": {"P0": 0, "P1": 0, "P2": 0},
        "with_src": 0,
    }

    if not isinstance(doc, dict):
        errors.append("[root] Document must be a JSON object.")
        return stats

    if doc.get("schema") != 2:
        errors.append(f"[root] Expected schema == 2, got {doc.get('schema')!r}.")

    meta = doc.get("meta")
    if not isinstance(meta, dict):
        errors.append("[meta] Missing or invalid meta object.")
        meta = {}

    for field in ("title", "project", "version", "lang"):
        val = meta.get(field)
        if not isinstance(val, str) or not val.strip():
            errors.append(f"[meta.{field}] Must be a non-empty string.")

    if meta.get("dir") not in ("ltr", "rtl"):
        errors.append(f"[meta.dir] Must be 'ltr' or 'rtl', got {meta.get('dir')!r}.")
    if meta.get("numerals") not in ("latn", "arabext"):
        errors.append(
            f"[meta.numerals] Must be 'latn' or 'arabext', got {meta.get('numerals')!r}."
        )
    if meta.get("theme") not in ("dark", "light", "auto"):
        errors.append(
            f"[meta.theme] Must be 'dark', 'light', or 'auto', got {meta.get('theme')!r}."
        )

    is_demo = meta.get("demo", False)
    if not isinstance(is_demo, bool):
        errors.append(f"[meta.demo] Must be boolean, got {is_demo!r}.")
        is_demo = False

    sources_read = meta.get("sourcesRead", [])
    if not isinstance(sources_read, list):
        errors.append("[meta.sourcesRead] Must be an array of strings.")
        sources_read = []
    elif not is_demo and len(sources_read) == 0:
        warnings.append("[meta.sourcesRead] Not in demo mode, but sourcesRead is empty.")

    palette = meta.get("palette")
    if palette is not None:
        if not isinstance(palette, dict):
            errors.append("[meta.palette] Must be an object.")
        else:
            for k, v in palette.items():
                if k not in ALLOWED_PALETTE_KEYS:
                    errors.append(f"[meta.palette.{k}] Unknown palette key.")
                elif not isinstance(v, str) or not HEX_RE.match(v.strip()):
                    errors.append(f"[meta.palette.{k}] Invalid hex color: {v!r}.")

    features_raw = meta.get("features", {})
    features = {k: False for k in ALLOWED_FEATURES}
    if not isinstance(features_raw, dict):
        errors.append("[meta.features] Must be an object.")
    else:
        for k, v in features_raw.items():
            if k not in ALLOWED_FEATURES:
                errors.append(f"[meta.features.{k}] Unknown feature flag.")
            elif not isinstance(v, bool):
                errors.append(f"[meta.features.{k}] Must be boolean, got {v!r}.")
            else:
                features[k] = v

    sections = doc.get("sections")
    if not isinstance(sections, list) or len(sections) == 0:
        errors.append("[sections] Must be a non-empty array.")
        return stats

    stats["sections"] = len(sections)
    all_ids = {}
    all_row_ids = set()
    role_counts = {r: 0 for r in REQUIRED_ROLES}
    summary_cells = []
    missing_src_count = 0
    missing_prio_count = 0
    disabled_src_count = 0
    disabled_prio_count = 0

    for s_idx, sec in enumerate(sections):
        if not isinstance(sec, dict):
            errors.append(f"[sections[{s_idx}]] Must be an object.")
            continue

        sid = sec.get("id")
        if not isinstance(sid, str) or not ID_RE.match(sid):
            errors.append(f"[sections[{s_idx}]] Invalid or non-ASCII section id: {sid!r}.")
            continue
        if sid in all_ids:
            errors.append(f"[section {sid}] Duplicate id (already used by {all_ids[sid]}).")
        else:
            all_ids[sid] = f"section {sid}"

        if not isinstance(sec.get("title"), str) or not sec["title"].strip():
            errors.append(f"[section {sid}] Missing or empty title.")

        kind = sec.get("kind", "checks")
        if kind not in ALLOWED_KINDS:
            errors.append(f"[section {sid}] Invalid kind {kind!r}; expected checks or reference.")
            kind = "checks"

        role = sec.get("role")
        if role is not None:
            if role not in REQUIRED_ROLES:
                errors.append(f"[section {sid}] Unknown role {role!r}.")
            else:
                role_counts[role] += 1
                if role_counts[role] > 1:
                    errors.append(f"[section {sid}] Duplicate role {role!r}.")

        groups = sec.get("groups")
        if not isinstance(groups, list) or len(groups) == 0:
            errors.append(f"[section {sid}] Must have a non-empty groups array.")
            continue

        for g_idx, grp in enumerate(groups):
            if not isinstance(grp, dict):
                errors.append(f"[section {sid} / groups[{g_idx}]] Must be an object.")
                continue

            gid = grp.get("id")
            if not isinstance(gid, str) or not ID_RE.match(gid):
                errors.append(
                    f"[section {sid} / groups[{g_idx}]] Invalid or non-ASCII group id: {gid!r}."
                )
                continue
            if gid in all_ids:
                errors.append(f"[group {gid}] Duplicate id (already used by {all_ids[gid]}).")
            else:
                all_ids[gid] = f"group {gid}"
            if not gid.startswith(sid + "."):
                errors.append(f"[group {gid}] Group id must start with '{sid}.'.")

            if not isinstance(grp.get("title"), str) or not grp["title"].strip():
                errors.append(f"[group {gid}] Missing or empty title.")

            cols = grp.get("cols")
            if kind == "reference":
                if not isinstance(cols, list) or len(cols) == 0:
                    errors.append(f"[group {gid}] Reference group must have a non-empty cols array.")
                    cols = []
            elif cols is not None and (not isinstance(cols, list) or len(cols) != 2):
                errors.append(f"[group {gid}] Checks group cols must have exactly 2 labels.")

            if "note" in grp and grp["note"] is not None:
                gn = grp["note"]
                if not isinstance(gn, dict) or gn.get("k") not in ALLOWED_NOTE_KINDS or not isinstance(gn.get("t"), str) or not gn["t"].strip():
                    errors.append(f"[group {gid}] Invalid group note object.")
                else:
                    stats["notes"][gn["k"]] += 1

            rows = grp.get("rows")
            if not isinstance(rows, list):
                errors.append(f"[group {gid}] Missing rows array.")
                continue

            for r_idx, row in enumerate(rows):
                if not isinstance(row, dict):
                    errors.append(f"[group {gid} / rows[{r_idx}]] Must be an object.")
                    continue

                rid = row.get("id")
                if not isinstance(rid, str) or not ID_RE.match(rid):
                    errors.append(
                        f"[group {gid} / rows[{r_idx}]] Invalid or non-ASCII row id: {rid!r}."
                    )
                    continue
                if rid in all_ids:
                    errors.append(f"[row {rid}] Duplicate id (already used by {all_ids[rid]}).")
                else:
                    all_ids[rid] = f"row {rid}"
                all_row_ids.add(rid)
                if not rid.startswith(gid + "."):
                    errors.append(f"[row {rid}] Row id must start with '{gid}.'.")

                if kind == "reference":
                    stats["reference"] += 1
                    cells = row.get("cells")
                    if not isinstance(cells, list):
                        errors.append(f"[row {rid}] Reference row must have a cells array.")
                    elif cols and len(cells) != len(cols):
                        errors.append(
                            f"[row {rid}] cells length ({len(cells)}) does not match cols length ({len(cols)})."
                        )
                    elif role in ("must-error", "no-error"):
                        for c in cells:
                            if isinstance(c, str):
                                summary_cells.append((rid, c))
                else:
                    stats["checks"] += 1
                    a_val = row.get("a")
                    e_val = row.get("e")
                    if not isinstance(a_val, str) or not a_val.strip():
                        errors.append(f"[row {rid}] Checks row missing non-empty 'a' (action).")
                    if not isinstance(e_val, str) or not e_val.strip():
                        errors.append(f"[row {rid}] Checks row missing non-empty 'e' (expectation).")
                    else:
                        plain_e = strip_tags(e_val).lower()
                        for phrase in VAGUE_PHRASES_EN:
                            if phrase in plain_e:
                                warnings.append(f"[row {rid}] Vague phrase in expectation: {phrase!r}.")
                        for phrase in VAGUE_PHRASES_FA:
                            if phrase in plain_e:
                                warnings.append(f"[row {rid}] Vague phrase in expectation: {phrase!r}.")

                    note = row.get("note")
                    if note is not None:
                        if not isinstance(note, dict):
                            errors.append(f"[row {rid}] note must be an object.")
                        else:
                            nk = note.get("k")
                            nt = note.get("t")
                            if nk not in ALLOWED_NOTE_KINDS:
                                errors.append(
                                    f"[row {rid}] Invalid note.k {nk!r}; expected one of {ALLOWED_NOTE_KINDS}."
                                )
                            if not isinstance(nt, str) or not nt.strip():
                                errors.append(f"[row {rid}] note.t must be a non-empty string.")
                            if nk in stats["notes"]:
                                stats["notes"][nk] += 1

                    tags = row.get("tags")
                    if tags is not None:
                        if not isinstance(tags, list):
                            errors.append(f"[row {rid}] tags must be an array.")
                        else:
                            for t in tags:
                                if t == "decision":
                                    stats["decisions"] += 1
                                elif t not in ALLOWED_TAGS:
                                    warnings.append(f"[row {rid}] Unknown tag {t!r}.")

                    has_p = "p" in row and row["p"] is not None
                    has_pre = "pre" in row and row["pre"] is not None
                    if has_p:
                        pv = row["p"]
                        if pv not in ALLOWED_PRIORITIES:
                            errors.append(
                                f"[row {rid}] Invalid priority 'p': {pv!r}; expected {ALLOWED_PRIORITIES}."
                            )
                        else:
                            stats["priority"][pv] += 1
                        if not features["priority"]:
                            disabled_prio_count += 1
                    elif features["priority"]:
                        missing_prio_count += 1

                    if has_pre and not features["priority"]:
                        disabled_prio_count += 1

                    has_src = "src" in row and row["src"] is not None
                    if has_src:
                        sv = row["src"]
                        valid_src = False
                        if isinstance(sv, str) and sv.strip():
                            valid_src = True
                        elif isinstance(sv, list) and len(sv) > 0 and all(
                            isinstance(x, str) and x.strip() for x in sv
                        ):
                            valid_src = True
                        if not valid_src:
                            errors.append(
                                f"[row {rid}] Invalid 'src': must be non-empty string or non-empty array of strings."
                            )
                        else:
                            stats["with_src"] += 1
                        if not features["source"]:
                            disabled_src_count += 1
                    elif features["source"]:
                        missing_src_count += 1

    for r in REQUIRED_ROLES:
        if role_counts[r] == 0:
            errors.append(f"[roles] Missing required section role: {r!r}.")

    if missing_src_count:
        warnings.append(
            f"[features.source] Enabled, but {missing_src_count} checks row(s) are missing 'src'."
        )
    if missing_prio_count:
        warnings.append(
            f"[features.priority] Enabled, but {missing_prio_count} checks row(s) are missing 'p'."
        )
    if disabled_src_count:
        warnings.append(
            f"[features.source] Disabled, but {disabled_src_count} row(s) contain 'src' data."
        )
    if disabled_prio_count:
        warnings.append(
            f"[features.priority] Disabled, but {disabled_prio_count} row(s) contain 'p'/'pre' data."
        )

    for srid, text in summary_cells:
        for ref in REF_ID_RE.findall(strip_tags(text)):
            if ref not in all_row_ids:
                warnings.append(
                    f"[row {srid}] Summary table references unknown test ID: {ref}."
                )

    return stats


def validate_markdown(text: str, errors: list, warnings: list):
    stats = {"sections": 0, "checks": 0, "reference": 0, "tables": 0, "notes": {}}
    lines = text.replace("\r\n", "\n").split("\n")
    seen_ids = set()
    in_table = False
    has_checkbox_col = False
    is_checks_table = False

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if stripped.startswith("## "):
            stats["sections"] += 1
        if stripped.startswith("|") and stripped.endswith("|"):
            cells = [c.strip() for c in stripped.strip("|").split("|")]
            if not in_table:
                in_table = True
                stats["tables"] += 1
                header_lower = [c.lower() for c in cells]
                has_checkbox_col = any(c in ("✔", "✓", "[ ]", "done", "status", "انجام") for c in header_lower)
                is_checks_table = any("action" in c or "input" in c or "اقدام" in c or "ورودی" in c for c in header_lower)
                if is_checks_table and not has_checkbox_col:
                    warnings.append(f"[line {idx}] Checks table appears to be missing a checkbox ([ ]) column.")
            elif all(re.match(r"^:?-{2,}:?$", c) for c in cells if c):
                continue
            else:
                first = cells[0].strip("` ")
                if ID_RE.match(first):
                    if first in seen_ids:
                        errors.append(f"[line {idx}] Duplicate ID in Markdown table: {first}.")
                    else:
                        seen_ids.add(first)
                if is_checks_table:
                    stats["checks"] += 1
                    if has_checkbox_col and len(cells) > 1 and "[ ]" not in cells[1] and "[x]" not in cells[1].lower():
                        warnings.append(f"[line {idx}] Row {first!r} is missing a [ ] checkbox in column 2.")
                else:
                    stats["reference"] += 1
        else:
            in_table = False
            has_checkbox_col = False
            is_checks_table = False

    return stats


def main():
    parser = argparse.ArgumentParser(description="Validate a test-scenario-book output file.")
    parser.add_argument("file", help="Path to .html, .json, or .md file")
    parser.add_argument("--template", help="Path to scenarios.template.html (for .html files)")
    parser.add_argument("--strict", action="store_true", help="Treat warnings as errors")
    args = parser.parse_args()

    target = Path(args.file)
    if not target.is_file():
        print(f"ERROR: File not found: {target}")
        sys.exit(1)

    content = target.read_text(encoding="utf-8")
    ext = target.suffix.lower()
    errors = []
    warnings = []

    if ext == ".md":
        stats = validate_markdown(content, errors, warnings)
        print(f"Markdown validation: {target}")
        print(
            f"Summary: {stats['sections']} sections, {stats['tables']} tables, "
            f"{stats['checks']} check rows, {stats['reference']} reference rows"
        )
    elif ext == ".json":
        try:
            doc = json.loads(content)
        except json.JSONDecodeError as e:
            print(f"ERROR: JSON parse error at line {e.lineno}, column {e.colno}: {e.msg}")
            sys.exit(1)
        stats = validate_doc(doc, errors, warnings)
        print_json_summary(target, stats)
    elif ext == ".html":
        tpl_path = (
            Path(args.template)
            if args.template
            else Path(__file__).resolve().parent.parent / "assets" / "scenarios.template.html"
        )
        m = DATA_RE.search(content)
        if not m:
            errors.append(
                '[html] Could not find <script type="application/json" id="tsp-data">...</script>.'
            )
            stats = None
        else:
            raw_json = m.group(2)
            if "<!--" in raw_json:
                errors.append("[html] Raw data block contains '<!--', which is forbidden.")
            try:
                doc = json.loads(raw_json)
            except json.JSONDecodeError as e:
                errors.append(
                    f"[json] Parse error at line {e.lineno}, column {e.colno} (inside data block): {e.msg}"
                )
                doc = None
            if tpl_path.is_file():
                tpl_html = tpl_path.read_text(encoding="utf-8")
                check_template_integrity(content, tpl_html, errors)
            else:
                warnings.append(f"[template] Reference template not found at {tpl_path}; integrity check skipped.")
            stats = validate_doc(doc, errors, warnings) if doc is not None else None
        if stats is not None:
            print_json_summary(target, stats)
        else:
            print(f"Validation: {target}")
    else:
        print(f"ERROR: Unsupported file extension: {ext} (expected .html, .json, or .md)")
        sys.exit(1)

    for w in warnings:
        print(f"WARNING: {w}")
    for e in errors:
        print(f"ERROR: {e}")

    print(f"Result: {len(errors)} error(s), {len(warnings)} warning(s).")
    if errors or (args.strict and warnings):
        sys.exit(1)


def print_json_summary(target: Path, stats: dict):
    print(f"Validation: {target}")
    print(
        f"Summary: {stats['sections']} sections, {stats['checks']} checkable tests, "
        f"{stats['reference']} reference rows, "
        f"notes(info={stats['notes']['info']}, warn={stats['notes']['warn']}, sec={stats['notes']['sec']}), "
        f"decisions={stats['decisions']}, "
        f"priority(P0={stats['priority']['P0']}, P1={stats['priority']['P1']}, P2={stats['priority']['P2']}), "
        f"with_src={stats['with_src']}"
    )


if __name__ == "__main__":
    main()
