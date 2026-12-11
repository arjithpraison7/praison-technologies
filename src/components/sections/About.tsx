const POINTS = [
  {
    title: "Full-stack by default",
    description:
      "One team across web, mobile and backend, so the pieces are designed to fit together instead of being stitched together after the fact.",
  },
  {
    title: "Built to run a real business",
    description:
      "Payments, inventory, settlement, multi-language content — the operational detail that makes software usable day to day, not just at launch.",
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
            <span className="font-mono text-xs text-accent">04 — About</span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Software built to be used.
            </h2>
            <p className="mt-4 text-muted">
              Praison Technologies builds production software that has to
              actually work — from the storefront a customer sees to the
              admin tools that run operations behind it.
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
