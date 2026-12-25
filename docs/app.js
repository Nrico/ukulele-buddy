'use strict';
/* ---------------------------------------------------------------- helpers */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store = {get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }};
const PLAY = 'M6 3.5v17l15-8.5z', PAUSE = 'M5 3h5v18H5zM14 3h5v18h-5z';
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const diffWord = d => d <= 3 ? 'Easy' : d <= 6 ? 'Takes practice' : 'Hard';

/* ---------------------------------------------------------------- your own songs */
let mine = store.get('ukebuddy.songs', []);
(() => {   // songs saved by the first version of the app
  let old = null; try { old = localStorage.getItem('ukebuddy.custom'); } catch (e) {}
  if (old && !mine.length) { mine = [{id:'my-1', cat:'Your songs', text:old}]; store.set('ukebuddy.songs', mine); localStorage.removeItem('ukebuddy.custom'); }
})();
const everySong = () => [...mine, ...SONGS];
const findSong = id => everySong().find(s => s.id === id);

/* ---------------------------------------------------------------- song facts */
const statsCache = new Map();
function songStats(entry){
  if (statsCache.has(entry.id)) return statsCache.get(entry.id);
  const sg = parseSong(entry.text), chords = [];
  for (const ev of sg.events) if (ev.orig && !ev.orig.invalid) { const n = chordName(ev.orig); if (!chords.some(c => c.name === n)) chords.push({name:n, c:ev.orig}); }
  const max = Math.max(0, ...chords.map(x => diffOf(x.c)));
  const rank = chords.length <= 3 && max <= 4 ? 0 : max <= 4 || (max <= 5 && chords.length <= 3) ? 1 : max <= 6 ? 2 : 3;
  const st = {title:sg.title, artist:sg.artist, chords:chords.map(x => x.name), objs:chords.map(x => x.c), max, rank, melody:sg.melody.some(m => m.midi != null),
    words:sg.lines.some(l => l.kind === 'lyric' && l.segs.some(x => /[a-z]{2}/i.test(x.text)))};
  statsCache.set(entry.id, st);
  return st;
}

/* ---------------------------------------------------------------- chord pictures: a koa neck, standing up */
function diagramSVG(shape, w, label = ''){
  if (!shape) return '<p>No fingering found</p>';
  const fr = shape.frets, pressed = fr.filter(f => f > 0);
  const maxF = pressed.length ? Math.max(...pressed) : 0, minF = pressed.length ? Math.min(...pressed) : 0;
  const start = maxF <= 4 ? 1 : minF, rows = Math.max(4, maxF - start + 1);
  const cols = state.lefty ? [3, 2, 1, 0] : [0, 1, 2, 3], col = s => cols.indexOf(s);
  const X = c => 23 + c * 20, top = 22, fh = 19, bot = top + rows * fh, H = bot + 17;
  let g = `<rect x="13" y="${top}" width="80" height="${rows * fh}" rx="2" fill="var(--koa)"/>`;
  for (let r = 1; r <= rows; r++) g += `<path d="M13 ${top + r * fh}h80" stroke="#d9dde3" stroke-width="2"/>`;
  if (start === 1) g += `<rect x="11" y="${top - 5}" width="84" height="6" rx="1.5" fill="#f4e8cc" stroke="var(--koa-dark)"/>`;
  else g += `<text x="10" y="${top + fh / 2 + 4}" font-size="11" font-weight="700" text-anchor="end" fill="var(--ink)">${start}</text>`;
  for (let c = 0; c < 4; c++) g += `<path d="M${X(c)} ${top}V${bot}" stroke="#fff6e4" stroke-width="1.6"/>`;
  fr.forEach((f, s) => { if (f === 0) g += `<circle cx="${X(col(s))}" cy="${top - 12}" r="4.5" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`; });
  const dot = (x, y, n) => `<text x="${x}" y="${y + 4.3}" font-size="12" font-weight="800" text-anchor="middle" fill="#fff">${n || ''}</text>`;
  const b = shape.barre;
  if (b) {
    const c1 = Math.min(col(b.from), col(b.to)), c2 = Math.max(col(b.from), col(b.to)), y = top + (b.fret - start + .5) * fh;
    g += `<rect x="${X(c1) - 8}" y="${y - 8}" width="${X(c2) - X(c1) + 16}" height="16" rx="8" fill="#d3224a" stroke="#fff"/>` + dot((X(c1) + X(c2)) / 2, y, b.finger);
  }
  fr.forEach((f, s) => {
    if (f <= 0 || (b && f === b.fret && s >= Math.min(b.from, b.to) && s <= Math.max(b.from, b.to))) return;
    const x = X(col(s)), y = top + (f - start + .5) * fh;
    g += `<circle cx="${x}" cy="${y}" r="8.2" fill="#d3224a" stroke="#fff"/>` + dot(x, y, shape.fingers[s]);
  });
  cols.forEach((s, c) => g += `<text x="${X(c)}" y="${H - 3}" font-size="11.5" font-weight="600" text-anchor="middle" fill="var(--ink)">${'GCEA'[s]}</text>`);
  return `<svg class="diag" viewBox="0 0 106 ${H}" width="${w}" height="${Math.round(w * H / 106)}" role="img" aria-label="${esc(label)} ${spoken(shape)}">${g}</svg>`;
}
const FINGER = ['', 'index', 'middle', 'ring', 'little'];
function spoken(sh){
  if (!sh.frets.some(f => f > 0)) return 'All strings open.';
  if (sh.barre) return `Lay your ${FINGER[sh.barre.finger]} finger across fret ${sh.barre.fret}.`;
  const p = sh.frets.map((f, s) => f > 0 ? `${FINGER[sh.fingers[s]]} finger on ${'GCEA'[s]}, fret ${f}` : '').filter(Boolean).join('; ');
  return p[0].toUpperCase() + p.slice(1) + '.';
}
function sound(midis){ eng.ensure(); eng.ctx.resume(); if (midis) eng.strum(eng.ctx.currentTime + .03, midis, 'D', .9); }

/* ---------------------------------------------------------------- the ukulele you can strum */
const HERO = ['C', 'F', 'G7', 'Am'];
let heroChord = null;
function drawUke(){
  const NX = 34, FX = [96, 146, 193, 237, 279, 318, 355, 390, 423, 454, 483, 510], Y = [104, 119, 134, 149];   // strings lie flat, nut on the left
  let g = `<path d="M0 86 28 90h12v73H28L0 167Z" fill="var(--koa-dark)"/>`;
  g += `<path d="M452 126.500C452 60 500 26 556 36c34 6 48 22 78 18 46-8 66-40 118-40 66 0 108 52 108 112.500S818 239 752 239c-52 0-72-32-118-40-30-4-44 12-78 18-56 10-104-24-104-90.500Z" fill="#c4783a" stroke="var(--koa-dark)" stroke-width="6"/>`;
  g += `<circle cx="612" cy="126.500" r="43" fill="#2c1509" stroke="#f4e8cc" stroke-width="5"/><rect x="742" y="78" width="20" height="97" rx="4" fill="var(--koa-dark)"/><path d="M744 96v61" stroke="#f4e8cc" stroke-width="4"/>`;
  g += `<rect x="${NX}" y="94" width="500" height="65" fill="var(--koa)"/><rect x="${NX - 3}" y="92" width="8" height="69" rx="2" fill="#f4e8cc"/>`;
  for (const x of FX) g += `<path d="M${x} 94v65" stroke="#d9dde3" stroke-width="3"/>`;
  for (const x of [257, 336, 407]) g += `<circle cx="${x}" cy="126.500" r="4.500" fill="#f4e8cc"/>`;
  Y.forEach((y, i) => g += `<path class="str" data-s="${i}" d="M${NX} ${y}H744" stroke="#fff6e4" stroke-width="2.600"/>`);
  g += '<g id="ukeDots"></g>';
  $('#uke').innerHTML = `<svg viewBox="0 0 870 253" role="img" aria-label="A ukulele you can strum">${g}</svg>`;
  const svg = $('#uke svg'), at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 870 / r.width, (e.clientY - r.top) * 253 / r.height]; };
  // Seen from above with the neck to the left, G is the string nearest the player's chin.
  const pluck = i => { eng.ensure(); eng.ctx.resume(); const f = heroChord ? shapesFor(parseChord(heroChord))[0].frets[i] : 0; eng.pluck(i, openMidi()[i] + f, eng.ctx.currentTime + .01, .8);
    const el = $(`#uke .str[data-s="${i}"]`); el.classList.remove('ring'); void el.getBoundingClientRect(); el.classList.add('ring'); };
  let last = null;
  svg.onpointerdown = e => { svg.setPointerCapture(e.pointerId); last = at(e)[1]; const i = Y.findIndex(y => Math.abs(y - last) < 7); if (i >= 0) pluck(i); };
  svg.onpointermove = e => { if (last == null) return; const y = at(e)[1]; const hit = Y.map((v, i) => [v, i]).filter(([v]) => (last < v && y >= v) || (last > v && y <= v)); if (y < last) hit.reverse(); hit.forEach(([, i]) => pluck(i)); last = y; };
  svg.onpointerup = svg.onpointercancel = () => last = null;
  $('#ukeChords').innerHTML = HERO.map(c => `<button data-c="${c}" aria-pressed="false">${c}</button>`).join('');
  $('#ukeChords').onclick = e => {
    const c = e.target.dataset.c; if (!c) return;
    heroChord = heroChord === c ? null : c;
    $$('#ukeChords button').forEach(b => { b.classList.toggle('on', b.dataset.c === heroChord); b.setAttribute('aria-pressed', b.dataset.c === heroChord); });
    const sh = heroChord && shapesFor(parseChord(heroChord))[0], edges = [NX, ...FX];
    $('#ukeDots').innerHTML = sh ? sh.frets.map((f, i) => f ? `<circle cx="${(edges[f - 1] + edges[f]) / 2}" cy="${Y[i]}" r="8.500" fill="#d3224a" stroke="#fff"/><text x="${(edges[f - 1] + edges[f]) / 2}" y="${Y[i] + 4.500}" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">${sh.fingers[i]}</text>` : '').join('') : '';
    if (sh) sound(sh.frets.map((f, i) => openMidi()[i] + f));
  };
}

/* ---------------------------------------------------------------- the songbook */
const LEVELS = [['First songs', 'three easy chords or fewer'], ['Easy', 'comfortable chords'], ['Getting trickier', 'a stretch or two'], ['Challenging', 'at least one hard chord']];
const SHORT = {'Modern hits (chords only)':'Modern hits', 'Classic hits (chords only)':'Classic hits'};
const KNOWABLE = ['C', 'Am', 'F', 'G7', 'G', 'A', 'D', 'Em', 'Dm', 'A7', 'D7', 'E7', 'C7', 'Bb'];
const PATH = [['frere', 'One chord. Your left hand never moves, so you can think about strumming.'], ['mary', 'Two chords. Practice changing without stopping.'], ['twinkle', 'Three chords, and a tune you already know.']];
let cat = 'All', previewId = null;
function renderPath(){
  const byTitle = {frere:/Are You Sleeping/, mary:/^Mary Had/, twinkle:/^Twinkle/};
  $('#path').innerHTML = PATH.map(([k, why]) => {
    const e = SONGS.find(s => byTitle[k].test(songStats(s).title)), st = songStats(e);
    return `<li><div class="pics">${st.objs.map((c, i) => diagramSVG(shapesFor(c)[0], 74, st.chords[i])).join('')}</div><h3>${esc(st.title)}</h3><p>${why}</p><a class="btn" href="#${e.id}">${state.done.includes(e.id) ? 'Play it again' : 'Open this song'}</a></li>`;
  }).join('');
  const first = SONGS.find(s => /^Twinkle/.test(songStats(s).title)), last = findSong(store.get('ukebuddy.last', null));
  const e = last || first; $('#firstBtn').textContent = (last ? 'Back to ' : 'Try ') + songStats(e).title.split(' (')[0]; $('#firstBtn').onclick = () => location.hash = e.id;
}
function renderList(){
  const cats = ['All', ...(mine.length ? ['Your songs'] : []), ...CATEGORIES];
  $('#cats').innerHTML = cats.map(c => `<button data-c="${esc(c)}" class="${c === cat ? 'on' : ''}" aria-pressed="${c === cat}">${esc(SHORT[c] || c)}</button>`).join('');
  $('#know').innerHTML = KNOWABLE.map(c => `<button data-c="${c}" class="${state.known.includes(c) ? 'on' : ''}" aria-pressed="${state.known.includes(c)}">${c}</button>`).join('');
  const q = $('#q').value.trim().toLowerCase();
  const rows = everySong().map(e => ({e, st:songStats(e)})).filter(({e, st}) => (cat === 'All' || e.cat === cat) && (!q || (st.title + ' ' + st.artist).toLowerCase().includes(q)) && (!state.known.length || st.chords.every(c => state.known.includes(c))));
  $('#count').textContent = rows.length ? `${plural(rows.length, 'song')}. Press the round button to hear one, or its name to open it.` : state.known.length ? 'No songs use only those chords yet. Try adding one more chord.' : 'No songs match. Try another word or kind of song.';
  $('#list').innerHTML = LEVELS.map(([name, note], r) => {
    const g = rows.filter(x => x.st.rank === r).sort((a, b) => a.st.chords.length - b.st.chords.length || a.st.max - b.st.max || a.st.title.localeCompare(b.st.title));
    return g.length ? `<h3>${name}<span>${note}</span></h3><ul>${g.map(({e, st}) => `<li><button class="pre${previewId === e.id ? ' on' : ''}" data-id="${e.id}" aria-label="${previewId === e.id ? 'Stop' : 'Hear'} ${esc(st.title)}">${icon(previewId === e.id ? PAUSE : PLAY)}</button><a href="#${e.id}"><b>${esc(st.title)}</b><span class="cs">${st.chords.length > 5 ? plural(st.chords.length, 'chord') : esc(st.chords.join(' '))}</span><span>${state.done.includes(e.id) ? '<i class="done">Played</i>, ' : ''}${esc(st.artist)}${st.words ? '' : ', chords only'}</span></a></li>`).join('')}</ul>` : '';
  }).join('');
}
function stopPreview(){ if (previewId) { previewId = null; player.pause(); markPreview(); } }
function markPreview(){ $$('.pre').forEach(b => { const on = b.dataset.id === previewId; b.classList.toggle('on', on); b.innerHTML = icon(on ? PAUSE : PLAY); b.setAttribute('aria-label', (on ? 'Stop ' : 'Hear ') + songStats(findSong(b.dataset.id)).title); }); }
function preview(id){
  if (previewId === id) return stopPreview();
  player.pause(); openSong(id); previewId = id;
  const m = state.mode; state.mode = 'listen'; player.play(); state.mode = m; markPreview();
}

/* ---------------------------------------------------------------- the song page */
const STRUM = {D:['↓', 'down'], U:['↑', 'up'], X:['×', 'slap'], '-':['·', 'let ring']};
const MODES = {
  listen:{go:'Play', say:() => 'Just listen this time. Watch the chords light up as they change.'},
  play:{go:'Start', say:() => state.countIn ? `You’ll hear ${bpb()} clicks, then strum with me.` : 'Strum with me, starting right away.'},
  pace:{go:'Start', say:() => 'I’ll listen while you strum, and wait until you change chords.'}
};
const ui = {
  shownEv:-2, status:'',
  renderSheet(){
    const st = songStats(findSong(state.songId));
    $('#songTitle').textContent = song.title;
    $('#songMeta').textContent = [song.artist, LEVELS[st.rank][0].replace('First songs', 'Good first song'), plural(st.chords.length, 'chord')].filter(Boolean).join(', ');
    const note = !st.words ? 'This song is still under copyright, so it has chords only. Each box is one chord. Sing the words you know.' : !st.melody ? 'This one has words and chords but no recorded tune, so you’ll hear the ukulele and do the singing.' : '';
    $('#songNote').textContent = findSong(state.songId).cat === 'Your songs' ? '' : note; $('#songNote').hidden = !$('#songNote').textContent;
    $('#sheet').innerHTML = song.lines.map((ln, li) => {
      if (ln.kind === 'comment') return `<p class="comment">${esc(ln.text)}</p>`;
      if (ln.kind === 'section') return `<p class="section-label">${esc(ln.text)}</p>`;
      if (ln.kind === 'blank') return '<div class="blank"></div>';
      const grid = ln.segs.some(x => x.chord) && !ln.segs.some(x => /\S/.test(x.text));
      return `<div class="line${ln.section === 'chorus' ? ' chorus' : ''}${grid ? ' grid' : ''}">` + ln.segs.filter(sg => !grid || sg.chord).map(sg => grid
        ? `<span class="seg" style="--beats:${song.events[sg.ev].beats}"><button class="ch" data-ev="${sg.ev}"></button></span>`
        : `<span class="seg">${sg.chord ? `<button class="ch" data-ev="${sg.ev}"></button>` : '<span class="ch"></span>'}<span class="ly">${esc(sg.text) || ' '}</span></span>`).join('') + '</div>';
    }).join('');
  },
  updateChordNames(){
    let any = false;
    $$('#sheet .ch[data-ev]').forEach(sp => {
      const ev = song.events[+sp.dataset.ev]; sp.classList.remove('simp', 'bad'); sp.title = '';
      if (!ev.orig) { sp.textContent = ev.src ? 'N.C.' : ''; return; }
      if (ev.orig.invalid) { sp.textContent = ev.src; sp.classList.add('bad'); sp.title = 'I don’t know this chord'; return; }
      sp.textContent = ev.disp.name;
      if (ev.disp.name !== ev.disp.trName) { sp.classList.add('simp'); sp.title = 'Easier than ' + ev.disp.trName; any = true; }
    });
    $('#simpLegend').textContent = any ? '* marks an easier chord standing in for a harder one.' : '';
  },
  renderPalette(){
    const seen = new Map(); song.events.forEach(ev => { if (ev.disp && !seen.has(ev.disp.name)) seen.set(ev.disp.name, ev.disp); });
    $('#palette').innerHTML = [...seen].map(([n, d]) => `<div class="pc"><button data-n="${esc(n)}" aria-label="Hear ${esc(n)}"><b>${esc(n)}</b>${diagramSVG(d.shape, 88, n)}</button><small>${d.shape ? diffWord(d.shape.diff) : ''}</small>${d.shapes.length > 1 ? `<button class="link" data-v="${esc(n)}">Another way</button>` : ''}</div>`).join('');
    $('#palette').onclick = e => { const b = e.target.closest('button'); if (!b) return; const n = b.dataset.n || b.dataset.v, d = seen.get(n);
      if (b.dataset.v) { state.voicing[n] = ((state.voicing[n] || 0) + 1) % d.shapes.length; refresh(); sound((song.events.find(x => x.disp && x.disp.name === n) || {disp:d}).disp.midis); const again = $$('#palette [data-v]').find(x => x.dataset.v === n); if (again) again.focus(); } else sound(d.midis); };
  },
  showCursor(force){
    let idx = state.cursor;
    if (player.playing) { const b = player.beatNow(); idx = b < player.startBeat ? eventIndexAt(player.startBeat) : eventIndexAt(b); }
    if (idx === this.shownEv && !force) return;
    this.shownEv = idx;
    $$('#sheet .cur, #sheet .step').forEach(e => e.classList.remove('cur', 'step'));
    const sp = $(`#sheet .ch[data-ev="${idx}"]`), active = player.playing || follow.on;
    if (sp) {
      sp.classList.add('cur'); const line = sp.closest('.line'); line.classList.add('cur');
      if (active && !$('#songview').hidden) {
        const r = line.getBoundingClientRect(), narrow = innerWidth <= 820, top = narrow ? $('#neck').getBoundingClientRect().bottom : 0;
        if (r.top < top + 10 || r.bottom > $('#bar').getBoundingClientRect().top - 40) line.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
      }
    }
    if (follow.on && follow.steps[follow.idx]) follow.steps[follow.idx].evs.slice(1).forEach(i => { const e = $(`#sheet .ch[data-ev="${i}"]`); if (e) e.classList.add('step'); });
    const cur = song.events[idx]; let nxt = null;
    if (follow.on) { const s = follow.steps[follow.idx + 1]; nxt = s ? song.events[s.evs[0]] : null; }
    else for (let i = Math.max(0, idx) + 1; i < song.events.length; i++) { const d = song.events[i].disp; if (d && (!cur || !cur.disp || d.name !== cur.disp.name)) { nxt = song.events[i]; break; } }
    $('#nowLabel').textContent = active ? 'Now' : state.cursor > 0 ? 'Start on' : 'First chord';
    this.show('now', cur && cur.disp, 178); this.show('next', nxt && nxt.disp, 104);
    $('#nowSub').textContent = cur && cur.disp && cur.disp.shape ? spoken(cur.disp.shape) : ''; $('#nextBox').style.visibility = nxt ? '' : 'hidden';
  },
  show(w, d, size){ $(`#${w}Name`).textContent = d ? d.name : ''; $(`#${w}Diag`).innerHTML = d ? diagramSVG(d.shape, size, d.name) : ''; },
  renderBeats(){ $('#dots').innerHTML = '<i></i>'.repeat(bpb()); },
  renderStrum(){ $('#arrows').innerHTML = [...state.pattern].slice(0, 16).map(c => `<i class="${c === '-' ? 'rest' : ''}" title="${STRUM[c.toUpperCase()][1]}">${STRUM[c.toUpperCase()][0]}</i>`).join(''); },
  frame(){
    requestAnimationFrame(() => this.frame());   // first, so one bad frame can't freeze the page
    const dots = $('#dots').children, arrows = $('#arrows').children;
    if (player.playing && song) {
      const b = player.beatNow(), counting = b < player.startBeat; this.showCursor();
      const inBar = Math.floor(mod(counting ? b - player.anchorBeat : b + song.barOffset, bpb()));
      for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i === inBar);
      const slot = counting ? -1 : Math.floor(mod((b + song.barOffset) * 2, state.pattern.length));
      for (let i = 0; i < arrows.length; i++) arrows[i].classList.toggle('on', i === slot);
      const idx = eventIndexAt(b), ev = song.events[idx], nx = song.events[idx + 1];
      const left = ev ? Math.ceil(ev.start + ev.beats - b - 1e-6) : 0;
      $('#changeIn').textContent = !counting && ev && nx && nx.disp && (!ev.disp || nx.disp.name !== ev.disp.name) ? `in ${plural(left, 'beat')}` : '';
      this.say(counting ? `Get ready: ${Math.max(1, Math.floor(b - player.anchorBeat) + 1)}` : state.mode === 'listen' ? 'Listen, and watch the chords change.' : 'Strum with me.');
    } else if (this.wasPlaying) { $('#changeIn').textContent = ''; for (const d of [...dots, ...arrows]) d.classList.remove('on'); }
    this.wasPlaying = player.playing;
  },
  say(t){ if (this.status !== t) { this.status = t; $('#say').textContent = t; } },
  playState(){
    const on = player.playing || follow.on, m = MODES[state.mode];
    $('#playIcon').setAttribute('d', on ? PAUSE : PLAY); $('#playText').textContent = follow.on ? 'Stop' : player.playing ? 'Pause' : state.cursor > 0 && state.mode !== 'pace' ? 'Carry on' : m.go;
    $$('#modes button').forEach(b => { const s = b.dataset.mode === state.mode; b.classList.toggle('on', s); b.setAttribute('aria-checked', s); b.tabIndex = s ? 0 : -1; });
    $$('#speeds button').forEach(b => { const s = Math.abs(state.bpm - Math.round((song.tempo || 96) * b.dataset.s)) < 1; b.classList.toggle('on', s); b.setAttribute('aria-pressed', s); });
    $('#speeds').hidden = state.mode === 'pace'; $('#dots').hidden = state.mode === 'pace'; $('#nextStep').hidden = !follow.on; $('#hear').hidden = !(follow.on && follow.mic);
    if (!on) this.say(m.say());
    this.showCursor(true);
  },
  listenState(){ this.playState(); },
  listenStatus(t){ if (t) this.say(t); },
  listenFrame(live, loud){
    const s = follow.sims(live), n = follow.next();
    $('#mCur').style.width = (loud ? Math.max(0, s.cur) * 100 : 0) + '%'; $('#mNext').style.width = (loud ? Math.max(0, s.next) * 100 : 0) + '%'; $('#mNextName').textContent = n ? n.name : 'End';
  },
  lastChord(){ this.say('That’s the last chord. Let it ring.'); const id = state.songId; setTimeout(() => { if (follow.on && state.songId === id && follow.idx === follow.steps.length - 1) { follow.stop(); state.cursor = 0; this.playState(); this.finished(); } }, 2500); },
  finished(){
    if (previewId) { previewId = null; markPreview(); return; }
    const id = state.songId, m = state.mode, acts = [];
    if (m !== 'listen' && !state.done.includes(id)) { state.done.push(id); savePrefs(); }
    const slower = m === 'play' && $$('#speeds button').findIndex(b => b.classList.contains('on')) !== 0;
    if (m === 'listen') { $('#finTitle').textContent = 'That’s how it goes'; $('#finText').textContent = 'Now pick up your ukulele. You can go slowly.'; acts.push(['Play along slowly', () => { setMode('play'); setSpeed(.6); start(); }, 1], ['Hear it again', start]); }
    else {
      const nx = suggest(id), extra = nx && songStats(nx).chords.filter(c => !songStats(findSong(id)).chords.includes(c));
      $('#finTitle').textContent = 'You played the whole song'; $('#finText').textContent = nx ? `Next, try ${songStats(nx).title}. ${extra.length ? `It adds ${extra.join(' and ')}.` : 'It uses chords you just played.'}` : 'Play it again, or pick another from the songbook.';
      if (nx) acts.push(['Open that song', () => location.hash = nx.id, 1]); acts.push(['Play again', start]); if (slower) acts.push(['Slower', () => { setSpeed(.6); start(); }]);
    }
    acts.push(['Close', () => {}]);
    $('#finAct').replaceChildren(...acts.map(([t, f, go]) => { const b = document.createElement('button'); b.className = 'btn' + (go ? ' go' : ''); b.textContent = t; b.onclick = () => { $('#finish').hidden = true; f(); }; return b; }));
    $('#finish').hidden = false; $('#finAct button').focus();
  }
};
function suggest(id){   // the song that adds the fewest new chords
  const have = songStats(findSong(id)).chords;
  const pool = SONGS.filter(s => s.id !== id && !state.done.includes(s.id)).map(s => { const st = songStats(s); return {s, n:st.chords.filter(c => !have.includes(c)).length, k:st.rank * 3 + (st.words ? 0 : 2) + (st.melody ? 0 : 1) + (st.chords.length < have.length ? 8 : 0)}; });
  pool.sort((a, b) => a.n * 6 + a.k - b.n * 6 - b.k); return pool.length ? pool[0].s : null;
}

function refresh(){
  arrange(); ui.updateChordNames(); ui.renderPalette();
  if (follow.on) follow.syncToCursor();
  ui.showCursor(true); const t = state.transpose; $('#keyName').textContent = keyLabel(t) + (t ? ` (${t > 0 ? '+' : ''}${t})` : '');
}
function setSpeed(s){ state.speed = s; savePrefs(); player.retime(); state.bpm = Math.max(40, Math.min(200, Math.round((song.tempo || 96) * s))); $('#tempo').value = state.bpm; $('#oTempo').textContent = state.bpm; ui.playState(); }
function setMode(m){ halt(); state.mode = m; savePrefs(); ui.playState(); }
function halt(){ if (player.playing) { state.cursor = Math.max(0, eventIndexAt(player.beatNow())); player.pause(); } follow.ticket++; if (follow.on) follow.stop(); }
function start(){ $('#finish').hidden = true; if (state.mode === 'pace') follow.start(); else player.play(); }
function toggle(){ if (player.playing || follow.on) { halt(); ui.playState(); } else start(); }
function setCursor(i){ state.cursor = Math.max(0, Math.min(song.events.length - 1, i)); if (follow.on) follow.syncToCursor(); ui.playState(); }

function openSong(id){
  halt(); song = parseSong(findSong(id).text); Object.assign(state, {songId:id, transpose:0, voicing:{}, cursor:0, swing:false});
  const pats = PATTERNS.filter(p => p.ts === bpb()); state.pattern = song.strum || (pats[0] ? pats[0].p : 'D-'.repeat(bpb()));
  $('#finish').hidden = true; arrange(); ui.renderSheet(); ui.renderBeats(); ui.renderStrum(); refresh(); setSpeed(state.speed); syncControls();
}
function route(){
  let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  const e = id && findSong(id), was = !$('#songview').hidden;
  previewId = null; if (song) halt();
  $('#book').hidden = !!e; $('#songview').hidden = $('#bar').hidden = $('#toBook').hidden = !e; $('#finish').hidden = true;
  if (e) { openSong(id); store.set('ukebuddy.last', id); document.title = song.title + ' · Ukulele Buddy'; scrollTo(0, 0); }
  else { document.title = 'Ukulele Buddy'; renderPath(); renderList(); if (was) scrollTo(0, 0); }
}

/* ---------------------------------------------------------------- controls */
function syncControls(){
  $('#countIn').checked = state.countIn; $('#metro').checked = state.metronome; $('#swing').checked = state.swing; $('#levelSel').value = state.level; $('#lefty').checked = state.lefty; $('#lowG').checked = state.lowG; $('#sens').value = state.sens;
  $('#volUke').value = state.vol.uke; $('#volMel').value = state.vol.mel; $('#volClick').value = state.vol.click; $('#melRow').hidden = !song.melody.length;
  const pats = PATTERNS.filter(p => p.ts === bpb()), hit = pats.some(p => p.p === state.pattern);
  $('#patSel').innerHTML = pats.map(p => `<option value="${p.p}">${esc(p.name)}</option>`).join('') + '<option value="custom">My own</option>'; $('#patSel').value = hit ? state.pattern : 'custom'; $('#patTxt').value = state.pattern;
  $('#keyMsg').textContent = 'A different key can swap hard chords for easy ones. The tune moves with it.';
}
$('#playBtn').onclick = toggle; $('#nextStep').onclick = () => follow.step(1);
$('#modes').onclick = e => { const m = e.target.dataset.mode; if (m) setMode(m); };
$('#modes').onkeydown = e => { const d = {ArrowRight:1, ArrowLeft:-1}[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const k = Object.keys(MODES); setMode(k[mod(k.indexOf(state.mode) + d, 3)]); $('#modes .on').focus(); };
$('#speeds').onclick = e => { if (e.target.dataset.s) setSpeed(+e.target.dataset.s); };
$('#sheet').onclick = e => { const sp = e.target.closest('.ch[data-ev]'); if (!sp) return; const p = player.playing; if (p) player.pause(); setCursor(+sp.dataset.ev); if (p) player.play(); else if (!follow.on && song.events[state.cursor].disp) sound(song.events[state.cursor].disp.midis); };
$('#tempo').oninput = e => { player.retime(); state.bpm = +e.target.value; $('#oTempo').textContent = state.bpm; ui.playState(); };
$('#countIn').onchange = e => { state.countIn = e.target.checked; savePrefs(); ui.playState(); };
$('#metro').onchange = e => { state.metronome = e.target.checked; savePrefs(); };
$('#swing').onchange = e => state.swing = e.target.checked;
$('#levelSel').onchange = e => { state.level = +e.target.value; savePrefs(); refresh(); };
$('#lefty').onchange = e => { state.lefty = e.target.checked; savePrefs(); refresh(); };
$('#lowG').onchange = e => { state.lowG = e.target.checked; savePrefs(); refresh(); };
$('#sens').oninput = e => { state.sens = +e.target.value; savePrefs(); };
for (const [id, k] of [['volUke', 'uke'], ['volMel', 'mel'], ['volClick', 'click']]) $('#' + id).oninput = e => { state.vol[k] = +e.target.value; eng.applyVolumes(); savePrefs(); };
$('#patSel').onchange = e => { if (e.target.value === 'custom') return $('#patTxt').focus(); state.pattern = $('#patTxt').value = e.target.value; ui.renderStrum(); };
$('#patTxt').oninput = e => { const v = e.target.value.replace(/[^DUX-]/gi, ''); if (v !== e.target.value) e.target.value = v; if (!v) return; state.pattern = v; const s = $('#patSel'); s.value = [...s.options].some(o => o.value === v) ? v : 'custom'; ui.renderStrum(); };
const shift = d => { state.transpose = mod(state.transpose + d + 5, 12) - 5; refresh(); };
$('#trDown').onclick = () => shift(-1); $('#trUp').onclick = () => shift(1);
$('#bestKey').onclick = () => {
  let best = state.transpose, score = totalDifficulty(best);
  for (let t = -5; t <= 6; t++) { const s = totalDifficulty(t); if (s < score || (s === score && Math.abs(t) < Math.abs(best))) { best = t; score = s; } }
  $('#keyMsg').textContent = best === state.transpose ? `${keyLabel(best)} is already the easiest key for this song.` : `Moved to ${keyLabel(best)}, which has the easiest chords. Check that it still suits your voice.`;
  state.transpose = best; refresh();
};
$('#cats').onclick = e => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; renderList(); $('#cats .on').focus(); } };
$('#know').onclick = e => { const c = e.target.dataset.c; if (!c) return; state.known = state.known.includes(c) ? state.known.filter(x => x !== c) : [...state.known, c]; savePrefs(); renderList(); $(`#know [data-c="${c}"]`).focus(); };
$('#q').oninput = renderList; $('#list').onclick = e => { const b = e.target.closest('.pre'); if (b) preview(b.dataset.id); };
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d && d.id !== 'editor') d.close(); }));
$('#adjBtn').onclick = () => $('#adjust').showModal();
$('#helpBtn').onclick = () => { $('#readDiag').innerHTML = diagramSVG(shapesFor(parseChord('F'))[0], 120, 'F'); $('#help').showModal(); };

/* ---------------------------------------------------------------- your own songs: writing them */
let editing = null;
const BLANK = '{title: My song}\n{artist: Me}\n{time: 4/4}\n{tempo: 90}\n\n[C]Write your words [F]here, with a [C]chord before each [G7]change\n';
function openEditor(id){ halt(); if (song) ui.playState(); const own = mine.find(s => s.id === id); editing = own ? id : null; $('#edHead').textContent = own ? 'Change your song' : id ? 'Change a copy of this song' : 'Add your own song'; $('#edText').value = id ? findSong(id).text : BLANK; $('#edDelete').hidden = !own; $('#editor').showModal(); }
$('#addBtn').onclick = () => { stopPreview(); openEditor(null); }; $('#editBtn').onclick = () => openEditor(state.songId);
$('#edSave').onclick = () => {
  const text = $('#edText').value, id = editing || 'my-' + (Math.max(0, ...mine.map(s => +s.id.slice(3))) + 1);
  if (editing) mine.find(s => s.id === id).text = text; else mine.push({id, cat:'Your songs', text});
  store.set('ukebuddy.songs', mine); statsCache.delete(id); $('#editor').close(); if (location.hash === '#' + id) route(); else location.hash = id;
};
$('#edDelete').onclick = () => { if (!confirm('Delete this song? This can’t be undone.')) return; mine = mine.filter(s => s.id !== editing); store.set('ukebuddy.songs', mine); state.done = state.done.filter(x => x !== editing); savePrefs(); statsCache.delete(editing); if (!mine.length) cat = 'All'; $('#editor').close(); location.hash = ''; };

/* ---------------------------------------------------------------- tuning */
const tuner = {
  stream:null, timer:null, ticket:0, hist:[],
  open(){ stopPreview(); if (song) { halt(); ui.playState(); } $('#pegs').innerHTML = [...'GCEA'].map((n, i) => `<button data-i="${i}"><b>${n}</b>${['nearest you', 'second', 'third', 'farthest'][i]}</button>`).join(''); $('#tuner').showModal(); },
  async mic(){
    if (this.stream) return this.stop();
    const t = ++this.ticket; eng.ensure(); eng.ctx.resume(); $('#needle').hidden = false; $('#tuneSay').textContent = 'Your browser is asking to use the microphone. Choose Allow.';
    let st; try { st = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:false}}); } catch (e) { $('#tuneSay').textContent = 'The microphone isn’t available. You can still tune by ear.'; return; }
    if (t !== this.ticket) { st.getTracks().forEach(x => x.stop()); return; }
    this.stream = st; this.attach(eng.ctx.createMediaStreamSource(st)); $('#tuneMic').textContent = 'Stop the microphone'; $('#tuneSay').textContent = 'Pluck one string.';
  },
  attach(node){ const a = eng.ctx.createAnalyser(); a.fftSize = 4096; node.connect(a); this.node = node; const b = new Float32Array(4096); this.hist = []; clearInterval(this.timer); this.timer = setInterval(() => { a.getFloatTimeDomainData(b); this.hear(pitch(b, eng.ctx.sampleRate)); }, 70); },
  hear(f){
    if (!f) return;
    this.hist.push(f); if (this.hist.length > 5) this.hist.shift(); const m = 69 + 12 * Math.log2([...this.hist].sort((a, b) => a - b)[this.hist.length >> 1] / 440);
    const open = openMidi(), i = open.reduce((b, v, k) => Math.abs(v - m) < Math.abs(open[b] - m) ? k : b, 0), c = (m - open[i]) * 100;
    $$('#pegs button').forEach((b, k) => b.classList.toggle('on', k === i)); $('#pin').style.left = Math.max(1, Math.min(99, 50 + c / 2)) + '%';
    $('#tuneSay').textContent = Math.abs(c) < 6 ? `${'GCEA'[i]} is in tune` : c < 0 ? `${'GCEA'[i]} is too low. Tighten it${c < -50 ? '' : ' a little'}.` : `${'GCEA'[i]} is too high. Loosen it${c > 50 ? '' : ' a little'}.`;
  },
  stop(){ this.ticket++; clearInterval(this.timer); if (this.stream) this.stream.getTracks().forEach(t => t.stop()); this.stream = null; $('#needle').hidden = true; $('#tuneMic').textContent = 'Check with my microphone'; $$('#pegs .on').forEach(b => b.classList.remove('on')); }
};
// Normalized autocorrelation: the first strong peak gives the period of a plucked string.
function pitch(b, sr){
  const n = 2048; let e = 0; for (let i = 0; i < n; i++) e += b[i] * b[i]; if (Math.sqrt(e / n) < .006) return 0;
  const lo = Math.floor(sr / 700), hi = Math.ceil(sr / 150), r = new Float32Array(hi + 2);
  for (let l = lo - 1; l <= hi + 1; l++) { let s = 0, p = 0; for (let i = 0; i < n; i++) { s += b[i] * b[i + l]; p += b[i + l] * b[i + l]; } r[l] = s / Math.sqrt(e * p || 1); }
  let mx = 0; for (let l = lo; l <= hi; l++) mx = Math.max(mx, r[l]); if (mx < .8) return 0;
  for (let l = lo; l <= hi; l++) if (r[l] > mx * .93 && r[l] >= r[l - 1] && r[l] >= r[l + 1]) { const d = r[l - 1] - 2 * r[l] + r[l + 1]; return sr / (l + (d ? .5 * (r[l - 1] - r[l + 1]) / d : 0)); }
  return 0;
}
$('#tuneBtn').onclick = $('#tune2').onclick = () => tuner.open(); $('#tuneMic').onclick = () => tuner.mic(); $('#tuner').addEventListener('close', () => tuner.stop());
$('#pegs').onclick = e => { const b = e.target.closest('button'); if (b) { eng.ensure(); eng.ctx.resume(); eng.pluck(+b.dataset.i, openMidi()[b.dataset.i], eng.ctx.currentTime + .02, 1); } };

/* ---------------------------------------------------------------- keys */
document.addEventListener('keydown', e => {
  if ($('#songview').hidden || $$('dialog').some(d => d.open) || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const fwd = ['ArrowRight', 'PageDown'].includes(e.key), back = ['ArrowLeft', 'PageUp'].includes(e.key);
  if (e.key === ' ') { if (e.target.closest('button,a,summary') && e.target.id !== 'playBtn') return; e.preventDefault(); if (follow.on) follow.step(1); else toggle(); }
  else if (fwd || back) { e.preventDefault(); if (follow.on) follow.step(fwd ? 1 : -1); else if (!player.playing) { let i = state.cursor; do i += fwd ? 1 : -1; while (i > 0 && i < song.events.length - 1 && !song.events[i].disp); setCursor(i); } }
});

loadPrefs(); if (!MODES[state.mode]) state.mode = 'listen';
drawUke(); addEventListener('hashchange', route); route(); if (!song) { openSong(SONGS[0].id); }
ui.frame();
window.__uke = {state, eng, player, listener, follow, tuner, pitch, shapesFor, song:() => song};   // for testing from the console
