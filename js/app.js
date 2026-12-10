/* DramaHits v2: klon aplikasi + Akun CBN, episode 1–10 gratis, label usia, Mode Anak, Lanjut Tonton, Cybro Poin. */
(() => {
  const D = window.DH, IC = window.ICONS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const app = $("#app"), tabbar = $("#tabbar");
  if (/[?&]ss\b/.test(location.search)) document.body.classList.add("ss");
  const ic = (n, c = "") => `<svg class="i ${c}" viewBox="0 0 24 24">${IC[n] || ""}</svg>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rp = (n) => "Rp" + n.toLocaleString("id-ID");
  const get = (id) => D.dramas.find((x) => x.id === id);

  /* ---------- State ---------- */
  const KEY = "dh-v2";
  const fresh = () => ({ user: null, profile: "owner", coins: 0, points: 0, hist: {}, saved: [], remind: [], unlocked: {}, checkin: [], liked: [] });
  let S; try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const cbn = () => !!S.user;
  const child = () => cbn() && S.profile === "dimas";
  const visible = (list) => (child() ? list.filter((d) => d.age !== "17+") : list);
  const free = (d, ep) => cbn() || ep <= D.FREE_EPS || (S.unlocked[d.id] || []).includes(ep);

  function toast(t) { const el = $("#toast"); el.innerHTML = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2200); }
  function sheet(html) { $("#sheet").innerHTML = html; $("#sheet").hidden = false; $("#sheetBg").hidden = false; }
  function closeSheet() { $("#sheet").hidden = true; $("#sheetBg").hidden = true; }
  $("#sheetBg").onclick = closeSheet;
  $("#sheet").addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeSheet(); });


  /* ---------- Panduan langkah demi langkah ---------- */
  const STEPS = [
    { h: "#/", sel: ".cbn", t: "Masuk dengan Akun CBN", d: "Pelanggan CBN Fiber cukup masuk sekali, semua episode langsung gratis untuk seluruh rumah.", a: "Kredensial dikirim lewat email", b: "Nomor pelanggan/HP + OTP" },
    { h: "#/", sel: ".grid .age", t: "Label usia di tiap poster", d: "Setiap judul menampilkan <b>SU</b>, <b>13+</b>, atau <b>17+</b> supaya orang tua langsung tahu.", a: "Label usia tidak tampil di poster", b: "Label jelas di setiap poster" },
    { h: "#/beranda/kategori", sel: ".krow + .krow", t: "Filter berdasarkan usia", d: "Di Kategori, tonton hanya judul yang sesuai usia.", a: "Belum bisa memilih berdasarkan label usia", b: "Filter Semua Umur, 13+, 17+" },
    { h: "#/beranda/terbaru/akan", sel: ".remind", t: "Ingatkan saya", d: "Judul baru tayang tiap Jumat 19.00. Ketuk <b>Ingatkan saya</b> supaya dapat notifikasi saat episode 1 tayang.", a: "Daftar Akan Tayang tanpa pengingat", b: "Pengingat judul baru" },
    { h: "#/drama/kawin-kontrak-ceo", sel: ".free-note", t: "Episode 1–10 gratis", d: "Semua orang bisa menonton 10 episode pertama tanpa koin. Episode berikutnya bertanda gembok.", a: "Langsung diminta koin", b: "10 episode pertama gratis" },
    { h: "#/tonton/kawin-kontrak-ceo/11", sel: "#sheet .opt.cbn", top: true, t: "Tiga jalur membuka episode", d: "Saat episode terkunci, pilih <b>gratis dengan CBN Fiber</b>, iklan berhadiah, atau koin.", a: "Hanya bisa beli koin", b: "Ada jalur gratis" },
    { h: "#/profil", sel: ".cbnbox", t: "Masuk di Profil", d: "Ketuk <b>Masuk dengan Akun CBN</b>, isi nomor pelanggan, lalu kode OTP demo <b>123456</b>.", a: "Login lewat kredensial email", b: "OTP, benefit langsung aktif" },
    { h: "#/profil", sel: ".cbnbox", t: "Cybro Poin dan check-in", d: "Setelah masuk, tiap episode selesai memberi <b>+5 Cybro Poin</b>, dan check-in harian memberi poin tambahan.", a: "Menonton tidak memberi hadiah", b: "Poin untuk potongan tagihan" },
    { h: "#/profil", sel: "#prof,.group ~ .group", t: "Mode Anak", d: "Setelah masuk, buka <b>Profil Penonton → Dimas</b>. Judul 17+ otomatis disembunyikan.", a: "Satu profil untuk semua umur", b: "Profil anak terpisah" },
    { h: "#/", sel: ".hrow,.grid .pc", t: "Lanjut Tonton", d: "Episode berikutnya diputar otomatis, dan tontonan terakhir muncul di <b>Lanjut Tonton</b> di halaman Untukmu.", a: "Tontonan terakhir hanya di Daftarku", b: "Langsung di Untukmu" },
  ];
  let ti = -1;
  function tourGo(i) {
    ti = i; if (i < 0 || i >= STEPS.length) return tourEnd();
    const s = STEPS[i]; $("#tour").hidden = false;
    $("#tcard").style.opacity = 0;
    if (location.hash !== s.h) location.hash = s.h; else route();
    setTimeout(() => {
      const ph = $(".phone").getBoundingClientRect();
      let el = s.sel.split(",").map((q) => $(q)).find(Boolean);
      if (el) { el.scrollIntoView({ block: s.top ? "nearest" : "center" }); }
      setTimeout(() => {
        const sp = $("#spot"), card = $("#tcard");
        if (el) { const r = el.getBoundingClientRect(); Object.assign(sp.style, { left: r.left - ph.left - 6 + "px", top: r.top - ph.top - 6 + "px", width: r.width + 12 + "px", height: r.height + 12 + "px", opacity: 1 }); }
        else sp.style.opacity = 0;
        card.innerHTML = `<button class="sk" id="tsk">Lewati</button><div class="st">LANGKAH ${i + 1} DARI ${STEPS.length}</div><h3>${s.t}</h3><p>${s.d}</p>
          <div class="ba"><s>Sebelum:</s> ${s.a}<br/><i>Sesudah:</i> ${s.b}</div>
          <div class="row"><span class="dots">${STEPS.map((_, j) => `<i class="${j === i ? "on" : ""}"></i>`).join("")}</span>${i ? `<button class="pv" id="tpv">Kembali</button>` : ""}<button class="nx" id="tnx">${i === STEPS.length - 1 ? "Selesai" : "Lanjut"}</button></div>`;
        const r = el ? el.getBoundingClientRect() : { top: 0, bottom: 0 };
        const below = r.bottom - ph.top + 16, ch = card.offsetHeight;
        card.style.top = (s.top || below + ch > ph.height - 10 ? Math.max(12, r.top - ph.top - ch - 16) : below) + "px";
        card.style.opacity = 1;
        $("#tnx").onclick = () => tourGo(i + 1);
        if ($("#tpv")) $("#tpv").onclick = () => tourGo(i - 1);
        $("#tsk").onclick = tourEnd;
      }, 250);
    }, 350);
  }
  function tourEnd() { ti = -1; $("#tour").hidden = true; closeSheet(); try { localStorage.setItem("dh-tour", "1"); } catch {} if (location.hash.startsWith("#/tonton")) location.hash = "#/"; }
  $("#guideFab").innerHTML = `${ic("sparkle", "s")}Panduan`;
  $("#guideFab").onclick = () => tourGo(0);
  const age = (d) => `<span class="age ${d.age === "17+" ? "a17" : d.age === "Semua Umur" ? "su" : ""}">${d.age === "Semua Umur" ? "SU" : d.age}</span>`;
  const poster = (d, extra = "") => `<div class="post"><img src="${d.img}" alt="" loading="lazy" />${age(d)}${extra}</div>`;
  const pc = (d, extra = "") => `<a class="pc" href="#/drama/${d.id}">${poster(d, extra)}<b>${esc(d.title)}</b><small>${esc(d.genres.join(", "))}</small></a>`;
  const rank = (n) => `<span class="rank ${n <= 3 ? "r" + n : ""}">${n}</span>`;

  /* ---------- Tab bar ---------- */
  function renderTabs(k) {
    const t = [["", "home", "Beranda"], ["fyp", "fyp", "FYP"], ["daftarku", "daftar", "Daftarku"], ["profil", "user", "Profil"]];
    tabbar.innerHTML = t.map(([h, i, l]) => `<a href="#/${h}" class="${k === h ? "on" : ""}">${ic(i)}${l}</a>`).join("");
    tabbar.classList.toggle("dark", k === "fyp");
  }

  /* ---------- Beranda ---------- */
  function header(tab, tint = "") {
    return `<div class="top ${tint}"><div class="srow"><a class="sbox" href="#/cari">${ic("search")}Cari judul drama atau nama aktor</a><button class="bell" id="bell">${ic("bell")}<i></i></button></div>
      <div class="htabs">${[["untukmu", "Untukmu"], ["terbaru", "Terbaru"], ["peringkat", "Daftar Peringkat"], ["kategori", "Kategori"]].map(([k, l]) => `<a href="#/beranda/${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</div></div>`;
  }
  function bindBell() {
    $("#bell").onclick = () => sheet(`<h3 style="margin-bottom:12px">Notifikasi</h3>
      ${[["calendar", "Judul baru tayang setiap Jumat pukul 19.00", "Pekan ini: Cinta Pertama Sang CEO"], ["sparkle", cbn() ? "Check-in hari ini tersedia" : "Pelanggan CBN Fiber? Semua episode gratis", cbn() ? "Ambil +10 Cybro Poin di Profil" : "Masuk dengan Akun CBN di Profil"], ["gift", "Episode 1–10 gratis untuk semua judul", "Tanpa koin, tanpa iklan"]].map(([i, t, s]) => `<div class="opt"><span class="ico">${ic(i)}</span><span><b>${t}</b><small>${s}</small></span></div>`).join("")}`);
  }
  function cbnBanner() {
    return cbn() ? `<a class="cbn on" href="#/profil"><span class="ico">${ic("check")}</span><span><b>Benefit CBN Fiber aktif</b><span>Semua episode gratis untuk rumah ${esc(S.user.name)}${child() ? " · Mode Anak" : ""}</span></span></a>`
      : `<div class="cbn"><span class="ico">${ic("home2")}</span><span><b>Pelanggan CBN Fiber?</b><span>Tonton semua episode tanpa koin</span></span><button class="go" data-login>Masuk</button></div>`;
  }
  function beranda(tab = "untukmu", sub) {
    if (tab === "untukmu") {
      const cont = Object.entries(S.hist).sort((a, b) => b[1].at - a[1].at).map(([id, h]) => ({ d: get(id), h })).filter((x) => x.d && visible([x.d]).length);
      app.innerHTML = header("untukmu") + cbnBanner() +
        (cont.length ? `<div class="sec-h"><h2>Lanjut Tonton</h2><a href="#/daftarku">Lihat semua</a></div><div class="hrow">${cont.map(({ d, h }) => `<a class="pc" href="#/tonton/${d.id}/${h.ep}">${poster(d, `<div class="prog"><span style="width:${Math.round((h.ep / d.eps) * 100)}%"></span></div>`)}<b>${esc(d.title)}</b><small>Ep. ${h.ep} dari ${d.eps}</small></a>`).join("")}</div>` : "") +
        `<div class="grid">${visible(D.lists.untukmu).map((d) => pc(d)).join("")}</div>`;
    } else if (tab === "terbaru") {
      const s = sub || "sudah";
      app.innerHTML = header("terbaru") + `<div class="pills"><a class="pill ${s === "sudah" ? "on red" : ""}" href="#/beranda/terbaru/sudah">Sudah Tayang</a><a class="pill ${s === "akan" ? "on red" : ""}" href="#/beranda/terbaru/akan">Akan Tayang</a></div>
        <div class="nl">${visible(s === "sudah" ? D.lists.terbaru : D.lists.akan).map((d, i) => `<a class="nrow" href="#/drama/${d.id}">${poster(d, `<span class="date">${s === "sudah" ? d.date : ["Jum 19.00", "Jum 19.00", "Sen 19.00"][i]}</span>`)}<div class="t"><h3>${esc(d.title)}</h3><p>${esc(d.syn)}</p>
          ${s === "sudah" ? `<div class="meta"><span>${esc(d.genres.join(", "))}</span><span>${d.eps} Episode</span></div>` : `<button class="remind ${S.remind.includes(d.id) ? "on" : ""}" data-rem="${d.id}">${ic("bell", "s")}${S.remind.includes(d.id) ? "Diingatkan" : "Ingatkan saya"}</button>`}</div></a>`).join("")}</div>`;
      $$("[data-rem]").forEach((b) => (b.onclick = (e) => { e.preventDefault(); const id = b.dataset.rem; S.remind = S.remind.includes(id) ? S.remind.filter((x) => x !== id) : [...S.remind, id]; save(); beranda("terbaru", "akan"); if (S.remind.includes(id)) toast("Kami ingatkan saat episode 1 tayang"); }));
    } else if (tab === "peringkat") {
      const s = sub || "tren";
      app.innerHTML = header("peringkat", "tint-" + s) + `<div class="pills" style="background:transparent">${[["tren", "Sedang Tren"], ["populer", "Pencarian Populer"], ["baru", "Terbaru"]].map(([k, l]) => `<a class="pill ${k === s ? "on " + k : ""}" href="#/beranda/peringkat/${k}">${l}</a>`).join("")}</div>
        <div class="rl">${visible(D.lists[s]).map((d, i) => `<a class="rk" href="#/drama/${d.id}"><b>${i + 1}</b>${poster(d)}<div class="t"><h3>${esc(d.title)}</h3><small>${esc(d.genres.join(", "))}</small></div></a>`).join("")}</div>`;
      const top = $(".top"); top.style.background = "";
    } else if (tab === "kategori") {
      const st = kategori.st || (kategori.st = { g: "Semua", age: "Semua", sort: "Terbaru" });
      const genres = ["Semua", "Balas Dendam", "Romansa", "CEO Romantis", "Identitas Tersembunyi", "Kerajaan", "Bela Diri"];
      const ages = ["Semua", "Semua Umur", "13+", "17+"];
      let list = visible(D.dramas).filter((d) => (st.g === "Semua" || d.genres.includes(st.g)) && (st.age === "Semua" || d.age === st.age));
      if (st.sort === "Terpopuler") list = [...list].sort((a, b) => b.eps - a.eps);
      if (st.sort === "Belum Ditonton") list = list.filter((d) => !S.hist[d.id]);
      app.innerHTML = header("kategori") +
        `<div class="krow">${genres.map((g) => `<button class="${g === st.g ? "on" : ""}" data-g="${g}">${g}</button>`).join("")}</div>
         <div class="krow">${ages.filter((a) => !child() || a !== "17+").map((a) => `<button class="${a === st.age ? "on" : ""}" data-a="${a}">${a === "Semua" ? "Semua Usia" : a}</button>`).join("")}</div>
         <div class="krow">${["Terpopuler", "Terbaru", "Belum Ditonton"].map((s) => `<button class="${s === st.sort ? "on" : ""}" data-s="${s}">${s}</button>`).join("")}</div>
         <div class="grid" style="padding-top:10px">${list.map((d) => pc(d)).join("") || `<p class="muted" style="grid-column:1/-1;text-align:center;padding:30px">Belum ada judul untuk filter ini.</p>`}</div>`;
      $$("[data-g]").forEach((b) => (b.onclick = () => { st.g = b.dataset.g; beranda("kategori"); }));
      $$("[data-a]").forEach((b) => (b.onclick = () => { st.age = b.dataset.a; beranda("kategori"); }));
      $$("[data-s]").forEach((b) => (b.onclick = () => { st.sort = b.dataset.s; beranda("kategori"); }));
    }
    bindBell(); bindLogin();
  }
  const kategori = {};

  /* ---------- Pencarian ---------- */
  function cari() {
    app.innerHTML = `<div class="top"><div class="srow"><a href="#/" aria-label="Kembali">${ic("back", "l")}</a><label class="sbox">${ic("search")}<input id="q" placeholder="Cari judul drama atau nama aktor" autofocus /></label></div></div><div id="res"></div>`;
    const draw = (q) => {
      if (q) {
        const r = visible(D.dramas).filter((d) => (d.title + " " + d.genres.join(" ")).toLowerCase().includes(q));
        $("#res").innerHTML = `<div class="rl" style="padding-top:14px">${r.map((d) => `<a class="rk" href="#/drama/${d.id}">${poster(d)}<div class="t"><h3>${esc(d.title)}</h3><small>${esc(d.genres.join(", "))}</small></div></a>`).join("") || `<p class="muted" style="text-align:center;padding:30px">Judul tidak ditemukan.</p>`}</div>`;
        return;
      }
      $("#res").innerHTML = `<div class="search-tabs"><a class="on">Pencarian Populer</a><a>Sedang Tren</a><a>Terbaru</a></div>
        <div class="scar" id="scar">${["populer", "tren", "baru"].map((k) => `<div class="scol">${visible(D.lists[k]).map((d, i) => `<a class="sr ${i < 3 && k === "populer" ? "hot" : ""}" href="#/drama/${d.id}"><div class="post"><img src="${d.img}" alt="" />${rank(i + 1)}</div><div><h3>${esc(d.title)}</h3><small>${esc(d.genres.join(", "))}</small></div></a>`).join("")}</div>`).join("")}</div>`;
      const sc = $("#scar"), tabs = $$(".search-tabs a");
      tabs.forEach((t, i) => (t.onclick = () => sc.scrollTo({ left: sc.children[i].offsetLeft - 16, behavior: "smooth" })));
      sc.onscroll = () => { const i = Math.round(sc.scrollLeft / (sc.children[0].offsetWidth + 12)); tabs.forEach((t, j) => t.classList.toggle("on", i === j)); };
    };
    draw("");
    $("#q").oninput = (e) => draw(e.target.value.toLowerCase().trim());
  }

  /* ---------- Detail ---------- */
  function drama(id) {
    const d = get(id); if (!d) return notFound();
    if (child() && d.age === "17+") { app.innerHTML = `<div class="empty" style="padding-top:120px">${ic("shield", "xl")}<p style="margin-top:14px">Judul ini tidak tersedia di Mode Anak.</p><a class="btn btn-r" href="#/">Kembali ke Beranda</a></div>`; return; }
    const h = S.hist[d.id], cur = h ? h.ep : 1, isSaved = S.saved.includes(d.id);
    app.innerHTML = `<a class="backbtn" href="javascript:history.back()">${ic("back")}</a>
      <div class="dhero"><div class="bg" style="background-image:url(${d.img})"></div><div class="in">${poster(d)}<div><h1>${esc(d.title)}</h1><small>${d.eps} Episode · ${d.age === "Semua Umur" ? "Semua Umur" : "Usia " + d.age}</small></div></div></div>
      <div class="dbody">
        <div class="tags">${d.genres.map((g) => `<span>${esc(g)}</span>`).join("")}<span class="lang">${ic("sub", "s")} Subtitle Indonesia</span></div>
        <p class="syn">${esc(d.syn)}</p>
        <div class="cta"><a class="btn btn-r" href="#/tonton/${d.id}/${cur}">${ic("play")}${h ? "Lanjut Ep. " + cur : "Tonton Ep. 1"}</a><button class="btn btn-o" id="sv">${ic(isSaved ? "bookmark-check" : "bookmark")}</button></div>
        <div class="free-note ${cbn() ? "on" : ""}">${ic(cbn() ? "check" : "gift", "s")}${cbn() ? "Semua episode gratis dengan CBN Fiber." : `Episode 1–${D.FREE_EPS} gratis. Episode berikutnya pakai koin, iklan berhadiah, atau gratis dengan CBN Fiber.`}</div>
        <div class="eps-h"><b>Episode</b><span class="muted" style="font-size:13px">1–${d.eps}</span></div>
        <div class="eps">${Array.from({ length: d.eps }, (_, i) => i + 1).map((n) => `<a class="ep ${n === cur && h ? "cur" : h && n < cur ? "w" : ""}" href="#/tonton/${d.id}/${n}">${n}${free(d, n) ? "" : `<span class="lk">${ic("lock")}</span>`}</a>`).join("")}</div>
      </div>`;
    $("#sv").onclick = () => { S.saved = isSaved ? S.saved.filter((x) => x !== d.id) : [...S.saved, d.id]; save(); drama(id); toast(isSaved ? "Dihapus dari Daftarku" : "Disimpan ke Daftarku"); };
  }

  /* ---------- Pemutar (simulasi) ---------- */
  let timer;
  function tonton(id, ep) {
    const d = get(id); ep = Math.max(1, Math.min(+ep || 1, d.eps));
    if (!free(d, ep)) { drama(id); return paywall(d, ep); }
    app.classList.add("full"); tabbar.hidden = true;
    app.innerHTML = `<div class="slide" id="sl"><div class="bgv" style="background-image:url(${d.img})"></div><div class="playic">${ic("play")}</div>
      <div class="vtop"><a href="#/drama/${d.id}">${ic("back", "l")}</a><b>${esc(d.title)} · Ep. ${ep}</b></div>
      <div class="side-act"><button id="lk" class="${S.liked.includes(d.id) ? "on" : ""}">${ic("heart")}Suka</button><button id="svv">${ic(S.saved.includes(d.id) ? "bookmark-check" : "bookmark")}Simpan</button><button id="epl">${ic("layers")}Episode</button><button id="shr">${ic("share")}Bagikan</button></div>
      <div class="vinfo"><h3>${esc(d.title)}</h3><p>${esc(d.syn)}</p></div>
      <div class="vbar"><span style="font-size:12px" id="tm">0:00</span><div class="track"><span id="tr"></span></div><button id="skip">${ic("skip", "s")}Lewati</button></div></div>`;
    S.hist[d.id] = { ep, at: Date.now() }; save();
    const sl = $("#sl"); let t = 0, paused = false; const DUR = 12; // detik simulasi ≈ 1 menit
    clearInterval(timer);
    timer = setInterval(() => {
      if (!document.body.contains(sl)) return clearInterval(timer);
      if (paused) return; t += 0.1;
      $("#tr").style.width = Math.min(100, (t / DUR) * 100) + "%"; $("#tm").textContent = "0:" + String(Math.floor(t * 5)).padStart(2, "0");
      if (t >= DUR) { clearInterval(timer); done(); }
    }, 100);
    sl.onclick = (e) => { if (e.target.closest("button,a")) return; paused = !paused; sl.classList.toggle("paused", paused); };
    $("#skip").onclick = () => { t = DUR; };
    $("#lk").onclick = () => { S.liked = S.liked.includes(d.id) ? S.liked.filter((x) => x !== d.id) : [...S.liked, d.id]; save(); $("#lk").classList.toggle("on"); };
    $("#svv").onclick = () => { if (!S.saved.includes(d.id)) { S.saved.push(d.id); save(); toast("Disimpan ke Daftarku"); } };
    $("#shr").onclick = () => toast("Tautan episode disalin");
    $("#epl").onclick = () => { paused = true; sl.classList.add("paused"); sheet(`<h3 style="margin-bottom:12px">${esc(d.title)}</h3><div class="eps">${Array.from({ length: d.eps }, (_, i) => i + 1).map((n) => `<a class="ep ${n === ep ? "cur" : ""}" href="#/tonton/${d.id}/${n}" data-close>${n}${free(d, n) ? "" : `<span class="lk">${ic("lock")}</span>`}</a>`).join("")}</div>`); };
    function done() {
      S.hist[d.id] = { ep: Math.min(ep + 1, d.eps), at: Date.now() };
      if (cbn()) { S.points += 5; toast("+5 Cybro Poin dari menonton"); }
      save();
      if (ep >= d.eps) return;
      const nx = ep + 1;
      const box = document.createElement("div"); box.className = "next";
      box.innerHTML = `${poster(d)}<div><b>Episode ${nx}</b><small>Diputar otomatis dalam <span id="cd">5</span> detik</small></div><button class="btn btn-r" id="nxb">Putar</button>`;
      sl.appendChild(box);
      let c = 5; const ct = setInterval(() => { if (!document.body.contains(box)) return clearInterval(ct); c--; $("#cd").textContent = c; if (c <= 0) { clearInterval(ct); location.hash = `#/tonton/${d.id}/${nx}`; } }, 1000);
      $("#nxb").onclick = () => { clearInterval(ct); location.hash = `#/tonton/${d.id}/${nx}`; };
    }
  }
  function paywall(d, ep) {
    sheet(`<div class="pw"><h3>Buka Episode ${ep}</h3><p>Episode 1–${D.FREE_EPS} gratis. Pilih cara membuka episode berikutnya.</p>
      <button class="opt cbn" data-login>${`<span class="ico">${ic("home2")}</span>`}<span><b>Gratis semua episode dengan CBN Fiber</b><small>Masuk dengan Akun CBN, berlaku untuk seluruh rumah</small></span><span class="r">${ic("chev")}</span></button>
      <button class="opt" id="ad"><span class="ico">${ic("tv")}</span><span><b>Tonton iklan berhadiah</b><small>Iklan 15 detik untuk membuka 1 episode</small></span><span class="r">${ic("chev")}</span></button>
      <button class="opt" id="coin"><span class="ico">${ic("coin")}</span><span><b>Buka dengan ${D.EP_COST} koin</b><small>Saldo kamu ${S.coins} koin</small></span><span class="r">${ic("chev")}</span></button></div>`);
    bindLogin(() => { location.hash = `#/tonton/${d.id}/${ep}`; });
    const unlock = () => { (S.unlocked[d.id] = S.unlocked[d.id] || []).push(ep); save(); closeSheet(); location.hash = `#/tonton/${d.id}/${ep}`; };
    $("#ad").onclick = () => { $("#ad").innerHTML = `<span class="ico">${ic("tv")}</span><span><b>Iklan sedang diputar…</b><small>Simulasi 3 detik</small></span>`; setTimeout(() => { toast("Episode terbuka"); unlock(); }, 3000); };
    $("#coin").onclick = () => { if (S.coins < D.EP_COST) return topup(() => paywall(d, ep)); S.coins -= D.EP_COST; toast(`−${D.EP_COST} koin`); unlock(); };
  }
  function topup(after) {
    let sel = 2;
    const draw = () => {
      sheet(`<h3>Isi Ulang Koin</h3><p class="muted" style="font-size:13.5px;margin-top:4px">Saldo: ${S.coins} koin</p>
        <div class="packs">${D.coinPacks.map(([c, p, tag], i) => `<button class="pack ${i === sel ? "on" : ""}" data-i="${i}">${tag ? `<em>${tag}</em>` : ""}<b><i></i>${c}</b><small>${rp(p)}</small></button>`).join("")}</div>
        ${cbn() ? "" : `<div class="free-note">${ic("home2", "s")}Pelanggan CBN Fiber tidak perlu koin: semua episode gratis.</div>`}
        <button class="btn btn-r block" id="buy">Bayar ${rp(D.coinPacks[sel][1])}</button><p class="muted" style="font-size:12px;text-align:center;margin-top:10px">Simulasi pembayaran prototipe</p>`);
      $$("[data-i]").forEach((b) => (b.onclick = () => { sel = +b.dataset.i; draw(); }));
      $("#buy").onclick = () => { S.coins += D.coinPacks[sel][0]; save(); closeSheet(); toast(`+${D.coinPacks[sel][0]} koin`); if (after) after(); else route(); };
    };
    draw();
  }

  /* ---------- FYP ---------- */
  function fyp() {
    const list = visible(D.lists.tren.concat(D.lists.populer.filter((d) => !D.lists.tren.includes(d))));
    app.classList.add("full");
    app.innerHTML = `<div class="feed" id="feed">${list.map((d) => `<div class="slide" data-id="${d.id}"><div class="bgv" style="background-image:url(${d.img})"></div><div class="playic">${ic("play")}</div>
      <div class="side-act" style="bottom:190px"><button class="${S.liked.includes(d.id) ? "on" : ""}" data-like="${d.id}">${ic("heart")}Suka</button><button data-save="${d.id}">${ic(S.saved.includes(d.id) ? "bookmark-check" : "bookmark")}Simpan</button><button data-share>${ic("share")}Bagikan</button></div>
      <div class="vinfo" style="bottom:150px"><h3>${esc(d.title)}</h3><p>Episode 1 · ${esc(d.genres.join(", "))}</p></div>
      <a class="vinfo watchbtn" style="bottom:96px;right:14px" href="#/tonton/${d.id}/1"><span>${ic("film", "s")} Tonton drama lengkap · ${d.eps} Ep.</span>${ic("chev", "s")}</a>
      <div class="vbar" style="bottom:84px"><div class="track"><span></span></div></div></div>`).join("")}</div>`;
    const feed = $("#feed"); let tt;
    const run = () => {
      clearInterval(tt);
      const i = Math.round(feed.scrollTop / feed.clientHeight), sl = feed.children[i]; if (!sl) return;
      $$(".track span", feed).forEach((s) => (s.style.width = "0"));
      let t = 0; tt = setInterval(() => { if (!document.body.contains(feed)) return clearInterval(tt); if (sl.classList.contains("paused")) return; t += 0.1; $(".track span", sl).style.width = Math.min(100, (t / 10) * 100) + "%"; }, 100);
    };
    feed.onscroll = () => { clearTimeout(feed._t); feed._t = setTimeout(run, 120); };
    $$(".slide", feed).forEach((s) => (s.onclick = (e) => { if (!e.target.closest("button,a")) s.classList.toggle("paused"); }));
    $$("[data-like]").forEach((b) => (b.onclick = () => { const id = b.dataset.like; S.liked = S.liked.includes(id) ? S.liked.filter((x) => x !== id) : [...S.liked, id]; save(); b.classList.toggle("on"); }));
    $$("[data-save]").forEach((b) => (b.onclick = () => { const id = b.dataset.save; if (!S.saved.includes(id)) { S.saved.push(id); save(); } b.innerHTML = ic("bookmark-check") + "Simpan"; toast("Disimpan ke Daftarku"); }));
    $$("[data-share]").forEach((b) => (b.onclick = () => toast("Tautan disalin")));
    run();
  }

  /* ---------- Daftarku ---------- */
  function daftarku(tab = "sedang") {
    const watching = Object.entries(S.hist).sort((a, b) => b[1].at - a[1].at).map(([id, h]) => ({ d: get(id), h })).filter((x) => x.d && visible([x.d]).length);
    const savedL = visible(S.saved.map(get).filter(Boolean));
    const list = tab === "sedang" ? watching : savedL.map((d) => ({ d, h: S.hist[d.id] }));
    const empty = `<div class="empty"><svg class="box" viewBox="0 0 96 72"><rect x="4" y="30" width="88" height="40" rx="5" fill="#4a4a4e"/><path d="M14 30 24 16h48l10 14" fill="#3a3a3d"/><rect x="36" y="46" width="24" height="5" rx="2.5" fill="#2a2a2d"/><circle cx="48" cy="20" r="14" fill="#5a5a5e"/><path d="M44 13v14l11-7z" fill="#2a2a2d"/></svg>
      <p>Belum ada film yang disimpan</p><a class="btn btn-r block" href="#/">Kembali ke Beranda</a></div>`;
    app.innerHTML = `<div class="dtabs"><a href="#/daftarku/sedang" class="${tab === "sedang" ? "on" : ""}">Sedang Ditonton</a><a href="#/daftarku/simpan" class="${tab === "simpan" ? "on" : ""}">Disimpan</a><span class="ed">${ic("list")}</span></div>
      ${list.length ? `<div class="cw">${list.map(({ d, h }) => `<a class="cwr" href="#/tonton/${d.id}/${h ? h.ep : 1}">${poster(d)}<div style="flex:1;min-width:0"><h3>${esc(d.title)}</h3><small>${h ? `Ep. ${h.ep} dari ${d.eps}` : `${d.eps} Episode`}</small><div class="bar"><span style="width:${h ? Math.round((h.ep / d.eps) * 100) : 0}%"></span></div></div><span class="play">${ic("play")}</span></a>`).join("")}</div>` : empty}
      <div class="sec-h" style="padding-top:20px"><h2>Sedang Tren</h2></div><div class="grid">${visible(D.lists.tren).slice(0, 6).map((d, i) => pc(d, rank(i + 1))).join("")}</div>`;
  }

  /* ---------- Profil ---------- */
  function profil() {
    const p = child() ? { n: "Dimas", e: "Profil anak · Mode Anak aktif" } : cbn() ? { n: "Budi Santoso", e: "Akun CBN · " + S.user.plan } : { n: "Tamu", e: "Belum masuk" };
    const today = new Date().toDateString(), checked = S.checkin.includes(today);
    app.innerHTML = `<div class="prof"><span class="av ${child() ? "child" : ""}">${cbn() ? (child() ? "D" : "BS") : ic("user", "l")}</span><div><h2>${p.n}</h2><small>${p.e}</small></div><span class="gear">${ic("gear", "l")}</span></div>
      ${cbn() ? `<div class="cbnbox on"><h3>${ic("check-circle", "s")}Benefit CBN Fiber aktif</h3><p>Semua episode gratis untuk tiap anggota rumah. Tontonan menambah Cybro Poin.</p>
          <div class="li" style="padding:0;font-size:15px"><span>Cybro Poin rumah</span><span class="r"><span class="valg">${S.points.toLocaleString("id-ID")}</span></span></div>
          <div class="chk">${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d, i) => `<div class="${i < S.checkin.length % 8 ? "on" : ""}">${d}<b>+${i === 6 ? 30 : 10}</b></div>`).join("")}</div>
          <button class="btn ${checked ? "btn-o" : "btn-w"} block" id="ci" style="margin-top:12px;padding:10px" ${checked ? "disabled" : ""}>${checked ? "Sudah check-in hari ini" : "Check-in harian +10 poin"}</button></div>`
        : `<div class="cbnbox"><h3>${ic("home2", "s")}Pelanggan CBN Fiber?</h3><p>Masuk dengan Akun CBN: semua episode gratis tanpa koin untuk seluruh rumah, plus Cybro Poin dari setiap tontonan.</p><button class="btn btn-r block" data-login style="padding:11px">Masuk dengan Akun CBN</button></div>`}
      <div class="group">
        <button class="li" id="isi">Isi Ulang<span class="r">${ic("chev", "s")}</span></button>
        <button class="li" id="dompet">Dompet Saya<span class="r"><span class="coin"></span><span class="val">${S.coins}</span>${ic("chev", "s")}</span></button>
        <a class="li" href="#/daftarku/sedang">Riwayat Tontonan<span class="r">${ic("chev", "s")}</span></a>
        <button class="li" id="dl">Download<span class="r">${ic("chev", "s")}</span></button>
      </div>
      <div class="group">
        ${cbn() ? `<button class="li" id="prof">Profil Penonton<span class="r">${child() ? "Dimas (Mode Anak)" : "Budi"}${ic("chev", "s")}</span></button>` : ""}
        <button class="li" id="lang">Bahasa<span class="r">Bahasa Indonesia${ic("chev", "s")}</span></button>
        <button class="li" id="cs">Layanan Pelanggan<span class="r">${ic("chev", "s")}</span></button>
        ${cbn() ? `<button class="li" id="out" style="color:#ff6b86">Keluar</button>` : ""}
      </div>`;
    bindLogin();
    $("#isi").onclick = () => topup();
    $("#dompet").onclick = () => sheet(`<h3>Dompet Saya</h3><div class="group" style="margin:14px 0"><div class="li">Koin<span class="r"><span class="coin"></span><span class="val">${S.coins}</span></span></div>${cbn() ? `<div class="li">Cybro Poin<span class="r"><span class="valg">${S.points}</span></span></div>` : ""}</div><button class="btn btn-r block" id="isi2">Isi Ulang</button>`) || ($("#isi2").onclick = () => topup());
    $("#dl").onclick = () => toast("Unduhan tersedia di aplikasi");
    $("#lang").onclick = () => sheet(`<h3 style="margin-bottom:12px">Bahasa</h3>${["Bahasa Indonesia", "English"].map((l, i) => `<div class="opt"><span><b>${l}</b></span><span class="r">${i === 0 ? ic("check") : ""}</span></div>`).join("")}`);
    $("#cs").onclick = () => sheet(`<h3 style="margin-bottom:12px">Layanan Pelanggan</h3><div class="opt"><span class="ico">${ic("msg")}</span><span><b>Chat dengan agen</b><small>Rata-rata dibalas di bawah 2 menit</small></span></div><div class="opt"><span class="ico">${ic("info")}</span><span><b>Pertanyaan umum</b><small>Koin, episode, dan Akun CBN</small></span></div>`);
    if ($("#ci")) $("#ci").onclick = () => { S.checkin.push(today); S.points += 10; save(); toast("+10 Cybro Poin"); profil(); };
    if ($("#prof")) $("#prof").onclick = () => {
      sheet(`<h3 style="margin-bottom:12px">Profil Penonton</h3>
        <button class="opt" data-p="owner"><span class="av" style="width:38px;height:38px;font-size:14px">BS</span><span><b>Budi</b><small>Pemilik akun · semua judul</small></span><span class="r">${S.profile === "owner" ? ic("check") : ""}</span></button>
        <button class="opt" data-p="dimas"><span class="av child" style="width:38px;height:38px;font-size:14px">D</span><span><b>Dimas · Mode Anak</b><small>Hanya judul Semua Umur dan 13+</small></span><span class="r">${S.profile === "dimas" ? ic("check") : ""}</span></button>`);
      $$("[data-p]").forEach((b) => (b.onclick = () => { S.profile = b.dataset.p; save(); closeSheet(); profil(); toast(child() ? "Mode Anak aktif" : "Profil Budi aktif"); }));
    };
    if ($("#out")) $("#out").onclick = () => { S.user = null; S.profile = "owner"; save(); profil(); toast("Kamu sudah keluar"); };
  }

  /* ---------- Masuk Akun CBN ---------- */
  function bindLogin(after) {
    $$("[data-login]").forEach((b) => (b.onclick = (e) => {
      e.preventDefault();
      sheet(`<h3>Masuk dengan Akun CBN</h3><p class="muted" style="font-size:13.5px;margin:4px 0 16px">Satu akun untuk DramaHits, PasarGames, dan diCBN. Benefit rumah aktif otomatis dari tagihan.</p>
        <div id="lg"><div class="fld"><label>Nomor pelanggan CBN atau nomor HP terdaftar</label><input id="acc" inputmode="numeric" placeholder="cth. 1029384756" /><div class="err" id="ae"></div></div><button class="btn btn-r block" id="otp">Kirim kode OTP</button></div>`);
      $("#otp").onclick = () => {
        const a = $("#acc").value.trim(); if (a.length < 6) { $("#ae").textContent = "Masukkan nomor yang valid."; return; }
        $("#lg").innerHTML = `<p style="font-size:14px;margin-bottom:12px">Kode OTP dikirim lewat WhatsApp ke <b>••••${esc(a.slice(-3))}</b>.</p><div class="demo">${ic("key", "s")}Demo prototipe: kode OTP <b>123456</b></div>
          <div class="fld"><label>Kode OTP</label><input id="code" inputmode="numeric" maxlength="6" placeholder="6 digit" /><div class="err" id="ce"></div></div><button class="btn btn-r block" id="ver">Masuk</button>`;
        $("#ver").onclick = () => {
          if ($("#code").value.trim() !== "123456") { $("#ce").textContent = "Kode salah. Untuk demo pakai 123456."; return; }
          S.user = { acc: a, name: "Budi", plan: "CBN Fiber 100 Mbps" }; S.profile = "owner"; save(); closeSheet();
          toast("Benefit CBN aktif: semua episode gratis"); if (after) after(); else route();
        };
      };
    }));
  }

  function notFound() { app.innerHTML = `<div class="empty" style="padding-top:120px"><p>Halaman tidak ditemukan.</p><a class="btn btn-r" href="#/">Kembali ke Beranda</a></div>`; }

  /* ---------- Router ---------- */
  function route() {
    const [, a = "", b = "", c = ""] = (location.hash || "#/").split("/");
    clearInterval(timer); closeSheet();
    app.classList.remove("full"); tabbar.hidden = false; app.scrollTop = 0; $("#guideFab").hidden = a === "tonton" || a === "fyp";
    const map = { "": () => beranda(), beranda: () => beranda(b || "untukmu", c), cari, drama: () => drama(b), tonton: () => tonton(b, c), fyp, daftarku: () => daftarku(b || "sedang"), profil };
    (map[a] || notFound)();
    renderTabs(a === "beranda" || a === "" || a === "cari" || a === "drama" ? "" : a === "tonton" ? "" : a);
  }
  window.addEventListener("hashchange", () => { if (ti < 0) route(); else route(); });
  route();
  let seen = null; try { seen = localStorage.getItem("dh-tour"); } catch {}
  if (!seen && !document.body.classList.contains("ss")) setTimeout(() => tourGo(0), 600);
})();
