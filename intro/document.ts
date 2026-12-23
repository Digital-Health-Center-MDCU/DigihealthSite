import {
  ANIMATION_DOCUMENT_VERSION,
  type AnimationDocument,
  assertValidAnimationDocument,
  base,
  constant,
  fill,
  hex,
  keyed,
  marker,
  rectContour,
  type SceneNode,
  withComputedRevision,
} from "@clayzo/animation/authoring";
import { GRID, pictures, SAFE } from "./pictures.ts";

/** Length in ticks: five seconds at 240 ticks a second. */
export const DURATION = 1200;

const CELL = 40;
const SIDE = GRID * CELL;
const GAP = 4;
const CARD = CELL - GAP;
const BEAT = 144;
// Two columns turn together every frame, so a sweep crosses a picture in a sixth of a second.
const STEP = 2;
const TURN = 16;
const WHITE_AT = 6 * BEAT;
const LOGO_AT = WHITE_AT + 84;

const BLUE = hex("#2e38ff");
const DEEP = hex("#1f28d1");
const PALE = hex("#dce0ff");
const WHITE = hex("#ffffff");

const OPEN = { x1: 0.2, y1: 0.45, x2: 0.45, y2: 1 };
const CLOSE = { x1: 0.55, y1: 0, x2: 0.8, y2: 0.55 };
const shut = { x: 0, y: 1, z: 1 };
const full = { x: 1, y: 1, z: 1 };

/** When column `x` starts to turn in a sweep that began at `tick` from column `first`. */
const turnsAt = (tick: number, x: number, first = 0): number =>
  tick + Math.floor((x - first) / 2) * STEP * 2;

/** One column of cards in one colour: closed until `from`, open until `to`. */
function column(
  id: string,
  x: number,
  cards: readonly number[],
  color: typeof WHITE,
  from: number,
  to: number,
  size = CARD,
): SceneNode {
  const keys: [number, typeof full, (typeof OPEN | "hold")?][] = [
    [0, shut, "hold"],
    [from, shut, OPEN],
    [from + TURN, full, "hold"],
  ];
  if (to < DURATION) keys.push([to, full, CLOSE], [to + TURN, shut]);
  return {
    ...base(id, {
      outTick: Math.min(DURATION, to + TURN),
      x: x * CELL + CELL / 2,
      y: 0,
      scale: keyed(`${id}.scale`, keys),
    }),
    type: "path",
    path: constant({
      contours: cards.map((y) =>
        rectContour(-size / 2, y * CELL + (CELL - size) / 2, size, size),
      ),
    }),
    style: { fill: fill(color) },
  };
}

/** Builds the intro: the stand turns through six pictures, then to white for the logo. */
export function buildIntro(): AnimationDocument {
  const nodes: Record<string, SceneNode> = {
    ground: {
      ...base("ground", { outTick: DURATION, x: SIDE / 2, y: SIDE / 2 }),
      type: "rect",
      size: constant({ width: SIDE, height: SIDE }),
      cornerRadius: constant(0),
      style: { fill: fill(BLUE) },
    },
    // The gaps between the cards, as lines: one square per card costs old laptops their frame rate.
    gaps: {
      ...base("gaps", { outTick: DURATION, x: 0, y: 0 }),
      type: "path",
      path: constant({
        contours: Array.from(
          { length: GRID + 1 },
          (_, i) => i * CELL - GAP / 2,
        ).flatMap((at) => [
          rectContour(at, 0, GAP, SIDE),
          rectContour(0, at, SIDE, GAP),
        ]),
      }),
      style: { fill: fill(DEEP) },
    },
  };

  pictures.forEach(({ id, rows }, beat) => {
    for (let x = 0; x < GRID; x++) {
      for (const [mark, color, name] of [
        ["#", WHITE, "white"],
        ["+", PALE, "pale"],
      ] as const) {
        const cards = rows.flatMap((row, y) => (row[x] === mark ? [y] : []));
        if (!cards.length) continue;
        const nodeId = `${id}.${name}.${x}`;
        nodes[nodeId] = column(
          nodeId,
          x,
          cards,
          color,
          turnsAt(beat * BEAT, x, SAFE.from) + (beat ? TURN : 8),
          // The last picture leaves with the white sweep, which starts at the stand's edge.
          turnsAt((beat + 1) * BEAT, x, beat === 5 ? 0 : SAFE.from),
        );
      }
    }
  });

  const all = Array.from({ length: GRID }, (_, y) => y);
  for (let x = 0; x < GRID; x++) {
    // Wider than a cell: each column overlaps the next, so the white field closes without seams.
    nodes[`white.${x}`] = column(
      `white.${x}`,
      x,
      all,
      WHITE,
      turnsAt(WHITE_AT, x),
      DURATION,
      CELL + 4,
    );
  }

  // One sheet once the sweep has crossed, so no column edge shows behind the logo.
  nodes.sheet = {
    ...base("sheet", {
      inTick: turnsAt(WHITE_AT, GRID - 1) + TURN,
      outTick: DURATION,
      x: SIDE / 2,
      y: SIDE / 2,
    }),
    type: "rect",
    size: constant({ width: SIDE, height: SIDE }),
    cornerRadius: constant(0),
    style: { fill: fill(WHITE) },
  };

  nodes.logo = {
    ...base("logo", {
      inTick: LOGO_AT,
      outTick: DURATION,
      x: SIDE / 2,
      y: SIDE / 2,
      opacity: keyed("logo.opacity", [
        [LOGO_AT, 0, OPEN],
        [LOGO_AT + 48, 1],
      ]),
    }),
    type: "image",
    assetId: "logo",
    size: constant({ width: 720, height: 188 }),
    fit: "contain",
  };

  const document = withComputedRevision({
    version: ANIMATION_DOCUMENT_VERSION,
    id: "intro",
    name: "Digihealth intro",
    canvas: {
      width: SIDE,
      height: SIDE,
      pixelAspectRatio: 1,
      backgroundColor: BLUE,
    },
    timing: {
      ticksPerSecond: 240,
      frameRate: { numerator: 60, denominator: 1 },
      durationTicks: DURATION,
      displayStartTick: 0,
    },
    assets: {
      logo: {
        id: "logo",
        type: "image",
        uri: "../../public/brand/digihealth-logo.png",
        width: 866,
        height: 226,
        mimeType: "image/png",
      },
    },
    rootCompositionId: "main",
    components: {},
    compositions: {
      main: {
        id: "main",
        name: "Main",
        width: SIDE,
        height: SIDE,
        durationTicks: DURATION,
        nodes,
        rootNodeIds: Object.keys(nodes),
      },
    },
    markers: [
      ...pictures.map(({ id }, beat) => marker(id, beat * BEAT + 96)),
      marker("logo", LOGO_AT + 96),
    ],
    design: { tokens: { looping: false } },
    capabilities: { required: [], optional: [], unsupportedPolicy: "warn" },
  });
  assertValidAnimationDocument(document);
  return document;
}
