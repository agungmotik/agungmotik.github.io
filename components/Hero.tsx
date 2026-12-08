"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profil, slides } from "@/data/profil";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const DURASI = 6000;

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const akar = useRef<HTMLElement>(null);
  const judulRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const tirai = useRef<HTMLDivElement>(null);
  const progres = useRef<HTMLDivElement>(null);
  const s = slides[idx];

  const ke = useCallback((n: number) => setIdx((n + slides.length) % slides.length), []);

  // animasi masuk saat pertama dimuat
  useGSAP(
    () => {
      gsap.from(".hero-nav > *", { y: -30, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", delay: 0.2 });
      gsap.from(".hero-bawah > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out", delay: 0.6 });
    },
    { scope: akar }
  );

  // animasi tiap ganti slide
  useGSAP(
    () => {
      const huruf = judulRef.current?.querySelectorAll(".huruf");
      const tl = gsap.timeline();
      tl.fromTo(tirai.current, { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 0.35, ease: "power2.in" })
        .set(tirai.current, { transformOrigin: "right" })
        .to(tirai.current, { scaleX: 0, duration: 0.45, ease: "power2.out" });
      if (huruf)
        tl.fromTo(
          huruf,
          { yPercent: 120, rotate: 8, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.04, duration: 0.9, ease: "expo.out" },
          0.35
        );
      tl.fromTo(subRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.7);
      gsap.to(akar.current, { backgroundColor: s.latar, duration: 1 });
      gsap.fromTo(progres.current, { scaleX: 0 }, { scaleX: 1, duration: DURASI / 1000, ease: "none" });
    },
    { dependencies: [idx], scope: akar }
  );

  // putar otomatis
  useEffect(() => {
    const t = setTimeout(() => ke(idx + 1), DURASI);
    return () => clearTimeout(t);
  }, [idx, ke]);

  // navigasi keyboard
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") ke(idx + 1);
      if (e.key === "ArrowLeft") ke(idx - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [idx, ke]);

  return (
    <section ref={akar} className="relative h-[100svh] w-full overflow-hidden text-white" style={{ backgroundColor: slides[0].latar }}>
      {/* grid gambar kerja */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] blueprint" />

      {/* angka raksasa di belakang */}
      <div className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-display text-[38vw] leading-none opacity-[0.05]">
        {s.kode}
      </div>

      <Scene3D model={s.model} warna={s.warna} />

      {/* navigasi */}
      <nav className="hero-nav absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-12">
        <a href="#" className="font-display text-xl tracking-wider">
          AGUNG<span style={{ color: s.warna }}>.</span>MOTIK
        </a>
        <div className="hidden gap-8 text-sm uppercase tracking-widest md:flex">
          <a href="#tentang" className="hover:opacity-60">Tentang</a>
          <a href="#pengalaman" className="hover:opacity-60">Pengalaman</a>
          <a href="#proyek" className="hover:opacity-60">Proyek</a>
          <a href="#sertifikat" className="hover:opacity-60">Sertifikat</a>
          <a href="#layanan" className="hover:opacity-60">Layanan</a>
          <a href="#kontak" className="hover:opacity-60">Kontak</a>
        </div>
        <a
          href="#kontak"
          className="rounded-full px-5 py-2 text-sm font-semibold text-black transition-colors"
          style={{ backgroundColor: s.warna }}
        >
          Hubungi
        </a>
      </nav>

      {/* judul */}
      <div className="pointer-events-none absolute inset-x-0 bottom-36 z-10 px-6 md:bottom-40 md:px-12">
        <p className="mb-3 text-xs uppercase tracking-[0.4em] opacity-70">
          {s.kode} / 0{slides.length} — {profil.peran}
        </p>
        <h1 ref={judulRef} key={idx} className="font-display text-[19vw] leading-[0.85] md:text-[13vw]" style={{ color: s.warna }}>
          {s.judul.split("").map((h, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span className="huruf inline-block">{h}</span>
            </span>
          ))}
        </h1>
        <p ref={subRef} className="mt-4 max-w-md text-base opacity-80 md:text-lg">
          {s.sub}
        </p>
      </div>

      {/* kontrol bawah */}
      <div className="hero-bawah absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-6 px-6 pb-8 md:px-12">
        <div className="flex gap-3">
          {slides.map((sl, i) => (
            <button
              key={sl.kode}
              onClick={() => ke(i)}
              aria-label={`Slide ${sl.judul}`}
              className="group flex flex-col items-start gap-2 text-left"
            >
              <span className="relative block h-[3px] w-14 overflow-hidden bg-white/20 md:w-24">
                {i === idx && (
                  <span ref={progres} className="absolute inset-0 origin-left" style={{ backgroundColor: s.warna }} />
                )}
                {i < idx && <span className="absolute inset-0 bg-white/60" />}
              </span>
              <span className={`text-[10px] uppercase tracking-widest ${i === idx ? "opacity-100" : "opacity-40"} group-hover:opacity-100`}>
                {sl.kode} {sl.judul}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => ke(idx - 1)} aria-label="Sebelumnya" className="grid h-12 w-12 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-black">
            ←
          </button>
          <button onClick={() => ke(idx + 1)} aria-label="Berikutnya" className="grid h-12 w-12 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-black">
            →
          </button>
        </div>
      </div>

      {/* tirai transisi */}
      <div ref={tirai} className="pointer-events-none absolute inset-0 z-30 scale-x-0" style={{ backgroundColor: s.warna }} />
    </section>
  );
}
