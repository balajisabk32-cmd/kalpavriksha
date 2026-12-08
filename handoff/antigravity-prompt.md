# Prompt for Antigravity: rebuild 235 Class 12 exercise pages

Copy everything below the line into Antigravity. Attach `class12-missing-exercises.json` (in this folder).

---

You are rebuilding missing exercise and solution pages for **Kalpavriksha**, a Tamil Nadu State Board (Samacheer Kalvi) learning app. The app's import script reads a content folder of Markdown files. The Class 12 source pages were lost, and 235 pages are missing. Your job: fetch them from **https://www.samacheerkalviguru.in/** and write them in the exact format below. **Do not change any code in the app.** Only create the content folder.

## What to fetch

`class12-missing-exercises.json` lists every missing page: one entry per Markdown file to create. For each entry:

- `source_path` is where the file must be written, relative to the output folder, for example `class-12/english-medium/accountancy/chapter-01-accounts-from-incomplete-records.md`. **Use these paths exactly.** The app finds each page by its path, so a different name is treated as a new page.
- `subject_id`, `medium`, `chapter_number`, `chapter_title` say which book and chapter to look up on the site.
- `kind` is the type of set: `bookback` (textbook back questions), `exercise`, `intext`, `additional`, `unit` or `misc`.
- `item_count` is about how many questions the old page had. Use it as a check: if yours is far lower, you've probably missed part of the page.

Subjects to cover, all Class 12: Biology (Botany and Zoology), Tamil, Chemistry, Physics, English, Commerce, Accountancy, Economics, Business Mathematics & Statistics, Computer Science and Computer Applications. English-medium and Tamil-medium pages are separate entries. Tamil and English (the language subjects) are under `class-12/tamil/` and `class-12/english/` without a medium folder.

On samacheerkalviguru.in, find the matching "Samacheer Kalvi 12th <Subject> Solutions Chapter N <title>" page (Tamil medium: the Tamil-medium guide). Take the questions **with their answers**. Skip ads, navigation, "Samacheer Kalvi Guru" banners, "download PDF" links, comments and links to other chapters.

## Output folder

```
content/
├── manifest.json
└── class-12/
    ├── english-medium/<subject>/chapter-NN-<slug>.md
    ├── tamil-medium/<subject>/chapter-NN-<slug>.md
    ├── tamil/chapter-NN-S-<slug>.md          (S = lesson number within the unit: 1.1, 1.2 …)
    └── english/…
    (images go in an assets/ folder next to the .md that uses them)
```

### manifest.json

```json
{
  "items": [
    {
      "class_num": 12,
      "subject": "accountancy",
      "chapter": "Chapter 1: Accounts from Incomplete Records",
      "chapter_folder": null,
      "file_name": "chapter-01-accounts-from-incomplete-records.md",
      "relative_path": "class-12/english-medium/accountancy/chapter-01-accounts-from-incomplete-records.md",
      "medium": "english-medium",
      "term": null,
      "status": "done"
    }
  ]
}
```

- `subject` is the folder name in the path (`accountancy`, `chemistry`, `bio-botany`, `bio-zoology`, `tamil` …).
- `medium` is `english-medium`, `tamil-medium`, or `null` for the Tamil and English language subjects.
- `chapter` is `"Chapter N: <title>"`. For Tamil lessons, `"Chapter N: S <lesson title>"`, for example `"Chapter 1: 1 இளந்தமிழே"`.
- `relative_path` matches `source_path` from the JSON exactly, and `file_name` is its last part.
- `status` is `"done"` only for pages you actually fetched. Leave a page out, or mark it `"failed"`, if you couldn't get it.

### Each Markdown page

```markdown
---
title: Accounts from Incomplete Records
source: https://www.samacheerkalviguru.in/...
---

## Chapter 1 Accounts from Incomplete Records

### I. Choose the correct answer

Question 1.
Statement of affairs is a
(a) Statement of income and expenditure
(b) Statement of assets and liabilities
(c) Summary of cash transactions
(d) Summary of credit transactions
Answer:
(b) Statement of assets and liabilities

Question 2.
...
Answer:
...

### II. Very short answer questions

Question 1.
What is meant by incomplete records?
Answer:
...
```

Rules the importer depends on:

1. **Every question is followed by an answer marker** on its own line: `Answer:` or `Solution:`; in Tamil, `விடை:` or `தீர்வு:`. The importer splits questions on these markers, so a question without one is lost.
2. Number questions as `Question 1.` (Tamil: `கேள்வி 1.` or `வினா 1.`). Book-back sections are roman-numbered headings: `### I. Choose the correct answer`, `### II. …`.
3. Multiple-choice options go one per line, as `(a) …` through `(d) …` (Tamil: `அ)`, `ஆ)`, `இ)`, `ஈ)`), and the answer line starts with the correct option, for example `Answer:` then `(b) …`.
4. Write maths as LaTeX between dollar signs: `$x^2 + y^2$`, `$\frac{a}{b}$`.
5. Download diagrams and figures into `assets/` next to the page and reference them as `![](./assets/<file>.png)`. Don't link to images on the website.
6. Use UTF-8. Keep Tamil text in Tamil script and don't translate it.
7. Add nothing site-specific to the text: no "Samacheer Kalvi", "Kalvi Guru", "Tamil Nadu State Board" or "PDF download" lines.

## Checking your work

After writing everything, from the app's `frontend` folder:

```powershell
npm run practice:import -- "<path to content>" --dry-run --only class-12
```

This reads every page without saving anything and prints the pages and questions per subject, plus anything it skipped and why. Every subject should show pages and questions close to the `item_count` values, and the "Skipped" list should be empty. Fix any page it reports, then stop and hand the folder back. **Don't run it without `--dry-run`**: the owner runs the real import.

## Be polite to the site

Fetch at most one page every 2–3 seconds, and follow its robots.txt and terms. Stop and report if the site blocks you; don't work around it.

## Report at the end

- How many of the 235 pages you wrote.
- The ones you couldn't find, with their `source_path`.
- Any subject where your question count is much lower than `item_count`.
