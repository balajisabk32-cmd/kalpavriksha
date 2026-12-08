# Plan: give the 61 unlinked exercise chapters a home

All 61 are already published and listed on each subject's Exercises & solutions screen. "Unlinked" only means they don't appear in a lesson's Exercises tab. Two different problems:

## A. Previous-year papers (28 rows, Classes 10 and 12): no new chapters

These cover a whole subject, so they don't belong in any lesson.
- Leave them unlinked.
- On the Exercises screen, show them under a "Previous-year papers" heading at the end, instead of "Chapter 0". This is a small change in `practice-screen.tsx`.

## B. Book chapters the app has no lesson for (33 rows): 22 new app chapters

| Subject | New app chapters | Book chapters |
|---|---|---|
| c4-social | ch7 Municipality and Corporation (Term 1) | T1 #3 |
| c5-social | ch7 Atmosphere (Term 1), ch8 Educational Rights (Term 3) | T1 #4, T3 #3 |
| c7-math | ch11–16: Geometry and Information Processing, one each per term | T1 #5–6, T2 #4–5, T3 #4, #6 |
| c9-science | ch11–22: Heat, Sound, Universe, Atomic Structure, Acids Bases and Salts, Carbon and its Compounds, Applied Chemistry, Animal Kingdom, Organ Systems in Animals, Nutrition and Health, World of Microbes, Computer (book 25–27 together) | #7–9, 11, 14–17, 20–22, 25–27 |
| c11-comp-sci | ch17 Tamil Computing | #18 |

Rules:
- **IDs:** new chapters only get new ids after the last one. Existing ids are never renumbered, because progress, explanations, page ranges, videos and assignments use them.
- **Order:** each new chapter goes into its term's place in the list, so students see the book order.

**Class 9 Science also has wrong links today.** The app has 10 chapters for a 27-chapter book, and some exercise chapters were linked by number, so they show in the wrong lesson:
- English: Heat → ch7 Periodic and Bonding, Sound → ch8 Matter, Universe → ch9 Plant Physiology.
- Tamil: Heat, Sound and Universe have the same three errors, plus Matter → ch10 Environment, Atomic Structure → ch9 and Applied Chemistry → ch10.

These get re-pointed to the new chapters. Other subjects may have the same number-based errors, which is worth a separate check.

## Steps

1. **Chapter list** (me): add the 22 chapters to `src/lib/curriculum-data.ts`: title in English and Tamil, summary, lesson lines, icon and minutes. Update any test that counts chapters.
2. **Content** (Antigravity, one prompt):
   - a. Page ranges for the 22 chapters in both mediums, the same way as `pages.csv`.
   - b. Explanations in the existing explanation format, for `npm run explanations:import`.
   - c. `practice-links.csv` covering the 33 rows plus the Class 9 Science re-points.
3. **Import** (me, on the live site): `pages:import`, `explanations:import`, then `practice:links --force` for the Class 9 Science fixes. Each one is tried with `--dry-run` first.
4. **Previous-year papers heading** (me): step A.
5. **Check:** typecheck, tests, build, deploy. Then open one new chapter per subject on the live site, with the Explain, Textbook and Exercises tabs.

## Effects to know

- Subject chapter counts and "x of y chapters done" go up, so some students' completion percentages drop a little.
- New chapters have no videos; the YouTube search covers them.
