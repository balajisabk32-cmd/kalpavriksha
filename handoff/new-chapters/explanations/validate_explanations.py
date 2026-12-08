import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
NEW_CHAPTERS_PATH = os.path.join(BASE_DIR, "..", "new-chapters.json")


def check_str(val, name, max_len, errors, path):
    if not isinstance(val, str):
        errors.append(f"{path}: {name} must be a string")
        return
    if not val.strip():
        errors.append(f"{path}: {name} is empty")
    if len(val) > max_len:
        errors.append(f"{path}: {name} length {len(val)} > {max_len}")
    if r"\,^\circ" in val:
        errors.append(f"{path}: {name} contains forbidden '\\,^\\circ'")
    for ctrl in ("\t", "\f", "\b", "\r"):
        if ctrl in val:
            errors.append(f"{path}: {name} contains unescaped control character {repr(ctrl)}")


def validate_file(filepath):
    errors = []
    name = os.path.basename(filepath)
    try:
        with open(filepath, encoding="utf-8") as f:
            data = json.load(f)
    except Exception as e:
        return [f"{name}: JSON parse error: {e}"]

    if not isinstance(data, dict):
        return [f"{name}: root must be a JSON object"]

    expected_top = {"summary", "sections", "keyPoints", "checkYourself", "words"}
    if set(data.keys()) != expected_top:
        errors.append(f"{name}: top-level keys mismatch: got {sorted(data.keys())}")
        return errors

    check_str(data["summary"], "summary", 1200, errors, name)

    sections = data["sections"]
    if not isinstance(sections, list) or not (1 <= len(sections) <= 12):
        errors.append(f"{name}: sections must be a list of 1..12 items")
    else:
        for i, sec in enumerate(sections):
            sp = f"{name}.sections[{i}]"
            if not isinstance(sec, dict):
                errors.append(f"{sp}: must be an object")
                continue
            allowed = {"heading", "explanation", "analogy", "example"}
            required = {"heading", "explanation", "analogy"}
            keys = set(sec.keys())
            if not required.issubset(keys) or not keys.issubset(allowed):
                errors.append(f"{sp}: invalid keys {sorted(keys)}")
                continue
            check_str(sec["heading"], "heading", 200, errors, sp)
            check_str(sec["explanation"], "explanation", 6000, errors, sp)
            if "example" in sec:
                check_str(sec["example"], "example", 1500, errors, sp)
            analogy = sec["analogy"]
            if not isinstance(analogy, dict) or set(analogy.keys()) != {"title", "story"}:
                errors.append(f"{sp}.analogy: must have exactly keys title, story")
            else:
                check_str(analogy["title"], "title", 200, errors, f"{sp}.analogy")
                check_str(analogy["story"], "story", 3000, errors, f"{sp}.analogy")

    kps = data["keyPoints"]
    if not isinstance(kps, list) or not (1 <= len(kps) <= 15):
        errors.append(f"{name}: keyPoints must be a list of 1..15 items")
    else:
        for i, kp in enumerate(kps):
            check_str(kp, f"keyPoints[{i}]", 400, errors, name)

    cys = data["checkYourself"]
    if not isinstance(cys, list) or len(cys) > 10:
        errors.append(f"{name}: checkYourself must be a list of <= 10 items")
    else:
        for i, cy in enumerate(cys):
            cp = f"{name}.checkYourself[{i}]"
            if not isinstance(cy, dict) or set(cy.keys()) != {"question", "answer"}:
                errors.append(f"{cp}: must have exactly keys question, answer")
            else:
                check_str(cy["question"], "question", 10000, errors, cp)
                check_str(cy["answer"], "answer", 10000, errors, cp)

    words = data["words"]
    if not isinstance(words, list) or len(words) > 25:
        errors.append(f"{name}: words must be a list of <= 25 items")
    else:
        for i, w in enumerate(words):
            wp = f"{name}.words[{i}]"
            if not isinstance(w, dict) or set(w.keys()) != {"term", "meaning"}:
                errors.append(f"{wp}: must have exactly keys term, meaning")
            else:
                check_str(w["term"], "term", 120, errors, wp)
                check_str(w["meaning"], "meaning", 500, errors, wp)

    return errors


def main():
    with open(NEW_CHAPTERS_PATH, encoding="utf-8") as f:
        chapters = json.load(f)

    expected_files = []
    for c in chapters:
        cid = c["chapter_id"]
        expected_files.append(f"{cid}.en.json")
        expected_files.append(f"{cid}.ta.json")

    all_errors = []
    checked = 0
    for fn in expected_files:
        path = os.path.join(BASE_DIR, fn)
        if not os.path.exists(path):
            all_errors.append(f"Missing file: {fn}")
            continue
        checked += 1
        all_errors.extend(validate_file(path))

    print(f"Files checked: {checked} / {len(expected_files)}")
    print(f"Errors: {len(all_errors)}")
    for e in all_errors[:50]:
        print(" ", e)
    sys.exit(1 if all_errors else 0)


if __name__ == "__main__":
    main()
