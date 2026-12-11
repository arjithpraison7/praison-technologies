export default function Hero() {
  return (
    <section className="bg-grid relative overflow-hidden border-b border-border">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(124,140,255,0.16), transparent)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-28 sm:py-36">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
          Software · Hardware · 3D Printing
        </span>

        <h1 className="text-balance max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Ideas, <span className="text-accent">built right.</span>
        </h1>

        <p className="max-w-xl text-balance text-lg text-muted">
          Praison Technologies brings ideas to life across three stacks —
          software, embedded hardware, and 3D printing &amp; design. From web
          and mobile apps to custom electronics, enclosures and one-of-a-kind
          gifts.
        </p>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <a
            href="#contact"
            className="rounded-full bg-foreground px-6 py-3 text-center text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Get in touch
          </a>
          <a
            href="#showcase"
            className="rounded-full border border-border px-6 py-3 text-center text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            See what we build
          </a>
        </div>
      </div>
    </section>
  );
}
