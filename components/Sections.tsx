"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profil, statistik, proyek, layanan, foto, pengalaman, pendidikan, sertifikat, penghargaan, software, dokumen } from "@/data/profil";

gsap.registerPlugin(ScrollTrigger);

const marquee = ["PONDASI", "KOLOM", "BALOK", "PELAT", "KUDA-KUDA", "RAB", "SNI", "STRUKTUR", "JALAN RAYA"];

export default function Sections() {
  const akar = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("Semua");
  const kategori = ["Semua", ...Array.from(new Set(dokumen.map((d) => d.kategori)))];

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".muncul").forEach((el) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      gsap.to(".marquee-isi", { xPercent: -50, duration: 25, ease: "none", repeat: -1 });

      // kartu proyek bergeser horizontal mengikuti scroll (desktop)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const jalur = document.querySelector<HTMLElement>(".jalur-proyek");
        if (!jalur) return;
        gsap.to(jalur, {
          x: () => -(jalur.scrollWidth - window.innerWidth + 96),
          ease: "none",
          scrollTrigger: {
            trigger: ".pin-proyek",
            start: "top top",
            end: () => "+=" + jalur.scrollWidth,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      // hitung naik untuk statistik numerik
      gsap.utils.toArray<HTMLElement>(".angka").forEach((el) => {
        const target = parseFloat(el.dataset.nilai || "");
        if (isNaN(target)) return;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = Math.round(obj.v) + (el.dataset.akhir || "")),
        });
      });
    },
    { scope: akar }
  );

  return (
    <div ref={akar} className="bg-[#f3efe8] text-[#14110f]">
      {/* MARQUEE */}
      <div className="overflow-hidden border-y-2 border-[#14110f] bg-[#ff5a1f] py-4">
        <div className="marquee-isi flex w-max gap-10 whitespace-nowrap font-display text-4xl md:text-6xl">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10">
              {m} <span className="text-[#14110f]/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* TENTANG */}
      <section id="tentang" className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-[1fr_1.4fr] md:px-12">
        <div className="muncul">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#ff5a1f]">Tentang saya</p>
          <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">{profil.nama}</h2>
          <p className="mt-4 text-sm uppercase tracking-widest opacity-60">{profil.lokasi}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={foto} alt={`Foto ${profil.nama}`} width={800} height={1000} className="mt-8 aspect-[4/5] w-full max-w-xs rounded-3xl border-2 border-[#14110f] object-cover" style={{ objectPosition: "50% 22%" }} />
        </div>
        <div className="muncul flex flex-col justify-end gap-8">
          <p className="text-2xl leading-snug md:text-3xl">{profil.ringkas}</p>
          <p className="text-sm opacity-60">Sertifikasi: {profil.sertifikasi}</p>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#14110f]/15 bg-[#14110f]/15 md:grid-cols-4">
            {statistik.map((st) => {
              const n = parseFloat(st.angka);
              return (
                <div key={st.label} className="bg-[#f3efe8] p-5">
                  <div
                    className="angka font-display text-4xl md:text-5xl"
                    data-nilai={isNaN(n) ? "" : n}
                    data-akhir={st.angka.replace(/^[\d.]+/, "")}
                  >
                    {st.angka}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider opacity-60">{st.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROYEK */}
      <section id="proyek" className="pin-proyek overflow-hidden bg-[#14110f] py-24 text-white md:flex md:h-screen md:flex-col md:justify-center md:py-0">
        <div className="mb-10 px-6 md:px-12">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[#ffd23f]">Portofolio</p>
          <h2 className="font-display text-6xl md:text-8xl">PROYEK TERPILIH</h2>
        </div>
        <div className="jalur-proyek flex flex-col gap-6 px-6 md:w-max md:flex-row md:px-12">
          {proyek.map((p, i) => (
            <article
              key={i}
              className="group relative flex h-[60vh] min-h-[380px] w-full flex-col justify-end overflow-hidden rounded-3xl border border-white/10 p-8 md:w-[38vw]"
              style={{
                background: p.gambar
                  ? `linear-gradient(to top, rgba(0,0,0,.85), rgba(0,0,0,.1)), url(${p.gambar}) center/cover`
                  : `linear-gradient(135deg, ${["#ff5a1f", "#ffd23f", "#3ddc97", "#6ea8ff"][i % 4]}22, #1d1915)`,
              }}
            >
              {!p.gambar && <div className="blueprint absolute inset-0 opacity-20" />}
              <span className="absolute right-8 top-6 font-display text-8xl opacity-10 transition-opacity group-hover:opacity-30">
                0{i + 1}
              </span>
              <div className="relative transition-transform duration-500 group-hover:-translate-y-2">
                <p className="text-xs uppercase tracking-widest text-[#ffd23f]">
                  {p.jenis} · {p.tahun}
                </p>
                <h3 className="mt-2 font-display text-4xl md:text-5xl">{p.judul}</h3>
                <p className="mt-3 max-w-sm text-sm opacity-70">{p.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PERJALANAN */}
      <section id="pengalaman" className="mx-auto max-w-7xl px-6 py-28 md:px-12">
        <p className="muncul mb-3 text-xs uppercase tracking-[0.4em] text-[#ff5a1f]">Pengalaman</p>
        <h2 className="muncul mb-14 font-display text-6xl md:text-8xl">PERJALANAN KARIER</h2>
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr]">
          <ol className="border-l-2 border-[#14110f]">
            {pengalaman.map((e) => (
              <li key={e.posisi} className="muncul relative pb-8 pl-8">
                <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-[#ff5a1f]" />
                <p className="text-xs uppercase tracking-widest opacity-60">{e.waktu} · {e.jenis}</p>
                <h3 className="mt-1 text-xl font-semibold">{e.posisi}</h3>
                <p className="text-sm opacity-70">{e.org}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-10">
            <div className="muncul">
              <h3 className="mb-3 font-display text-3xl">PENDIDIKAN</h3>
              <p className="font-semibold">{pendidikan.gelar}</p>
              <p className="text-sm opacity-70">{pendidikan.kampus} · {pendidikan.waktu}</p>
            </div>
            <div className="muncul">
              <h3 className="mb-3 font-display text-3xl">SERTIFIKASI</h3>
              {sertifikat.map((c) => (
                <div key={c.nama} className="mb-3">
                  <p className="font-semibold">{c.nama}</p>
                  <p className="text-sm opacity-70">Terbit {c.terbit} · berlaku s.d. {c.berlaku}</p>
                </div>
              ))}
            </div>
            <div className="muncul">
              <h3 className="mb-3 font-display text-3xl">PENGHARGAAN</h3>
              {penghargaan.map((a) => (
                <div key={a.judul} className="mb-3">
                  <p className="font-semibold">{a.judul}</p>
                  <p className="text-sm opacity-70">{a.penyelenggara} · {a.tahun}</p>
                </div>
              ))}
            </div>
            <div className="muncul">
              <h3 className="mb-3 font-display text-3xl">SOFTWARE</h3>
              <div className="flex flex-wrap gap-2">
                {software.map((sw) => (
                  <span key={sw} className="rounded-full border-2 border-[#14110f] px-4 py-1 text-sm font-semibold">{sw}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERTIFIKAT */}
      <section id="sertifikat" className="bg-[#14110f] px-6 py-28 text-[#f3efe8] md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="muncul mb-3 text-xs uppercase tracking-[0.4em] text-[#ffd23f]">Dokumen</p>
          <h2 className="muncul mb-8 font-display text-6xl md:text-8xl">SERTIFIKAT &amp; PIAGAM</h2>
          <div className="mb-10 flex flex-wrap gap-2">
            {kategori.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`rounded-full border-2 border-[#f3efe8] px-4 py-1 text-sm font-semibold transition-colors ${filter === k ? "bg-[#f3efe8] text-[#14110f]" : "hover:bg-[#f3efe8]/10"}`}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dokumen
              .filter((d) => filter === "Semua" || d.kategori === filter)
              .map((d) => (
                <a
                  key={d.file}
                  href={`/sertifikat/${d.file}.pdf`}
                  target="_blank"
                  rel="noopener"
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/5 transition-colors hover:border-[#ffd23f]"
                >
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-white/90 p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/sertifikat/${d.file}.jpg`} alt={d.judul} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col gap-1 p-5">
                    <p className="text-xs uppercase tracking-widest text-[#ffd23f]">{d.kategori}{d.tahun && ` · ${d.tahun}`}</p>
                    <h3 className="font-semibold leading-snug">{d.judul}</h3>
                    <p className="text-sm opacity-60">{d.penerbit}</p>
                    <p className="mt-auto pt-3 text-sm font-semibold opacity-80 group-hover:text-[#ffd23f]">Lihat PDF →</p>
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" className="mx-auto max-w-7xl px-6 py-28 md:px-12">
        <p className="muncul mb-3 text-xs uppercase tracking-[0.4em] text-[#ff5a1f]">Layanan</p>
        <h2 className="muncul mb-14 font-display text-6xl md:text-8xl">APA YANG SAYA KERJAKAN</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {layanan.map((l, i) => (
            <div
              key={l.judul}
              className="muncul group rounded-3xl border-2 border-[#14110f] p-8 transition-colors duration-300 hover:bg-[#14110f] hover:text-[#f3efe8]"
            >
              <div className="mb-10 font-display text-6xl text-[#ff5a1f]">0{i + 1}</div>
              <h3 className="font-display text-3xl">{l.judul}</h3>
              <p className="mt-3 text-sm opacity-70">{l.isi}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="bg-[#ff5a1f] px-6 py-28 text-[#14110f] md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="muncul mb-3 text-xs uppercase tracking-[0.4em]">Kontak</p>
          <h2 className="muncul font-display text-[16vw] leading-[0.85] md:text-[10vw]">MARI BANGUN<br />BERSAMA.</h2>
          <div className="muncul mt-12 flex flex-wrap gap-4">
            <a href={`mailto:${profil.email}`} className="rounded-full bg-[#14110f] px-8 py-4 font-semibold text-white hover:opacity-80">
              Email
            </a>
            <a href={`https://wa.me/${profil.whatsapp}`} target="_blank" rel="noopener" className="rounded-full border-2 border-[#14110f] px-8 py-4 font-semibold hover:bg-[#14110f] hover:text-white">
              WhatsApp
            </a>
            <a href={`https://instagram.com/${profil.instagram}`} target="_blank" rel="noopener" className="rounded-full border-2 border-[#14110f] px-8 py-4 font-semibold hover:bg-[#14110f] hover:text-white">
              Instagram @{profil.instagram}
            </a>
            <a href={profil.linkedin} target="_blank" rel="noopener" className="rounded-full border-2 border-[#14110f] px-8 py-4 font-semibold hover:bg-[#14110f] hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="flex flex-col justify-between gap-2 bg-[#14110f] px-6 py-6 text-xs text-white/50 md:flex-row md:px-12">
        <span>© {new Date().getFullYear()} {profil.nama}. Semua hak dilindungi.</span>
        <span>Dibuat dengan Next.js, Tailwind CSS, GSAP, dan Three.js.</span>
      </footer>
    </div>
  );
}
