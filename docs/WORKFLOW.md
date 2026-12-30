# JetBrains workflow proof (draft — fill with real session evidence)

Architecture: single-file canvas game, deterministic seeded room generation
(FNV-1a hash + mulberry32), fixed mechanics constants, localStorage ghost
(10 Hz position payload) + leaderboard. No dependencies, offline booth-safe.

Task splitting: design spec -> mechanics -> render/input -> invariant tests.
Context feeding: SOUL-SEED-DESIGN.md as single source of truth per session.
Bugs caught: (record real ones here during playtest — do not invent).
Invariant tests: `node test.mjs` proves 80 stages, wave shape 10/11/12,
boss every 10 stages, skin unlocks, EXP/HP scaling, shop items,
cooldowns, ult rules, zero Canvas primitives, syntax, naming
(PASS 2026-12-23). Balance formulas/sim: docs/BALANCE-80.md.

TODO before submit: paste real Junie/JetBrains Air session screenshots,
one bug it caught, one refactor it suggested and whether it was accepted.
