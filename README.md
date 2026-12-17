# GIEF: Platform Belajar Kawasan Industri Hijau

Situs belajar untuk pelatihan Green Industrial Estate Framework (GIEF) bagi pengelola kawasan industri. Dibuka di `index.html` (Vercel: gief-mu.vercel.app).

## Isi situs

Alur belajar 4 langkah, satu layar per tampilan:

| Langkah | Isi |
|---|---|
| 1. Pre-test | 14 soal (2 per modul), diklasifikasi per modul, aspek GIEF, dan jenis soal (Konsep, Aturan, Terapan). Tiap soal punya petunjuk dan pembahasan. Hasil menunjukkan modul yang perlu diutamakan |
| 2. Modul 1-7 | 7 slide per modul: Pengantar, Regulasi, Konsep inti, Self Assessment (butir terkait modul + langkah perbaikan), Studi kasus, Latihan hitung, Kuis 10 soal dengan petunjuk. Kartu regulasi, konsep, dan studi kasus bisa diklik untuk halaman detail. Ada laci "Bacaan" berisi dokumen terkait |
| 3. Self Assessment | 17 butir di 4 aspek, satu butir per layar dengan kartu nilai 3/2/1. Hasil: radar 4 aspek, skor indikatif, daftar prioritas yang menunjuk ke modul, tombol salin hasil |
| 4. Post-test | Soal yang sama dengan pre-test, lalu dibandingkan |

Halaman pendukung:

| Halaman | Isi |
|---|---|
| Beranda | Ilustrasi peta kawasan beranimasi (titik 1-7 membuka modul), langkah belajar, tombol langkah berikutnya |
| Pustaka | 28 dokumen dengan filter kategori, tombol Unduh/Buka/Tanya, dan tab Istilah |
| Tanya | Tanya isi dokumen dalam bentuk obrolan: FAQ terverifikasi, jawaban AI (jika aktif), dan kutipan per halaman |

Kode: `index.html` (kerangka), `assets/app.js` (logika), `assets/app.css`, `assets/modules.js` (isi modul, latihan, butir self assessment), `assets/tests.js` (bank soal pre/post-test), `assets/quizmore.js` (soal tambahan dan petunjuk kuis modul), `assets/cases.js` (studi kasus bersumber dokumen), `assets/knowledge.js` (penjelasan tiap regulasi dan konsep inti beserta indikator, rumus, acuan skor, dan halaman sumber), `assets/content.js` (FAQ, istilah), `assets/search.js` (pencarian). File asli `Platform Pembelajaran GIEF.html` dibiarkan apa adanya.

Progres, skor tes, penilaian kawasan, dan riwayat pertanyaan hanya tersimpan di peramban pengguna (localStorage).

## Cara kerja fitur Tanya

1. `scripts/build_kb.py` mengekstrak teks tiap halaman PDF (poppler `pdftotext`), memotongnya menjadi bagian ~900 karakter, dan menyamarkan email serta nomor telepon. Hasilnya `data/kb.json` (basis pencarian) dan `data/library.json` (katalog).
2. Peramban memuat `data/kb.json` saat halaman Tanya dibuka, lalu mencari dengan BM25 (`assets/search.js`), termasuk padanan istilah Indonesia-Inggris.
3. Jika `ANTHROPIC_API_KEY` diisi di Vercel, `api/ask.js` mencari ulang kutipan di server lalu meminta Claude menyusun jawaban hanya dari kutipan itu, dengan nomor rujukan. Server tidak menerima teks dari peramban selain pertanyaan, jadi endpoint ini tidak bisa dipakai sebagai chatbot umum. Ada batas 8 pertanyaan per menit per IP.

Tanpa API key, situs tetap berjalan penuh dalam mode kutipan.

### Mengaktifkan jawaban AI

Di Vercel: Project `gief` > Settings > Environment Variables, tambahkan:

- `ANTHROPIC_API_KEY` (wajib): API key dari console.anthropic.com
- `ANTHROPIC_MODEL` (opsional, default `claude-opus-5-5`)
- `ANTHROPIC_EFFORT` (opsional, default `medium`; `low` lebih hemat)
- `ASK_PER_MINUTE` (opsional, default `8`)

Lalu redeploy. Endpoint memakai server-side fallback bawaan API jika model utama menolak menjawab.

## Menambah atau mengganti dokumen

1. Taruh PDF di repo (misalnya di `Working Documents/`).
2. Tambahkan entrinya di `scripts/catalog.py` (judul, kategori, tahun, modul terkait, ringkasan). Salinan identik cukup dicatat di `aliases`. `public=False` membuat dokumen tidak dipajang dan tidak dikutip.
3. Jalankan `python3 scripts/build_kb.py` (butuh `poppler-utils`), lalu commit `data/`.
4. FAQ, glosarium, dan saran pertanyaan ada di `assets/content.js`. Setiap jawaban FAQ menunjuk ke halaman PDF yang sudah dicek.

## Menjalankan di komputer sendiri

```bash
npm install
node scripts/dev-server.mjs          # http://localhost:3000, mode kutipan
ANTHROPIC_API_KEY=... node scripts/dev-server.mjs   # dengan jawaban AI
```

## Catatan

- Brief IESR hanya dipakai sebagai kerangka modul: tidak dipajang, tidak dikutip, dan dikecualikan dari deploy lewat `.vercelignore`. Karena repo ini publik, file aslinya masih terlihat di GitHub.
- `Platform Pembelajaran GIEF.html` adalah versi lama satu file, dibiarkan apa adanya.
