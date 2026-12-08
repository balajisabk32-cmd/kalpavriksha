# Prompt for Antigravity: page ranges and explanations for 22 new chapters

Copy everything below the line into Antigravity. Attach `new-chapters.json` (this folder), plus `textbooks.json` and `validate_pages.py` from `../page-ranges/`.

---

You are adding content for **22 new chapters** in **Kalpavriksha**, a Tamil Nadu State Board (Samacheer Kalvi) learning app for Classes 4–12. The app's chapter list was missing some textbook chapters (for example Class 9 Science Heat, Sound and Atomic Structure, and Class 7 Maths Geometry), so they were added. Each one now needs **two things**: its textbook page range, and a chapter explanation in English and Tamil. **Do not change any app code, and do not import anything**: the owner runs the imports.

## Inputs

- **`new-chapters.json`**: the 22 chapters, each with `chapter_id`, `subject_id`, `title_en`, `title_ta` and `summary_en`. Term-wise classes (4 and 5 Social, 7 Maths) have the term in the title, for example "Term 2 - Ch 4: …".
- **`textbooks.json`**: every textbook in the app. Each has `pdf_file`, `subject_id`, `medium` (`en` or `ta`), `term` and `pages`.
- **The PDFs** in `C:\Users\dell\Downloads\kalpavriksha-textbooks\`, laid out like `pdf_file`. Don't download, rename or move any of them.

Which book chapters each new app chapter covers:

| App chapter | Book chapter(s) |
|---|---|
| c4-social-ch7 | Term 1, Unit 3: Municipality and Corporation |
| c5-social-ch7 | Term 1, Unit 4: Atmosphere |
| c5-social-ch8 | Term 3, Unit 3: Educational Rights |
| c7-math-ch11, ch12 | Term 1: Geometry; Information Processing |
| c7-math-ch13, ch14 | Term 2: Geometry; Information Processing |
| c7-math-ch15, ch16 | Term 3: Geometry; Information Processing |
| c9-science-ch11 to ch21 | Book chapters 7 Heat, 8 Sound, 9 Universe, 11 Atomic Structure, 14 Acids Bases and Salts, 15 Carbon and its Compounds, 16 Applied Chemistry, 17 Animal Kingdom, 20 Organ Systems in Animals, 21 Nutrition and Health, 22 World of Microbes (in that order) |
| c9-science-ch22 | Book chapters 25–27: Computer – An Introduction, Parts of Computer, Hardware and Software |
| c11-comp-sci-ch17 | Book chapter 18: Tamil Computing |

## Part 1: page ranges

Write `C:\Users\dell\Balaji\Kalpavriksha\kalpavriksha\handoff\new-chapters\pages.csv`, UTF-8, with this exact header:

```
chapter_id,medium,pdf_file,start_page,end_page,confidence,note
```

- **Rows:** one row for each chapter and medium, so 44 rows: every chapter needs both `en` and `ta`. Each row points at that medium's book, copied exactly from `textbooks.json`.
- **Page numbers:** `start_page` and `end_page` are **PDF page numbers**, counting the cover as page 1, not the numbers printed on the pages. Open the PDF at `start_page` and check it shows the chapter's first page. `end_page` is the last page before the next chapter starts.
- **Several book chapters:** an app chapter that covers more than one book chapter (c9-science-ch22) runs from the first one's first page to the last one's last page.
- **`confidence`:** `high` when you saw the chapter title on the start page and the next chapter right after the end page; `medium` when worked out from the contents page and the page offset; `low` for a guess.
- **Tamil-medium PDFs:** their text layer is often garbled, so use the contents page, the printed page numbers and the page images.

Check it with `validate_pages.py`, pointed at this CSV and at a `chapters.json` you build from `new-chapters.json`. If the script expects all 595 chapters to be present, change only that check, so it accepts a subset. Fix every row it reports.

## Part 2: explanations

For each chapter, write **two files**, one in English and one in Tamil, into `C:\Users\dell\Balaji\Kalpavriksha\kalpavriksha\handoff\new-chapters\explanations\`. Name them `<chapter_id>.en.json` and `<chapter_id>.ta.json`, which makes 44 files. Base each one on the chapter in **that medium's textbook**, at the student's level for that class.

Each file is one JSON object of exactly this shape:

```json
{
  "summary": "Two or three sentences: what the chapter is about and why it matters.",
  "sections": [
    {
      "heading": "One idea from the chapter",
      "explanation": "A clear explanation in short paragraphs. Maths and formulas in $...$ (KaTeX).",
      "analogy": { "title": "A short title", "story": "An everyday example from a Tamil Nadu student's life that makes the idea click." },
      "example": "Optional: one worked example or real-life example."
    }
  ],
  "keyPoints": ["The facts to remember, one per item."],
  "checkYourself": [{ "question": "A question like the textbook's exercises", "answer": "Its answer" }],
  "words": [{ "term": "A new word from the chapter", "meaning": "What it means, simply" }]
}
```

Limits (files outside them are rejected):
- `summary` up to 1,200 characters.
- **`sections`:**
  - 1 to 12 of them, covering the chapter's main ideas in textbook order.
  - In each section, `heading` up to 200 characters and `explanation` up to 6,000.
  - Each section needs an `analogy`: `title` up to 200 characters, `story` up to 3,000.
  - `example` is optional, up to 1,500.
- `keyPoints`: 1 to 15, each up to 400 characters.
- `checkYourself`: up to 10.
- `words`: up to 25. In each, `term` up to 120 characters and `meaning` up to 500.
- No empty strings.

Tamil files are written in Tamil, with natural school Tamil rather than word-for-word translation; keep standard technical terms the textbook uses. Formulas use `$...$` in both. Don't use `\,^\circ` for degrees; write `^\circ` or `{}^\circ`.

Check every file: it must parse as JSON, have only these keys, and stay within the limits. Write a small Python script for this next to the files and fix anything it reports.

## Report at the end

- **Page ranges:** rows written, out of 44, with counts of high, medium and low confidence.
- **Explanations:** files written, out of 44.
- **Anything you couldn't place or write, and why.**
