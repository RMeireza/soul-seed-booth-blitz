# SOUL SEED: Booth Blitz — Devpost final fields (copy-ready)

Prepared 2026-12-30. NOT submitted. Deadline Jan 12, 2027 11:00 AM PT = Jan 13, 2027 02:00 WIB.
Submit buffer Jan 10; hard guard Jan 12 22:00 WIB. Final read + azeriem explicit Submit go still required.

## Project name

SOUL SEED: Booth Blitz

## Tagline

A 45-second pixel Reaper booth arena: same seed, same rooms, skill decides.

## Category

Category 3 (Event Mini Game)

## Built with

HTML, CSS, JavaScript, Canvas, WebAudio, JetBrains Air, Junie, Gemini

## Description / methodology

SOUL SEED: Booth Blitz is a top-down pixel arena built for a booth stranger: no tutorial, instant play, clean reset. Stage 1 starts in one tap; an 80-stage progression (continue / stage select, level + EXP, coins, shop, skin unlocks every 10 stages, 8 bosses) rewards repeat booth visits without forcing anyone through all 80. Landscape MOBA controls on phone: left-thumb joystick, BASIC (no cooldown), DASH (3s), DRAIN Life Drainer (7s, immobile and vulnerable while channeling), MULTI DRAIN ultimate unlocked at 10 kills, hitting up to 3 nearest enemies, then re-locking. Enemies hit back; HP bars sit under the Reaper and every enemy. Same seed code means identical rooms for every player, so a booth queue competes on skill, not luck. Daily Seed gives one shared layout per day. Local booth leaderboard + booth tag on finish. Idle attract mode demos itself on the booth screen.

Methodology: single-file HTML/canvas, no build step, no dependencies, works offline. Seeded generation (FNV-1a hash + mulberry32) makes every run reproducible from its seed code. All art is image sprites rendered with drawImage (Reaper, walls, floor, HUD icons are never redrawn with Canvas shape primitives); HUD is HTML/CSS. Balance is formula-driven and simulated (docs/BALANCE-80.md): EXP curve, enemy/boss HP scaling, shop pricing, stage-time targets. Invariant tests (node test.mjs, PASS 2026-12-30, including 8-seed determinism via the actual production seed functions) verify 80 stages, wave shape, boss every 10 stages, skin unlocks, EXP/HP scaling, shop items, cooldowns, ultimate unlock rules, zero Canvas shape primitives, syntax, and naming. Phone playtested in landscape; controls locked after live iteration with the player, not guessed.

JetBrains tooling (real sessions, 2026-12-30): after redeeming the hackathon All Products Pack + AI Ultimate codes, the author connected RMeireza/soul-seed-booth-blitz in JetBrains Air and ran Junie twice. Session 1 (17:59 WIB): Junie ran node test.mjs, checked seeded-generation determinism, 80-stage/boss invariants, and zero Canvas shape primitives — verdict PASS with test-coverage limits (single-seed determinism, Canvas check covered only fillRect/arc, test duplicated production seed functions). Its suggestion was accepted and implemented the same day: test.mjs now loads the actual production hashSeed/rng from index.html, verifies determinism + boss invariants across 8 seeds, and bans the full Canvas shape-call set. Session 2 (18:02 WIB): Junie stress-tested edge cases; its production-generator check passed for 1,000 seeds and 80,000 stages, and code review found bugs that were each verified in code and fixed the same day with smallest safe fixes and added tests, controls/visuals untouched: leaderboard HTML injection via seed text (now textContent), Multi Drain/dash final kills advancing the wave before all kills counted (kills now batched), coins lost on immediate exit (save on pickup and exit), pointercancel firing held skills (cancel clears without firing), revived runs duplicating leaderboard entries (one finalized entry per run), ghost replay never saved (best eligible run saves soulseed-ghost), Drain saying "Interrupted!" but continuing (hit now interrupts and starts 7s cooldown), and volume-down unmuting (volume preserves mute), plus two low fixes (Dash preview geometry, attract mode stage selector). node test.mjs PASS after fixes. Full record: AI_SHOWCASE.md in the repo.

## Repository

https://github.com/RMeireza/soul-seed-booth-blitz

## Play / demo link

https://rmeireza.github.io/soul-seed-booth-blitz/

## Video

https://youtu.be/M_1KIBCjSYU

66-second public demo, uploaded 2026-12-30. Title: SOUL SEED: Booth Blitz | Cloud9 x JetBrains Demo. Original procedural audio, no copyrighted music.

## AI showcase (bonus)

https://github.com/RMeireza/soul-seed-booth-blitz/blob/main/AI_SHOWCASE.md

## Gallery screenshots (upload in this order)

Local paths (binary screenshots are not in the GitHub repo; upload these files to Devpost gallery):

1. ~/workspace/goals/cloud9-x-jetbrains-hackathon-entry/files/soul-seed/screenshots/45-start-fix-landscape.png
2. ~/workspace/goals/cloud9-x-jetbrains-hackathon-entry/files/soul-seed/screenshots/27-80stage-landscape.png
3. ~/workspace/goals/cloud9-x-jetbrains-hackathon-entry/files/soul-seed/screenshots/30-boss-soul-warden.png
4. ~/workspace/goals/cloud9-x-jetbrains-hackathon-entry/files/soul-seed/screenshots/29-shop-gemini.png
5. ~/workspace/goals/cloud9-x-jetbrains-hackathon-entry/files/soul-seed/screenshots/37-gemini-stage-map.png

## Remaining taps for azeriem

1. Devpost cloud9.devpost.com: confirm Join Hackathon, Create project, paste fields above, upload 5 gallery screenshots, save draft, screenshot before Submit.
2. Final read + explicit Submit go (buffer Jan 10, hard guard Jan 12 22:00 WIB).
3. Keep repo, Pages play link, and YouTube video public/free through judging (Feb 3 PT).
