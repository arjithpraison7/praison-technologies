"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import type { Manifold } from "manifold-3d";
import ModelViewer, { geometryFrom, type ViewerPart } from "@/components/three/ModelViewer";
import { loadManifold } from "@/lib/manifold";
import {
  PRESETS,
  buildEnclosure,
  clonePreset,
  gramsOf,
  newId,
  placeLid,
  type Cutout,
  type EnclosureParams,
  type Face,
  type Layout,
} from "@/lib/enclosure";
import { download, toStl } from "@/lib/stl";

type View = "assembled" | "exploded" | "box" | "lid";

const FACES: { value: Face; label: string }[] = [
  { value: "front", label: "Front (y = 0)" },
  { value: "back", label: "Back" },
  { value: "left", label: "Left (x = 0)" },
  { value: "right", label: "Right" },
  { value: "lid", label: "Lid" },
];

// ---- share links: params <-> URL hash ------------------------------------------
function encodeParams(p: EnclosureParams) {
  const json = JSON.stringify(p);
  return btoa(String.fromCharCode(...new TextEncoder().encode(json)))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodeParams(s: string): EnclosureParams | null {
  try {
    const b = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(b, (c) => c.charCodeAt(0))));
    return p?.board && p?.lid && Array.isArray(p.cutouts) ? p : null;
  } catch {
    return null;
  }
}

// ---- small form controls ----------------------------------------------------------
function Num({ label, value, onChange, step = 0.1, min, max, unit = "mm", hint }: {
  label: string; value: number; onChange: (v: number) => void;
  step?: number; min?: number; max?: number; unit?: string; hint?: string;
}) {
  // Keep what the user is typing (e.g. "1." or ""), but follow outside changes such as a new preset.
  const [text, setText] = useState(String(value));
  const [shown, setShown] = useState(value);
  if (value !== shown) {
    setShown(value);
    setText(String(value));
  }
  return (
    <label className="flex flex-col gap-1 text-xs text-muted" title={hint}>
      {label}
      <span className="flex items-center rounded-lg border border-border bg-surface-2 focus-within:border-accent">
        <input
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          max={max}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const v = parseFloat(e.target.value);
            if (Number.isFinite(v)) onChange(min !== undefined ? Math.max(min, v) : v);
          }}
          className="w-full min-w-0 bg-transparent px-2.5 py-1.5 text-sm text-foreground outline-none"
        />
        {unit && <span className="pr-2.5 font-mono text-[11px]">{unit}</span>}
      </span>
    </label>
  );
}

function Section({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="border-b border-border pb-5 pt-5 first:pt-0">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

const smallBtn =
  "rounded-full border border-border px-3 py-1 text-xs text-muted transition-colors hover:bg-surface-2 hover:text-foreground";

// ---- the tool ----------------------------------------------------------------------
export default function EnclosureTool() {
  const [preset, setPreset] = useState(0);
  const [p, setP] = useState<EnclosureParams>(() => clonePreset(0));
  const [view, setView] = useState<View>("exploded");
  const [parts, setParts] = useState<ViewerPart[]>([]);
  const [info, setInfo] = useState<{ layout: Layout; grams: number; ms: number } | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const built = useRef<{ box: Manifold; lid: Manifold } | null>(null);
  const [fitKey, setFitKey] = useState("0");

  // Opened from a share link? Apply it once the geometry engine is ready.
  useEffect(() => {
    loadManifold().then(() => {
      const m = location.hash.match(/p=([\w-]+)/);
      const fromLink = m && decodeParams(m[1]);
      if (fromLink) {
        setPreset(PRESETS.length - 1);
        setP(fromLink);
        setFitKey("link");
      }
    });
  }, []);

  const update = (fn: (draft: EnclosureParams) => void) =>
    setP((prev) => {
      const next: EnclosureParams = JSON.parse(JSON.stringify(prev));
      fn(next);
      return next;
    });

  // rebuild geometry (debounced)
  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const m = await loadManifold();
        if (cancelled) return;
        const t0 = performance.now();
        const { box, lid, layout: L } = buildEnclosure(m, p);
        built.current?.box.delete();
        built.current?.lid.delete();
        built.current = { box, lid };

        const geo = (x: Manifold) => {
          const mesh = x.getMesh();
          return geometryFrom(mesh.vertProperties, mesh.numProp, mesh.triVerts);
        };
        const next: ViewerPart[] = [];
        const lift = view === "exploded" ? Math.max(20, L.outer.z * 0.9) : 0;
        if (view !== "lid") next.push({ key: "box", geometry: geo(box), color: "#3a4256" });
        if (view === "lid") {
          next.push({ key: "lid", geometry: geo(lid), color: "#7c8cff" });
        } else if (view !== "box") {
          const placed = placeLid(lid, L, p.lid.thickness, lift);
          next.push({ key: "lid", geometry: geo(placed), color: "#7c8cff", opacity: view === "assembled" ? 0.45 : 1 });
          placed.delete();
        }
        if (view !== "lid") {
          // the board itself, so you can see what goes where
          const pcb = new THREE.BoxGeometry(p.board.l, p.board.w, p.board.t);
          pcb.translate(L.board.x + p.board.l / 2, L.board.y + p.board.w / 2, L.board.z + p.board.t / 2);
          next.push({ key: "pcb", geometry: pcb, color: "#16a34a", opacity: 0.85 });
        }
        setParts((old) => {
          old.forEach((o) => o.geometry.dispose());
          return next;
        });
        setInfo({ layout: L, grams: gramsOf([box, lid]), ms: performance.now() - t0 });
        setStatus("ready");
        setError("");
      } catch (e) {
        console.error(e);
        setStatus("error");
        setError(e instanceof Error ? e.message : String(e));
      }
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [p, view]);

  const choosePreset = (i: number) => {
    setPreset(i);
    setP(clonePreset(i));
    setFitKey(`preset-${i}-${Date.now()}`);
  };

  const setCut = (id: string, patch: Partial<Cutout>) =>
    update((d) => {
      const c = d.cutouts.find((x) => x.id === id);
      if (c) Object.assign(c, patch);
    });

  const shareLink = useMemo(() => `#p=${encodeParams(p)}`, [p]);
  const note = PRESETS[preset]?.note;
  const L = info?.layout;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
      {/* ---------------- controls ---------------- */}
      <div className="order-2 lg:order-1">
        <Section title="Board">
          <select
            value={preset}
            onChange={(e) => choosePreset(Number(e.target.value))}
            className="mb-3 w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          >
            {PRESETS.map((pr, i) => (
              <option key={pr.name} value={i}>{pr.name}</option>
            ))}
          </select>
          {note && <p className="mb-3 text-xs text-muted">{note}</p>}
          <div className="grid grid-cols-3 gap-2">
            <Num label="Length" value={p.board.l} min={5} onChange={(v) => update((d) => { d.board.l = v; })} />
            <Num label="Width" value={p.board.w} min={5} onChange={(v) => update((d) => { d.board.w = v; })} />
            <Num label="Thickness" value={p.board.t} min={0.4} onChange={(v) => update((d) => { d.board.t = v; })} />
          </div>
        </Section>

        <Section
          title={`Mounting holes (${p.holes.length})`}
          aside={<button type="button" className={smallBtn} onClick={() => update((d) => { d.holes.push({ x: 3.5, y: 3.5 }); })}>+ Hole</button>}
        >
          {p.holes.length === 0 && <p className="mb-3 text-xs text-muted">No holes — the board rests on the floor.</p>}
          <div className="flex flex-col gap-2">
            {p.holes.map((h, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">
                <Num label={`Hole ${i + 1} x`} value={h.x} onChange={(v) => update((d) => { d.holes[i].x = v; })} />
                <Num label="y" value={h.y} onChange={(v) => update((d) => { d.holes[i].y = v; })} />
                <button type="button" aria-label="Remove hole" className={`${smallBtn} mb-1`} onClick={() => update((d) => { d.holes.splice(i, 1); })}>×</button>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Num label="Standoff height" value={p.standoffHeight} min={0} onChange={(v) => update((d) => { d.standoffHeight = v; })} />
            <Num label="Standoff Ø" value={p.standoffDiameter} min={2} onChange={(v) => update((d) => { d.standoffDiameter = v; })} />
            <Num label="Pilot hole Ø" value={p.pilotDiameter} min={0.5} hint="Self-tapping pilot: M2 ≈ 1.8, M2.5 ≈ 2.2, M3 ≈ 2.6" onChange={(v) => update((d) => { d.pilotDiameter = v; })} />
          </div>
        </Section>

        <Section title="Box">
          <div className="grid grid-cols-3 gap-2">
            <Num label="Clearance" value={p.clearance} min={0} hint="Gap between the board edge and the inner wall" onChange={(v) => update((d) => { d.clearance = v; })} />
            <Num label="Headroom" value={p.headroom} min={1} hint="Board top surface to the underside of the lid" onChange={(v) => update((d) => { d.headroom = v; })} />
            <Num label="Corner radius" value={p.cornerRadius} min={0} onChange={(v) => update((d) => { d.cornerRadius = v; })} />
            <Num label="Wall" value={p.wall} min={0.8} onChange={(v) => update((d) => { d.wall = v; })} />
            <Num label="Floor" value={p.floor} min={0.8} onChange={(v) => update((d) => { d.floor = v; })} />
          </div>
        </Section>

        <Section title="Lid">
          <div className="mb-3 flex gap-2">
            {(["friction", "screws"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => update((d) => { d.lid.style = s; })}
                className={`flex-1 rounded-full border px-3 py-1.5 text-xs ${p.lid.style === s ? "border-accent bg-accent/15 text-foreground" : "border-border text-muted hover:bg-surface-2"}`}
              >
                {s === "friction" ? "Press-fit lid" : "4 × M3 screws"}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Num label="Thickness" value={p.lid.thickness} min={0.8} onChange={(v) => update((d) => { d.lid.thickness = v; })} />
            <Num label="Lip depth" value={p.lid.lipDepth} min={1} onChange={(v) => update((d) => { d.lid.lipDepth = v; })} />
            <Num label="Lip fit gap" value={p.lid.fit} min={0} step={0.05} hint="0.15–0.25 for a press fit; more if your printer runs wide" onChange={(v) => update((d) => { d.lid.fit = v; })} />
          </div>
          <label className="mt-3 flex items-center gap-2 text-xs text-muted">
            <input type="checkbox" checked={p.lid.vents} onChange={(e) => update((d) => { d.lid.vents = e.target.checked; })} />
            Ventilation slots
          </label>
        </Section>

        <Section
          title={`Cut-outs (${p.cutouts.length})`}
          aside={
            <button
              type="button"
              className={smallBtn}
              onClick={() => update((d) => {
                d.cutouts.push({ id: newId(), label: "New", face: "front", shape: "rect", pos: d.board.l / 2, v: 2, w: 8, h: 4 });
              })}
            >
              + Cut-out
            </button>
          }
        >
          <p className="mb-3 text-xs text-muted">
            Positions are in board coordinates from its front-left corner. On walls, “height” is the centre
            above the board’s top surface; on the lid it is the y position.
          </p>
          <div className="flex flex-col gap-3">
            {p.cutouts.map((c) => (
              <div key={c.id} className="rounded-xl border border-border bg-surface p-3">
                <div className="mb-2 flex items-center gap-2">
                  <input
                    value={c.label}
                    onChange={(e) => setCut(c.id, { label: e.target.value })}
                    className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1 text-sm font-medium text-foreground outline-none focus:border-border"
                  />
                  <select value={c.face} onChange={(e) => setCut(c.id, { face: e.target.value as Face })} className="rounded-md border border-border bg-surface-2 px-2 py-1 text-xs">
                    {FACES.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
                  </select>
                  <select value={c.shape} onChange={(e) => setCut(c.id, { shape: e.target.value as Cutout["shape"] })} className="rounded-md border border-border bg-surface-2 px-2 py-1 text-xs">
                    <option value="rect">Rect</option>
                    <option value="circle">Round</option>
                  </select>
                  <button type="button" aria-label="Remove cut-out" className={smallBtn} onClick={() => update((d) => { d.cutouts = d.cutouts.filter((x) => x.id !== c.id); })}>×</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Num label={c.face === "left" || c.face === "right" ? "y" : "x"} value={c.pos} onChange={(v) => setCut(c.id, { pos: v })} />
                  <Num label={c.face === "lid" ? "y" : "Height"} value={c.v} onChange={(v) => setCut(c.id, { v })} />
                  <Num label={c.shape === "circle" ? "Ø" : "Width"} value={c.w} min={0.5} onChange={(v) => setCut(c.id, { w: v })} />
                  {c.shape === "rect" ? <Num label={c.face === "lid" ? "Depth" : "Tall"} value={c.h} min={0.5} onChange={(v) => setCut(c.id, { h: v })} /> : <span />}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* ---------------- preview ---------------- */}
      <div className="order-1 lg:order-2">
        <div className="lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface">
            <ModelViewer parts={parts} fitKey={`${fitKey}-${view === "lid" ? "lid" : "box"}`} className="h-[360px] w-full sm:h-[480px]" />
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {(["exploded", "assembled", "box", "lid"] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  className={`rounded-full border px-3 py-1 text-xs backdrop-blur ${view === v ? "border-accent bg-accent/20 text-foreground" : "border-border bg-background/60 text-muted hover:text-foreground"}`}
                >
                  {v === "lid" ? "Lid (print side)" : v[0].toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>
            {status === "loading" && (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">Loading geometry engine…</div>
            )}
            <p className="pointer-events-none absolute bottom-3 left-3 font-mono text-[11px] text-muted">drag to orbit · scroll to zoom · right-drag to pan</p>
          </div>

          {status === "error" && <p className="mt-3 text-sm text-red-400">Couldn’t build this shape: {error}</p>}

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <Stat label="Outside" value={L ? `${L.outer.x.toFixed(1)} × ${L.outer.y.toFixed(1)} × ${(L.outer.z + p.lid.thickness).toFixed(1)}` : "—"} unit="mm" />
            <Stat label="Inside" value={L ? `${L.inner.x.toFixed(1)} × ${L.inner.y.toFixed(1)} × ${L.inner.z.toFixed(1)}` : "—"} unit="mm" />
            <Stat label="Filament (est.)" value={info ? `~${info.grams}` : "—"} unit="g PLA" />
            <Stat label="Built in" value={info ? info.ms.toFixed(0) : "—"} unit="ms" />
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={status !== "ready"}
              onClick={() => built.current && download(toStl(built.current.box), "enclosure-box.stl")}
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              Download box STL
            </button>
            <button
              type="button"
              disabled={status !== "ready"}
              onClick={() => built.current && download(toStl(built.current.lid), "enclosure-lid.stl")}
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              Download lid STL
            </button>
            <button
              type="button"
              onClick={async () => {
                const url = `${location.origin}${location.pathname}${shareLink}`;
                history.replaceState(null, "", shareLink);
                await navigator.clipboard?.writeText(url).catch(() => {});
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
            >
              {copied ? "Link copied ✓" : "Copy share link"}
            </button>
          </div>
          <p className="mt-3 text-xs text-muted">
            STLs are in millimetres and already in print orientation (lid top-face down). Print in PLA or PETG,
            0.2 mm layers, no supports needed for most cut-outs.
          </p>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface px-3 py-2.5">
      <div className="text-[11px] text-muted">{label}</div>
      <div className="font-mono text-sm text-foreground">
        {value} <span className="text-[11px] text-muted">{unit}</span>
      </div>
    </div>
  );
}
