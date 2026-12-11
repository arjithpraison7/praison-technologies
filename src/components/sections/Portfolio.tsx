const PROJECTS = [
  {
    name: "Smart Eco Mart",
    kind: "Grocery & essentials delivery marketplace",
    description:
      "A two-sided delivery marketplace built for a grocery & essentials business — a customer storefront and a seller/admin dashboard sharing one backend, covering everything from checkout to vendor payouts.",
    stack: [
      "Flutter (Web + Android)",
      "Node.js / Express",
      "PostgreSQL / Prisma",
      "Firebase Auth & Push",
      "Razorpay",
    ],
    highlights: [
      "Separate customer and seller/admin apps from one backend",
      "Firebase sign-in plus a Razorpay checkout, cash-on-delivery by default",
      "Vendor settlement engine, promo codes, and delivery/pickup workflows",
      "Bilingual product, chosen per account (English + Tamil)",
    ],
  },
  {
    name: "Eddy Schuhmeister",
    kind: "E-commerce migration off Wix Stores",
    description:
      "A self-hosted rebuild of a live Wix Stores shoe shop — full bilingual storefront and an admin panel that replaces the Wix back office entirely, with no Wix account required to run the business.",
    stack: ["Next.js 15 (App Router)", "TypeScript", "Tailwind v4", "PostgreSQL / Prisma"],
    highlights: [
      "Storefront, cart and checkout matching the original site, German and English",
      "Full admin CRUD for products, categories, orders and homepage content",
      "Catalog of 34 products and 87 images migrated straight from the live Wix site",
      "Mobile-first, verified through the full purchase flow at 375px",
    ],
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs text-accent">02 — Work</span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Projects
          </h2>
          <p className="mt-4 text-muted">
            A selection of what we&apos;ve built — real businesses running on
            software we designed.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <div
              key={project.name}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-8"
            >
              <div>
                <h3 className="text-xl font-semibold">{project.name}</h3>
                <p className="mt-1 text-sm text-accent-2">{project.kind}</p>
              </div>

              <p className="text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <ul className="flex flex-col gap-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2.5 text-sm text-foreground/90"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
