/* =====================================================================
   GRADUATION INVITATION — SMOOTH POETIC SCROLL, PERSONALIZATION & FORMS
   Hồ Quỳnh Hương • ĐH Ngân hàng TP.HCM (HUB) • 9 January 2027
   ===================================================================== */

const INVITATION_CONFIG = {
  graduateName: "Hồ Quỳnh Hương",
  universityVi: "ĐẠI HỌC NGÂN HÀNG TP.HCM (HUB)",
  universityShortVi: "ĐẠI HỌC NGÂN HÀNG\nTP.HCM",
  universityEn: "HO CHI MINH UNIVERSITY OF BANKING",

  dateDay: "9",
  dateMonth: "January",
  dateYear: "2027",
  isoStart: "20270109T020000Z", // 09:00 AM GMT+7
  isoEnd: "20270109T043000Z",   // 11:30 AM GMT+7
  timeRange: "09:00 AM - 11:30 AM",

  addressShort: "56 HOÀNG DIỆU 2, TP. THỦ ĐỨC",
  addressFull: "56 Hoàng Diệu 2, Linh Chiểu, TP. Thủ Đức",
  googleMapsUrl: "https://maps.google.com/?q=56+Hoang+Dieu+2+Thu+Duc+HCMC",

  contactNote: "Liên hệ với mình khi tới nhé!",
  phoneDisplay: "0373 857 321",
  phoneHref: "tel:0373857321",
  facebookDisplay: "Hồ Quỳnh Hương",
  facebookHref: "https://www.facebook.com/share/19whv3nwTz/?mibextid=wwXIfr",
  instagramDisplay: "@_hqhuong_",
  instagramHref: "https://www.instagram.com/_hqhuong_?gwpx=MWxpMXNwdXR4N2R0Zg%3D%3D&utm_source=qr",
  facebook2Display: "Liên hệ hỗ trợ",
  facebook2Href: "https://www.facebook.com/share/1Ac4tmbYyv/?mibextid=wwXIfr",

  // Dán URL Google Apps Script (xem hướng dẫn trong /tao-link.html)
  // để thu thập toàn bộ xác nhận tham dự & lời chúc về Google Sheets.
  rsvpWebhookUrl: "",

  music: {
    title: "Hampstead",
    artist: "Ariana Grande",
    src: "./assets/audio/hampstead.mp3",
    startTime: 8.5, // Bỏ 8.5s tiếng ồn đầu, vào thẳng tiếng Piano & giọng hát
    volume: 0.72,
  },
};

const GALLERY_PHOTOS = [
  { src: "./assets/05_graduation_photos/photo_04_seated_tulle_gown.jpg", caption: "Khoảnh khắc tốt nghiệp tại sân trường HUB" },
  { src: "./assets/05_graduation_photos/photo_01_corridor_turn_smile.jpg", caption: "Hành lang đầy nắng — Celebration of Hồ Quỳnh Hương" },
  { src: "./assets/05_graduation_photos/photo_07_golden_hour_full.jpg", caption: "Nắng chiều vàng — Golden hour portrait" },
  { src: "./assets/05_graduation_photos/photo_11_i_love_hub_wide.jpg", caption: "I ♥ HUB — Đại học Ngân hàng TP.HCM" },
  { src: "./assets/05_graduation_photos/photo_03_hub_campus_gown.jpg", caption: "Thanh xuân tại Đại học Ngân hàng TP.HCM" },
  { src: "./assets/05_graduation_photos/photo_06_corridor_pillar_diploma.jpg", caption: "Tự hào cầm trên tay tấm bằng cử nhân" },
  { src: "./assets/05_graduation_photos/photo_09_golden_hour_collage3.jpg", caption: "Ba khoảnh khắc hoàng hôn đáng nhớ" },
  { src: "./assets/05_graduation_photos/photo_02_hub_sunlit_profile.jpg", caption: "Nụ cười rạng rỡ dưới ánh nắng sớm" },
  { src: "./assets/05_graduation_photos/photo_05_corridor_diploma_wide.jpg", caption: "Ngày lễ tốt nghiệp — 9 January 2027" },
  { src: "./assets/05_graduation_photos/photo_08_hub_diploma_smile.jpg", caption: "Cảm ơn bạn đã luôn đồng hành" },
  { src: "./assets/05_graduation_photos/photo_10_golden_hour_portrait.jpg", caption: "With love — Thank you for coming" },
];

const CONFIRM_STORAGE_KEY = "graduation_attendance_v2";
const WISHES_STORAGE_KEY = "graduation_wishes_v2";
const MUSIC_ON_ICON = "./assets/04_icons_svg_and_png/svg/icon_music_on.svg";
const MUSIC_OFF_ICON = "./assets/04_icons_svg_and_png/svg/icon_music_off.svg";
const PREFERS_REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------------
   1. Apply Config & Dynamic Guest Name Personalization (?to=...)
   --------------------------------------------------------------------- */
function applyConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const val = INVITATION_CONFIG[el.getAttribute("data-config")];
    if (typeof val === "string") {
      if (val.includes("\n")) {
        el.textContent = "";
        val.split("\n").forEach((line, idx) => {
          if (idx > 0) el.appendChild(document.createElement("br"));
          el.appendChild(document.createTextNode(line));
        });
      } else {
        el.textContent = val;
      }
    }
  });
  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const href = INVITATION_CONFIG[el.getAttribute("data-config-href")];
    if (href) el.setAttribute("href", href);
  });
}

function resolveGuestName() {
  const params = new URLSearchParams(window.location.search);
  let guest = (params.get("to") || params.get("guest") || params.get("name") || params.get("n") || "").trim();

  if (!guest && params.get("g")) {
    try {
      const b64 = params.get("g").replace(/-/g, "+").replace(/_/g, "/");
      guest = decodeURIComponent(escape(atob(b64))).trim();
    } catch { /* ignore invalid base64 */ }
  }

  const coverNameEl = document.getElementById("coverGuestName");
  const miniInviteEl = document.getElementById("miniCardInviteText");
  const mainMsgEl = document.getElementById("mainInviteMessage");
  const confirmNameInput = document.getElementById("confirmName");
  const wishNameInput = document.getElementById("wishSenderName");

  if (guest) {
    document.title = `Thiệp mời tốt nghiệp — Thân mời ${guest}`;
    if (coverNameEl) coverNameEl.textContent = guest;
    if (miniInviteEl) {
      miniInviteEl.textContent = "";
      miniInviteEl.appendChild(document.createTextNode(`Thân mời ${guest} đến`));
      miniInviteEl.appendChild(document.createElement("br"));
      miniInviteEl.appendChild(document.createTextNode("dự lễ tốt nghiệp"));
    }
    if (mainMsgEl) {
      mainMsgEl.textContent = "";
      [
        `Thật hạnh phúc khi được mời ${guest} đến chung vui`,
        "trong ngày lễ tốt nghiệp của mình.",
        "Sự hiện diện của bạn sẽ làm khoảnh khắc này",
        "thêm trọn vẹn.",
      ].forEach((line, idx) => {
        if (idx > 0) mainMsgEl.appendChild(document.createElement("br"));
        mainMsgEl.appendChild(document.createTextNode(line));
      });
    }
    if (confirmNameInput) confirmNameInput.value = guest;
    if (wishNameInput) wishNameInput.value = guest;
  }
  return guest;
}

/* ---------------------------------------------------------------------
   2. Editorial Word-by-Word & Ink-Brush Choreography
   --------------------------------------------------------------------- */
function splitWordsPreservingBr(el) {
  const nodes = Array.from(el.childNodes);
  el.textContent = "";
  let wordIndex = 0;

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          el.appendChild(document.createTextNode(" "));
        } else {
          const mask = document.createElement("span");
          mask.className = "fx-word-mask";
          const inner = document.createElement("span");
          inner.className = "fx-word";
          inner.style.setProperty("--wi", String(wordIndex));
          inner.textContent = part;
          mask.appendChild(inner);
          el.appendChild(mask);
          wordIndex += 1;
        }
      });
    } else if (node.nodeName === "BR") {
      el.appendChild(document.createElement("br"));
    } else {
      el.appendChild(node.cloneNode(true));
    }
  });
}

function initEditorialTypography() {
  document.querySelectorAll('[data-fx="words"]').forEach((el) => splitWordsPreservingBr(el));

  const sections = document.querySelectorAll(".reveal-section");
  if ("IntersectionObserver" in window && !PREFERS_REDUCED_MOTION) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );
    sections.forEach((sec) => {
      if (!sec.classList.contains("in-view")) observer.observe(sec);
    });
  } else {
    sections.forEach((sec) => sec.classList.add("in-view"));
  }
}

/* ---------------------------------------------------------------------
   3. Toast Helper
   --------------------------------------------------------------------- */
let toastTimer = null;
function showToast(message, duration = 2600) {
  const pill = document.getElementById("toastPill");
  if (!pill) return;
  pill.textContent = message;
  pill.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => pill.classList.remove("is-visible"), duration);
}

/* ---------------------------------------------------------------------
   4. Background Music Controller (Autoplay 0:08.5 + Instant Unlock)
   --------------------------------------------------------------------- */
function createMusicController() {
  const audio = document.getElementById("bgmAudio");
  const toggleBtn = document.getElementById("musicToggleBtn");
  const iconEl = document.getElementById("musicIcon");
  const startTime = Number(INVITATION_CONFIG.music.startTime || 0);
  const targetVolume = Number(INVITATION_CONFIG.music.volume || 0.72);

  if (audio && INVITATION_CONFIG.music.src) audio.src = INVITATION_CONFIG.music.src;

  let isPlaying = false;
  let userMuted = false;
  let audioFailed = false;
  let hasSeekedInitial = false;
  let fadeInterval = null;
  let unlockActive = false;

  const UNLOCK_EVENTS = ["pointerdown", "touchstart", "mousedown", "wheel", "keydown", "click"];

  function updateUI(playing) {
    isPlaying = playing;
    toggleBtn?.classList.toggle("is-playing", playing);
    toggleBtn?.setAttribute("aria-pressed", String(playing));
    if (iconEl) iconEl.src = playing ? MUSIC_ON_ICON : MUSIC_OFF_ICON;
  }

  function seekToStart(force = false) {
    if (!audio || audioFailed || startTime <= 0) return;
    const doSeek = () => {
      try {
        if (force || !hasSeekedInitial || audio.currentTime < startTime - 0.1) {
          audio.currentTime = startTime;
          hasSeekedInitial = true;
        }
      } catch { /* ignore */ }
    };
    if (audio.readyState >= 1) doSeek();
    else audio.addEventListener("loadedmetadata", doSeek, { once: true });
  }

  function removeUnlock() {
    if (!unlockActive) return;
    unlockActive = false;
    UNLOCK_EVENTS.forEach((ev) => window.removeEventListener(ev, onFirstGesture, true));
  }

  function onFirstGesture(e) {
    if (toggleBtn?.contains(e.target)) { removeUnlock(); return; }
    if (userMuted || isPlaying) { removeUnlock(); return; }
    play(true, false).then((ok) => { if (ok) removeUnlock(); });
  }

  function registerUnlock() {
    if (unlockActive) return;
    unlockActive = true;
    UNLOCK_EVENTS.forEach((ev) => window.addEventListener(ev, onFirstGesture, { capture: true, passive: true }));
  }

  function fadeIn(from = 0.06, dur = 850) {
    if (!audio) return;
    clearInterval(fadeInterval);
    audio.volume = from;
    const delta = (targetVolume - from) / Math.max(1, dur / 40);
    fadeInterval = setInterval(() => {
      if (audio.volume + delta >= targetVolume) {
        audio.volume = targetVolume;
        clearInterval(fadeInterval);
      } else {
        audio.volume = Math.min(targetVolume, audio.volume + delta);
      }
    }, 40);
  }

  if (audio) {
    audio.addEventListener("error", () => { audioFailed = true; });
    audio.addEventListener("ended", () => {
      if (userMuted) return;
      seekToStart(true);
      audio.play().catch(() => {});
    });
    audio.addEventListener("timeupdate", () => {
      if (!audioFailed && !userMuted && Number.isFinite(audio.duration) && audio.duration > startTime + 5 && audio.currentTime >= audio.duration - 0.18) {
        try { audio.currentTime = startTime; } catch { /* ignore */ }
      }
    });
    audio.addEventListener("loadedmetadata", () => {
      if (!hasSeekedInitial && audio.currentTime < startTime - 0.1) {
        try { audio.currentTime = startTime; hasSeekedInitial = true; } catch { /* ignore */ }
      }
    }, { once: true });
  }

  async function play(announce = true, fromAutoplay = false) {
    const label = `♪ ${INVITATION_CONFIG.music.title} — ${INVITATION_CONFIG.music.artist}`;
    userMuted = false;
    if (audio && !audioFailed) {
      seekToStart(false);
      try {
        await audio.play();
        if (audio.currentTime < startTime - 0.25) {
          try { audio.currentTime = startTime; hasSeekedInitial = true; } catch { /* ignore */ }
        }
        fadeIn(0.06, fromAutoplay ? 900 : 650);
        updateUI(true);
        removeUnlock();
        if (announce) showToast(label);
        return true;
      } catch (err) {
        if (err && err.name === "NotAllowedError") {
          registerUnlock();
          if (fromAutoplay) showToast("♪ Chạm nhẹ màn hình để bật nhạc Hampstead", 3800);
          return false;
        }
        if (fromAutoplay) { registerUnlock(); return false; }
      }
    }
    return false;
  }

  function pause() {
    userMuted = true;
    removeUnlock();
    clearInterval(fadeInterval);
    audio?.pause();
    updateUI(false);
    showToast("Đã tắt nhạc nền", 1800);
  }

  toggleBtn?.addEventListener("click", () => {
    if (isPlaying) pause();
    else play(true, false);
  });

  return { play, pause, tryAutoplayOnBoot: () => play(true, true), isPlaying: () => isPlaying };
}

/* ---------------------------------------------------------------------
   5. Golden Micro-Dust Canvas (60fps)
   --------------------------------------------------------------------- */
function initGoldenDustCanvas() {
  const canvas = document.getElementById("goldenDustCanvas");
  if (!canvas || PREFERS_REDUCED_MOTION) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;

  const COLORS = [[255, 244, 214], [255, 250, 240], [226, 198, 174]];
  const MOTES = Array.from({ length: 24 }, () => {
    const depth = 0.4 + Math.random() * 0.9;
    return {
      x: Math.random(), y: Math.random(), r: 0.9 + depth * 1.4, depth,
      speedY: (0.00016 + Math.random() * 0.00024) * depth,
      swayAmp: 0.008 + Math.random() * 0.016,
      swayFreq: 0.00045 + Math.random() * 0.0008,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.2 + depth * 0.25,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.min(window.innerWidth, 460);
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(now) {
    ctx.clearRect(0, 0, width, height);
    for (const m of MOTES) {
      m.y -= m.speedY;
      if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
      const dx = (m.x + Math.sin(now * m.swayFreq + m.phase) * m.swayAmp) * width;
      const dy = m.y * height;
      const alpha = m.baseAlpha * (0.72 + Math.sin(now * 0.0018 + m.phase) * 0.28);
      const grad = ctx.createRadialGradient(dx, dy, 0, dx, dy, m.r * 3.1);
      grad.addColorStop(0, `rgba(${m.color[0]},${m.color[1]},${m.color[2]},${alpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${m.color[0]},${m.color[1]},${m.color[2]},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(dx, dy, m.r * 3.1, 0, Math.PI * 2);
      ctx.fill();
    }
    rafId = requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!document.hidden && !rafId) rafId = requestAnimationFrame(frame);
  });
  rafId = requestAnimationFrame(frame);
}

/* ---------------------------------------------------------------------
   6. Page 1: 2.5D Tilt, Envelope Unseal & Auto-Open on Gentle Scroll
   --------------------------------------------------------------------- */
function spawnSealBurst() {
  const layer = document.getElementById("sealParticleLayer");
  if (!layer) return;
  layer.innerHTML = "";
  const ring = document.createElement("span");
  ring.className = "seal-shockwave";
  layer.appendChild(ring);
  for (let i = 0; i < 16; i += 1) {
    const dot = document.createElement("span");
    dot.className = "seal-dust-dot";
    const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
    const dist = 42 + Math.random() * 68;
    dot.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
    dot.style.setProperty("--dy", `${(Math.sin(angle) * dist - 12).toFixed(1)}px`);
    dot.style.setProperty("--size", `${(2.5 + Math.random() * 4.5).toFixed(1)}px`);
    dot.style.setProperty("--delay", `${(Math.random() * 0.14).toFixed(2)}s`);
    layer.appendChild(dot);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 1500);
}

function initEnvelope(music) {
  const cover = document.getElementById("page1-cover");
  const stage = document.getElementById("envelopeStage");
  const sealBtn = document.getElementById("waxSealBtn");
  const ctaBtn = document.getElementById("coverCtaBtn");
  const ctaText = document.getElementById("coverCtaText");
  const photoboothCard = document.getElementById("photoboothCard");
  const miniCard = document.getElementById("miniInviteCard");
  const page2 = document.getElementById("page2-invitation");

  if (!stage || !sealBtn) return;

  let opened = false;

  // Multi-plane 2.5D tilt
  if (cover && !PREFERS_REDUCED_MOTION) {
    let userPx = 0, userPy = 0, curPx = 0, curPy = 0, active = false, visible = true, raf = null;
    const tick = (now) => {
      if (!visible) { raf = null; return; }
      const ox = Math.sin(now * 0.00105) * 0.34;
      const oy = Math.cos(now * 0.00082) * 0.28;
      curPx += ((active ? userPx * 0.8 + ox * 0.25 : ox + userPx * 0.4) - curPx) * 0.085;
      curPy += ((active ? userPy * 0.8 + oy * 0.25 : oy + userPy * 0.4) - curPy) * 0.085;
      cover.style.setProperty("--px", curPx.toFixed(4));
      cover.style.setProperty("--py", curPy.toFixed(4));
      cover.style.setProperty("--rx", (curPx * 8).toFixed(2));
      cover.style.setProperty("--ry", (-curPy * 6.5).toFixed(2));
      raf = requestAnimationFrame(tick);
    };
    cover.addEventListener("pointermove", (e) => {
      const r = cover.getBoundingClientRect();
      userPx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      userPy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      active = true;
    });
    cover.addEventListener("pointerleave", () => { active = false; userPx = 0; userPy = 0; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        visible = es[0]?.isIntersecting ?? true;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      }, { threshold: 0.05 }).observe(cover);
    }
    raf = requestAnimationFrame(tick);
  }

  function openEnvelope({ silent = false } = {}) {
    if (opened) {
      if (!silent) page2?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    opened = true;
    spawnSealBurst();
    stage.classList.add("is-open");
    sealBtn.setAttribute("aria-expanded", "true");
    if (ctaText) ctaText.textContent = "LƯỚT CHẬM XUỐNG XEM THIỆP";
    if (!silent && music && !music.isPlaying()) music.play(true, false);
  }

  sealBtn.addEventListener("click", (e) => { e.stopPropagation(); openEnvelope(); });
  ctaBtn?.addEventListener("click", () => openEnvelope());

  // Automatically unseal gracefully if guest scrolls down past 70px
  window.addEventListener("scroll", () => {
    if (!opened && window.scrollY > 70) {
      openEnvelope({ silent: true });
    }
  }, { passive: true });

  // Card tap-to-peek inside opened envelope
  [
    [photoboothCard, miniCard],
    [miniCard, photoboothCard],
  ].forEach(([card, other]) => {
    card?.addEventListener("click", (e) => {
      if (!opened) return;
      e.stopPropagation();
      const willFocus = !card.classList.contains("is-focused");
      other?.classList.remove("is-focused");
      card.classList.toggle("is-focused", willFocus);
      stage.classList.toggle("has-focus", willFocus);
    });
  });

  document.addEventListener("click", (e) => {
    if (!stage.classList.contains("has-focus")) return;
    if (photoboothCard?.contains(e.target) || miniCard?.contains(e.target)) return;
    photoboothCard?.classList.remove("is-focused");
    miniCard?.classList.remove("is-focused");
    stage.classList.remove("has-focus");
  });
}

/* ---------------------------------------------------------------------
   7. Page 2: Calendar (.ics) Download
   --------------------------------------------------------------------- */
function initCalendarDownload() {
  document.getElementById("dateBadgeBtn")?.addEventListener("click", () => {
    const c = INVITATION_CONFIG;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Graduation Invitation//Ho Quynh Huong//VI",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:graduation-${c.isoStart}@hub`,
      `DTSTAMP:${c.isoStart}`,
      `DTSTART:${c.isoStart}`,
      `DTEND:${c.isoEnd}`,
      `SUMMARY:Lễ tốt nghiệp — ${c.graduateName}`,
      `LOCATION:${c.universityVi} - ${c.addressFull}`,
      `DESCRIPTION:Thân mời bạn đến chung vui trong ngày lễ tốt nghiệp của ${c.graduateName}. Maps: ${c.googleMapsUrl}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "graduation-ho-quynh-huong-2027.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    showToast("Đã tải lịch nhắc (.ics) — 09/01/2027");
  });
}

/* ---------------------------------------------------------------------
   8. Smooth Multi-Plane Scroll Parallax (Pages 2, 3, 4, 5, 7)
   --------------------------------------------------------------------- */
function initScrollParallax() {
  if (PREFERS_REDUCED_MOTION) return;

  const lilies = Array.from(document.querySelectorAll("[data-parallax-speed]"));
  const heroImg = document.querySelector(".location-hero-img");
  const heroBox = document.querySelector(".location-hero");
  const polaroidFrame = document.querySelector(".contact-photo-frame");
  const contactCard = document.querySelector(".scallop-portrait-card");
  const diaryGrid = document.querySelector(".diary-stagger-grid");
  const diaryLeft = document.querySelector(".diary-col-left");
  const diaryRight = document.querySelector(".diary-col-right");

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  let ticking = false;

  const update = () => {
    const vh = window.innerHeight || 800;
    lilies.forEach((el) => {
      const r = el.getBoundingClientRect();
      const s = parseFloat(el.getAttribute("data-parallax-speed") || "0");
      const raw = (r.top + r.height * 0.5 - vh * 0.5) * s;
      el.style.setProperty("--parallax-y", `${clamp(raw, -22, 22).toFixed(1)}px`);
      el.style.setProperty("--lily-rot", `${clamp(raw * 0.16, -5, 5).toFixed(2)}deg`);
    });
    if (heroImg && heroBox) {
      const r = heroBox.getBoundingClientRect();
      const p = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -1, 1);
      heroImg.style.setProperty("--hero-parallax", `${(p * -14).toFixed(1)}px`);
    }
    if (polaroidFrame && contactCard) {
      const r = contactCard.getBoundingClientRect();
      const p = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -1, 1);
      polaroidFrame.style.setProperty("--polaroid-y", `${(p * 10).toFixed(1)}px`);
      polaroidFrame.style.setProperty("--polaroid-rot", `${(p * 1.1).toFixed(2)}deg`);
    }
    if (diaryGrid && diaryLeft && diaryRight) {
      const r = diaryGrid.getBoundingClientRect();
      const p = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -1, 1);
      diaryLeft.style.setProperty("--diary-left-y", `${(p * 14).toFixed(1)}px`);
      diaryRight.style.setProperty("--diary-right-y", `${(p * -16).toFixed(1)}px`);
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ---------------------------------------------------------------------
   9. Page 5: Confirm Attendance Form + Webhook/localStorage
   --------------------------------------------------------------------- */
async function postToWebhook(payload) {
  if (!INVITATION_CONFIG.rsvpWebhookUrl) return;
  try {
    await fetch(INVITATION_CONFIG.rsvpWebhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch { /* saved locally as fallback */ }
}

function initConfirmPage() {
  const form = document.getElementById("confirmForm");
  const nameInput = document.getElementById("confirmName");
  const noteInput = document.getElementById("confirmNote");
  const countWrap = document.getElementById("confirmCountWrap");
  const errorEl = document.getElementById("confirmError");
  const submitBtn = document.getElementById("confirmSubmitBtn");
  const successBox = document.getElementById("confirmSuccessBox");
  const successText = document.getElementById("confirmSuccessText");
  const editBtn = document.getElementById("confirmEditBtn");
  const wishNameInput = document.getElementById("wishSenderName");

  if (!form) return;

  // Restore previous confirmation if already submitted on this device
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIRM_STORAGE_KEY) || "null");
    if (saved && saved.name && !nameInput.value) nameInput.value = saved.name;
  } catch { /* ignore */ }

  form.querySelectorAll('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const yes = form.querySelector('input[name="attendance"]:checked')?.value === "yes";
      if (countWrap) countWrap.hidden = !yes;
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      errorEl.textContent = "Bạn vui lòng nhập tên để Hương tiện đón tiếp nhé!";
      nameInput.focus();
      return;
    }
    errorEl.textContent = "";
    const attendance = form.querySelector('input[name="attendance"]:checked')?.value || "yes";
    const count = attendance === "yes" ? (form.querySelector('input[name="guestCount"]:checked')?.value || "1") : "0";
    const note = noteInput.value.trim();

    const payload = {
      type: "attendance",
      name,
      attendance,
      count,
      note,
      submittedAt: new Date().toISOString(),
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi xác nhận...";
    await postToWebhook(payload);
    try { localStorage.setItem(CONFIRM_STORAGE_KEY, JSON.stringify(payload)); } catch { /* ignore */ }

    if (wishNameInput && !wishNameInput.value.trim()) wishNameInput.value = name;

    submitBtn.disabled = false;
    submitBtn.textContent = "Xác nhận tham dự";
    form.hidden = true;
    successBox.hidden = false;
    successText.textContent =
      attendance === "yes"
        ? `Cảm ơn ${name}! Hương đã ghi nhận (${count} người). Hẹn gặp ${name} ngày 09/01/2027 tại HUB nhé!`
        : `Cảm ơn ${name} đã phản hồi. Hẹn gặp ${name} trong một dịp gần nhất nhé!`;
    showToast("Đã ghi nhận xác nhận tham dự!");
  });

  editBtn?.addEventListener("click", () => {
    successBox.hidden = true;
    form.hidden = false;
  });
}

/* ---------------------------------------------------------------------
   10. Page 6: Wishes Guestbook Form + Pinned Wishing Notes Wall
   --------------------------------------------------------------------- */
function initWishesPage() {
  const form = document.getElementById("wishForm");
  const nameInput = document.getElementById("wishSenderName");
  const msgInput = document.getElementById("wishMessage");
  const errorEl = document.getElementById("wishError");
  const submitBtn = document.getElementById("wishSubmitBtn");
  const wallWrap = document.getElementById("wishesWallWrap");
  const wall = document.getElementById("wishesWall");

  if (!form || !wall) return;

  function loadWishes() {
    try { return JSON.parse(localStorage.getItem(WISHES_STORAGE_KEY) || "[]"); }
    catch { return []; }
  }

  function renderWishes() {
    const items = loadWishes();
    if (!items.length) return;
    wallWrap.hidden = false;
    wall.innerHTML = "";
    items.slice(0, 12).forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "wish-note-card";
      card.style.setProperty("--note-rot", `${idx % 2 === 0 ? "-0.8deg" : "0.9deg"}`);
      const p = document.createElement("p");
      p.className = "wish-note-msg";
      p.textContent = `“${item.wish}”`;
      const meta = document.createElement("p");
      meta.className = "wish-note-meta";
      meta.textContent = `♥ ${item.name}`;
      card.append(p, meta);
      wall.appendChild(card);
    });
  }

  document.querySelectorAll(".wish-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      msgInput.value = chip.getAttribute("data-wish") || "";
      msgInput.focus();
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const wish = msgInput.value.trim();
    if (!name) {
      errorEl.textContent = "Bạn vui lòng nhập tên người gửi nhé!";
      nameInput.focus();
      return;
    }
    if (!wish) {
      errorEl.textContent = "Bạn viết vài dòng chúc mừng cho Hương trước khi gửi nha!";
      msgInput.focus();
      return;
    }
    errorEl.textContent = "";

    const payload = {
      type: "wish",
      name,
      wish,
      submittedAt: new Date().toISOString(),
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi lời chúc...";
    await postToWebhook(payload);

    const items = loadWishes();
    items.unshift(payload);
    try { localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(items.slice(0, 30))); } catch { /* ignore */ }

    submitBtn.disabled = false;
    submitBtn.textContent = "Gửi lời chúc yêu thương ♥";
    msgInput.value = "";
    renderWishes();
    showToast("Đã gửi lời chúc yêu thương ♥");
  });

  renderWishes();
}

/* ---------------------------------------------------------------------
   11. Page 7: 11-Photo Lightbox & Page 8: Sky Stars + Scroll Top
   --------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById("lightboxModal");
  const imgEl = document.getElementById("lightboxImage");
  const counterEl = document.getElementById("lightboxCounter");
  const captionEl = document.getElementById("lightboxText");
  if (!modal || !imgEl) return;

  let current = 0;
  let touchX = 0;

  function render() {
    const item = GALLERY_PHOTOS[current];
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    if (counterEl) counterEl.textContent = `${current + 1} / ${GALLERY_PHOTOS.length}`;
    if (captionEl) captionEl.textContent = item.caption;
  }

  function step(delta) {
    current = (current + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    render();
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      current = parseInt(btn.getAttribute("data-lightbox-index") || "0", 10);
      render();
      modal.hidden = false;
    });
  });

  document.getElementById("lightboxCloseBtn")?.addEventListener("click", () => { modal.hidden = true; });
  document.getElementById("lightboxPrevBtn")?.addEventListener("click", () => step(-1));
  document.getElementById("lightboxNextBtn")?.addEventListener("click", () => step(1));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
  modal.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  modal.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") modal.hidden = true;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
}

function initThankYouPage() {
  const page8 = document.getElementById("page8-thankyou");
  const layer = document.getElementById("wishStarsLayer");

  page8?.addEventListener("click", (e) => {
    if (e.target.closest("button, a") || !layer) return;
    const rect = page8.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glyphs = ["✦", "✧", "♥", "⋆"];
    for (let i = 0; i < 3; i += 1) {
      const p = document.createElement("span");
      p.className = "wish-star-particle";
      p.textContent = glyphs[(Math.floor(Math.random() * glyphs.length) + i) % glyphs.length];
      p.style.left = `${(x + (i - 1) * 18).toFixed(1)}px`;
      p.style.top = `${(y + (i === 1 ? -6 : 6)).toFixed(1)}px`;
      p.style.setProperty("--drift-x", `${((i - 1) * 26 + (Math.random() - 0.5) * 18).toFixed(1)}px`);
      p.style.setProperty("--delay", `${(i * 0.08).toFixed(2)}s`);
      p.style.fontSize = `${(14 + Math.random() * 10).toFixed(0)}px`;
      layer.appendChild(p);
      setTimeout(() => p.remove(), 1800);
    }
  });

  document.getElementById("scrollTopBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Boot */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  resolveGuestName();
  initEditorialTypography();

  const music = createMusicController();
  music.tryAutoplayOnBoot();
  initGoldenDustCanvas();
  initEnvelope(music);
  initCalendarDownload();
  initScrollParallax();
  initConfirmPage();
  initWishesPage();
  initLightbox();
  initThankYouPage();
});
