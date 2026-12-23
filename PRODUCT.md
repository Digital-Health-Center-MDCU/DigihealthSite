# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (owner's choice, 2026-12-22). Not installed yet. Existing tooling stays: pnpm, TypeScript (strict), Biome, e2e tests.

## Users

**Primary: prospective applicants** deciding whether to apply to the program. Per the old site's eligibility rules they come from two backgrounds:

- Health sciences graduates: medicine, dentistry, pharmacy, nursing, public health, physical therapy, medical technology and related fields.
- Technology graduates: information technology, digital technology, engineering, computer science and related fields.

The program runs outside office hours, so applicants are likely working professionals (inferred from the schedule, not confirmed by the owner). Their job on the site: understand what the program is, check that they qualify, find the admission schedule and requirements, and apply.

**Secondary:** current students and faculty.

## Product Purpose

The main website of the Master of Science Program in Digital and AI Technologies in Health Systems (Interdisciplinary Program), Chulalongkorn University. It replaces the old WordPress site at digihealth.md.chula.ac.th.

It exists to give applicants what they need to decide and apply, and to show the program's people and its students' work. What success means in numbers is not defined yet.

## Positioning

From the old site; the owner must confirm each point before it is published again:

- A joint program of two faculties, combining medicine and computer engineering.
- One academic year, taught outside office hours.
- Taught with practitioners from industry, leading companies and the Ministry of Public Health.
- Admits both health and technology graduates into one cohort.

## Operating Context

- Applicants follow a dated admission cycle: application window, list of eligible candidates, selection exam, results, enrolment confirmation, first registration, term start. The site sends them to Chulalongkorn's registrar (reg.chula.ac.th) for registration dates.
- Eligibility includes a bachelor's degree in a listed field and an English test score (CU-TEP, TOEFL or IELTS).
- The old site's sections: Home, About (with the program committee), Academics (required and elective courses), Admission, Student Life, Our Student Work, news posts, Contact Us.
- News posts are mostly student achievements: conference presentations, competition prizes, study visits and workshops.

## Capabilities and Constraints

- **Languages: Thai and English at full parity.** Every page exists in both, with a language switch. The old site is Thai-first with a partial English section (31 of 147 pages), so most English content must be written or translated and approved by the owner.
- **Program facts come from the owner.** Curriculum, fees, dates, admission rules and faculty are never invented. The old site is a source of drafts, and it can be out of date: its admission schedule is for the 2569 BE (2026) intake.
- **Naming.** The site is the program's. The Digital Health Center, Faculty of Medicine, appears as the unit that runs it.
- **Domain.** The site keeps the old site's domain, digihealth.md.chula.ac.th, and the owner publishes it. Old addresses redirect to the new pages (`next.config.ts`).
- **Undecided:** hosting and deploy target; whether content is edited in the repo or in a CMS; whether the site takes applications itself or links out; what is kept from the old site's news archive.

## Brand Commitments

- Program name, Thai: หลักสูตรวิทยาศาสตรมหาบัณฑิต สาขาวิชาเทคโนโลยีดิจิทัลและปัญญาประดิษฐ์ในระบบสุขภาพ
- Program name, English: Master of Science Program in Digital and AI Technologies in Health Systems (Interdisciplinary Program)
- Short name in use on the old site: Digihealth.
- Parent institutions: Faculty of Medicine and Faculty of Engineering, Chulalongkorn University. Whether their identity guidelines bind this site is not confirmed.
- The logo files in use are in `public/brand/`. They came from the old site's uploads (`wp-content/uploads/2025/04/`: `logo-main.png`, `logo.png`, `MDCU-Logo-300x300-1.png`). Which are current and approved is not confirmed.

## Evidence on Hand

- `legacy-site/` was a full mirror of the old site taken 2026-12-22. The owner removed it from the repo on 2026-12-23; it remains in git history (last present in commit `07cafa5`) and `node scripts/scrape-legacy-site.mjs` re-creates it while the old site is online. `text/` has the copy of 147 pages, `mirror/` has 707 PNG and 244 JPEG images, 30 videos and 4 PDFs, and `inventory.json` indexes every URL.
- Real content there: program description, committee members and titles, course names and descriptions, admission schedule and eligibility, student work, student life, news of student achievements, partner logos.
- The mirror includes uploaded files that no page linked to. A file being there does not mean the old site showed it.
- Not on hand, and not to be invented: fees, testimonials, graduate outcomes, rankings, enrolment numbers.

## Product Principles

1. **An applicant can decide and apply.** What the program is, who qualifies, when to apply and how come before everything else.
2. **Every program fact has an owner-approved source.** A missing fact is left out or marked open, never filled in.
3. **Both languages are the real site.** Neither is a summary of the other.
4. **Dated information stays current or comes down.** An expired admission schedule is worse than none.
5. **Students' work is the proof.** Achievements and projects show what the program does better than claims about it.
