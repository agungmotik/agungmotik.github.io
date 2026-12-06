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
  sertifikasi: "SKK Manajer Lapangan Pelaksana Pekerjaan Gedung (2024) · SKK Pelaksana Pemeliharaan Jalan (2023)",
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
  { angka: "2", label: "SKK konstruksi" },
  { angka: "3", label: "Penghargaan lomba" },
  { angka: "4", label: "Software teknik" },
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
  { nama: "SKK Manajer Lapangan Pelaksana Pekerjaan Gedung", terbit: "25 Sep 2024", berlaku: "2029" },
  { nama: "SKK Pelaksana Pemeliharaan Jalan", terbit: "14 Agu 2023", berlaku: "2028" },
];

export const penghargaan = [
  { judul: "Juara 1 — Lomba Nasional Estimasi Biaya Proyek", penyelenggara: "Universitas Lambung Mangkurat", tahun: "2022" },
  { judul: "Finalis — Lomba Estimasi Biaya Proyek", penyelenggara: "Universitas Lambung Mangkurat", tahun: "2021" },
  { judul: "Finalis — Lomba Gambar Teknik", penyelenggara: "Politeknik Negeri Malang", tahun: "2021" },
];

export const software = ["AutoCAD", "SketchUp", "SAP2000", "Microsoft Office"];
