import csv
import json
import re
from pathlib import Path

BASE = Path(__file__).resolve().parent
UNLINKED_PATH = BASE / "unlinked.csv"
CHAPTERS_PATH = BASE.parent / "page-ranges" / "chapters.json"
LINKS_PATH = BASE / "practice-links.csv"


def extract_term(title: str) -> str | None:
    m = re.search(r"\bTerm\s+(\d+)\b", title, re.IGNORECASE)
    return m.group(1) if m else None


def main() -> int:
    with UNLINKED_PATH.open(encoding="utf-8", newline="") as f:
        unlinked_rows = list(csv.DictReader(f))
    unlinked_by_key = {r["key"]: r for r in unlinked_rows}

    with CHAPTERS_PATH.open(encoding="utf-8") as f:
        chapters = json.load(f)
    chapters_by_id = {c["chapter_id"]: c for c in chapters}

    with LINKS_PATH.open(encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        expected_fields = ["guide_key", "app_chapter_id", "confidence", "note"]
        if reader.fieldnames != expected_fields:
            print(f"ERROR: header mismatch: {reader.fieldnames} != {expected_fields}")
            return 1
        link_rows = list(reader)

    errors: list[str] = []
    seen_keys: set[str] = set()

    for idx, row in enumerate(link_rows, start=2):
        gk = row["guide_key"]
        cid = row["app_chapter_id"]
        conf = row["confidence"]

        if gk not in unlinked_by_key:
            errors.append(f"Row {idx}: guide_key '{gk}' not in unlinked.csv")
        if gk in seen_keys:
            errors.append(f"Row {idx}: duplicate guide_key '{gk}'")
        seen_keys.add(gk)

        if conf not in {"high", "medium", "low"}:
            errors.append(f"Row {idx} ({gk}): invalid confidence '{conf}'")

        if cid:
            if cid not in chapters_by_id:
                errors.append(f"Row {idx} ({gk}): app_chapter_id '{cid}' not in chapters.json")
            elif gk in unlinked_by_key:
                u = unlinked_by_key[gk]
                ch = chapters_by_id[cid]
                if ch["subject_id"] != u["subject_id"]:
                    errors.append(
                        f"Row {idx} ({gk}): subject_id mismatch: {ch['subject_id']} != {u['subject_id']}"
                    )
                if u["standard"] in {"4", "5", "6", "7"}:
                    ch_term = extract_term(ch["title_en"])
                    if ch_term != u["term"]:
                        errors.append(
                            f"Row {idx} ({gk}): term mismatch: app term '{ch_term}' != row term '{u['term']}'"
                        )

    missing = [k for k in unlinked_by_key if k not in seen_keys]
    for k in missing:
        errors.append(f"Missing guide_key from unlinked.csv: '{k}'")

    if errors:
        for e in errors:
            print(e)
        return 1

    print(f"OK: {len(link_rows)} rows validated, 0 issues found.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
