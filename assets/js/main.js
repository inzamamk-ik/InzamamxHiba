/* =========================================================
   Inzamam & Hiba — Wedding Invitation
   Edit the CONFIG block below if any detail changes.
   ========================================================= */
const CONFIG = {
  start: "2027-01-02T10:30:00+05:30",
  end:   "2027-01-02T15:00:00+05:30",
  title: "Wedding of Inzamam K & Fathima Hiba M T",
  venue: "Sun City Auditorium, Areekode, Kerala",
  // Paste a more exact Google Maps search term or "lat,lng" here if the pin is off:
  mapQuery: "Sun City Auditorium, Areekode, Kerala",
  shareText: "You're invited to the wedding of Inzamam & Hiba — Saturday, 02 January 2027, 10:30 am at Sun City Auditorium, Areekode. 💍"
};

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;

  /* ---------------- MUSIC ---------------- */
  const bgm = $("#bgm");
  const musicBtn = $("#musicBtn");
  let wantMusic = false;
  function fadeTo(target, ms = 1200) {
    const from = bgm.volume, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      bgm.volume = Math.min(1, Math.max(0, from + (target - from) * k));
      if (k < 1) requestAnimationFrame(step);
      else if (target === 0) bgm.pause();
    };
    requestAnimationFrame(step);
  }
  function playMusic() {
    wantMusic = true;
    bgm.volume = 0;
    bgm.play().then(() => { fadeTo(0.55); setMusicUI(true); }).catch(() => setMusicUI(false));
  }
  function stopMusic(remember = true) {
    if (remember) wantMusic = false;
    fadeTo(0, 500);
    setMusicUI(false);
  }
  function setMusicUI(on) {
    musicBtn.classList.toggle("is-playing", on);
    musicBtn.setAttribute("aria-pressed", on);
    musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  musicBtn.addEventListener("click", () => (bgm.paused ? playMusic() : stopMusic()));

  /* ---------------- SMOOTH SCROLL ---------------- */
  let lenis = null;
  function initSmooth() {
    if (reduce || !window.Lenis) return;
    lenis = new window.Lenis({ duration: 1.25, smoothWheel: true, wheelMultiplier: 0.9 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const el = $(a.getAttribute("href"));
      if (!el) return;
      e.preventDefault();
      lenis ? lenis.scrollTo(el, { offset: -10 }) : el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    })
  );

  /* ---------------- OPENING GATE ---------------- */
  const gate = $("#gate");
  function openGate() {
    if (body.classList.contains("opened")) return;
    gate.classList.add("is-open");
    gate.setAttribute("aria-hidden", "true");
    body.classList.add("opened");
    body.classList.remove("is-locked");
    window.scrollTo(0, 0);
    playMusic();
    musicBtn.classList.add("is-ready");
    if (!reduce) burst();
    initSmooth();
    startFx();
    setTimeout(() => gate.classList.add("is-gone"), reduce ? 50 : 2300);
  }
  $("#openBtn").addEventListener("click", openGate);
  document.addEventListener("keydown", (e) => {
    if (!body.classList.contains("opened") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openGate(); }
  });

  /* ---------------- SCROLL REVEAL ---------------- */
  const io = new IntersectionObserver((entries) => {
    let n = 0;
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.style.setProperty("--rd", `${Math.min(n++ * 0.09, 0.45)}s`);
      en.target.classList.add("is-in");
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal, .kids").forEach((el) => io.observe(el));

  /* ---------------- PARALLAX + PROGRESS ---------------- */
  const couple = $(".arch__couple");
  const progress = $("#progress");
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (!reduce && y < innerHeight * 1.4) couple.style.setProperty("--py", `${y * 0.08}px`);
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------------- COUNTDOWN ---------------- */
  const start = new Date(CONFIG.start).getTime();
  const cells = { d: $('[data-u="d"]'), h: $('[data-u="h"]'), m: $('[data-u="m"]'), s: $('[data-u="s"]') };
  function setCell(el, v) {
    const t = String(v).padStart(2, "0");
    if (el.textContent !== t) {
      el.textContent = t;
      if (!reduce) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
    }
  }
  function tick() {
    let diff = Math.max(0, start - Date.now());
    if (diff === 0) {
      $("#countdown").hidden = true;
      $("#countDone").hidden = false;
      return;
    }
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    setCell(cells.d, d); setCell(cells.h, h); setCell(cells.m, m); setCell(cells.s, Math.floor(diff / 1000));
    setTimeout(tick, 1000 - (Date.now() % 1000));
  }
  tick();

  /* ---------------- CALENDAR ---------------- */
  const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const details = "With great pleasure we invite you to share in the happiness of our wedding ceremony.";
  $("#gcal").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(CONFIG.title)}` +
    `&dates=${utc(CONFIG.start)}/${utc(CONFIG.end)}` +
    `&details=${encodeURIComponent(details)}` +
    `&location=${encodeURIComponent(CONFIG.venue)}`;
  $("#ics").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//InzamamXHiba//Wedding//EN", "BEGIN:VEVENT",
      `UID:inzamam-hiba-20270102@wedding`, `DTSTAMP:${utc(new Date().toISOString())}`,
      `DTSTART:${utc(CONFIG.start)}`, `DTEND:${utc(CONFIG.end)}`,
      `SUMMARY:${CONFIG.title}`, `LOCATION:${CONFIG.venue.replace(/,/g, "\\,")}`,
      `DESCRIPTION:${details.replace(/,/g, "\\,")}`,
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Wedding tomorrow", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "Inzamam-Hiba-Wedding.ics";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------------- MAP (lazy) ---------------- */
  const q = encodeURIComponent(CONFIG.mapQuery);
  $("#dirBtn").href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $("#mapBtn").href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  const mapFrame = $("#mapFrame");
  const mapIO = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    mapFrame.src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
    mapFrame.addEventListener("load", () => { $(".map").classList.add("is-loaded"); $("#mapPh").hidden = true; }, { once: true });
    mapIO.disconnect();
  }, { rootMargin: "600px 0px" });
  mapIO.observe(mapFrame);

  /* ---------------- FILM ---------------- */
  const film = $("#film"), video = $("#filmVideo");
  let musicBeforeFilm = false;
  $("#filmPlay").addEventListener("click", () => { video.play(); });
  video.addEventListener("play", () => {
    film.classList.add("is-playing");
    musicBeforeFilm = wantMusic && !bgm.paused;
    if (!bgm.paused) stopMusic(false);
  });
  const resume = () => { if (musicBeforeFilm && wantMusic) playMusic(); };
  video.addEventListener("pause", resume);
  video.addEventListener("ended", () => { film.classList.remove("is-playing"); resume(); });

  /* ---------------- SHARE ---------------- */
  $("#shareBtn").href = `https://wa.me/?text=${encodeURIComponent(CONFIG.shareText + "\n" + location.origin + location.pathname)}`;

  /* ---------------- PAUSE MUSIC WHEN TAB HIDDEN ---------------- */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !bgm.paused) { bgm.pause(); bgm._auto = true; }
    else if (!document.hidden && bgm._auto && wantMusic) { bgm._auto = false; bgm.play().catch(() => {}); }
  });

  /* =========================================================
     AMBIENT FX — a few falling petals + soft gold dust
     ========================================================= */
  const fx = $("#fx"), ctx = fx.getContext("2d");
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  let W = 0, H = 0, parts = [], fxOn = false, last = 0;
  const PETAL = ["#E9A894", "#F2C3B3", "#E8C9A0", "#F6D7C9"];
  function size() {
    W = innerWidth; H = innerHeight;
    [fx, $("#burst")].forEach((c) => { c.width = W * DPR; c.height = H * DPR; });
  }
  addEventListener("resize", size); size();
  function makeParts() {
    const mobile = W < 700;
    const petals = mobile ? 7 : 12, dust = mobile ? 18 : 34;
    parts = [];
    for (let i = 0; i < petals; i++) parts.push(newPetal(true));
    for (let i = 0; i < dust; i++) parts.push({
      t: "dust", x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .5,
      vy: -(Math.random() * .15 + .05), vx: (Math.random() - .5) * .1, a: Math.random() * Math.PI * 2
    });
  }
  function newPetal(anyY) {
    return {
      t: "petal", x: Math.random() * W, y: anyY ? Math.random() * H : -20,
      s: Math.random() * 6 + 6, vy: Math.random() * .35 + .25, sw: Math.random() * 1.5 + .5,
      a: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .02,
      c: PETAL[(Math.random() * PETAL.length) | 0]
    };
  }
  function drawFx(t) {
    if (!fxOn) return;
    const dt = Math.min(48, t - (last || t)) / 16.67; last = t;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      if (p.t === "petal") {
        p.a += .012 * dt; p.y += p.vy * dt; p.x += Math.sin(p.a) * p.sw * .35 * dt; p.rot += p.vr * dt;
        if (p.y > H + 20) Object.assign(p, newPetal(false));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, .55 + .45 * Math.abs(Math.sin(p.a)));
        ctx.globalAlpha = .55; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.moveTo(0, -p.s);
        ctx.quadraticCurveTo(p.s * .9, -p.s * .2, 0, p.s);
        ctx.quadraticCurveTo(-p.s * .9, -p.s * .2, 0, -p.s); ctx.fill(); ctx.restore();
      } else {
        p.a += .02 * dt; p.y += p.vy * dt; p.x += p.vx * dt;
        if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
        ctx.globalAlpha = .35 + .35 * Math.sin(p.a);
        ctx.fillStyle = "#D4AF6A";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawFx);
  }
  function startFx() {
    if (reduce || fxOn) return;
    makeParts(); fxOn = true; last = 0; requestAnimationFrame(drawFx);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) fxOn = false;
    else if (body.classList.contains("opened") && !reduce) { fxOn = true; last = 0; requestAnimationFrame(drawFx); }
  });

  /* ---------- celebration burst when the gate opens ---------- */
  function burst() {
    const c = $("#burst"), b = c.getContext("2d");
    const COLORS = ["#BF9147", "#E2C381", "#E9A894", "#1E4A2B", "#FFFBF5", "#C97C6B"];
    const N = W < 700 ? 70 : 120, cx = W / 2, cy = H * .5;
    const ps = Array.from({ length: N }, () => {
      const ang = Math.random() * Math.PI * 2, sp = Math.random() * 9 + 4;
      return { x: cx, y: cy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 4, w: Math.random() * 6 + 4, h: Math.random() * 10 + 6,
        r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: COLORS[(Math.random() * COLORS.length) | 0], round: Math.random() < .35 };
    });
    const t0 = performance.now();
    (function frame(t) {
      const k = (t - t0) / 3600;
      b.setTransform(DPR, 0, 0, DPR, 0, 0); b.clearRect(0, 0, W, H);
      if (k >= 1) return;
      b.globalAlpha = k > .65 ? 1 - (k - .65) / .35 : 1;
      for (const p of ps) {
        p.vx *= .985; p.vy = p.vy * .985 + .16; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        b.save(); b.translate(p.x, p.y); b.rotate(p.r); b.fillStyle = p.c;
        if (p.round) { b.beginPath(); b.arc(0, 0, p.w * .45, 0, 6.283); b.fill(); }
        else { b.scale(1, Math.cos(p.r * 2)); b.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
        b.restore();
      }
      requestAnimationFrame(frame);
    })(t0);
  }
})();
