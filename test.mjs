import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert'; import zlib from 'node:zlib';
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
assert(!/SOLreaper/i.test(html),'must say Reaper, not SOLreaper');
assert(!/ctx\.(fillRect|arc|ellipse|rect|roundRect|beginPath|moveTo|lineTo|quadraticCurveTo|bezierCurveTo|fill|stroke)\(/.test(html),'zero Canvas shape primitives (clearRect/drawImage only)');
for(const s of ['MULTI DRAIN','BASIC','Rotate to landscape','Booth Leaderboard','BOSS','Daily Seed','ultBtn','rotatePrompt','skillIcon','dmgFlash','hpbar player','shopBtn','SHOP STALL','Soul Edge','Aegis Cloak','Vital Seed','BOSS_NAMES','SKIN_UNLOCK','stageSel','soulseed-campaign','dropLoot','gainExp','stageClear','BOSS STAGE','bossWarn','boss-night','nightFx','aimTargets','touch.aim','--pix','Press Start 2P','width="1280"'])
  assert(html.includes(s),'missing '+s);
const m=html.match(/const SKILL=[\s\S]*?function genRooms\(seedStr\)\{[^\n]*\n/);
assert(m,'gen block found');
// Junie (JetBrains Air, 2026-12-30) suggestion accepted: load the ACTUAL
// production hashSeed/rng from index.html instead of duplicating them here,
// so a production seed change cannot silently drift from the test.
const seedFns=html.match(/function hashSeed\(s\)\{[^\n]*\nfunction rng\(seed\)\{[^\n]*\n/);
assert(seedFns,'production hashSeed+rng found in index.html');
const ctx={localStorage:{getItem:()=>null,setItem:()=>{}},clamp:(v,a,b)=>Math.max(a,Math.min(b,v))};
vm.createContext(ctx);
vm.runInContext(seedFns[0]+m[0]+';this.hashSeed=hashSeed;this.rng=rng;this.genRooms=genRooms;this.genStage=genStage;this.SKILL=SKILL;this.ENEMY_TYPES=ENEMY_TYPES;this.BALANCE=BALANCE;this.BOSS_NAMES=BOSS_NAMES;this.SKIN_UNLOCK=SKIN_UNLOCK;this.skinUnlocked=skinUnlocked;this.SHOP_ITEMS=SHOP_ITEMS;',ctx);
const a=ctx.genRooms('C9-2027'),b=ctx.genRooms('C9-2027');
assert.deepEqual(a,b,'same seed => identical 80 stages');
// Multi-seed determinism via production seed functions (Junie suggestion):
// every seed reproduces exactly, different seeds differ, boss invariants hold per seed.
const seedSet=['C9-2027','BOOTH-1','DAILY-2026-12-30','reaper','X','12345','soul-seed','JETBRAINS-AIR'];
const layouts=new Set();
for(const seed of seedSet){
  const r1=ctx.genRooms(seed),r2=ctx.genRooms(seed);
  assert.deepEqual(r1,r2,'deterministic for seed '+seed);
  assert.equal(r1.length,80,'80 stages for seed '+seed);
  assert.equal(ctx.hashSeed(seed),ctx.hashSeed(seed.toUpperCase()),'hashSeed case-insensitive '+seed);
  const seq1=Array.from({length:8},ctx.rng(ctx.hashSeed(seed)));
  const seq2=Array.from({length:8},ctx.rng(ctx.hashSeed(seed)));
  assert.deepEqual(seq1,seq2,'rng sequence reproducible '+seed);
  for(const st of [10,20,30,40,50,60,70,80]){
    assert(r1[st-1].bossStage,'boss stage '+st+' seed '+seed);
    assert.equal(r1[st-1].enemies.filter(e=>e.boss).length,1,'one boss '+st+' seed '+seed);}
  for(let st=1;st<=80;st++)if(st%10!==0)assert(!r1[st-1].bossStage,'non-boss stage '+st+' seed '+seed);
  layouts.add(JSON.stringify(r1[0].enemies.map(e=>[e.type,Math.round(e.x),Math.round(e.y)])));}
assert.equal(layouts.size,seedSet.length,'different seeds => different stage-1 layouts');
assert.equal(a.length,80,'80 stages');
assert.deepEqual(a[0].enemies.length,33,'stage1 10+11+12');
assert.deepEqual([0,1,2].map(w=>a[0].enemies.filter(e=>e.wave===w).length),[10,11,12],'3 waves');
assert.equal(a[0].enemies.filter(e=>e.active).length,10,'wave1 active only');
for(const st of [10,20,30,40,50,60,70,80]){const r=a[st-1];assert(r.bossStage,'boss stage '+st);
  assert.equal(r.enemies.filter(e=>e.boss).length,1,'one boss '+st);
  assert.equal(r.enemies.length,27,'boss stage 27 enemies '+st);
  assert.equal(r.enemies.find(e=>e.boss).bossName,ctx.BOSS_NAMES[st/10-1],'boss name '+st);}
assert.equal(ctx.BOSS_NAMES.length,8,'8 bosses');
assert.deepEqual(Object.values(ctx.SKIN_UNLOCK),[0,10,20,30,40,50,60,70,80],'skin unlocks every 10');
// one skin per boss clear: locked the stage before, unlocked on the boss clear
for(const [name,need] of Object.entries(ctx.SKIN_UNLOCK)){
  assert(ctx.skinUnlocked(name,need),'skin '+name+' unlocked after clearing boss '+need);
  if(need>0)assert(!ctx.skinUnlocked(name,need-1),'skin '+name+' locked before boss '+need);}
assert(ctx.skinUnlocked('cyan',0),'cyan starter skin always unlocked');
assert(!ctx.skinUnlocked('eclipse',79)&&ctx.skinUnlocked('eclipse',80),'eclipse only after stage 80 boss');
for(const t of ['refreshSkinLocks','equipSkin','o.disabled=locked','clear boss ','Skin locked — clear boss stage ',
  "skin:skinUnlocked(G.skin,G.cleared)?G.skin:'cyan'","skin:skinUnlocked(meta.skin,meta.cleared)?meta.skin:'cyan'",
  'metaSave();refreshSkinLocks();','SKIN UNLOCKED: '])
  assert(html.includes(t),'skin lock/persist wiring '+t);
// skin sprites: transparent background, no black box / separator line (Dec 25 fix).
// Minimal PNG decoder (RGBA, bit depth 8) to check corner + edge alpha of embedded sprites.
function pngAlpha(buf){let off=8,w=0,h=0;const idat=[];
  while(off<buf.length){const len=buf.readUInt32BE(off),type=buf.toString('ascii',off+4,off+8);
    if(type==='IHDR'){w=buf.readUInt32BE(off+8);h=buf.readUInt32BE(off+12);
      assert.equal(buf[off+16],8,'png bit depth');assert.equal(buf[off+17],6,'png RGBA');}
    if(type==='IDAT')idat.push(buf.subarray(off+8,off+8+len));off+=12+len;}
  const raw=zlib.inflateSync(Buffer.concat(idat)),stride=w*4,px=Buffer.alloc(stride*h);
  for(let y=0;y<h;y++){const ft=raw[y*(stride+1)],row=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1));
    for(let x=0;x<stride;x++){const a=x>=4?px[y*stride+x-4]:0,b=y>0?px[(y-1)*stride+x]:0,c=x>=4&&y>0?px[(y-1)*stride+x-4]:0;
      let v=row[x];if(ft===1)v+=a;else if(ft===2)v+=b;else if(ft===3)v+=(a+b)>>1;
      else if(ft===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
      px[y*stride+x]=v&255;}}
  return{w,h,alpha:(x,y)=>px[(y*w+x)*4+3]};}
for(const sk of ['cyan','obsidian','gold','crimson','violet','white','ghost'])
  for(const f of ['idle','run1','run2','attack']){
    const mm=html.match(new RegExp('"'+sk+'-'+f+'":\\s*"data:image/png;base64,([^"]+)"'));
    assert(mm,'embedded skin sprite '+sk+'-'+f);
    const im=pngAlpha(Buffer.from(mm[1],'base64'));
    for(const [x,y] of [[0,0],[im.w-1,0],[0,im.h-1],[im.w-1,im.h-1]])
      assert.equal(im.alpha(x,y),0,'skin '+sk+'-'+f+' corner transparent (no black box)');
    let opaque=0;for(let y=0;y<im.h;y++)for(let x=0;x<im.w;x++)if(im.alpha(x,y)>10)opaque++;
    assert(opaque/(im.w*im.h)<0.5,'skin '+sk+'-'+f+' mostly transparent, opaque='+(opaque/(im.w*im.h)).toFixed(2));}
assert(ctx.BALANCE.expNeed(2)<ctx.BALANCE.expNeed(10)&&ctx.BALANCE.expNeed(10)<ctx.BALANCE.expNeed(40),'EXP curve increasing');
assert(a[3].enemies[0].maxhp>=a[0].enemies[0].maxhp,'enemy HP tier step by stage4 (same slot type may differ, check avg)');
const avg=r=>r.enemies.reduce((x,e)=>x+e.maxhp,0)/r.enemies.length;
assert(avg(a[79])>avg(a[39])&&avg(a[39])>avg(a[9])&&avg(a[9])>avg(a[0]),'enemy HP scales across stages');
assert.equal(ctx.SKILL.dashCD,3);assert.equal(ctx.SKILL.drainCD,7);
assert.equal(ctx.SKILL.ultKills,10);assert.equal(ctx.SKILL.ultMax,3);
assert.equal(ctx.BALANCE.playerSpeed,198,'reaper slowed 225->198');
assert.equal(ctx.BALANCE.enemySpeedScale,.72,'enemies slowed .82->.72');
assert(html.includes('speedCalc(){return BALANCE.playerSpeed*(1+Math.min(.15,.01'),'boots +1%/lv cap +15%');
const boots=ctx.SHOP_ITEMS.find(it=>it.id==='boots');
assert.equal(boots.maxLvl,15,'boots max 15 levels');
assert(boots.desc.includes('+1%')&&boots.desc.includes('max Lv 15 / +15%'),'boots shop text');
const bootPrices=Array.from({length:15},(_,lvl)=>Math.round(boots.base*Math.pow(boots.growth,lvl)));
assert.deepEqual(bootPrices,[60,73,89,109,133,162,198,241,294,359,438,535,652,796,971],'boots escalating price curve');
assert.equal(bootPrices.reduce((a,b)=>a+b,0),5110,'boots total max cost');
assert(html.includes('maxed=it.maxLvl&&lvl>=it.maxLvl')&&html.includes("?'MAX':'🪙 '+c"),'boots MAX shop state');
assert(html.includes('(it.maxLvl&&itemLvl(it.id)>=it.maxLvl)'),'boots purchase blocked at max');
// drops: generous 1-30, tapering, still clearable
const dr1=ctx.BALANCE.dropRates(1),dr30=ctx.BALANCE.dropRates(30),dr80=ctx.BALANCE.dropRates(80);
assert(Math.abs(dr1.coin-.40)<.001&&Math.abs(dr30.coin-.305)<.002&&Math.abs(dr80.coin-.25)<.001,'coin 40/30.5/25%');
assert(Math.abs(dr1.potion-.11)<.001&&Math.abs(dr30.potion-.075)<.002&&Math.abs(dr80.potion-.06)<.001,'potion 11/7.5/6%');
assert(dr1.pity===18&&dr80.pity===25&&dr1.potionCap===4&&dr80.potionCap===3,'pity/cap taper');
// boss strength vs average common: 2.5x (10-50), 4x (60/70), 5x (80)
assert.equal(ctx.BALANCE.bossMult(10),2.5);assert.equal(ctx.BALANCE.bossMult(50),2.5);
assert.equal(ctx.BALANCE.bossMult(60),4);assert.equal(ctx.BALANCE.bossMult(70),4);assert.equal(ctx.BALANCE.bossMult(80),5);
const avgCommonDmg=[7,6,9,8,14,12,8].reduce((x,y)=>x+y,0)/7;
for(const st of [10,60,80]){const boss=a[st-1].enemies.find(e=>e.boss);
  const dmgMul=Math.pow(1.09,Math.floor((st-1)/4));
  const ratio=boss.dmg/(avgCommonDmg*dmgMul);
  assert(Math.abs(ratio-ctx.BALANCE.bossMult(st))<.15,'boss dmg ratio stage '+st+' = '+ratio.toFixed(2));
  assert(boss.maxhp>avg(a[st-1])*3,'boss HP well above avg common stage '+st);}
assert(html.includes("touch.aim='basic'")&&html.includes("touch.aim='dash'")&&html.includes("touch.aim='ult'")&&html.includes("touch.aim='drain'"),'hold-to-aim all skills');
assert(html.includes('sepia(1) saturate(4) hue-rotate(-48deg)'),'aimed enemies tint red');
assert(html.includes('showBossWarn')&&html.includes('thunder'),'boss warning + thunder');
assert.equal(ctx.SHOP_ITEMS.length,8,'8 shop items atk/def/hp/speed/crit');
for(const k of ['boss-0-0','boss-7-3','shop-stall','drop-coin','drop-potion','fx-drain-orb','fx-vortex','item-attack','item-speed','item-crit'])assert(html.includes('"'+k+'"'),'embedded sprite '+k);
assert(html.includes('Soul Warden')&&html.includes('Gold Emperor'),'Gemini boss names');
assert(html.includes('Winged Boots')&&html.includes('Crit Soul Gem'),'speed/crit items');
assert(/function update\(dt\)\{\n  if\(!G\|\|G\.over\|\|paused\)return;/.test(html),'shop pause freezes update: enemies/timers/cooldowns');
assert(html.includes('if(!G||G.over||paused)return;const p=G.p'),'dash blocked while shop paused');
assert(html.includes('closeShop')&&html.includes('touch.drain=false;touch.aim=null;lastInput=Date.now()'),'clean resume clears held inputs + aim');
assert(html.includes('#shopPanel .shopGrid{grid-template-columns:repeat(4,1fr)')&&html.includes('max-height:97dvh')&&html.includes('@media(orientation:landscape) and (max-height:380px)'),'shop landscape 4x2 grid fits all 8 items');
for(const r of a)for(const e of r.enemies)assert(e.x>40&&e.x<1240&&e.y>50&&e.y<500,'enemy in wider 1280 arena');

// Procedural audio: original WebAudio only, gesture-gated, persisted controls, boss variation.
for(const s of ['AUDIO_SPEC','AudioFX','soulseed-audio','audioBar','muteBtn','volDownBtn','volSlider','volUpBtn','volPct',
  "addEventListener('pointerdown',gestureUnlock","addEventListener('keydown'","window.AudioContext||window.webkitAudioContext",
  'Dm Bb F A','Dm Eb Gm A','musicFilter.frequency.setTargetAtTime(bossMode?950:3600','AudioFX.thunderTick'])
  assert(html.includes(s),'missing audio '+s);
assert(!/<audio\b|\.(?:mp3|wav|ogg|m4a)\b/i.test(html),'no external/copyrighted audio files');
assert(!/new\s+(?:window\.)?Audio\s*\(/.test(html),'no HTMLAudio file playback');
for(const name of ['attack','dash','drain','ult','hit','hurt','coin','potion','boss','bossDown','thunder','ui']){
  assert(html.includes("case '"+name+"':"),'SFX synth case '+name);
  assert(html.includes("AudioFX.sfx('"+name+"'")||html.includes("'"+name+"'"),'SFX hook/name '+name);
}
assert(html.includes("GEMINI_SRC[prefs.muted||prefs.volume===0?'icon-mute':'icon-sound']"),'Gemini mute/sound icon state');
assert(html.includes("localStorage.setItem(AUDIO_SPEC.storageKey,JSON.stringify(prefs))"),'audio prefs persisted');
assert(html.includes("slider.addEventListener('input'"),'volume slider wired');
assert(html.includes("document.getElementById('muteBtn').addEventListener('click',toggleMute)"),'mute button wired');
assert(html.includes('boss:{tempo:134')&&html.includes('normal:{tempo:116'),'boss BGM faster/darker than normal');
assert(html.includes('AUDIO_SPEC,AudioFX'),'audio exposed for deterministic browser checks');

// Gemini Dec24 assets wired: 15 icons + boss sign + 4 thunder frames, embedded WebP.
for(const k of ['icon-sound','icon-mute','icon-settings','icon-help','icon-map','icon-exp','icon-coin','icon-potion','icon-boss','icon-minimap','icon-ghost','icon-calendar','icon-fullscreen','icon-flash','icon-revive','boss-stage-sign','thunder-0','thunder-1','thunder-2','thunder-3'])
  assert(html.includes('"'+k+'":"data:image/webp;base64,'),'embedded Gemini asset '+k);
for(const s of ['GEMINI_SRC','data-gemini="boss-stage-sign"','thunderFx','mix-blend-mode:screen','thunderFrame','flash-reduced','soulseed-flash-reduced','soulseed-ghost-enabled','reviveBtn','G.revived=true','minimap-on','syncMinimap','STAGE MAP','HOW TO PLAY','data-icon="settings"','data-icon="help"','data-icon="map"','data-icon="minimap"','data-icon="fullscreen"',"gemIcon('coin')","gemIcon('potion')","gemIcon('exp')","gemIcon('boss')","gemIcon('calendar')","gemIcon('ghost')","gemIcon('flash')"])
  assert(html.includes(s),'missing Gemini wiring '+s);
assert(!html.includes('bw-stripes'),'old CSS boss sign replaced by Gemini sign');
assert((html.match(/data-gemini="thunder-/g)||[]).length===4,'4 thunder sprite frames in DOM');

// Dec24 tap fix: decorative overlays never block; rotate prompt optional banner.
for(const s of ['Dec24 tap fix','#bossWarn,#bossWarn img,#minimap,#playHint','pointer-events:none!important',
 '#iconPanel[hidden],#shopPanel[hidden],#bossWarn[hidden]{display:none!important}',
 'body:not(.playing) #joyZone,body:not(.playing) #iconBar',
 '.bar button,.bar select,.bar input,#startBtn,#dailyBtn{pointer-events:auto!important;touch-action:manipulation',
 '#rotatePrompt .card{pointer-events:none!important','#rotatePlayBtn{pointer-events:auto!important'])
  assert(html.includes(s),'missing tap-fix '+s);

// Start-freeze regression (Dec 24 phone): no auto-fullscreen, RAF-first guarded loop,
// scheduler cap/resync, HUD board cache, safe metaSave
for(const s of ['No auto-fullscreen on Start','function loop(now){requestAnimationFrame(loop);',
 'guard++<32','nextStepTime<actx.currentTime-.5','drawHUD._board','syncHpBars._r',
 "if(actx.state!=='running')actx.resume()",'AudioFX.unlock();'])
  assert(html.includes(s),'missing start-freeze fix '+s);
assert(!html.includes("stage.requestFullscreen({navigationUI:'hide'})"),'auto-fullscreen must stay removed');

// Junie stress-test fixes (2026-12-30 18:02 WIB, JetBrains Air): regression guards
for(const t of ["li.textContent=row","stored seed/tag are untrusted text, never innerHTML","function finalizeRun()","G.finalized=true",
 "if(won||G.revived)finalizeRun()","localStorage.setItem('soulseed-ghost'","G.rec.slice(-6000)",
 "if(!G.killBatch)checkWaveClear()","function checkWaveClear()","G.killBatch--;checkWaveClear()",
 "G.coins+=d.amt;metaSave()","if(G&&!G.ai){metaSave();if(G.over)finalizeRun()}",
 "OS gesture cancel must not fire","pointercancel',e=>end(e,true)","pointerup',e=>end(e,false)",
 "const wasDraining=p.drain","p.drainCD=SKILL.drainCD;touch.drain=false",
 "changing volume must not unmute","const reach=108+p.r+e.r+6","side<p.r+e.r+6",
 "if(!G.ai)document.getElementById('stageSel').value=G.stage","attract must not overwrite"])
  assert(html.includes(t),'Junie stress fix '+t);
assert(!html.includes("b.slice(0,8).map(e=>`<li>${e.tag}"),'leaderboard stored fields must not use innerHTML');
assert(!html.includes("if(prefs.volume>0)prefs.muted=false"),'volume change must not unmute');
assert(!html.includes('along<170&&side<e.r+34'),'dash preview must share collision geometry');
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];new vm.Script(script);
console.log('PASS soul-seed tests: multi-seed determinism (8 seeds, production hashSeed/rng), 80 stages, waves, 8 bosses (dmg 2.5x/4x/5x avg common), drops coin40->25% potion11->6% taper, wider 1280 arena, pixel font, hold-to-aim red tint all skills, BOSS STAGE sign, boss-night thunder, slowed movement 198/.72, boots +1%/lv max15/+15% prices60->971, procedural gothic WebAudio BGM/SFX gesture-gated + persisted volume/mute + boss variation, tap-fix overlays/rotate-banner, start-freeze fix (no auto-fullscreen/RAF-first/scheduler-resync/HUD-cache), Gemini icons/boss-sign/thunder wired (settings/help/map/minimap/fullscreen/flash/ghost/calendar/revive/EXP/coin/potion), dash3s drain7s ult10/max3, Junie stress fixes (board textContent/finalize-once/ghost-save/kill-batch/coin-save/pointercancel/drain-interrupt/mute-preserve/dash-geometry/attract-selector), zero canvas primitives, syntax, naming');
