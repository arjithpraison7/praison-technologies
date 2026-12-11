"use client";

import { useState, type FormEvent } from "react";

// Static site (GitHub Pages): no server to receive the form, so it opens the
// visitor's own mail app with the message pre-filled. Swap for a form
// endpoint later if needed.
export const CONTACT_EMAIL = "info@praisontechnologies.eu.cc";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setError("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email address doesn't look right.");
      return;
    }
    setError("");

    const subject = `Message from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <span className="font-mono text-xs text-accent">06 — Contact</span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Say hello.
            </h2>
            <p className="mt-4 max-w-md text-muted">
              Questions, ideas or feedback about anything here — we&apos;d
              like to hear from you. You can also write to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          {sent ? (
            <div className="flex flex-col justify-center gap-3 rounded-2xl border border-border bg-surface p-8">
              <p className="text-foreground">
                Your mail app should have opened with your message — just hit
                send.
              </p>
              <p className="text-sm text-muted">
                Nothing opened? Email us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-accent hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .{" "}
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-accent hover:underline"
                >
                  Back to the form
                </button>
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span>
                    Name <span className="text-accent" aria-hidden="true">*</span>
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    aria-required="true"
                    className="rounded-lg border border-border bg-surface-2 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                  />
                </label>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span>
                    Email <span className="text-accent" aria-hidden="true">*</span>
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    aria-required="true"
                    className="rounded-lg border border-border bg-surface-2 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-sm">
                <span>
                  Message <span className="text-accent" aria-hidden="true">*</span>
                </span>
                <textarea
                  name="message"
                  required
                  aria-required="true"
                  rows={5}
                  className="resize-none rounded-lg border border-border bg-surface-2 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                />
              </label>

              {error && (
                <p role="alert" className="text-sm text-red-400">
                  {error}
                </p>
              )}

              <p className="text-xs text-muted">
                <span className="text-accent">*</span> Required
              </p>

              <button
                type="submit"
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
