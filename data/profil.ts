// ============================================================
//  DATA PORTOFOLIO — ubah isi di file ini saja.
//  Teks dalam [KURUNG SIKU] adalah placeholder yang perlu diganti.
// ============================================================

export const profil = {
  nama: "Agung Motik Pratikno Pribadi, S.T.",
  peran: "Civil Engineer · Gedung & Jalan Raya",
  lokasi: "Banjarbaru, Kalimantan Selatan",
  ringkas:
    "Profesional berpengalaman dalam bidang konstruksi, khususnya bangunan dan jalan raya, dengan kemampuan memotivasi dan mengarahkan tim untuk mencapai tujuan yang telah ditetapkan.",
  email: "agungmotik24@gmail.com",
  whatsapp: "6281998077751",
  instagram: "agungmotik",
  linkedin: "https://www.linkedin.com/in/agung-motik-pratikno-pribadi/",
  sertifikasi: "SKK Ahli Pelaksana Konstruksi Bangunan Unit Produksi SPAM (2025) · SKK Manajer Lapangan Pelaksana Pekerjaan Gedung (2024) · SKK Pelaksana Pemeliharaan Jalan (2023)",
};

export const slides = [
  {
    kode: "01",
    judul: "STRUKTUR",
    sub: "Rangka yang kokoh dimulai dari hitungan yang jujur.",
    warna: "#ff5a1f", // oranye safety
    latar: "#14110f",
    model: "gedung" as const,
  },
  {
    kode: "02",
    judul: "JEMBATAN",
    sub: "Gaya mengalir. Saya menggambarkan jalurnya.",
    warna: "#ffd23f", // kuning helm proyek
    latar: "#0e1626",
    model: "rangka" as const,
  },
  {
    kode: "03",
    judul: "EDUKASI",
    sub: "Ilmu bangunan, dikemas jadi konten 60 detik.",
    warna: "#3ddc97", // hijau
    latar: "#0d1a16",
    model: "rumah" as const,
  },
];

export const statistik = [
  { angka: "10", label: "Pengalaman & proyek" },
  { angka: "3", label: "SKK konstruksi" },
  { angka: "3", label: "Penghargaan lomba" },
  { angka: "57", label: "Sertifikat & dokumen" },
];

export const proyek = [
  {
    judul: "MK Pengawasan Lapas Kelas III Batulicin",
    jenis: "Manajemen Konstruksi",
    tahun: "2023",
    deskripsi: "Tim Manajemen Konstruksi yang mengawasi mutu, waktu, dan biaya pembangunan gedung Lapas Kelas III Batulicin.",
    gambar: "", // isi dengan "/proyek/foto1.jpg" setelah foto ditaruh di folder public/proyek
  },
  {
    judul: "ASB & HSPK Kabupaten Banjar",
    jenis: "Penganggaran Daerah",
    tahun: "2022–2023",
    deskripsi: "Menyusun Analisis Standar Belanja dan Harga Satuan Pokok Kegiatan sebagai acuan penganggaran daerah.",
    gambar: "",
  },
  {
    judul: "RAB Mesjid At-Taqwa",
    jenis: "Estimasi Biaya",
    tahun: "2022",
    deskripsi: "Menghitung volume, analisa harga satuan, dan menyusun RAB pembangunan Mesjid At-Taqwa Karang Anyar III, Banjarbaru.",
    gambar: "",
  },
  {
    judul: "SSH & AHSP Kota Banjarbaru",
    jenis: "Standar Harga",
    tahun: "2021–2023",
    deskripsi: "Survei harga material, upah, dan alat, lalu menyusun koefisien dan analisa harga satuan pekerjaan untuk Kota Banjarbaru.",
    gambar: "",
  },
];

export const layanan = [
  {
    judul: "Pelaksanaan & Pengawasan",
    isi: "Memimpin dan mengawasi pekerjaan gedung di lapangan agar sesuai gambar, spesifikasi, jadwal, dan K3.",
  },
  {
    judul: "Estimasi Biaya & RAB",
    isi: "Perhitungan volume, analisa harga satuan, RAB, serta penyusunan SSH, AHSP, ASB, dan HSPK.",
  },
  {
    judul: "Gambar Kerja & Struktur",
    isi: "Gambar kerja AutoCAD, model 3D SketchUp, dan analisis struktur dengan SAP2000.",
  },
];

// Foto profil: simpan di folder public/ (rasio potret 4:5 disarankan)
export const foto = "/foto-profil.jpg";

export const pengalaman = [
  { posisi: "Manajer Pelaksana Bangunan", org: "CV. Naufal Libra Jaya", waktu: "Agu – Des 2025", jenis: "Profesional" },
  { posisi: "Drafter", org: "CV Neo TC", waktu: "Feb – Mei 2025", jenis: "Profesional" },
  { posisi: "Pengawas Lapangan", org: "CV. Naufal Libra Jaya", waktu: "Jun – Des 2024", jenis: "Profesional" },
  { posisi: "Staff Pengadaan Sarana dan Prasarana", org: "Dinas PUPR Kota Banjarbaru — Bidang SDA", waktu: "Mar – Mei 2024", jenis: "Profesional" },
  { posisi: "Tim MK Pengawasan Bangunan Lapas Kelas III Batulicin", org: "Manajemen Konstruksi", waktu: "Mar – Des 2023", jenis: "Proyek" },
  { posisi: "Tim Penyusun ASB & HSPK Kabupaten Banjar", org: "Pemerintah Kabupaten Banjar", waktu: "2022 – 2023", jenis: "Proyek" },
  { posisi: "Tim Penyusun RAB Mesjid At-Taqwa", org: "Mesjid At-Taqwa Karang Anyar III, Banjarbaru", waktu: "2022", jenis: "Proyek" },
  { posisi: "Instruktur Laboratorium Komputasi", org: "Fakultas Teknik, Universitas Lambung Mangkurat", waktu: "2021 – 2023", jenis: "Organisasi" },
  { posisi: "Tim Penyusun SSH & AHSP Kota Banjarbaru", org: "Pemerintah Kota Banjarbaru", waktu: "2021 – 2023", jenis: "Proyek" },
  { posisi: "Pengurus Badan Eksekutif Mahasiswa (BEM)", org: "Universitas Lambung Mangkurat", waktu: "2021 – 2022", jenis: "Organisasi" },
];

export const pendidikan = {
  gelar: "S1 Teknik Sipil — Sarjana Teknik (S.T.)",
  kampus: "Universitas Lambung Mangkurat",
  waktu: "2019 – 2023",
};

export const sertifikat = [
  { nama: "SKK Ahli Pelaksana Konstruksi Bangunan Unit Produksi SPAM (Jenjang 7)", terbit: "24 Mar 2025", berlaku: "2030" },
  { nama: "SKK Manajer Lapangan Pelaksana Pekerjaan Gedung", terbit: "25 Sep 2024", berlaku: "2029" },
  { nama: "SKK Pelaksana Pemeliharaan Jalan", terbit: "14 Agu 2023", berlaku: "2028" },
];

export const penghargaan = [
  { judul: "Juara 1 — Lomba Nasional Estimasi Biaya Proyek (ESBIPRO Civilphoria)", penyelenggara: "HMS Sipil Universitas Lambung Mangkurat", tahun: "2022" },
  { judul: "Finalis — Lomba Estimasi Biaya Proyek", penyelenggara: "Universitas Lambung Mangkurat", tahun: "2021" },
  { judul: "Finalis — Lomba Gambar Teknik (Student Day of Civil Engineering 16)", penyelenggara: "Politeknik Negeri Malang", tahun: "2021" },
];

export const software = ["AutoCAD", "SketchUp", "SAP2000", "Microsoft Office"];

// Sertifikat & piagam: file PDF dan gambar pratinjau (JPG) ada di public/sertifikat/
// kategori: "Kompetensi" | "Referensi" | "Keahlian" | "Prestasi" | "Pemateri" | "Organisasi" | "Kegiatan"
export const dokumen = [
  { file: "skk-pelaksana-spam-jenjang-7-2025", judul: "SKK Ahli Pelaksana Konstruksi Bangunan Unit Produksi SPAM (Jenjang 7)", penerbit: "BNSP · LSP Gatensi Karya Konstruksi", tahun: "2025", kategori: "Kompetensi" },
  { file: "skk-manajer-lapangan-gedung-2024", judul: "SKK Manajer Lapangan Pelaksanaan Pekerjaan Gedung (Jenjang 6)", penerbit: "BNSP · LSP Gatensi Karya Konstruksi", tahun: "2024", kategori: "Kompetensi" },
  { file: "skk-pelaksana-pemeliharaan-jalan-2023", judul: "SKK Pelaksana Pemeliharaan Jalan (Jenjang 6)", penerbit: "BNSP · LSP Astekindo Konstruksi Mandiri", tahun: "2023", kategori: "Kompetensi" },
  { file: "referensi-mk-lapas-batulicin-2023", judul: "Surat Keterangan Kerja: Inspektor MK Pembangunan Lapas Kelas III Batulicin (Mar–Des 2023)", penerbit: "Lapas Kelas III Batulicin · PT Fatek Engineering Consultant", tahun: "2023", kategori: "Referensi" },
  { file: "sk-mesjid-at-taqwa-2022", judul: "SK Tim Perencanaan Struktur Masjid At-Taqwa & Perhitungan RAB (Pengabdian Masyarakat)", penerbit: "Dekan Fakultas Teknik Universitas Lambung Mangkurat", tahun: "2022", kategori: "Referensi" },
  { file: "pelatihan-bim-modeller-2022", judul: "Pelatihan Building Information Modelling (BIM) Modeller", penerbit: "Balai Jasa Konstruksi Wilayah V Banjarmasin, Kementerian PUPR", tahun: "2022", kategori: "Keahlian" },
  { file: "plaxis-v20-2021", judul: "Geotechnical Engineering with Plaxis V20 2D", penerbit: "Anak Teknik Indonesia", tahun: "2021", kategori: "Keahlian" },
  { file: "juara-1-esbipro-2022", judul: "Juara 1 Lomba Nasional ESBIPRO Civilphoria Competition", penerbit: "Himpunan Mahasiswa Sipil Universitas Lambung Mangkurat", tahun: "2022", kategori: "Prestasi" },
  { file: "finalis-lomba-gambar-teknik-2021", judul: "Finalis Lomba Gambar Teknik Student Day of Civil Engineering 16", penerbit: "Politeknik Negeri Malang", tahun: "2021", kategori: "Prestasi" },
  { file: "pemateri-sap2000-2022", judul: "Pemateri Pelatihan Bangunan Bertingkat dengan Metode Elemen Hingga (SAP2000)", penerbit: "Laboratorium Komputasi FT ULM & Engineering Software Club", tahun: "2022", kategori: "Pemateri" },
  { file: "pemateri-autocad-2021", judul: "Pemateri Kursus Perencanaan Gambar 2D Dibantu Komputer (AutoCAD)", penerbit: "Laboratorium Komputasi FT ULM", tahun: "2021", kategori: "Pemateri" },
  { file: "bem-ulm-2021", judul: "Anggota Divisi Jaringan Eksternal, BEM Kabinet Harmoni Cita", penerbit: "Badan Eksekutif Mahasiswa Universitas Lambung Mangkurat", tahun: "2021", kategori: "Organisasi" },
  { file: "hms-ulm-2021", judul: "Anggota Divisi 6, Himpunan Mahasiswa Sipil", penerbit: "Fakultas Teknik Universitas Lambung Mangkurat", tahun: "2021", kategori: "Organisasi" },
  { file: "fki-ash-shirath-2021", judul: "Sekretaris Biro Usaha Syariah, FKI Ash-Shirath", penerbit: "Fakultas Teknik Universitas Lambung Mangkurat", tahun: "2021", kategori: "Organisasi" },
  { file: "gfsr-2024", judul: "Peserta Global Forum for Sustainable Resilience 2024", penerbit: "BNPB (Badan Nasional Penanggulangan Bencana)", tahun: "2024", kategori: "Kegiatan" },
  { file: "kewirausahaan-adaro-2021", judul: "Program Kewirausahaan Matching Fund ULM & PT Adaro Indonesia (hasil: Baik)", penerbit: "Universitas Lambung Mangkurat & Adaro Foundation", tahun: "2021", kategori: "Kegiatan" },
  { file: "islamic-leadership-training-2020", judul: "Peserta Islamic Leadership Training", penerbit: "LDK UKMM Universitas Lambung Mangkurat", tahun: "2020", kategori: "Kegiatan" },
  { file: "ayo-mengabdi-lombok-2021", judul: "Peserta Ayo Mengabdi Lombok", penerbit: "Ayo Mengabdi Lombok", tahun: "2021", kategori: "Kegiatan" },
  { file: "mental-health-stigma-2022", judul: "Volunteer Kampanye Breaking the Mental Health Stigma", penerbit: "Part of Us", tahun: "2022", kategori: "Kegiatan" },
  { file: "terra-drone-bim-2024", judul: "Webinar Aplikasi Teknologi Drone & BIM pada Sektor Konstruksi", penerbit: "Terra Drone Indonesia", tahun: "2024", kategori: "Seminar" },
  { file: "ecoedu-kualitas-air-tanah-2024", judul: "Webinar Analisis dan Pengolahan Data Kualitas Air Tanah", penerbit: "Ecoedu.id", tahun: "2024", kategori: "Seminar" },
  { file: "pii-faip-mei-2024", judul: "Sosialisasi Panduan Pengisian FAIP, Mei 2024 (5 poin PKB PII)", penerbit: "LSKI · Persatuan Insinyur Indonesia (PII)", tahun: "2024", kategori: "Seminar" },
  { file: "semnas-jasa-usaha-konstruksi-2024", judul: "Seminar Nasional Pengembangan Jasa dan Usaha Konstruksi (12 JP)", penerbit: "LPJK Kementerian PUPR, UIN Sunan Ampel Surabaya & Dinas Perkim Jawa Timur", tahun: "2024", kategori: "Seminar" },
  { file: "pustral-ugm-esg-jalan-tol-2024", judul: "Webinar Tinjauan Kritis Pembangunan Jalan Tol Indonesia: Implementasi ESG (4 JP)", penerbit: "Pustral UGM & HK ExperTalk", tahun: "2024", kategori: "Seminar" },
  { file: "bicara-kota-eco-warriors-2024", judul: "Bicara Kota 2024: Eco-Warriors, Giving Waste a Second Life", penerbit: "Dinas Cipta Karya, Tata Ruang dan Pertanahan & BPSDM Provinsi DKI Jakarta", tahun: "2024", kategori: "Seminar" },
  { file: "webinar-uu-keinsinyuran-2024", judul: "Webinar UU Keinsinyuran #4 (5 poin PKB PII)", penerbit: "Persatuan Insinyur Indonesia (PII)", tahun: "2024", kategori: "Seminar" },
  { file: "i2ri-electrical-density-gauge-2024", judul: "Learn and Share: Teknologi Uji Pemadatan Tanah dengan Electrical Density Gauge (EDG)", penerbit: "Indonesia Infrastructure Research & Innovation Institute (I2RI) · HK ExperTalk", tahun: "2024", kategori: "Seminar" },
  { file: "ataksi-bangunan-hijau-2024", judul: "PKB Pengembangan Keprofesian Berkelanjutan: Bangunan Hijau", penerbit: "ATAKSI (Asosiasi Tenaga Ahli Konstruksi Seluruh Indonesia)", tahun: "2024", kategori: "Seminar" },
  { file: "pustral-ugm-keselamatan-lalu-lintas-2024", judul: "Webinar Menguak Hasil Investigasi Kecelakaan Lalu Lintas Jalan Raya (4 JP)", penerbit: "Pusat Studi Transportasi dan Logistik (Pustral) UGM", tahun: "2024", kategori: "Seminar" },
  { file: "pii-faip-april-2024", judul: "Sosialisasi Panduan Pengisian FAIP, April 2024 (5 poin PKB PII)", penerbit: "LSKI · Persatuan Insinyur Indonesia (PII)", tahun: "2024", kategori: "Seminar" },
  { file: "bina-konstruksi-e-purchasing-2024", judul: "Webinar Bina Konstruksi: Pengadaan Jasa Konstruksi melalui Metode E-Purchasing (4 JP)", penerbit: "Dinas Cipta Karya, Tata Ruang dan Pertanahan & BPSDM Provinsi DKI Jakarta", tahun: "2024", kategori: "Seminar" },
  { file: "pii-uuk-3-2024", judul: "Webinar UU Keinsinyuran #3: Standar Layanan Insinyur (5 poin PKB PII)", penerbit: "BP-PKB · Persatuan Insinyur Indonesia (PII)", tahun: "2024", kategori: "Seminar" },
  { file: "pertapin-keruntuhan-struktur-2024", judul: "Webinar PERTAPIN #2: Analisis Keruntuhan Struktur Bangunan Gedung", penerbit: "PERTAPIN (Perkumpulan Tenaga Ahli Profesional Indonesia)", tahun: "2024", kategori: "Seminar" },
  { file: "hari-air-dunia-2024", judul: "Seminar Hari Air Dunia 2024: Infrastruktur Air dan Krisis Iklim", penerbit: "HATHI & BBWS Ciliwung Cisadane, Kementerian PUPR", tahun: "2024", kategori: "Seminar" },
  { file: "pii-hukum-ruang-engineering-2024", judul: "Webinar Hukum & Ruang Engineering (5 poin PKB PII)", penerbit: "Komite Hukum & Advokasi dan LSKI · Persatuan Insinyur Indonesia (PII)", tahun: "2024", kategori: "Seminar" },
  { file: "ispi-malpraktik-supervisi-2024", judul: "Webinar Early Warning Potensi Malpraktik dalam Supervisi Konstruksi (5 poin PKB)", penerbit: "Ikatan Supervisi Nasional (ISPI)", tahun: "2024", kategori: "Seminar" },
  { file: "umy-kuliah-perdana-ppi-2024", judul: "Kuliah Perdana Program Profesi Insinyur", penerbit: "PSPPI Universitas Muhammadiyah Yogyakarta", tahun: "2024", kategori: "Seminar" },
  { file: "piranusa-cad-bim-2024", judul: "Webinar Penerapan CAD & BIM pada Sektor Pembangunan", penerbit: "Piranusa · Graphisoft · ZWCAD", tahun: "2024", kategori: "Seminar" },
  { file: "pii-faip-maret-2024", judul: "Sosialisasi Panduan Pengisian FAIP, Maret 2024 (5 poin PKB PII)", penerbit: "LSKI · Persatuan Insinyur Indonesia (PII)", tahun: "2024", kategori: "Seminar" },
  { file: "iatpi-biometalurgi-limbah-2024", judul: "Webinar Aplikasi Teknologi Biometalurgi untuk Pengolahan Limbah", penerbit: "IATPI · Kementerian PUPR", tahun: "2024", kategori: "Seminar" },
  { file: "poltek-pu-bedah-buku-keselamatan-2024", judul: "Bedah Buku: Manajemen Keselamatan Konstruksi", penerbit: "Politeknik Pekerjaan Umum Semarang", tahun: "2024", kategori: "Seminar" },
  { file: "pertapin-istilah-bahasa-inggris-2024", judul: "Webinar PERTAPIN #1: Istilah dan Singkatan Bahasa Inggris dalam Konstruksi Sipil", penerbit: "PERTAPIN (Perkumpulan Tenaga Ahli Profesional Indonesia)", tahun: "2024", kategori: "Seminar" },
  { file: "pii-uuk-series-2-2024", judul: "Webinar UU Keinsinyuran Series #2: PKB untuk Memelihara Kompetensi Insinyur Profesional (5 poin PKB PII)", penerbit: "BP-PKB · Persatuan Insinyur Indonesia (PII)", tahun: "2024", kategori: "Seminar" },
  { file: "umy-webinar-keinsinyuran-2024", judul: "Webinar Keinsinyuran dan Program Profesi Insinyur di Indonesia", penerbit: "PSPPI Universitas Muhammadiyah Yogyakarta", tahun: "2024", kategori: "Seminar" },
  { file: "p3s-semen-non-opc-2024", judul: "Seminar Best Practice Implementasi Semen Non-OPC pada Proyek Konstruksi (5 SKPK)", penerbit: "ASPEKNAS · HJKI · PAKTI · P3IM", tahun: "2024", kategori: "Seminar" },
  { file: "p3s-emaintenance-2024", judul: "Seminar Manajemen Konstruksi: Pengoptimalan E-Maintenance Bangunan Gedung dan Infrastruktur (5 SKPK)", penerbit: "GATAKI · PETAKINDO · PARABI · PASTALI", tahun: "2024", kategori: "Seminar" },
  { file: "pii-uuk-series-2023", judul: "Webinar UU Keinsinyuran Series: Mengapa, Siapa dan Bagaimana Praktik Keinsinyuran (5 poin PKB PII)", penerbit: "BP-PKB · Persatuan Insinyur Indonesia (PII)", tahun: "2023", kategori: "Seminar" },
  { file: "hatsindo-49-sig-2023", judul: "Seminar Series #49: Sistem Informasi Geografis (5 poin PKB)", penerbit: "HATSINDO · IAKI · SBUJAKON", tahun: "2023", kategori: "Seminar" },
  { file: "sipilpedia-value-engineering-2023", judul: "Webinar Teknik Sipil #88: Konsep dan Peran Value Engineering pada Proyek Konstruksi", penerbit: "Sipilpedia", tahun: "2023", kategori: "Seminar" },
  { file: "hatsindo-43-hukum-pembangunan-2023", judul: "Seminar Series #43: Aspek Hukum Pembangunan, Pemilihan Penyedia Jasa Konstruksi (5 poin PKB)", penerbit: "HATSINDO · IAKI · SBUJAKON", tahun: "2023", kategori: "Seminar" },
  { file: "hatsindo-42-biaya-konstruksi-2023", judul: "Seminar Series #42: Perkiraan Biaya Pekerjaan Konstruksi berdasarkan Permen PUPR No. 8 Tahun 2023 (5 poin PKB)", penerbit: "HATSINDO · IAKI · SBUJAKON", tahun: "2023", kategori: "Seminar" },
  { file: "hatsindo-41-tanah-gambut-2023", judul: "Seminar Series #41: Tantangan dan Solusi Konstruksi di Tanah Gambut (5 poin PKB)", penerbit: "HATSINDO · IAKI · SBUJAKON", tahun: "2023", kategori: "Seminar" },
  { file: "hatsindo-40-bangunan-hijau-2023", judul: "Seminar Series #40: Konsep Bangunan Hijau (5 poin PKB)", penerbit: "HATSINDO · IAKI · SBUJAKON", tahun: "2023", kategori: "Seminar" },
  { file: "hatsindo-39-total-station-civil3d-2023", judul: "Seminar Series #39: Pengukuran Total Station dan Penggambaran dengan Civil 3D (5 poin PKB)", penerbit: "HATSINDO · IAKI · SBUJAKON", tahun: "2023", kategori: "Seminar" },
  { file: "webinar-k3-zero-accident-2022", judul: "Webinar K3: Implementasi Budaya K3 untuk Mewujudkan Zero Accident", penerbit: "Himpunan Mahasiswa Teknik Kimia FT Universitas Lambung Mangkurat", tahun: "2022", kategori: "Seminar" },
  { file: "semnas-hms-ulm-2021", judul: "Seminar Nasional VIII: Strategi Inovatif Pengelolaan SDA dan Penanggulangan Banjir & Kekeringan", penerbit: "Himpunan Mahasiswa Sipil FT Universitas Lambung Mangkurat", tahun: "2021", kategori: "Seminar" },
  { file: "tips-public-speaking-2020", judul: "Webinar Nasional Tips Public Speaking & Emotional Management", penerbit: "Yayasan Arah Pemuda Indonesia", tahun: "2020", kategori: "Seminar" },
];

/**
 * Analitik pengunjung GoatCounter (tanpa cookie, tanpa data pribadi).
 * Isi dengan kode situs dari akun GoatCounter, misal "agungmotik"
 * untuk dasbor https://agungmotik.goatcounter.com. Kosongkan ("") untuk mematikan.
 */
export const goatcounterKode = "agungmotik";
