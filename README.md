# SOUL SEED: Booth Blitz

Cloud9 x JetBrains "Sky's the Limit" — Category 3 Event Mini Game.
Top-down pixel arena built for a booth stranger: no tutorial, instant
play, stage 1 in one tap. 80-stage progression (continue / stage select,
level + EXP, coins, shop, skin unlocks every 10 stages, 8 bosses) for
repeat booth visits; nobody is forced through all 80.

## Play
Open `index.html` in any browser (no build, no dependencies, works offline).
`index.html` is self-contained: sprite/icon assets are embedded in the file.
The original binary asset folders (`assets/`, `screenshots/`, `demo/`) are
not in this repository because they exceed the upload connector's limits;
nothing external is needed to run the game.
Landscape MOBA layout on phone: joystick bottom-left, skills bottom-right,
menu icons top-right.
- Move: WASD / arrows, or left-thumb joystick
- **BASIC** (gold scythe icon, biggest button): close-range attack, no cooldown
- **DASH** (winged-light icon, left of BASIC): 3s cooldown
- **DRAIN** (green skull-orbs icon, diagonal above DASH): Life Drainer,
  7s cooldown after the channel; immobile and vulnerable while channeling
- **MULTI DRAIN** ultimate (crown-vortex icon, above BASIC): unlocks at
  10 kills, hits up to 3 nearest enemies, then re-locks for the next 10
- Enemies hit back; HP bars sit under the Reaper and every enemy
- Same seed code (e.g. `C9-2027`) = identical rooms for every player.
  Daily Seed button = one shared booth layout per day.
- Timer hits 0: Sudden Death — one hit kills, score drains.
- Combo streaks: Double / Triple / Quad Reap, Ace Clear.
- Best winning run replays as a translucent ghost next run (local).
- Local booth leaderboard + booth tag on finish (localStorage).
- Reaper skins and traits from the approved sprite sheet, rendered as
  images only (no Canvas shape redraws of Reaper, walls, floor, or HUD).
- Idle 10s: attract mode AI ghost demo for the booth screen.
- Original procedural gothic audio (no audio files): WebAudio chiptune
  organ/bell/bass loop in D minor, darker/faster boss-stage variation,
  synthesized attack/dash/drain/ult/hit/coin/potion/boss/thunder/UI SFX.
  Audio starts only after the first tap/key press. Bottom-center pixel
  volume/mute controls persist in `localStorage` (`soulseed-audio`);
  **M** also toggles mute. See `docs/AUDIO.md`.

## Verify
`node test.mjs` — 80 stages, waves 10/11/12, boss every 10 (8 bosses),
skin unlocks, EXP/HP scaling, shop, cooldowns, ult rules, zero Canvas
primitives, syntax, naming. PASS 2026-12-23. Balance: docs/BALANCE-80.md.

## Status / holes before submit (deadline Jan 13, 2027 02:00 WIB)
- [ ] Confirm Devpost Join tap (unconfirmed since Dec 12)
- [x] Azeriem phone playtest Dec 23 morning, landscape MOBA build:
  Room 2, 10 kills, ult READY, his verdict "Almost perfect now".
  Checkpoint of that exact build saved before any further tuning.
- [x] Controls locked: azeriem called them perfect Dec 23; no retune
  unless he asks. His game-improvement ideas still to name.
- [x] 60s demo video draft (`demo/soul-seed-demo-60s.mp4`, 56s, real
  scripted gameplay, captioned) — final re-cut + public YouTube pending;
  screenshots in `screenshots/`
- [ ] docs/WORKFLOW.md JetBrains/Junie proof (draft included; needs one
  real session, see docs/HOLE-FILL-PACK-2026-12-23.md)
- [ ] Public repo + LICENSE at root + stable hosted URL/QR (decision
  pending; MIT draft in docs/LICENSE-MIT-DRAFT.txt, Devpost text in
  docs/DEVPOST-DRAFT.md)
- [ ] Submit buffer Jan 10; hard guard Jan 12 22:00 WIB

## Dec 24 update
Pixel font, hold-to-aim red targeting (all skills), richer early drops tapering after stage 30, wider 1280x540 arena, BOSS STAGE warning sign, boss-night thunder, boss damage 2.5x/4x/5x vs average common, Winged Boots (+1%/lv, max Lv 15 / +15%, price 60 x1.22/level to 971), slower movement. Screenshots: `screenshots/31-boss-stage-warning-night.png`, `32-pixel-font-wide-arena.png`, `33-hold-aim-red-target.png`. Procedural gothic BGM/SFX and persisted volume/mute controls added later Dec 24. Gemini assets wired Dec 24 evening: 15-icon sheet cropped (sound/mute/settings/help/stage-map/EXP/coin/potion/boss/minimap/ghost/calendar/fullscreen/flash-reduction/revive), BOSS STAGE sign image replaces the CSS sign, 4 thunder sprite frames overlay boss-night (screen blend, alpha-keyed black). Settings panel: flash reduction + ghost race toggles (persisted), daily seed, fullscreen, help, 80-stage map (boss skulls, locked stages disabled). Minimap toggle (HTML dots), one revive per run at 50% HP. Processed WebP in `assets/gemini/`, embedded in index.html. Screenshots 34-38.
