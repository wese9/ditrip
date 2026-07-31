import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CHASM_FLOOR,
  LEVELS,
  heightAt,
  loadProgress,
  obstacleX,
  saveProgress,
  type Level,
  type Obstacle,
} from "@/lib/game/levels";

type Status = "menu" | "playing" | "crashed" | "won";

const PALETTE = {
  sky1: 0xf7d9c4,
  sky2: 0xe9b7a5,
  sky3: 0xbcc7c4,
  farMountain: 0x9aa7a8,
  midHill: 0x7c8f74,
  pine: 0x53684f,
  ground: 0x8a6b4f,
  grass: 0x6f8557,
  rock: 0x8e8b83,
  wood: 0x9a6b41,
  cow: 0xefe7d8,
  bear: 0x6b4a34,
  dacia: 0xc98b6b,
  barrel: 0xb35d44,
  bike: 0x2d2d2d,
  rider: 0xb35d44,
};

function makeSkyTexture() {
  const c = document.createElement("canvas");
  c.width = 8;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#b9c7cf");
  g.addColorStop(0.45, "#f0cdbb");
  g.addColorStop(0.72, "#f5b89c");
  g.addColorStop(1, "#f7e2cd");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function ridgeShape(width: number, height: number, seed: number, steps = 40) {
  const s = new THREE.Shape();
  s.moveTo(-width / 2, -height);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = -width / 2 + t * width;
    const n =
      Math.sin(t * 9 + seed) * 0.35 +
      Math.sin(t * 21 + seed * 2) * 0.18 +
      Math.sin(t * 4 + seed * 3) * 0.5;
    s.lineTo(x, height * (0.45 + n * 0.45));
  }
  s.lineTo(width / 2, -height);
  s.closePath();
  return s;
}

function pine(scale: number, color: number) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08 * scale, 0.11 * scale, 0.7 * scale, 5),
    new THREE.MeshLambertMaterial({ color: 0x5c4732 }),
  );
  trunk.position.y = 0.35 * scale;
  g.add(trunk);
  for (let i = 0; i < 3; i++) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry((0.55 - i * 0.12) * scale, (0.9 - i * 0.1) * scale, 6),
      new THREE.MeshLambertMaterial({ color, flatShading: true }),
    );
    cone.position.y = (0.85 + i * 0.45) * scale;
    g.add(cone);
  }
  return g;
}

function buildObstacleMesh(o: Obstacle) {
  const g = new THREE.Group();
  const mat = (color: number) => new THREE.MeshLambertMaterial({ color, flatShading: true });
  switch (o.type) {
    case "log": {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(o.h * 0.5, o.h * 0.5, 2.4, 9), mat(PALETTE.wood));
      m.rotation.x = Math.PI / 2;
      m.position.y = o.h * 0.45;
      g.add(m);
      break;
    }
    case "rock": {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(o.h * 0.8, 0), mat(PALETTE.rock));
      m.position.y = o.h * 0.45;
      m.rotation.set(0.4, 0.8, 0.2);
      g.add(m);
      break;
    }
    case "boxes": {
      for (let i = 0; i < 4; i++) {
        const s = 0.75;
        const b = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), mat(i % 2 ? 0xc9a97a : 0xb08c62));
        b.position.set((i % 2 ? 0.12 : -0.1) * i, s / 2 + i * s * 0.92, 0);
        b.rotation.z = (i - 1.5) * 0.05;
        g.add(b);
      }
      break;
    }
    case "barrel": {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 12), mat(PALETTE.barrel));
      m.position.y = 0.6;
      m.rotation.z = Math.PI / 2;
      g.add(m);
      break;
    }
    case "cow": {
      const body = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 0.9), mat(PALETTE.cow));
      body.position.y = 1.1;
      g.add(body);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.6), mat(PALETTE.cow));
      head.position.set(1.2, 1.3, 0);
      g.add(head);
      const spot = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.92), mat(0x3a3a38));
      spot.position.set(-0.3, 1.2, 0);
      g.add(spot);
      for (const dx of [-0.7, 0.7]) {
        for (const dz of [-0.3, 0.3]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.7, 0.2), mat(0x4a4340));
          leg.position.set(dx, 0.35, dz);
          g.add(leg);
        }
      }
      break;
    }
    case "bear": {
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.6, 1.4, 4, 8), mat(PALETTE.bear));
      body.rotation.z = Math.PI / 2;
      body.position.y = 0.65;
      g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), mat(0x7b5940));
      head.position.set(1.1, 0.75, 0);
      g.add(head);
      for (const dx of [1.25, 0.95]) {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mat(0x5c3f2c));
        ear.position.set(dx, 1.15, dx > 1.1 ? 0.28 : -0.28);
        g.add(ear);
      }
      break;
    }
    case "dacia": {
      const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.1, 1.8), mat(PALETTE.dacia));
      body.position.y = 1;
      g.add(body);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 1.6), mat(0xd8b49a));
      cab.position.set(-0.2, 1.9, 0);
      g.add(cab);
      for (const dx of [-1.4, 1.4]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.35, 12), mat(0x33322f));
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(dx, 0.45, 0.9);
        g.add(wheel);
      }
      break;
    }
    case "ramp": {
      const shape = new THREE.Shape();
      shape.moveTo(-o.w, 0);
      shape.lineTo(o.w, 0);
      shape.lineTo(o.w, o.h);
      shape.closePath();
      const m = new THREE.Mesh(
        new THREE.ExtrudeGeometry(shape, { depth: 2, bevelEnabled: false }),
        mat(PALETTE.wood),
      );
      m.position.z = -1;
      g.add(m);
      break;
    }
  }
  g.traverse((c) => {
    c.castShadow = false;
  });
  return g;
}

function buildBike() {
  const g = new THREE.Group();
  const dark = new THREE.MeshLambertMaterial({ color: PALETTE.bike, flatShading: true });
  const accent = new THREE.MeshLambertMaterial({ color: PALETTE.rider, flatShading: true });
  const skin = new THREE.MeshLambertMaterial({ color: 0xe8c39e, flatShading: true });

  const wheelGeo = new THREE.TorusGeometry(0.34, 0.07, 8, 18);
  const rear = new THREE.Mesh(wheelGeo, dark);
  const front = new THREE.Mesh(wheelGeo, dark);
  rear.position.set(-0.62, 0, 0);
  front.position.set(0.62, 0, 0);
  g.add(rear, front);

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 0.09), accent);
  frame.position.set(0, 0.22, 0);
  frame.rotation.z = 0.08;
  g.add(frame);
  const seatTube = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.08), accent);
  seatTube.position.set(-0.25, 0.35, 0);
  seatTube.rotation.z = -0.2;
  g.add(seatTube);
  const fork = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.65, 0.07), dark);
  fork.position.set(0.56, 0.28, 0);
  fork.rotation.z = -0.25;
  g.add(fork);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.06), dark);
  bar.position.set(0.48, 0.6, 0);
  g.add(bar);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 4, 8), accent);
  torso.position.set(-0.02, 0.82, 0);
  torso.rotation.z = 0.5;
  g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), skin);
  head.position.set(0.3, 1.05, 0);
  g.add(head);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), dark);
  helmet.position.set(0.3, 1.06, 0);
  g.add(helmet);
  const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.34, 4, 6), skin);
  arm.position.set(0.32, 0.72, 0.12);
  arm.rotation.z = 0.9;
  g.add(arm);
  const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.36, 4, 6), dark);
  leg.position.set(-0.12, 0.45, 0.12);
  leg.rotation.z = -0.3;
  g.add(leg);

  return { group: g, rear, front };
}

function buildTerrainMesh(level: Level) {
  const step = 0.5;
  const from = -14;
  const to = level.length + 22;
  const top: THREE.Vector2[] = [];
  for (let x = from; x <= to; x += step) {
    top.push(new THREE.Vector2(x, heightAt(level, x)));
  }
  const shape = new THREE.Shape();
  shape.moveTo(from, CHASM_FLOOR - 6);
  top.forEach((p) => shape.lineTo(p.x, p.y));
  shape.lineTo(to, CHASM_FLOOR - 6);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 3, bevelEnabled: false });
  geo.translate(0, 0, -1.5);
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshLambertMaterial({ color: PALETTE.ground, flatShading: true }),
  );

  // grass ribbon along the surface
  const ribbon = new THREE.BufferGeometry();
  const verts: number[] = [];
  for (let i = 0; i < top.length - 1; i++) {
    const a = top[i];
    const b = top[i + 1];
    if (a.y < CHASM_FLOOR + 10 && b.y < CHASM_FLOOR + 10) continue;
    const z0 = 1.55;
    const z1 = -1.55;
    verts.push(a.x, a.y, z0, b.x, b.y, z0, b.x, b.y - 0.45, z0);
    verts.push(a.x, a.y, z0, b.x, b.y - 0.45, z0, a.x, a.y - 0.45, z0);
    verts.push(a.x, a.y, z1, b.x, b.y - 0.45, z1, b.x, b.y, z1);
    verts.push(a.x, a.y, z1, a.x, a.y - 0.45, z1, b.x, b.y - 0.45, z1);
  }
  ribbon.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  ribbon.computeVertexNormals();
  const grass = new THREE.Mesh(
    ribbon,
    new THREE.MeshBasicMaterial({ color: PALETTE.grass, side: THREE.DoubleSide }),
  );

  const group = new THREE.Group();
  group.add(mesh, grass);
  return group;
}

export default function TrialGame() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("menu");
  const [unlocked, setUnlocked] = useState(1);
  const [levelIdx, setLevelIdx] = useState(0);
  const [hud, setHud] = useState({ dist: 0, total: 0, time: 0, speed: 0 });

  const stateRef = useRef({
    status: "menu" as Status,
    levelIdx: 0,
    keys: {} as Record<string, boolean>,
  });

  const startRef = useRef<((idx: number) => void) | null>(null);

  useEffect(() => {
    setUnlocked(loadProgress());
  }, []);

  useEffect(() => {
    stateRef.current.status = status;
  }, [status]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xe6cdbd, 45, 150);
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 400);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    scene.add(new THREE.HemisphereLight(0xfde3cc, 0x6b6455, 1.5));
    const sun = new THREE.DirectionalLight(0xffd9b3, 1.1);
    sun.position.set(-20, 30, 40);
    scene.add(sun);

    // --- sky ---
    const sky = new THREE.Mesh(
      new THREE.PlaneGeometry(600, 260),
      new THREE.MeshBasicMaterial({ map: makeSkyTexture(), depthWrite: false, fog: false }),
    );
    sky.position.z = -170;
    scene.add(sky);
    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(14, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd7b0, fog: false, transparent: true, opacity: 0.9 }),
    );
    sunDisc.position.set(-40, 45, -168);
    scene.add(sunDisc);

    // --- parallax layers ---
    const farLayer = new THREE.Group();
    const midLayer = new THREE.Group();
    const nearLayer = new THREE.Group();
    scene.add(farLayer, midLayer, nearLayer);

    const TILE_FAR = 220;
    for (let i = -1; i <= 2; i++) {
      const m = new THREE.Mesh(
        new THREE.ShapeGeometry(ridgeShape(TILE_FAR, 60, i * 3 + 1)),
        new THREE.MeshBasicMaterial({ color: PALETTE.farMountain, fog: false, transparent: true, opacity: 0.75 }),
      );
      m.position.set(i * TILE_FAR, -8, -140);
      m.userData.tile = TILE_FAR;
      farLayer.add(m);
      const m2 = new THREE.Mesh(
        new THREE.ShapeGeometry(ridgeShape(TILE_FAR, 38, i * 5 + 7)),
        new THREE.MeshBasicMaterial({ color: 0xa9b3ad, fog: false, transparent: true, opacity: 0.85 }),
      );
      m2.position.set(i * TILE_FAR + 40, -10, -110);
      m2.userData.tile = TILE_FAR;
      farLayer.add(m2);
    }

    const TILE_MID = 120;
    for (let i = -1; i <= 3; i++) {
      const hills = new THREE.Mesh(
        new THREE.ShapeGeometry(ridgeShape(TILE_MID, 22, i * 7 + 2)),
        new THREE.MeshBasicMaterial({ color: PALETTE.midHill, fog: false }),
      );
      hills.position.set(i * TILE_MID, -14, -55);
      hills.userData.tile = TILE_MID;
      midLayer.add(hills);
      for (let t = 0; t < 10; t++) {
        const tree = pine(2.6 + (t % 3) * 0.5, PALETTE.pine);
        tree.position.set(i * TILE_MID - TILE_MID / 2 + t * 12 + (t % 2) * 4, -2 + (t % 3), -50);
        tree.userData.tile = TILE_MID;
        midLayer.add(tree);
      }
    }

    let terrainGroup: THREE.Group | null = null;
    let decorGroup: THREE.Group | null = null;
    const obstacleMeshes: { mesh: THREE.Group; o: Obstacle }[] = [];

    const bike = buildBike();
    scene.add(bike.group);

    // --- physics state ---
    const P = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      ang: 0,
      av: 0,
      t: 0,
      alive: true,
      camX: 0,
      camY: 0,
    };
    let level = LEVELS[0];

    const clearLevel = () => {
      if (terrainGroup) {
        scene.remove(terrainGroup);
        terrainGroup.traverse((c) => {
          const m = c as THREE.Mesh;
          m.geometry?.dispose?.();
        });
      }
      if (decorGroup) scene.remove(decorGroup);
      obstacleMeshes.length = 0;
    };

    const loadLevel = (idx: number) => {
      clearLevel();
      level = LEVELS[idx];
      terrainGroup = buildTerrainMesh(level);
      scene.add(terrainGroup);

      decorGroup = new THREE.Group();
      for (const o of level.obstacles) {
        const mesh = buildObstacleMesh(o);
        decorGroup.add(mesh);
        obstacleMeshes.push({ mesh, o });
      }
      // foreground decoration
      for (let i = 0; i < Math.floor(level.length / 18); i++) {
        const x = 10 + i * 18 + (i % 3) * 4;
        const tree = pine(1.4 + (i % 3) * 0.3, 0x47603f);
        tree.position.set(x, heightAt(level, x) - 0.3, 2.6);
        decorGroup.add(tree);
        const back = pine(1.9, 0x5b7250);
        back.position.set(x + 7, heightAt(level, x + 7) - 0.6, -4.5);
        decorGroup.add(back);
      }
      scene.add(decorGroup);

      P.x = 4;
      P.y = heightAt(level, 4) + 0.9;
      P.vx = 0;
      P.vy = 0;
      P.ang = 0;
      P.av = 0;
      P.t = 0;
      P.alive = true;
      P.camX = P.x;
      P.camY = P.y;
    };

    startRef.current = (idx: number) => {
      loadLevel(idx);
    };
    loadLevel(0);

    // --- input ---
    const keys = stateRef.current.keys;
    const onKey = (e: KeyboardEvent, down: boolean) => {
      const k = e.key.toLowerCase();
      const tracked = ["w", "s", "a", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", " "];
      if (tracked.includes(k)) {
        e.preventDefault();
        keys[k] = down;
      }
    };
    const kd = (e: KeyboardEvent) => onKey(e, true);
    const ku = (e: KeyboardEvent) => onKey(e, false);
    window.addEventListener("keydown", kd, { passive: false });
    window.addEventListener("keyup", ku);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // --- simulation ---
    const R = 0.34;
    const WHEEL = 0.62;
    const MASS = 1;
    const INERTIA = 0.35;

    const step = (dt: number) => {
      const st = stateRef.current.status;
      const playing = st === "playing";
      const throttle =
        (keys["w"] || keys["arrowup"] ? 1 : 0) - (keys["s"] || keys["arrowdown"] ? 1 : 0);
      const lean = (keys["a"] || keys["arrowleft"] ? 1 : 0) - (keys["d"] || keys["arrowright"] ? 1 : 0);

      if (playing) P.t += dt;

      let fx = 0;
      let fy = -9.81 * MASS;
      let torque = 0;
      let grounded = false;

      const cosA = Math.cos(P.ang);
      const sinA = Math.sin(P.ang);
      const wheels: [number, number][] = [
        [-WHEEL, 0],
        [WHEEL, 0],
      ];

      wheels.forEach(([ox, oy], i) => {
        const rx = cosA * ox - sinA * oy;
        const ry = sinA * ox + cosA * oy;
        const wx = P.x + rx;
        const wy = P.y + ry;
        const gy = heightAt(level, wx, P.t);
        const pen = gy + R - wy;
        if (pen <= 0) return;
        grounded = true;
        const h1 = heightAt(level, wx + 0.35, P.t);
        const h0 = heightAt(level, wx - 0.35, P.t);
        let slope = (h1 - h0) / 0.7;
        slope = Math.max(-3, Math.min(3, slope));
        const nl = Math.hypot(-slope, 1);
        const nx = -slope / nl;
        const ny = 1 / nl;
        const vwx = P.vx - P.av * ry;
        const vwy = P.vy + P.av * rx;
        const vn = vwx * nx + vwy * ny;
        let fn = 320 * Math.min(pen, 0.6) - 22 * vn;
        fn = Math.max(0, Math.min(fn, 900));
        const tx = ny;
        const ty = -nx;
        const vt = vwx * tx + vwy * ty;
        let ft = 0;
        if (playing && i === 0 && throttle !== 0) {
          ft = throttle > 0 ? 30 * throttle : 26 * throttle;
        }
        ft -= vt * 0.6; // rolling resistance / grip
        const maxF = 2.6 * fn;
        ft = Math.max(-maxF, Math.min(maxF, ft));
        const fX = nx * fn + tx * ft;
        const fY = ny * fn + ty * ft;
        fx += fX;
        fy += fY;
        torque += rx * fY - ry * fX;
      });

      if (playing && lean !== 0) torque += lean * (grounded ? 5 : 9);

      P.vx += (fx / MASS) * dt;
      P.vy += (fy / MASS) * dt;
      P.av += (torque / INERTIA) * dt;
      P.av *= grounded ? 1 - 3.2 * dt : 1 - 0.7 * dt;
      P.vx *= 1 - 0.12 * dt;
      P.vx = Math.max(-14, Math.min(24, P.vx));
      P.vy = Math.max(-40, Math.min(30, P.vy));
      P.av = Math.max(-9, Math.min(9, P.av));
      P.x += P.vx * dt;
      P.y += P.vy * dt;
      P.ang += P.av * dt;

      if (P.x < 0) {
        P.x = 0;
        P.vx = Math.max(0, P.vx);
      }

      if (!playing) return;

      // crash detection
      const norm = Math.atan2(Math.sin(P.ang), Math.cos(P.ang));
      const headX = P.x - Math.sin(P.ang) * 1.05;
      const headY = P.y + Math.cos(P.ang) * 1.05;
      const headHit = headY < heightAt(level, headX, P.t) + 0.15;
      if (P.y < CHASM_FLOOR + 8 || (grounded && Math.abs(norm) > 1.75) || headHit) {
        P.alive = false;
        setStatus("crashed");
      } else if (P.x >= level.length) {
        setStatus("won");
        saveProgress(level.id + 1);
        setUnlocked(loadProgress());
      }
    };

    let last = performance.now();
    let acc = 0;
    let hudAcc = 0;
    let raf = 0;

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now();
      let frame = (now - last) / 1000;
      last = now;
      if (frame > 0.1) frame = 0.1;
      acc += frame;
      const dt = 1 / 240;
      let guard = 0;
      while (acc >= dt && guard < 60) {
        step(dt);
        acc -= dt;
        guard++;
      }

      // bike transform
      bike.group.position.set(P.x, P.y, 0);
      bike.group.rotation.z = P.ang;
      bike.rear.rotation.z -= P.vx * frame * 2.4;
      bike.front.rotation.z -= P.vx * frame * 2.4;

      // moving obstacles
      for (const { mesh, o } of obstacleMeshes) {
        const ox = obstacleX(o, P.t);
        mesh.position.set(ox, heightAt(level, ox, P.t) - o.h * 0.9, 0);
      }

      // camera + parallax
      const targetY = Math.max(P.y, heightAt(level, P.x, P.t)) + 2.2;
      P.camX += (P.x + 3.2 - P.camX) * Math.min(1, frame * 4);
      P.camY += (targetY - P.camY) * Math.min(1, frame * 2.2);
      camera.position.set(P.camX, P.camY + 0.6, 14);
      camera.lookAt(P.camX + 1.2, P.camY - 0.2, 0);

      sky.position.x = camera.position.x;
      sky.position.y = camera.position.y + 30;
      sunDisc.position.x = camera.position.x - 30;
      sunDisc.position.y = camera.position.y + 30;

      const wrap = (layer: THREE.Group, moveFactor: number) => {
        const camX = camera.position.x;
        layer.children.forEach((c) => {
          const tile = (c.userData.tile as number) ?? 200;
          const span = tile * 4;
          if (c.userData.baseX === undefined) c.userData.baseX = c.position.x;
          const base = c.userData.baseX as number;
          const target = base + camX * (1 - moveFactor);
          const rel = (((target - camX + span / 2) % span) + span) % span - span / 2;
          c.position.x = camX + rel;
        });
        layer.position.y = camera.position.y * (1 - moveFactor * 0.6);
      };
      wrap(farLayer, 0.08);
      wrap(midLayer, 0.4);


      hudAcc += frame;
      if (hudAcc > 0.1) {
        hudAcc = 0;
        setHud({
          dist: Math.max(0, level.length - P.x),
          total: level.length,
          time: P.t,
          speed: Math.abs(P.vx) * 3.6,
        });
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  const play = useCallback((idx: number) => {
    stateRef.current.keys && Object.keys(stateRef.current.keys).forEach((k) => (stateRef.current.keys[k] = false));
    setLevelIdx(idx);
    startRef.current?.(idx);
    setStatus("playing");
  }, []);

  const level = LEVELS[levelIdx];

  return (
    <div className="relative">
      <div
        ref={mountRef}
        className="sketch-border relative h-[62vh] min-h-[380px] w-full overflow-hidden bg-[#e6cdbd]"
      />

      {/* HUD */}
      {status !== "menu" && (
        <div className="pointer-events-none absolute left-3 right-3 top-3 flex flex-wrap items-center gap-2">
          <div className="sketch-border font-label bg-parchment/95 px-3 py-1 text-[11px] uppercase">
            Nivel {level.id}/10 · {level.name}
          </div>
          <div className="sketch-border font-label bg-parchment/95 px-3 py-1 text-[11px]">
            {hud.dist.toFixed(0)} m rămași
          </div>
          <div className="sketch-border font-label bg-parchment/95 px-3 py-1 text-[11px]">
            ⏱ {hud.time.toFixed(1)}s
          </div>
          <div className="sketch-border font-label bg-parchment/95 px-3 py-1 text-[11px]">
            {hud.speed.toFixed(0)} km/h
          </div>
        </div>
      )}

      {/* Overlays */}
      {status === "menu" && (
        <Overlay>
          <h2 className="font-headline text-2xl font-bold">Trial Apuseni</h2>
          <p className="font-body mt-1 text-sm opacity-70">{level ? "" : ""}Alege un nivel. Se deblochează pe rând.</p>
          <LevelGrid unlocked={unlocked} onPick={play} />
          <Controls />
        </Overlay>
      )}

      {status === "crashed" && (
        <Overlay>
          <h2 className="font-headline text-2xl font-bold text-terracotta">Ai căzut!</h2>
          <p className="font-body mt-1 text-sm opacity-70">{level.note}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => play(levelIdx)}
              className="font-label border-2 border-charcoal bg-charcoal px-4 py-2 text-xs text-parchment"
            >
              RESTART (R)
            </button>
            <button
              onClick={() => setStatus("menu")}
              className="font-label border-2 border-charcoal px-4 py-2 text-xs"
            >
              NIVELE
            </button>
          </div>
        </Overlay>
      )}

      {status === "won" && (
        <Overlay>
          <h2 className="font-headline text-2xl font-bold">Nivel terminat!</h2>
          <p className="font-body mt-1 text-sm opacity-70">
            Timp: {hud.time.toFixed(1)}s · par {level.par}s
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {levelIdx < LEVELS.length - 1 && (
              <button
                onClick={() => play(levelIdx + 1)}
                className="font-label border-2 border-charcoal bg-charcoal px-4 py-2 text-xs text-parchment"
              >
                NIVELUL {levelIdx + 2}
              </button>
            )}
            <button
              onClick={() => play(levelIdx)}
              className="font-label border-2 border-charcoal px-4 py-2 text-xs"
            >
              ÎNCĂ O DATĂ
            </button>
            <button
              onClick={() => setStatus("menu")}
              className="font-label border-2 border-charcoal px-4 py-2 text-xs"
            >
              NIVELE
            </button>
          </div>
        </Overlay>
      )}

      <RestartKey onRestart={() => status !== "menu" && play(levelIdx)} />
    </div>
  );
}

function RestartKey({ onRestart }: { onRestart: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "r") onRestart();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onRestart]);
  return null;
}

function Overlay({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4">
      <div className="sketch-border graph-paper max-h-full w-full max-w-lg overflow-y-auto bg-parchment/95 p-6 text-center shadow-[8px_8px_0_rgba(0,0,0,0.25)]">
        {children}
      </div>
    </div>
  );
}

function LevelGrid({ unlocked, onPick }: { unlocked: number; onPick: (idx: number) => void }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
      {LEVELS.map((l, i) => {
        const locked = l.id > unlocked;
        return (
          <button
            key={l.id}
            disabled={locked}
            onClick={() => onPick(i)}
            style={{ transform: `rotate(${((i % 3) - 1) * 0.8}deg)` }}
            className={`sketch-border bg-white/70 p-2 text-left transition-transform hover:scale-[1.03] ${
              locked ? "opacity-40" : ""
            }`}
          >
            <div className="font-label text-[10px] uppercase opacity-60">
              Nivel {l.id} {locked ? "· blocat" : ""}
            </div>
            <div className="font-headline text-xs font-bold leading-tight">{l.name}</div>
          </button>
        );
      })}
    </div>
  );
}

function Controls() {
  return (
    <p className="font-label mt-4 text-[10px] uppercase leading-relaxed opacity-70">
      W / ↑ accelerezi · S / ↓ frânezi · A / ← ridici roata din față · D / → apleci înainte · R restart
    </p>
  );
}
