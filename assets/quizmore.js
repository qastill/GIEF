// Kuis modul: petunjuk untuk 3 soal lama + 7 soal tambahan per modul (jadi 10 soal).
// Format soal tambahan: [pertanyaan, [jawaban benar, pengecoh, pengecoh], pembahasan, petunjuk].
// Posisi jawaban benar diputar otomatis supaya tidak selalu di A.
export const HINTS = {
  1: ['Satu aspek soal fisik, satu soal lingkungan, satu soal pengelolaan.', 'Lebih dari 3 tahun, kurang dari 10 tahun.', 'Yang tidak ada di standar kawasan biasa: manfaat bagi warga dan pertukaran antar-pabrik.'],
  2: ['Tanpa angka awal, penghematan tidak bisa dibuktikan.', 'Aturan 2024 mengubah perlakuan listrik yang dikirim ke jaringan.', 'Pemakaian energi dibagi jumlah produksi.'],
  3: ['Nilai tertinggi selalu di atas rentang 11–20%.', 'Lima parameter, termasuk jumlah aliran.', 'Air hujan belum diolah untuk diminum.'],
  4: ['Yang paling baik: limbah tidak pernah ada.', 'Pengelola menghubungkan, bukan mengambil alih.', 'Kota di Denmark yang pabriknya saling bertukar uap dan gipsum.'],
  5: ['Angka bulat, sepersepuluh luas kawasan.', 'Yang paling murah dan cepat dipasang.', 'Kementerian PUPR, tahun 2021.'],
  6: ['Bukan semua hal, tapi yang paling penting.', 'Peraturan OJK, terbit 2017.', 'Pihak luar ikut memeriksa angka.'],
  7: ['Peraturan pemerintah tahun 2012.', 'Bisa diukur dan menyentuh warga sekitar.', 'Siapa pun bisa memakainya dan ada batas waktu jawaban.'],
};

export const EXTRA = {
  1: [
    ['Empat aspek penilaian GIEF adalah...', ['Manajemen kawasan, lingkungan, sosial, ekonomi', 'Air, energi, limbah, udara', 'Lahan, jalan, listrik, air'], 'GIEF mengikuti empat aspek eco-industrial park UNIDO.', 'Sama dengan empat aspek UNIDO EIP Framework.'],
    ['Undang-undang yang menjadi dasar kewajiban industri berlokasi di kawasan industri adalah...', ['UU 3/2014', 'UU 18/2008', 'UU 40/2007'], 'UU 3/2014 tentang Perindustrian.', 'Undang-undang Perindustrian.'],
    ['PP 20/2024 mengatur tentang...', ['Perwilayahan Industri', 'Pengelolaan sampah', 'Konservasi energi'], 'PP 20/2024 tentang Perwilayahan Industri menjadi induk pengaturan standar kawasan industri.', 'Kata kuncinya: wilayah.'],
    ['Kawasan yang tidak terakreditasi dapat mengajukan lagi paling lama...', ['2 tahun setelah penetapan', '10 tahun setelah penetapan', 'Tidak bisa mengajukan lagi'], 'Permenperin 26/2025: pengajuan ulang paling lama 2 tahun setelah penetapan.', 'Lebih singkat dari masa berlaku akreditasi.'],
    ['Urutan penilaian kawasan yang tepat adalah...', ['Kumpulkan data, bandingkan dengan indikator, temukan celah, susun prioritas', 'Susun prioritas dulu, data menyusul', 'Langsung investasi besar'], 'Penilaian dilakukan bertahap dan berbasis data.', 'Selalu mulai dari data.'],
    ['Dalam Self Assessment, butir yang dijadikan celah prioritas adalah yang bernilai...', ['1 dan 2', '3 saja', 'Semua butir'], 'Butir bernilai 1 dan 2 belum mencapai kondisi terbaik.', 'Yang belum mencapai nilai tertinggi.'],
    ['Negara yang memulai program EIP nasional sejak 2005, misalnya di Ulsan, adalah...', ['Korea Selatan', 'Denmark', 'Singapura'], 'Otoritas kompleks industri Korea memfasilitasi pertukaran uap dan limbah antar-pabrik.', 'Ulsan ada di negara ini.'],
  ],
  2: [
    ['PP 33/2023 mengatur tentang...', ['Konservasi energi', 'Sistem Manajemen K3', 'Perwilayahan industri'], 'PP 33/2023 tentang Konservasi Energi mewajibkan manajemen energi bagi pengguna energi besar.', 'Tentang menghemat energi.'],
    ['Kapasitas PLTS atap yang ideal sebaiknya mengikuti...', ['Beban siang minimum', 'Luas atap maksimal, apa pun bebannya', 'Beban malam hari'], 'Karena ekspor tidak dihitung, produksi sebaiknya habis dipakai sendiri di siang hari.', 'Listrik yang diekspor tidak mengurangi tagihan.'],
    ['Skema PLTS atap tanpa modal awal bagi tenan adalah...', ['Sewa atau PPA dengan pihak ketiga', 'Beli sendiri (CAPEX)', 'Pinjaman pribadi direksi'], 'Dengan sewa atau PPA, pengembang yang membangun dan tenan membayar listriknya.', 'Pihak lain yang membangun.'],
    ['Di Permenperin 26/2025, kriteria jaringan energi terbarukan bernilai 2 jika...', ['Ada rencana jaringan EBT dalam 2 tahun', 'Sudah punya jaringan EBT', 'Belum ada rencana sama sekali'], 'Nilai 3 sudah punya jaringan, nilai 2 ada rencana dalam 2 tahun, nilai 1 belum ada rencana.', 'Di tengah antara sudah punya dan belum ada rencana.'],
    ['ISO 50001 adalah standar untuk...', ['Sistem manajemen energi', 'Mutu air minum', 'Laporan keuangan'], 'ISO 50001 memakai siklus rencanakan, lakukan, periksa, perbaiki untuk energi.', 'Bidangnya sama dengan modul ini.'],
    ['Contoh langkah cepat dan murah untuk energi kawasan adalah...', ['Ganti lampu jalan dan kantor ke LED dengan sensor', 'Membangun pembangkit baru', 'Menjalankan pompa saat beban puncak'], 'LED dengan sensor murah, cepat dipasang, dan cepat balik modal.', 'Murah, cepat, langsung terasa.'],
    ['Data apa yang dikumpulkan untuk baseline energi fasilitas kawasan?', ['Tagihan listrik dan BBM 12 bulan terakhir', 'Foto semua gedung', 'Jumlah tamu kantor'], 'Data setahun penuh memperlihatkan pola musiman pemakaian.', 'Satu tahun penuh.'],
  ],
  3: [
    ['Dalam neraca air, air masuk sama dengan...', ['Air terpakai + air hilang + air limbah', 'Air limbah saja', 'Air hujan + air tanah'], 'Semua air yang masuk harus tercatat ke salah satu pos.', 'Semua air yang masuk pasti pergi ke suatu tempat.'],
    ['Selisih besar di neraca air biasanya menandakan...', ['Kebocoran atau meter yang salah', 'Kawasan sangat hemat', 'Musim hujan'], 'Air yang tidak tercatat berarti ada kebocoran atau pengukuran yang keliru.', 'Ada air yang hilang dari catatan.'],
    ['Air disalurkan 8.000 m³/hari, didaur ulang 2.000 m³/hari. Nilai kriterianya?', ['Nilai 3', 'Nilai 2', 'Nilai 1'], '2.000 ÷ 8.000 = 25%, di atas 20%, jadi nilai 3.', 'Hitung 2.000 ÷ 8.000 × 100.'],
    ['Undang-undang dasar perizinan penggunaan air adalah...', ['UU 17/2019', 'UU 18/2008', 'UU 13/2003'], 'UU 17/2019 tentang Sumber Daya Air.', 'Undang-undang Sumber Daya Air, terbit 2019.'],
    ['Saluran air limbah sebaiknya...', ['Terpisah dari drainase hujan', 'Digabung dengan drainase hujan', 'Dialirkan ke sumur resapan'], 'Jika tercampur, air hujan ikut tercemar dan beban IPAL naik.', 'Air hujan bersih jangan tercampur limbah.'],
    ['Langkah pertama manajemen air yang disarankan modul ini adalah...', ['Pasang meter di titik masuk dan di tiap tenan', 'Langsung bangun unit RO', 'Membeli air dari luar kawasan'], 'Tanpa meter, kebocoran dan peluang daur ulang tidak kelihatan.', 'Ukur dulu.'],
    ['Air limbah olahan tingkat tinggi untuk industri di Singapura dikenal dengan nama...', ['NEWater', 'Greenship', 'Kalundborg'], 'NEWater dipasok ke kawasan industri dan pabrik semikonduktor sebagai air proses.', 'Namanya diawali kata NEW.'],
  ],
  4: [
    ['Aturan tata cara dan persyaratan pengelolaan limbah B3 adalah...', ['Permen LHK 6/2021', 'Permen LHK 19/2021', 'UU 3/2014'], 'Permen LHK 6/2021 untuk limbah B3, sedangkan Permen LHK 19/2021 untuk limbah non-B3.', 'Nomornya lebih kecil dari aturan limbah non-B3.'],
    ['UU 18/2008 mengatur tentang...', ['Pengelolaan sampah', 'Sumber daya air', 'Perseroan terbatas'], 'UU 18/2008 adalah dasar hukum pengelolaan sampah.', 'Urusan sampah sehari-hari.'],
    ['Agar dapat nilai 3 di Permenperin 26/2025, sampah organik harus...', ['Didekomposisi di seluruh area', 'Dibakar di tempat', 'Dibuang ke TPA saja'], 'Nilai 3: pemilahan dan pengangkutan terpadu, plus dekomposisi sampah organik di seluruh area.', 'Diolah menjadi kompos.'],
    ['Mengapa klasifikasi limbah penting?', ['Menentukan prosedur; salah klasifikasi berisiko hukum', 'Hanya untuk statistik', 'Agar limbah lebih mudah dijual'], 'B3, non-B3, dan sampah domestik punya aturan dan prosedur berbeda.', 'Setiap jenis limbah punya aturannya sendiri.'],
    ['Inventaris limbah per tenan minimal berisi...', ['Jenis, jumlah per bulan, cara kelola, dan biaya', 'Nama direktur dan alamat kantor', 'Berat total tahunan saja'], 'Data ini dipakai untuk mencari peluang pengurangan dan pertukaran.', 'Apa, berapa, bagaimana, berapa biayanya.'],
    ['Limbah yang sama-sama dihasilkan banyak tenan adalah peluang untuk...', ['Fasilitas pengelolaan bersama', 'Dikirim ke luar negeri', 'Dibiarkan saja'], 'Volume gabungan membuat fasilitas bersama lebih ekonomis.', 'Lebih murah jika dikerjakan bersama.'],
    ['Simbiosis industri di Kalundborg tumbuh dari...', ['Kerja sama bisnis antar-perusahaan', 'Perintah pemerintah pusat', 'Bantuan asing'], 'Pertukaran gas, uap, air, dan gipsum terjadi karena saling menguntungkan.', 'Bukan karena perintah.'],
  ],
  5: [
    ['RTH mendapat nilai tertinggi jika luasnya...', ['Lebih dari 15% luas kawasan', '10–15% luas kawasan', 'Minimal 5% luas kawasan'], 'Nilai 3 di atas 15%, nilai 2 di rentang 10–15%.', 'Di atas rentang 10–15%.'],
    ['Kaveling industri paling banyak...', ['70% luas kawasan', '50% luas kawasan', '90% luas kawasan'], 'Sisanya untuk RTH, jalan, dan utilitas.', 'Sisakan ruang untuk RTH, jalan, dan utilitas.'],
    ['Kawasan 400 ha punya RTH 50 ha. Nilai kriterianya?', ['Nilai 2', 'Nilai 3', 'Nilai 1'], '50 ÷ 400 = 12,5%, masuk rentang 10–15%, jadi nilai 2.', 'Hitung 50 ÷ 400 × 100.'],
    ['Prinsip bangunan hijau yang didahulukan adalah...', ['Desain pasif: orientasi, ventilasi silang, cahaya alami', 'Memasang AC yang lebih besar', 'Menutup semua jendela'], 'Desain pasif menghemat energi tanpa biaya operasi.', 'Gratis setelah bangunan berdiri.'],
    ['Vegetasi RTH yang disarankan adalah...', ['Tanaman lokal yang tahan panas dan berakar dalam', 'Rumput impor saja', 'Tanaman hias dalam pot'], 'Tanaman lokal lebih tahan dan membantu resapan.', 'Cocok dengan iklim setempat.'],
    ['Standar EDGE menargetkan penghematan energi, air, dan material minimal...', ['20%', '5%', '80%'], 'EDGE dipakai untuk pabrik dan gudang dengan target minimal 20%.', 'Seperlima.'],
    ['PP 16/2021 adalah peraturan pelaksanaan...', ['UU Bangunan Gedung', 'UU Pengelolaan Sampah', 'UU Ketenagakerjaan'], 'PP 16/2021 juga mengatur bangunan gedung hijau.', 'Masih soal gedung.'],
  ],
  6: [
    ['Standar pelaporan dampak yang paling banyak dipakai adalah...', ['GRI Standards', 'ISO 50001', 'EDGE'], 'GRI Standards dipakai luas untuk melaporkan dampak organisasi.', 'Tiga huruf, diawali G.'],
    ['IFRS S1 dan S2 terutama ditujukan untuk...', ['Investor', 'Wisatawan', 'Tenan baru saja'], 'IFRS S1 dan S2 adalah standar pengungkapan keberlanjutan dan iklim untuk investor.', 'Pihak yang menanam modal.'],
    ['Prinsip pengelolaan data indikator yang baik adalah...', ['Satu indikator, satu pemilik data, satu cara hitung', 'Tiap divisi menghitung dengan caranya sendiri', 'Data cukup diperkirakan'], 'Tulis aturan ini di kamus data supaya angkanya konsisten.', 'Serba satu.'],
    ['Batas laporan perlu menjelaskan...', ['Apakah hanya operasi pengelola atau termasuk tenan', 'Jumlah halaman laporan', 'Warna sampul laporan'], 'Batas yang jelas mencegah angka tercampur atau terhitung ganda.', 'Siapa saja yang dihitung.'],
    ['Laporan keberlanjutan yang baik menampilkan...', ['Target, capaian, dan rencana', 'Cerita sukses saja', 'Foto kegiatan saja'], 'Pembaca perlu melihat kemajuan dan rencana, bukan hanya kabar baik.', 'Tiga hal: tujuan, hasil, langkah berikut.'],
    ['Menurut Permenperin 26/2025, pemantauan emisi kawasan dilakukan tiap...', ['6 bulan', '5 tahun', 'Setiap hari'], 'Pemantauan emisi tiap 6 bulan dan RKL-RPL tiap semester menjadi sumber data laporan.', 'Dua kali setahun.'],
    ['Siapa yang wajib membuat laporan keberlanjutan menurut POJK 51/2017?', ['Lembaga jasa keuangan, emiten, dan perusahaan publik', 'Semua UMKM', 'Hanya instansi pemerintah'], 'POJK 51/2017 berlaku untuk lembaga jasa keuangan, emiten, dan perusahaan publik.', 'Yang diawasi OJK.'],
  ],
  7: [
    ['SMK3 wajib bagi perusahaan dengan pekerja paling sedikit...', ['100 orang, atau berisiko tinggi', '10 orang', '1.000 orang'], 'PP 50/2012: 100 pekerja atau lebih, atau potensi bahaya tinggi.', 'Tiga digit.'],
    ['Kewajiban tanggung jawab sosial dan lingkungan perseroan ada di UU 40/2007 pasal...', ['Pasal 74', 'Pasal 1', 'Pasal 200'], 'Pasal 74 UU 40/2007 mengatur TJSL.', 'Angka di antara 70 dan 80.'],
    ['Permenperin 26/2025 mewajibkan alokasi kaveling untuk...', ['Industri kecil dan menengah', 'Perumahan mewah', 'Pusat perbelanjaan'], 'Alokasi kaveling IKM membuka ruang usaha bagi pelaku lokal.', 'Usaha yang lebih kecil.'],
    ['Undang-undang tentang ketenagakerjaan adalah...', ['UU 13/2003', 'UU 17/2019', 'UU 26/2007'], 'UU 13/2003, sebagaimana diubah UU Cipta Kerja.', 'Terbit tahun 2003.'],
    ['Ada 24.000 pekerja, 9.600 di antaranya dari kabupaten setempat. Berapa persen pekerja lokal?', ['40%', '24%', '60%'], '9.600 ÷ 24.000 = 40%.', 'Hitung 9.600 ÷ 24.000 × 100.'],
    ['Contoh langkah cepat di aspek sosial adalah...', ['Kanal pengaduan warga dengan target waktu respon', 'Membangun lapangan golf', 'Menutup akses jalan desa'], 'Kanal pengaduan murah dan langsung memperbaiki hubungan dengan warga.', 'Membuka saluran untuk warga.'],
    ['Panduan internasional tentang tanggung jawab sosial adalah...', ['ISO 26000', 'ISO 50001', 'Permen PUPR 21/2021'], 'ISO 26000 adalah panduan tanggung jawab sosial; ISO 50001 untuk energi.', 'Bukan standar energi.'],
  ],
};

// gabungkan ke format kuis modul: [q, opsi, indeks benar, pembahasan, petunjuk]
export function extendQuiz(M) {
  M.forEach(m => {
    const old = m.quiz.map((x, i) => [x[0], x[1], x[2], x[3], HINTS[m.id]?.[i] || '']);
    const add = (EXTRA[m.id] || []).map(([q, o, w, h], i) => {
      const r = (i + 1) % 3; const opts = o.slice(r).concat(o.slice(0, r)); // putar posisi
      return [q, opts, (3 - r) % 3, w, h];
    });
    m.quiz = old.concat(add);
  });
}
