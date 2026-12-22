import { en } from "./dictionaries/en";
import { th } from "./dictionaries/th";

export const dictionaries = { th, en };
export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];

export const hasLocale = (value: string): value is Locale =>
  value in dictionaries;
