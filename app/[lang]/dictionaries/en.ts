import type { Dictionary } from "./th";

// English follows the Thai text one to one. Typing it as Dictionary makes a missing key a type error.
// Where the old site had no English, this is a translation the owner must approve.
export const en: Dictionary = {
  meta: {
    title:
      "Digihealth | MSc in Digital and AI Technologies in Health Systems, Chulalongkorn University",
    description:
      "Master of Science Program in Digital and AI Technologies in Health Systems (Interdisciplinary Program), Chulalongkorn University. A one-year master's degree taught outside office hours, run jointly by the Faculty of Medicine and the Faculty of Engineering.",
  },
  nav: {
    label: "Main menu",
    skip: "Skip to content",
    home: "Digihealth home",
    program: "Program",
    courses: "Courses",
    format: "Class times",
    admission: "Admission",
    work: "Student work",
    language: "Language",
  },
  hero: {
    offer: "A one-year master's degree",
    title: ["Outside office hours", "Two faculties, one program"],
    programName:
      "Master of Science Program in Digital and AI Technologies in Health Systems (Interdisciplinary Program), Chulalongkorn University",
    cta: "Check eligibility and dates",
    secondary: "See the courses",
    standLabel: "Card stunt",
    pause: "Pause the card stunt",
    play: "Play the card stunt",
    phrases: [
      ["1-YEAR", "MASTER'S"],
      ["AFTER", "HOURS"],
      ["2 FACULTIES", "1 PROGRAM"],
    ],
    statement:
      "For health and technology graduates, studying together as one cohort with the Faculty of Medicine and the Faculty of Engineering.",
  },
  program: {
    title: "What the program is",
    lead: "A program designed to develop a new generation of leaders with expertise in both AI technology and digital health systems.",
    facts: [
      {
        term: "Joint program of two faculties",
        desc: "Combines medicine and computer engineering, run by the Faculty of Medicine and the Faculty of Engineering, Chulalongkorn University.",
      },
      {
        term: "One academic year",
        desc: "Taught outside office hours over two semesters, with courses delivered as modules.",
      },
      {
        term: "Hands-on learning",
        desc: "From experts in industry, leading companies and the Ministry of Public Health.",
      },
      {
        term: "Who teaches",
        desc: "Faculty of Medicine lecturers, Faculty of Engineering lecturers, and specialists from outside organisations in the public and private sectors.",
      },
    ],
  },
  courses: {
    title: "What you study",
    lead: "Six required courses, plus electives.",
    requiredLabel: "Required courses",
    electiveLabel: "Electives include",
  },
  format: {
    title: "Class times",
    lead: "The timetable is announced in advance. Online classes run on Tuesday to Friday evenings and on-site classes at weekends.",
    rows: [
      {
        term: "Online",
        desc: "Tuesday to Friday, 17:00–20:00, on Zoom. Recordings are available to watch later.",
      },
      {
        term: "On-site",
        desc: "Saturday and Sunday, 9:00–18:00, about 5–6 days a month, at the Faculty of Medicine or the Faculty of Engineering, Chulalongkorn University.",
      },
      { term: "Attendance", desc: "You may miss no more than 20% of classes." },
    ],
  },
  admission: {
    title: "Eligibility and dates",
    lead: "Open to graduates with a bachelor's degree or equivalent, in one of two backgrounds, from an institution recognised by Thailand's Ministry of Higher Education, Science, Research and Innovation.",
    whoTitle: "Who can apply",
    who: [
      {
        term: "Health sciences",
        desc: "Medical sciences, medicine, dentistry, pharmacy, nursing, public health, physical therapy, medical technology, or another related field.",
      },
      {
        term: "Technology",
        desc: "Information technology, digital technology, engineering, computer science, or another technology-related field.",
      },
      {
        term: "English",
        desc: "CU-TEP 45 or above, TOEFL 450 or above, or IELTS 4 or above, under Chulalongkorn University's criteria. The score must be no more than two years old on the day selection results are announced. Graduates from a country where English is an official language and from an international program may ask to be exempt if their institution is recognised by Thailand's Office of the Civil Service Commission.",
      },
      {
        term: "Selection",
        desc: "A written exam and an interview. At the interview, applicants may present past work, a current project, or one they want to do, in digital health or another area related to the program.",
      },
      {
        term: "Other requirements",
        desc: "As set out in the official admission announcement for that academic year, or as the program's executive committee sees fit.",
      },
    ],
    stagesTitle: "Admission steps",
    stageHead: "Step",
    statusHead: "Date",
    stages: [
      "Application period",
      "List of candidates eligible for the selection exam",
      "Selection exam",
      "Selection results",
      "Enrolment confirmation",
      "List of admitted students",
      "First registration",
      "First semester begins",
    ],
    pending: "To be announced",
    note: "Dates for the next intake have not been announced.",
    regNote: "Check first registration and semester start dates at the",
    regLink: "Office of the Registrar, Chulalongkorn University",
  },
  work: {
    title: "Student work",
    lead: "Research and academic work by students in the program.",
    items: [
      "Team MaMaMate, DigiHealth students, won first prize at the Asia-Pacific Global Health Innovation Hackathon 2026",
      "DigiHealth's first cohort won three awards at the Siriraj x MIT Hackathon 2026",
      "DigiHealth student selected to present at IEEE HEALTHCOM 2026",
      "DigiHealth students selected to present at IEEE-EMBS BHI 2026",
      "DigiHealth student selected for an oral presentation at AFSN 2026",
    ],
    photoAlt:
      "Four people working around a table with laptops, at team MaMaMate's table at the hackathon",
    photoCaption: "Team MaMaMate at the hackathon",
    workshopAlt:
      "People seated around group tables in a classroom during a Design Thinking workshop",
    workshopCaption: "Design Thinking workshop",
  },
  footer: {
    unit: "Digital Health Center",
    faculty: "Faculty of Medicine, Chulalongkorn University",
    programName:
      "Master of Science Program in Digital and AI Technologies in Health Systems (Interdisciplinary Program)",
    logoAlt: "Faculty of Medicine, Chulalongkorn University crest",
  },
};
