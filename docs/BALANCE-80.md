# SOUL SEED — 80-stage balance (Dec 23)

## Structure
- 80 stages, continue/stage-select via localStorage (unlocked stage, level, EXP, coins, items, cleared). Judges can start stage 1 immediately; nobody is forced through 80.
- Normal stage: 3 respawn waves of 10 / 11 / 12 = 33 enemies. Next wave only after current wave is cleared.
- Boss stage (10,20,...,80): waves 10 / 10 / (6 minions + boss) = 27. Eight bosses (Gemini sprites integrated Dec 23, 4 frames each, black-keyed): Soul Warden, Imp King, Wraith Queen, Hydra, Brute Golem, Shield Titan, Summoner Lich, Gold Emperor.
- Skins unlock after clearing stage 10/20/30/40/50/60/70/80 (Obsidian, Gold, Crimson, Violet, White, Ghost, Astral, Eclipse). Astral/Eclipse are palette variants of existing sprites until Gemini skins arrive.
- Movement slowed: Reaper 265 -> 225 px/s, enemies x0.82 speed, dash 780 -> 680. Stage target roughly 60-100s early/mid, 80-120s late with skills; basic-attack-only TTK below excludes Drain/Ult/Dash DPS and movement.

## Formulas
- Reaper level: EXP to next = round(35 * level^1.25). Enemy EXP by type 8-20, boss 160, scaled x(1 + 0.055*(stage-1)).
- Damage (basic 18, dash 22, Drain 30 DPS, Multi Drain 72): x1.055^(level-1) x (1 + 6% per Soul Edge level); Drain/Ult extra x(1 + 10% per Drain Fang level).
- Enemy HP: type base 28-135, x1.19^floor((stage-1)/4) — a step up every 4 stages (4,8,12,...,80).
- Boss HP: 700 x1.16^floor((stage-1)/4) (raised from 520 after Gemini balance filter; ~19-27 basic hits, boss stage ~90-150s with waves/skills, not a 2-3 min slog).
- Enemy damage: type base 6-18, x1.09^floor((stage-1)/4), reduced by defense (cap 60%).
- Max HP: (100 + 7*(level-1)) x (1 + 12% per Vital Seed + 20% per Champion Heart). Level-up heals the max-HP gain + 8%; stage clear heals 25%.
- Coins: 25% drop chance, 3-8 coins scaled x(1 + 4% per stage); stage clear 60 + 8*stage; boss stage extra 240 + 6*stage.
- Potions: 6% drop chance, pity guarantee after 25 kills without one, max 3 per stage, heal 12% max HP, magnet pickup. Boss HP thresholds 66%/33% heal player 15% max HP once each (filtered from Gemini 30%).
- Shop (top-left stall sprite, Gemini icons; opening shop PAUSES the game entirely - enemies, timers, cooldowns frozen, held inputs cleared on resume): Soul Edge +6% attack (90, x1.55), Drain Pendant +10% Drain/Ult (110), Aegis Cloak +4% defense (90), Warden Plate +6% defense (160, x1.65), Vital Seed +12% max HP (100), Champion Heart +20% max HP (190, x1.70), Winged Boots +1% move speed/level, max Lv 15 / +15% (60, x1.22 per level), Crit Soul Gem +3% crit chance cap 30%, crits 1.8x (130, x1.65). Repeatable levels.

## Simulation milestones (greedy shop Edge/Cloak/Seed; avg enemy HP base 48; Dec 23 Gemini-filtered values)
| Stage | Level | EXP/stage | Coins in | Shop Lv (E/C/S) | Avg enemy HP | Basic dmg | Hits/enemy | Boss HP / hits |
|---:|---:|---:|---:|---|---:|---:|---:|---|
| 1 | 4 | 436 | 115 | 1/0/0 | 48 | 22 | 2.1 | - |
| 10 | 14 | 772 | 492 | 4/3/3 | 68 | 45 | 1.5 | 942 / 21 |
| 20 | 20 | 1056 | 647 | 5/5/5 | 96 | 65 | 1.5 | 1267 / 20 |
| 40 | 32 | 1624 | 957 | 8/7/7 | 230 | 140 | 1.6 | 2662 / 19 |
| 60 | 42 | 2192 | 1266 | 9/9/9 | 548 | 249 | 2.2 | 5591 / 22 |
| 80 | 52 | 2760 | 1576 | 10/10/10 | 1308 | 442 | 3.0 | 11744 / 27 |

Regular stage target 60-117s (33 enemies, movement + skills; basic-only TTK is a floor), boss stage ~90-150s including waves. Difficulty dips stages 10-40 as levels/shop come online, climbs after 60.

## Gemini balance model filter (Dec 23 12:11)
Adopted: regular 60-117s target, waves 10/11/12, enemy HP tier every 4 stages, potion 6% + pity + cap 3/stage, boss threshold heals (at 15%, not 30%), boss HP raised 520 -> 700 base.
Rejected/adjusted: boss fights 2-3 min (booth quick-start criteria: complete loop, repeated booth use; 90-150s boss stage kept), threshold heal 30% x2 (too forgiving with Drain healing + potions), wholesale EXP/coin/shop-price replacement (current sim: 1.5-3.0 hits/enemy, shop affordable every stage, no wall/no walkover).

## Gemini assets integrated (Dec 23)
8 boss sprites x4 frames, shop stall, coin pile, HP potion, green drain orb, purple multi-drain vortex, 6 item icons (attack/defense/HP/speed/drain/crit) - cropped from Gemini sheets, border flood-fill black-key transparency, palette-optimized, embedded in index.html; source PNGs in assets/bosses + assets/shop. Astral/Eclipse skins remain palette variants.

## Dec 24 feature pass (azeriem)
- Pixel font everywhere: `--pix` stack (Press Start 2P / VT323 / Pixelify Sans if installed, else ui-monospace/Courier fallback), hard text-shadow, no external font download (offline-safe). True pixel glyphs need the font installed or a future embedded subset.
- Hold-to-aim: hold BASIC / DASH / DRAIN / MULTI DRAIN (or J / Space / K / L) — enemies that will be hit tint red with a bobbing scythe pointer sprite; release fires (Drain channels while held). Basic/Drain = nearest in range, Dash = corridor ahead, Ult = 3 nearest in range.
- Drops taper: coin 40% (stage 1) -> 30.5% (30) -> 25% (80); potion 11% -> 7.5% -> 6%; pity 18 kills early / 25 late; potion cap 4/stage early, 3 late. Expected per 33-kill stage: ~13.2 coin drops + ~3.6 potions at stage 1, ~8.3 + ~2.0 at stage 80.
- Wider arena: logical 1280x540 (was 960x540), fills landscape screen; spawn/clamp bounds widened. MOBA control positions/sizes unchanged.
- BOSS STAGE warning sign (HTML/CSS pixel hazard sign, boss name) on boss-stage start, stage-clear into a boss stage, and wave-3 boss arrival. Gemini-generated sign image still to swap in later.
- Boss stages are night: dark blue overlay + canvas dimming + periodic CSS thunder flash (reduced-motion respected).
- Boss strength vs average common enemy: damage 2.5x stages 10-50, 4x at 60/70, 5x at 80 (stage 10 dmg 27, 60 dmg 120, 70 dmg 156, 80 dmg 231 before defense). Boss HP unchanged (942 @10 ... 11,744 @80, ~19-27 basic hits) so endurance stays balanced with Reaper damage; HP is already ~9-14x average common HP.
- Winged Boots: +1% move speed/level, max Lv 15 / +15%. Price escalates x1.22 per level: 60, 73, 89, 109, 133, 162, 198, 241, 294, 359, 438, 535, 652, 796, 971 coins (5,110 total to max) — first level affordable early, max is a late-game luxury. Shop shows Lv x/15 and MAX, purchases blocked at cap.
- Slower sprites: Reaper 225 -> 198 px/s, enemy speed scale 0.82 -> 0.72, dash 680 -> 600, strafe/wander/phase slowed.
