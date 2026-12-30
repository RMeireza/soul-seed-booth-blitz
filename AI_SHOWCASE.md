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

## JetBrains Air / Junie stress-test session (real, 2026-12-30 18:02 WIB)

Second Junie task in JetBrains Air on the same repository: stress-test
edge cases (many seeds, stages 1/10/80, boss stages, shop/Boots, Dash
3s, Drain 7s, Multi Drain 10 kills/max 3, save/continue, leaderboard,
audio mute, mobile landscape controls), list bugs by severity with
evidence, smallest safe fixes, no controls/visuals change.

Junie result: FAIL overall on code-review findings, while
`node test.mjs` passed and its separate production-generator check
passed for 1,000 seeds and 80,000 stages (stages 1/10/80, boss counts
and names, repeatability, spawn bounds). Reproduction steps were code
review, not run in a browser by Junie.

Bugs found by Junie and fixed the same day (each verified in code
first, smallest safe fix, controls/visuals untouched, tests added):
- High: leaderboard HTML injection via seed text — board rows now built
  with `textContent`, never `innerHTML` for stored fields.
- High: Multi Drain/dash final kills could advance the wave before all
  kills counted — kills are batched, wave/stage completion is checked
  only after the whole batch.
- High: collected coins could be lost on immediate exit — coins save on
  pickup and again on exit.
- Medium: `pointercancel` (OS gesture) fired held skills — cancel now
  clears aim/drain without firing; only `pointerup` fires.
- Medium: revived runs duplicated leaderboard entries — one finalized
  entry per run, deferred until win, second death, exit, or restart.
- Medium: ghost replay was recorded but never saved — best eligible run
  now saves `soulseed-ghost` (seed, score, time, capped path) at
  finalization.
- Medium: Drain said "Interrupted!" but continued — being hit now
  actually interrupts Drain and starts its 7s cooldown.
- Medium: volume-down unmuted — changing volume preserves mute state;
  only the mute control toggles mute.
- Low: Dash aim preview overpromised range — preview now uses the real
  dash travel (600 x 0.18s) plus the actual collision radius.
- Low: attract mode overwrote the player's selected stage — stage
  selector only updates for player runs.

`node test.mjs` PASS after fixes.
