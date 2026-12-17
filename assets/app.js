import { $, esc, fmt, M, TOOLS, SA } from './modules.js';
import { FAQ, GLOSSARY, REG_MAP, SUGGEST } from './content.js';
import { TEST, TYPES } from './tests.js';
import { extendQuiz } from './quizmore.js';
import { CASES } from './cases.js';
import { KREG, KCORE } from './knowledge.js';
import { tokens, buildIndex, search, snippet, highlightTerms } from './search.js';

extendQuiz(M);

/* ---------- ikon ---------- */
const P = {
  home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/>',
  test: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16z"/><path d="M4 20c4-6 8-9 12-11"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  drop: '<path d="M12 2.7S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.3-7-12.3z"/>',
  recycle: '<path d="M21 12a9 9 0 0 1-15.5 6.2"/><path d="M3 12A9 9 0 0 1 18.5 5.8"/><path d="M18 2v4h-4"/><path d="M6 22v-4h4"/>',
  tree: '<path d="M12 22v-6"/><path d="M12 2 5 12h4l-3 4h12l-3-4h4z"/>',
  report: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 17v-3M12 17v-5M16 17v-2"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21.5 19"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  flag: '<path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  ext: '<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>',
  star: '<path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.5 5.8 21l1.4-7L2 9.3l7-.8z"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
  building: '<path d="M3 21h18"/><path d="M5 21V8l6-4v17"/><path d="M11 21V10l8 3v8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
  money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const fillIcons = (root = document) => root.querySelectorAll('i[data-i]').forEach(e => { e.outerHTML = ic(e.dataset.i); });

/* ---------- data dasar ---------- */
const MI = { 1: ['leaf', '#1f8a5b', 'GIEF'], 2: ['bolt', '#d99a00', 'Energi'], 3: ['drop', '#2a7fc1', 'Air'], 4: ['recycle', '#7a5bc7', 'Limbah'], 5: ['tree', '#3a9a5a', 'Bangunan & RTH'], 6: ['report', '#d06a3a', 'Laporan'], 7: ['people', '#c2477a', 'Sosial-ekonomi'] };
const mico = (id, cls = 'mico') => `<span class="${cls}" style="--c:${MI[id][1]};background:${MI[id][1]}">${ic(MI[id][0])}</span>`;
const ASP = { 'Manajemen kawasan': ['building', '#0e4d3a'], 'Lingkungan': ['leaf', '#1f8a5b'], 'Sosial': ['people', '#c2477a'], 'Ekonomi': ['money', '#d99a00'] };
const CAT_IC = { kawasan: ['building', '#0e4d3a'], lingkungan: ['drop', '#2a7fc1'], energi: ['bolt', '#d99a00'], bangunan: ['tree', '#3a9a5a'], sosial: ['people', '#c2477a'], pelaporan: ['report', '#d06a3a'], internasional: ['globe', '#7a5bc7'], pelatihan: ['book', '#5b6f66'] };

const store = {
  get(k, d) { try { const v = localStorage.getItem('gief2_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('gief2_' + k, JSON.stringify(v)); } catch { /* penyimpanan penuh atau dimatikan */ } },
};
const PROG = store.get('prog', {});        // {modulId: {s:[slide dilihat], q:skor kuis}}
const SV = store.get('sa', {});            // {'gi_ii': 1..3}
const TR = store.get('tests', {});         // {pre:{...}, post:{...}}
const SA_ALL = SA.reduce((a, [, it]) => a + it.length, 0);

function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2200); }
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const d = document.createElement('div'); d.className = 'confetti';
  const cs = ['#1f8a5b', '#f2a541', '#2a7fc1', '#c2477a', '#7a5bc7'];
  d.innerHTML = Array.from({ length: 50 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cs[i % 5]};animation-delay:${Math.random() * .5}s;animation-duration:${1.4 + Math.random()}s"></i>`).join('');
  document.body.appendChild(d); setTimeout(() => d.remove(), 2600);
}
function ring(pct, c, size = 44, label) {
  const r = size / 2 - 4, L = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 ${size} ${size}" style="--c:${c}"><circle class="bg" cx="${size / 2}" cy="${size / 2}" r="${r}"/><circle class="fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-dasharray="${L}" stroke-dashoffset="${L}" data-off="${L * (1 - pct)}"/><text x="50%" y="50%">${label ?? Math.round(pct * 100) + '%'}</text></svg>`;
}
const animRings = root => requestAnimationFrame(() => requestAnimationFrame(() => root.querySelectorAll('circle.fg[data-off]').forEach(c => { c.style.strokeDashoffset = c.dataset.off; })));
const animBars = root => requestAnimationFrame(() => requestAnimationFrame(() => root.querySelectorAll('.bar i[data-w]').forEach(b => { b.style.width = b.dataset.w; })));

/* ---------- progres ---------- */
const modPct = id => Math.min(1, ((PROG[id]?.s || []).length) / 7);
const modDone = id => PROG[id]?.q != null;
const modsDone = () => M.filter(m => modDone(m.id)).length;
const saCount = () => Object.keys(SV).length;
function nextStep() {
  if (!TR.pre) return 'pre';
  if (modsDone() < 7) return 'modul';
  if (saCount() < SA_ALL) return 'cek';
  if (!TR.post) return 'post';
  return 'done';
}

/* ---------- perpustakaan ---------- */
let LIB = { categories: [], docs: [] }; const BY = {};
const mb = b => b >= 1e6 ? fmt(b / 1e6, 1) + ' MB' : fmt(b / 1e3) + ' KB';
const docLink = (id, page) => BY[id] ? BY[id].url + (page ? '#page=' + page : '') : '#pustaka';
const docName = id => BY[id]?.short || id;
const docForReg = name => { for (const [re, id] of REG_MAP) if (re.test(name)) return id; return null; };
const libReady = fetch('data/library.json').then(r => r.json()).then(j => {
  LIB = j; j.docs.forEach(d => { BY[d.id] = d; });
  document.querySelectorAll('.nDocs').forEach(e => { e.textContent = j.docs.length; });
  document.querySelectorAll('.nPages').forEach(e => { e.textContent = fmt(j.docs.reduce((a, d) => a + d.pages, 0)); });
  $('qdoc').innerHTML = '<option value="">Semua dokumen</option>' + j.categories.filter(([c]) => j.docs.some(d => d.cat === c)).map(([c, n]) => `<optgroup label="${esc(n)}">${j.docs.filter(d => d.cat === c).map(d => `<option value="${d.id}">${esc(d.short)}</option>`).join('')}</optgroup>`).join('');
  return j;
}).catch(() => LIB);

/* ---------- navigasi ---------- */
const NAV = [['beranda', 'home', 'Beranda'], ['tes', 'test', 'Tes', 1], ['modul', 'book', 'Modul', 2], ['cek', 'target', 'Self Assessment', 3, 'Asesmen'], ['pustaka', 'folder', 'Pustaka'], ['tanya', 'chat', 'Tanya']];
$('nav').innerHTML = NAV.map(([h, i, t, s, sh]) => `<a href="#${h}" data-v="${h}" aria-label="${t}">${ic(i)}<span class="nl">${t}</span><span class="ns">${sh || t}</span></a>`).join('');
fillIcons();

/* ---------- beranda ---------- */
function mapSVG() {
  const pins = [[1, 236, 196, 'Memahami GIEF'], [2, 352, 150, 'Energi'], [3, 312, 262, 'Air'], [4, 196, 112, 'Limbah & simbiosis'], [5, 150, 196, 'Bangunan & RTH'], [6, 268, 150, 'Laporan'], [7, 96, 246, 'Sosial-ekonomi']];
  const tree = (x, y, s = 1) => `<g class="sway" style="animation-delay:${(x % 7) / 3}s"><rect x="${x - 1.5 * s}" y="${y}" width="${3 * s}" height="${9 * s}" fill="#7a5a3a"/><circle cx="${x}" cy="${y - 3 * s}" r="${8 * s}" fill="#3a9a5a"/><circle cx="${x + 3 * s}" cy="${y - 6 * s}" r="${5 * s}" fill="#56b574"/></g>`;
  const house = (x, y, c) => `<g><rect x="${x}" y="${y}" width="20" height="14" rx="2" fill="#fff"/><path d="M${x - 3} ${y + 1} L${x + 10} ${y - 10} L${x + 23} ${y + 1}z" fill="${c}"/><rect x="${x + 8}" y="${y + 6}" width="5" height="8" fill="#c9d8cf"/></g>`;
  const factory = (x, y, w, c) => `<g><rect x="${x}" y="${y}" width="${w}" height="34" rx="3" fill="${c}"/><path d="M${x} ${y} l12 -12 v12 l12 -12 v12 l12 -12 v12" fill="${c}"/><rect x="${x + w - 14}" y="${y - 30}" width="8" height="30" fill="#8aa195"/><circle class="smoke" cx="${x + w - 10}" cy="${y - 34}" r="6" fill="#cfd9d4"/><circle class="smoke d2" cx="${x + w - 10}" cy="${y - 34}" r="6" fill="#dbe3df"/><circle class="smoke d3" cx="${x + w - 10}" cy="${y - 34}" r="6" fill="#cfd9d4"/>${[0, 1, 2].map(i => `<rect x="${x + 8 + i * 14}" y="${y + 12}" width="8" height="8" rx="1.5" fill="#fff" opacity=".7"/>`).join('')}</g>`;
  return `<svg viewBox="0 0 480 340" role="img" aria-label="Peta kawasan industri hijau. Klik titik untuk membuka modul.">
  <defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8efdf"/><stop offset="1" stop-color="#c6e6d0"/></linearGradient></defs>
  <circle class="sun" cx="420" cy="44" r="18" fill="#f8c66b"/>
  <path d="M34 196 Q46 86 196 64 Q372 44 440 136 Q478 250 344 300 Q180 342 78 296 Q26 266 34 196z" fill="url(#gr)"/>
  <path d="M20 300 Q120 250 220 286 T470 250" fill="none" stroke="#8fcbec" stroke-width="16" stroke-linecap="round"/>
  <path class="flow" d="M20 300 Q120 250 220 286 T470 250" fill="none" stroke="#e6f5fc" stroke-width="3" stroke-linecap="round"/>
  <path d="M70 180 H420 M240 90 V280" stroke="#eef4f0" stroke-width="9" stroke-linecap="round"/>
  ${factory(150, 120, 46, '#9db4a8')}${factory(204, 104, 52, '#86a596')}
  <g transform="translate(212 150)"><circle r="13" fill="none" stroke="#7a5bc7" stroke-width="2.5" stroke-dasharray="14 6" class="loop" opacity=".7"/></g>
  <g>${[0, 1, 2, 3].map(i => `<path d="M${318 + (i % 2) * 34} ${118 + Math.floor(i / 2) * 22} l26 0 l8 -12 l-26 0z" fill="#2a6fb0" stroke="#bfe0f7" stroke-width="1"/>`).join('')}</g>
  <g transform="translate(404 120)"><rect x="-1.5" y="0" width="3" height="56" fill="#e9efec"/><g class="spin"><path d="M0 0 L-3 -26 L3 -26z M0 0 L24 12 L21 17z M0 0 L-21 17 L-24 12z" fill="#fff" stroke="#c7d3cd"/><circle r="3.5" fill="#c7d3cd"/></g></g>
  <g><rect x="292" y="244" width="40" height="16" rx="8" fill="#5aa9dc"/><rect x="296" y="248" width="32" height="8" rx="4" fill="#bfe3f7"/></g>
  <g><rect x="250" y="192" width="38" height="42" rx="4" fill="#fff"/><rect x="214" y="204" width="34" height="30" rx="4" fill="#f2f6f3"/>${[0, 1, 2].map(i => `<rect x="${256 + i * 11}" y="200" width="7" height="7" rx="1" fill="#b8d6c5"/><rect x="${256 + i * 11}" y="214" width="7" height="7" rx="1" fill="#b8d6c5"/>`).join('')}<rect x="216" y="198" width="30" height="7" rx="3" fill="#4fb06f"/></g>
  ${house(66, 232, '#e08a5a')}${house(92, 250, '#c2477a')}${house(58, 262, '#d99a00')}
  ${tree(120, 210)}${tree(134, 222, .8)}${tree(176, 228)}${tree(188, 214, .7)}${tree(300, 210, .8)}${tree(90, 160)}${tree(110, 150, .8)}${tree(380, 210)}${tree(398, 228, .7)}${tree(290, 96, .7)}
  ${pins.map(([n, x, y, t]) => `<a href="#m${n}" class="pin" tabindex="0" aria-label="Modul ${n}: ${t}"><title>Modul ${n}: ${t}</title><g transform="translate(${x} ${y})"><circle class="halo" r="14" fill="${MI[n][1]}" style="animation-delay:${n * .3}s"/><g class="head"><path d="M0 8 C-12 -4 -12 -22 0 -22 C12 -22 12 -4 0 8z" fill="${MI[n][1]}" stroke="#fff" stroke-width="2"/><text y="-10">${n}</text><rect class="lblbg" x="-${t.length * 3 + 8}" y="-46" width="${t.length * 6 + 16}" height="18" rx="9" fill="#fff"/><text class="lbl" y="-34">${esc(t)}</text></g></g></a>`).join('')}
</svg><span class="map-cap">${ic('map')} Klik titik untuk membuka modul</span>`;
}
function renderHome() {
  if (!$('map').dataset.ok) { $('map').innerHTML = mapSVG(); $('map').dataset.ok = 1; }
  const n = nextStep();
  const steps = [
    ['pre', '#tes/pre', 'test', 'Pre-test', '14 soal, 7 menit', !!TR.pre, TR.pre ? Math.round(TR.pre.pct * 100) + '%' : ''],
    ['modul', '#modul', 'book', 'Modul', '7 modul bergambar', modsDone() === 7, modsDone() ? modsDone() + '/7' : ''],
    ['cek', '#cek', 'target', 'Self Assessment', 'Nilai kawasan Anda', saCount() >= SA_ALL, saCount() ? Math.round(saCount() / SA_ALL * 100) + '%' : ''],
    ['post', '#tes/post', 'star', 'Post-test', 'Lihat kemajuan', !!TR.post, TR.post ? Math.round(TR.post.pct * 100) + '%' : ''],
  ];
  $('journey').innerHTML = steps.map(([k, h, i, t, s, d, b]) => `<li class="${d ? 'done' : ''}${k === n ? ' now' : ''}"><a href="${h}"><span class="dot">${ic(d ? 'check' : i)}${b ? `<small>${b}</small>` : ''}</span><b>${t}</b><span>${s}</span></a></li>`).join('');
  const L = { pre: ['Mulai pre-test', '#tes/pre'], modul: [modsDone() ? 'Lanjutkan modul' : 'Mulai belajar', '#modul'], cek: ['Mulai Self Assessment', '#cek'], post: ['Ikuti post-test', '#tes/post'], done: ['Lihat hasil belajar', '#tes'] }[n];
  $('homeNext').innerHTML = `${ic('play')}${L[0]}`; $('homeNext').href = L[1];
}

/* ---------- daftar modul ---------- */
function renderMods() {
  $('mtiles').innerHTML = M.map((m, i) => {
    const p = modPct(m.id), c = MI[m.id][1], q = PROG[m.id]?.q;
    return `<a class="mtile" href="#m${m.id}" style="--c:${c};animation-delay:${i * .05}s"><div class="row">${mico(m.id)}${ring(p, c, 44, modDone(m.id) ? '✓' : undefined)}</div><div><div class="num">MODUL ${m.id}</div><h3>${esc(m.t)}</h3></div><div class="meta">${modDone(m.id) ? `<span class="badge ok">${ic('star')} Kuis ${q}/${m.quiz.length}</span>` : p ? '<span class="badge sand">Sedang dipelajari</span>' : '<span class="badge gray">Belum mulai</span>'}<span>${ic('clock')} ±30 mnt</span></div></a>`;
  }).join('');
  animRings($('mtiles'));
}

/* ---------- detail modul: 7 slide ---------- */
const SL = [['Pengantar', 'play'], ['Regulasi', 'scale'], ['Konsep inti', 'bulb'], ['Self Assessment', 'target'], ['Studi kasus', 'globe'], ['Latihan hitung', 'calc'], ['Kuis', 'test']];
let cur = null, si = 0, qz = null;
function openM(id, s = 0) {
  cur = M.find(m => m.id === id); const c = MI[id][1];
  $('v-detail').style.setProperty('--c', c);
  $('mdhead').innerHTML = `<a class="icon-btn back" href="#modul" aria-label="Kembali ke daftar modul">${ic('left')}</a>${mico(id)}<div><div class="sub" style="font-size:.8rem;font-weight:700">MODUL ${id} DARI 7</div><h2>${esc(cur.t)}</h2></div><div class="sp"><button class="btn ghost sm" id="drawerBtn">${ic('folder')}<span>Bacaan</span></button><a class="btn ghost sm" href="#tanya">${ic('chat')}<span>Tanya</span></a></div>`;
  $('drawerBtn').onclick = openDrawer;
  qz = null; go(s, 0);
}
function go(n, dir = 1) {
  si = Math.max(0, Math.min(6, n));
  const p = PROG[cur.id] ??= { s: [] };
  if (!p.s.includes(si)) { p.s.push(si); store.set('prog', PROG); }
  $('slidebar').innerHTML = SL.map(([t, i], k) => `<button role="tab" class="${k === si ? 'on' : ''}${p.s.includes(k) ? ' seen' : ''}" data-k="${k}" aria-selected="${k === si}">${ic(i)}<span>${t}</span></button>`).join('');
  $('sCount').innerHTML = SL.map((_, k) => `<i class="${k === si ? 'on' : ''}"></i>`).join('');
  $('sPrev').disabled = si === 0;
  $('sNext').innerHTML = si === 6 ? `Semua modul${ic('book')}` : `${SL[si + 1][0]}${ic('right')}`;
  const el = $('slide'); el.className = 'slide' + (dir < 0 ? ' back' : ''); void el.offsetWidth;
  el.innerHTML = slideHTML(si); fillIcons(el);
  if (si === 5) { try { TOOLS[cur.tool].init(); } catch (e) { console.warn(e); } }
  if (si === 6) quiz();
  el.parentElement.scrollTop = 0;
  history.replaceState(null, '', `#m${cur.id}/${si + 1}`);
}
$('slide').addEventListener('click', e => {
  if (e.target.closest('a')) return;
  const cs = e.target.closest('[data-case]'), mi = e.target.closest('[data-mi]');
  if (cs) return caseDetail(CASES[cur.id][+cs.dataset.case]);
  if (mi) return mdPick(+mi.dataset.mi);
  const b = e.target.closest('.saq .vopt'); if (!b) return; const q = b.closest('.saq');
  SV[q.dataset.k] = +b.dataset.v; store.set('sa', SV);
  q.querySelectorAll('.vopt').forEach(x => x.classList.toggle('sel', x === b)); toast('Tersimpan di Self Assessment');
});
$('slidebar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.k, +b.dataset.k > si ? 1 : -1); });
$('sPrev').onclick = () => go(si - 1, -1);
$('sNext').onclick = () => { if (si === 6) location.hash = 'modul'; else go(si + 1, 1); };
addEventListener('keydown', e => {
  if ($('v-detail').hidden || /input|select|textarea/i.test(document.activeElement?.tagName || '')) return;
  if (e.key === 'ArrowRight' && si < 6) go(si + 1, 1); if (e.key === 'ArrowLeft' && si > 0) go(si - 1, -1);
});
/* ---------- regulasi & konsep: daftar di kiri, penjelasan di kanan ---------- */
let mdKind = 'reg'; const mdIdx = { reg: {}, core: {} };
const mdList = (items, kind) => `<div class="md-list" role="tablist">${items.map(([t, s], i) => `<button class="md-it${i === (mdIdx[mdKind][cur.id] || 0) ? ' on' : ''}" data-mi="${i}" role="tab" style="animation-delay:${i * .05}s"><span class="md-n">${kind === 'num' ? i + 1 : ic('scale')}</span><span class="md-tx"><b>${esc(t)}</b><span>${esc(s)}</span></span>${ic('right')}</button>`).join('')}</div>`;
const srcChips = src => src.map(([d, p]) => BY[d] ? `<a class="chip" href="${docLink(d, p)}" target="_blank" rel="noopener">${ic('ext')}${esc(docName(d))}, hlm. ${p}</a>` : '').join('');
function regPanel(i) {
  const [name, short] = cur.reg[i], r = (KREG[cur.id] || [])[i] || { f: name, what: short, pts: [], duty: [], src: [] };
  const d = docForReg(name), doc = d && BY[d];
  return `<div class="mp-head"><span class="mico" style="background:var(--g)">${ic('scale')}</span><div><h3>${esc(name)}</h3><span class="sub">${esc(r.f)}</span></div></div>
  <div class="mp-what"><span class="lab">${ic('target')} Mengatur apa</span><p>${esc(r.what)}</p></div>
  <div class="mp-grid"><div class="mp-box"><h4>${ic('list')} Poin penting</h4><ul>${r.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="mp-box duty"><h4>${ic('flag')} Yang harus dilakukan pengelola kawasan</h4><ul>${r.duty.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
  ${r.risk ? `<div class="mp-risk">${ic('alert')}<span>${esc(r.risk)}</span></div>` : ''}
  <div class="dsrc">${srcChips(r.src)}${doc ? `<a class="chip" href="#tanya?doc=${d}">${ic('chat')}Tanya isinya</a><a class="chip" href="${doc.url}" download="${esc(doc.file)}">${ic('download')}Unduh PDF</a>` : '<span class="note">Belum ada di perpustakaan. Cari salinan resmi di JDIH instansi penerbit.</span>'}</div>`;
}
function corePanel(i) {
  const c = (KCORE[cur.id] || [])[i]; if (!c) return '';
  return `<div class="mp-head"><span class="numc" style="--c:${MI[cur.id][1]};width:44px;height:44px;font-size:1.1rem">${i + 1}</span><div><h3>${esc(c.t)}</h3><span class="sub">${esc(c.s)}</span></div></div>
  <div class="mp-what"><span class="lab">${ic('bulb')} Mengapa penting</span><p>${esc(c.why)}</p></div>
  <div class="mp-box"><h4>${ic('flag')} Cara menerapkan</h4><ol class="steps">${c.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
  <div class="mp-ind"><h4>${ic('chart')} Indikator untuk mengukur</h4>
  <div class="ind-wrap"><table class="t ind"><thead><tr><th>Indikator</th><th>Cara hitung</th><th>Satuan</th><th>Acuan atau skor</th><th>Data dan frekuensi</th></tr></thead><tbody>${c.ind.map(r => `<tr>${r.map((x, j) => `<td data-h="${['Indikator', 'Cara hitung', 'Satuan', 'Acuan atau skor', 'Data dan frekuensi'][j]}">${j === 0 ? `<b>${esc(x)}</b>` : esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
  ${c.src.some(([d]) => BY[d]) ? `<div class="dsrc">${srcChips(c.src)}</div>` : ''}`;
}
function mdPick(i) {
  mdIdx[mdKind][cur.id] = i;
  document.querySelectorAll('#slide .md-it').forEach((b, j) => b.classList.toggle('on', j === i));
  const p = $('mdP'); p.innerHTML = mdKind === 'reg' ? regPanel(i) : corePanel(i); fillIcons(p);
  p.classList.remove('flash'); void p.offsetWidth; p.classList.add('flash');
  if (innerWidth < 760) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
const lst = (a, icn) => a.map((t, i) => `<li style="animation-delay:${i * .06}s">${esc(t)}</li>`).join('');
function slideHTML(k) {
  const m = cur, ttl = `<div class="sl-title">${ic(SL[k][1])} ${SL[k][0]}</div>`;
  if (k === 0) return `<div class="sl-hero"><div class="big-ico" style="--c:${MI[m.id][1]}">${ic(MI[m.id][0])}</div><div>${ttl}<h2>${esc(m.t)}</h2><p class="intro">${esc(m.s)}</p></div></div>
    <div class="goals">${m.goals.map((g, i) => `<div style="animation-delay:${.1 + i * .07}s">${ic('check')}<span>${esc(g)}</span></div>`).join('')}</div>`;
  if (k === 1) { mdKind = 'reg'; const R = KREG[m.id] || []; return `${ttl}<h2>Aturan yang perlu dikenal</h2><p class="intro">Pilih aturan di kiri. Di kanan: aturan itu mengatur apa, poin pentingnya, dan apa yang harus dilakukan pengelola kawasan.</p>
    <div class="md">${mdList(m.reg.map(([a], i) => [a, (R[i] || {}).what || m.reg[i][1]]), 'scale')}<div class="md-panel" id="mdP">${regPanel(mdIdx.reg[m.id] || 0)}</div></div>`; }
  if (k === 2) { mdKind = 'core'; const C = KCORE[m.id] || []; return `${ttl}<h2>Konsep inti dan indikatornya</h2><p class="intro">Pilih konsep di kiri. Di kanan: artinya, mengapa penting, cara menerapkan, dan indikator untuk mengukurnya.</p>
    <div class="md">${mdList(C.map(c => [c.t, c.s]), 'num')}<div class="md-panel" id="mdP">${corePanel(mdIdx.core[m.id] || 0)}</div></div>
    <div class="takeaway">${ic('star')}<span>${esc(m.take)}</span></div>`; }
  if (k === 3) {
    const items = flat.filter(f => modFor(f.gi, f.ii) === m.id);
    return `${ttl}<h2>Bagaimana kondisi kawasan Anda?</h2><p class="intro">Pilih kondisi yang paling mirip dengan kawasan Anda saat ini. Jawaban tersimpan dan ikut dihitung di <a href="#cek">Self Assessment lengkap</a>.</p>
    <div class="sagrid">${items.map((f, i) => `<div class="saq" data-k="${f.k}" style="animation-delay:${i * .06}s"><div class="saq-h"><b>${esc(f.x[0])}</b><span class="badge gray">${ic(ASP[f.a][0])} ${f.a}</span></div><div class="saopts">${[[3, f.x[1]], [2, f.x[2]], [1, f.x[3]]].map(([n, t]) => `<button class="vopt v${n}${SV[f.k] === n ? ' sel' : ''}" data-v="${n}"><span class="h"><i>${n}</i>${LV[n]}</span><span>${esc(t)}</span></button>`).join('')}</div></div>`).join('')}</div>
    <h3 class="sa-sub">${ic('flag')} Langkah perbaikan</h3><div class="steps3">
    <div class="col"><h3>${ic('report')} Data yang dikumpulkan</h3><ul>${lst(m.assess)}</ul></div>
    <div class="col c2" style="animation-delay:.08s"><h3>${ic('bolt')} Perbaikan cepat, biaya rendah</h3><ul>${lst(m.quick)}</ul></div>
    <div class="col c3" style="animation-delay:.16s"><h3>${ic('building')} Investasi jangka panjang</h3><ul>${lst(m.invest)}</ul></div></div>`;
  }
  if (k === 4) { const cs = CASES[m.id] || []; return `${ttl}<h2>Belajar dari kawasan lain</h2><p class="intro">Klik kartu untuk melihat apa yang dilakukan, hasilnya, pelajarannya, dan sumber dokumennya.</p><div class="cases">${cs.map((c, i) => `<button class="case" data-case="${i}" style="animation-delay:${i * .07}s"><div class="case-top"><span class="badge ${c.tag === 'Indonesia' ? '' : c.umum ? 'gray' : 'sand'}">${ic(c.tag === 'Indonesia' ? 'flag' : c.tag === 'Kebijakan' ? 'scale' : 'globe')} ${esc(c.tag)}</span><span class="case-more">${ic('ext')}</span></div>${c.kpi[0] ? `<div class="case-kpi">${esc(c.kpi[0][0])}</div><div class="case-kpil">${esc(c.kpi[0][1])}</div>` : ''}<b>${esc(c.t)}</b><span class="sub" style="font-size:.8rem">${ic('map')} ${esc(c.p)}</span><p>${esc(c.sum)}</p><span class="case-cta">Lihat detail ${ic('right')}</span></button>`).join('')}</div>`; }
  if (k === 5) return `${ttl}<h2>Coba sendiri</h2>${TOOLS[m.tool].html}`;
  return `${ttl}<div id="quizBox"></div>`;
}
function quiz() {
  const m = cur; qz ??= { i: 0, s: 0 };
  const box = $('quizBox');
  if (qz.i >= m.quiz.length) {
    const p = PROG[m.id]; const best = Math.max(p.q ?? 0, qz.s); p.q = best; store.set('prog', PROG);
    const nx = M.find(x => x.id > m.id && !modDone(x.id)) || M.find(x => !modDone(x.id));
    box.innerHTML = `<div class="sl-hero"><div>${ring(qz.s / m.quiz.length, MI[m.id][1], 120, qz.s + '/' + m.quiz.length)}</div><div><h2>${qz.s === m.quiz.length ? 'Sempurna!' : qz.s ? 'Bagus, modul selesai' : 'Modul selesai, coba ulangi kuisnya'}</h2><p class="intro">${esc(m.take)}</p><div class="cta" style="margin-top:16px">${nx ? `<a class="btn" href="#m${nx.id}">${ic('play')}Modul ${nx.id}: ${esc(MI[nx.id][2])}</a>` : `<a class="btn" href="#cek">${ic('target')}Lanjut ke Self Assessment</a>`}<button class="btn ghost" id="qAgain">${ic('refresh')}Ulangi kuis</button></div></div></div>`;
    box.querySelector('.ring').style.cssText = 'width:120px;height:120px';
    animRings(box); if (qz.s === m.quiz.length) confetti();
    $('qAgain').onclick = () => { qz = { i: 0, s: 0 }; quiz(); };
    if (!nx) toast('Semua modul selesai. Lanjut ke Self Assessment.');
    return;
  }
  const [q, o, a, w, h] = m.quiz[qz.i];
  box.innerHTML = `<div class="qtop"><div class="qdots">${m.quiz.map((_, k) => `<i class="${k < qz.i ? (qz.r?.[k] ? 'ok' : 'no') : k === qz.i ? 'cur' : ''}"></i>`).join('')}</div><b>${qz.i + 1}/${m.quiz.length}</b></div>
   <h3 style="font-size:1.3rem;margin-bottom:14px">${esc(q)}</h3><div class="opts">${o.map((t, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABC'[k]}</span>${esc(t)}</button>`).join('')}</div><div id="qHint"></div><div id="qWhy">${h ? `<div class="qfoot"><button class="hint-btn" id="qH">${ic('bulb')}Petunjuk</button></div>` : ''}</div>`;
  if ($('qH')) $('qH').onclick = () => { $('qHint').innerHTML = `<div class="hint">${ic('bulb')}<span>${esc(h)}</span></div>`; $('qH').remove(); };
  box.querySelector('.opts').onclick = e => {
    const b = e.target.closest('.opt'); if (!b) return; const k = +b.dataset.k, ok = k === a;
    const os = box.querySelector('.opts'); os.classList.add('lock'); b.classList.add(ok ? 'ok' : 'no'); os.children[a].classList.add('ok');
    if (ok) qz.s++; (qz.r ??= [])[qz.i] = ok;
    $('qWhy').innerHTML = `<div class="why ${ok ? 'ok' : 'no'}">${ic(ok ? 'check' : 'bulb')}<div><b>${ok ? 'Benar' : 'Belum tepat'}</b>${esc(w)}</div></div><div class="qfoot"><span></span><button class="btn" id="qNext">${qz.i + 1 < m.quiz.length ? 'Soal berikutnya' : 'Lihat hasil'}${ic('right')}</button></div>`;
    $('qNext').onclick = () => { qz.i++; quiz(); }; $('qNext').focus({ preventScroll: true });
  };
}
function openDrawer() {
  libReady.then(() => {
    const ds = LIB.docs.filter(d => d.modules.includes(cur.id)).sort((a, b) => b.key - a.key);
    $('drawerList').innerHTML = ds.map(docCard).join('') || '<p class="sub">Belum ada dokumen terkait.</p>';
    $('drawer').hidden = false;
  });
}
/* ---------- halaman detail ---------- */
const REFL = store.get('refl', {});
function showDetail(html) { $('detailBody').innerHTML = html; fillIcons($('detailBody')); $('detail').hidden = false; $('detail').querySelector('.modal-in').scrollTop = 0; $('detailX').focus({ preventScroll: true }); }
function hideDetail() { $('detail').hidden = true; }
$('detailX').onclick = hideDetail;
$('detail').onclick = e => { if (e.target.id === 'detail') hideDetail(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { hideDetail(); $('drawer').hidden = true; } });
const sec = (i, t, arr) => arr?.length ? `<div class="dsec"><h3>${ic(i)} ${t}</h3><ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
function caseDetail(c) {
  const key = cur.id + ':' + c.t;
  showDetail(`<div class="dhead" style="--c:${MI[cur.id][1]}"><span class="mico" style="background:${MI[cur.id][1]}">${ic(c.tag === 'Indonesia' ? 'flag' : 'globe')}</span><div><span class="badge ${c.umum ? 'gray' : ''}">${esc(c.tag)} · Modul ${cur.id}</span><h2 id="dTitle">${esc(c.t)}</h2><span class="sub">${ic('map')} ${esc(c.p)}</span></div></div>
  <p class="dlead">${esc(c.sum)}</p>
  ${c.kpi.length ? `<div class="dkpi">${c.kpi.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
  <div class="dgrid2">${sec('flag', 'Yang dilakukan', c.did)}${sec('star', 'Hasilnya', c.res)}</div>
  ${sec('bulb', 'Pelajaran untuk kawasan Anda', c.les)}
  <div class="dsec refl"><h3>${ic('chat')} Pertanyaan refleksi</h3><p>${esc(c.ask)}</p><textarea id="reflIn" rows="3" placeholder="Tulis jawaban singkat untuk kawasan Anda. Tersimpan di perangkat ini.">${esc(REFL[key] || '')}</textarea></div>
  <div class="dsrc">${c.src.length ? c.src.map(([d, p]) => `<a class="chip" href="${docLink(d, p)}" target="_blank" rel="noopener">${ic('ext')}${esc(docName(d))}, hlm. ${p}</a>`).join('') : '<span class="note">Contoh umum, tanpa dokumen sumber di perpustakaan.</span>'}${c.src[0] ? `<a class="chip" href="#tanya?doc=${c.src[0][0]}">${ic('chat')}Tanya dokumen ini</a>` : ''}</div>`);
  $('reflIn').oninput = e => { REFL[key] = e.target.value; store.set('refl', REFL); };
}

$('drawerX').onclick = () => { $('drawer').hidden = true; };
$('drawer').onclick = e => { if (e.target.id === 'drawer') $('drawer').hidden = true; };

/* ---------- pre-test & post-test ---------- */
let T = null;
function tesHub() {
  const card = (k, t, d, i) => {
    const r = TR[k];
    return `<div class="hcard ${k}"><div class="ill">${ic(i)}</div><div><span class="step-pill">${k === 'pre' ? 'Langkah 1' : 'Langkah 4'}</span><h2>${t}</h2><p class="sub">${d}</p></div>${r ? `<div class="score">${Math.round(r.pct * 100)}%</div>` : ''}<div class="cta">${r ? `<a class="btn ghost" href="#tes/${k}/hasil">${ic('report')}Lihat hasil</a>` : ''}<a class="btn${k === 'post' && !TR.pre ? ' ghost' : ''}" href="#tes/${k}">${ic(r ? 'refresh' : 'play')}${r ? 'Ulangi' : 'Mulai'}</a></div></div>`;
  };
  $('tesBox').innerHTML = `<div class="vhead"><div><h2>Tes pemahaman</h2><p class="sub">Soal yang sama di awal dan akhir, supaya kemajuan Anda terlihat.</p></div></div>
  <div class="hub">${card('pre', 'Pre-test', 'Sebelum belajar. Tidak apa-apa salah: hasilnya menunjukkan modul yang perlu Anda utamakan.', 'test')}${card('post', 'Post-test', 'Setelah modul dan Self Assessment. Hasilnya dibandingkan dengan pre-test.', 'star')}</div>
  <div class="howto">${Object.entries(TYPES).map(([k, [t, d]]) => `<div>${ic(k === 'konsep' ? 'bulb' : k === 'aturan' ? 'scale' : 'calc')}<div><b>${t}</b> · ${TEST.filter(x => x.t === k).length} soal<br><span class="sub">${d}</span></div></div>`).join('')}</div>
  <div class="howto" style="margin-top:10px"><div>${ic('test')}<div><b>14 soal</b>, 2 per modul</div></div><div>${ic('bulb')}<div><b>Petunjuk</b> tersedia di tiap soal</div></div><div>${ic('check')}<div><b>Pembahasan</b> langsung setelah menjawab</div></div></div>`;
}
function tesStart(kind) { T = { kind, i: 0, ans: [], hint: [] }; tesQ(); }
function tesQ() {
  const x = TEST[T.i], ans = T.ans[T.i];
  const dots = TEST.map((q, k) => `<i class="${T.ans[k] != null ? (T.ans[k] === q.c ? 'ok' : 'no') : k === T.i ? 'cur' : ''}"></i>`).join('');
  $('tesBox').innerHTML = `<div class="qwrap"><div class="qtop"><a class="icon-btn" href="#tes" aria-label="Keluar">${ic('x')}</a><div class="qdots">${dots}</div><b>${T.i + 1}/${TEST.length}</b></div>
  <div class="qcard"><div class="qbadges"><span class="badge" style="background:${MI[x.m][1]}1f;color:${MI[x.m][1]}">${ic(MI[x.m][0])} Modul ${x.m} · ${MI[x.m][2]}</span><span class="badge gray">${ic(ASP[x.a][0])} ${x.a}</span><span class="badge sand">${ic(x.t === 'konsep' ? 'bulb' : x.t === 'aturan' ? 'scale' : 'calc')} ${TYPES[x.t][0]}</span></div>
  <h3>${esc(x.q)}</h3><div class="opts${ans != null ? ' lock' : ''}">${x.o.map((t, k) => `<button class="opt${ans != null && k === x.c ? ' ok' : ''}${ans === k && k !== x.c ? ' no' : ''}" data-k="${k}"><span class="l">${'ABC'[k]}</span>${esc(t)}</button>`).join('')}</div>
  <div id="tHint">${T.hint[T.i] ? `<div class="hint">${ic('bulb')}<span>${esc(x.h)}</span></div>` : ''}</div><div id="tWhy">${ans != null ? why(x, ans) : ''}</div>
  <div class="qfoot">${ans == null && !T.hint[T.i] ? `<button class="hint-btn" id="tH">${ic('bulb')}Petunjuk</button>` : '<span></span>'}<div class="cta">${T.i ? `<button class="btn ghost sm" id="tB">${ic('left')}</button>` : ''}<button class="btn" id="tN"${ans == null ? ' disabled' : ''}>${T.i + 1 < TEST.length ? 'Lanjut' : 'Lihat hasil'}${ic('right')}</button></div></div></div></div>`;
  const os = $('tesBox').querySelector('.opts');
  os.onclick = e => {
    const b = e.target.closest('.opt'); if (!b || T.ans[T.i] != null) return; const k = +b.dataset.k;
    T.ans[T.i] = k; os.classList.add('lock'); b.classList.add(k === x.c ? 'ok' : 'no'); os.children[x.c].classList.add('ok');
    $('tWhy').innerHTML = why(x, k); $('tN').disabled = false; $('tH')?.remove(); $('tN').focus({ preventScroll: true });
    const ds = $('tesBox').querySelectorAll('.qdots i'); ds[T.i].className = k === x.c ? 'ok' : 'no';
  };
  if ($('tH')) $('tH').onclick = () => { T.hint[T.i] = true; $('tHint').innerHTML = `<div class="hint">${ic('bulb')}<span>${esc(x.h)}</span></div>`; $('tH').remove(); };
  if ($('tB')) $('tB').onclick = () => { T.i--; tesQ(); };
  $('tN').onclick = () => { if (T.i + 1 < TEST.length) { T.i++; tesQ(); } else tesFinish(); };
}
const why = (x, k) => `<div class="why ${k === x.c ? 'ok' : 'no'}">${ic(k === x.c ? 'check' : 'x')}<div><b>${k === x.c ? 'Benar' : 'Jawaban benar: ' + esc(x.o[x.c])}</b>${esc(x.w)}</div></div>`;
function tesFinish() {
  const ok = TEST.map((x, i) => T.ans[i] === x.c);
  const r = { pct: ok.filter(Boolean).length / TEST.length, ok, hint: T.hint.filter(Boolean).length, at: Date.now() };
  TR[T.kind] = r; store.set('tests', TR); T.done = true;
  if (r.pct >= .8) confetti();
  location.hash = `tes/${T.kind}/hasil`;
}
function tesResult(kind) {
  const r = TR[kind]; if (!r) { location.hash = 'tes'; return; }
  const n = r.ok.filter(Boolean).length, L = 2 * Math.PI * 76;
  const byType = Object.entries(TYPES).map(([k, [t]]) => { const idx = TEST.map((x, i) => x.t === k ? i : -1).filter(i => i >= 0); const s = idx.filter(i => r.ok[i]).length; return [t, s, idx.length, k]; });
  const byMod = M.map(m => { const idx = TEST.map((x, i) => x.m === m.id ? i : -1).filter(i => i >= 0); return [m.id, idx.map(i => r.ok[i])]; });
  const weak = byMod.filter(([, a]) => a.filter(Boolean).length < a.length).map(([id]) => id);
  const pre = TR.pre;
  const cmp = kind === 'post' && pre ? `<div class="rbox" style="animation-delay:.2s"><h3>${ic('star')} Kemajuan Anda</h3>
    <div class="cmp"><span>Pre-test</span><div class="bar"><i class="pre" data-w="${pre.pct * 100}%" style="width:0"></i></div><b>${Math.round(pre.pct * 100)}%</b></div>
    <div class="cmp"><span>Post-test</span><div class="bar"><i data-w="${r.pct * 100}%" style="width:0"></i></div><b>${Math.round(r.pct * 100)}%</b></div>
    <p class="delta">${r.pct > pre.pct ? `Naik ${Math.round((r.pct - pre.pct) * 100)} poin` : r.pct === pre.pct ? 'Sama dengan pre-test' : `Turun ${Math.round((pre.pct - r.pct) * 100)} poin, coba ulangi modul yang merah`}</p></div>` : '';
  const nx = kind === 'pre' ? `<a class="btn" href="${weak.length ? '#m' + weak[0] : '#modul'}">${ic('play')}${weak.length ? `Mulai dari Modul ${weak[0]}` : 'Lanjut ke modul'}</a>` : `<a class="btn" href="#beranda">${ic('home')}Kembali ke beranda</a>`;
  $('tesBox').innerHTML = `<div class="vhead"><div><span class="step-pill">${kind === 'pre' ? 'Pre-test selesai' : 'Post-test selesai'}</span><h2>${r.pct >= .8 ? 'Hebat!' : r.pct >= .5 ? 'Awal yang baik' : 'Ini titik awal Anda'}</h2></div><div class="cta"><a class="btn ghost" href="#tes/${kind}">${ic('refresh')}Ulangi</a>${nx}</div></div>
  <div class="res"><div style="text-align:center"><svg class="bigring" viewBox="0 0 180 180"><circle class="bg" cx="90" cy="90" r="76"/><circle class="fg" cx="90" cy="90" r="76" stroke-dasharray="${L}" stroke-dashoffset="${L}" data-off="${L * (1 - r.pct)}"/><text class="v" x="90" y="82">${Math.round(r.pct * 100)}%</text><text class="s" x="90" y="112">${n} dari ${TEST.length} benar</text></svg>${r.hint ? `<p class="sub" style="font-size:.82rem">${ic('bulb')} ${r.hint} petunjuk dipakai</p>` : ''}</div>
  <div class="rgrid"><div class="rbox"><h3>${ic('tag')} Per jenis soal</h3>${byType.map(([t, s, a, k]) => `<div class="brow"><span>${ic(k === 'konsep' ? 'bulb' : k === 'aturan' ? 'scale' : 'calc')} ${t}</span><div class="bar"><i data-w="${s / a * 100}%" style="width:0;background:${s / a >= .67 ? 'var(--g3)' : s / a >= .34 ? 'var(--amb)' : 'var(--red)'}"></i></div><b>${s}/${a}</b></div>`).join('')}</div>
  <div class="rbox" style="animation-delay:.1s"><h3>${ic('book')} Per modul ${weak.length ? `<span class="badge" style="background:var(--red2);color:#a3302c;margin-left:auto">${weak.length} perlu diulang</span>` : ''}</h3><div class="mgrid">${byMod.map(([id, a]) => `<a class="mg${a.filter(Boolean).length < a.length ? ' weak' : ''}" href="#m${id}" title="Modul ${id}">${mico(id)}<span>M${id}</span><span class="pp">${a.map(o => `<i class="${o ? 'ok' : ''}"></i>`).join('')}</span></a>`).join('')}</div></div>${cmp}</div></div>`;
  animRings($('tesBox')); animBars($('tesBox'));
}

/* ---------- self assessment ---------- */
const flat = SA.flatMap(([a, it], gi) => it.map((x, ii) => ({ a, gi, ii, k: gi + '_' + ii, x })));
let ci = 0;
function modFor(gi, ii) { const q = SA[gi][1][ii][0]; if (/air/i.test(q)) return 3; if (/sampah/i.test(q)) return 4; if (/RTH/.test(q)) return 5; if (/terbarukan|efisiensi/i.test(q)) return 2; if (/RKL|emisi/i.test(q)) return 6; if (gi >= 2) return 7; return 1; }
const LV = { 3: 'Sudah baik', 2: 'Sebagian', 1: 'Belum' };
function cekIntro() {
  const n = saCount();
  $('cekBox').innerHTML = `<div class="cek-intro"><div><span class="step-pill">Langkah 3 dari 4</span><h2 style="font-size:clamp(1.6rem,3vw,2.3rem)">Self Assessment kawasan</h2><p class="sub" style="margin-top:8px">Nilai sendiri kondisi kawasan Anda di 4 aspek GIEF. Hasilnya langsung menunjukkan aspek terkuat, celah terbesar, dan modul yang perlu dipelajari.</p>
    <div class="how3">${[['Baca butir', 'Satu kondisi per layar, 17 butir.'], ['Pilih kondisi', 'Ketuk kartu yang paling sesuai.'], ['Lihat peta celah', 'Radar 4 aspek dan daftar prioritas.']].map(([a, b], i) => `<div style="animation-delay:${i * .08}s"><span class="numc">${i + 1}</span><div><b>${a}</b><br><span class="sub" style="font-size:.86rem">${b}</span></div></div>`).join('')}</div>
    <div class="legend">${[3, 2, 1].map(v => `<span class="lv v${v}"><i>${v}</i>${LV[v]}</span>`).join('')}</div>
    <div class="cta"><button class="btn big" id="cGo">${ic('play')}${n ? (n >= SA_ALL ? 'Ubah jawaban' : `Lanjutkan (${n}/${SA_ALL})`) : 'Mulai Self Assessment'}</button>${n ? `<a class="btn ghost" href="#cek/hasil">${ic('report')}Lihat hasil</a>` : ''}</div>
    <p class="note">Ini penilaian mandiri untuk belajar, bukan penilaian akreditasi resmi. Jawaban tersimpan di perangkat ini.</p></div>
    <div class="asp-ill">${SA.map(([a, it], i) => `<div style="--c:${ASP[a][1]};animation-delay:${i * .08}s"><span class="mico" style="background:${ASP[a][1]}">${ic(ASP[a][0])}</span><b>${a}</b><span>${it.length} butir · ${it.filter((_, ii) => SV[i + '_' + ii]).length} terisi</span><div class="bar"><i data-w="${it.filter((_, ii) => SV[i + '_' + ii]).length / it.length * 100}%" style="width:0;background:${ASP[a][1]}"></i></div></div>`).join('')}</div></div>`;
  animBars($('cekBox'));
  $('cGo').onclick = () => { const f = flat.findIndex(z => !SV[z.k]); ci = f < 0 ? 0 : f; cekItem(); };
}
function cekItem() {
  const z = flat[ci], [t, o3, o2, o1] = z.x, v = SV[z.k];
  $('cekBox').innerHTML = `<div class="citem"><div class="qtop"><a class="icon-btn" href="#cek" aria-label="Kembali">${ic('x')}</a><div class="qdots">${flat.map((f, k) => `<i class="${k === ci ? 'cur' : SV[f.k] ? 'ok' : ''}"></i>`).join('')}</div><b>${saCount()}/${SA_ALL}</b></div>
  <div class="atabs">${SA.map(([a, it], gi) => `<button style="--c:${ASP[a][1]}" class="${gi === z.gi ? 'on' : ''}" data-g="${gi}">${ic(ASP[a][0])}${a} <small>${it.filter((_, ii) => SV[gi + '_' + ii]).length}/${it.length}</small></button>`).join('')}</div>
  <div class="qcard"><div class="qbadges"><span class="badge" style="background:${ASP[z.a][1]}1f;color:${ASP[z.a][1]}">${ic(ASP[z.a][0])} ${z.a} · butir ${z.ii + 1} dari ${SA[z.gi][1].length}</span><span class="badge gray">${ic('book')} Terkait Modul ${modFor(z.gi, z.ii)}</span></div>
  <h3>${esc(t)}</h3><p class="sub">Kondisi mana yang paling mirip dengan kawasan Anda saat ini?</p>
  <div class="vopts">${[[3, o3], [2, o2], [1, o1]].map(([n, s], i) => `<button class="vopt v${n}${v === n ? ' sel' : ''}" data-v="${n}" style="animation-delay:${i * .06}s"><span class="h"><i>${n}</i>${LV[n]}</span><span>${esc(s)}</span></button>`).join('')}</div>
  <div class="qfoot"><button class="btn ghost sm" id="cB"${ci ? '' : ' disabled'}>${ic('left')}Sebelumnya</button><div class="cta"><a class="btn ghost sm" href="#cek/hasil">${ic('report')}Hasil</a><button class="btn sm" id="cN">${ci + 1 < flat.length ? 'Lewati' : 'Selesai'}${ic('right')}</button></div></div></div></div>`;
  $('cekBox').querySelector('.vopts').onclick = e => {
    const b = e.target.closest('.vopt'); if (!b) return;
    SV[z.k] = +b.dataset.v; store.set('sa', SV);
    $('cekBox').querySelectorAll('.vopt').forEach(x => x.classList.toggle('sel', x === b));
    setTimeout(() => { if (ci + 1 < flat.length) { ci++; cekItem(); } else location.hash = 'cek/hasil'; }, 380);
  };
  $('cekBox').querySelector('.atabs').onclick = e => { const b = e.target.closest('button'); if (b) { ci = flat.findIndex(f => f.gi === +b.dataset.g); cekItem(); } };
  $('cB').onclick = () => { ci--; cekItem(); };
  $('cN').onclick = () => { if (ci + 1 < flat.length) { ci++; cekItem(); } else location.hash = 'cek/hasil'; };
}
function radar(vals) {
  const cx = 150, cy = 150, R = 88, n = vals.length;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const grid = [.33, .67, 1].map(f => `<polygon points="${vals.map((_, i) => pt(i, R * f).join(',')).join(' ')}" fill="none" stroke="#dfe7e2"/>`).join('');
  const axes = vals.map((_, i) => `<line x1="${cx}" y1="${cy}" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}" stroke="#dfe7e2"/>`).join('');
  const poly = vals.map(([, v], i) => pt(i, R * Math.max(v, .04)).join(',')).join(' ');
  const lbl = vals.map(([a, v], i) => { const [x, y] = pt(i, R + 30); return `<text x="${x}" y="${y - 7}" text-anchor="middle" dominant-baseline="central">${esc(a.replace(' kawasan', ''))}</text><text x="${x}" y="${y + 8}" text-anchor="middle" dominant-baseline="central" style="fill:${ASP[a][1]};font-size:12px;font-weight:800">${Math.round(v * 100)}%</text>`; }).join('');
  return `<svg viewBox="0 0 300 300">${grid}${axes}<polygon class="poly" points="${poly}" fill="rgba(31,138,91,.22)" stroke="#1f8a5b" stroke-width="2.5" stroke-linejoin="round"/>${vals.map(([a, v], i) => `<circle cx="${pt(i, R * Math.max(v, .04))[0]}" cy="${pt(i, R * Math.max(v, .04))[1]}" r="4.5" fill="${ASP[a][1]}" stroke="#fff" stroke-width="2"/>`).join('')}${lbl}</svg>`;
}
function aspScores() { return SA.map(([a, it], gi) => { const v = it.map((_, ii) => SV[gi + '_' + ii]).filter(Boolean); return [a, v.length ? v.reduce((x, y) => x + y, 0) / (v.length * 3) : 0, v.length, it.length]; }); }
function cekResult() {
  const n = saCount(); if (!n) { cekIntro(); return; }
  const as = aspScores(); const vals = flat.map(f => SV[f.k]).filter(Boolean);
  const tot = vals.reduce((a, b) => a + b, 0) / (vals.length * 3);
  const pr = flat.filter(f => SV[f.k] && SV[f.k] < 3).sort((a, b) => SV[a.k] - SV[b.k]);
  const best = [...as].filter(a => a[2]).sort((a, b) => b[1] - a[1])[0], worst = [...as].filter(a => a[2]).sort((a, b) => a[1] - b[1])[0];
  const L = 2 * Math.PI * 76;
  $('cekBox').innerHTML = `<div class="vhead"><div><span class="step-pill">Hasil Self Assessment</span><h2>Peta celah kawasan Anda</h2><p class="sub">${n < SA_ALL ? `${n} dari ${SA_ALL} butir terisi. ` : ''}Terkuat: <b>${best[0]}</b>. Perlu perhatian: <b>${worst[0]}</b>.</p></div>
   <div class="cta"><button class="btn ghost sm" id="cCopy">${ic('copy')}Salin hasil</button><a class="btn ghost sm" href="#cek">${ic('refresh')}Ubah jawaban</a><a class="btn sm" href="#tes/post">${ic('star')}Post-test</a></div></div>
  <div class="cres"><div class="radar">${radar(as.map(([a, v]) => [a, v]))}<div style="display:flex;align-items:center;gap:12px;justify-content:center;margin-top:-4px"><svg class="bigring" viewBox="0 0 180 180" style="width:86px;height:86px"><circle class="bg" cx="90" cy="90" r="76"/><circle class="fg" cx="90" cy="90" r="76" stroke-dasharray="${L}" stroke-dashoffset="${L}" data-off="${L * (1 - tot)}"/><text class="v" x="90" y="90">${Math.round(tot * 100)}</text></svg><div><b>Skor indikatif</b><br><span class="sub" style="font-size:.82rem">dari 100, rata-rata semua butir</span></div></div></div>
   <div class="rgrid"><div class="rbox"><h3>${ic('target')} Per aspek</h3>${as.map(([a, v, c, t]) => `<div class="brow" style="grid-template-columns:150px 1fr 44px"><span>${ic(ASP[a][0])} ${a}</span><div class="bar"><i data-w="${v * 100}%" style="width:0;background:${ASP[a][1]}"></i></div><b>${Math.round(v * 100)}%</b></div>`).join('')}</div>
   <div class="rbox" style="animation-delay:.1s"><h3>${ic('flag')} Prioritas perbaikan <span class="badge gray" style="margin-left:auto">${pr.length} butir</span></h3>${pr.length ? `<div class="prio">${pr.map(f => `<a href="#m${modFor(f.gi, f.ii)}"><span class="lv v${SV[f.k]}"><i>${SV[f.k]}</i></span><span><b>${esc(f.x[0])}</b><br><span class="sub" style="font-size:.78rem">Target: ${esc(f.x[1])}</span></span><span class="go">Modul ${modFor(f.gi, f.ii)} ${ic('right')}</span></a>`).join('')}</div>` : `<p class="sub">Semua butir yang diisi sudah bernilai 3. ${ic('star')}</p>`}</div></div></div>`;
  animRings($('cekBox')); animBars($('cekBox'));
  $('cCopy').onclick = async () => {
    const txt = `HASIL SELF ASSESSMENT GIEF (indikatif)\nSkor: ${Math.round(tot * 100)}/100\n\n` + as.map(([a, v]) => `${a}: ${Math.round(v * 100)}%`).join('\n') + '\n\nPrioritas:\n' + pr.map((f, i) => `${i + 1}. [${f.a}] ${f.x[0]} (nilai ${SV[f.k]}). Target: ${f.x[1]}. Pelajari Modul ${modFor(f.gi, f.ii)}.`).join('\n');
    try { await navigator.clipboard.writeText(txt); toast('Hasil tersalin'); } catch { toast('Gagal menyalin'); }
  };
}

/* ---------- pustaka ---------- */
let lcat = '';
function docCard(d, i = 0) {
  const [ci2, c] = CAT_IC[d.cat] || ['folder', '#5b6f66'];
  return `<div class="doc" id="d-${d.id}" style="--c:${c};animation-delay:${Math.min(i, 12) * .03}s"><div class="top"><span class="mico" style="background:${c}">${ic(ci2)}</span><div><b>${esc(d.short)}</b><div class="m">${esc(d.type)} · ${d.year} · ${d.pages} hlm · ${mb(d.bytes)}</div></div></div><p title="${esc(d.summary)}">${esc(d.summary)}</p><div class="acts"><a class="chip" href="${d.url}" download="${esc(d.file)}">${ic('download')}Unduh</a><a class="chip" href="${d.url}" target="_blank" rel="noopener">${ic('ext')}Buka</a><a class="chip" href="#tanya?doc=${d.id}">${ic('chat')}Tanya</a></div></div>`;
}
function renderLib(focus) {
  libReady.then(() => {
    $('lcats').innerHTML = `<button class="${lcat ? '' : 'on'}" data-c="">Semua <small>${LIB.docs.length}</small></button>` + LIB.categories.filter(([c]) => LIB.docs.some(d => d.cat === c)).map(([c, n]) => `<button style="--c:${(CAT_IC[c] || [, '#5b6f66'])[1]}" class="${lcat === c ? 'on' : ''}" data-c="${c}" title="${esc(n)}">${ic((CAT_IC[c] || ['folder'])[0])}${esc(n.split(/[:,]/)[0])}</button>`).join('');
    const q = $('lq').value.trim().toLowerCase();
    const a = LIB.docs.filter(d => (!lcat || d.cat === lcat) && (!q || (d.short + ' ' + d.title + ' ' + d.summary + ' ' + d.issuer).toLowerCase().includes(q)));
    $('lout').innerHTML = a.map(docCard).join('') || '<p class="sub">Tidak ada dokumen yang cocok.</p>';
    if (focus && $('d-' + focus)) { const e = $('d-' + focus); e.scrollIntoView({ block: 'center' }); e.classList.add('flash'); }
  });
}
$('lq').addEventListener('input', () => renderLib());
$('lcats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { lcat = b.dataset.c; renderLib(); } });
function libTab(t) { $('tabDoc').classList.toggle('on', t !== 'istilah'); $('tabTerm').classList.toggle('on', t === 'istilah'); $('pDoc').hidden = t === 'istilah'; $('pTerm').hidden = t !== 'istilah'; if (t === 'istilah') renderGlos(); }
$('tabDoc').onclick = () => history.replaceState(null, '', '#pustaka') || libTab('');
$('tabTerm').onclick = () => history.replaceState(null, '', '#pustaka?tab=istilah') || libTab('istilah');
function renderGlos() {
  libReady.then(() => {
    const q = $('gq').value.trim().toLowerCase();
    const a = GLOSSARY.filter(([t, d]) => !q || (t + ' ' + d).toLowerCase().includes(q)).sort((x, y) => x[0].localeCompare(y[0]));
    $('glist').innerHTML = a.map(([t, d, id], i) => `<div class="term" style="animation-delay:${Math.min(i, 12) * .03}s"><b>${esc(t)}</b><p>${esc(d)}</p>${id && BY[id] ? `<a href="#pustaka?doc=${id}">${ic('folder')}${esc(docName(id))}</a>` : ''}</div>`).join('') || '<p class="sub">Istilah tidak ditemukan.</p>';
  });
}
$('gq').addEventListener('input', renderGlos);

/* ---------- tanya ---------- */
let IX = null, ixLoading = null, AI = null, askSeq = 0;
function loadIx() {
  if (IX) return Promise.resolve(IX); if (ixLoading) return ixLoading;
  ixLoading = fetch('data/kb.json').then(r => { if (!r.ok) throw new Error('kb'); return r.json(); }).then(kb => { IX = buildIndex(kb); return IX; });
  ixLoading.catch(() => { ixLoading = null; }); return ixLoading;
}
function checkAI() {
  if (AI !== null) return Promise.resolve(AI);
  return fetch('api/ask', { method: 'GET' }).then(r => r.ok ? r.json() : { ai: false }).then(j => { AI = !!j.ai; }).catch(() => { AI = false; }).then(() => {
    const s = $('aistat'); s.classList.toggle('on', AI); s.querySelector('span').textContent = AI ? 'Jawaban AI aktif' : 'Mode kutipan'; s.title = AI ? 'Claude menyusun jawaban dari kutipan dokumen' : 'AI belum diaktifkan, jawaban berupa kutipan dokumen'; return AI;
  });
}
$('qsug').innerHTML = SUGGEST.slice(0, 6).map(s => `<button type="button">${esc(s)}</button>`).join('');
$('qsug').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('qin').value = b.textContent; ask(); } });
$('qform').addEventListener('submit', e => { e.preventDefault(); ask(); });
function mark(text, q) {
  const terms = highlightTerms(q).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); const h = esc(text);
  return terms.length ? h.replace(new RegExp('\\b(' + terms.join('|') + ')[a-z]*', 'gi'), '<mark>$&</mark>') : h;
}
function faqMatch(q) {
  const qt = new Set(tokens(q)); if (!qt.size) return [];
  return FAQ.map(f => { const ft = new Set(tokens(f.q + ' ' + f.k)); let hit = 0; qt.forEach(t => { if (ft.has(t)) hit++; }); return [f, hit / qt.size, hit]; })
    .filter(([, r, h]) => r >= .5 && (h >= 2 || qt.size === 1)).sort((a, b) => b[1] - a[1]).slice(0, 1).map(x => x[0]);
}
function mdLite(s, src) {
  let h = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  h = h.replace(/\[(\d{1,2})\]/g, (m, n) => { const x = src.find(z => z.n == n); return x ? `<a class="cite" href="${x.url}" target="_blank" rel="noopener" title="${esc(x.title)}, hlm. ${x.page}">${n}</a>` : m; });
  let out = '', ul = false;
  for (const l of h.split(/\n/)) { const m = l.match(/^\s*[-*•]\s+(.*)/); if (m) { if (!ul) { out += '<ul>'; ul = true; } out += `<li>${m[1]}</li>`; } else { if (ul) { out += '</ul>'; ul = false; } if (l.trim()) out += `<p>${l}</p>`; } }
  return out + (ul ? '</ul>' : '');
}
async function ask() {
  const q = $('qin').value.trim(); if (q.length < 3) { $('qin').focus(); return; }
  const seq = ++askSeq, doc = $('qdoc').value;
  history.replaceState(null, '', '#tanya?q=' + encodeURIComponent(q) + (doc ? '&doc=' + doc : ''));
  $('chatEmpty').hidden = true; $('qsug').hidden = true; $('qin').value = '';
  const th = $('thread');
  th.insertAdjacentHTML('beforeend', `<div class="msg-u">${esc(q)}${doc ? ` <small style="opacity:.75">· ${esc(docName(doc))}</small>` : ''}</div><div class="msg-b" id="b${seq}"><div class="ans"><span class="typing"><i></i><i></i><i></i></span></div></div>`);
  const box = $('b' + seq); th.scrollTop = th.scrollHeight;
  const faq = doc ? [] : faqMatch(q);
  const faqHtml = faq.map(f => `<div class="ans faq"><div class="lab">${ic('star')} Jawaban terverifikasi</div><p>${esc(f.a)}</p><div class="srcs">${f.src.map(([d, p]) => `<a class="chip" href="${docLink(d, p)}" target="_blank" rel="noopener">${ic('ext')}${esc(docName(d))}, hlm. ${p}</a>`).join('')}</div></div>`).join('');
  let ix; try { ix = await loadIx(); await libReady; } catch { box.innerHTML = faqHtml + '<div class="ans">Data dokumen gagal dimuat. Periksa koneksi lalu coba lagi.</div>'; return; }
  const keyDocs = new Set(LIB.docs.filter(d => d.key).map(d => ix.kb.docs.indexOf(d.id)));
  const res = search(ix, q, { k: 8, perDoc: doc ? 8 : 3, docs: doc ? [doc] : null, boost: keyDocs });
  const ai = await checkAI();
  const psg = res.length ? `<details class="psgs"${ai || faq.length ? '' : ' open'}><summary>${ic('folder')} ${res.length} kutipan dari dokumen</summary>${res.map((r, n) => `<div class="psg"><div class="h"><span><span class="n">${n + 1}</span><b>${esc(docName(r.doc))}</b> · hlm. ${r.page}</span><a class="chip" href="${docLink(r.doc, r.page)}" target="_blank" rel="noopener">${ic('ext')}Buka</a></div><p>${mark(snippet(r.text, q, 380), q)}</p></div>`).join('')}</details>`
    : `<div class="ans">Tidak ada bagian dokumen yang cocok. Coba kata lain, misalnya nama peraturan atau istilahnya. Lihat juga <a href="#pustaka?tab=istilah">daftar istilah</a>.</div>`;
  box.innerHTML = faqHtml + (ai && res.length ? `<div class="ans ai" id="ai${seq}"><div class="lab">${ic('chat')} Jawaban AI dari dokumen</div><div class="body"><span class="typing"><i></i><i></i><i></i></span></div></div>` : '') + psg;
  th.scrollTop = th.scrollHeight;
  if (!ai || !res.length) return;
  const card = $('ai' + seq), body = card.querySelector('.body');
  try {
    const r = await fetch('api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q, doc: doc || undefined }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.answer) { body.innerHTML = `<p class="note">${esc(j.error || 'AI tidak bisa menjawab saat ini.')} Kutipan di bawah tetap bisa dibaca.</p>`; return; }
    body.innerHTML = mdLite(j.answer, j.sources || []);
    const used = (j.sources || []).filter(x => j.answer.includes('[' + x.n + ']'));
    if (used.length) card.insertAdjacentHTML('beforeend', `<div class="srcs">${used.map(s => `<a class="chip" href="${s.url}" target="_blank" rel="noopener">[${s.n}] ${esc(s.title)}, hlm. ${s.page}</a>`).join('')}</div><p class="note">Dibuat AI dari kutipan dokumen. Cek pasal aslinya sebelum dipakai untuk keputusan.</p>`);
  } catch { body.innerHTML = '<p class="note">Koneksi ke AI gagal. Kutipan di bawah tetap bisa dibaca.</p>'; }
  th.scrollTop = th.scrollHeight;
}
function openTanya(params) {
  checkAI(); loadIx().catch(() => {});
  libReady.then(() => {
    const pd = params.get('doc'); $('qdoc').value = pd && BY[pd] ? pd : '';
    $('qin').placeholder = pd && BY[pd] ? 'Tanya isi ' + docName(pd) + '…' : 'Tulis pertanyaan…';
    const q = params.get('q');
    if (q && !$('thread').children.length) { $('qin').value = q; ask(); }
    else if (!$('thread').children.length) { $('chatEmpty').hidden = false; $('qsug').hidden = false; }
    if (matchMedia('(min-width: 761px)').matches) $('qin').focus({ preventScroll: true });
  });
}

/* ---------- router ---------- */
const VIEWS = ['beranda', 'tes', 'modul', 'cek', 'pustaka', 'tanya'];
function route() {
  const raw = decodeURIComponent(location.hash.slice(1)) || 'beranda';
  const [h, qs] = raw.split('?'); const params = new URLSearchParams(qs || ''); const parts = h.split('/');
  const OLD = { glosarium: 'pustaka?tab=istilah', nilai: 'cek', aksi: 'cek/hasil', jadwal: 'modul' };
  if (OLD[parts[0]]) { location.replace('#' + OLD[parts[0]]); return; }
  let v = parts[0]; const mm = v.match(/^m([1-7])$/);
  if (mm) v = 'detail'; else if (!VIEWS.includes(v)) v = 'beranda';
  document.querySelectorAll('.view').forEach(s => { s.hidden = s.id !== 'v-' + v; });
  const navV = mm ? 'modul' : v;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === navV));
  $('drawer').hidden = true; hideDetail();
  if (mm) { const id = +mm[1]; const s = Math.max(1, Math.min(7, +parts[1] || 1)) - 1; if (cur?.id !== id || !$('slide').innerHTML) openM(id, s); else if (s !== si) go(s, s > si ? 1 : -1); }
  if (v === 'beranda') renderHome();
  if (v === 'modul') renderMods();
  if (v === 'tes') { if (parts[1] === 'pre' || parts[1] === 'post') { if (parts[2] === 'hasil') tesResult(parts[1]); else if (!T || T.kind !== parts[1] || T.done) tesStart(parts[1]); else tesQ(); } else tesHub(); }
  if (v === 'cek') { if (parts[1] === 'hasil') cekResult(); else cekIntro(); }
  if (v === 'pustaka') { libTab(params.get('tab')); if (params.get('doc')) { lcat = ''; $('lq').value = ''; } renderLib(params.get('doc')); }
  if (v === 'tanya') openTanya(params);
  document.title = { beranda: 'GIEF: Platform Belajar Kawasan Industri Hijau', tes: 'Tes · GIEF', modul: 'Modul · GIEF', detail: `Modul ${mm?.[1]} · GIEF`, cek: 'Self Assessment · GIEF', pustaka: 'Perpustakaan · GIEF', tanya: 'Tanya dokumen · GIEF' }[v];
  if (v !== 'detail') $('v-' + v).scrollTop = 0;
}
addEventListener('hashchange', route);
route();
