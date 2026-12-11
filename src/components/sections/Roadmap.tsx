const PRODUCTS = [
  {
    name: "Church ERM",
    status: "In development",
    description:
      "A relationship and resource management system built for congregations — a member directory, giving and tithing records, event and ministry scheduling, and communications, all in one place.",
    features: [
      "Member & household directory",
      "Giving and tithing tracking",
      "Event and ministry scheduling",
      "Congregation-wide communications",
    ],
  },
  {
    name: "Hospital Patient Management & ERM",
    status: "In development",
    description:
      "A patient management and resource system for clinics and hospitals — patient records, appointment scheduling, admissions and discharge, billing, and staff/resource management.",
    features: [
      "Patient records & history",
      "Appointment scheduling",
      "Admissions, discharge & billing",
      "Staff and resource management",
    ],
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs text-accent">04 — Roadmap</span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            What we&apos;re building next
          </h2>
          <p className="mt-4 text-muted">
            We&apos;re building our own vertical ERM
            products — engagement and resource management systems for
            organizations that run on more than spreadsheets. If your
            organization has similar needs, we&apos;d like to hear about it.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((product) => (
            <div
              key={product.name}
              className="flex flex-col gap-4 rounded-2xl border border-dashed border-border bg-surface/60 p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <span className="shrink-0 rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-accent-2">
                  {product.status}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-muted">
                {product.description}
              </p>

              <ul className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-sm text-foreground/90"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
          Interested in one of these?{" "}
          <a href="#contact" className="text-accent hover:underline">
            Get in touch
          </a>{" "}
          — feedback shapes what we build first.
        </div>
      </div>
    </section>
  );
}
