export type ObstacleType = "log" | "rock" | "boxes" | "cow" | "bear" | "dacia" | "ramp" | "barrel";

export interface Obstacle {
  type: ObstacleType;
  x: number;
  /** height of the collision bump in meters */
  h: number;
  /** half width of the bump */
  w: number;
  /** moving obstacles oscillate horizontally */
  sway?: number;
}

export interface Chasm {
  x: number;
  width: number;
}

export interface Level {
  id: number;
  name: string;
  note: string;
  length: number;
  seed: number;
  /** amplitude of the rolling hills */
  amp: number;
  /** frequency multiplier */
  freq: number;
  /** extra chaotic roughness */
  rough: number;
  chasms: Chasm[];
  obstacles: Obstacle[];
  /** par time in seconds */
  par: number;
}

const ob = (type: ObstacleType, x: number, h = 1, w = 1.2, sway = 0): Obstacle => ({
  type,
  x,
  h,
  w,
  sway,
});

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "Cheile Turzii — Intrare",
    note: "Rampe scurte și un buștean uitat pe potecă.",
    length: 240,
    seed: 11,
    amp: 2.4,
    freq: 1,
    rough: 0.25,
    chasms: [{ x: 150, width: 3 }],
    obstacles: [
      ob("log", 30, 0.9, 1.1),
      ob("log", 55, 0.9, 1.1),
      ob("rock", 95, 1.2, 1.4),
      ob("barrel", 115, 1.0, 1.2),
      ob("ramp", 149, 2.2, 4),
      ob("boxes", 175, 1.4, 1.6),
      ob("rock", 215, 1.2, 1.4),
    ],
    par: 60,
  },
  {
    id: 2,
    name: "Padiș — Drum de exploatare",
    note: "Vaci pe drum și pietre desprinse din versant.",
    length: 280,
    seed: 27,
    amp: 3,
    freq: 1.1,
    rough: 0.35,
    chasms: [
      { x: 120, width: 6 },
      { x: 215, width: 6 },
    ],
    obstacles: [ob("cow", 60, 1.5, 1.6), ob("log", 100, 1, 1.2), ob("ramp", 175, 2.6, 4.5), ob("rock", 240, 1.4, 1.5)],
    par: 70,
  },
  {
    id: 3,
    name: "Scărița–Belioara",
    note: "Stive de lăzi instabile lăsate de forestieri.",
    length: 320,
    seed: 43,
    amp: 3.4,
    freq: 1.15,
    rough: 0.45,
    chasms: [
      { x: 110, width: 7 },
      { x: 200, width: 7.5 },
    ],
    obstacles: [
      ob("boxes", 70, 1.8, 1.5),
      ob("boxes", 74, 2.4, 1.4),
      ob("ramp", 160, 3, 5),
      ob("cow", 250, 1.5, 1.6, 1.5),
      ob("rock", 290, 1.6, 1.6),
    ],
    par: 80,
  },
  {
    id: 4,
    name: "Vârtop — Coborâre",
    note: "O Dacia abandonată blochează serpentina.",
    length: 340,
    seed: 61,
    amp: 4,
    freq: 1.2,
    rough: 0.5,
    chasms: [
      { x: 95, width: 8 },
      { x: 190, width: 8 },
      { x: 275, width: 7 },
    ],
    obstacles: [
      ob("dacia", 60, 1.9, 2.6),
      ob("log", 130, 1.1, 1.2),
      ob("ramp", 225, 3.2, 5),
      ob("barrel", 305, 1.3, 1.1, 2),
    ],
    par: 85,
  },
  {
    id: 5,
    name: "Groapa Ruginoasă",
    note: "Pământ roșu, prăpăstii și un urs adormit.",
    length: 380,
    seed: 79,
    amp: 4.6,
    freq: 1.25,
    rough: 0.6,
    chasms: [
      { x: 90, width: 9 },
      { x: 180, width: 9 },
      { x: 270, width: 9.5 },
    ],
    obstacles: [
      ob("bear", 55, 1.4, 2),
      ob("boxes", 140, 2.2, 1.5),
      ob("ramp", 215, 3.4, 5),
      ob("cow", 320, 1.5, 1.6, 2),
      ob("rock", 355, 1.8, 1.6),
    ],
    par: 95,
  },
  {
    id: 6,
    name: "Cetățile Ponorului",
    note: "Gropi de doline și butoaie rostogolite.",
    length: 420,
    seed: 97,
    amp: 5.2,
    freq: 1.3,
    rough: 0.7,
    chasms: [
      { x: 80, width: 10 },
      { x: 165, width: 10 },
      { x: 250, width: 10 },
      { x: 340, width: 9 },
    ],
    obstacles: [
      ob("barrel", 50, 1.4, 1.1, 3),
      ob("dacia", 130, 2, 2.6),
      ob("ramp", 205, 3.6, 5),
      ob("bear", 300, 1.5, 2),
      ob("boxes", 390, 2.4, 1.5),
    ],
    par: 105,
  },
  {
    id: 7,
    name: "Muntele Găina",
    note: "Vânt, creste ascuțite și vaci încăpățânate.",
    length: 460,
    seed: 113,
    amp: 5.8,
    freq: 1.35,
    rough: 0.8,
    chasms: [
      { x: 75, width: 11 },
      { x: 160, width: 11 },
      { x: 250, width: 11 },
      { x: 355, width: 10 },
    ],
    obstacles: [
      ob("cow", 45, 1.6, 1.7, 2.5),
      ob("log", 120, 1.2, 1.2),
      ob("ramp", 200, 3.8, 5),
      ob("boxes", 300, 2.6, 1.5),
      ob("dacia", 420, 2, 2.6),
    ],
    par: 115,
  },
  {
    id: 8,
    name: "Pietrele Negre",
    note: "Stânci ude și sărituri fără scăpare.",
    length: 500,
    seed: 131,
    amp: 6.4,
    freq: 1.4,
    rough: 0.95,
    chasms: [
      { x: 70, width: 12 },
      { x: 150, width: 12 },
      { x: 240, width: 12.5 },
      { x: 335, width: 12 },
      { x: 430, width: 11 },
    ],
    obstacles: [
      ob("rock", 40, 2, 1.7),
      ob("bear", 115, 1.6, 2),
      ob("ramp", 195, 4, 5.5),
      ob("barrel", 290, 1.5, 1.2, 3.5),
      ob("boxes", 400, 2.8, 1.6),
    ],
    par: 125,
  },
  {
    id: 9,
    name: "Vlădeasa — Creasta",
    note: "Aproape totul e prăpastie. Aproape.",
    length: 540,
    seed: 149,
    amp: 7,
    freq: 1.45,
    rough: 1.05,
    chasms: [
      { x: 65, width: 13 },
      { x: 145, width: 13 },
      { x: 230, width: 13.5 },
      { x: 320, width: 13.5 },
      { x: 410, width: 13 },
      { x: 490, width: 12 },
    ],
    obstacles: [
      ob("dacia", 35, 2.1, 2.6),
      ob("cow", 110, 1.6, 1.7, 3),
      ob("ramp", 190, 4.2, 5.5),
      ob("bear", 285, 1.7, 2),
      ob("boxes", 380, 3, 1.6),
      ob("rock", 460, 2.1, 1.8),
    ],
    par: 140,
  },
  {
    id: 10,
    name: "Bihor — Ultimul urcuș",
    note: "Dacă treci asta, ești legendă locală.",
    length: 600,
    seed: 167,
    amp: 7.6,
    freq: 1.5,
    rough: 1.2,
    chasms: [
      { x: 60, width: 14 },
      { x: 140, width: 14 },
      { x: 225, width: 14 },
      { x: 310, width: 14.5 },
      { x: 400, width: 14.5 },
      { x: 490, width: 14 },
      { x: 560, width: 12 },
    ],
    obstacles: [
      ob("bear", 30, 1.8, 2),
      ob("barrel", 100, 1.6, 1.2, 4),
      ob("ramp", 185, 4.4, 5.5),
      ob("dacia", 270, 2.2, 2.7),
      ob("boxes", 360, 3.2, 1.6),
      ob("cow", 450, 1.7, 1.8, 3.5),
      ob("rock", 540, 2.2, 1.8),
    ],
    par: 160,
  },
];

export const CHASM_FLOOR = -26;

function hash(n: number) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

/** Base rolling terrain, no chasms/obstacles. */
function baseHeight(level: Level, x: number) {
  const s = level.seed;
  const f = level.freq;
  let y =
    Math.sin((x * 0.035 + hash(s) * 10) * f) * level.amp +
    Math.sin((x * 0.09 + hash(s + 1) * 10) * f) * level.amp * 0.35 +
    Math.sin((x * 0.21 + hash(s + 2) * 10) * f) * level.rough * 1.1 +
    Math.sin((x * 0.5 + hash(s + 3) * 10) * f) * level.rough * 0.35;
  // flat, safe start pad
  const startBlend = smoothstep(Math.min(1, Math.max(0, (x - 4) / 16)));
  y *= startBlend;
  // flat finish pad
  const end = level.length;
  const endBlend = smoothstep(Math.min(1, Math.max(0, (end + 14 - x) / 14)));
  y *= endBlend;
  return y;
}

/** Terrain height including chasms and obstacle bumps. */
export function heightAt(level: Level, x: number, time = 0) {
  let y = baseHeight(level, x);

  for (const c of level.chasms) {
    const half = c.width / 2;
    const d = Math.abs(x - (c.x + half));
    if (d < half + 1.5) {
      const t = Math.min(1, Math.max(0, (half + 1.5 - d) / 1.5));
      y -= (y - CHASM_FLOOR) * smoothstep(t);
    }
  }

  for (const o of level.obstacles) {
    const ox = obstacleX(o, time);
    const d = Math.abs(x - ox);
    if (d < o.w) {
      const t = 1 - d / o.w;
      if (o.type === "ramp") {
        // one-way kicker: rises towards the end
        const local = (x - (ox - o.w)) / (o.w * 2);
        y += o.h * smoothstep(Math.min(1, Math.max(0, local)));
      } else {
        y += o.h * smoothstep(t);
      }
    }
  }
  return y;
}

export function obstacleX(o: Obstacle, time: number) {
  if (!o.sway) return o.x;
  return o.x + Math.sin(time * 0.9 + o.x) * o.sway;
}

export function isOverChasm(level: Level, x: number) {
  return level.chasms.some((c) => x > c.x - 0.5 && x < c.x + c.width + 0.5);
}

const KEY = "ditrip.game.progress";

export function loadProgress(): number {
  if (typeof window === "undefined") return 1;
  const raw = window.localStorage.getItem(KEY);
  const n = raw ? parseInt(raw, 10) : 1;
  return Number.isFinite(n) ? Math.min(10, Math.max(1, n)) : 1;
}

export function saveProgress(level: number) {
  if (typeof window === "undefined") return;
  const cur = loadProgress();
  if (level > cur) window.localStorage.setItem(KEY, String(Math.min(10, level)));
}
