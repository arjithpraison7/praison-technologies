const SERVICES = [
  {
    title: "Web application development",
    description:
      "Server-rendered, SEO-friendly web apps with Next.js, TypeScript and Tailwind — from marketing sites to full customer-facing platforms.",
  },
  {
    title: "Mobile app development",
    description:
      "Native-quality Android and iOS apps built with Flutter, from first screen to app-store-ready release.",
  },
  {
    title: "Backend & API engineering",
    description:
      "Node.js and TypeScript APIs backed by PostgreSQL and Prisma — authentication, payments, background jobs and everything in between.",
  },
  {
    title: "E-commerce & marketplace platforms",
    description:
      "Multi-vendor storefronts with catalog and inventory management, order workflows, and integrated payments.",
  },
  {
    title: "Admin dashboards & internal tools",
    description:
      "Role-based back-office systems for managing operations, content and reporting — the ERM/ERP layer that keeps a business running.",
  },
  {
    title: "Ongoing support & maintenance",
    description:
      "Ongoing iteration after launch: bug fixes, new features, and keeping an eye on the systems already in production.",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs text-accent">01 — Services</span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            What we work on
          </h2>
          <p className="mt-4 text-muted">
            End-to-end software — from the first line of code to the systems
            that run every day.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.title} className="bg-surface p-7">
              <h3 className="font-medium text-foreground">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
