# Praison Technologies — marketing site

The company website for Praison Technologies: services, portfolio, product
roadmap and a contact form.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind v4, built as a **static
export** (`output: "export"` → `out/`) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

Domain: `www.praisontechnologies.eu.cc` (`public/CNAME`), DNS on Cloudflare.
The contact form has no backend: it opens the visitor's mail app with the
message pre-filled, addressed to `info@praisontechnologies.eu.cc`.

## Showcase & tools

- `/showcase/quiz-buzzer/` — the Bible Quiz Buzzer prototype with an interactive
  3D model (STLs in `public/models/quiz-buzzer/`, exported from the private
  `praison-hardware` repo at web resolution).
- `/tools/enclosure/` — Enclosure Generator: parametric 3D-printable cases,
  built in the browser with manifold-3d (WASM CSG) + three.js; STL download and
  share links. Geometry in `src/lib/enclosure.ts`, presets at the top.
  `npm run copy-wasm` (run automatically before dev/build) copies the WASM into
  `public/wasm/` (gitignored).
- Card images in `public/showcase/` are cropped screenshots of those viewers.

## Structure

```
src/app/            layout, page, globals.css, the contact Server Action
src/components/      Header, Footer, Logo
src/components/sections/   Hero, Services, Portfolio, Roadmap, About, Contact
```

Each homepage section is one component in `src/components/sections/`, in
the order it renders on `src/app/page.tsx`.

## Content to revisit

- **Contact email** — `info@praisontechnologies.eu.cc` (constant in
  `Contact.tsx`, also in `Footer.tsx`) only works once Cloudflare Email
  Routing forwards it to a real inbox.
- **Contact form delivery** — mailto only. For a real form, post to a form
  endpoint (e.g. Apps Script → Sheet, or a Cloudflare Worker).
- **Portfolio case studies** (`Portfolio.tsx`) — copy for Smart Eco Mart and
  Eddy Schuhmeister is written from each project's own README. Update it if
  the engagement details change.
- **Roadmap** (`Roadmap.tsx`) — Church ERM and Hospital Patient Management &
  ERM are listed as "In development." Update the status badges once either
  ships or is dropped.
