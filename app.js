/* SPOFERAN Ideen · reine Demo · keine Live-Anbindung */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Navigation: Punkte, Pfeiltasten, Einblenden */
  const sections = $$('main > section');
  const nav = $$('.dots a');
  let cur = 0;
  const so = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    cur = sections.indexOf(e.target);
    nav.forEach((a) => a.classList.toggle('active', a.dataset.nav === (e.target.dataset.nav || e.target.id)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => so.observe(s));
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea') || document.querySelector('.phone.big')) return;
    const d = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) ? 1 : ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    cur = Math.max(0, Math.min(sections.length - 1, cur + d));
    sections[cur].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .15 });
  $$('.slide:not(.hero) > *').forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = `${(i % 5) * 70}ms`; rv.observe(el); });

  /* 1 Shorts: Schritte laufen durch, Video per Datei oder Drag & Drop */
  const steps = $$('#steps li');
  let si = 0;
  const lit = () => steps.forEach((s, i) => s.classList.toggle('on', i === si));
  lit();
  if (!reduce) setInterval(() => { if (!document.hidden) { si = (si + 1) % steps.length; lit(); } }, 1500);

  const vid = $('#vid'), drop = $('#drop'), phone = $('#phone'), snd = $('#snd');
  const show = (src) => { vid.src = src; vid.hidden = false; snd.parentElement.hidden = false; drop.hidden = true; phone.classList.add('has-vid'); vid.play().catch(() => {}); };
  fetch('media/short.mp4', { method: 'HEAD' }).then((r) => { if (r.ok) show('media/short.mp4'); }).catch(() => {});
  const isBig = () => phone.classList.contains('big');
  const sound = (on) => { vid.muted = !on; if (on) { vid.currentTime = 0; vid.play().catch(() => {}); } };
  vid.addEventListener('volumechange', () => { snd.textContent = vid.muted ? '🔇 Ton an' : '🔊 Ton aus'; });
  snd.addEventListener('click', () => sound(vid.muted));
  /* Groß: füllt immer das Fenster; echtes Vollbild kommt dazu, wenn der Browser es erlaubt */
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const big = (on) => {
    if (on === isBig()) return;
    phone.classList.toggle('big', on);
    document.documentElement.classList.toggle('lock', on);
    $('#fs').textContent = on ? '✕ Schließen' : '⤢ Vollbild';
    if (on) {
      sound(true);
      const go = phone.requestFullscreen || phone.webkitRequestFullscreen;
      if (go) Promise.resolve(go.call(phone)).catch(() => {});
    } else {
      if (fsEl()) Promise.resolve((document.exitFullscreen || document.webkitExitFullscreen).call(document)).catch(() => {});
      phone.scrollIntoView({ block: 'center' });
    }
  };
  $('#fs').addEventListener('click', () => big(!isBig()));
  vid.addEventListener('click', () => { if (isBig()) { if (vid.paused) vid.play().catch(() => {}); else vid.pause(); } else sound(vid.muted); });
  vid.addEventListener('dblclick', () => big(!isBig()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') big(false); });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach((t) => document.addEventListener(t, () => { if (!fsEl()) big(false); }));
  $('#file').addEventListener('change', (e) => { const f = e.target.files[0]; if (f) show(URL.createObjectURL(f)); });
  ['dragenter', 'dragover'].forEach((t) => phone.addEventListener(t, (e) => { e.preventDefault(); phone.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => phone.addEventListener(t, (e) => { e.preventDefault(); phone.classList.remove('over'); }));
  phone.addEventListener('drop', (e) => { const f = [...e.dataTransfer.files].find((x) => x.type.startsWith('video/')); if (f) show(URL.createObjectURL(f)); });

  /* Story baut sich auf: Bild, Name, Satz, Link */
  const stEls = $$('#story [data-s]'), stList = $$('#stList li');
  if (!reduce) {
    $('#story').classList.add('anim');
    const SEQ = [0, 1, 2, 3, 3, 3];
    let qi = 0;
    const st = () => { const s = SEQ[qi]; stEls.forEach((el) => el.classList.toggle('show', +el.dataset.s <= s)); stList.forEach((li, i) => li.classList.toggle('on', i === s)); };
    st();
    setInterval(() => { if (!document.hidden) { qi = (qi + 1) % SEQ.length; st(); } }, 1200);
  }

  /* 2 Redaktion: Punkt und passender Teil im Bild leuchten zusammen */
  const rp = $$('#rpts li'), hs = $$('#hub [data-h]');
  let ri = 0, rAuto;
  const rset = (i) => { ri = i; rp.forEach((li, k) => li.classList.toggle('on', k === i)); hs.forEach((el) => el.classList.toggle('hot', +el.dataset.h === i)); };
  rset(0);
  rp.forEach((li, i) => {
    li.addEventListener('click', () => { clearInterval(rAuto); rset(i); });
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clearInterval(rAuto); rset(i); } });
  });
  if (!reduce) rAuto = setInterval(() => { if (!document.hidden) rset((ri + 1) % rp.length); }, 2400);

  /* Übersetzung: Beispielsprachen, die Auswahl ist offen */
  const TR = [
    ['DE', 'Valencia-Marathon: Startzeit, Strecke, Favoriten'],
    ['EN', 'Valencia Marathon: start time, course, favourites'],
    ['ES', 'Maratón de Valencia: salida, recorrido, favoritos'],
    ['FR', 'Marathon de Valence : départ, parcours, favoris'],
    ['IT', 'Maratona di Valencia: partenza, percorso, favoriti'],
    ['NL', 'Marathon van Valencia: starttijd, parcours, favorieten'],
    ['PL', 'Maraton w Walencji: start, trasa, faworyci'],
    ['PT', 'Maratona de Valência: partida, percurso, favoritos'],
  ];
  const chips = $('#chips'), tr = $('#tr');
  chips.innerHTML = TR.map(([c]) => `<i>${c}</i>`).join('') + '<i>…</i>';
  let ti = 0;
  const tset = (anim) => {
    $$('i', chips).forEach((c, i) => c.classList.toggle('on', i === ti));
    tr.lang = TR[ti][0].toLowerCase(); tr.textContent = TR[ti][1];
    if (anim) { tr.classList.remove('swap'); void tr.offsetWidth; tr.classList.add('swap'); }
  };
  tset(false);
  if (!reduce) setInterval(() => { if (!document.hidden) { ti = (ti + 1) % TR.length; tset(true); } }, 1500);

  /* 3 Bestzeiten: fiktives Profil mit mehreren Sportarten */
  const SPORTS = [['lauf', 'Laufen'], ['tri', 'Triathlon'], ['la', 'Leichtathletik']];
  /* kind: t = Zeit, s = Sekunden mit Hundertstel, m = Weite in Metern (höher ist besser) */
  const DI = {
    '5km': { s: 'lauf', l: '5 km', kind: 't' },
    '10km': { s: 'lauf', l: '10 km', kind: 't' },
    hm: { s: 'lauf', l: 'Halbmarathon', kind: 't' },
    m: { s: 'lauf', l: 'Marathon', kind: 't' },
    tsp: { s: 'tri', l: 'Sprintdistanz', kind: 't', split: ['15:20', '39:40', '24:48'] },
    tol: { s: 'tri', l: 'Olympische Distanz', kind: 't', split: ['31:30', '1:18:50', '50:52'] },
    tmd: { s: 'tri', l: 'Mitteldistanz', kind: 't', split: ['41:10', '2:58:30', '1:56:22'] },
    '100m': { s: 'la', l: '100 m', kind: 's' },
    '200m': { s: 'la', l: '200 m', kind: 's' },
    weit: { s: 'la', l: 'Weitsprung', kind: 'm' },
  };
  const RES = {
    '5km': [['22:48', '2024-05-12', 'Demo-Frühlingslauf'], ['22:15', '2024-09-08', 'Demo-Stadtlauf'], ['21:52', '2025-04-27', 'Demo-Frühlingslauf'], ['22:05', '2025-08-17', 'Beispiel-Sommerlauf'], ['21:31', '2025-10-05', 'Beispiel-Herbstlauf']],
    '10km': [['47:40', '2024-06-16', 'Demo-Citylauf'], ['46:12', '2025-03-23', 'Beispiel-Klassiker'], ['45:05', '2025-09-21', 'Demo-Citylauf'], ['44:38', '2026-04-19', 'Beispiel-Klassiker']],
    hm: [['1:44:20', '2024-10-13', 'Demo-Halbmarathon Nord'], ['1:41:55', '2025-04-06', 'Beispiel-Halbmarathon am Fluss'], ['1:39:47', '2026-03-29', 'Beispiel-Halbmarathon am Fluss']],
    m: [['3:38:10', '2025-10-26', 'Demo-Marathon'], ['3:31:44', '2026-04-26', 'Beispiel-Frühjahrsmarathon']],
    tsp: [['1:24:10', '2024-06-09', 'Demo-Seetriathlon'], ['1:21:35', '2025-06-15', 'Demo-Seetriathlon'], ['1:19:48', '2026-06-14', 'Demo-Seetriathlon']],
    tol: [['2:52:30', '2024-08-18', 'Beispiel-Citytriathlon'], ['2:46:05', '2025-08-17', 'Beispiel-Citytriathlon'], ['2:41:12', '2026-08-16', 'Beispiel-Citytriathlon']],
    tmd: [['5:48:20', '2025-09-14', 'Demo-Mitteldistanz'], ['5:36:02', '2026-09-13', 'Demo-Mitteldistanz']],
    '100m': [['13,92', '2024-05-25', 'Demo-Bahneröffnung'], ['13,61', '2025-06-07', 'Beispiel-Abendsportfest'], ['13,48', '2026-05-30', 'Demo-Bahneröffnung']],
    '200m': [['28,90', '2024-07-06', 'Beispiel-Abendsportfest'], ['28,14', '2025-07-05', 'Beispiel-Abendsportfest'], ['27,76', '2026-07-04', 'Beispiel-Abendsportfest']],
    weit: [['4,52', '2024-05-25', 'Demo-Bahneröffnung'], ['4,71', '2025-06-07', 'Beispiel-Abendsportfest'], ['4,66', '2025-08-23', 'Demo-Sommersportfest'], ['4,85', '2026-05-30', 'Demo-Bahneröffnung']],
  };
  const YEAR = '2026';
  const UNIT = { t: '', s: ' s', m: ' m' };
  const sec = (t) => t.split(':').reduce((a, v) => a * 60 + +v, 0);
  const val = (t) => (t.includes(':') ? sec(t) : parseFloat(t.replace(',', '.')));
  const fmt = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`; };
  const axis = (k, v) => (DI[k].kind === 't' ? fmt(v) : v.toFixed(2).replace('.', ','));
  const hi = (k) => DI[k].kind === 'm';
  const MO = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const dL = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d}. ${MO[m - 1]} ${y}`; };
  const dS = (iso) => { const [y, m] = iso.split('-').map(Number); return `${MO[m - 1]} ${String(y).slice(2)}`; };
  const all = (k) => RES[k].map(([t, date, ev]) => ({ t, date, ev, v: val(t) }));
  const bestOf = (k, L) => (L.length ? L.reduce((a, b) => ((hi(k) ? b.v > a.v : b.v < a.v) ? b : a)) : null);

  const flat = Object.values(RES).flat();
  $('#stats').innerHTML = [[flat.length, 'Leistungen'], [Object.keys(DI).length, 'Disziplinen'], [new Set(flat.map((r) => r[1].slice(0, 4))).size, 'Jahre dabei']].map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('');
  $('#sports').innerHTML = SPORTS.map(([k, l]) => `<button role="tab" data-s="${k}">${l}</button>`).join('');

  let tab = 'pb', sport = 'lauf', dist = 'hm';
  function renderPB() {
    const keys = Object.keys(DI).filter((k) => DI[k].s === sport);
    const list = keys.map((k) => ({ k, b: bestOf(k, tab === 'pb' ? all(k) : all(k).filter((x) => x.date.startsWith(YEAR))) })).filter((r) => r.b);
    if (!list.some((r) => r.k === dist)) dist = list.length ? list[0].k : keys[0];
    $$('#tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.t === tab)));
    $$('#sports button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.s === sport)));
    $('#rows').innerHTML = list.length
      ? list.map((r, i) => `<button data-d="${r.k}" style="animation-delay:${i * 60}ms"><span><b>${DI[r.k].l}</b><small>${r.b.ev} · ${dL(r.b.date)}</small></span><em>${r.b.t}${UNIT[DI[r.k].kind]}</em></button>`).join('')
      : `<p class="none">Keine Ergebnisse ${YEAR}</p>`;
    showDist();
  }
  function showDist() {
    $$('#rows button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.d === dist)));
    $('#vlT').textContent = `Verlauf ${DI[dist].l}`;
    chart(dist);
    const sp = DI[dist].split, box = $('#split'), N = ['Schwimmen', 'Rad', 'Lauf'];
    box.hidden = !sp;
    if (sp) box.innerHTML = `<p class="label">Bestzeit im Detail</p><div class="sbar">${sp.map((t, i) => `<i class="c${i}" style="flex:${sec(t)}"></i>`).join('')}</div><div class="sleg">${sp.map((t, i) => `<span><i class="c${i}"></i>${N[i]} <b>${t}</b></span>`).join('')}</div>`;
  }
  function chart(k) {
    const L = all(k), best = bestOf(k, L), u = UNIT[DI[k].kind];
    const box = $('#chart'), W = 400, H = 220, l = 54, r = 16, t = 16, b = 30;
    const ts = L.map((x) => new Date(x.date).getTime()), vs = L.map((x) => x.v);
    const t0 = Math.min(...ts), t1 = Math.max(...ts);
    let v0 = Math.min(...vs), v1 = Math.max(...vs); const pad = Math.max((v1 - v0) * .3, v0 * .02); v0 -= pad; v1 += pad;
    const X = (v) => l + ((v - t0) / (t1 - t0)) * (W - l - r), Y = (v) => t + (1 - (v - v0) / (v1 - v0)) * (H - t - b);
    const steps = DI[k].kind === 't' ? [5, 10, 15, 30, 60, 120, 300, 600, 900, 1800] : [.05, .1, .2, .25, .5, 1];
    const stp = steps.find((s) => (v1 - v0) / s <= 5) || steps[steps.length - 1];
    const yt = []; for (let v = Math.ceil(v0 / stp) * stp; v <= v1 + 1e-9; v += stp) yt.push(v);
    const pts = L.map((x, i) => ({ x, cx: X(ts[i]), cy: Y(vs[i]) }));
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.cx.toFixed(1)} ${p.cy.toFixed(1)}`).join(' ');
    const bp = pts.find((p) => p.x === best);
    const xl = []; for (let i = pts.length - 1; i >= 0; i--) if (!xl.length || xl[xl.length - 1].cx - pts[i].cx > 48) xl.push(pts[i]);
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${DI[k].l} im Verlauf, ${hi(k) ? 'höher ist weiter' : 'niedriger ist schneller'}">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#3cf0a6"/><stop offset="1" stop-color="#38d6ff"/></linearGradient>
      <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3cf0a6" stop-opacity=".16"/><stop offset="1" stop-color="#3cf0a6" stop-opacity="0"/></linearGradient></defs>
      ${yt.map((v) => `<line class="gl" x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${l - 10}" y="${Y(v) + 4}" text-anchor="end">${axis(k, v)}</text>`).join('')}
      ${xl.map((p) => `<text class="ax" x="${p.cx}" y="${H - b + 20}" text-anchor="middle">${dS(p.x.date)}</text>`).join('')}
      <path class="area" d="${d} L${pts[pts.length - 1].cx} ${H - b} L${pts[0].cx} ${H - b} Z"/><path class="ln2" id="ln" d="${d}"/>
      ${pts.map((p, i) => `<circle class="pt ${p === bp ? 'best' : ''}" cx="${p.cx}" cy="${p.cy}" r="${p === bp ? 6.5 : 5}" style="animation-delay:${.3 + i * .12}s"/>`).join('')}
      <text class="bl" x="${bp.cx}" y="${hi(k) ? bp.cy - 13 : bp.cy + 22}" text-anchor="${bp.cx > W - 60 ? 'end' : 'middle'}">★ ${hi(k) ? 'Bestweite' : 'Bestzeit'}</text>
      ${pts.map((p, i) => `<circle class="hit" cx="${p.cx}" cy="${p.cy}" r="18" tabindex="0" data-i="${i}" aria-label="${p.x.ev}, ${dL(p.x.date)}, ${p.x.t}${u}"/>`).join('')}
    </svg><div class="tip" id="tip"></div>`;
    const ln = $('#ln'); if (!reduce) { ln.style.setProperty('--len', ln.getTotalLength()); ln.classList.add('draw'); }
    const tip = $('#tip'), svg = $('svg', box);
    const showTip = (h) => { const p = pts[+h.dataset.i], rr = svg.getBoundingClientRect(); tip.innerHTML = `<b>${p.x.t}${u}</b> · ${p.x.ev}`; tip.style.left = `${(p.cx / W) * rr.width}px`; tip.style.top = `${(p.cy / H) * rr.height}px`; tip.classList.add('show'); };
    $$('.hit', box).forEach((h) => { ['mouseenter', 'focus', 'click'].forEach((ev) => h.addEventListener(ev, () => showTip(h))); ['mouseleave', 'blur'].forEach((ev) => h.addEventListener(ev, () => tip.classList.remove('show'))); });
  }
  $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { tab = b.dataset.t; renderPB(); } });
  $('#sports').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) { sport = b.dataset.s; renderPB(); } });
  $('#rows').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) { dist = b.dataset.d; showDist(); } });
  renderPB();
})();
