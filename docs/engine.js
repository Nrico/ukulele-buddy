'use strict';
/* ---------------------------------------------------------------- songs */
const SONGS = window.UKE_LIBRARY || [];   // see songs.js
const CATEGORIES = [...new Set(SONGS.map(x => x.cat))];

/* ---------------------------------------------------------------- music theory */
const NOTE_NAMES = ['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const LETTER = {C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const mod = (a,n) => ((a % n) + n) % n;

const QUAL = {
  '':[0,4,7], m:[0,3,7], '7':[0,4,7,10], maj7:[0,4,7,11], m7:[0,3,7,10], mmaj7:[0,3,7,11],
  dim:[0,3,6], dim7:[0,3,6,9], m7b5:[0,3,6,10], aug:[0,4,8], '7#5':[0,4,8,10],
  sus2:[0,2,7], sus4:[0,5,7], '7sus4':[0,5,7,10], '6':[0,4,7,9], m6:[0,3,7,9],
  add9:[0,4,7,2], madd9:[0,3,7,2], '9':[0,4,7,10,2], maj9:[0,4,7,11,2], m9:[0,3,7,10,2],
  '7b9':[0,4,7,10,1], '13':[0,4,7,10,9], '6/9':[0,4,7,9,2], '11':[0,7,10,5], '5':[0,7]
};
const ALIAS = {
  M:'', maj:'', major:'', min:'m', mi:'m', '-':'m', minor:'m',
  M7:'maj7', Maj7:'maj7', ma7:'maj7', 'Δ':'maj7', 'Δ7':'maj7', M9:'maj9', Maj9:'maj9',
  min7:'m7', '-7':'m7', mi7:'m7', 'm(maj7)':'mmaj7', mM7:'mmaj7', minmaj7:'mmaj7',
  '°':'dim', o:'dim', '°7':'dim7', o7:'dim7', 'ø':'m7b5', 'ø7':'m7b5', 'm7-5':'m7b5', 'm7(b5)':'m7b5', min7b5:'m7b5',
  '+':'aug', '+5':'aug', aug5:'aug', '7+5':'7#5', '7aug':'7#5', '+7':'7#5', aug7:'7#5',
  sus:'sus4', '7sus':'7sus4', sus7:'7sus4', '9sus4':'7sus4', '2':'sus2', add2:'add9', madd2:'madd9',
  min9:'m9', '-9':'m9', m11:'m7', min6:'m6', '-6':'m6', '69':'6/9', dom7:'7', '7(b9)':'7b9', add11:''
};
function normQual(q){
  if (q in QUAL) return {q, ok:true};
  if (q in ALIAS) return {q:ALIAS[q], ok:true};
  for (let n = q.length - 1; n > 0; n--) {
    const p = q.slice(0, n);
    if (p in QUAL) return {q:p, ok:false};
    if (p in ALIAS) return {q:ALIAS[p], ok:false};
  }
  return {q:'', ok:false};
}
function accidental(pc, s){ for (const c of s) pc += (c === '#' || c === '♯') ? 1 : (c === 'b' || c === '♭') ? -1 : 0; return mod(pc, 12); }
function parseChord(name){
  name = name.trim();
  if (!name) return null;   // [:2] is a silent spacer, e.g. before a pickup
  if (/^(N\.?C\.?|x|-|%)$/i.test(name)) return null;
  const m = name.match(/^([A-G])([#b♯♭]?)(.*)$/);
  if (!m) return {invalid:true, src:name};
  const root = accidental(LETTER[m[1]], m[2]);
  let rest = m[3], bass = null;
  const sl = rest.match(/^(.*)\/([A-G])([#b♯♭]?)$/);
  if (sl) { rest = sl[1]; bass = accidental(LETTER[sl[2]], sl[3]); }
  const nq = normQual(rest.replace(/\s/g, ''));
  return {root, qual:nq.q, bass, src:name, approx:!nq.ok};
}
const chordName = c => NOTE_NAMES[c.root] + c.qual + (c.bass != null ? '/' + NOTE_NAMES[c.bass] : '');
const transposeChord = (c, n) => ({...c, root:mod(c.root + n, 12), bass:c.bass == null ? null : mod(c.bass + n, 12)});

/* ---------------------------------------------------------------- fingering */
// Strings left-to-right as seen on a chord chart: G C E A (re-entrant).
const OPEN_PC = [7, 0, 4, 9];
const openMidi = () => state.lowG ? [55, 60, 64, 69] : [67, 60, 64, 69];
// Standard shapes teachers use; the generator fills in everything else.
const CANON = {
  'C':'0003','Cm':'0333','C7':'0001','Cmaj7':'0002','Cm7':'3333','C6':'0000',
  'C#':'1114','C#m':'1104','C#7':'1112',
  'D':'2220','Dm':'2210','D7':'2223','Dmaj7':'2224','Dm7':'2211','D6':'2222',
  'Eb':'0331','Ebm':'3321','Eb7':'3334',
  'E':'4442','Em':'0432','E7':'1202','Emaj7':'1302','Em7':'0202',
  'F':'2010','Fm':'1013','F7':'2313','Fmaj7':'2410','Fm7':'1313',
  'F#':'3121','F#m':'2120','F#7':'3424','F#m7':'2424',
  'G':'0232','Gm':'0231','G7':'0212','Gmaj7':'0222','Gm7':'0211','G6':'0202',
  'Ab':'5343','Abm':'4342','Ab7':'1323',
  'A':'2100','Am':'2000','A7':'0100','Amaj7':'1100','Am7':'0000',
  'Bb':'3211','Bbm':'3111','Bb7':'1211','Bbmaj7':'3210',
  'B':'4322','Bm':'4222','B7':'2322','Bm7':'2222'
};

function assignFingers(fr){
  const notes = [];
  fr.forEach((f, s) => { if (f > 0) notes.push({s, f}); });
  const out = {fingers:[0,0,0,0], barre:null, count:0, ok:true};
  if (!notes.length) return out;
  if (notes.length === 1) {
    const n = notes[0];
    out.fingers[n.s] = n.f <= 3 ? n.f : (n.f === 4 ? 3 : 1);
    out.count = 1;
    return out;
  }
  const minF = Math.min(...notes.map(n => n.f));
  const byFret = (a, b) => a.f - b.f || a.strings[0] - b.strings[0];
  // One finger per fret where possible, otherwise squeeze into consecutive fingers.
  const seq = items => {
    let prev = 0; const res = [];
    for (const it of items) { const f = Math.max(prev + 1, it.f - minF + 1); res.push(f); prev = f; }
    if (prev > 4) { res.length = 0; items.forEach((_, i) => res.push(i + 1)); prev = items.length; }
    return prev <= 4 ? res : null;
  };
  const single = notes.map(n => ({f:n.f, strings:[n.s]})).sort(byFret);
  const groupAt = F => {
    const ss = notes.filter(n => n.f === F).map(n => n.s);
    if (ss.length < 2) return null;
    const lo = Math.min(...ss), hi = Math.max(...ss);
    for (let s = lo; s <= hi; s++) if (fr[s] < F) return null;   // nothing open or lower under the bar
    const items = [{f:F, strings:ss, barre:{fret:F, from:lo, to:hi}}];
    notes.filter(n => n.f !== F).forEach(n => items.push({f:n.f, strings:[n.s]}));
    return items.sort(byFret);
  };
  const attempt = items => { if (!items) return null; const fg = seq(items); return fg ? {items, fg} : null; };
  let pick = null;
  const plain = attempt(single);
  if (plain && single.length <= 3) pick = plain;
  if (!pick) pick = attempt(groupAt(minF));
  if (!pick) pick = plain;
  if (!pick) for (const F of [...new Set(notes.map(n => n.f))].sort((a, b) => a - b)) {
    if (F !== minF && (pick = attempt(groupAt(F)))) break;
  }
  if (!pick) return {ok:false};
  pick.items.forEach((it, i) => {
    it.strings.forEach(s => out.fingers[s] = pick.fg[i]);
    if (it.barre) out.barre = {...it.barre, finger:pick.fg[i]};
  });
  out.count = pick.items.length;
  return out;
}

function makeShape(fr){
  const fing = assignFingers(fr);
  if (!fing.ok) return null;
  const pressed = fr.filter(f => f > 0);
  let cost = 0.3;
  if (pressed.length) {
    const mn = Math.min(...pressed), mx = Math.max(...pressed), span = mx - mn;
    cost = fing.count * 0.9 + pressed.length * 0.35 + span * span * 0.6 + (span >= 3 ? 1.5 : 0) + Math.max(0, mx - 5) * 0.4;
    if (fing.barre) cost += fing.barre.finger === 1 ? 1.2 : 3.5;
    if (fr.includes(0) && mn >= 5) cost += 1.5;
  }
  return {frets:fr, fingers:fing.fingers, barre:fing.barre, cost};
}
const toDiff = cost => Math.max(1, Math.min(10, Math.round(cost * 0.85)));

const shapeCache = new Map();
function shapesFor(c){
  const key = NOTE_NAMES[c.root] + c.qual;
  if (shapeCache.has(key)) return shapeCache.get(key);
  const iv = QUAL[c.qual] || QUAL[''];
  const tones = iv.map(i => mod(i + c.root, 12));
  const allowed = new Set(tones);
  // With 4+ tones on 4 strings the fifth is the first thing to drop.
  const req = new Set(iv.length >= 4 ? iv.filter(i => i !== 7).map(i => mod(i + c.root, 12)) : tones);
  const missingPenalty = fr => { const pcs = new Set(fr.map((f, s) => mod(OPEN_PC[s] + f, 12))); let n = 0; for (const t of allowed) if (!pcs.has(t)) n++; return n * 0.4; };
  const opts = OPEN_PC.map(o => { const a = []; for (let f = 0; f <= 12; f++) if (allowed.has(mod(o + f, 12))) a.push(f); return a; });
  const found = [];
  for (const a of opts[0]) for (const b of opts[1]) for (const d of opts[2]) for (const e of opts[3]) {
    const fr = [a, b, d, e];
    const pressed = fr.filter(f => f > 0);
    if (pressed.length && Math.max(...pressed) - Math.min(...pressed) > 3) continue;
    const pcs = new Set(fr.map((f, s) => mod(OPEN_PC[s] + f, 12)));
    let ok = true; for (const r of req) if (!pcs.has(r)) { ok = false; break; }
    if (!ok) continue;
    const sh = makeShape(fr);
    if (!sh) continue;
    sh.cost += missingPenalty(fr);
    found.push(sh);
  }
  found.sort((x, y) => x.cost - y.cost);
  const list = [];
  if (CANON[key]) {
    const sh = makeShape(CANON[key].split('').map(Number));
    if (sh) { sh.cost += missingPenalty(sh.frets); list.push(sh); }
  }
  for (const sh of found) {
    if (list.length >= 5) break;
    if (!list.some(x => x.frets.join() === sh.frets.join())) list.push(sh);
  }
  list.forEach(sh => sh.diff = toDiff(sh.cost));
  shapeCache.set(key, list);
  return list;
}

/* ---------------------------------------------------------------- simplification */
const EXT_REDUCE = {'9':'7', maj9:'maj7', m9:'m7', '13':'7', '7b9':'7', '6/9':'6', add9:'', madd9:'m', '11':'7sus4', '7#5':'7', mmaj7:'m'};
const MINOR_FAM = new Set(['m','m7','m6','m9','mmaj7','madd9']);
const DIM_FAM = new Set(['dim','dim7','m7b5']);
const triadQ = q => MINOR_FAM.has(q) ? 'm' : DIM_FAM.has(q) ? 'dim' : '';

function candidates(c, keyPc){
  const list = [{c:{root:c.root, qual:c.qual, bass:null}, d:0}];
  const add = (q, d, root = c.root) => { if (!list.some(x => x.c.root === root && x.c.qual === q)) list.push({c:{root, qual:q, bass:null}, d}); };
  if (EXT_REDUCE[c.qual] !== undefined) add(EXT_REDUCE[c.qual], 1);
  const tq = triadQ(c.qual);
  add(tq, 2);
  // Adding a 7th keeps the harmony only when the chord is the V of the key.
  if (tq === '' && (keyPc == null || mod(c.root - keyPc, 12) === 7)) add('7', 2.5);
  if (tq === 'm') add('m7', 2.5);
  if (tq === 'dim') add('7', 3, mod(c.root + 8, 12));   // Bdim ≈ G7 without its root
  return list;
}
const diffOf = c => (shapesFor(c)[0] || {diff:99}).diff;

function simplify(c, level, keyPc){
  if (!c || c.invalid || level === 0) return c;
  const cands = candidates(c, level === 1 ? keyPc : null);
  const pickBest = pool => pool.reduce((b, x) => { const dx = diffOf(x.c), db = diffOf(b.c); return dx < db || (dx === db && x.d < b.d) ? x : b; });
  let base, threshold, gain, pool;
  if (level === 1) {
    base = cands.find(x => x.d === 1) || cands[0];
    threshold = 6; gain = 2; pool = cands.filter(x => x.d <= 2.5);
  } else {
    base = cands.find(x => x.d === 2) || cands.find(x => x.d === 1) || cands[0];
    threshold = 4; gain = 1; pool = cands;
  }
  let out = base;
  if (diffOf(base.c) >= threshold) {
    const best = pickBest(pool);
    if (diffOf(base.c) - diffOf(best.c) >= gain) out = best;
  }
  return out.c;
}

/* ---------------------------------------------------------------- parsing */
function parseMelody(str){
  const notes = [];
  for (const tok of str.trim().split(/\s+/)) {
    if (!tok || tok === '|') continue;
    let m = tok.match(/^[Rr_](?::(\d*\.?\d+))?$/);
    if (m) { notes.push({midi:null, beats:m[1] ? parseFloat(m[1]) : 1}); continue; }
    m = tok.match(/^([A-Ga-g])([#b]?)(-?\d)?(?::(\d*\.?\d+))?$/);
    if (!m) continue;
    const pc = accidental(LETTER[m[1].toUpperCase()], m[2]);
    const oct = m[3] != null ? parseInt(m[3]) : 4;
    notes.push({midi:12 * (oct + 1) + pc, beats:m[4] ? parseFloat(m[4]) : 1});
  }
  return notes;
}

function parseSong(text){
  const song = {title:'Untitled', artist:'', key:null, time:[4,4], tempo:null, strum:null, pickup:0, lines:[], events:[], melody:[], totalBeats:0};
  let section = null;
  for (const raw of text.replace(/\r/g, '').split('\n')) {
    const t = raw.trim();
    const dir = t.match(/^\{\s*([^:}]+?)\s*(?::\s*(.*?))?\s*\}$/);
    if (dir) {
      const name = dir[1].toLowerCase(), val = dir[2] || '';
      if (name === 'title' || name === 't') song.title = val;
      else if (['artist','subtitle','st','composer'].includes(name)) song.artist = val;
      else if (name === 'key') song.key = parseChord(val);
      else if (name === 'time') { const m = val.match(/(\d+)\s*\/\s*(\d+)/); if (m) song.time = [parseInt(m[1]), parseInt(m[2])]; }
      else if (name === 'tempo') song.tempo = parseFloat(val) || null;
      else if (name === 'strum') song.strum = val.replace(/\s/g, '');
      else if (name === 'pickup') song.pickup = parseFloat(val) || 0;
      else if (['section','start_of_verse','sov','start_of_bridge','sob'].includes(name)) song.lines.push({kind:'section', text:val || (name.endsWith('b') || name.includes('bridge') ? 'Bridge' : 'Verse')});
      else if (['comment','c','ci','comment_italic','cb'].includes(name)) song.lines.push({kind:'comment', text:val});
      else if (name === 'start_of_chorus' || name === 'soc') { section = 'chorus'; song.lines.push({kind:'section', text:val || 'Chorus'}); }
      else if (name === 'end_of_chorus' || name === 'eoc') section = null;
      continue;
    }
    if (t.startsWith('#')) continue;
    if (t.startsWith('~')) {
      let last = song.lines[song.lines.length - 1];
      if (!last || last.kind !== 'lyric' || last.melody) { last = {kind:'lyric', segs:[], section, melody:null}; song.lines.push(last); }
      last.melody = parseMelody(t.slice(1));
      continue;
    }
    if (!t) { song.lines.push({kind:'blank'}); continue; }
    const segs = [];
    const re = /\[([^\]]+)\]/g;
    let pos = 0, m, pending = null;
    while ((m = re.exec(raw))) {
      const txt = raw.slice(pos, m.index);
      if (pending || txt) segs.push({chord:pending, text:txt});
      const [nm, beats] = m[1].split(':');
      pending = {name:nm.trim(), beats:beats ? parseFloat(beats) : null};
      pos = m.index + m[0].length;
    }
    segs.push({chord:pending, text:raw.slice(pos)});
    song.lines.push({kind:'lyric', segs, section, melody:null});
  }
  // Timeline: each chord gets its beats (default one bar); a line lasts as long as its chords or its melody.
  const bpb = song.time[0];
  let beat = 0;
  song.lines.forEach((ln, li) => {
    if (ln.kind !== 'lyric') return;
    ln.start = beat;
    let acc = 0, lastEv = null;
    for (const sg of ln.segs) {
      if (!sg.chord) continue;
      const beats = sg.chord.beats || bpb;
      lastEv = {orig:parseChord(sg.chord.name), src:sg.chord.name, start:beat + acc, beats, line:li};
      sg.ev = song.events.length;
      song.events.push(lastEv);
      acc += beats;
    }
    let mel = 0;
    for (const n of ln.melody || []) { song.melody.push({midi:n.midi, start:beat + mel, beats:n.beats}); mel += n.beats; }
    ln.beats = Math.max(acc, mel);
    if (lastEv && ln.beats > acc) lastEv.beats += ln.beats - acc;
    beat += ln.beats;
  });
  song.totalBeats = beat;
  // A pickup means beat 0 isn't a downbeat; shift the bar grid so strums and clicks line up.
  song.barOffset = song.pickup ? mod(bpb - song.pickup, bpb) : 0;
  return song;
}

/* ---------------------------------------------------------------- state */
const PATTERNS = [
  {name:'Down on each beat', p:'D-D-D-D-', ts:4},
  {name:'Down-up eighths', p:'DUDUDUDU', ts:4},
  {name:'Island strum', p:'D-DU-UDU', ts:4},
  {name:'Folk', p:'D-DUD-DU', ts:4},
  {name:'Chuck', p:'D-XUD-XU', ts:4},
  {name:'Once per bar', p:'D-------', ts:4},
  {name:'Waltz', p:'D-D-D-', ts:3},
  {name:'Waltz with ups', p:'D-DUDU', ts:3},
  {name:'Waltz, once per bar', p:'D-----', ts:3},
  {name:'6/8, two pulses', p:'D-----D-----', ts:6},
  {name:'6/8, every eighth', p:'D-D-D-D-D-D-', ts:6},
  {name:'6/8 rocking', p:'D-D-U-D-D-U-', ts:6},
  {name:'March (2/4)', p:'D-DU', ts:2}
];
const state = {
  songId:null, mode:'listen', speed:1, known:[], done:[], transpose:0, level:0, voicing:{}, bpm:96, countIn:true, metronome:false, swing:false,
  pattern:'D-D-D-D-', lowG:false, lefty:false, vol:{uke:80, mel:60, click:45}, sens:50, cursor:0
};
const PREF_KEYS = ['mode','speed','known','done','level','countIn','metronome','lowG','lefty','vol','sens'];
function loadPrefs(){ try { const p = JSON.parse(localStorage.getItem('ukebuddy.prefs') || '{}'); PREF_KEYS.forEach(k => { if (p[k] !== undefined) state[k] = p[k]; }); } catch (e) {} }
function savePrefs(){ try { const p = {}; PREF_KEYS.forEach(k => p[k] = state[k]); localStorage.setItem('ukebuddy.prefs', JSON.stringify(p)); } catch (e) {} }

let song = null;
const bpb = () => song.time[0];

function arrange(){
  const om = openMidi();
  song.events.forEach(ev => {
    if (!ev.orig || ev.orig.invalid) { ev.disp = null; return; }
    const tr = transposeChord(ev.orig, state.transpose);
    const c = simplify(tr, state.level, keyPc(state.transpose));
    const name = chordName(c);
    const shapes = shapesFor(c);
    const shape = shapes[(state.voicing[name] || 0) % Math.max(1, shapes.length)] || null;
    ev.disp = {chord:c, name, trName:chordName(tr), shapes, shape, midis:shape ? shape.frets.map((f, i) => om[i] + f) : null};
  });
}

function songKey(){ return song.key && !song.key.invalid ? song.key : (song.events.find(e => e.orig && !e.orig.invalid) || {}).orig; }
function keyPc(t){ const k = songKey(); return k ? mod(k.root + t, 12) : null; }
function keyLabel(t){
  const k = songKey();
  if (!k) return '–';
  const tk = transposeChord(k, t);
  return NOTE_NAMES[tk.root] + (MINOR_FAM.has(tk.qual) ? 'm' : '');
}

function totalDifficulty(t){
  let sum = 0;
  for (const ev of song.events) if (ev.orig && !ev.orig.invalid) sum += diffOf(simplify(transposeChord(ev.orig, t), state.level, keyPc(t)));
  return sum;
}

/* ---------------------------------------------------------------- audio */
const eng = {
  ctx:null, nodes:new Set(), strings:[null,null,null,null], cache:new Map(), noise:null,
  ensure(){
    if (this.ctx) return;
    const ctx = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.master = ctx.createGain(); this.master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);
    this.ukeBus = ctx.createGain();
    const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 320; body.Q.value = 1.2; body.gain.value = 4;
    const air = ctx.createBiquadFilter(); air.type = 'highshelf'; air.frequency.value = 3500; air.gain.value = -4;
    this.ukeVol = ctx.createGain();
    this.ukeBus.connect(body).connect(air).connect(this.ukeVol).connect(this.master);
    this.melVol = ctx.createGain(); this.melVol.connect(this.master);
    this.clickVol = ctx.createGain(); this.clickVol.connect(this.master);
    const nb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.08), ctx.sampleRate);
    const nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / nd.length);
    this.noise = nb;
    this.applyVolumes();
  },
  applyVolumes(){
    if (!this.ctx) return;
    const g = v => (v / 100) ** 2;
    this.ukeVol.gain.value = g(state.vol.uke) * 1.2;
    this.melVol.gain.value = g(state.vol.mel) * 0.9;
    this.clickVol.gain.value = g(state.vol.click) * 0.6;
  },
  track(n){ this.nodes.add(n); n.onended = () => this.nodes.delete(n); },
  silence(){
    for (const n of this.nodes) { try { n.stop(); } catch (e) {} }
    this.nodes.clear(); this.strings = [null,null,null,null];
  },
  // Karplus-Strong plucked string, rendered once per pitch and cached.
  pluckBuf(midi){
    if (this.cache.has(midi)) return this.cache.get(midi);
    const ctx = this.ctx, sr = ctx.sampleRate, f = 440 * 2 ** ((midi - 69) / 12);
    const N = Math.max(2, Math.round(sr / f)), len = Math.floor(sr * 2.2);
    const buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0);
    let lp = 0;
    for (let i = 0; i < N; i++) { lp = lp * 0.45 + (Math.random() * 2 - 1) * 0.55; d[i] = lp; }
    let mean = 0; for (let i = 0; i < N; i++) mean += d[i] / N;
    for (let i = 0; i < N; i++) d[i] -= mean;
    const tau = 1.3 * (392 / f) ** 0.35;
    const g = Math.exp(-1 / (f * tau));
    d[N] = d[0] * g;
    for (let i = N + 1; i < len; i++) d[i] = g * 0.5 * (d[i - N] + d[i - N - 1]);
    let peak = 0; for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
    const k = 0.5 / (peak || 1); for (let i = 0; i < len; i++) d[i] *= k;
    const out = {buf, rate:f * (N + 0.5) / sr};   // the averaging filter adds half a sample of delay
    this.cache.set(midi, out);
    return out;
  },
  pluck(s, midi, t, vel){
    const prev = this.strings[s];
    if (prev) { prev.g.gain.cancelScheduledValues(t); prev.g.gain.setTargetAtTime(0, t, 0.012); }
    const {buf, rate} = this.pluckBuf(midi);
    const src = this.ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vel, t);
    src.connect(g).connect(this.ukeBus);
    src.start(t); src.stop(t + buf.duration / rate);
    this.track(src);
    this.strings[s] = {src, g};
  },
  strum(t, midis, dir, vel){
    const order = dir === 'D' ? [0, 1, 2, 3] : [3, 2, 1, 0];
    const spread = dir === 'D' ? 0.014 : 0.010;
    order.forEach((s, k) => this.pluck(s, midis[s], t + k * spread, vel * (dir === 'U' && s === 0 ? 0.6 : 1) * (0.92 + Math.random() * 0.08)));
  },
  mute(t){
    this.strings.forEach(st => { if (st) { st.g.gain.cancelScheduledValues(t); st.g.gain.setTargetAtTime(0, t, 0.01); } });
    this.strings = [null,null,null,null];
  },
  chuck(t){
    this.mute(t);
    const src = this.ctx.createBufferSource(); src.buffer = this.noise;
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1600; bp.Q.value = 0.8;
    const g = this.ctx.createGain(); g.gain.value = 0.35;
    src.connect(bp).connect(g).connect(this.ukeBus); src.start(t); this.track(src);
  },
  // A soft "ooh" voice for the sung melody.
  note(midi, t, dur, vel){
    const ctx = this.ctx, f = 440 * 2 ** ((midi - 69) / 12);
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
    o1.type = 'sawtooth'; o2.type = 'triangle';
    o1.frequency.value = f; o2.frequency.value = f * 1.003;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.min(4000, f * 3.2); lp.Q.value = 0.8;
    const form = ctx.createBiquadFilter(); form.type = 'peaking'; form.frequency.value = 800; form.Q.value = 2; form.gain.value = 5;
    const env = ctx.createGain();
    const end = t + Math.max(0.08, dur);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(vel, t + 0.05);
    env.gain.setValueAtTime(vel, end - 0.04);
    env.gain.linearRampToValueAtTime(0, end + 0.1);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5.3;
    const lg = ctx.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(0.5, dur));
    lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency);
    const mix = ctx.createGain(); mix.gain.value = 0.35;
    o1.connect(mix); o2.connect(mix);
    mix.connect(lp).connect(form).connect(env).connect(this.melVol);
    [o1, o2, lfo].forEach(o => { o.start(t); o.stop(end + 0.15); this.track(o); });
  },
  click(t, accent){
    const o = this.ctx.createOscillator(); o.frequency.value = accent ? 1600 : 1050;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(accent ? 0.9 : 0.55, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g).connect(this.clickVol); o.start(t); o.stop(t + 0.06); this.track(o);
  }
};

/* ---------------------------------------------------------------- player */
function eventIndexAt(b){
  for (let i = 0; i < song.events.length; i++) { const e = song.events[i]; if (b >= e.start && b < e.start + e.beats) return i; }
  return -1;
}
const player = {
  playing:false, timer:null, anchorTime:0, anchorBeat:0, startBeat:0, nextSlot:0, nextMel:0, ended:false,
  beatNow(){ return this.anchorBeat + (eng.ctx.currentTime - this.anchorTime) * state.bpm / 60; },
  timeOf(b){ return this.anchorTime + (b - this.anchorBeat) * 60 / state.bpm; },
  slotBeat(k){ return (k % 2 !== 0 && state.swing) ? Math.floor(k / 2) + 2 / 3 : k / 2; },
  play(){
    if (!song.totalBeats) return;
    if (follow.on) follow.stop();
    eng.ensure(); eng.ctx.resume();
    const ev = song.events[state.cursor];
    const start = ev && ev.start < song.totalBeats ? ev.start : 0;
    const ci = state.mode === 'play' && state.countIn ? bpb() : 0;
    this.startBeat = start;
    this.anchorBeat = start - ci;
    this.anchorTime = eng.ctx.currentTime + 0.12;
    this.nextSlot = Math.ceil(this.anchorBeat * 2 - 1e-6);
    this.nextMel = song.melody.findIndex(m => m.start >= start - 1e-6);
    if (this.nextMel < 0) this.nextMel = song.melody.length;
    this.ended = false; this.playing = true;
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 25);
    this.tick();
    ui.playState();
  },
  pause(){
    if (!this.playing) return;
    clearInterval(this.timer); this.playing = false;
    eng.silence();
    ui.playState();
  },
  finish(){
    clearInterval(this.timer); this.playing = false;
    state.cursor = 0; ui.showCursor(); ui.playState(); ui.finished();
  },
  retime(){   // tempo changed mid-song: keep the current beat where it is
    if (!this.playing) return;
    const b = this.beatNow();
    this.anchorTime = eng.ctx.currentTime; this.anchorBeat = b;
  },
  tick(){
    // Background tabs throttle timers to ~1s, so schedule further ahead while hidden.
    const ctx = eng.ctx, horizon = ctx.currentTime + (document.hidden ? 1.5 : 0.15), end = song.totalBeats, n = bpb();
    const pat = state.pattern || 'D-';
    while (!this.ended) {
      const k = this.nextSlot, bu = k / 2, b = this.slotBeat(k), t = this.timeOf(b);
      if (t > horizon) break;
      if (bu >= end) {
        const last = song.events[song.events.length - 1];
        if (last && last.disp && last.disp.midis && last.start + last.beats >= end) eng.strum(t, last.disp.midis, 'D', 0.8);
        this.ended = true; break;
      }
      if (bu < this.startBeat) {
        if (k % 2 === 0) eng.click(t, mod(bu - this.anchorBeat, n) === 0);
      } else {
        if (state.metronome && k % 2 === 0) eng.click(t, mod(bu + song.barOffset, n) === 0);
        const ei = eventIndexAt(bu), ev = song.events[ei];
        if (ev && ev.disp && ev.disp.midis) {
          const ch = pat[mod(k + song.barOffset * 2, pat.length)];
          if (ch === 'D' || ch === 'd') eng.strum(t, ev.disp.midis, 'D', ch === 'D' ? 0.9 : 0.45);
          else if (ch === 'U' || ch === 'u') eng.strum(t, ev.disp.midis, 'U', ch === 'U' ? 0.6 : 0.35);
          else if (ch === 'X' || ch === 'x') eng.chuck(t);
        } else if (ev && !ev.disp && ev.start === bu) eng.mute(t);
      }
      this.nextSlot++;
    }
    while (this.nextMel < song.melody.length) {
      const m = song.melody[this.nextMel], t = this.timeOf(m.start);
      if (t > horizon) break;
      if (m.midi != null) eng.note(m.midi + state.transpose, t, m.beats * 60 / state.bpm * 0.95, 0.5);
      this.nextMel++;
    }
    if (this.ended && ctx.currentTime > this.timeOf(end) + 0.3) this.finish();
  }
};

/* ---------------------------------------------------------------- listen & follow */
function chordTemplate(disp){
  const v = new Float32Array(12);
  const midis = disp.midis || (QUAL[disp.chord.qual] || []).map(i => 60 + disp.chord.root + i);
  for (const m of midis) { v[m % 12] += 1; v[(m + 7) % 12] += 0.33; v[(m + 4) % 12] += 0.15; }
  return v;
}
// Mean-centred correlation: plain cosine scores every chord ~0.8 because harmonics fill in all the pitch classes.
function correlation(a, b){
  let ma = 0, mb = 0;
  for (let i = 0; i < 12; i++) { ma += a[i] / 12; mb += b[i] / 12; }
  let d = 0, na = 0, nb = 0;
  for (let i = 0; i < 12; i++) { const x = a[i] - ma, y = b[i] - mb; d += x * y; na += x * x; nb += y * y; }
  return na && nb ? d / Math.sqrt(na * nb) : 0;
}
const listener = {
  analyser:null, src:null, stream:null, timer:null, binPc:null, fbuf:null, tbuf:null,
  avgE:0, lastOnset:0, collect:0, skip:0, acc:new Float32Array(12), live:new Float32Array(12), onDecide:null, onFrame:null, onSteady:null, frames:0,
  async startMic(){
    eng.ensure(); await eng.ctx.resume();
    this.stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:false}});
    this.attach(eng.ctx.createMediaStreamSource(this.stream));
  },
  attach(node){
    const ctx = eng.ctx;
    this.analyser = ctx.createAnalyser(); this.analyser.fftSize = 8192; this.analyser.smoothingTimeConstant = 0;
    node.connect(this.analyser); this.src = node;
    const n = this.analyser.frequencyBinCount;
    this.fbuf = new Float32Array(n); this.tbuf = new Float32Array(this.analyser.fftSize);
    this.binPc = new Int8Array(n).fill(-1);
    for (let k = 1; k < n; k++) {
      const f = k * ctx.sampleRate / this.analyser.fftSize;
      if (f < 170 || f > 2400) continue;
      this.binPc[k] = mod(Math.round(69 + 12 * Math.log2(f / 440)), 12);
    }
    clearInterval(this.timer);
    this.timer = setInterval(() => this.frame(), 30);
  },
  stop(){
    clearInterval(this.timer); this.timer = null;
    try { this.src && this.src.disconnect(this.analyser); } catch (e) {}
    if (this.stream) this.stream.getTracks().forEach(t => t.stop());
    this.stream = null; this.src = null; this.analyser = null;
  },
  frame(){
    const a = this.analyser; if (!a) return;
    a.getFloatTimeDomainData(this.tbuf);
    let e = 0; const tail = this.tbuf.length - 2048;
    for (let i = tail; i < this.tbuf.length; i++) e += this.tbuf[i] * this.tbuf[i];
    e = Math.sqrt(e / 2048);
    a.getFloatFrequencyData(this.fbuf);
    const fb = this.fbuf, n = fb.length, ch = new Float32Array(12);
    let maxDb = -200;
    for (let k = 1; k < n; k++) if (this.binPc[k] >= 0 && fb[k] > maxDb) maxDb = fb[k];
    for (let k = 2; k < n - 1; k++) {   // spectral peaks only, so noise doesn't smear the chroma
      const pc = this.binPc[k]; if (pc < 0) continue;
      const v = fb[k];
      if (v > fb[k - 1] && v >= fb[k + 1] && v > maxDb - 40) ch[pc] += 10 ** (v / 20);
    }
    let mx = 0; for (const v of ch) mx = Math.max(mx, v);
    if (mx > 0) for (let i = 0; i < 12; i++) ch[i] /= mx;
    const gate = 0.022 * (1.05 - state.sens / 100);
    const loud = e > gate;
    for (let i = 0; i < 12; i++) this.live[i] = this.live[i] * 0.6 + (loud ? ch[i] : 0) * 0.4;
    const now = performance.now() / 1000;
    if (loud && e > this.avgE * 1.3 && now - this.lastOnset > 0.18) {
      this.lastOnset = now; this.collect = 6; this.skip = 2; this.acc.fill(0);
    }
    this.avgE = this.avgE * 0.85 + e * 0.15;
    if (this.collect > 0) {
      if (this.skip > 0) this.skip--;
      else { for (let i = 0; i < 12; i++) this.acc[i] += ch[i]; if (--this.collect === 0 && this.onDecide) this.onDecide(this.acc); }
    }
    // Ringing chords with no fresh strum still get checked a few times a second.
    if (loud && ++this.frames % 8 === 0 && now - this.lastOnset > 0.25 && this.onSteady) this.onSteady(this.live);
    if (this.onFrame) this.onFrame(this.live, loud);
  }
};

const follow = {
  on:false, mic:false, ticket:0, steps:[], idx:0, agree:0,
  buildSteps(){
    this.steps = [];
    song.events.forEach((ev, i) => {
      if (!ev.disp) return;
      const last = this.steps[this.steps.length - 1];
      if (last && last.name === ev.disp.name) last.evs.push(i);
      else this.steps.push({name:ev.disp.name, evs:[i]});
    });
  },
  syncToCursor(){
    this.buildSteps();
    const i = this.steps.findIndex(s => s.evs.includes(state.cursor));
    this.idx = i >= 0 ? i : 0;
  },
  async start(){
    if (player.playing) player.pause();
    const ticket = ++this.ticket;
    ui.listenStatus('Your browser is asking to use the microphone. Choose Allow.');
    let mic = true;
    try { await listener.startMic(); }
    catch (err) { mic = false; }
    if (ticket !== this.ticket) { listener.stop(); return; }   // the player moved on while the question was open
    this.begin(mic);
  },
  begin(mic = true){   // separate from start() so a test can feed any audio node instead of the mic
    this.on = true; this.mic = mic;
    this.syncToCursor();
    listener.onDecide = acc => this.decide(acc);
    listener.onSteady = live => { if (this.wants(live)) { if (++this.agree >= 2) { this.agree = 0; this.step(1); } } else this.agree = 0; };
    listener.onFrame = (live, loud) => ui.listenFrame(live, loud);
    ui.listenState(); ui.showCursor();
    ui.listenStatus(mic ? 'Listening. Strum the chord shown, then change to the next one when you’re ready.' : 'No microphone, and that’s fine. Strum, then press the right arrow or tap Next chord.');
  },
  stop(){
    this.ticket++; this.on = false; listener.stop(); listener.onDecide = listener.onFrame = listener.onSteady = null;
    ui.listenState(); ui.showCursor();
    ui.listenStatus('');
  },
  cur(){ const s = this.steps[this.idx]; return s ? song.events[s.evs[0]].disp : null; },
  next(){ const s = this.steps[this.idx + 1]; return s ? song.events[s.evs[0]].disp : null; },
  sims(chroma){
    const c = this.cur(), n = this.next();
    return {cur:c ? correlation(chroma, chordTemplate(c)) : 0, next:n ? correlation(chroma, chordTemplate(n)) : 0};
  },
  triads:null,
  bestTriad(chroma){   // how well the sound fits *any* major/minor chord, so a relative (Am vs C) can't sneak through
    if (!this.triads) {
      this.triads = [];
      for (let r = 0; r < 12; r++) for (const q of ['', 'm']) {
        const c = {root:r, qual:q, bass:null}, sh = shapesFor(c)[0];
        this.triads.push(chordTemplate({chord:c, midis:sh ? sh.frets.map((f, i) => 67 + [0, -7, -3, 2][i] + f) : null}));
      }
    }
    let best = 0;
    for (const t of this.triads) best = Math.max(best, correlation(chroma, t));
    return best;
  },
  wants(chroma){   // does this sound say "the player has moved to the next chord"?
    // Noise, talking and claps spread energy over all 12 notes; a strummed chord piles it on 3-4.
    let mean = 0, mx = 0;
    for (const v of chroma) { mean += v / 12; mx = Math.max(mx, v); }
    if (!mx || mean / mx > 0.48) return false;
    const s = this.sims(chroma);
    const margin = 0.01 + (1 - state.sens / 100) * 0.04;
    return !!this.next() && s.next > 0.5 && s.next > s.cur + margin && s.next >= this.bestTriad(chroma) - 0.01;
  },
  decide(acc){ if (this.wants(acc)) { this.agree = 0; this.step(1); } },
  step(d){
    this.idx = Math.max(0, Math.min(this.steps.length - 1, this.idx + d));
    state.cursor = this.steps[this.idx] ? this.steps[this.idx].evs[0] : 0;
    ui.showCursor();
    if (this.idx === this.steps.length - 1) ui.lastChord();
  }
};
