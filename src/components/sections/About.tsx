const POINTS = [
  {
    title: "Full-stack, literally",
    description:
      "Software, electronics and the printed enclosure around them are designed together, instead of being stitched together after the fact.",
  },
  {
    title: "Built to be used",
    description:
      "Payments and inventory, sensors and firmware updates, parts that fit — the detail that makes things work day to day, not just in a demo.",
  },
  {
    title: "Direct and hands-on",
    description:
      "The people who design the software are the people who write it — nothing gets lost between the idea and the code.",
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <span className="font-mono text-xs text-accent">05 — About</span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              From code to things you can hold.
            </h2>
            <p className="mt-4 text-muted">
              Praison Technologies builds things that have to actually work —
              from the storefront a customer sees and the admin tools behind
              it, to the circuit board, firmware and 3D-printed case of a
              device on someone&apos;s desk.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-1">
            {POINTS.map((point) => (
              <div key={point.title} className="border-l-2 border-accent pl-5">
                <h3 className="font-medium">{point.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
