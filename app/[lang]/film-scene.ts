// Draws the program film with three.js: thousands of points of light that fly from one shape to the next.
// video/film.ts says what happens at each second; this file only draws one frame of it.
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from "three";
import {
  BEATS,
  cameraAt,
  cloud,
  flightAt,
  litAt,
  rand,
  stageAt,
} from "../../video/film.ts";
import { type Mask, maskFromAlpha } from "./stand-grid";

export interface Film {
  /** Draws the film as it is at second `t`. */
  draw(t: number): void;
  /** Fits the picture to the canvas box. */
  resize(): void;
  dispose(): void;
}

const LOGO = "/brand/digihealth-logo.png";
/** The dark the points glow on: the site's ink. */
const DUSK = 0x14163a;
/** Blue, white, pale: the point colours, in the order a cloud numbers them. */
const TINT = [0x2e38ff, 0xffffff, 0xdce0ff].map((hex) => new Color(hex));
/** The logo is read as a grid this fine. */
const LOGO_COLS = 128;
const LOGO_ROWS = 34;
const SCALE = 4;

/** Which cells of the grid the logo covers. */
function logoMask(logo: HTMLImageElement): Mask {
  const scratch = document.createElement("canvas");
  scratch.width = LOGO_COLS * SCALE;
  scratch.height = LOGO_ROWS * SCALE;
  const ctx = scratch.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  const fit = Math.min(
    scratch.width / logo.naturalWidth,
    scratch.height / logo.naturalHeight,
  );
  const width = logo.naturalWidth * fit;
  const height = logo.naturalHeight * fit;
  ctx.drawImage(
    logo,
    (scratch.width - width) / 2,
    (scratch.height - height) / 2,
    width,
    height,
  );
  const rgba = ctx.getImageData(0, 0, scratch.width, scratch.height).data;
  const alpha = new Uint8Array(scratch.width * scratch.height);
  for (let i = 0; i < alpha.length; i++) alpha[i] = rgba[i * 4 + 3];
  return maskFromAlpha(alpha, LOGO_COLS, LOGO_ROWS, SCALE);
}

/** A soft round dot, so a point is a glow and not a square. */
function dot(): CanvasTexture {
  const scratch = document.createElement("canvas");
  scratch.width = 64;
  scratch.height = 64;
  const ctx = scratch.getContext("2d");
  if (ctx) {
    const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, "rgb(255 255 255 / 1)");
    glow.addColorStop(0.35, "rgb(255 255 255 / 0.55)");
    glow.addColorStop(1, "rgb(255 255 255 / 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new CanvasTexture(scratch);
  // Not flipped: a flipped upload leaves a setting behind that the next film on the same canvas trips over.
  texture.flipY = false;
  return texture;
}

/** Builds the film on `canvas`. Throws when the browser cannot draw 3D. */
export async function createFilm(canvas: HTMLCanvasElement): Promise<Film> {
  // Fewer, larger points on a phone (the shorter side of the screen, so one held sideways still counts).
  const small = Math.min(canvas.clientWidth, screen.width, screen.height) < 640;
  const count = small ? 7000 : 16000;
  const logo = new Image();
  logo.src = LOGO;
  await logo.decode();
  const mask = logoMask(logo);
  const clouds = BEATS.map((beat) => cloud(beat.shape, count, mask));

  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new Scene();
  scene.background = new Color(DUSK);
  const camera = new PerspectiveCamera(32, 16 / 9, 0.1, 400);

  const pos = new Float32Array(count * 3);
  const rgb = new Float32Array(count * 3);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(pos, 3));
  geometry.setAttribute("color", new BufferAttribute(rgb, 3));
  const sprite = dot();
  const material = new PointsMaterial({
    size: small ? 0.38 : 0.28,
    map: sprite,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    // Light adds up where points crowd, so a dense shape glows.
    blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  // The points move every frame, so the size they had when built says nothing about where they are.
  points.frustumCulled = false;
  scene.add(points);

  const draw = (t: number): void => {
    const { pos: eye, look } = cameraAt(t);
    camera.position.set(eye[0], eye[1], eye[2]);
    camera.lookAt(look[0], look[1], look[2]);
    const { beat, elapsed } = stageAt(t);
    const now = clouds[beat];
    const before = clouds[beat - 1] ?? now;
    const shape = BEATS[beat].shape;
    for (let i = 0; i < count; i++) {
      const p = flightAt(elapsed, rand(i, 30));
      // A point in flight swings out of the straight line, and one at rest still drifts a little.
      const swing = Math.sin(p * Math.PI) * 3;
      for (let axis = 0; axis < 3; axis++) {
        const a = before.pos[i * 3 + axis];
        const b = now.pos[i * 3 + axis];
        pos[i * 3 + axis] =
          a +
          (b - a) * p +
          swing * (rand(i, 31 + axis) - 0.5) +
          0.07 * Math.sin(t * (0.6 + axis * 0.2) + i * (1.7 + axis));
      }
      const from = TINT[before.tint[i]];
      const to = TINT[now.tint[i]];
      const lit = p === 1 ? litAt(t, shape, now.key[i]) : 0;
      // Points are kept dim so that a crowd of them keeps its colour and does not burn out to white.
      const power = 0.85 * (1 - lit);
      rgb[i * 3] = (from.r + (to.r - from.r) * p) * power + lit;
      rgb[i * 3 + 1] = (from.g + (to.g - from.g) * p) * power + lit;
      rgb[i * 3 + 2] = (from.b + (to.b - from.b) * p) * power + lit;
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
    renderer.render(scene, camera);
  };

  return {
    draw,
    resize(): void {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    dispose(): void {
      geometry.dispose();
      material.dispose();
      sprite.dispose();
      renderer.dispose();
    },
  };
}
