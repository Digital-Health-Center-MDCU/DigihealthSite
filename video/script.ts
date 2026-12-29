// The words and timing of the program film. Every line is read from the English page copy, never typed again.
import { en } from "../app/[lang]/dictionaries/en.ts";

export type SceneId =
  "offer" | "faculties" | "audience" | "courses" | "work" | "close";

export interface Scene {
  id: SceneId;
  /** Seconds. */
  from: number;
  to: number;
  lines: readonly string[];
}

/** Length of the video in seconds. */
export const SECONDS = 45;

/** The only strings in the video that are not page copy. */
export const NEW_STRINGS: readonly string[] = ["digihealth.md.chula.ac.th"];

/** Throws when page copy the video needs has gone. */
function need(value: string | undefined, what: string): string {
  if (!value) throw new Error(`video script: missing ${what}`);
  return value;
}

const { hero, program, audience, courses, work } = en;

export const SCENES: readonly Scene[] = [
  {
    id: "offer",
    from: 0,
    to: 7,
    lines: [hero.offer, need(hero.title[0], "hero.title[0]")],
  },
  {
    id: "faculties",
    from: 7,
    to: 14,
    lines: [
      need(hero.title[1], "hero.title[1]"),
      need(program.facts[0]?.desc, "program.facts[0].desc"),
    ],
  },
  { id: "audience", from: 14, to: 21, lines: [audience.title, hero.statement] },
  {
    id: "courses",
    from: 21,
    to: 31,
    lines: [
      courses.title,
      courses.lead,
      ...courses.required.map((c) => c.name),
    ],
  },
  { id: "work", from: 31, to: 38, lines: [work.title, work.lead] },
  {
    id: "close",
    from: 38,
    to: SECONDS,
    lines: [hero.programName, hero.cta, need(NEW_STRINGS[0], "the address")],
  },
];

/** Every line of every scene, in order. */
export function transcript(): string[] {
  return SCENES.flatMap((scene) => scene.lines);
}
