/* ==========================================================================
   main.js — merender data dari js/data.js dan menangani semua interaksi.
   Untuk mengganti isi website, cukup edit js/data.js.
   ========================================================================== */
(() => {
  "use strict";

  const D = PORTFOLIO; // didefinisikan di js/data.js
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /** Pembuat elemen: el("div", { class: "x", onclick: fn }, "teks", anakEl, [array]) */
  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "style") n.style.cssText = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat(Infinity)) {
      if (c == null || c === false || c === "") continue;
      n.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return n;
  }

  /* ------------------------------------------------------------------
     Tanggal (format Indonesia)
     ------------------------------------------------------------------ */
  const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const BLN = BULAN.map((b) => b.slice(0, 3));

  function parseDate(s) {
    const [y, m, d] = String(s).split("-").map(Number);
    return { y, m: m || null, d: d || null, date: new Date(y, (m || 1) - 1, d || 1) };
  }
  function fmtDate(s, long = false) {
    const p = parseDate(s);
    if (!p.m) return String(p.y);
    return `${pad(p.d)} ${(long ? BULAN : BLN)[p.m - 1]} ${p.y}`;
  }
  function fmtPeriod(start, end, long = false) {
    const a = parseDate(start), b = parseDate(end);
    if (!a.m && !b.m) return a.y === b.y ? String(a.y) : `${a.y} — ${b.y}`;
    return `${fmtDate(start, long)} — ${fmtDate(end, long)}`;
  }
  function duration(start, end) {
    const a = parseDate(start), b = parseDate(end);
    if (!a.m || !b.m) return "";
    const months = (b.y - a.y) * 12 + (b.m - a.m) + (b.d >= a.d - 1 ? 1 : 0);
    return months >= 12 ? `± ${Math.floor(months / 12)} th ${months % 12} bln` : `± ${months} bulan`;
  }
  const isFullDate = (s) => !!parseDate(s).m;

  /* Pengalaman diurutkan: mulai terbaru, lalu selesai terbaru */
  const EXP = D.experience
    .map((x, i) => ({ ...x, _i: i }))
    .sort((a, b) => parseDate(b.start).date - parseDate(a.start).date || parseDate(b.end).date - parseDate(a.end).date);
  const CATS = ["Profesional", "Proyek", "Organisasi"];
  const byCat = (c) => EXP.filter((x) => x.category === c);

  /* Status sertifikat */
  function certStatus(c) {
    const iss = parseDate(c.issued);
    const exp = parseDate(c.expires);
    const end = new Date(exp.y, (exp.m || iss.m || 1) - 1, exp.d || iss.d || 1);
    const now = new Date();
    const pct = Math.min(Math.max((now - iss.date) / (end - iss.date), 0), 1);
    const left = Math.max(0, (exp.y - now.getFullYear()) * 12 + ((exp.m || iss.m) - 1 - now.getMonth()));
    const leftText = left >= 12 ? `± ${Math.floor(left / 12)} th ${left % 12} bln lagi` : `± ${left} bulan lagi`;
    return { active: now < end, pct, leftText };
  }

  /* ==================================================================
     MODAL (dengan riwayat: daftar → detail → kembali)
     ================================================================== */
  const modal = $("#modal");
  const dialog = $(".modal__dialog", modal);
  const mContent = $("#modalContent");
  const mEyebrow = $("#modalEyebrow");
  const mBack = $("#modalBack");
  const stack = [];
  let lastFocus = null;

  function render(view, animate) {
    mEyebrow.textContent = view.eyebrow || "";
    mContent.replaceChildren(view.render());
    mContent.scrollTop = 0;
    mBack.hidden = stack.length < 2;
    $("#modalTitle")?.removeAttribute("id");
    const t = $(".m-title", mContent);
    if (t) t.id = "modalTitle";
    if (animate && !reduceMotion) {
      mContent.classList.remove("is-swapping");
      void mContent.offsetWidth;
      mContent.classList.add("is-swapping");
    }
  }

  function openModal(view) {
    if (!modal.classList.contains("is-open")) {
      lastFocus = document.activeElement;
      stack.length = 0;
      stack.push(view);
      render(view, false);
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      requestAnimationFrame(() => dialog.focus());
    } else {
      stack.push(view);
      render(view, true);
      dialog.focus();
    }
  }
  function backModal() {
    if (stack.length < 2) return;
    stack.pop();
    render(stack[stack.length - 1], true);
    dialog.focus();
  }
  function closeModal() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    stack.length = 0;
    lastFocus?.focus?.({ preventScroll: true });
  }

  function initModal() {
    modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
    mBack.addEventListener("click", backModal);
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") { e.preventDefault(); closeModal(); }
      if (e.key === "Backspace" && stack.length > 1 && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault(); backModal();
      }
      if (e.key === "Tab") { // jebak fokus di dalam modal
        const f = $$("a[href], button:not([hidden]), [tabindex]:not([tabindex='-1'])", dialog).filter((x) => x.offsetParent);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Tombol pemicu statis di HTML: data-open="experience-all" dst.
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-open]");
      if (!t) return;
      const v = { "experience-all": () => expListView(), "cert-all": certListView, "award-all": awardListView, "skill-all": skillListView }[t.dataset.open];
      if (v) openModal(v());
    });
  }

  /* ---------- Potongan UI yang dipakai berulang di modal ---------- */
  const specs = (pairs) =>
    el("dl", { class: "m-specs" }, pairs.filter(([, v]) => v).map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v))));
  const list = (items) => el("ul", { class: "m-list" }, items.map((t) => el("li", {}, t)));
  const tags = (items) => el("ul", { class: "m-tags" }, items.map((t) => el("li", {}, t)));
  const kicker = (...b) => el("div", { class: "m-kicker" }, b);
  const row = (when, title, sub, view) =>
    el("button", { type: "button", class: "m-row", onclick: () => openModal(view()) },
      el("span", { class: "m-row__when" }, when),
      el("span", { class: "m-row__title" }, title, el("span", { class: "m-row__sub" }, sub)),
      el("span", { class: "m-row__go" }, "DETAIL →"));

  /* ---------- Views: Pengalaman ---------- */
  function expDetailView(x) {
    const no = EXP.indexOf(x) + 1;
    return {
      eyebrow: `Pengalaman · ${pad(no)} / ${pad(EXP.length)}`,
      render: () => el("div", {},
        kicker(el("span", { class: "badge badge--solid" }, x.category), el("span", { class: "badge" }, fmtPeriod(x.start, x.end))),
        el("h3", { class: "m-title" }, x.title),
        el("p", { class: "m-sub" }, x.org),
        specs([
          ["Periode", fmtPeriod(x.start, x.end, true)],
          ["Durasi", duration(x.start, x.end)],
          ["Kategori", x.category],
          ["Lokasi", x.location],
        ]),
        el("p", { class: "m-lead" }, x.summary),
        x.details?.length && [el("h4", { class: "m-h" }, "Rincian Tugas & Tanggung Jawab"), list(x.details)],
        x.tags?.length && [el("h4", { class: "m-h" }, "Kompetensi Terkait"), tags(x.tags)],
        el("div", { class: "m-actions" },
          no < EXP.length && el("button", { type: "button", class: "btn btn--line btn--sm", onclick: () => { stack.pop(); openModal(expDetailView(EXP[no])); } }, "Pengalaman Sebelumnya →"),
          el("a", { class: "btn btn--accent btn--sm", href: "#kontak", onclick: closeModal }, "Hubungi Saya"))
      ),
    };
  }

  function expListView(cat) {
    const items = cat ? byCat(cat) : EXP;
    const groups = cat ? [[cat, items]] : CATS.map((c) => [c, byCat(c)]).filter(([, l]) => l.length);
    return {
      eyebrow: cat ? `Pengalaman · ${cat}` : "Pengalaman · Rincian Lengkap",
      render: () => el("div", {},
        el("p", { class: "m-big" }, pad(items.length)),
        el("h3", { class: "m-title" }, cat ? `Pengalaman ${cat}` : "Seluruh Pengalaman"),
        el("p", { class: "m-lead" }, "Diurutkan dari yang terbaru. Klik salah satu untuk melihat rincian tugas, periode, dan keterangannya."),
        groups.map(([c, l]) => el("div", { class: "m-group" },
          !cat && el("h4", { class: "m-h" }, `${c} (${l.length})`),
          el("div", { class: "m-rows" }, l.map((x) => row(fmtPeriod(x.start, x.end), x.title, x.org, () => expDetailView(x))))))
      ),
    };
  }

  /* ---------- Views: Pendidikan ---------- */
  function eduDetailView(e) {
    return {
      eyebrow: "Pendidikan",
      render: () => el("div", {},
        kicker(el("span", { class: "badge badge--solid" }, e.degree), el("span", { class: "badge" }, fmtPeriod(e.start, e.end))),
        el("h3", { class: "m-title" }, e.major),
        el("p", { class: "m-sub" }, e.school),
        specs([["Jenjang", e.degree], ["Program Studi", e.major], ["Periode", fmtPeriod(e.start, e.end)], ["Lokasi", e.location]]),
        el("p", { class: "m-lead" }, e.summary),
        e.details?.length && [el("h4", { class: "m-h" }, "Kegiatan & Prestasi Selama Kuliah"), list(e.details)]
      ),
    };
  }

  /* ---------- Views: Sertifikasi ---------- */
  function certDetailView(c) {
    const s = certStatus(c);
    return {
      eyebrow: "Sertifikasi",
      render: () => el("div", {},
        kicker(el("span", { class: `status${s.active ? "" : " status--off"}` }, s.active ? "Masih Berlaku" : "Kedaluwarsa")),
        el("h3", { class: "m-title" }, c.title),
        el("p", { class: "m-sub" }, c.issuer),
        specs([
          ["Tanggal Terbit", fmtDate(c.issued, true)],
          ["Berlaku Hingga", isFullDate(c.expires) ? fmtDate(c.expires, true) : c.expires],
          ["Sisa Masa Berlaku", s.active ? s.leftText : "—"],
          ["No. Sertifikat", c.number],
        ]),
        el("div", { class: "validity is-visible", style: "margin-bottom:28px" },
          el("div", { class: "validity__bar" }, el("i", { style: `--w:${(s.pct * 100).toFixed(1)}%` })),
          el("div", { class: "validity__meta" }, el("span", {}, parseDate(c.issued).y), el("span", {}, `${Math.round(s.pct * 100)}% masa berlaku terpakai`), el("span", {}, parseDate(c.expires).y))),
        el("p", { class: "m-lead" }, c.summary)
      ),
    };
  }
  function certListView() {
    return {
      eyebrow: "Sertifikasi · Rincian Lengkap",
      render: () => el("div", {},
        el("p", { class: "m-big" }, pad(D.certifications.length)),
        el("h3", { class: "m-title" }, "Sertifikat Kompetensi"),
        el("div", { class: "m-rows" }, D.certifications.map((c) =>
          row(`${parseDate(c.issued).y} — ${parseDate(c.expires).y}`, c.title, c.issuer, () => certDetailView(c))))
      ),
    };
  }

  /* ---------- Views: Penghargaan ---------- */
  function awardDetailView(a) {
    return {
      eyebrow: "Penghargaan",
      render: () => el("div", {},
        el("p", { class: "m-big" }, a.rank),
        el("h3", { class: "m-title" }, a.title),
        el("p", { class: "m-sub" }, a.organizer),
        specs([["Pencapaian", a.rank], ["Penyelenggara", a.organizer], ["Tahun", a.year]]),
        el("p", { class: "m-lead" }, a.summary)
      ),
    };
  }
  function awardListView() {
    return {
      eyebrow: "Penghargaan · Rincian Lengkap",
      render: () => el("div", {},
        el("p", { class: "m-big" }, pad(D.awards.length)),
        el("h3", { class: "m-title" }, "Penghargaan & Kompetisi"),
        el("div", { class: "m-rows" }, [...D.awards].sort((a, b) => b.year - a.year).map((a) =>
          row(`${a.year} · ${a.rank.toUpperCase()}`, a.title, a.organizer, () => awardDetailView(a))))
      ),
    };
  }

  /* ---------- Views: Keahlian ---------- */
  function skillDetailView(s, kind) {
    return {
      eyebrow: `Keahlian · ${kind}`,
      render: () => el("div", {},
        kicker(el("span", { class: "badge badge--solid" }, s.code), el("span", { class: "badge" }, kind)),
        el("h3", { class: "m-title" }, s.name),
        el("p", { class: "m-lead" }, s.summary),
        s.uses?.length && [el("h4", { class: "m-h" }, kind === "Software" ? "Digunakan Untuk" : "Penerapan"), list(s.uses)]
      ),
    };
  }
  function skillListView() {
    return {
      eyebrow: "Keahlian · Rincian Lengkap",
      render: () => el("div", {},
        el("h3", { class: "m-title" }, "Keahlian"),
        el("div", { class: "m-group" }, el("h4", { class: "m-h" }, "Aplikasi / Software"),
          el("div", { class: "m-rows" }, D.software.map((s) => row(s.code, s.name, s.summary, () => skillDetailView(s, "Software"))))),
        el("div", { class: "m-group" }, el("h4", { class: "m-h" }, "Soft Skills"),
          el("div", { class: "m-rows" }, D.softSkills.map((s) => row(s.code, s.name, s.summary, () => skillDetailView(s, "Soft Skill")))))
      ),
    };
  }

  /* ---------- Views: Kontak ---------- */
  function channelView(c) {
    const external = /^https?:/.test(c.url);
    return {
      eyebrow: `Kontak · ${c.label}`,
      render: () => el("div", {},
        kicker(el("span", { class: "badge badge--solid" }, c.code), el("span", { class: "badge" }, c.label)),
        el("h3", { class: "m-title", style: "overflow-wrap:anywhere" }, c.value),
        el("p", { class: "m-lead" }, c.note),
        el("div", { class: "m-actions" },
          el("a", { class: "btn btn--accent", href: c.url, target: external ? "_blank" : null, rel: external ? "noopener" : null }, `${c.action} ↗`),
          el("button", { type: "button", class: "btn btn--line", onclick: () => copy(c.copy, `${c.label} disalin`) }, "Salin"))      ),
    };
  }
  function contactAllView() {
    return {
      eyebrow: "Kontak & Media Sosial",
      render: () => el("div", {},
        el("h3", { class: "m-title" }, "Kontak & Media Sosial"),
        el("div", { class: "m-rows" }, D.contact.channels.map((c) => row(c.label.toUpperCase(), c.value, c.note, () => channelView(c))))
      ),
    };
  }

  /* ---------- Salin ke clipboard + toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2200);
  }
  async function copy(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = el("textarea", { style: "position:fixed;opacity:0" });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(msg);
  }

  /* ==================================================================
     RENDER HALAMAN
     ================================================================== */
  function renderHero() {
    const p = D.profile;
    const binds = { name: p.name, initials: p.initials, focus: p.focus, title: p.title, summary: p.summary, degree: p.degree, city: p.city };
    $$("[data-bind]").forEach((n) => { if (binds[n.dataset.bind] != null) n.textContent = binds[n.dataset.bind]; });

    // Nama besar per baris; teks dalam [ ] diberi warna aksen, baris ke-2 bergaya outline
    const h1 = $("#heroName");
    h1.setAttribute("aria-label", p.name);
    p.heroLines.forEach((line, i) => {
      const inner = el("span", { style: `--delay:${0.15 + i * 0.12}s`, "aria-hidden": "true" });
      line.split(/(\[[^\]]+\])/).forEach((part) => {
        if (!part) return;
        inner.append(part.startsWith("[") ? el("em", {}, part.slice(1, -1)) : part);
      });
      h1.append(el("span", { class: `line${i === 1 ? " line--outline" : ""}` }, inner));
    });

    $("#heroSpecialties").append(...p.specialties.map((s) => el("li", {}, s)));

    // Foto profil (fallback ke placeholder bila foto asli belum ada)
    const img = $("#profilePhoto");
    img.addEventListener("error", () => { if (!img.src.endsWith(p.photoPlaceholder)) img.src = p.photoPlaceholder; });
    img.addEventListener("load", () => {
      const isPlaceholder = img.src.endsWith(p.photoPlaceholder);
      img.parentElement.style.setProperty("--photo-pos", isPlaceholder ? "50% 50%" : p.photoPosition || "50% 20%");
      img.parentElement.style.setProperty("--photo-zoom", isPlaceholder ? 1 : p.photoZoom || 1);
    });
    img.src = p.photo;

    // Title block
    const activeCerts = D.certifications.filter((c) => certStatus(c).active).length;
    const tb = [
      ["Disiplin", "Teknik Sipil"],
      ["Fokus", "Gedung & Jalan Raya"],
      ["Lokasi", p.city],
      ["Sertifikasi", `${activeCerts} SKK Aktif`],
    ];
    $("#titleBlock").append(...tb.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v))));

    // Marquee
    const words = ["Civil Engineer", "Bangunan Gedung", "Jalan Raya", "Pengawasan", "Estimasi Biaya", "RAB", "Manajemen Konstruksi", "AutoCAD", "SAP2000"];
    const track = $("#marquee");
    for (let k = 0; k < 2; k++) words.forEach((w) => track.append(el("span", {}, w)));

    $$(".hero .reveal").forEach((n, i) => n.style.setProperty("--delay", `${0.35 + i * 0.1}s`));
  }

  function renderStats() {
    const stats = [
      { code: "EXP", label: "Pengalaman", n: EXP.length, view: () => expListView() },
      { code: "PRJ", label: "Proyek", n: byCat("Proyek").length, view: () => expListView("Proyek") },
      { code: "ORG", label: "Organisasi & Kampus", n: byCat("Organisasi").length, view: () => expListView("Organisasi") },
      { code: "SKK", label: "Sertifikasi", n: D.certifications.length, view: certListView },
      { code: "AWD", label: "Penghargaan", n: D.awards.length, view: awardListView },
    ];
    $("#stats").append(...stats.map((s, i) =>
      el("button", { type: "button", class: "stat reveal", style: `--delay:${i * 0.08}s`, "aria-label": `${s.n} ${s.label} — lihat rincian`, onclick: () => openModal(s.view()) },
        el("span", { class: "stat__top" }, el("span", { class: "stat__code" }, `${pad(i + 1)} · ${s.code}`), el("span", { class: "stat__arrow", "aria-hidden": "true" }, "↗")),
        el("span", { class: "stat__num", "data-count": s.n }, pad(s.n)),
        el("span", { class: "stat__label" }, s.label))));
  }

  function renderExperience() {
    const ol = $("#expList");
    EXP.forEach((x, i) => {
      ol.append(el("li", { class: "exp__item reveal", "data-cat": x.category, style: `--delay:${Math.min(i, 4) * 0.05}s` },
        el("button", { type: "button", class: "exp__row", "aria-haspopup": "dialog", onclick: () => openModal(expDetailView(x)) },
          el("span", { class: "exp__no" }, pad(i + 1)),
          el("span", { class: "exp__period" }, fmtPeriod(x.start, x.end)),
          el("span", { class: "exp__main" }, el("span", { class: "exp__title", style: "display:block" }, x.title), el("span", { class: "exp__org", style: "display:block" }, x.org)),
          el("span", { class: "exp__cat" }, x.category),
          el("span", { class: "exp__arrow", "aria-hidden": "true" }, "→"))));
    });

    const f = $("#expFilters");
    ["Semua", ...CATS].forEach((c, i) => {
      const count = c === "Semua" ? EXP.length : byCat(c).length;
      f.append(el("button", {
        type: "button", class: `chip${i ? "" : " is-active"}`, role: "tab", "aria-selected": String(!i),
        onclick: (e) => {
          $$(".chip", f).forEach((b) => { b.classList.toggle("is-active", b === e.currentTarget); b.setAttribute("aria-selected", b === e.currentTarget); });
          let k = 0;
          $$(".exp__item", ol).forEach((li) => {
            const show = c === "Semua" || li.dataset.cat === c;
            li.classList.toggle("is-hidden", !show);
            if (show) {
              li.classList.add("is-visible");
              li.querySelector(".exp__no").textContent = pad(++k);
              if (!reduceMotion) li.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 450, delay: k * 40, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
            }
          });
        },
      }, c, el("sup", {}, count)));
    });
  }

  function renderEducation() {
    $("#eduList").append(...D.education.map((e) =>
      el("button", { type: "button", class: "edu reveal", "aria-haspopup": "dialog", onclick: () => openModal(eduDetailView(e)) },
        el("span", { class: "edu__years" }, parseDate(e.start).y, el("span", {}, parseDate(e.end).y)),
        el("span", {},
          el("span", { class: "badge" }, e.degree),
          el("span", { class: "edu__major", style: "display:block" }, e.major),
          el("span", { class: "edu__school", style: "display:block" }, e.school)),
        el("span", { class: "card__open" }, "DETAIL ↗"))));
  }

  function renderCerts() {
    $("#certList").append(...D.certifications.map((c, i) => {
      const s = certStatus(c);
      return el("button", { type: "button", class: "card reveal", style: `--delay:${i * 0.1}s`, "aria-haspopup": "dialog", onclick: () => openModal(certDetailView(c)) },
        el("span", { class: "card__head" },
          el("span", { class: `status${s.active ? "" : " status--off"}` }, s.active ? "Aktif" : "Kedaluwarsa"),
          el("span", { class: "card__open" }, "DETAIL ↗")),
        el("span", { class: "card__kicker" }, `SKK · ${pad(i + 1)}`),
        el("span", { class: "card__title" }, c.title),
        el("span", { class: "validity" },
          el("span", { class: "validity__bar" }, el("i", { style: `--w:${(s.pct * 100).toFixed(1)}%` })),
          el("span", { class: "validity__meta" }, el("span", {}, `Terbit ${fmtDate(c.issued)}`), el("span", {}, `s.d. ${isFullDate(c.expires) ? fmtDate(c.expires) : c.expires}`))));
    }));
  }

  function renderAwards() {
    $("#awardList").append(...[...D.awards].sort((a, b) => b.year - a.year).map((a, i) =>
      el("button", { type: "button", class: `card reveal${a.highlight ? " card--highlight" : ""}`, style: `--delay:${i * 0.1}s`, "aria-haspopup": "dialog", onclick: () => openModal(awardDetailView(a)) },
        el("span", { class: "card__head" }, el("span", { class: "card__kicker" }, a.year), el("span", { class: "card__open" }, "DETAIL ↗")),
        el("span", { class: "award__rank" }, a.rank),
        el("span", { class: "card__title" }, a.title),
        el("span", { class: "card__foot" }, el("span", {}, a.organizer)))));
  }

  function renderSkills() {
    const tile = (s, kind, i) =>
      el("button", { type: "button", class: "tile reveal", style: `--delay:${i * 0.07}s`, "aria-haspopup": "dialog", onclick: () => openModal(skillDetailView(s, kind)) },
        el("span", { class: "tile__code" }, s.code),
        el("span", {}, el("span", { class: "tile__name", style: "display:block" }, s.name), el("span", { class: "tile__text", style: "display:block" }, s.summary)));
    $("#softwareList").append(...D.software.map((s, i) => tile(s, "Software", i)));
    $("#softList").append(...D.softSkills.map((s, i) => tile(s, "Soft Skill", i)));
  }

  function renderContact() {
    $("#channelList").append(...D.contact.channels.map((c, i) =>
      el("button", { type: "button", class: "channel reveal", style: `--delay:${i * 0.06}s`, "aria-haspopup": "dialog", onclick: () => openModal(channelView(c)) },
        el("span", { class: "channel__top" }, el("span", { class: "channel__code" }, c.code), el("span", { class: "card__open" }, "↗")),
        el("span", {}, el("span", { class: "channel__label", style: "display:block" }, c.label), el("span", { class: "channel__value", style: "display:block" }, c.value)))));
  }

  /* Form pesan cepat → WhatsApp / E-mail (tanpa server) */
  function initQuickForm() {
    const form = $("#quickForm");
    const note = $("#qNote");
    let via = "whatsapp";
    $$("[data-via]", form).forEach((b) => b.addEventListener("click", () => (via = b.dataset.via)));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      via = e.submitter?.dataset.via || via;
      let ok = true;
      $$(".field", form).forEach((f) => {
        const bad = !$("input, textarea", f).value.trim();
        f.classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      });
      note.className = "qform__note";
      if (!ok) { note.textContent = "Mohon isi nama dan pesan terlebih dahulu."; note.classList.add("is-error"); return; }

      const name = form.name.value.trim(), msg = form.message.value.trim();
      const ch = (id) => D.contact.channels.find((c) => c.id === id);
      // Tampilkan tautan biasa (bekerja di semua browser & penampil yang memblokir pop-up)
      let href, label;
      if (via === "whatsapp") {
        const num = ch("whatsapp").url.replace(/\D/g, "");
        href = `https://wa.me/${num}?text=${encodeURIComponent(`Halo, saya ${name}.\n\n${msg}`)}`;
        label = "Buka WhatsApp & kirim ↗";
      } else {
        href = `mailto:${ch("email").copy}?subject=${encodeURIComponent(`Pesan dari ${name}`)}&body=${encodeURIComponent(msg)}`;
        label = `Buka aplikasi e-mail ↗ (${ch("email").copy})`;
      }
      note.replaceChildren(
        "Pesan siap. ",
        el("a", { href, target: "_blank", rel: "noopener", style: "color:var(--accent);text-decoration:underline" }, label)
      );
    });
    form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-invalid"));
  }

  /* ==================================================================
     NAVIGASI, SCROLL & ANIMASI
     ================================================================== */
  function initNav() {
    const nav = $("#nav"), toggle = $("#navToggle"), menu = $("#navMenu"), bar = $("#scrollProgress");
    const setMenu = (open) => {
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      menu.classList.toggle("is-open", open);
      nav.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    $$(".nav__link").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });

    const links = new Map($$(".nav__link").map((a) => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.remove("is-active"));
      links.get(en.target.id)?.classList.add("is-active");
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => spy.observe(s));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
        nav.classList.toggle("is-scrolled", scrollY > 20);
        ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
  }

  function countUp(node) {
    const target = Number(node.dataset.count);
    if (reduceMotion || !target) return;
    const t0 = performance.now(), dur = 1300;
    const tick = (t) => {
      const k = Math.min((t - t0) / dur, 1);
      node.textContent = pad(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(tick);
    };
    node.textContent = "00";
    requestAnimationFrame(tick);
  }

  function initReveal() {
    const items = [...$$(".reveal"), $("#heroName")];
    if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach((n) => n.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      const num = en.target.querySelector?.("[data-count]");
      if (num) countUp(num);
      io.unobserve(en.target);
    }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    items.forEach((n) => io.observe(n));
  }

  /* ==================================================================
     INIT
     ================================================================== */
  renderHero();
  renderStats();
  renderExperience();
  renderEducation();
  renderCerts();
  renderAwards();
  renderSkills();
  renderContact();
  initModal();
  initQuickForm();
  initNav();
  initReveal();
  $("#year").textContent = new Date().getFullYear();

  // Akses dari konsol / tautan lain bila perlu
  window.Portfolio = { openModal, closeModal, contactAllView };
})();
