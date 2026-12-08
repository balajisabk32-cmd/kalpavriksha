# Prompt for Antigravity: fix videos-c9-c12.xlsx

Copy everything below the line into Antigravity. Attach `videos-c9-c12.xlsx` and `antigravity-prompt.md` (this folder), and `handoff\page-ranges\chapters.json`.

---

Your file `videos-c9-c12.xlsx` was checked with the app's own sheet reader. The format is right: every link parsed, with 0 rejected. Four problems need fixing. Edit the same file in place. All the rules in `antigravity-prompt.md` still apply: oEmbed-checked watch links only, animation first, Tamil explanation first, and **never run any app script or importer**.

## 1. Make it truly topic-wise

780 of 808 units have exactly 5 videos, which looks like the top 5 search results per unit. Instead, for each unit:
- List the unit's **main topics from the textbook** (3.1, 3.2, 3.3 …, from the contents page or headings in `C:\Users\dell\Downloads\kalpavriksha-textbooks\`).
- Give **one video per topic**, with the topic as the title, for example `3.2 Ohm's law`. A unit with 8 topics gets 8 rows; a unit with 2 gets 2.
- For each topic, search for that topic specifically, animated version first (`<topic> animation tamil`, `<topic> 3D animation`), and only then a lecture.
- Drop rows that aren't about a specific topic of the unit.

## 2. No video in two units

114 videos appear in two different units of the same subject and medium. A video belongs to **one** unit, the one it actually teaches. Replace the wrong copy with a video for that topic. (The same video in English medium and Tamil medium of the same unit is fine.)

## 3. Class 9 and 10 Science and Social Science: use the app's chapters

The app groups these books differently from the textbook, so 10–21 units per subject can't be linked and students would never see them. For **`c9-science`, `c9-social`, `c10-science` and `c10-social` only**:
- Use the **app's chapters** from `chapters.json`, not the textbook's units.
- **Unit No.** is the app chapter number (the N in `c10-social-chN`), and the unit title row is `Unit N: <title_en>` (Tamil-medium sheets: `<title_ta>`).
- Put each textbook unit's topic videos under the app chapter it belongs to (match by title; for example History, Geography, Civics and Economics lessons each go under their own app chapter).
- Every app chapter of these 4 subjects must have its unit row and its videos.

All other subjects keep the textbook's units, as now.

## 4. Add Biology for Classes 11 and 12

Biology is missing entirely. Add **Botany** and **Zoology** (Subject column exactly `Botany` and `Zoology`) for Classes 11 and 12, both mediums, topic-wise, with the same rules.

Also retry the 6 units that timed out: Class 11 Accountancy units 5–6 and Business Mathematics & Statistics unit 4, both mediums.

## Report at the end

- Units and topic videos per class, subject and medium; how many are animated, and how many are in Tamil.
- Confirm that no video appears in two units of the same subject and medium.
- Confirm that Class 9–10 Science and Social now use the app chapter numbers.
