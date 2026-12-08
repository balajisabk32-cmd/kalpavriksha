import csv
import json
import os
import sys
from collections import defaultdict

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEXTBOOKS_PATH = os.path.join(BASE_DIR, "..", "page-ranges", "textbooks.json")
CHAPTERS_PATH = os.path.join(BASE_DIR, "chapters.json")
PAGES_CSV_PATH = os.path.join(BASE_DIR, "pages.csv")


def main():
    with open(TEXTBOOKS_PATH, encoding="utf-8") as f:
        textbooks = json.load(f)
    with open(CHAPTERS_PATH, encoding="utf-8") as f:
        chapters = json.load(f)

    book_map = {b["pdf_file"]: b for b in textbooks}
    chap_map = {c["chapter_id"]: c for c in chapters}

    expected_pairs = set()
    for c in chapters:
        sub = c["subject_id"]
        if sub.endswith("-tamil"):
            expected_pairs.add((c["chapter_id"], "ta"))
        elif sub.endswith("-english"):
            expected_pairs.add((c["chapter_id"], "en"))
        else:
            expected_pairs.add((c["chapter_id"], "en"))
            expected_pairs.add((c["chapter_id"], "ta"))

    if not os.path.exists(PAGES_CSV_PATH):
        print(f"ERROR: {PAGES_CSV_PATH} not found.")
        sys.exit(1)

    errors = []
    seen_pairs = set()
    by_book = defaultdict(list)
    conf_counts = defaultdict(int)
    row_count = 0

    with open(PAGES_CSV_PATH, encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        expected_cols = ["chapter_id", "medium", "pdf_file", "start_page", "end_page", "confidence", "note"]
        if reader.fieldnames != expected_cols:
            errors.append(f"Header mismatch: got {reader.fieldnames}, expected {expected_cols}")

        for line_no, row in enumerate(reader, start=2):
            row_count += 1
            cid = row.get("chapter_id", "")
            med = row.get("medium", "")
            pf = row.get("pdf_file", "")
            sp_str = row.get("start_page", "")
            ep_str = row.get("end_page", "")
            conf = row.get("confidence", "")

            if cid not in chap_map:
                errors.append(f"Line {line_no}: unknown chapter_id '{cid}'")

            pair = (cid, med)
            if pair in seen_pairs:
                errors.append(f"Line {line_no}: duplicate (chapter_id, medium) {pair}")
            seen_pairs.add(pair)

            if pair not in expected_pairs:
                errors.append(f"Line {line_no}: unexpected (chapter_id, medium) {pair}")

            if pf not in book_map:
                errors.append(f"Line {line_no}: unknown pdf_file '{pf}'")
                book = None
            else:
                book = book_map[pf]
                if book["medium"] != med:
                    errors.append(f"Line {line_no}: book '{pf}' has medium '{book['medium']}', row has '{med}'")

            try:
                sp = int(sp_str)
                if str(sp) != sp_str.strip():
                    raise ValueError
            except ValueError:
                errors.append(f"Line {line_no}: start_page '{sp_str}' is not a whole number")
                sp = None

            try:
                ep = int(ep_str)
                if str(ep) != ep_str.strip():
                    raise ValueError
            except ValueError:
                errors.append(f"Line {line_no}: end_page '{ep_str}' is not a whole number")
                ep = None

            if sp is not None and ep is not None:
                if sp < 1:
                    errors.append(f"Line {line_no}: start_page {sp} < 1")
                if sp > ep:
                    errors.append(f"Line {line_no}: start_page {sp} > end_page {ep}")
                if book and ep > book["pages"]:
                    errors.append(f"Line {line_no}: end_page {ep} > book pages {book['pages']} ({pf})")
                if book:
                    by_book[pf].append((sp, ep, cid, line_no))

            if conf not in ("high", "medium", "low"):
                errors.append(f"Line {line_no}: invalid confidence '{conf}'")
            else:
                conf_counts[conf] += 1

    missing_pairs = sorted(expected_pairs - seen_pairs)
    for pair in missing_pairs:
        errors.append(f"Missing expected (chapter_id, medium): {pair}")

    # Check overlaps > 1 page within each book
    for pf, ranges in by_book.items():
        ranges.sort()
        for i in range(len(ranges) - 1):
            sp1, ep1, cid1, ln1 = ranges[i]
            sp2, ep2, cid2, ln2 = ranges[i + 1]
            # Overlap by more than 1 page: e.g. ep1=20, sp2=18 -> overlap is 18,19,20 (3 pages)
            # "a chapter may start on the page where the previous one ends" -> sp2 == ep1 is OK (1 page shared)
            if ep1 - sp2 >= 1:
                errors.append(
                    f"Overlap >1 page in {pf}: {cid1} ({sp1}-{ep1}, line {ln1}) and {cid2} ({sp2}-{ep2}, line {ln2})"
                )

    print(f"Rows: {row_count} / {len(expected_pairs)} expected")
    print(f"Confidence: high={conf_counts['high']}, medium={conf_counts['medium']}, low={conf_counts['low']}")
    print(f"Errors: {len(errors)}")
    for e in errors[:50]:
        print(" ", e)
    if len(errors) > 50:
        print(f"  ... and {len(errors) - 50} more errors.")

    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
