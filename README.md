# GIEF: Platform Belajar Kawasan Industri Hijau

Situs belajar untuk pelatihan Green Industrial Estate Framework (GIEF) bagi pengelola kawasan industri. Dibuka di `index.html` (Vercel: gief-mu.vercel.app).

## Isi situs

| Halaman | Isi |
|---|---|
| Beranda | Peta kawasan interaktif, jalur belajar, tanya cepat, dokumen kunci, progres belajar |
| Modul 1-7 | Materi, tujuan, aturan terkait (tertaut ke PDF asli), konsep inti, cara menilai, perbaikan, studi kasus, latihan hitung, kuis, dan daftar bacaan per modul |
| Perpustakaan | 28 dokumen (peraturan, kerangka internasional, studi kasus) dengan ringkasan, filter, tombol Buka/Unduh, peta dokumen per modul, dan lini masa |
| Tanya | Pertanyaan bebas atas isi seluruh dokumen. Hasil: FAQ terverifikasi, jawaban AI (jika aktif), dan kutipan per halaman dengan tautan ke halaman PDF |
| Glosarium | Istilah penting dengan rujukan dokumen |
| Tes, Cek kawasan, Rencana aksi, Jadwal | Tetap seperti versi sebelumnya |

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
