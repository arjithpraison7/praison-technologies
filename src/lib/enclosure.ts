import type { CrossSection, Manifold, ManifoldToplevel } from "manifold-3d";

// ---------------------------------------------------------------------------
// Parameters. All sizes in mm. PCB coordinates: origin at the board's
// front-left corner, x along its length, y along its width.
// ---------------------------------------------------------------------------

export type Face = "front" | "back" | "left" | "right" | "lid";

export type Cutout = {
  id: string;
  label: string;
  face: Face;
  shape: "rect" | "circle";
  /** Walls: position along the face in PCB coords (x for front/back, y for left/right).
   *  Lid: x in PCB coords. */
  pos: number;
  /** Walls: centre height above the PCB's top surface. Lid: y in PCB coords. */
  v: number;
  w: number; // width, or diameter for circles
  h: number; // height (rect only)
};

export type EnclosureParams = {
  board: { l: number; w: number; t: number };
  holes: { x: number; y: number }[];
  clearance: number; // gap between board edge and inner wall
  wall: number;
  floor: number;
  cornerRadius: number;
  standoffHeight: number; // floor top -> board underside
  standoffDiameter: number;
  pilotDiameter: number; // screw pilot hole in standoffs
  headroom: number; // board top -> underside of lid
  lid: {
    thickness: number;
    style: "friction" | "screws";
    lipDepth: number;
    fit: number; // gap between lid lip and inner wall
    vents: boolean;
  };
  cutouts: Cutout[];
};

// Corner bosses for the lid screws (M3 self-tapping).
const BOSS_D = 7;
const BOSS_PILOT = 2.6;
const LID_SCREW = 3.4;
const LID_SCREW_HEAD = 6.4;

let idCounter = 0;
export const newId = () => `c${Date.now().toString(36)}${(idCounter++).toString(36)}`;

const cut = (c: Omit<Cutout, "id">): Cutout => ({ id: newId(), ...c });

const base = {
  clearance: 1,
  wall: 2,
  floor: 2,
  cornerRadius: 3,
  standoffDiameter: 5.5,
  lid: { thickness: 2, style: "friction" as const, lipDepth: 3, fit: 0.2, vents: false },
};

export type Preset = { name: string; note?: string; params: EnclosureParams };

// Connector positions from each board's mechanical drawing; still worth a
// check with calipers against your own board before printing.
export const PRESETS: Preset[] = [
  {
    name: "Raspberry Pi 4 Model B",
    note: "85 × 56 mm, M2.5 holes on a 58 × 49 mm pattern.",
    params: {
      ...base,
      board: { l: 85, w: 56, t: 1.4 },
      holes: [
        { x: 3.5, y: 3.5 },
        { x: 61.5, y: 3.5 },
        { x: 3.5, y: 52.5 },
        { x: 61.5, y: 52.5 },
      ],
      standoffHeight: 4,
      pilotDiameter: 2.2,
      headroom: 18,
      lid: { ...base.lid, vents: true },
      cutouts: [
        cut({ label: "USB-C power", face: "front", shape: "rect", pos: 11.2, v: 1.6, w: 10, h: 4.2 }),
        cut({ label: "micro-HDMI 0", face: "front", shape: "rect", pos: 26, v: 1.6, w: 8, h: 4.2 }),
        cut({ label: "micro-HDMI 1", face: "front", shape: "rect", pos: 39.5, v: 1.6, w: 8, h: 4.2 }),
        cut({ label: "Audio", face: "front", shape: "circle", pos: 53.5, v: 3, w: 7, h: 0 }),
        cut({ label: "USB 3", face: "right", shape: "rect", pos: 9, v: 8, w: 15, h: 16.5 }),
        cut({ label: "USB 2", face: "right", shape: "rect", pos: 27, v: 8, w: 15, h: 16.5 }),
        cut({ label: "Ethernet", face: "right", shape: "rect", pos: 45.75, v: 6.8, w: 16.5, h: 14 }),
      ],
    },
  },
  {
    name: "Raspberry Pi Pico",
    note: "51 × 21 mm, M2 holes.",
    params: {
      ...base,
      clearance: 0.8,
      cornerRadius: 2,
      board: { l: 51, w: 21, t: 1 },
      holes: [
        { x: 2, y: 4.8 },
        { x: 2, y: 16.2 },
        { x: 49, y: 4.8 },
        { x: 49, y: 16.2 },
      ],
      standoffHeight: 3,
      standoffDiameter: 4,
      pilotDiameter: 1.8,
      headroom: 6,
      cutouts: [cut({ label: "micro-USB", face: "left", shape: "rect", pos: 10.5, v: 1.4, w: 9, h: 4 })],
    },
  },
  {
    name: "ESP32-C3 SuperMini",
    note: "22.5 × 18 mm, no mounting holes — the board rests on the floor.",
    params: {
      ...base,
      clearance: 0.6,
      cornerRadius: 2,
      board: { l: 22.5, w: 18, t: 1 },
      holes: [],
      standoffHeight: 0,
      pilotDiameter: 1.8,
      headroom: 5,
      cutouts: [
        cut({ label: "USB-C", face: "left", shape: "rect", pos: 9, v: 1.6, w: 9.5, h: 4 }),
        cut({ label: "LED window", face: "lid", shape: "circle", pos: 6, v: 9, w: 3, h: 0 }),
      ],
    },
  },
  {
    name: "Arduino Uno R3",
    note: "68.6 × 53.3 mm; USB-B and DC jack stick out ~6 mm past the board edge.",
    params: {
      ...base,
      clearance: 1,
      board: { l: 68.6, w: 53.3, t: 1.6 },
      holes: [
        { x: 13.97, y: 2.54 },
        { x: 15.24, y: 50.8 },
        { x: 66.04, y: 7.62 },
        { x: 66.04, y: 35.56 },
      ],
      standoffHeight: 5,
      pilotDiameter: 2.6,
      headroom: 14,
      cutouts: [
        cut({ label: "USB-B", face: "left", shape: "rect", pos: 38.1, v: 5.5, w: 13, h: 11.5 }),
        cut({ label: "DC jack", face: "left", shape: "rect", pos: 7.6, v: 5.5, w: 9.5, h: 11.5 }),
      ],
    },
  },
  {
    name: "Custom board",
    params: {
      ...base,
      board: { l: 60, w: 40, t: 1.6 },
      holes: [],
      standoffHeight: 4,
      pilotDiameter: 2.6,
      headroom: 12,
      cutouts: [],
    },
  },
];

export const clonePreset = (i: number): EnclosureParams =>
  JSON.parse(JSON.stringify(PRESETS[i].params));

// ---------------------------------------------------------------------------
// Geometry
// ---------------------------------------------------------------------------

export type Layout = {
  inner: { x: number; y: number; z: number };
  outer: { x: number; y: number; z: number };
  board: { x: number; y: number; z: number }; // board origin (front-left-bottom) in box coords
  bossInset: number; // extra room per side when screw bosses are used
};

export function layout(p: EnclosureParams): Layout {
  const bossInset = p.lid.style === "screws" ? BOSS_D : 0;
  const inner = {
    x: p.board.l + 2 * (p.clearance + bossInset),
    y: p.board.w + 2 * (p.clearance + bossInset),
    z: p.standoffHeight + p.board.t + p.headroom,
  };
  return {
    inner,
    outer: { x: inner.x + 2 * p.wall, y: inner.y + 2 * p.wall, z: inner.z + p.floor },
    board: {
      x: p.wall + p.clearance + bossInset,
      y: p.wall + p.clearance + bossInset,
      z: p.floor + p.standoffHeight,
    },
    bossInset,
  };
}

type Built = { box: Manifold; lid: Manifold; layout: Layout };

export function buildEnclosure(m: ManifoldToplevel, p: EnclosureParams): Built {
  const { Manifold: M, CrossSection: CS } = m;
  const L = layout(p);
  const q = { segments: 48 };
  const keep: { delete(): void }[] = []; // intermediates to free

  const track = <T extends { delete(): void }>(x: T): T => {
    keep.push(x);
    return x;
  };

  // Rounded rectangle cross-section with its corner at the origin.
  const rrect = (x: number, y: number, r: number): CrossSection => {
    const rr = Math.max(0.01, Math.min(r, x / 2 - 0.01, y / 2 - 0.01));
    return track(
      track(track(CS.square([x - 2 * rr, y - 2 * rr], true)).offset(rr, "Round", 2, q)).translate(x / 2, y / 2),
    );
  };

  const innerR = Math.max(0.5, p.cornerRadius - p.wall);
  const outerShape = rrect(L.outer.x, L.outer.y, p.cornerRadius);
  const innerShape = track(rrect(L.inner.x, L.inner.y, innerR).translate(p.wall, p.wall));

  // ---- box ------------------------------------------------------------------
  let box = track(M.extrude(outerShape, L.outer.z));
  const cavity = track(M.extrude(innerShape, L.inner.z + 1).translate(0, 0, p.floor));
  box = track(box.subtract(cavity));

  const solids: Manifold[] = [];
  const holes: Manifold[] = [];

  // PCB standoffs
  for (const h of p.holes) {
    const cx = L.board.x + h.x;
    const cy = L.board.y + h.y;
    if (p.standoffHeight > 0) {
      solids.push(track(M.cylinder(p.standoffHeight + 0.01, p.standoffDiameter / 2, p.standoffDiameter / 2, q).translate(cx, cy, p.floor - 0.01)));
    }
    holes.push(track(M.cylinder(p.standoffHeight + 1, p.pilotDiameter / 2, p.pilotDiameter / 2, q).translate(cx, cy, p.floor + 0.6)));
  }

  // Lid screw bosses in the four inner corners
  const bossCentres: [number, number][] = [];
  if (p.lid.style === "screws") {
    const off = p.wall + BOSS_D / 2;
    for (const x of [off, L.outer.x - off]) for (const y of [off, L.outer.y - off]) bossCentres.push([x, y]);
    for (const [x, y] of bossCentres) {
      solids.push(track(M.cylinder(L.inner.z - p.lid.lipDepth, BOSS_D / 2, BOSS_D / 2, q).translate(x, y, p.floor - 0.01)));
      holes.push(track(M.cylinder(L.inner.z, BOSS_PILOT / 2, BOSS_PILOT / 2, q).translate(x, y, p.floor + 1)));
    }
  }

  // Wall cut-outs
  const boardTop = L.board.z + p.board.t;
  for (const c of p.cutouts) {
    if (c.face === "lid" || c.w <= 0) continue;
    const depth = p.wall + 2;
    let tool: Manifold;
    if (c.shape === "circle") {
      tool = track(track(M.cylinder(depth, c.w / 2, c.w / 2, q, true)).rotate([90, 0, 0]));
    } else {
      tool = track(M.cube([c.w, depth, Math.max(0.1, c.h)], true));
    }
    const z = boardTop + c.v;
    let placed: Manifold;
    if (c.face === "front") placed = tool.translate(L.board.x + c.pos, p.wall / 2, z);
    else if (c.face === "back") placed = tool.translate(L.board.x + c.pos, L.outer.y - p.wall / 2, z);
    else if (c.face === "left") placed = track(tool.rotate([0, 0, 90])).translate(p.wall / 2, L.board.y + c.pos, z);
    else placed = track(tool.rotate([0, 0, 90])).translate(L.outer.x - p.wall / 2, L.board.y + c.pos, z);
    holes.push(track(placed));
  }

  if (solids.length) box = track(M.union([box, ...solids]));
  if (holes.length) box = track(box.subtract(track(M.union(holes))));

  // ---- lid (built in print orientation: top face on the bed, lip pointing up) ----
  let lid = track(M.extrude(outerShape, p.lid.thickness));
  const lipOuter = track(rrect(L.inner.x - 2 * p.lid.fit, L.inner.y - 2 * p.lid.fit, innerR).translate(p.wall + p.lid.fit, p.wall + p.lid.fit));
  const lipInner = track(rrect(L.inner.x - 2 * p.lid.fit - 3.2, L.inner.y - 2 * p.lid.fit - 3.2, Math.max(0.5, innerR - 1.6)).translate(p.wall + p.lid.fit + 1.6, p.wall + p.lid.fit + 1.6));
  let lip = track(M.extrude(track(lipOuter.subtract(lipInner)), p.lid.lipDepth + 0.01).translate(0, 0, p.lid.thickness - 0.01));

  const lidHoles: Manifold[] = [];
  // The lid is mirrored in Y when flipped onto the box; lay out features in
  // assembled coordinates and mirror them here.
  const my = (y: number) => L.outer.y - y;

  if (p.lid.style === "screws") {
    const clearBoss: Manifold[] = [];
    for (const [x, y] of bossCentres) {
      clearBoss.push(track(M.cylinder(p.lid.lipDepth + 2, BOSS_D / 2 + 0.6, BOSS_D / 2 + 0.6, q).translate(x, my(y), p.lid.thickness - 0.5)));
      lidHoles.push(track(M.cylinder(p.lid.thickness + 2, LID_SCREW / 2, LID_SCREW / 2, q).translate(x, my(y), -1)));
      // countersink opens toward the bed (the lid's outer face)
      lidHoles.push(track(M.cylinder((LID_SCREW_HEAD - LID_SCREW) / 2 + 0.01, LID_SCREW_HEAD / 2, LID_SCREW / 2, q).translate(x, my(y), -0.01)));
    }
    lip = track(lip.subtract(track(M.union(clearBoss))));
  }

  for (const c of p.cutouts) {
    if (c.face !== "lid" || c.w <= 0) continue;
    const x = L.board.x + c.pos;
    const y = my(L.board.y + c.v);
    if (c.shape === "circle") lidHoles.push(track(M.cylinder(p.lid.thickness + 2, c.w / 2, c.w / 2, q).translate(x, y, -1)));
    else lidHoles.push(track(M.cube([c.w, Math.max(0.1, c.h), p.lid.thickness + 2], true).translate(x, y, p.lid.thickness / 2)));
  }

  if (p.lid.vents) {
    const slotW = 2;
    const pitch = 5;
    const len = Math.min(L.inner.y * 0.5, 40);
    const n = Math.max(1, Math.floor((L.inner.x * 0.6) / pitch));
    const startX = L.outer.x / 2 - ((n - 1) * pitch) / 2;
    for (let i = 0; i < n; i++) {
      lidHoles.push(track(M.cube([slotW, len, p.lid.thickness + 2], true).translate(startX + i * pitch, L.outer.y / 2, p.lid.thickness / 2)));
    }
  }

  lid = track(M.union([lid, lip]));
  if (lidHoles.length) lid = track(lid.subtract(track(M.union(lidHoles))));

  // Free intermediates; keep the results alive for the caller.
  for (const x of keep) if (x !== box && x !== lid) x.delete();
  return { box, lid, layout: L };
}

// Lid in assembled position (flipped onto the box), optionally lifted for an exploded view.
// Rotating 180° about X maps (x, y, z) -> (x, -y, -z): plate ends up on top, lip inside.
export function placeLid(lid: Manifold, L: Layout, thickness: number, lift: number): Manifold {
  return lid.rotate([180, 0, 0]).translate(0, L.outer.y, L.outer.z + thickness + lift);
}

/** Rough filament estimate in grams (PLA 1.24 g/cm³, walls solid, ~20 % fill elsewhere). */
export function gramsOf(parts: Manifold[]): number {
  const cm3 = parts.reduce((s, p) => s + p.volume(), 0) / 1000;
  return Math.round(cm3 * 1.24 * 0.75);
}
