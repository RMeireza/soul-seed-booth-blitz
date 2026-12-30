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
2026-12-23) verify 80 stages, wave shape 10/11/12, boss every 10
stages, skin unlocks, EXP/HP scaling, shop items, cooldowns, ultimate
unlock rules, zero Canvas primitives, syntax, and naming. Phone
playtested in landscape; controls locked after live iteration with the
player, not guessed.

## JetBrains tooling
[Fill only from the real Junie / JetBrains Air session: what it reviewed,
what it caught, what was accepted or rejected, with screenshots. Do not
submit this section until that session exists. Draft scaffold in
docs/WORKFLOW.md.]

## Public repo + license checklist (decision pending, see hole-fill pack)
- [ ] Azeriem yes/no: public GitHub repo under MIT (draft license in
      docs/LICENSE-MIT-DRAFT.txt, copyright Rizky Meireza)
- [ ] LICENSE file at repo root (exact MIT text, not the draft name)
- [ ] Repo contents: index.html, assets/, test.mjs, README.md, docs/
      (exclude demo/ raw timeline if oversized; keep screenshots/)
- [ ] README first screen: play link, controls, verify command
- [ ] No secrets, no personal data, no third-party copyrighted sprites;
      say Reaper, never SOLreaper, in all public text
- [ ] GitHub Pages (or chosen host) stable URL + QR for booth tag;
      test URL on phone before putting it in Devpost
- [ ] Repo visibility public before Devpost submit; link opens logged-out

## Links (fill at submit)
- Play: [stable hosted URL]
- Repo: [public repo URL]
- Demo: [public YouTube URL, under 3 min; local 56s draft exists,
  final re-cut must show current 80-stage build]
