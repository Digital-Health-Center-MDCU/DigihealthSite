/** One dot of the background field. x and y are fractions of the canvas, r is CSS px, a is opacity. */
export interface Particle {
  x: number;
  y: number;
  r: number;
  a: number;
  vx: number;
  vy: number;
}

/** How many dots a screen gets: one per 1000 square px, between 250 and 1500. */
export function particleCount(width: number, height: number): number {
  return Math.min(1500, Math.max(250, Math.round((width * height) / 1000)));
}

/** Lays out the field. Dots crowd the left and right edges, so the text column stays calm. */
export function makeParticles(count: number, random: () => number): Particle[] {
  return Array.from({ length: count }, () => {
    const fromEdge = 0.5 * random() ** 2; // 0 at an edge, 0.5 in the middle
    return {
      x: random() < 0.5 ? fromEdge : 1 - fromEdge,
      y: random(),
      r: 0.6 + 1.2 * random(),
      a: 0.15 + 0.55 * random(),
      // Fractions of the canvas per second: a few px a second on any screen.
      vx: (random() - 0.5) * 0.008,
      vy: (random() - 0.5) * 0.008,
    };
  });
}

/** Moves a dot for dt seconds; one that leaves a side comes back in on the other. */
export function step(p: Particle, dt: number): void {
  p.x = (((p.x + p.vx * dt) % 1) + 1) % 1;
  p.y = (((p.y + p.vy * dt) % 1) + 1) % 1;
}
