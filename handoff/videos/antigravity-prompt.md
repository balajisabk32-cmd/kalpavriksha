# Prompt for Antigravity: YouTube lesson videos for Classes 9–12 (and the Class 5–8 gaps)

Copy everything below the line into Antigravity. Attach `chapters.json` (from `handoff\page-ranges\`) and the four `found-c5.json` … `found-c8.json` files (in this folder).

---

You are finding YouTube lesson videos for **Kalpavriksha**, a Tamil Nadu State Board (Samacheer Kalvi) learning app. **Do not change any app code, and do not import anything**: the owner reviews your results and runs the import.

There are two parts.

## Part 1: Classes 9, 10, 11 and 12, topic-wise videos for every textbook unit and medium

**What exists now:** Classes 10 and 11 have no videos. Class 9 has only whole-subject playlists, and Class 12 has mostly playlists, in English medium only.

**What's wanted:** for each textbook unit (chapter), in each medium, **several videos, one per main topic** of the unit (for example 3.1, 3.2, 3.3 …), so students can watch the explanation of just the topic they're studying. Aim for every main topic of the unit. A single video that covers the whole unit well is fine where nothing topic-wise exists.

**Priorities, in this order:**
1. **2D or 3D animated explanations** come first. Animation that shows the idea (how a cell divides, how current flows, how a reaction happens) beats a teacher at a board. For each topic, look for an animated video before settling for a lecture.
2. **Language: Tamil first, then English.** For both mediums, prefer a video that **explains in Tamil**. For English-medium rows, that can be a video that teaches the English-medium content in Tamil (Tanglish is fine). Use an English-language video only when there is no good Tamil one for that topic. For Tamil-medium rows, use Tamil videos only.
3. Matching the syllabus: the video must teach the Tamil Nadu State Board topic. A good animation from another board (CBSE/NCERT) is fine when the topic is the same; say so in Remarks.

Between two otherwise equal videos, prefer Kalvi TV (see below).

- **Subjects:** every subject of these classes in `chapters.json` (`subject_id` starting `c9-`, `c10-`, `c11-` or `c12-`). Class 11–12 subjects include Physics, Chemistry, Biology (Botany and Zoology), Computer Science, Computer Applications, Commerce, Accountancy, Economics and Business Mathematics & Statistics.
- **Mediums:** English medium and Tamil medium for every subject, except Tamil (Tamil only) and English (English only).
- **Units:** use the **textbook's own unit list** (the contents page), not the app's chapter titles; where they differ, the book wins. The textbook PDFs are in `C:\Users\dell\Downloads\kalpavriksha-textbooks\<subject_id>\<en|ta>\…` if you need the contents pages.

**Where to look:** the official Tamil Nadu government channel **Kalvi TV** (also listed as "Kalvi Tholaikaatchi", கல்வி தொலைக்காட்சி, or TN SCERT): search its channel directly, for example `https://www.youtube.com/@KalviTVOfficial/search?query=12th physics unit 3`. Then animated-explanation channels and other clear, student-suitable teaching channels. Use search terms like `animation`, `3D animation`, `அனிமேஷன்` and `தமிழில் விளக்கம்`.

**Rules:**
- Every link is a **normal watch video**: `https://www.youtube.com/watch?v=<11-char id>`. No playlists, shorts, channel pages or search pages: the app can't play those, and the importer rejects them.
- Check every video exists. Fetch `https://www.youtube.com/oembed?url=<video url>&format=json`, and drop the video if that fails.
- The video must be for the right class, subject and unit, and for Tamil medium it must be in Tamil. If the best video covers only part of a unit, use it and say so in the Remarks column.
- **Never invent or guess video IDs.**
- Be polite: about one request per second or two.

**Output:** one Excel file, `C:\Users\dell\Balaji\Kalpavriksha\kalpavriksha\handoff\videos\videos-c9-c12.xlsx`, with **one sheet per class and medium**, named `Class 9 English Medium`, `Class 9 Tamil Medium`, `Class 10 English Medium` … `Class 12 Tamil Medium`. The sheet name must end in "Tamil Medium" or "English Medium": that's how the importer knows the medium.

Each sheet has this header row, exactly:

| Class | Subject | Term | Unit No. | Chapter Title | YouTube Link | Channel | Remarks |
|---|---|---|---|---|---|---|---|

- **Class:** 9, 10, 11 or 12.
- **Subject:** the subject's name, one of: Tamil, English, Mathematics, Science, Social Science, Physics, Chemistry, Biology, Botany, Zoology, Computer Science, Computer Applications, Commerce, Accountancy, Economics, Business Mathematics & Statistics.
- **Term:** leave empty. These classes have full-year books.
- **Unit No.:** the unit number in the textbook (1, 2, 3 …).
- **Chapter Title:**
  - First, one row per unit with **no link**, holding the unit's title as printed in that medium's book, written as `Unit 3: <unit title>`. The importer uses that row to name the unit.
  - Then one row per video below it, with the same Class, Subject and Unit No., and the **topic** as the title, for example `3.2 Ohm's law`.
- **YouTube Link:** the full watch URL. Leave it empty on the unit row. If you found nothing for a topic, write the topic row with an empty link and say what you searched in Remarks.
- **Channel:** from oEmbed.
- **Remarks:** start with the kind and language, for example `3D animation · Tamil`, `2D animation · English`, `lecture · Tamil`, then anything else: `Kalvi TV`, `CBSE video, same topic`, `not found: searched …`.

Keep each unit's rows together, in topic order, so the gaps show.

## Part 2: fill the gaps in Classes 5–8

`found-c5.json` … `found-c8.json` hold earlier results, one entry per app chapter and medium: `{chapter_id, medium, youtube_url, video_title, channel, confidence, note}`. Chapter titles are in `chapters.json`.

For each entry with `"youtube_url": null` (about 35), search again with the same rules as Part 1 (Kalvi TV first, a single watch video, oEmbed-checked) and fill `youtube_url`, `video_title`, `channel`, `confidence` (`high` = Kalvi TV and the exact chapter; `medium` = the right chapter from another channel, or part of it; `low` = unsure) and `note`. **Don't change entries that already have a URL.** Save the files in place.

## Don't run the importer

**Never run `npm run content:import`** or any other app script. It writes straight to the live database, and it has no dry-run mode. The owner checks and imports your file. Before you finish, check for yourself that:
- every sheet name ends in "English Medium" or "Tamil Medium";
- every Subject is spelled exactly as in the list above;
- every YouTube Link is a `watch?v=` URL that passed oEmbed.

## Report at the end

- Part 1: by class, subject and medium, how many topics have a video and how many don't; how many videos are animated (2D/3D) and how many are in Tamil; and how many came from Kalvi TV.
- Part 2: how many of the Class 5–8 gaps you filled, and how many remain.
