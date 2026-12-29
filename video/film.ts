// The direction of the program film: which shape the points of light make, where the camera is and which words are up,
// at any second. No drawing here, so it runs under `node --test`; app/[lang]/film-scene.ts draws it.
import type { Mask } from "../app/[lang]/stand-grid.ts";
import { SCENES, type SceneId, SECONDS } from "./script.ts";

/** A point in the film's space: x right, y up, z towards the camera. The shapes sit around the middle. */
export type Vec = readonly [number, number, number];

/** Loose data, a heartbeat, two faculties, one program, a network of people, six courses, a city, the logo. */
export type Shape =
  | "scatter"
  | "pulse"
  | "twin"
  | "one"
  | "network"
  | "columns"
  | "city"
  | "logo";

export interface Beat {
  /** Second the points start to move to this shape. */
  at: number;
  shape: Shape;
}

export const BEATS: readonly Beat[] = [
  { at: 0, shape: "scatter" },
  { at: 1, shape: "pulse" },
  { at: 7, shape: "twin" },
  { at: 10.4, shape: "one" },
  { at: 14, shape: "network" },
  { at: 21, shape: "columns" },
  { at: 31, shape: "city" },
  { at: 38, shape: "logo" },
];

/** A point flies for MOVE seconds; the last one leaves SPREAD seconds after the first. */
export const MOVE = 1.2;
export const SPREAD = 0.8;

/** Where every point is in one shape. `tint` is 0 blue, 1 white, 2 pale; `key` places a point for `litAt`. */
export interface Cloud {
  pos: Float32Array;
  tint: Uint8Array;
  key: Float32Array;
}

/** Stable noise in [0, 1) for point `i`; `salt` gives an unrelated second, third... value. */
export function rand(i: number, salt: number): number {
  const value = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

/** The index of the shape the points are moving to or holding, and the seconds since they started. */
export function stageAt(t: number): { beat: number; elapsed: number } {
  let beat = 0;
  BEATS.forEach((b, i) => {
    if (b.at <= t) beat = i;
  });
  return { beat, elapsed: t - (BEATS[beat]?.at ?? 0) };
}

/** How far a point is through its flight, 0 to 1 and eased. `delay` is its place in the queue, 0 to 1. */
export function flightAt(elapsed: number, delay: number): number {
  const p = Math.min(1, Math.max(0, (elapsed - delay * SPREAD) / MOVE));
  return p * p * (3 - 2 * p);
}

/** One heartbeat, as (how far along, how high) corners of the line. */
const BEAT_LINE: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.18, 0],
  [0.24, 0.5],
  [0.3, 0],
  [0.38, 0],
  [0.41, -0.7],
  [0.45, 4.6],
  [0.49, -1.4],
  [0.53, 0],
  [0.66, 0],
  [0.74, 1],
  [0.82, 0],
  [1, 0],
];
const COLUMN_HEIGHT = [5, 7.5, 4.5, 8.5, 6, 7];

type Segment = readonly [Vec, Vec];

const heartbeat = (): Segment[] =>
  [0, 1, 2, 3].flatMap((n) =>
    BEAT_LINE.slice(1).map((corner, i): Segment => {
      const before = BEAT_LINE[i] ?? corner;
      const x = (u: number): number => -14 + (n + u) * 7;
      return [
        [x(before[0]), before[1] - 1, 0],
        [x(corner[0]), corner[1] - 1, 0],
      ];
    }),
  );

const NODES: readonly Vec[] = Array.from({ length: 26 }, (_, n) => [
  rand(n, 21) * 26 - 13,
  rand(n, 22) * 12 - 6,
  rand(n, 23) * 5 - 2.5,
]);

const gap = (a: Vec, b: Vec): number =>
  Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Each person in the network is joined to the two nearest. */
const links = (): Segment[] =>
  NODES.flatMap((node) =>
    [...NODES]
      .filter((other) => other !== node)
      .sort((a, b) => gap(node, a) - gap(node, b))
      .slice(0, 2)
      .map((other): Segment => [node, other]),
  );

/** Every lit cell of a mask, as (column, row). */
const cells = (mask: Mask): [number, number][] =>
  mask.flatMap((row, r) =>
    row.flatMap((lit, c): [number, number][] => (lit ? [[c, r]] : [])),
  );

/** Where `count` points are in `shape`. `mask` is the logo, top row first; without one the logo is the sphere. */
export function cloud(shape: Shape, count: number, mask?: Mask): Cloud {
  const pos = new Float32Array(count * 3);
  const tint = new Uint8Array(count);
  const key = new Float32Array(count);
  const put = (i: number, x: number, y: number, z: number): void => {
    pos.set([x, y, z], i * 3);
  };
  const r = (i: number, salt: number): number => rand(i, salt) - 0.5;

  /** Lays points `from`..`count` evenly along the segments, by length. `tints` colours each segment's points. */
  const along = (segments: Segment[], from: number, tints?: number[]): void => {
    const lengths = segments.map(([a, b]) => gap(a, b));
    const total = lengths.reduce((sum, n) => sum + n, 0);
    let s = 0;
    let passed = 0;
    for (let i = from; i < count; i++) {
      const d = ((i - from + rand(i, 1)) / (count - from)) * total;
      while (s < segments.length - 1 && d > passed + lengths[s]) {
        passed += lengths[s];
        s++;
      }
      const [a, b] = segments[s];
      const u = Math.min(1, (d - passed) / (lengths[s] || 1));
      put(
        i,
        a[0] + (b[0] - a[0]) * u + r(i, 2) * 0.12,
        a[1] + (b[1] - a[1]) * u + r(i, 3) * 0.12,
        a[2] + (b[2] - a[2]) * u + r(i, 4) * 0.5,
      );
      key[i] = d / total;
      if (tints) tint[i] = tints[s];
    }
  };

  /** Point `n` of `of`, spread evenly over a ball's surface. */
  const onBall = (
    i: number,
    n: number,
    of: number,
    x: number,
    size: number,
  ): void => {
    const y = 1 - (2 * (n + 0.5)) / of;
    const ring = Math.sqrt(1 - y * y);
    const turn = n * 2.39996;
    put(
      i,
      x + Math.cos(turn) * ring * size,
      y * size,
      Math.sin(turn) * ring * size,
    );
  };

  const lit = shape === "logo" && mask ? cells(mask) : [];
  if (shape === "pulse") along(heartbeat(), 0);
  if (shape === "city") {
    // 7 by 3 blocks drawn as their edges. About one in five is a hospital: taller, white, a cross on its roof.
    const edges: Segment[] = [];
    const colours: number[] = [];
    for (let block = 0; block < 21; block++) {
      const hospital = rand(block, 15) < 0.22;
      const x = ((block % 7) - 3) * 3.6;
      const z = (Math.floor(block / 7) - 1) * 3.6;
      const top = -4 + 1.5 + rand(block, 16) * 4.5 + (hospital ? 2.5 : 0);
      const corner = (n: number, y: number): Vec => [
        x + (n % 3 ? 1.1 : -1.1),
        y,
        z + (n < 2 ? 1.1 : -1.1),
      ];
      const lines: Segment[] = [0, 1, 2, 3].flatMap((n): Segment[] => [
        [corner(n, -4), corner((n + 1) % 4, -4)],
        [corner(n, top), corner((n + 1) % 4, top)],
        [corner(n, -4), corner(n, top)],
      ]);
      if (hospital) {
        lines.push(
          [
            [x - 0.7, top, z],
            [x + 0.7, top, z],
          ],
          [
            [x, top, z - 0.7],
            [x, top, z + 0.7],
          ],
        );
      }
      for (const line of lines) {
        edges.push(line);
        colours.push(hospital ? 1 : 0);
      }
    }
    along(edges, 0, colours);
  }
  if (shape === "network") {
    const people = Math.floor(count * 0.3);
    along(links(), people);
    for (let i = 0; i < people; i++) {
      const [x, y, z] = NODES[i % NODES.length];
      put(i, x + r(i, 5) * 0.8, y + r(i, 6) * 0.8, z + r(i, 7) * 0.8);
      tint[i] = 1;
    }
  }
  for (let i = 0; i < count; i++) {
    if (shape === "scatter") {
      put(i, r(i, 8) * 34, r(i, 9) * 20, r(i, 10) * 18 - 2);
      tint[i] = rand(i, 11) < 0.15 ? 2 : 0;
    } else if (shape === "twin") {
      // Even points are one faculty, odd points the other.
      onBall(i, i >> 1, count / 2, i % 2 ? 5.5 : -5.5, 4);
      tint[i] = i % 2 ? 2 : 0;
    } else if (shape === "one" || (shape === "logo" && !lit.length)) {
      onBall(i, i, count, 0, 6);
      tint[i] = i % 2 ? 2 : 0;
    } else if (shape === "columns") {
      const col = i % COLUMN_HEIGHT.length;
      put(
        i,
        (col - 2.5) * 3.8 + r(i, 12) * 1.7,
        rand(i, 13) * COLUMN_HEIGHT[col] - 5,
        r(i, 14) * 1.7,
      );
      key[i] = (col + 0.5) / COLUMN_HEIGHT.length;
    } else if (shape === "logo") {
      const [c, row] = lit[i % lit.length];
      const cols = mask?.[0]?.length ?? 1;
      const size = 23 / cols;
      put(
        i,
        (c + rand(i, 20) - cols / 2) * size,
        ((mask?.length ?? 0) / 2 - row - rand(i, 24)) * size,
        r(i, 25) * 0.3,
      );
      tint[i] = i % 5 ? 1 : 2;
    }
  }
  return { pos, tint, key };
}

export interface Caption {
  from: number;
  to: number;
  text: string;
  role: "title" | "sub" | "item" | "name" | "cta";
}

/** The words on screen: every line of the script. */
export const CAPTIONS: readonly Caption[] = SCENES.flatMap((scene) => {
  const line = (
    text: string,
    role: Caption["role"],
    wait: number,
  ): Caption => ({ from: scene.from + wait, to: scene.to, text, role });
  if (scene.id === "close") {
    const [name = "", cta = "", address = ""] = scene.lines;
    return [
      line(name, "name", 0.8),
      line(cta, "cta", 2),
      line(address, "sub", 2),
    ];
  }
  const [title = "", lead = "", ...names] = scene.lines;
  // Course names come one at a time, each up for long enough to read it.
  let at = scene.from + 2;
  const items = names.map((text): Caption => {
    const from = at;
    at += 0.7 + text.length * 0.02;
    return { from, to: at, text, role: "item" };
  });
  return [line(title, "title", 0.8), line(lead, "sub", 1.6), ...items];
});

/** The words up at second `t`. The last ones stay when the film ends. */
export function captionsAt(t: number): Caption[] {
  return CAPTIONS.filter((c) => t >= c.from && (t < c.to || c.to === SECONDS));
}

const ITEMS = CAPTIONS.filter((c) => c.role === "item");

/** How much a point is lit up, 0 to 1: a beat runs along the heartbeat, and each course's column lights with its name. */
export function litAt(t: number, shape: Shape, key: number): number {
  if (shape === "pulse") {
    const head = ((t * 0.55) % 1.2) - 0.1;
    return Math.max(0, 1 - Math.abs(key - head) / 0.06);
  }
  if (shape !== "columns") return 0;
  const course = ITEMS.findIndex((c) => t >= c.from && t < c.to);
  return course >= 0 && Math.floor(key * ITEMS.length) === course ? 1 : 0;
}

interface Move {
  from: Vec;
  to: Vec;
  look: Vec;
}

/** One slow camera move per scene. */
const MOVES: Record<SceneId, Move> = {
  // Out of the loose points, back until the whole heartbeat is in the frame.
  offer: { from: [-6, 1, 10], to: [0, 1.5, 34], look: [0, 0.5, 0] },
  faculties: { from: [-10, 3, 30], to: [8, 2, 26], look: [0, 0, 0] },
  audience: { from: [10, 4, 30], to: [-4, -1, 20], look: [0, 0, 0] },
  courses: { from: [-12, 2, 30], to: [10, 4, 28], look: [0, -1, 0] },
  // Over the roofs.
  work: { from: [-16, 6, 26], to: [10, 9, 24], look: [0, -2, 0] },
  close: { from: [0, 0, 30], to: [0, 0, 38], look: [0, 0, 0] },
};

/** Where the camera is and what it looks at, at second `t`. It cuts when the scene changes. */
export function cameraAt(t: number): { pos: Vec; look: Vec } {
  const scene = SCENES.find((s) => t < s.to) ?? SCENES.at(-1);
  if (!scene) throw new Error("film: no scenes");
  const p = Math.min(
    1,
    Math.max(0, (t - scene.from) / (scene.to - scene.from)),
  );
  const eased = p * p * (3 - 2 * p);
  const { from, to, look } = MOVES[scene.id];
  return {
    pos: [
      from[0] + (to[0] - from[0]) * eased,
      from[1] + (to[1] - from[1]) * eased,
      from[2] + (to[2] - from[2]) * eased,
    ],
    look,
  };
}
