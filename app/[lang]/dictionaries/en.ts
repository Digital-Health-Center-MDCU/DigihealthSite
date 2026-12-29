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
    skipIntro: "Skip",
    home: "Digihealth home",
    program: "Program",
    courses: "Courses",
    format: "Class times",
    admission: "Admission",
    committee: "Committee",
    work: "Student work",
    faq: "FAQ",
    language: "Language",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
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
  video: {
    title: "Introduction to the program",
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
    why: [
      "Digital technology and artificial intelligence now play an important part in medicine and health. Building an effective health system today means combining knowledge of technology, AI and health care, to make medical care more accurate, faster, safer and more effective.",
      "Students of this program will be able to apply digital technology and AI to develop health services that meet what their users actually need, and that answer a health industry moving quickly into the digital era.",
    ],
  },
  audience: {
    title: "Who the program is for",
    lead: "For people interested in using AI, machine learning and digital technology to develop and manage health systems and medical data.",
    groups: [
      {
        term: "Medical and public health personnel",
        desc: "who want to use digital technology to improve health systems and their management.",
      },
      {
        term: "Health technology developers, data engineers and data scientists",
        desc: "who want to apply their knowledge to health and medical innovation, and build applications or digital platforms for health care.",
      },
      {
        term: "HealthTech entrepreneurs and digital health startups",
        desc: "interested in investing in AI healthcare and digital wellness businesses.",
      },
      {
        term: "Hospital and health organisation executives",
        desc: "who want to bring in digital technology and AI, such as big data, telemedicine, IoT and wearable devices, to make health systems more efficient.",
      },
    ],
    backgroundTitle: "No medical or AI background is needed",
    background:
      "The program is designed for learners from many fields, and builds on the abilities of people interested in health technology. You can join without a background in medicine or AI. What it asks is that you are a thinker and a builder, ready to learn and to create innovations for the future of the health system.",
    bridges: [
      {
        term: "From a technology background",
        desc: "The program adds the basics of medicine and the public health system, so you can use technology to build innovations that fit health care.",
      },
      {
        term: "From a health science background",
        desc: "The program adds the basics of artificial intelligence (AI), data science and digital technology, so you can use technology to analyse and manage health systems effectively.",
      },
    ],
  },
  courses: {
    title: "What you study",
    lead: "Six required courses, plus electives.",
    requiredLabel: "Required courses",
    electiveLabel: "Electives",
    required: [
      {
        name: "Fundamentals of Digital Technology and Applications in Healthcare",
        desc: "The basics of computer systems, networks and the Internet of Things (IoT), together with the use of virtual reality (VR), big data, artificial intelligence (AI), and web and mobile applications in health systems.",
      },
      {
        name: "Health Information Technology and Data Standards",
        desc: "The principles of designing and using electronic medical record systems to manage health data and personal data effectively. Covers health data standards, Health ID, Provider ID and the medical reimbursement standard (SIMB).",
      },
      {
        name: "Data Analytics",
        desc: "An introduction to the data analysis process, from preparing and cleaning data to finding insights, using basic statistics and tools such as PowerBI, Tableau and Apache Superset.",
      },
      {
        name: "AI for Digital Health",
        desc: "A core foundation course in artificial intelligence (AI), machine learning (ML), deep learning and generative AI, taught through prototype development and introductory programming. It focuses on integrating AI with the public health system to make digital health services more effective.",
      },
      {
        name: "Cyber Security",
        desc: "The basic concepts of cyber security in the context of digital health systems: handling common threats, designing and controlling network access, responding to security incidents, and emergency response plans.",
      },
      {
        name: "Digital Health Management",
        desc: "Skills for managing and driving digital health projects, through the principles and processes of professional project management, and Design Thinking for designing health projects that meet users' needs.",
      },
    ],
    electives: [
      {
        name: "Data Science Architecture",
        desc: "Designing and running data science projects; applications of data science: the data science process, big data architecture, big data analytics, data visualisation and communication, developing and deploying data science; sizing and scaling.",
      },
      {
        name: "Advanced Topics in Computer Engineering",
        desc: "Topics of current interest and new developments in the fields of computer engineering.",
      },
      {
        name: "Artificial Intelligence",
        desc: "Definitions and applications of artificial intelligence, knowledge representation, programming in Python, natural language processing, and machine learning methods.",
      },
      {
        name: "Bioinformatics",
        desc: "Molecular biology for bioinformatics; the relationship between DNA, RNA and proteins; genome sequencing; omics technologies; algorithms, mathematics and statistical methods for computing and analysing omics data; public bioinformatics databases; biomedical big data; applications of bioinformatics in various fields, especially biomedicine.",
      },
      {
        name: "Healthcare Innovation and Entrepreneurship",
        desc: "Principles and skills of innovation and entrepreneurship in health and medicine, nationally and internationally. Builds an understanding of finding opportunities and of the process of developing innovations and business plans for real use, such as assessing the value of research and new ideas, business and financial planning, options for commercialisation, presentation techniques, and intellectual property and regulatory strategy.",
      },
      {
        name: "Biostatistics for Medical Sciences",
        desc: "The importance of biostatistics in medical science; the use of statistics at each stage of research; preparing and checking data for analysis; descriptive and inferential statistics for continuous and categorical data; practice in data analysis and in the biostatistics of medical research articles.",
      },
      {
        name: "Digital Image Processing",
        desc: "Visual perception; image transformation and digital coding; image enhancement; image restoration for low-contrast, blurred or noisy images; image data compression; and image segmentation, the first step of image analysis.",
      },
      {
        name: "Software Requirement",
        desc: "Gathering, analysing, documenting and managing the requirements for what software should offer or how it should work, to meet the needs of users and the business.",
      },
      {
        name: "Software Testing and Quality Assurance",
        desc: "Software testing and quality assurance from the management and technical points of view: the concept of quality, black-box and white-box design techniques, test coverage, test planning, levels of testing, organising for testing, large-scale testing, test documentation, inspection and audit.",
      },
      {
        name: "Machine Learning Foundation",
        desc: "The foundations of machine learning (ML), with the emphasis on conceptual understanding and intuitive learning rather than mathematical calculation. Covers how ML systems work in concept, from defining the problem and preparing training data to setting learning objectives and evaluating performance.",
      },
      {
        name: "User Interface Design",
        desc: "An understanding of the user interface design process and of evaluating the quality of an interface design. Covers the look and feel of a product or service, including the elements users see or touch. The goal of UI is a product that is attractive and smooth to use, through visual design, typography, colour, layout, spacing and more.",
      },
      {
        name: "Foundations of Clinical Medicine for Digital Health Professionals",
        desc: "Basic clinical medicine for learners without a medical background, as preparation for developing digital health technology appropriately. Covers the structure, function and pathophysiology of the body's main organ systems, common diseases, the principles of diagnosis and approaches to treatment in a clinical context, linked to the role of digital technology, so that digital health technology can be designed or developed appropriately and safely.",
      },
    ],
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
    lead: "Open to graduates with a bachelor's degree or equivalent from an institution recognised by Thailand's Ministry of Higher Education, Science, Research and Innovation.",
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
      {
        term: "Graduates of other fields",
        desc: "Applicants whose bachelor's degree is not in a related field, but who have work experience in medical innovation and digital health, or competition work in a related area.",
      },
    ],
    stagesTitle: "Admission steps",
    stages: [
      { term: "Application period", desc: "1 February – 21 March 2027" },
      {
        term: "List of candidates eligible for the selection exam",
        desc: "25 March 2027",
      },
      { term: "Selection exam", desc: "31 March 2027" },
      { term: "Selection results", desc: "7 April 2027" },
      { term: "Enrolment confirmation", desc: "8–11 April 2027" },
      { term: "List of admitted students", desc: "31 May 2027" },
      { term: "First registration", desc: "July 2027" },
      { term: "First semester begins", desc: "August 2027" },
    ],
    regNote: "Check first registration and semester start dates at the",
    regLink: "Office of the Registrar, Chulalongkorn University",
    docsTitle: "Application documents",
    docs: [
      {
        label: "Program details",
        href: "https://drive.google.com/file/d/1dQn99ciEdcEuOTICOOeepx8CSAmWJL0H/view?usp=sharing",
      },
      {
        label: "How to apply for the graduate selection exam",
        href: "https://drive.google.com/file/d/1FPJch_IwE8kWu014NrSRN1IYsC8xW9m1/view?usp=sharing",
      },
      {
        label: "CU-TEP 2027 application and exam schedule",
        href: "https://drive.google.com/file/d/14Bn-GJb7TGy8hB1KRXnMhmN-r9FvKJWv/view?usp=sharing",
      },
    ],
  },
  work: {
    title: "Student work",
    lead: "Research and academic work by students in the program.",
    back: "Back to student work",
    fullSize: "Open the full-size image (opens in a new tab)",
    workshopAlt:
      "People seated around group tables in a classroom during a Design Thinking workshop",
    workshopCaption: "Design Thinking workshop",
  },
  careers: {
    title: "Career paths",
    lead: "For graduates of the program.",
    roles: [
      "Digital Health Researcher",
      "Digital Health Analyst",
      "Digital Health Innovator",
      "Digital Health Policy Administrator",
      "AI Developer",
      "Medical and Health Services Manager",
      "Health Information Analysts",
      "Medical Database Administrator",
      "Health Information Security Analyst",
    ],
  },
  committee: {
    title: "Program Committee",
    lead: "14 members.",
    // Names stay in Thai: the old site gives no official English spellings.
    members: [
      {
        term: "รศ.ดร.พญ.รุ่งฤดี ชัยธีรกิจ",
        desc: "Assistant Dean for Integrated Innovation and Digital Technology, Faculty of Medicine, Chulalongkorn University",
      },
      {
        term: "รศ.ดร.อติวงศ์ สุชาโต",
        desc: "Associate Dean for Information, Faculty of Engineering, Chulalongkorn University",
      },
      {
        term: "รศ.ดร.พญ.โสฬพัทธ์ เหมรัญช์โรจน์",
        desc: "Associate Dean for Integrated Innovation and Digital Technology, Faculty of Medicine, Chulalongkorn University",
      },
      {
        term: "ดร.นพ.พงศธร พอกเพิ่มดี",
        desc: "Director-General, Department of Thai Traditional and Alternative Medicine",
      },
      {
        term: "นพ.โสภณ เมฆธน",
        desc: "Former Permanent Secretary, Ministry of Public Health",
      },
      {
        term: "ดร.นพ.ศุภฤกษ์ ถวิลลาภ",
        desc: "Assistant Director, Division of Epidemiology, Department of Disease Control, Ministry of Public Health",
      },
      {
        term: "รศ.ดร.นพ.ชัยภัทร ชุณหรัศมิ์",
        desc: "Assistant Director for Data Management and Analytics, King Chulalongkorn Memorial Hospital, Thai Red Cross Society",
      },
      {
        term: "รศ.ดร.โปรดปราน บุณยพุกกณะ",
        desc: "Faculty member, Department of Computer Engineering, Faculty of Engineering, Chulalongkorn University",
      },
      {
        term: "นพ.เสริมเกียรติ หล่อลักษณ์",
        desc: "Faculty member in Data Management and Analytics, King Chulalongkorn Memorial Hospital, Thai Red Cross Society",
      },
      {
        term: "รศ.ดร.เกริก ภิรมย์โสภา",
        desc: "Deputy Head, Department of Computer Engineering, Faculty of Engineering, Chulalongkorn University",
      },
      {
        term: "ผศ.ดร.สิระ ศรีสวัสดิ์",
        desc: "Head, Center for AI in Medicine (CU-AIM), Faculty of Medicine, Chulalongkorn University",
      },
      {
        term: "ผศ.ดร.ประวีร์ เครือโชติกุล",
        desc: "Faculty member, Integrated Innovation and Digital Technology Unit, Faculty of Medicine, Chulalongkorn University",
      },
      {
        term: "นพ.วศิน เลาหวินิจ",
        desc: "Assistant Dean for Infrastructure and Information Technology Systems, Faculty of Medicine, Chulalongkorn University",
      },
      {
        term: "ดร.นพ.ชาวิท ตันวีระชัยสกุล",
        desc: "Assistant Dean for Integrated Innovation and Digital Technology, Faculty of Medicine, Chulalongkorn University",
      },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    lead: "Questions and answers.",
    more: "See who the program is for",
    items: [
      {
        q: "How is this program different from others?",
        a: "",
        points: [
          "Flexible and accelerated: the program is designed for people in full-time work. It uses a hybrid format (online and on-site), so students can study alongside their jobs and can graduate in as little as one academic year.",
          "It brings several fields together: this is one of the few programs that connect health science, engineering and digital technology, giving balanced knowledge that can be put to real use in the health industry.",
          "Co-created with the people who use it: the program was designed by lecturers, researchers, doctors, engineers and the organisations that employ graduates, such as the Ministry of Public Health, hospitals and the HealthTech industry, so that what is taught meets the real needs of the job market and of medicine.",
          "Project-based learning: students work on and develop a real project (Capstone Project) with health organisations and technology companies, closely supervised by advisors from both academia and industry.",
          "Networks and industry opportunities: students learn from, and make study visits to, leading HealthTech companies, hospitals and national research institutes.",
        ],
        href: "",
      },
      {
        q: "What are the graduation criteria?",
        a: "A student graduates on meeting all of the following.",
        points: [
          "Complete every course the curriculum requires, with a grade of S in every course.",
          "Present the independent study report and pass the final oral comprehensive examination.",
          "Present work at, or enter an innovation competition in, a national or international forum.",
        ],
        href: "",
      },
      {
        q: "Do I need a background in medicine or artificial intelligence (AI)?",
        a: "No. The program is designed for learners from many fields. Those from a technology background learn the basics of medicine and the public health system; those from a health science background learn the basics of AI, data science and digital technology.",
        points: [],
        href: "#for",
      },
    ],
  },
  footer: {
    unit: "Digital Health Center",
    faculty: "Faculty of Medicine, Chulalongkorn University",
    programName:
      "Master of Science Program in Digital and AI Technologies in Health Systems (Interdisciplinary Program)",
    logoAlt: "Faculty of Medicine, Chulalongkorn University crest",
    office: "Program office, Integrated Innovation and Digital Technology Unit",
    address:
      "Ananda Mahidol Building, 5th floor, Faculty of Medicine, Chulalongkorn University",
    hours: "Open 9:00–16:00",
    phoneLabel: "Tel.",
    emailLabel: "Email",
  },
};
