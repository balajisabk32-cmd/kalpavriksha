# Prompt for Antigravity: chapter page ranges for every textbook

Copy everything below the line into Antigravity. Attach `textbooks.json` and `chapters.json` (in this folder).

---

You are building the chapter page ranges for **Kalpavriksha**, a Tamil Nadu State Board (Samacheer Kalvi) learning app for Classes 4–12. Each lesson opens its textbook PDF at the chapter's first page, so the app needs, for every chapter and medium, **which book and which PDF pages** the chapter covers. Your output is one CSV file. **Do not change any app code, and do not import anything**: the owner runs the import.

## Inputs

- **`textbooks.json`**: all 206 textbooks in the app. Each has `pdf_file` (for example `c6-math\en\term-1.pdf`), `title`, `subject_id`, `medium` (`en` English medium, `ta` Tamil medium), `term` and `pages` (the PDF's page count).
- **`chapters.json`**: all 595 app chapters, each with `chapter_id` (for example `c6-math-ch3`), `subject_id`, `title_en` and `title_ta`. Titles often include the term, for example "Term 2 - Ch 1: …".
- **The PDFs**, in `C:\Users\dell\Downloads\kalpavriksha-textbooks\`, laid out exactly like `pdf_file`: `<subject_id>\<en|ta>\<term-1.pdf | volume-2.pdf | book.pdf | …>`. All 206 books are there, and each PDF's page count matches its `pages` in `textbooks.json`. Don't download, rename or move any of them.

## What to produce

One CSV, `C:\Users\dell\Balaji\Kalpavriksha\kalpavriksha\handoff\page-ranges\pages.csv`, UTF-8, with this exact header:

```
chapter_id,medium,pdf_file,start_page,end_page,confidence,note
```

One row per **chapter + medium**:

- **`chapter_id`**: from `chapters.json`.
- **`medium`**: `en` or `ta`. Subjects other than Tamil and English need a row for each medium, each pointing at that medium's book. **Tamil** subjects (`c*-tamil`) need only `ta` rows, and **English** subjects (`c*-english`) only `en` rows; use that medium's copy of the book.
- **`pdf_file`**: copied exactly from `textbooks.json`, the book that contains the chapter. Term-wise classes (4–7) have a book per term: use the term from the chapter title. Two-volume books (Classes 11–12): use whichever volume holds the chapter.
- **`start_page`, `end_page`**: **PDF page numbers**, counting the PDF's first page (the cover) as 1. Not the numbers printed on the pages, which are usually offset by the front matter. Check yourself: open the PDF at `start_page` and you should see the chapter's opening page. `end_page` is the last page before the next chapter (or appendix) starts, and it must not exceed the book's `pages`.
- **`confidence`**: `high` when you saw the chapter title on the start page and the next chapter's title right after the end page; `medium` when the range is right but approximate (for example, worked out from the printed contents page and the page offset); `low` for a best guess.
- **`note`**: anything unusual, or empty.

**App chapters vs. book units:** the app often has fewer chapters than the book has units (for example, Class 4 has 2 app chapters per term, while the book has 3–9 units per term). An app chapter then spans **several consecutive units**. Its range runs from the first page of its first unit to the last page of its last unit. Use the chapter titles to decide which units belong to which app chapter. If an app chapter doesn't match the book at all, still write the row with `low` confidence and explain in `note`.

**Tamil-medium PDFs:** the text layer in many of them is garbled when extracted (legacy Tamil fonts). Don't rely on extracted text alone: use the contents page (இயல் / அலகு / பாடம் numbers), the printed page numbers, and the page images when you need to. The chapter numbering is the same as the English-medium book of the same subject and term, so the English book is a good guide to where each Tamil chapter starts.

## How to check it

Write a small Python script (keep it outside the app's folders, for example next to `pages.csv`) that reads `pages.csv`, `textbooks.json` and `chapters.json`, and reports every row where:

- `chapter_id` isn't in `chapters.json`, or a chapter + medium is missing or appears twice;
- `pdf_file` isn't exactly one of the `pdf_file` values in `textbooks.json`, or that book's `medium` differs from the row's `medium`;
- `start_page` or `end_page` isn't a whole number, `start_page` > `end_page`, `start_page` < 1, or `end_page` > that book's `pages`;
- two chapters in the same book overlap by more than one page (a chapter may start on the page where the previous one ends);
- `confidence` isn't `high`, `medium` or `low`.

Fix every reported row and run it again until nothing is reported. **Don't run the app's import command** (`npm run pages:import`): the owner runs it against the live site.

## Report at the end

- Rows written, out of the expected count: 595 chapters, times 2 mediums except the Tamil and English subjects.
- Counts of high, medium and low confidence.
- Any chapter you couldn't place.
