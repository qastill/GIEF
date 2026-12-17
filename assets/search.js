// Pencarian BM25 ringan atas potongan teks dokumen GIEF.
// Dipakai di browser (halaman Tanya) dan di server (/api/ask), jadi tanpa dependensi.

const STOP = new Set(`yang dan di ke dari untuk dengan pada dalam atau ini itu adalah oleh sebagai juga akan tidak bagi
serta tersebut dapat telah harus agar maka bahwa karena secara para tiap setiap atas antara hal ada sudah belum lebih
apa apakah bagaimana berapa kapan siapa mana mengapa kenapa saja hanya bisa boleh perlu wajib seperti tentang
nomor tahun pasal ayat huruf angka sebagaimana dimaksud
the of and to in for on with by is are be as at from or an a this that it its which was were has have
not can will shall should may also into than other such these those their there what how when who why does do`.split(/\s+/));

// Padanan istilah Indonesia <-> Inggris agar pertanyaan berbahasa Indonesia
// juga menemukan dokumen internasional berbahasa Inggris, dan sebaliknya.
const SYN = {
  limbah: ['waste'], sampah: ['waste', 'garbage'], air: ['water'], energi: ['energy'], listrik: ['electricity', 'power'],
  emisi: ['emission'], karbon: ['carbon'], kawasan: ['park', 'estate', 'zone'], industri: ['industrial', 'industry'],
  simbiosis: ['symbiosis'], tenan: ['tenant'], pengelola: ['manager', 'management', 'operator'],
  sosial: ['social'], ekonomi: ['economic'], lingkungan: ['environmental', 'environment'],
  surya: ['solar'], terbarukan: ['renewable'], efisiensi: ['efficiency'], kebijakan: ['policy'], insentif: ['incentive'],
  pelaporan: ['reporting'], laporan: ['report'], keberlanjutan: ['sustainability'], indikator: ['indicator'],
  pekerja: ['worker', 'employment'], masyarakat: ['community'], gender: ['gender'], perempuan: ['women', 'gender'],
  pelatihan: ['training'], hijau: ['green', 'eco'], daur: ['recycling', 'recycle'], ulang: ['reuse'],
  pembiayaan: ['finance', 'financing'], biaya: ['cost'], investasi: ['investment'], korea: ['korea', 'ulsan'],
  vietnam: ['viet'], indonesia: ['indonesia'], uap: ['steam'], panas: ['heat'], iklim: ['climate'],
  waste: ['limbah', 'sampah'], water: ['air'], energy: ['energi'], park: ['kawasan'], symbiosis: ['simbiosis'],
  tenant: ['tenan'], solar: ['surya'], renewable: ['terbarukan'], emission: ['emisi'], social: ['sosial'],
  rth: ['ruang', 'terbuka', 'hijau'], plts: ['surya', 'solar'], ipal: ['pengolahan', 'air', 'limbah', 'wastewater'],
  b3: ['berbahaya', 'beracun', 'hazardous'], grk: ['rumah', 'kaca', 'greenhouse'], k3: ['keselamatan', 'kesehatan', 'kerja', 'smk3'],
  csr: ['tjsl', 'tanggung', 'jawab', 'sosial'], tjsl: ['tanggung', 'jawab', 'sosial'], eip: ['eco', 'industrial', 'park'],
  bgh: ['bangunan', 'gedung', 'hijau'], minimal: ['sedikit', 'minimum'], minimum: ['sedikit'], maksimal: ['banyak', 'maximum'],
  smk3: ['keselamatan', 'kesehatan', 'kerja'], hki: ['himpunan', 'kawasan', 'industri'], ebt: ['energi', 'terbarukan', 'renewable'], proper: ['proper', 'peringkat', 'kinerja'], esg: ['environmental', 'social', 'governance'],
};

const PREFIX = /^(meng|meny|mem|men|me|peng|peny|pem|pen|pe|ber|be|ter|di|ke|se)(?=[a-z]{4,})/;

export function stem(w) {
  if (w.length <= 4 || /\d/.test(w)) return w;
  let s = w.replace(/(nya|lah|kah|pun)$/, '');
  if (s.length > 6) s = s.replace(/(kan|an|i)$/, '');
  if (s.length > 6) s = s.replace(PREFIX, '');
  // bentuk jamak/sederhana bahasa Inggris
  if (s.length > 5) s = s.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '');
  return s;
}

export function tokens(text) {
  const raw = text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .match(/[a-z0-9]+(?:[.\/-][a-z0-9]+)*/g) || [];
  const out = [];
  for (let t of raw) {
    if (STOP.has(t)) continue;
    if (t.length < 2) continue;
    out.push(stem(t));
  }
  return out;
}

// singkatan: padanannya diberi bobot hampir penuh
const ACR = new Set(['rth', 'plts', 'ipal', 'b3', 'grk', 'k3', 'smk3', 'csr', 'tjsl', 'eip', 'bgh', 'esg', 'hki', 'ebt', 'minimal', 'minimum', 'maksimal']);

export function queryTerms(q) {
  const base = tokens(q);
  const extra = [], strong = [];
  for (const w of q.toLowerCase().match(/[a-z0-9]+/g) || []) {
    for (const s of SYN[w] || []) (ACR.has(w) ? strong : extra).push(stem(s));
  }
  const b = [...new Set(base)];
  const st = [...new Set(strong)].filter(x => !b.includes(x));
  return { base: b, strong: st, extra: [...new Set(extra)].filter(x => !b.includes(x) && !st.includes(x)) };
}

// Bangun indeks: docs = daftar id dokumen, chunks = [[docIndex, page, text], ...]
export function buildIndex(kb) {
  const N = kb.chunks.length;
  const post = new Map();   // term -> [chunkIdx, tf, chunkIdx, tf, ...]
  const len = new Uint32Array(N);
  let total = 0;
  for (let i = 0; i < N; i++) {
    const tf = new Map();
    const tk = tokens(kb.chunks[i][2]);
    len[i] = tk.length; total += tk.length;
    for (const t of tk) tf.set(t, (tf.get(t) || 0) + 1);
    for (const [t, f] of tf) {
      let p = post.get(t);
      if (!p) post.set(t, p = []);
      p.push(i, f);
    }
  }
  return { kb, post, len, avg: total / Math.max(N, 1), N };
}

// opts.docs: batasi ke id dokumen tertentu; opts.k: jumlah hasil; opts.perDoc: maksimal hasil per dokumen
export function search(ix, q, opts = {}) {
  const { k = 8, perDoc = 3, docs = null } = opts;
  const { base, strong, extra } = queryTerms(q);
  if (!base.length && !extra.length && !strong.length) return [];
  const allow = docs ? new Set(docs.map(d => ix.kb.docs.indexOf(d))) : null;
  const k1 = 1.4, b = 0.7;
  const score = new Float64Array(ix.N);
  const hits = new Uint8Array(ix.N);
  const add = (t, w) => {
    const p = ix.post.get(t);
    if (!p) return;
    const df = p.length / 2;
    const idf = Math.log(1 + (ix.N - df + 0.5) / (df + 0.5));
    for (let j = 0; j < p.length; j += 2) {
      const i = p[j], f = p[j + 1];
      score[i] += w * idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * ix.len[i] / ix.avg));
      hits[i]++;
    }
  };
  base.forEach(t => add(t, 1));
  strong.forEach(t => add(t, 0.8));
  extra.forEach(t => add(t, 0.45));
  const nTerms = base.length + strong.length + extra.length;
  // bonus untuk frasa persis dan cakupan istilah
  const phrase = q.toLowerCase().replace(/[?!.,]/g, '').trim();
  const res = [];
  for (let i = 0; i < ix.N; i++) {
    if (!score[i]) continue;
    if (allow && !allow.has(ix.kb.chunks[i][0])) continue;
    let s = score[i] * (1 + 0.25 * Math.min(hits[i], nTerms) / Math.max(base.length + strong.length, 1));
    if (opts.boost && opts.boost.has(ix.kb.chunks[i][0])) s *= opts.boostBy || 1.15;
    if (phrase.length > 8 && ix.kb.chunks[i][2].toLowerCase().includes(phrase)) s *= 1.6;
    res.push([i, s]);
  }
  res.sort((a, b) => b[1] - a[1]);
  const per = new Map(), out = [], seen = new Set();
  for (const [i, s] of res) {
    const d = ix.kb.chunks[i][0];
    const sig = ix.kb.chunks[i][2].replace(/[^a-z]/gi, '').slice(0, 160).toLowerCase();
    if (seen.has(sig)) continue;
    seen.add(sig);
    const n = per.get(d) || 0;
    if (n >= perDoc) continue;
    per.set(d, n + 1);
    out.push({ i, score: s, doc: ix.kb.docs[d], page: ix.kb.chunks[i][1], text: ix.kb.chunks[i][2] });
    if (out.length >= k) break;
  }
  return out;
}

// Potongan pendek di sekitar istilah yang paling banyak cocok
export function snippet(text, q, size = 360) {
  const { base, strong, extra } = queryTerms(q);
  const terms = [...base, ...strong, ...extra];
  const low = text.toLowerCase();
  let best = 0, bestScore = -1;
  for (let s = 0; s < Math.max(1, text.length - size); s += 60) {
    const win = low.slice(s, s + size);
    let sc = 0;
    for (const t of terms) if (win.includes(t)) sc++;
    if (sc > bestScore) { bestScore = sc; best = s; }
  }
  let start = best;
  if (start > 0) { const sp = text.indexOf(' ', start); start = sp > 0 ? sp + 1 : start; }
  let end = Math.min(text.length, start + size);
  if (end < text.length) { const sp = text.lastIndexOf(' ', end); end = sp > start ? sp : end; }
  return (start > 0 ? '… ' : '') + text.slice(start, end) + (end < text.length ? ' …' : '');
}

export function highlightTerms(q) {
  const { base, strong, extra } = queryTerms(q);
  return [...base, ...strong, ...extra].filter(t => t.length >= 3);
}
