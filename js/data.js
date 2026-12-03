/* ==========================================================================
   DATA PORTOFOLIO — Agung Motik Pratikno Pribadi, S.T.
   --------------------------------------------------------------------------
   Semua isi website diambil dari file ini. Ubah teks di sini, simpan, lalu
   muat ulang browser. Tidak perlu menyentuh HTML/CSS/JS lainnya.

   Format tanggal : "YYYY-MM-DD" (tanggal lengkap) atau "YYYY" (tahun saja).
   Catatan        : kolom "summary" & "details" pada pengalaman/penghargaan
                    adalah DRAF uraian tugas yang umum untuk posisi tersebut.
                    Silakan sesuaikan dengan pekerjaan Anda yang sebenarnya.
   ========================================================================== */

const PORTFOLIO = {
  /* ---------------------------------------------------------------------
     PROFIL / HERO
     --------------------------------------------------------------------- */
  profile: {
    name: "Agung Motik Pratikno Pribadi, S.T.",
    shortName: "Agung Motik",
    initials: "AMP",
    // Nama besar di hero, dipecah per baris. Bagian di dalam [ ] diberi warna aksen.
    heroLines: ["Agung Motik", "Pratikno", "Pribadi, [S.T.]"],
    focus: "Civil Focus",
    title: "Civil Engineer",
    degree: "Sarjana Teknik Sipil",
    summary:
      "Profesional berpengalaman dalam bidang konstruksi, khususnya bangunan dan jalan raya, dengan kemampuan memotivasi dan mengarahkan tim untuk mencapai tujuan yang telah ditetapkan.",
    specialties: ["Bangunan Gedung", "Jalan Raya", "Pengawasan", "Estimasi Biaya"],
    city: "Banjarbaru, Kalimantan Selatan",

    // FOTO PROFIL: simpan foto Anda sebagai assets/foto-profil.jpg
    // (rasio potret 4:5 disarankan, mis. 800 x 1000 px).
    // Selama file itu belum ada, placeholder di bawah yang akan tampil.
    photo: "assets/foto-profil.jpg",
    photoPlaceholder: "assets/foto-profil-placeholder.svg",
    // Pengaturan potongan foto di bingkai:
    // photoPosition = titik fokus "X% Y%" (Y lebih besar = foto bergeser ke atas)
    // photoZoom     = perbesaran (1 = normal, 1.3 = lebih dekat)
    photoPosition: "50% 22%",
    photoZoom: 1.3,
  },

  /* ---------------------------------------------------------------------
     KONTAK & MEDIA SOSIAL
     --------------------------------------------------------------------- */
  contact: {
    // Alamat sengaja diringkas ke tingkat kota karena website ini publik.
    address: "Banjarbaru, Kalimantan Selatan",
    channels: [
      {
        id: "whatsapp",
        label: "WhatsApp",
        code: "WA",
        value: "+62 819-9807-7751",
        copy: "+6281998077751",
        url: "https://wa.me/6281998077751",
        action: "Chat via WhatsApp",
        note: "Cara tercepat untuk menghubungi saya.",
      },
      {
        id: "phone",
        label: "Telepon",
        code: "TEL",
        value: "+62 819-9807-7751",
        copy: "+6281998077751",
        url: "tel:+6281998077751",
        action: "Telepon Sekarang",
        note: "Nomor yang sama dengan WhatsApp.",
      },
      {
        id: "email",
        label: "E-mail",
        code: "@",
        value: "agungmotik24@gmail.com",
        copy: "agungmotik24@gmail.com",
        url: "mailto:agungmotik24@gmail.com",
        action: "Kirim E-mail",
        note: "Untuk penawaran kerja, kerja sama, atau pengiriman dokumen.",
      },
      {
        id: "instagram",
        label: "Instagram",
        code: "IG",
        value: "@agungmotik",
        copy: "@agungmotik",
        url: "https://www.instagram.com/agungmotik/",
        action: "Buka Instagram",
        note: "Dokumentasi kegiatan dan keseharian.",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        code: "IN",
        value: "Agung Motik Pratikno Pribadi, S.T",
        copy: "Agung Motik Pratikno Pribadi, S.T",
        // Ganti dengan URL profil LinkedIn Anda, mis. "https://www.linkedin.com/in/username/"
        url: "https://www.linkedin.com/search/results/all/?keywords=Agung%20Motik%20Pratikno%20Pribadi",
        action: "Buka LinkedIn",
        note: "Profil profesional dan riwayat karier.",
      },
      {
        id: "address",
        label: "Domisili",
        code: "LOC",
        value: "Banjarbaru, Kalimantan Selatan",
        copy: "Banjarbaru, Kalimantan Selatan",
        url: "https://www.google.com/maps/search/?api=1&query=Banjarbaru+Kalimantan+Selatan",
        action: "Buka di Google Maps",
        note: "Berdomisili di Kota Banjarbaru, Kalimantan Selatan, dan siap ditempatkan di berbagai lokasi proyek.",
      },
    ],
  },

  /* ---------------------------------------------------------------------
     PENGALAMAN
     category: "Profesional" | "Proyek" | "Organisasi"
     Urutan tampil otomatis: terbaru di atas.
     --------------------------------------------------------------------- */
  experience: [
    {
      title: "Manajer Pelaksana Bangunan",
      org: "CV. Naufal Libra Jaya",
      category: "Profesional",
      start: "2025-08-04",
      end: "2025-12-31",
      location: "",
      summary:
        "Memimpin pelaksanaan pekerjaan bangunan di lapangan dan mengarahkan tim agar pekerjaan selesai sesuai jadwal, mutu, dan anggaran.",
      details: [
        "Menyusun rencana kerja, jadwal pelaksanaan, dan metode kerja",
        "Mengoordinasikan mandor, tenaga kerja, dan pemasok material",
        "Memantau progres, mutu pekerjaan, serta penerapan K3 di lapangan",
        "Menyusun laporan kemajuan pekerjaan untuk pemilik proyek",
      ],
      tags: ["Manajemen Lapangan", "Gedung", "K3"],
    },
    {
      title: "Drafter",
      org: "CV Neo TC",
      category: "Profesional",
      start: "2025-02-12",
      end: "2025-05-31",
      location: "",
      summary:
        "Menyusun gambar teknik dan gambar kerja sebagai acuan pelaksanaan pekerjaan konstruksi.",
      details: [
        "Membuat gambar kerja arsitektur dan struktur dengan AutoCAD",
        "Menyiapkan gambar detail dan potongan sesuai arahan engineer",
        "Melakukan revisi gambar berdasarkan hasil koordinasi teknis",
      ],
      tags: ["AutoCAD", "Gambar Kerja", "Detailing"],
    },
    {
      title: "Pengawas Lapangan",
      org: "CV. Naufal Libra Jaya",
      category: "Profesional",
      start: "2024-06-02",
      end: "2024-12-31",
      location: "",
      summary:
        "Mengawasi pelaksanaan pekerjaan di lapangan agar sesuai gambar kerja, spesifikasi teknis, dan jadwal.",
      details: [
        "Memeriksa kesesuaian pekerjaan dengan gambar dan spesifikasi",
        "Mengendalikan mutu material dan volume pekerjaan",
        "Membuat dokumentasi serta laporan harian dan mingguan",
        "Berkoordinasi dengan pelaksana, konsultan, dan pemilik proyek",
      ],
      tags: ["Pengawasan", "Quality Control", "Pelaporan"],
    },
    {
      title: "Staff Pengadaan Sarana dan Prasarana",
      org: "Dinas PUPR Kota Banjarbaru — Bidang SDA",
      category: "Profesional",
      start: "2024-03-01",
      end: "2024-05-31",
      location: "Kota Banjarbaru",
      summary:
        "Mendukung proses pengadaan sarana dan prasarana pada Bidang Sumber Daya Air (SDA).",
      details: [
        "Membantu penyusunan dan administrasi dokumen pengadaan",
        "Menyiapkan data teknis pendukung kegiatan bidang SDA",
        "Berkoordinasi dengan tim teknis dan penyedia jasa",
      ],
      tags: ["Pengadaan", "Sumber Daya Air", "Pemerintahan"],
    },
    {
      title: "Tim MK Pengawasan Bangunan Lapas Kelas III Batulicin",
      org: "Manajemen Konstruksi — Lapas Kelas III Batulicin",
      category: "Proyek",
      start: "2023-03-11",
      end: "2023-12-31",
      location: "Batulicin, Kalimantan Selatan",
      summary:
        "Tergabung dalam tim Manajemen Konstruksi (MK) yang mengawasi pembangunan gedung Lembaga Pemasyarakatan Kelas III Batulicin.",
      details: [
        "Mengawasi mutu, waktu, dan biaya pelaksanaan pekerjaan",
        "Memeriksa kesesuaian pekerjaan dengan dokumen kontrak",
        "Menyusun laporan pengawasan dan mengikuti rapat koordinasi",
      ],
      tags: ["Manajemen Konstruksi", "Gedung Pemerintah", "Pengawasan"],
    },
    {
      title: "Tim Penyusun ASB & HSPK Kabupaten Banjar",
      org: "Pemerintah Kabupaten Banjar",
      category: "Proyek",
      start: "2022",
      end: "2023",
      location: "Kabupaten Banjar",
      summary:
        "Menyusun Analisis Standar Belanja (ASB) dan Harga Satuan Pokok Kegiatan (HSPK) sebagai acuan penganggaran daerah.",
      details: [
        "Mengumpulkan dan mengolah data harga di lapangan",
        "Menyusun analisis harga satuan pokok kegiatan",
        "Menyusun dokumen standar belanja untuk acuan anggaran",
      ],
      tags: ["ASB", "HSPK", "Penganggaran"],
    },
    {
      title: "Tim Penyusun RAB Mesjid At-Taqwa",
      org: "Mesjid At-Taqwa Karang Anyar III, Banjarbaru",
      category: "Proyek",
      start: "2022",
      end: "2022",
      location: "Banjarbaru",
      summary:
        "Menyusun Rencana Anggaran Biaya (RAB) pembangunan Mesjid At-Taqwa Karang Anyar III.",
      details: [
        "Menghitung volume pekerjaan berdasarkan gambar",
        "Menyusun analisa harga satuan pekerjaan",
        "Menyusun dokumen RAB dan rekapitulasi biaya",
      ],
      tags: ["RAB", "Estimasi Biaya", "Bangunan Ibadah"],
    },
    {
      title: "Instruktur Laboratorium Komputasi",
      org: "Fakultas Teknik, Universitas Lambung Mangkurat",
      category: "Organisasi",
      start: "2021",
      end: "2023",
      location: "Banjarbaru",
      summary:
        "Membimbing mahasiswa dalam praktikum perangkat lunak di Laboratorium Komputasi Fakultas Teknik.",
      details: [
        "Mendampingi dan memberi asistensi praktikum perangkat lunak teknik",
        "Menyiapkan materi serta mengevaluasi tugas praktikum",
        "Membantu pengelolaan kegiatan laboratorium",
      ],
      tags: ["Mengajar", "Software Teknik", "Laboratorium"],
    },
    {
      title: "Tim Penyusun SSH & AHSP Kota Banjarbaru",
      org: "Pemerintah Kota Banjarbaru",
      category: "Proyek",
      start: "2021",
      end: "2023",
      location: "Kota Banjarbaru",
      summary:
        "Menyusun Standar Satuan Harga (SSH) dan Analisa Harga Satuan Pekerjaan (AHSP) untuk Kota Banjarbaru.",
      details: [
        "Melakukan survei harga material, upah, dan peralatan",
        "Menyusun koefisien dan analisa harga satuan pekerjaan",
        "Menyusun dokumen standar harga sebagai acuan pengadaan",
      ],
      tags: ["SSH", "AHSP", "Survei Harga"],
    },
    {
      title: "Anggota Pengurus Badan Eksekutif Mahasiswa (BEM)",
      org: "Universitas Lambung Mangkurat",
      category: "Organisasi",
      start: "2021",
      end: "2022",
      location: "",
      summary:
        "Menjadi pengurus BEM dan terlibat dalam perencanaan serta pelaksanaan program kerja organisasi.",
      details: [
        "Merencanakan dan melaksanakan program kerja organisasi",
        "Berkoordinasi lintas divisi dan dengan pihak kampus",
        "Melatih kepemimpinan, komunikasi, dan kerja sama tim",
      ],
      tags: ["Kepemimpinan", "Organisasi", "Kerja Tim"],
    },
  ],

  /* ---------------------------------------------------------------------
     PENDIDIKAN
     --------------------------------------------------------------------- */
  education: [
    {
      degree: "S1 — Sarjana Teknik (S.T.)",
      major: "Teknik Sipil",
      school: "Universitas Lambung Mangkurat",
      start: "2019",
      end: "2023",
      location: "Kalimantan Selatan",
      summary:
        "Menempuh pendidikan Sarjana Teknik Sipil dengan keterlibatan aktif di laboratorium, organisasi kemahasiswaan, dan kompetisi teknik tingkat nasional.",
      details: [
        "Instruktur Laboratorium Komputasi Fakultas Teknik (2021–2023)",
        "Pengurus Badan Eksekutif Mahasiswa (2021–2022)",
        "Juara 1 Lomba Nasional Estimasi Biaya Proyek (2022)",
      ],
    },
  ],

  /* ---------------------------------------------------------------------
     SERTIFIKASI
     --------------------------------------------------------------------- */
  certifications: [
    {
      title: "SKK Pelaksana Pemeliharaan Jalan",
      short: "Pemeliharaan Jalan",
      issuer: "Sertifikat Kompetensi Kerja (SKK) Konstruksi",
      issued: "2023-08-14",
      expires: "2028",
      number: "", // isi nomor sertifikat bila ingin ditampilkan
      summary:
        "Sertifikat kompetensi untuk melaksanakan pekerjaan pemeliharaan jalan sesuai standar teknis bidang jalan raya.",
    },
    {
      title: "SKK Manajer Lapangan Pelaksana Pekerjaan Gedung",
      short: "Manajer Lapangan Gedung",
      issuer: "Sertifikat Kompetensi Kerja (SKK) Konstruksi",
      issued: "2024-09-25",
      expires: "2029",
      number: "",
      summary:
        "Sertifikat kompetensi untuk mengelola dan memimpin pelaksanaan pekerjaan gedung di lapangan.",
    },
  ],

  /* ---------------------------------------------------------------------
     PENGHARGAAN
     --------------------------------------------------------------------- */
  awards: [
    {
      title: "Lomba Nasional Estimasi Biaya Proyek",
      rank: "Juara 1",
      highlight: true,
      organizer: "Universitas Lambung Mangkurat",
      year: "2022",
      summary:
        "Meraih juara pertama dalam kompetisi nasional penyusunan estimasi biaya proyek konstruksi.",
    },
    {
      title: "Lomba Estimasi Biaya Proyek",
      rank: "Finalis",
      organizer: "Universitas Lambung Mangkurat",
      year: "2021",
      summary:
        "Lolos ke babak final kompetisi penyusunan estimasi biaya proyek konstruksi.",
    },
    {
      title: "Lomba Gambar Teknik",
      rank: "Finalis",
      organizer: "Politeknik Negeri Malang",
      year: "2021",
      summary: "Lolos ke babak final kompetisi gambar teknik tingkat nasional.",
    },
  ],

  /* ---------------------------------------------------------------------
     KEAHLIAN
     --------------------------------------------------------------------- */
  software: [
    {
      name: "AutoCAD",
      code: "CAD",
      summary: "Perangkat lunak gambar teknik 2D/3D.",
      uses: ["Gambar kerja arsitektur & struktur", "Gambar detail dan potongan", "Gambar as-built"],
    },
    {
      name: "SketchUp",
      code: "SKP",
      summary: "Perangkat lunak pemodelan 3D.",
      uses: ["Visualisasi desain bangunan", "Model 3D untuk presentasi", "Studi bentuk dan massa bangunan"],
    },
    {
      name: "SAP2000",
      code: "SAP",
      summary: "Perangkat lunak analisis dan desain struktur.",
      uses: ["Pemodelan struktur rangka", "Analisis gaya dalam dan pembebanan", "Pengecekan kapasitas elemen struktur"],
    },
    {
      name: "Microsoft Office",
      code: "MSO",
      summary: "Word, Excel, dan PowerPoint untuk dokumen proyek.",
      uses: ["Perhitungan RAB & analisa harga satuan (Excel)", "Laporan proyek dan administrasi (Word)", "Presentasi teknis (PowerPoint)"],
    },
  ],

  softSkills: [
    {
      name: "Kerja Sama Tim",
      code: "01",
      summary: "Bekerja efektif bersama tim lintas disiplin untuk mencapai target proyek.",
      uses: ["Koordinasi tim pelaksana di lapangan", "Kolaborasi dalam tim penyusun dan tim MK"],
    },
    {
      name: "Komunikasi Efektif",
      code: "02",
      summary: "Menyampaikan informasi teknis secara jelas kepada tim, klien, dan pemangku kepentingan.",
      uses: ["Rapat koordinasi dan pelaporan proyek", "Membimbing mahasiswa sebagai instruktur"],
    },
    {
      name: "Analisis & Pemecahan Masalah",
      code: "03",
      summary: "Mengidentifikasi kendala di lapangan dan menemukan solusi yang tepat dan efisien.",
      uses: ["Pengendalian mutu dan progres pekerjaan", "Analisa harga dan estimasi biaya"],
    },
  ],
};
