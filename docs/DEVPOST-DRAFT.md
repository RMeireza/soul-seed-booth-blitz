# Devpost draft — SOUL SEED: Booth Blitz (DRAFT ONLY, not submitted)

Refreshed 2026-12-23 evening to match the current build (80-stage
progression added Dec 23; phone playtest verdict "Almost perfect now",
controls locked). Nothing here is submitted or published without
azeriem's approval.

Category: 3, Event Mini Game.
Deadline: Jan 12, 2027 11:00 AM PT / Jan 13, 2027 02:00 WIB.
Submit buffer: Jan 10. Hard guard: Jan 12 22:00 WIB.

## What it is
A top-down pixel arena built for a booth stranger: no tutorial, instant
play, clean reset. Stage 1 starts in one tap; an 80-stage progression
(continue / stage select, level + EXP, coins, shop, skin unlocks every
10 stages, 8 bosses) rewards repeat booth visits without forcing anyone
through all 80. Landscape MOBA controls on phone: left-thumb joystick,
BASIC (no cooldown), DASH (3s), DRAIN Life Drainer (7s, immobile and
vulnerable while channeling), MULTI DRAIN ultimate unlocked at 10 kills,
hitting up to 3 nearest enemies, then re-locking. Enemies hit back; HP
bars sit under the Reaper and every enemy. Same seed code means identical
rooms for every player, so a booth queue competes on skill, not luck.
Daily Seed gives one shared layout per day. Local booth leaderboard +
booth tag on finish. Idle attract mode demos itself on the booth screen.

## Methodology
Single-file HTML/canvas, no build step, no dependencies, works offline.
Seeded generation (FNV-1a hash + mulberry32) makes every run
reproducible from its seed code. All art is image sprites rendered with
drawImage (Reaper, walls, floor, HUD icons are never redrawn with Canvas
shape primitives); HUD is HTML/CSS. Balance is formula-driven and
simulated (docs/BALANCE-80.md): EXP curve, enemy/boss HP scaling, shop
pricing, stage-time targets. Invariant tests (`node test.mjs`, PASS
2026-12-30, incl. 8-seed determinism via production seed functions) verify 80 stages, wave shape 10/11/12, boss every 10
stages, skin unlocks, EXP/HP scaling, shop items, cooldowns, ultimate
unlock rules, zero Canvas primitives, syntax, and naming. Phone
playtested in landscape; controls locked after live iteration with the
player, not guessed.

## JetBrains tooling
Real Junie session in JetBrains Air on 2026-12-30 17:59 WIB against
RMeireza/soul-seed-booth-blitz (main), after redeeming the hackathon
All Products Pack + AI Ultimate codes. Junie was asked to run
`node test.mjs`, check seeded-generation determinism, 80-stage/boss
invariants, and zero Canvas shape primitives, then suggest one small
safe improvement without touching controls or visuals. Verdict: PASS
with test-coverage limits — determinism was single-seed, the Canvas
check covered only fillRect/arc, and test.mjs duplicated the production
seed functions. Suggestion accepted and implemented same day: test.mjs
now loads the actual production hashSeed/rng from index.html, verifies
determinism + boss invariants across 8 seeds, and bans the full Canvas
shape-call set. Tests PASS; gameplay unchanged. Full record in
AI_SHOWCASE.md.

## Public repo + license checklist (done 2026-12-30)
- [x] Azeriem approved public GitHub repo under MIT 2026-12-30
- [x] LICENSE (MIT, Rizky Meireza) at repo root
- [x] Repo contents pushed: index.html (self-contained, assets embedded),
      test.mjs, README.md, AI_SHOWCASE.md, docs/ (binary asset/screenshot/
      demo folders exceed connector limits and are not in repo)
- [x] No secrets found in scan; say Reaper in all public text
- [x] GitHub Pages live and verified: https://rmeireza.github.io/soul-seed-booth-blitz/
- [x] Repo public, opens logged-out: https://github.com/RMeireza/soul-seed-booth-blitz

## Links
- Play: https://rmeireza.github.io/soul-seed-booth-blitz/
- Repo: https://github.com/RMeireza/soul-seed-booth-blitz
- Demo: [public YouTube URL pending upload; final 66s re-cut ready
  locally, demo/soul-seed-final.mp4]
