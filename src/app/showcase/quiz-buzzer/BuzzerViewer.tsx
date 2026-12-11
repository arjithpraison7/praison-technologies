"use client";

import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import ModelViewer, { type ViewerPart } from "@/components/three/ModelViewer";

const TEAM = ["#e61e1e", "#1456ff", "#14c83c", "#ffbe00", "#aa28e6", "#ff6e00", "#00c8c8", "#ff3ca0"];

type Loaded = Record<string, THREE.BufferGeometry>;

const FILES = ["buzzer-base", "buzzer-band", "buzzer-lid", "host-box", "host-lid"];

export default function BuzzerViewer() {
  const [geo, setGeo] = useState<Loaded | null>(null);
  const [exploded, setExploded] = useState(true);
  const [team, setTeam] = useState(0);
  const [spin, setSpin] = useState(true);

  useEffect(() => {
    const loader = new STLLoader();
    Promise.all(
      FILES.map(async (f) => {
        const buf = await (await fetch(`/models/quiz-buzzer/${f}.stl`)).arrayBuffer();
        return [f, loader.parse(buf)] as const;
      }),
    ).then((pairs) => {
      const g: Loaded = Object.fromEntries(pairs);
      g["buzzer-lid"].rotateX(Math.PI); // exported top-face-down for printing; flip back
      setGeo(g);
    });
  }, []);

  const parts = useMemo(() => {
    const out: ViewerPart[] = [];
    if (!geo) return out;
    const lift = exploded ? 1 : 0;
    const place = (key: string, src: THREE.BufferGeometry, x: number, z: number, color: string, opacity?: number) => {
      const g = src.clone();
      g.translate(x, 0, z);
      out.push({ key, geometry: g, color, opacity });
    };
    place("base", geo["buzzer-base"], 0, 0, "#2a2f3d");
    place("band", geo["buzzer-band"], 0, 34 + lift * 14, TEAM[team], 0.55);
    place("lid", geo["buzzer-lid"], 0, 48 + lift * 32, TEAM[team]);
    place("host-box", geo["host-box"], 105, 0, "#2a2f3d");
    place("host-lid", geo["host-lid"], 105, 24 + lift * 16, "#d9dce3");
    return out;
  }, [geo, exploded, team]);

  useEffect(() => () => parts.forEach((p) => p.geometry.dispose()), [parts]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface">
      <ModelViewer parts={parts} fitKey="buzzer" autoRotate={spin} className="h-[380px] w-full sm:h-[520px]" />
      {!geo && <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">Loading 3D model…</div>}
      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
        {[
          ["Exploded", exploded, () => setExploded(true)],
          ["Assembled", !exploded, () => setExploded(false)],
        ].map(([label, on, fn]) => (
          <button
            key={label as string}
            type="button"
            onClick={fn as () => void}
            className={`rounded-full border px-3 py-1 text-xs backdrop-blur ${on ? "border-accent bg-accent/20 text-foreground" : "border-border bg-background/60 text-muted hover:text-foreground"}`}
          >
            {label as string}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSpin((s) => !s)}
          className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted backdrop-blur hover:text-foreground"
        >
          {spin ? "Pause" : "Spin"}
        </button>
      </div>
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
        <span className="mr-1 font-mono text-[11px] text-muted">team</span>
        {TEAM.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-label={`Team colour ${i + 1}`}
            onClick={() => setTeam(i)}
            className={`h-5 w-5 rounded-full border-2 ${team === i ? "border-foreground" : "border-transparent"}`}
            style={{ background: c }}
          />
        ))}
      </div>
    </div>
  );
}
