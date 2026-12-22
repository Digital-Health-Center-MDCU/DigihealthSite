import { en } from "./dictionaries/en";
import { th } from "./dictionaries/th";

export const dictionaries = { th, en };
export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];

export const hasLocale = (value: string): value is Locale =>
  value in dictionaries;

// Course names are the same in both languages: the old site lists them in English.
export const requiredCourses = [
  "Fundamentals of Digital Technology and Applications in Healthcare",
  "Health Information Technology and Data Standards",
  "Data Analytics",
  "AI for Digital Health",
  "Cyber Security",
  "Digital Health Management",
];

export const electiveCourses = [
  "Data Science Architecture",
  "Advanced Topics in Computer Engineering",
  "Artificial Intelligence",
  "Bioinformatics",
  "Healthcare Innovation and Entrepreneurship",
  "Biostatistics for Medical Sciences",
  "Digital Image Processing",
  "Foundations of Clinical Medicine for Digital Health Professionals",
];
