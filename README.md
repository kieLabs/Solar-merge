# GAMERKie — SOLAR MERGE (Next.js)

A space-only planet merge game. The progression contains exactly nine worlds: Pluto, Mercury, Mars, Venus, Earth, Neptune, Uranus, Saturn and Jupiter. Pluto is included as the traditional ninth world (scientifically, it is classified as a dwarf planet). No moonlets or small moons are included.

## Run locally

Requires Node.js 18.17+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

The project uses Next.js static export and writes to `out/`. For a GitHub Pages project site:

```bash
NEXT_PUBLIC_BASE_PATH=/YOUR-REPOSITORY-NAME npm run build
```

For Vercel or a root-domain deployment, leave `NEXT_PUBLIC_BASE_PATH` unset. The deployed URL can be embedded in Blogger using an iframe.

## Features

- Nine-world progression from Pluto to Jupiter, ordered by physical diameter.
- Round glossy planetary spheres with smiling eyes and mouths.
- The falling planet's name is displayed above it.
- Gravity, restitution, angular velocity, contact friction, rolling, wall/floor contacts and merge impulses.
- Classic, Daily, Zen, Time Attack and Precision 35 modes.
- Score, best score, combo, previews, evolution strip, Gravity Pulse, Swap, Undo, pause/resume, local save/continue, sound, vibration and fullscreen.
- Touch, mouse and keyboard controls.

## Anti-freeze safeguards

- Spatial-hash broadphase to reduce unnecessary pair checks.
- 38-body cap, five collision passes, 120 Hz fixed-step simulation and six-step catch-up cap.
- Merge events defer localStorage persistence rather than serializing the full board every physics tick.
- Full chamber ends cleanly instead of accepting unbounded bodies.
- Particle count is capped at 100.

## Tests

```bash
npm test
```

The Node test suite checks the exact progression, planet name/face render hooks, board cap and bounded physics loop. The inline game JavaScript passes `node --check`. A full Android device performance run remains necessary before making a universal no-hang claim.

## Structure

- `app/`: Next.js app shell
- `public/solar-merge.html`: canvas game runtime served by Next.js
- `tests/`: regression tests

No backend or external game asset service is required. Progress is stored locally in the browser.
