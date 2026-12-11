import Link from "next/link";

const ITEMS = [
  {
    href: "/showcase/quiz-buzzer/",
    image: "/showcase/quiz-buzzer.webp",
    tag: "Prototype · Hardware + Firmware + 3D Design",
    tagColor: "text-accent-2",
    title: "Bible Quiz Buzzer Set",
    text: "Wireless team buzzers that glow in their team colour, and a quiz box that serves a live scoreboard to any phone or projector. ESP32-C3, ESP-NOW and a three-part printed enclosure.",
    cta: "Explore in 3D",
  },
  {
    href: "/tools/enclosure/",
    image: "/showcase/enclosure.webp",
    tag: "Free tool · 3D Printing & Design",
    tagColor: "text-amber-300",
    title: "Enclosure Generator",
    text: "Design a 3D-printable case for a Raspberry Pi, Pico, ESP32 or Arduino in your browser — standoffs, connector cut-outs, press-fit or screw lid — and download print-ready STLs.",
    cta: "Open the tool",
  },
];

const BENCH = ["Verse Builder Blocks", "Who Am I? Character Cards", "Story Sequence Board", "Walls of Jericho", "Memory-Verse Simon", "Books of the Bible Tower"];

export default function Showcase() {
  return (
    <section id="showcase" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs text-accent">02 — Showcase</span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">From the workbench</h2>
          <p className="mt-4 text-muted">
            Hardware we’ve designed end to end — circuit, firmware and printed enclosure — and tools we’ve
            built along the way. Open them, turn them around, use them.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/60"
            >
              <div className="aspect-[16/9] overflow-hidden border-b border-border bg-surface-2">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimisation */}
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-7">
                <span className={`font-mono text-xs ${item.tagColor}`}>{item.tag}</span>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.text}</p>
                <span className="mt-auto pt-2 text-sm font-medium text-accent">
                  {item.cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface/60 p-6">
          <span className="font-mono text-xs text-muted">On the bench</span>
          <div className="mt-3 flex flex-wrap gap-2">
            {BENCH.map((b) => (
              <span key={b} className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-foreground/90">
                {b}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">More electronic Bible games in design — physical companions to our kids’ Bible-games app.</p>
        </div>
      </div>
    </section>
  );
}
