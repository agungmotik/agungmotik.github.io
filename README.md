# Portofolio — Agung Motik Pratikno Pribadi, S.T.

Website portofolio pribadi (Civil Engineer) dengan animasi 3D: Next.js (static export), Tailwind CSS, GSAP, dan Three.js.

**Live:** https://agungmotik.github.io/

## Mengubah isi
Semua konten ada di `data/profil.ts`. Edit lewat GitHub, klik **Commit**, dan website otomatis dibangun ulang dan terbit dalam 1–2 menit (lihat tab **Actions**).

## Struktur
```
data/profil.ts           data profil, statistik, proyek, layanan
app/                     halaman, tata letak, gaya global
components/              Hero (slide 3D), Scene3D (model Three.js), Sections
public/                  file statis (foto, .nojekyll)
.github/workflows/       build & deploy otomatis ke GitHub Pages
```

## Menjalankan di komputer
```
npm install
npm run dev      # pratinjau di http://localhost:3000
npm run build    # hasil statis di folder out/
```
