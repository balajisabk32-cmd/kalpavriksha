# Prompt for Antigravity: previous-year question papers with answer keys (Classes 10–12)

Copy everything below the line into Antigravity. Attach `chapters.json` (from `handoff\page-ranges\`).

---

You are collecting **previous-year public exam question papers with answer keys** for **Kalpavriksha**, a Tamil Nadu State Board (Samacheer Kalvi) learning app. Students will practise each paper question by question, see the answer, and get multiple-choice questions scored automatically. Each question is also tagged with its textbook chapter, so it can show up in that chapter's practice. **Do not change any app code and do not import anything.** Your output is a content folder that the owner imports.

## What to collect

- **Classes 10, 11 and 12**, Tamil Nadu State Board public exams.
- **The last 5 years** (2021–2025): the March/April public exam, and the June/July supplementary exam where one was held. Also the government's official **model question papers** for the current syllabus, if published.
- **Every subject** of those classes in `chapters.json` (`subject_id` starting `c10-`, `c11-`, `c12-`). For each subject, collect **both the English-medium and the Tamil-medium paper**, except Tamil (Tamil only) and English (English only).
- **Answer keys:** use the official answer key / scheme of valuation from the Tamil Nadu Directorate of Government Examinations (**dge.tn.gov.in**) wherever it exists. Where no official key exists, take the answers from a trusted solutions site, and say so in the paper's front matter (`answers_source`).

**Sources, in order:** dge.tn.gov.in (official papers and keys) first; then well-known Tamil Nadu education sites that publish the same official papers. Follow each site's robots.txt and terms, and fetch politely (about one request every 2–3 seconds). Stop and report if a site blocks you.

## Output folder

```
papers/
├── manifest.json
└── class-12/
    ├── english-medium/physics/papers/2024-march.md
    ├── english-medium/physics/papers/2024-june.md
    ├── english-medium/physics/papers/model-2025.md
    ├── tamil-medium/physics/papers/2024-march.md
    ├── tamil/papers/2024-march.md            (Tamil: no medium folder)
    ├── english/papers/2024-march.md          (English: no medium folder)
    └── …   (images in an assets/ folder next to the .md that uses them)
```

- File names: `<year>-march.md`, `<year>-june.md` (supplementary), or `model-<year>.md`.
- Subject folder names: the part of `subject_id` after the class, e.g. `physics`, `chemistry`, `math`, `science`, `social`, `comp-sci`, `business-math`. For Biology, use `bio-botany` and `bio-zoology` if the paper is split, otherwise `biology`.

### manifest.json

```json
{
  "items": [
    {
      "class_num": 12,
      "subject": "physics",
      "medium": "english-medium",
      "kind": "paper",
      "exam": "March 2024 Public Examination",
      "year": 2024,
      "session": "march",
      "relative_path": "class-12/english-medium/physics/papers/2024-march.md",
      "file_name": "2024-march.md",
      "source_url": "https://…",
      "answers_source": "official",
      "status": "done"
    }
  ]
}
```

- `medium`: `english-medium`, `tamil-medium`, or `null` for the Tamil and English subjects.
- `session`: `march`, `june` or `model`.
- `answers_source`: `official` (DGE key) or the site's name.
- `status`: `"done"` only for papers fully written with answers. Use `"failed"`, with a `"note"`, for papers you couldn't get.

### Each paper (Markdown)

```markdown
---
title: Physics — March 2024 Public Examination
class: 12
subject: physics
medium: english-medium
exam: March 2024 Public Examination
time: 3 hours
max_marks: 70
source: https://…
answers_source: official
---

## Physics — March 2024

### Part I. Choose the correct answer (15 × 1 = 15)

Question 1. [ch: 3] [marks: 1]
The drift velocity of electrons in a conductor is
(a) …
(b) …
(c) …
(d) …
Answer:
(c) …

Question 2. [ch: 1] [marks: 1]
…
Answer:
…

### Part II. Answer any six questions (6 × 2 = 12)

Question 16. [ch: 5] [marks: 2]
Define …
Answer:
…
```

Rules, all needed for the import:

1. **Every question is followed by an answer marker** on its own line: `Answer:` (Tamil: `விடை:`). Questions are split at these markers, so a question without one is lost. For problems, write the full worked solution after `Answer:`.
2. Number questions as `Question N.` (Tamil: `வினா N.`), keeping the paper's own numbering. Sections are `###` headings with the paper's own wording, for example `### Part II …` or `### பகுதி – II …`.
3. **Chapter tag:** right after the question number, write `[ch: N]`, where N is the **textbook unit number** the question comes from. Use `chapters.json` and the textbook to decide. If a question spans two chapters, use the main one. If you really can't tell, write `[ch: ?]`. Also write `[marks: M]`.
4. **"OR" choice questions** (common in Part IV): write each alternative as its own question, `Question 38 (a).` and `Question 38 (b).`, each with its own answer.
5. **Multiple choice:** options one per line, as `(a)` … `(d)` (Tamil: `அ)` … `ஈ)`), and the answer line starts with the correct option.
6. Write maths and formulas as LaTeX between dollar signs: `$\frac{1}{2}mv^2$`.
7. Save diagrams and circuit figures as images in `assets/` next to the paper, and reference them as `![](./assets/<file>.png)`.
8. **Scanned PDFs:** use OCR, then **proofread it against the scan**, especially Tamil text, numbers, units and formulas. A wrong number in a question or answer is worse than a missing question. If part of a scan is unreadable, leave that question out and list it in the report.
9. UTF-8. Keep Tamil in Tamil script, with no translation. No site banners, ads or "download PDF" lines.

## Order of work

1. **Class 12 first.** Do 2 subjects (Physics and Accountancy) for one year in both mediums, then **stop and report** with those files, so the format can be checked before you do the rest.
2. Then the rest of Class 12, then Class 10, then Class 11.

## Report at the end

- A table of papers found and missing, by class, subject, medium and exam.
- How many questions have `[ch: ?]`.
- Any paper where the answer key isn't official.
- Any question left out because the scan was unreadable.
