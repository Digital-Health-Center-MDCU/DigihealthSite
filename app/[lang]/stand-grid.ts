/** A stand of flip cards: one boolean per card, true where a card shows the lettering. */
export type Mask = boolean[][];

export type Card = "lit" | "field" | "flip" | "seat";

export interface StandLayout {
  cell: number;
  cols: number;
  rows: number;
  lines: 1 | 2;
}

/** Columns the flipping band covers, and how far ahead of it cards start to tint. */
export const BAND = 2;
const WARNING = 6;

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

/**
 * What one card shows while the sweep is at column `sweep`.
 * Left of the sweep is the next phrase, right of it the current one; `current` is null for bare seats.
 */
export function cardAt(
  col: number,
  row: number,
  sweep: number,
  current: Mask | null,
  next: Mask,
): Card {
  const n = noise(col, row);
  if (col >= sweep && col < sweep + BAND) return "flip";
  if (col < sweep)
    return next[row]?.[col] ? "lit" : n < 0.012 ? "flip" : "field";
  if (col < sweep + BAND + WARNING && n < 0.3) return "flip";
  if (!current) return n < 0.18 ? "flip" : "seat";
  return current[row]?.[col] ? "lit" : n < 0.012 ? "flip" : "field";
}
