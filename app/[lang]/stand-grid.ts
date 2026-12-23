/** A stand of flip cards: one boolean per card, true where a card shows the lettering. */
export type Mask = boolean[][];

export type Card = "lit" | "field" | "stray" | "seat";

export interface StandLayout {
  cell: number;
  cols: number;
  rows: number;
  lines: 1 | 2;
}

/** How a change is called: which cards turn first. A real stand turns on a signal, never as a wipe. */
export type Cue = "ripple" | "snap" | "diagonal" | "rows";

/** The cues in the order the stand uses them, one per phrase. */
export const CUES: readonly Cue[] = ["ripple", "snap", "diagonal", "rows"];

/** One card's flip, and how long the cue takes to cross the stand. */
const FLIP_MS = 300;
const SPREAD_MS = 500;

/** A whole change, from the first card moving to the last one settled. */
export const CHANGE_MS = SPREAD_MS + FLIP_MS;

/** Card count for a stand box. Card size and line count come from `.stand` in hero.css. */
export function standLayout(
  width: number,
  height: number,
  cell: number,
  lines: 1 | 2,
): StandLayout {
  return {
    cell,
    cols: Math.ceil(width / cell),
    rows: Math.round(height / cell),
    lines,
  };
}

/** Turn text coverage (0–255 alpha, `scale` × `scale` pixels per card) into lit cards. */
export function maskFromAlpha(
  alpha: ArrayLike<number>,
  cols: number,
  rows: number,
  scale: number,
  threshold = 0.3,
): Mask {
  const limit = threshold * 255 * scale * scale;
  const width = cols * scale;
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => {
      let sum = 0;
      for (let y = 0; y < scale; y++) {
        const offset = (row * scale + y) * width + col * scale;
        for (let x = 0; x < scale; x++) sum += alpha[offset + x];
      }
      return sum > limit;
    }),
  );
}

/** Stable per-card noise in [0, 1), so stray cards do not jump between frames. */
function noise(col: number, row: number): number {
  const value = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

/** What one card shows for a phrase; `mask` is null for the bare seats before the first one. */
export function faceAt(col: number, row: number, mask: Mask | null): Card {
  const n = noise(col, row);
  if (!mask) return n < 0.18 ? "stray" : "seat";
  return mask[row]?.[col] ? "lit" : n < 0.012 ? "stray" : "field";
}

/** When a card starts to turn, from 0 (first) to 1 (last). Each card is a little off the beat, as people are. */
export function cueAt(
  col: number,
  row: number,
  cols: number,
  rows: number,
  cue: Cue,
): number {
  const late = noise(col + 17, row + 5);
  if (cue === "snap") return late * 0.4;
  let order: number;
  if (cue === "rows") order = row / rows;
  else if (cue === "diagonal") order = (col / cols + row / rows) / 2;
  else {
    // Distance from the centre in card units, so the ripple is a circle on a wide stand.
    const reach = Math.hypot(cols / 2, rows / 2);
    order = Math.hypot(col + 0.5 - cols / 2, row + 0.5 - rows / 2) / reach;
  }
  return order * 0.85 + late * 0.15;
}

/** How far a card is through its flip, 0 to 1, `elapsed` ms into a change. At 0.5 it is edge-on. */
export function turnAt(elapsed: number, cue: number): number {
  return Math.min(1, Math.max(0, (elapsed - cue * SPREAD_MS) / FLIP_MS));
}
