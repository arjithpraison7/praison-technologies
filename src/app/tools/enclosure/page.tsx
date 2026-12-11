import type { Metadata } from "next";
import Link from "next/link";
import EnclosureTool from "./EnclosureTool";

export const metadata: Metadata = {
  title: "Enclosure Generator — Praison Technologies",
  description:
    "Design a 3D-printable case for your Raspberry Pi, Pico, ESP32 or Arduino in the browser: mounting standoffs, connector cut-outs, press-fit or screw lid. Download print-ready STLs.",
};

export default function EnclosurePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <Link href="/#showcase" className="font-mono text-xs text-muted hover:text-foreground">
        ← Showcase
      </Link>
      <div className="mb-10 mt-4 max-w-2xl">
        <span className="font-mono text-xs text-amber-300">Free tool · 3D Printing &amp; Design</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Enclosure Generator</h1>
        <p className="mt-4 text-muted">
          Pick a board — or enter your own — add the connector cut-outs, and get a print-ready box and lid
          with mounting standoffs. Everything runs in your browser; nothing is uploaded.
        </p>
      </div>
      <EnclosureTool />
    </div>
  );
}
