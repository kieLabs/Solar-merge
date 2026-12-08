# Changelog

## 2.0.0
- Rebuilt Solar Merge progression to exactly nine worlds: Pluto through Jupiter, ordered by diameter.
- Added happy eyes/mouth to every world and a name tag for falling worlds.
- Replaced the all-pairs repeated collision scan with a spatial-hash broadphase.
- Capped bodies, collision passes, fixed-step catch-up and particles.
- Deferred local persistence during merge bursts to reduce main-thread stalls.
- Added a Next.js 14 app shell with static export support.
