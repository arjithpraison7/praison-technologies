import type { Metadata } from "next";
import Link from "next/link";
import BuzzerViewer from "./BuzzerViewer";

export const metadata: Metadata = {
  title: "Bible Quiz Buzzer Set — Praison Technologies",
  description:
    "Wireless team buzzers and a projector scoreboard for church and Sunday-school Bible quizzes: ESP32-C3 firmware, ESP-NOW radio and a 3D-printed enclosure.",
};

const SPECS = [
  ["Teams", "Up to 8, each buzzer glows in its team colour"],
  ["Radio", "ESP-NOW broadcast, 2.4 GHz — no router or internet needed"],
  ["Scoreboard", "Quiz box runs its own Wi-Fi; any phone, laptop or projector shows the scores"],
  ["Game logic", "First press wins · wrong answer locks that team out · points, names, timer"],
  ["Power", "1S LiPo, USB-C charging, deep sleep after 30 min idle"],
  ["Enclosure", "Three printed parts: base, translucent light band, team-colour lid"],
];

const BUILD = [
  { stack: "Hardware", color: "text-accent-2", items: ["ESP32-C3 SuperMini per unit", "WS2812 LED light band", "60 mm arcade button, piezo, LiPo + TP4056"] },
  { stack: "Firmware", color: "text-accent", items: ["Shared ESP-NOW protocol library", "Host: captive-portal web scoreboard", "Buzzer: team setup mode, battery sense, sleep"] },
  { stack: "3D Design", color: "text-amber-300", items: ["Parametric OpenSCAD model", "Verse embossed on the underside", "Prints without supports"] },
];

export default function QuizBuzzerPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <Link href="/#showcase" className="font-mono text-xs text-muted hover:text-foreground">
        ← Showcase
      </Link>
      <div className="mb-10 mt-4 max-w-2xl">
        <span className="font-mono text-xs text-accent-2">Prototype v0.1 · Hardware + Firmware + 3D Design</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Bible Quiz Buzzer Set</h1>
        <p className="mt-4 text-muted">
          Wireless team buzzers for Bible quizzes in Sunday schools, youth groups and church events. The
          quiz master reads a question, the buzzers light up, and the first team to press gets to answer —
          with the scoreboard up on a projector.
        </p>
      </div>

      <BuzzerViewer />
      <p className="mt-3 text-xs text-muted">
        The real CAD model: buzzer (left) and quiz box (right). Drag to orbit, pick a team colour.
      </p>

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 className="text-xl font-semibold">What it does</h2>
          <dl className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface">
            {SPECS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-4 px-5 py-3 text-sm">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-xl font-semibold">How it’s built</h2>
          <div className="mt-5 grid gap-4">
            {BUILD.map((b) => (
              <div key={b.stack} className="rounded-2xl border border-border bg-surface p-5">
                <h3 className={`text-sm font-semibold ${b.color}`}>{b.stack}</h3>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm text-muted">
                  {b.items.map((i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
        <span className="italic text-accent-2">
          “Let the word of Christ dwell in you richly in all wisdom.” — Colossians 3:16
        </span>
        <p className="mt-3">
          Want a set for your church or Sunday school?{" "}
          <Link href="/#contact" className="text-accent hover:underline">Get in touch</Link>.
        </p>
      </div>
    </div>
  );
}
