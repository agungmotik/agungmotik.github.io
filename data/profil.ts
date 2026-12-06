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
