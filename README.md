<div align="center">

<img src="public/assets/logo-icon.png" alt="Nyx" width="88" />

# Nyx — Website

**One launcher for all your game tools.**

Marketing site, Discord sign-in and account dashboard for [Nyx](https://nyx.thur.dev) — the Windows
launcher that hosts a catalog of game tools and keeps a live detection status on every one of them.

<img src="docs/screenshots/landing.png" alt="Nyx landing page" width="880" />

</div>

---

## What this is

Nyx is the umbrella launcher for a mixed catalog of game tools — cheats & loaders, automation,
companion bots, calculators and utilities — behind one Discord account. It installs, updates,
launches and closes each tool, and surfaces the detection status (`Undetected` / `Own risk` /
`Detected`) before anything is launched.

This repository is the **web** side of that product:

| Route        | What it does                                                                       |
| ------------ | ---------------------------------------------------------------------------------- |
| `/`          | Landing page — hero, feature bento, catalog, demo, live pricing, FAQ               |
| `/login`     | Discord sign-in                                                                    |
| `/dashboard` | Owned tools with licence countdowns, the download gate, and the market             |

> **The launcher is not a public download.** Access is gated: sign in, take a plan, and the Windows
> build unlocks on the account. The dashboard is where that unlock and the licence countdowns live.

Nyx supersedes the earlier **TBHTools** brand — TBH Tools is now one of the tools inside the catalog.

## Screens

<table>
<tr>
<td width="50%"><img src="docs/screenshots/launcher-mock.png" alt="Launcher recreation in the hero" /></td>
<td width="50%"><img src="docs/screenshots/features.png" alt="Feature bento grid" /></td>
</tr>
<tr>
<td align="center"><sub>The hero recreates the real launcher's Collection screen in CSS</sub></td>
<td align="center"><sub>Hairline bento grid with animated banner</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/login.png" alt="Discord sign-in" /></td>
<td width="50%"><img src="docs/screenshots/dashboard.png" alt="Account dashboard" /></td>
</tr>
<tr>
<td align="center"><sub>Discord-only sign-in</sub></td>
<td align="center"><sub>Licence countdowns and the download gate</sub></td>
</tr>
</table>

## Tech

| Piece      | Choice                                                                    |
| ---------- | ------------------------------------------------------------------------- |
| Framework  | React 18 + TypeScript, built with Vite 6                                  |
| Styling    | Tailwind CSS 3, tokens mirrored from the launcher                          |
| Motion     | Framer Motion for scroll reveals, plain CSS keyframes for hero + ambience |
| Icons      | lucide-react (same set the launcher uses)                                 |
| Routing    | react-router-dom                                                          |
| Hosting    | Static build; `vercel.json` rewrites every non-asset path to `index.html` |

## Getting started

```bash
git clone https://github.com/the-project-nyx/website.git
cd website
npm install
cp .env.example .env    # optional — see Configuration
npm run dev             # http://localhost:5173
```

| Script              | What it does                            |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Vite dev server with HMR                |
| `npm run build`     | Typecheck, then production build to `dist/` |
| `npm run preview`   | Serve the built `dist/` locally         |
| `npm run typecheck` | `tsc` only, no emit                     |

## Configuration

Both variables are optional — the site runs without a `.env`.

```ini
# Backend the launcher already talks to
VITE_API_URL=https://api-drab-mu-13.vercel.app

# Discord OAuth application for the *web* client
VITE_DISCORD_CLIENT_ID=
```

**`VITE_DISCORD_CLIENT_ID`** — while this is unset, `/login` opens a **preview session** with
sample data rather than pretending to authenticate, and every screen that renders account data says
so on the page. To turn on the real flow: create a Discord OAuth app, allow `<origin>/login` as a
redirect URI, and set the variable.

### Backend status

The launcher runs its Discord OAuth exchange inside the Electron main process, so a few pieces are
still missing on the web side:

- `GET /api/payment/plans` — **public**, fetched for real; the pricing section and the market price
  come from here.
- `GET /api/products`, `GET /api/notifications` — answer `401` without a bearer token. There is no
  web OAuth callback yet, so the dashboard falls back to `src/data/demo.ts`.

Everything renders from the real response shapes in `src/lib/api.ts`, so wiring auth lights the
dashboard up without UI changes.

## Layout

```
public/assets/        logo, favicons, OG card, app screenshot
public/               robots.txt · sitemap.xml · llms.txt
src/
  components/         nav, footer, launcher recreation, motion helpers, background
  sections/           landing sections (hero, features, catalog, pricing, faq, cta)
  pages/              Landing · Login · Dashboard
  lib/                api client · session · licence maths
  data/               copy, categories, FAQ, sample data
  index.css           tokens, base layer, hero/shimmer keyframes
tailwind.config.js    colour + type tokens, shared with the launcher
docs/screenshots/     images used by this README
```

## Design system

Colour and type tokens are kept in step with `launcher/tailwind.config.js` so the site and the app
read as one product.

| Token         | Value                                              |
| ------------- | -------------------------------------------------- |
| Surfaces      | `#000000` · `#1A1A1A` · `#2D2D2D`                   |
| Accent ramp   | `#9CD45B` · `#B4E37D` · `#7FB83E` · `#3F6321`        |
| Status        | `#9CD45B` undetected · `#FF8C42` own risk · `#E63946` detected |
| Type          | Manrope (800 for display), JetBrains Mono for labels |
| Accent glow   | `0 0 20px rgba(156, 212, 91, 0.3)`                  |

Dark theme only — there is no light theme, and none is planned.

### Motion

Hero and ambient motion are plain CSS keyframes; scroll-triggered work is Framer Motion.

| Animation                    | Where it runs                                        |
| ---------------------------- | ---------------------------------------------------- |
| `rise` — 0.7s, staggered     | Hero entrance, delays via a `--rise-delay` variable  |
| `float` — 3s loop            | Ghost cards and floating pills                       |
| `glowSweep` / `glowPulse` — 5s | Hero backdrop layers                                |
| `eq`                         | Bar wall behind the "Built to deliver" banner        |
| `marquee`                    | Category strip, duplicated track for a seamless loop |
| `shimmer`                    | Hover shine on primary buttons                       |

`prefers-reduced-motion` is honoured throughout: CSS animations collapse and the Framer Motion
helpers render their children statically.

## Notes on content

Everything on the page is meant to be checkable:

- No invented user counts, ratings or uptime figures.
- Catalog categories that have not shipped are labelled **Coming soon**.
- Crypto payment is marked **planned**; Mercado Pago is marked **live**.
- The dashboard's sample data is labelled as preview data on the page itself.

## Licence

All rights reserved. Nyx is an independent project; the games referenced are trademarks of their
respective owners, with no affiliation to Nyx or to the tools in its catalog.
