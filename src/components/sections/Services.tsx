const STACKS = [
  {
    id: "software",
    label: "Software",
    tagline: "Web, mobile and the systems behind them.",
    color: "text-accent",
    dot: "bg-accent",
    items: [
      {
        title: "Web applications",
        description:
          "Fast, SEO-friendly web apps with Next.js, TypeScript and Tailwind — from marketing sites to full customer-facing platforms.",
      },
      {
        title: "Mobile apps",
        description:
          "Android and iOS apps built with Flutter, from first screen to app-store release.",
      },
      {
        title: "Backends & APIs",
        description:
          "Node.js APIs on PostgreSQL — authentication, payments, background jobs and everything in between.",
      },
      {
        title: "E-commerce & dashboards",
        description:
          "Storefronts, inventory and order workflows, and the role-based admin tools that run operations.",
      },
    ],
  },
  {
    id: "hardware",
    label: "Hardware",
    tagline: "Electronics and firmware that talk to the real world.",
    color: "text-accent-2",
    dot: "bg-accent-2",
    items: [
      {
        title: "Embedded firmware",
        description:
          "STM32 and ESP32 microcontrollers, bare-metal or RTOS, up to embedded Linux on application processors.",
      },
      {
        title: "PCB design & prototyping",
        description:
          "KiCad schematics and layouts — from a breadboard idea to a working, assembled board.",
      },
      {
        title: "IoT & connected devices",
        description:
          "Wi-Fi and Bluetooth sensors, data loggers and dashboards that connect devices to the cloud.",
      },
      {
        title: "Interactive devices",
        description:
          "Touchscreens, lights, sound and sensors, combined into devices people enjoy using.",
      },
    ],
  },
  {
    id: "design",
    label: "3D Printing & Design",
    tagline: "Physical products, from CAD to the finished piece.",
    color: "text-amber-300",
    dot: "bg-amber-300",
    items: [
      {
        title: "Product & enclosure design",
        description:
          "CAD-designed enclosures, fixtures and mechanical parts that fit the electronics inside them.",
      },
      {
        title: "Rapid prototyping",
        description:
          "3D-printed iterations, from a first sketch to a part that fits, works and lasts.",
      },
      {
        title: "Custom gifts",
        description:
          "Personalised, programmable keepsakes — photo frames, lights and messages built for one person.",
      },
      {
        title: "Innovative designs",
        description:
          "One-of-a-kind pieces and small batches that bring software, electronics and print together.",
      },
    ],
  },
];

export default function Services() {
  return (
    <section id="stacks" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs text-accent">01 — Stacks</span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Three stacks, one studio
          </h2>
          <p className="mt-4 text-muted">
            Software, hardware and 3D printing under one roof — so the app,
            the electronics and the enclosure around them are designed to
            fit together from the start.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {STACKS.map((stack, index) => (
            <div
              key={stack.id}
              className="flex flex-col rounded-2xl border border-border bg-surface p-7"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-xs ${stack.color}`}
                >{`0${index + 1}`}</span>
                <span className={`h-px flex-1 ${stack.dot} opacity-40`} />
              </div>
              <h3 className="mt-4 text-xl font-semibold">{stack.label}</h3>
              <p className={`mt-1 text-sm ${stack.color}`}>{stack.tagline}</p>

              <ul className="mt-6 flex flex-col gap-5">
                {stack.items.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${stack.dot}`}
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
