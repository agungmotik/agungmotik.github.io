"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

type ModelName = "gedung" | "rangka" | "rumah";

// Batang (balok/kolom) dari titik a ke titik b
function batang(a: THREE.Vector3, b: THREE.Vector3, tebal: number, mat: THREE.Material) {
  const panjang = a.distanceTo(b);
  const geo = new THREE.BoxGeometry(tebal, panjang, tebal);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}

function buatGedung(aksen: THREE.Material, beton: THREE.Material, kaca: THREE.Material) {
  const g = new THREE.Group();
  const lantai = 6, nx = 3, nz = 2, bentang = 1.1, tinggi = 0.8;
  const ox = (nx * bentang) / 2, oz = (nz * bentang) / 2;
  for (let l = 0; l <= lantai; l++) {
    const y = l * tinggi;
    // pelat
    if (l > 0) {
      const pelat = new THREE.Mesh(new THREE.BoxGeometry(nx * bentang + 0.3, 0.07, nz * bentang + 0.3), beton);
      pelat.position.set(0, y, 0);
      g.add(pelat);
    }
    for (let i = 0; i <= nx; i++)
      for (let k = 0; k <= nz; k++) {
        const x = i * bentang - ox, z = k * bentang - oz;
        if (l < lantai) g.add(batang(new THREE.Vector3(x, y, z), new THREE.Vector3(x, y + tinggi, z), 0.09, aksen));
      }
  }
  // dinding kaca sebagian (efek "sedang dibangun")
  for (let l = 0; l < 3; l++) {
    const kc = new THREE.Mesh(new THREE.BoxGeometry(nx * bentang, tinggi - 0.08, 0.02), kaca);
    kc.position.set(0, l * tinggi + tinggi / 2, oz);
    g.add(kc);
  }
  g.position.y = -(lantai * tinggi) / 2;
  return g;
}

function buatRangka(aksen: THREE.Material, beton: THREE.Material) {
  const g = new THREE.Group();
  const seg = 8, p = 0.75, h = 1.0, lebar = 1.2;
  const ox = (seg * p) / 2;
  for (const z of [-lebar / 2, lebar / 2]) {
    for (let i = 0; i < seg; i++) {
      const x0 = i * p - ox, x1 = (i + 1) * p - ox;
      g.add(batang(new THREE.Vector3(x0, 0, z), new THREE.Vector3(x1, 0, z), 0.08, aksen)); // batang bawah
      if (i > 0 && i < seg - 1)
        g.add(batang(new THREE.Vector3(x0, h, z), new THREE.Vector3(x1, h, z), 0.08, aksen)); // batang atas
      // diagonal pola Warren
      const naik = i % 2 === 0;
      const a = new THREE.Vector3(x0, naik ? 0 : h, z), b = new THREE.Vector3(x1, naik ? h : 0, z);
      if (i === 0) a.set(x0, 0, z);
      if (i === seg - 1) b.set(x1, 0, z);
      g.add(batang(a, b, 0.06, aksen));
      if (i > 0) g.add(batang(new THREE.Vector3(x0, 0, z), new THREE.Vector3(x0, h, z), 0.04, aksen));
    }
  }
  // gelagar melintang + lantai kendaraan
  for (let i = 0; i <= seg; i++) {
    const x = i * p - ox;
    g.add(batang(new THREE.Vector3(x, 0, -lebar / 2), new THREE.Vector3(x, 0, lebar / 2), 0.05, aksen));
  }
  const dek = new THREE.Mesh(new THREE.BoxGeometry(seg * p, 0.06, lebar), beton);
  dek.position.y = -0.05;
  g.add(dek);
  // pilar
  for (const x of [-ox, ox]) {
    const pilar = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.6, lebar + 0.2), beton);
    pilar.position.set(x, -0.85, 0);
    g.add(pilar);
  }
  g.position.y = 0.1;
  return g;
}

function buatRumah(aksen: THREE.Material, beton: THREE.Material, kaca: THREE.Material) {
  const g = new THREE.Group();
  const L = 3, W = 2.2, H = 1.4;
  const badan = new THREE.Mesh(new THREE.BoxGeometry(L, H, W), beton);
  badan.position.y = H / 2;
  g.add(badan);
  // atap pelana (kuda-kuda)
  const atapTinggi = 1.0;
  for (let i = 0; i <= 4; i++) {
    const x = -L / 2 + (i * L) / 4;
    const kiri = new THREE.Vector3(x, H, -W / 2 - 0.2), puncak = new THREE.Vector3(x, H + atapTinggi, 0), kanan = new THREE.Vector3(x, H, W / 2 + 0.2);
    g.add(batang(kiri, puncak, 0.07, aksen));
    g.add(batang(puncak, kanan, 0.07, aksen));
    g.add(batang(kiri, kanan, 0.05, aksen));
  }
  g.add(batang(new THREE.Vector3(-L / 2, H + atapTinggi, 0), new THREE.Vector3(L / 2, H + atapTinggi, 0), 0.07, aksen));
  // jendela & pintu
  const pintu = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.03), kaca);
  pintu.position.set(0, 0.45, W / 2 + 0.01);
  g.add(pintu);
  for (const x of [-0.95, 0.95]) {
    const j = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.03), kaca);
    j.position.set(x, 0.85, W / 2 + 0.01);
    g.add(j);
  }
  // pondasi
  const pondasi = new THREE.Mesh(new THREE.BoxGeometry(L + 0.3, 0.15, W + 0.3), aksen);
  pondasi.position.y = -0.07;
  g.add(pondasi);
  g.position.y = -1.1;
  return g;
}

export default function Scene3D({ model, warna }: { model: ModelName; warna: string }) {
  const wadah = useRef<HTMLDivElement>(null);
  const api = useRef<{ tampil: (m: ModelName, w: string) => void } | null>(null);

  useEffect(() => {
    const el = wadah.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const kamera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    kamera.position.set(6, 3.5, 9);
    kamera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const matahari = new THREE.DirectionalLight(0xffffff, 2.2);
    matahari.position.set(5, 8, 6);
    scene.add(matahari);
    const balik = new THREE.DirectionalLight(0xffffff, 0.6);
    balik.position.set(-6, 2, -4);
    scene.add(balik);

    const aksen = new THREE.MeshStandardMaterial({ color: warna, metalness: 0.4, roughness: 0.35 });
    const beton = new THREE.MeshStandardMaterial({ color: 0xd9d4cc, roughness: 0.9 });
    const kaca = new THREE.MeshStandardMaterial({ color: 0x9fd3ff, transparent: true, opacity: 0.35, metalness: 0.9, roughness: 0.05 });

    const models: Record<ModelName, THREE.Group> = {
      gedung: buatGedung(aksen, beton, kaca),
      rangka: buatRangka(aksen, beton),
      rumah: buatRumah(aksen, beton, kaca),
    };
    const poros = new THREE.Group();
    scene.add(poros);
    (Object.keys(models) as ModelName[]).forEach((k) => {
      models[k].scale.setScalar(k === model ? 1 : 0.0001);
      models[k].visible = k === model;
      poros.add(models[k]);
    });
    let aktif: ModelName = model;

    api.current = {
      tampil(m, w) {
        if (m === aktif) return;
        const lama = models[aktif], baru = models[m];
        aktif = m;
        gsap.to(lama.scale, { x: 0.0001, y: 0.0001, z: 0.0001, duration: 0.6, ease: "power3.in", onComplete: () => { lama.visible = false; } });
        baru.visible = true;
        gsap.fromTo(baru.scale, { x: 0.0001, y: 0.0001, z: 0.0001 }, { x: 1, y: 1, z: 1, duration: 1.1, delay: 0.45, ease: "elastic.out(1, 0.6)" });
        gsap.fromTo(poros.rotation, { y: poros.rotation.y }, { y: poros.rotation.y + Math.PI, duration: 1.6, ease: "power3.inOut" });
        const c = new THREE.Color(w);
        gsap.to(aksen.color, { r: c.r, g: c.g, b: c.b, duration: 1 });
      },
    };

    let hp = false, dasarY = 0;
    const ukur = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      kamera.aspect = w / h;
      hp = w < 768;
      kamera.position.z = hp ? 19 : 12;
      poros.position.x = hp ? 0 : 1.8;
      dasarY = hp ? 1.2 : 0.3;
      kamera.updateProjectionMatrix();
    };
    ukur();
    window.addEventListener("resize", ukur);

    const mouse = { x: 0, y: 0 };
    const gerak = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", gerak);

    let id = 0;
    const mulai = performance.now();
    const loop = () => {
      const t = (performance.now() - mulai) / 1000;
      poros.rotation.y += 0.003;
      poros.rotation.x += (mouse.y * 0.15 - poros.rotation.x) * 0.05;
      poros.position.y = dasarY + Math.sin(t * 1.2) * 0.12;
      kamera.position.x += (6 + mouse.x * 1.2 - kamera.position.x) * 0.05;
      kamera.lookAt(hp ? 0 : 1.2, 0, 0);
      renderer.render(scene, kamera);
      id = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", ukur);
      window.removeEventListener("pointermove", gerak);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    api.current?.tampil(model, warna);
  }, [model, warna]);

  return <div ref={wadah} className="absolute inset-0" aria-hidden />;
}
