# SOUL SEED: Booth Blitz — Cloud9 submission pack
Prepared 2026-12-29. NOT submitted/published. Deadline Jan 12 2027 11:00 PT = Jan 13 02:00 WIB. Official rules https://cloud9.devpost.com/rules

## Verified
- node test.mjs PASS 2026-12-29: 80 stages, waves, 8 bosses, drops, shop/boots, audio, tap/start fixes, Gemini icons, dash3/drain7/ult10-max3, zero Canvas primitives, syntax, naming.
- index.html 2.79MB single file, no external URLs/secrets found in scan; demo 56.27s 5.27MB local draft (pre-Dec24 audio/Gemini-icon build: re-cut recommended).
- LICENSE (MIT, Rizky Meireza) now at local root. Gallery picks: screenshots/45-start-fix-landscape.png, 27-80stage-landscape.png, 30-boss-soul-warden.png, 29-shop-gemini.png, 37-gemini-stage-map.png.
- Category 3 Event Mini Game, $6,000 best / $2,000 runner-up, AI workflow bonus $1,000. Indonesia eligible (excluded Brazil/Quebec/Russia/Crimea/Cuba/Iran/North Korea/sanctioned).

## Required by rules
Public GitHub/GitLab/Bitbucket repo all source+assets+run instructions, open-source LICENSE visible in About, .idea/.junie/.air encouraged; text description features + JetBrains tool use; working demo link; public YouTube <3min functioning footage, no copyrighted music/trademarks; methodology; bonus AI_SHOWCASE URL/file. Keep free/accessible through judging Feb 3 PT.

## Devpost fields (copy)
Project name: SOUL SEED: Booth Blitz
Tagline: A 45-second pixel Reaper booth arena: same seed, same rooms, skill decides.
Category: Category 3 (Event Mini Game)
Built with: HTML, CSS, JavaScript, Canvas, WebAudio, JetBrains Air/Junie (real session 2026-12-30), Gemini [assets]
Description/methodology: docs/DEVPOST-DRAFT.md (fill JetBrains section from real session only)
Repo: https://github.com/RMeireza/soul-seed-booth-blitz
Demo/play: https://rmeireza.github.io/soul-seed-booth-blitz/ (live, verified 2026-12-30)
Video: https://youtu.be/M_1KIBCjSYU (66s public demo, uploaded 2026-12-30)
AI showcase: https://github.com/RMeireza/soul-seed-booth-blitz/blob/main/AI_SHOWCASE.md

## Holes / exact taps for azeriem
1. Approve public GitHub repo + MIT + GitHub Pages (one yes unlocks repo/license/Pages/QR). Atlas then pushes, enables Pages, verifies logged-out + phone.
2. Devpost: open cloud9.devpost.com, confirm Join Hackathon (unconfirmed since Dec 12), screenshot. Then Create project, paste fields above, upload 5 gallery screenshots, save draft, screenshot before Submit.
3. JetBrains proof (~15 min, biggest risk): redeem codes from Devpost email only (never paste codes in chat), open repo in JetBrains Air/Junie, ask review test.mjs invariants + seeded generation, screenshot session + one accepted/rejected suggestion. No fake .junie folder.
4. YouTube: upload final re-cut (<3min, current build, original audio) public, send link. Atlas re-cuts after Pages live.
5. Final read + explicit Submit go before Jan 10 buffer; hard guard Jan 12 22:00 WIB.

## Publish attempt 2026-12-30 17:29 WIB approval
- Azeriem approved public MIT + Pages.
- node test.mjs PASS 2026-12-30; secret scan clean (only word "secrets" in docs).
- GitHub connector create_repository soul-seed-booth-blitz public FAILED 403 Resource not accessible by integration (GitHub App cannot create repos).
- Browser creation required: create public repo RMeireza/soul-seed-booth-blitz (no README init), then Atlas push-files text source (index.html embeds assets, 2.79MB), enable Pages main/root, verify logged-out. Binary assets/screenshots/demo (56MB total) exceed connector snapshot UTF-8/16MiB limit; index.html is self-contained playable source, assets embedded.

## Update 2026-12-30 17:30 WIB
Repo created public: https://github.com/RMeireza/soul-seed-booth-blitz (empty, confirmed 409).
Push attempt via connector push-files FAILED 403 "Resource not accessible by integration" on initial README.md: new repo not yet selected in Muse GitHub App installation. Nothing pushed. Unlock: azeriem opens https://github.com/apps/meta-muse-ai/installations/new , selects soul-seed-booth-blitz (or All repositories), then Atlas re-runs push-files manifest /tmp/soul-seed-paths.bin (index.html README.md LICENSE AI_SHOWCASE.md test.mjs docs/*). README updated with binary-assets note (assets/screenshots/demo exceed connector limits, index.html self-contained embedded). Tests PASS re-run Dec 30.

## Update 2026-12-30 17:40 WIB PUSHED
Azeriem selected soul-seed-booth-blitz in Muse GitHub App (Done 17:39). Push-files SUCCESS commit bdfd109b9c3a2316326e015744e3878151f376fa on main (provider initial commit eb038080 before snapshot). Repo public verified private=false, default_branch main: https://github.com/RMeireza/soul-seed-booth-blitz
Files verified in repo: index.html 2,788,583 bytes SHA 2febadd9, README.md, LICENSE MIT Rizky Meireza, AI_SHOWCASE.md, test.mjs, docs/DEVPOST-DRAFT.md + docs/AUDIO/BALANCE-80/HOLE-FILL/LICENSE-MIT-DRAFT/WORKFLOW (11 files). Tests PASS re-run Dec 30 before push.
Repo field for Devpost: https://github.com/RMeireza/soul-seed-booth-blitz
Remaining: enable GitHub Pages main/root (browser), verify Pages playable logged-out, JetBrains Junie/Air real proof, Devpost Join/draft, YouTube demo <3min, final Submit go. NOT submitted to Devpost.

## Update 2026-12-30 17:59 WIB JetBrains Air / Junie session DONE
Both codes redeemed by azeriem (All Products Pack + AI Ultimate, values never recorded). JetBrains Air connected to RMeireza/soul-seed-booth-blitz only, Code review automation ON. Junie review task PASS: node test.mjs passed, C9-2027 determinism, 80 stages, one named boss each 10th stage, no Canvas shape-drawing calls (clearRect/drawImage only). Limits noted: single-seed determinism, test checked only fillRect/arc, test duplicated production seed functions. Suggestion ACCEPTED + implemented same day: test.mjs loads actual production hashSeed/rng from index.html, 8-seed determinism + per-seed boss invariants + different-seeds-differ, full Canvas shape-call ban. node test.mjs PASS after change, no gameplay/visual change. AI_SHOWCASE.md + docs/DEVPOST-DRAFT.md updated with session evidence and pushed to repo. Pages live https://rmeireza.github.io/soul-seed-booth-blitz/ verified. Remaining: Devpost Join/draft, YouTube upload of 66s final demo, final read + explicit Submit go. NOT submitted to Devpost.

## Update 2026-12-30 18:22 WIB YouTube demo + final fields
Azeriem uploaded 66s demo public: https://youtu.be/M_1KIBCjSYU (title SOUL SEED: Booth Blitz | Cloud9 x JetBrains Demo). Final copy-ready Devpost field pack prepared: DEVPOST-FINAL-FIELDS.md (name, tagline, Category 3, built-with, description/methodology with real JetBrains Air/Junie sessions + bug fixes, repo, play link, video, AI showcase, 5 gallery screenshot paths). Remaining: Devpost Join/Create project paste fields + upload gallery, save draft screenshot, final read + explicit Submit go before Jan 10 buffer / Jan 12 22:00 WIB hard guard. NOT submitted to Devpost.
