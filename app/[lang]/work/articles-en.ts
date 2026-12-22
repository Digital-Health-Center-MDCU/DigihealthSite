import type { ArticleCopy, Slug } from "./articles";

// English articles. AFSN, BHI and HEALTHCOM are the old site's English articles.
// MaMaMate and Siriraj had none: they are translated from the Thai, with people's names left in Thai, and the owner must approve them.
export const articlesEn: Record<Slug, ArticleCopy> = {
  "afsn-2026": {
    title: "DigiHealth student selected for an oral presentation at AFSN 2026",
    summary:
      "Pol. Capt. Rawikorn Thararattanobon has been selected for an oral presentation at the 18th Annual Conference of the Asian Forensic Sciences Network in Xiamen, China, 2–6 November 2026.",
    alts: [
      "Research poster: Development of an AI-Based Analytical Framework for Detecting Polysubstance Co-occurrence Patterns in Postmortem Forensic Toxicology Data to Support Forensic Toxicovigilance, by Pol. Capt. Rawikorn Thararattanobon",
    ],
    blocks: [
      {
        p: "The Master of Science Program in Digital and AI Technologies in Health Systems (DigiHealth) congratulates Pol. Capt. Rawikorn Thararattanobon, whose research “Development of an AI-Based Analytical Framework for Detecting Polysubstance Co-occurrence Patterns in Postmortem Forensic Toxicology Data to Support Forensic Toxicovigilance” has been selected for an oral presentation at the 18th Annual Conference of the Asian Forensic Sciences Network and the 1st China International Forensic Science Conference in Xiamen, China, 2–6 November 2026.",
      },
      { h: "About the project" },
      {
        p: "The research organises ten years of forensic toxicology results into structured data in order to find patterns of substances, such as medicines, poisons or drugs of abuse, that are often detected together in deceased persons.",
      },
      { h: "Key results" },
      {
        p: "The result is an AI-based analytical framework that helps experts identify and explain which substances are commonly found together in deceased persons. This can be developed further into a plan for forensic toxicovigilance in the future.",
      },
      {
        p: "Next steps are analysing and extending the study to data from other agencies and regions, tracking how co-occurrence patterns change over time, and building a summary page so experts can follow trends more easily.",
      },
      {
        p: "With thanks to the three advisors\nAsst. Prof. Dittaya Wanvarie, PhD — Department of Mathematics and Computer Science, Faculty of Science, Chulalongkorn University\nPol. Maj. Gen. Theerin Sinchai, PhD — Commander, Police General Hospital, Royal Thai Police\nAsst. Prof. Panuwat Chutivongse, MD — Department of Forensic Medicine, Faculty of Medicine, Chulalongkorn University",
      },
      {
        p: "The programme extends its congratulations and its pride in this achievement, and wishes him every success on the international stage.",
      },
      {
        img: 0,
        caption: "Research poster — Pol. Capt. Rawikorn Thararattanobon",
      },
    ],
  },
  "siriraj-mit-hackathon": {
    title:
      "DigiHealth's first cohort wins three awards at the Siriraj x MIT Hackathon 2026",
    summary:
      "DigiHealth's first cohort won three awards at the Siriraj x MIT Hackathon 2026, held 16–18 October 2026: two first prizes and one first runner-up prize.",
    alts: [
      "Team Perfu(Vi)sion receiving the first prize, Cardiology Track",
      "Team Eatwellconcept / Wello Food receiving the first prize, Beyond Hack Track",
      "Team Cancee receiving the first runner-up prize, Oncology Track",
    ],
    blocks: [
      {
        p: "The DigiHealth program, Faculty of Medicine, Chulalongkorn University, congratulates the first cohort of DigiHealth students on winning three awards at the Siriraj x MIT Hackathon 2026, held 16–18 October 2026: two first prizes and one first runner-up prize.",
      },
      { h: "First prize, Cardiology Track" },
      {
        p: "นายอานนท์ ทาวงศ์, member of team Perfu(Vi)sion\nPrize money of 40,000 baht, with a medal and a trophy",
      },
      {
        p: "AI-Powered Cardiovascular Risk Assessment is an AI system that assesses the risk of coronary artery disease from retinal fundus photographs. The method is painless (non-invasive) and can be used in general practice, so doctors can screen high-risk patients and refer them for assessment and prevention from an early stage.",
      },
      {
        img: 0,
        caption:
          "Team Perfu(Vi)sion receiving the first prize, Cardiology Track",
      },
      { h: "First prize, Beyond Hack Track" },
      {
        p: "พญ.ฝนทิพย์ วัชราภรณ์, member of team Eatwellconcept / Wello Food\nPrize money of 40,000 baht, with a medal and a trophy, and the right to represent Thailand and compete next on the global stage in Boston, United States",
      },
      {
        p: "AI-Powered Personalized Nutrition is a platform that designs healthy meals for each person. It combines AI with the knowledge of doctors, dietitians and chefs, to give food that is both delicious and right for the person's health. It suits patients with chronic diseases, older people, and people with health goals such as controlling weight or building muscle.",
      },
      {
        img: 1,
        caption:
          "Team Eatwellconcept / Wello Food receiving the first prize, Beyond Hack Track",
      },
      { h: "First runner-up, Oncology Track" },
      {
        p: "นายธีรัช ชมชื่นจิตร์, member of team Cancee\nPrize money of 20,000 baht, with a medal and a trophy",
      },
      {
        p: "Accessible Cancer Screening Innovation is a cancer screening system based on biomarker testing that gives fast results, distributes test kits through community networks, and links the data to the digital health system (Digital Health Integration). People can therefore reach cancer screening more easily and more widely, and the system also supports expanding the service nationwide.",
      },
      {
        img: 2,
        caption:
          "Team Cancee receiving the first runner-up prize, Oncology Track",
      },
      {
        p: "All three awards reflect the ability of DigiHealth students to combine knowledge of medicine, digital technology and artificial intelligence, to develop innovations that answer health problems and can be carried into real use.",
      },
    ],
  },
  "ieee-embs-bhi-2026": {
    title: "DigiHealth students selected to present at IEEE-EMBS BHI 2026",
    summary:
      "Dr. Phumiphat Chaiwatthanayon, MD and Mr. Pitikorn Khlaisamniang have been selected to present research at IEEE-EMBS BHI 2026 in Hong Kong, China, 12–15 December 2026.",
    alts: [
      "Research poster: Design and Verification of an Interactive Dysglycemia Risk-Awareness Service with Bounded What-If Simulation, by Dr. Phumiphat Chaiwatthanayon, MD and Mr. Pitikorn Khlaisamniang",
    ],
    blocks: [
      {
        p: "The Master of Science Program in Digital and AI Technologies in Health Systems (DigiHealth) congratulates Dr. Phumiphat Chaiwatthanayon, MD and Mr. Pitikorn Khlaisamniang, whose research “Design and Verification of an Interactive Dysglycemia Risk-Awareness Service with Bounded What-If Simulation” has been selected for presentation at IEEE-EMBS BHI 2026 in Hong Kong, China, 12–15 December 2026",
      },
      { h: "About the project" },
      {
        p: "The research builds a prototype service that estimates and explains a person’s risk of abnormal blood sugar (dysglycemia) 1–5 years ahead from their health check-up history. A what-if simulator lets users try changes to body weight, exercise, fruit and vegetable intake and sugary drinks, then compare the results the system calculates — raising awareness and showing practical options for looking after their health",
      },
      { h: "Key results" },
      {
        p: "The service predicted risk with 80% accuracy, its overall risk estimates were close to the rates actually seen in the study data, and the simulated results stayed within the conditions set for them. Next steps are testing with data from other hospitals, following up results in different groups of people, and testing how well users understand the results.",
      },
      {
        p: "With thanks to the three advisors\nAssoc. Prof. Roongruedee Chaiteerakij, MD, PhD\nPatthrarawalai Sirinara, MD, MPH, PhD\nYuda Chongpison, MD, PhD",
      },
      {
        p: "The programme extends its congratulations and its pride in this achievement, and wishes them every success on the international stage.",
      },
      {
        img: 0,
        caption:
          "Research poster — Dr. Phumiphat Chaiwatthanayon and Mr. Pitikorn Khlaisamniang",
      },
    ],
  },
  "mamamate-asia-pacific-hackathon": {
    title:
      "Team MaMaMate of DigiHealth students wins first prize at the Asia-Pacific Global Health Innovation Hackathon 2026",
    summary:
      "Team MaMaMate, a team of first-cohort DigiHealth students, won first prize at the international Asia-Pacific Global Health Innovation Hackathon 2026 in Singapore.",
    alts: [
      "Team MaMaMate during the Asia-Pacific Global Health Innovation Hackathon 2026",
    ],
    blocks: [
      {
        p: "The DigiHealth program, Faculty of Medicine, Chulalongkorn University, congratulates Team MaMaMate, a team of first-cohort DigiHealth students, on winning first prize at the international Asia-Pacific Global Health Innovation Hackathon 2026 in Singapore.",
      },
      { h: "About the competition" },
      {
        p: "The theme of the competition was “Maternal Nutrition During Pregnancy with Newborn, Infant & Young Child Feeding”. It sought innovations in maternal nutrition during pregnancy, through to the feeding of newborns, infants and young children. It was organised by SingHealth, a Singapore health care network, together with the World Health Organization (WHO), which also sat on the judging panel.",
      },
      {
        p: "The final round had 13 teams from 10 countries across the Asia-Pacific region: Thailand, Malaysia, Indonesia, the Philippines, China, India, Bangladesh, Pakistan, Sri Lanka and Singapore. Team MaMaMate was the only team representing Thailand.",
      },
      { h: "Team MaMaMate members" },
      {
        p: "นายอานนท์ ทาวงศ์ (team leader)\nhead of the division driving change in the health system, Faculty of Medicine, Chulalongkorn University",
      },
      {
        p: "แพทย์หญิงวิลาสินี คุปต์นิรัติศัยกุล\nassistant lecturer, คณะแพทยศาสตร์ศรีสวางควัฒน ราชวิทยาลัยจุฬาภรณ์",
      },
      {
        p: "เภสัชกรหญิงจิรัฐติกานต์ อ้วนศิริ\nsenior pharmacist, Nong Hin Hospital",
      },
      { img: 0, caption: "Team MaMaMate during the competition" },
      { h: "The prize" },
      {
        p: "The winning team receives prize money worth up to 25,000 Singapore dollars and the right to join a six-month Incubation Programme with SingHealth in Singapore. SingHealth covers meals, travel and accommodation throughout the programme.",
      },
      {
        p: "This success reflects the ability of DigiHealth students to develop health innovations that answer international problems and make a positive impact on the wellbeing of mothers and children in the future.",
      },
    ],
  },
  "ieee-healthcom-2026": {
    title: "DigiHealth student selected to present at IEEE HEALTHCOM 2026",
    summary:
      "Mr. Pitikorn Khlaisamniang has been selected to present research at IEEE HEALTHCOM 2026 in New York, United States, 19–21 October 2026.",
    alts: [
      "Research poster: Dual-Track Longitudinal Modeling of Diabetes Risk, by Pitikorn Khlaisamniang",
    ],
    blocks: [
      {
        p: "The Master of Science Program in Digital and AI Technologies in Health Systems, Faculty of Medicine and Faculty of Engineering, Chulalongkorn University, in collaboration with the Ministry of Public Health, congratulates Mr. Pitikorn Khlaisamniang, a student of the programme, whose research “Dual-Track Longitudinal Modeling of Diabetes Risk: Horizon-Specific Screening and Intervention-Safe Scoring” has been selected for presentation at the IEEE International Conference on E-health Networking, Application & Services (IEEE HEALTHCOM 2026) in New York, United States, 19–21 October 2026.",
      },
      { h: "About the project" },
      {
        p: "The project develops an AI framework that assesses diabetes risk ahead of time from a patient’s history of routine health check-ups, then builds several families of models so the right method can be chosen for each forecast horizon.",
      },
      {
        p: "The work is split into two tracks: Track 1: Pure Prediction, for screening risk in advance, and Track 2: Intervention-Safe, which constrains the direction of the score so it stays clinically sensible when behaviour-change scenarios are simulated — supporting counselling and shared decisions with the patient.",
      },
      { h: "Key results" },
      {
        p: "No single model was best at every horizon. Tree-based models performed best over 1–3 years, while the biostatistical models performed best over 4–5 years; the Intervention-Safe models matched or beat the direct prediction models in 4 of the 5 horizons.",
      },
      {
        p: "Advisors: Assoc. Prof. Roongruedee Chaiteerakij, MD, PhD · Patthrarawalai Sirinara, MD, MPH, PhD · Yuda Chongpison, MD, PhD",
      },
      {
        p: "The programme extends its congratulations and its pride in this achievement, and wishes him every success on the international stage.",
      },
      { img: 0, caption: "Research poster — Mr. Pitikorn Khlaisamniang" },
    ],
  },
};
