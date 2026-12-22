# Student work: entries on the home page, an article page for each

Date: 2026-12-23. Status: approved by the owner in chat ("proceed"). Size: a small project (short design).

## Intent

The owner wants the student work (ผลงานนิสิต) to work like a small blog: the home page shows one image and a short description per item, and a click opens the full article. The aim is to make students' results something a visitor can see and read, using what the old site already has.

## Goals

- Home page: five entries, newest first, each with one image, the date, the title and a one or two sentence description. The whole entry links to its article.
- One article page per item, in Thai and English, with the title, date, full text with its sub-headings and all of that item's images.
- Posters can be opened full size so their text can be read.

## Non-goals

- No index page listing all articles, no categories, no search, no pagination.
- No way to post without a code change (my call: articles are stored as text in the code, like the rest of the copy; a CMS is separate, bigger work).
- The old "เปิดรับสมัครนิสิตปีการศึกษา 2569" post is not carried over: it is an admission notice, not student work.

## Anti-goals

- A fact, name, prize or number that is not in the old article.
- An English article that adds or drops a claim made in the Thai one.

## Source

`legacy-site/` only. Thai articles and images:

| Slug | Old page (under `legacy-site/text/digihealth.md.chula.ac.th/`) | Date | Images |
|---|---|---|---|
| `afsn-2026` | `นิสิต-digihealth-ได้รับคัดเลือกน-2/` | 2026-11-03 | 1 poster |
| `siriraj-mit-hackathon` | `นิสิต-digihealth-รุ่นที่-1-คว้า-3-รางว/` | 2026-10-20 | 3 photos |
| `ieee-embs-bhi-2026` | `นิสิต-digihealth-ได้รับคัดเลือกน/` | 2026-10-14 | 1 poster |
| `mamamate-asia-pacific-hackathon` | `ทีม-mamamate-นิสิต-digihealth-คว้ารางวัลช/` | 2026-09-22 | 1 photo (already in `public/photos/`) |
| `ieee-healthcom-2026` | `ขอแสดงความยินดี-นิสิต-digihealth/` | 2026-09-14 | 1 poster |

English: the old site has English articles for AFSN, BHI and HEALTHCOM under `en/`. MaMaMate and Siriraj have none; they are translated from the Thai and listed for the owner's approval (owner's choice, 2026-12-23). Dates are taken from each old article's date line and must be checked against it during the build.

## What the visitor gets

Home page, `#work`: a list of five entries. Each entry is one link: image (16:9; a poster shows its top part), date, title, description. The description is the article's opening, trimmed to one or two sentences, not new wording. The existing MaMaMate photo block and the five-line list are replaced by these entries.

Article page, `/th/work/<slug>` and `/en/work/<slug>`: title, date, text with sub-headings, images in the old article's order. A poster is shown whole and links to the full-size file in a new tab. At the bottom, a link back to ผลงานนิสิต on the home page. Header, footer, sticky menu and drifting cards carry over. The Thai page shows the date in the Buddhist era, the English page in the common era.

The header menu must work from an article page too: its links go to the home page's sections.

## Approaches

The owner handed over the how; these are my calls.

- **Articles as typed text in the code (picked).** Thai and English stay paired by the type check, nothing new is installed, pages are static. Adding an article means a code change.
- Markdown or MDX files. Nicer to write, but needs a parser dependency and loses the Thai/English pairing check.
- A CMS. Lets staff post, but is a different order of work and needs hosting and logins.

## Constraints

- Plain CSS with the tokens, `DESIGN.md` rules, files under 300 lines, pnpm, no new dependency.
- Old articles use bold inside paragraphs; the new pages render plain paragraphs (my call: keeps the article data simple).
- Image alt text comes from the old site's alt text where it exists; where it is missing or Thai-only, a plain description is written for both languages.
- Images are resized for the web; posters keep enough resolution to be read at full size.

## Left to the builder

- Layout of the entries and of the article page within the existing type and grid.
- File layout of the article data.
- Tests: unit checks for article completeness and image files; a browser test that opens an article from the home page and returns.
