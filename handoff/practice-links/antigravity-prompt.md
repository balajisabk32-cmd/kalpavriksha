# Prompt for Antigravity: link the 64 unlinked exercise chapters

Copy everything below the line into Antigravity. Attach `unlinked.csv` (this folder) and `chapters.json` (in `../page-ranges/`).

---

You are linking exercise chapters to app chapters for **Kalpavriksha**, a Tamil Nadu State Board (Samacheer Kalvi) learning app for Classes 4–12. Exercises were imported from guide books chapter by chapter, and each one must be attached to the app chapter it belongs to, so students see the exercises inside that lesson. 64 exercise chapters are not attached yet. Your output is one CSV file. **Do not change any app code, and do not import anything**: the owner runs the import.

## Inputs

- **`unlinked.csv`**: the 64 exercise chapters with no app chapter. Columns: `key` (unique id, copy it exactly), `standard` (class), `subject_id`, `medium` (`en`, `ta`, or empty for Tamil and English subjects), `book` (for example History or Bio-Botany, when a subject has several books), `term` (Classes 4–7), `number` (the chapter number in the book), `title` (the book chapter's title) and `sets` (how many exercise sets it holds).
- **`chapters.json`**: all 595 app chapters. Each has `chapter_id` (for example `c9-science-ch4`), `subject_id`, `title_en` and `title_ta`. Titles often include the term, for example "Term 2 - Ch 1: …".
- **The textbook PDFs** in `C:\Users\dell\Downloads\kalpavriksha-textbooks\`, if you need to check what a chapter covers. Don't download, rename or move any of them.

## What to produce

One CSV, `C:\Users\dell\Balaji\Kalpavriksha\kalpavriksha\handoff\practice-links\practice-links.csv`, UTF-8, with this exact header:

```
guide_key,app_chapter_id,confidence,note
```

One row per row of `unlinked.csv`:

- **`guide_key`**: the `key` from `unlinked.csv`, copied exactly.
- **`app_chapter_id`**: the `chapter_id` from `chapters.json` that this exercise chapter belongs to. It must have the same `subject_id`. For term-wise classes (4–7), pick an app chapter of the same term. The app often has fewer chapters than the book, so one app chapter can cover several book chapters: pick the one whose title covers this chapter's topic. Leave it empty only if no app chapter fits at all.
- **`confidence`**: `high` when the titles clearly match (the same topic in English or Tamil); `medium` when it is the right app chapter by topic and position but the titles differ; `low` for a best guess.
- **`note`**: why, in a few words, when the confidence isn't `high` or `app_chapter_id` is empty. Otherwise empty.

Tamil-medium titles are in Tamil and some are transliterated in the `key`. Compare them with `title_ta`, and use the English-medium row of the same subject, term and `number` as a guide when one exists.

## How to check it

Write a small Python script next to the CSV that reports every row where:

- `guide_key` isn't in `unlinked.csv`, or a key is missing or appears twice;
- `app_chapter_id` isn't empty and isn't a `chapter_id` in `chapters.json`, or its `subject_id` differs from the row's `subject_id`;
- for Classes 4–7, the app chapter's term (from its title) differs from the row's `term`;
- `confidence` isn't `high`, `medium` or `low`.

Fix every reported row and run it again until nothing is reported. **Don't run the app's import command** (`npm run practice:links`): the owner runs it against the live site.

## Report at the end

- Rows written, out of 64.
- Counts of high, medium and low confidence, and how many were left empty.
- Any chapter you couldn't place, and why.
