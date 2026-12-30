# AI-Powered Workflow Story — SOUL SEED

Design-first: SOUL-SEED-DESIGN.md single source of truth; mechanics constants locked before render/input; invariant tests (node test.mjs) gate every change: 80 stages, waves, bosses, cooldowns, ult rules, zero Canvas shape primitives, naming. Phone playtest drove landscape MOBA controls, locked after player verdict. Original Gemini-generated sprite/icon assets integrated as images only; procedural WebAudio, no copyrighted music.

## JetBrains Air / Junie session (real, 2026-12-30 17:59 WIB)

Tool: Junie in JetBrains Air (air.jetbrains.cloud), repository
RMeireza/soul-seed-booth-blitz connected on main, Code review automation
enabled. Both hackathon codes (All Products Pack + AI Ultimate) redeemed
by the author before the session; no codes are recorded here.

Prompt given to Junie: "Review this repository for the Cloud9 x
JetBrains hackathon. Run node test.mjs if possible. Check seeded
generation determinism, 80-stage and boss invariants, and zero Canvas
shape primitives. Report PASS or FAIL with evidence, then suggest one
small safe improvement. Do not change gameplay controls or visuals."

Junie verdict: PASS, with test-coverage limits.
- `node test.mjs` passed; repeat generation for seed C9-2027, 80 stages,
  one correctly named boss on each tenth stage; generator marks only
  multiples of ten as boss stages (index.html:701-720).
- No Canvas shape-drawing calls found; `ctx.clearRect` clears the frame,
  rendering uses images. Junie noted the existing test only checked
  `fillRect` and `arc`.
- Determinism was tested for one seed only; browser gameplay not tested;
  the test duplicated the production seed functions instead of loading
  them from the game.

Suggestion accepted and implemented the same day (2026-12-30):
test.mjs now loads the actual production `hashSeed`/`rng` functions from
index.html (no duplicated copy to drift), checks determinism across
8 seeds (C9-2027, BOOTH-1, DAILY-2026-12-30, reaper, X, 12345,
soul-seed, JETBRAINS-AIR) including per-seed boss invariants and
different-seeds-differ layouts, and widens the Canvas shape-primitive
ban to fillRect/arc/ellipse/rect/roundRect/beginPath/moveTo/lineTo/
quadraticCurveTo/bezierCurveTo/fill/stroke. `node test.mjs` PASS after
the change; no gameplay, controls, or visuals changed.
