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
  rsvpWebhookUrl: "https://script.google.com/macros/s/AKfycbytSIr1rtjAJXKIyjZx5QWE2BdC191fYKgVICJTxqoCXQG8nGgZ3zyCXFoN27XVBLOSdw/exec",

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
const BOARD_STORAGE_KEY = "graduation_sealed_board_v1";
const WAX_SEAL_ICON = "./assets/03_2.5d_elements_png_and_svg/wax_seal_champagne_lily_25d.png";
const OWNER_PUBLIC_JWK = {
  kty: "RSA",
  n: "yqVv2YxAuaRPL9ZgFgT820dBgnajA6bg4asPr0cRVKVtshWon78WKi1Wa7f5H-67MPOtM4j5D6x-lLpldAGtbMchjy3AWlHl7z1Dj2cYmziQtuufV_PcHy3CKDkb8jx82l2TI_x3HQVCzEpHhwhRhsuS1xJ-q7ccLrkEJ6zxFy2CRDP7YNGlNcG9qo2nyjs2kNhJ0lBFy-L2IE1cSusDsp_6z8aE_s25Qx4qwepF4nhnihFYX-zUyrSzauFVuaAvIIDFC18mxxQqQS35Nmva7q8tul54PSois4BfoDNJHII2t4cPhkjLxiydt1JvgHZ6h54jizOBAu3GldiGf2P_7Q",
  e: "AQAB",
  alg: "RSA-OAEP-256",
  ext: true,
};
const OWNER_WRAPPED_PRIV = {
  salt: "/CB7ojOZNkb4BhdlgWRVog==",
  iv: "te39vsjh5aNFT+JO",
  data: "CgnVhd0A2LrypVnZv9BJc7YdpyQ8ma1cE+AkhfmSzQ2TUMXYahUyH4Y78HSoWm+AL+UrL/2XoJawIG2oS063mntfyJe6VmHbhM7hpMf9PZSUIOUeiydixM2y2nAoO6cMaXqIjSxAeknrlpshh5qPDNbVxW+g+Y/M1Nl/tk5BpztgyMdFLO8ucDwG2Qhj8M5dwGhxpjC4hLB9+Ibo72orbRux/FpkmyBmhrn5XA4AvFvG8tmQnGGVDUphCg6aKvc5uZqBVSW94fPwmWP7itClN9pQTYbSJXnuJ4V63qbqbAqmKaJw6cq9nPsufYTnEuqIObFXOoBhgv1FNOLOPMEwO1yfy9A6W4JId5cC/9WdqZDFHCRNaQnXqB6szMHiXFNQcUH9KqcEFoAC9nrbmm6WLqpPVVaDIZ5WikZDSSIfKU7u2sfBHXNG4FdFsWQKTggTsrkTAUr4YwvyPiKKwasMqsOLmoLSjeKPNgxmIAHPuLgGn14S1YpFbPFJt/+vgs+JVQly4RZc1ia04oTIcZ446AoCAL5yKfUgQXSXt/m6tzdLLzR63a0qtv5CCgxQf5x4p070oEgJbGDdBo9cAvTTK8jEv0wDf4apNbGiuYsl0lKXpvbaCWbZVaBBtgoHFxlsMje8ls4/D/Tc8SKb4fLHcl/IN2KuItGZjYZntG7F5N2lyk1b3sbTWZ50579ZLxU3KXkl0AafDEO0LP/jUKAwm/hP/b868wLryLDwUMsJh6bscCJNPI5B3hwxn3W5gB+h6XOEuDEv6DzBv4svEqQV0u2POS3n45hEsE5p/zfZBPGWoNbx1x0CtZd00tQkFze02NVZ4AAMq6sdYMZ/sGWcPFnRvBF0cgiFjwJjhHncrmv1heai9llvUhJYkUvxU/QEs6SgZUIp9XyC8Bt/gYPpe8jvcpbHRXMUzaOnCFiz0nKSwsWhoEIImUJP6XgMfqBitfP0jYqtPAOfR9/YXIZITvHvoDpLK7sz4wQSghJyc9GcHW522jqsATsjb9J60zzH5QBAMdn6wKvOW5/qmjYdgDln9+2hFZV+C5JLm8Yp/Wec1fGnUuYAgVNiqLbZGyx7NVuVfOVSiQ6F0HUccJWKC8XKD7i99c9/8RQez8IgwCYWyWjf2kHUJ9CZ0snEKP8Usi8EH2Jwdj03cHvcN7NWPmktQbL3OVXzy+FF2dhsPu2sKbyoO4U1XwBUrd1G9jz88R/M3noeIyJsqaw3yWOA1uO65t08fC9amDreLeZY47DR+zf+FIHj/4UxaBZ0eClp8lV2jk9kZyt1tHjTwqx+6e8WKQdCXSlLxPwkeDozKJW3kNKBtkUHX6R00gpz4CF6MHLETXz3GtIMfBdtp8Es7v9e54VP4muiF2/E0WV4gjzjBjTqZYOidEFYF7hmuNGYWzDpcpgBJK/FyWWpBHvtKw+6i3zpu5Vwp8lY2dyGNsCkm1AdNuFgVxQNLz4UkSRx/H7XNa4wY7Ws6k6dvPu4naiTyFkLCse+EYiStvlDOc6oGNqPoAGwaVLUWK8aMG7ngxdtdNHikpEh4h/BULdb1NEfCj1baLMi2oJK0W6s4XIx/W13YAE7CMcbUOJvrx3EBl3uAvQnsujZvVOAqRJAhnb+Gnk0TZcpKpuJjvSxBgt3Ow==",
};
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
  const entryGuestLine = document.getElementById("entryGuestLine");
  const miniInviteEl = document.getElementById("miniCardInviteText");
  const mainMsgEl = document.getElementById("mainInviteMessage");
  const confirmNameInput = document.getElementById("confirmName");
  const wishNameInput = document.getElementById("wishSenderName");

  if (guest) {
    document.title = `Thiệp mời tốt nghiệp — Thân mời ${guest}`;
    if (coverNameEl) coverNameEl.textContent = guest;
    if (entryGuestLine) entryGuestLine.textContent = `Thân mời ${guest} đến chung vui`;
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

  // Synchronous play call inside user tap gesture (guarantees iOS Safari / Zalo WKWebView unlocks audio)
  function playSyncFromGesture() {
    const label = `♪ ${INVITATION_CONFIG.music.title} — ${INVITATION_CONFIG.music.artist}`;
    userMuted = false;
    if (!audio || audioFailed) return false;
    try {
      if (audio.readyState >= 1 && audio.currentTime < startTime - 0.1) {
        audio.currentTime = startTime;
        hasSeekedInitial = true;
      }
      audio.volume = 0.08;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (audio.currentTime < startTime - 0.25) {
            try { audio.currentTime = startTime; hasSeekedInitial = true; } catch { /* ignore */ }
          }
          fadeIn(0.08, 700);
          updateUI(true);
          removeUnlock();
          showToast(label);
        }).catch(() => {
          registerUnlock();
        });
      }
      return true;
    } catch {
      registerUnlock();
      return false;
    }
  }

  return {
    play,
    playSyncFromGesture,
    pause,
    tryAutoplayOnBoot: () => play(true, true),
    isPlaying: () => isPlaying,
  };
}

function initEntryCurtain(music) {
  const curtain = document.getElementById("entryCurtain");
  const openBtn = document.getElementById("entryOpenBtn");
  const silentBtn = document.getElementById("entrySilentBtn");
  if (!curtain) return;

  let closed = false;
  function dismiss(withMusic) {
    if (closed) return;
    closed = true;
    if (withMusic) {
      music.playSyncFromGesture();
      spawnConfettiBurst(16);
    }
    curtain.classList.add("is-opening");
    setTimeout(() => { curtain.hidden = true; }, 680);
  }

  openBtn?.addEventListener("click", (e) => { e.stopPropagation(); dismiss(true); });
  silentBtn?.addEventListener("click", (e) => { e.stopPropagation(); dismiss(false); });
  curtain.addEventListener("click", (e) => {
    if (e.target === curtain || e.target.closest(".entry-curtain-inner")) dismiss(true);
  });

  music.tryAutoplayOnBoot().then((started) => {
    if (!started && !closed) {
      curtain.hidden = false;
    }
  });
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
   8. WOW Scroll Engine: Progress, 3D Card Depth, Stickers & Confetti
   --------------------------------------------------------------------- */
function spawnConfettiBurst(count = 14) {
  if (PREFERS_REDUCED_MOTION) return;
  const layer = document.getElementById("confettiLayer");
  if (!layer) return;
  const palette = ["#D8B676", "#EBC7CD", "#C4CFBC", "#8E5663", "#FFF6E6"];
  const glyphs = ["✦", "♥", "✧"];
  const shellWidth = Math.min(window.innerWidth, 460);
  const leftOffset = Math.max(0, (window.innerWidth - shellWidth) * 0.5);

  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    const isGlyph = i % 4 === 0;
    el.className = `confetti-piece ${isGlyph ? "is-glyph" : (i % 2 === 0 ? "is-circle" : "")}`;
    if (isGlyph) {
      el.textContent = glyphs[i % glyphs.length];
      el.style.color = palette[i % palette.length];
    } else {
      const sz = 5 + Math.random() * 5;
      el.style.width = `${sz.toFixed(1)}px`;
      el.style.height = `${(i % 3 === 0 ? sz : sz * 0.58).toFixed(1)}px`;
      el.style.background = palette[i % palette.length];
    }
    el.style.left = `${(leftOffset + 18 + Math.random() * (shellWidth - 36)).toFixed(1)}px`;
    el.style.setProperty("--cf-dx", `${((Math.random() - 0.5) * 90).toFixed(1)}px`);
    el.style.setProperty("--cf-dy", `${(window.innerHeight * (0.58 + Math.random() * 0.34)).toFixed(0)}px`);
    el.style.setProperty("--cf-rot", `${((Math.random() > 0.5 ? 1 : -1) * (320 + Math.random() * 340)).toFixed(0)}deg`);
    el.style.setProperty("--cf-dur", `${(1.85 + Math.random() * 0.9).toFixed(2)}s`);
    el.style.setProperty("--cf-delay", `${(Math.random() * 0.35).toFixed(2)}s`);
    layer.appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }
}

function initScrollParallax() {
  if (PREFERS_REDUCED_MOTION) return;

  const progressBar = document.getElementById("scrollProgressBar");
  const parallaxItems = Array.from(document.querySelectorAll("[data-parallax-speed]"));
  const depthCards = Array.from(document.querySelectorAll(".scroll-depth-card"));
  const heroImg = document.querySelector(".location-hero-img");
  const heroBox = document.querySelector(".location-hero");
  const polaroidFrame = document.querySelector(".contact-photo-frame");
  const contactCard = document.querySelector(".scallop-portrait-card");
  const diaryGrid = document.querySelector(".diary-stagger-grid");
  const diaryLeft = document.querySelector(".diary-col-left");
  const diaryRight = document.querySelector(".diary-col-right");

  const ripSeam = document.getElementById("p1p2RipSeam");
  const threadPath = document.getElementById("scrollThreadPath");
  const threadDot = document.getElementById("scrollThreadDot");
  const ripFlecksLayer = document.getElementById("ripFlecksLayer");
  let threadLen = 0;
  let flecksSpawned = false;
  if (threadPath && typeof threadPath.getTotalLength === "function") {
    threadLen = threadPath.getTotalLength();
    threadPath.style.strokeDasharray = `${threadLen.toFixed(2)}`;
    threadPath.style.strokeDashoffset = `${threadLen.toFixed(2)}`;
  }

  function spawnRipFlecks() {
    if (!ripFlecksLayer || flecksSpawned) return;
    flecksSpawned = true;
    const colors = ["#FFFDF9", "#F7EAE8", "#D8B676", "#E6D5C3"];
    for (let i = 0; i < 8; i += 1) {
      const f = document.createElement("span");
      f.className = "rip-fleck";
      const w = 4 + Math.random() * 6;
      const h = 3 + Math.random() * 5;
      f.style.width = `${w.toFixed(1)}px`;
      f.style.height = `${h.toFixed(1)}px`;
      f.style.left = `${(16 + Math.random() * 68).toFixed(1)}%`;
      f.style.background = colors[i % colors.length];
      f.style.setProperty("--rf-dx", `${((Math.random() - 0.5) * 48).toFixed(1)}px`);
      f.style.setProperty("--rf-dy", `${(30 + Math.random() * 44).toFixed(1)}px`);
      f.style.setProperty("--rf-rot", `${((Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 220)).toFixed(0)}deg`);
      f.style.setProperty("--rf-dur", `${(1.1 + Math.random() * 0.6).toFixed(2)}s`);
      f.style.setProperty("--rf-delay", `${(Math.random() * 0.18).toFixed(2)}s`);
      ripFlecksLayer.appendChild(f);
      setTimeout(() => f.remove(), 2100);
    }
  }

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  let ticking = false;

  const update = () => {
    const vh = window.innerHeight || 800;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    if (progressBar) {
      progressBar.style.setProperty("--scroll-progress", clamp(window.scrollY / maxScroll, 0, 1).toFixed(4));
    }

    if (ripSeam) {
      const sr = ripSeam.getBoundingClientRect();
      const ripP = clamp((vh * 0.88 - sr.top) / (vh * 0.72), 0, 1);
      ripSeam.style.setProperty("--rip-open", ripP.toFixed(3));
      if (threadPath && threadLen > 0) {
        threadPath.style.strokeDashoffset = (threadLen * (1 - ripP)).toFixed(2);
        if (threadDot) {
          const pt = threadPath.getPointAtLength(threadLen * ripP);
          threadDot.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
          threadDot.setAttribute("opacity", ripP > 0.03 && ripP < 0.99 ? "1" : "0");
        }
      }
      if (ripP > 0.38) spawnRipFlecks();
    }

    parallaxItems.forEach((el) => {
      const r = el.getBoundingClientRect();
      const s = parseFloat(el.getAttribute("data-parallax-speed") || "0");
      const raw = (r.top + r.height * 0.5 - vh * 0.5) * s;
      el.style.setProperty("--parallax-y", `${clamp(raw, -26, 26).toFixed(1)}px`);
      el.style.setProperty("--lily-rot", `${clamp(raw * 0.16, -5, 5).toFixed(2)}deg`);
      el.style.setProperty("--sticker-tilt", `${clamp(raw * 0.18, -4.5, 4.5).toFixed(2)}deg`);
    });

    depthCards.forEach((card) => {
      const r = card.getBoundingClientRect();
      const p = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -1, 1);
      card.style.setProperty("--sp", p.toFixed(3));
      card.style.setProperty("--sp-abs", Math.abs(p).toFixed(3));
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

  // One-shot gentle champagne confetti at milestone sections
  if ("IntersectionObserver" in window) {
    const milestones = ["page2-invitation", "page7-board", "page8-diary"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const seen = new Set();
    const mObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !seen.has(entry.target.id)) {
            seen.add(entry.target.id);
            spawnConfettiBurst(12);
            mObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    milestones.forEach((el) => mObs.observe(el));
  }
}

function initInteractiveStickers() {
  const layer = document.getElementById("stickerBubbleLayer");
  const stickers = document.querySelectorAll(".scrap-sticker");
  if (!stickers.length) return;

  stickers.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      btn.classList.remove("is-popped");
      void btn.offsetWidth;
      btn.classList.add("is-popped");
      setTimeout(() => btn.classList.remove("is-popped"), 540);

      if (!layer) return;
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;

      // Mini sparkle burst around tapped sticker
      const glyphs = ["✦", "♥", "✧", "⋆"];
      for (let i = 0; i < 7; i += 1) {
        const sp = document.createElement("span");
        sp.className = "sticker-mini-burst";
        sp.textContent = glyphs[i % glyphs.length];
        const ang = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.35;
        const dist = 28 + Math.random() * 26;
        sp.style.left = `${cx.toFixed(1)}px`;
        sp.style.top = `${cy.toFixed(1)}px`;
        sp.style.fontSize = `${(11 + Math.random() * 5).toFixed(0)}px`;
        sp.style.setProperty("--bx", `${(Math.cos(ang) * dist).toFixed(1)}px`);
        sp.style.setProperty("--by", `${(Math.sin(ang) * dist - 14).toFixed(1)}px`);
        layer.appendChild(sp);
        setTimeout(() => sp.remove(), 900);
      }

      // Speech bubble clamped safely within viewport
      const msg = btn.getAttribute("data-sticker-msg") || "Hẹn gặp bạn ngày 09/01 ♥";
      layer.querySelectorAll(".sticker-speech-bubble").forEach((old) => old.remove());
      const bubble = document.createElement("div");
      bubble.className = "sticker-speech-bubble";
      bubble.textContent = msg;
      const clampedX = Math.max(108, Math.min(window.innerWidth - 108, cx));
      const clampedY = Math.max(58, r.top - 6);
      bubble.style.left = `${clampedX.toFixed(1)}px`;
      bubble.style.top = `${clampedY.toFixed(1)}px`;
      layer.appendChild(bubble);
      setTimeout(() => bubble.remove(), 2400);
    });
  });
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
      headers: { "Content-Type": "text/plain;charset=utf-8" },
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
    document.activeElement?.blur?.();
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
   10. Page 6 → Page 7: End-to-End Encrypted Wish Letters & Pinboard
   --------------------------------------------------------------------- */
function bytesToB64(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < arr.length; i += chunk) {
    bin += String.fromCharCode(...arr.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

async function encryptWishForOwner(plainText) {
  if (!window.crypto?.subtle) {
    throw new Error("Trình duyệt không hỗ trợ mã hóa bảo mật Web Crypto.");
  }
  const enc = new TextEncoder();
  const pubKey = await window.crypto.subtle.importKey(
    "jwk",
    OWNER_PUBLIC_JWK,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["encrypt"]
  );
  const aesKey = await window.crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
  const rawAes = await window.crypto.subtle.exportKey("raw", aesKey);
  const wrappedKey = await window.crypto.subtle.encrypt({ name: "RSA-OAEP" }, pubKey, rawAes);
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const ct = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, enc.encode(plainText));
  return JSON.stringify({
    v: 1,
    k: bytesToB64(wrappedKey),
    iv: bytesToB64(iv),
    ct: bytesToB64(ct),
  });
}

async function unlockOwnerPrivateKey(passcode) {
  if (!window.crypto?.subtle) {
    throw new Error("Web Crypto unavailable");
  }
  const enc = new TextEncoder();
  const baseKey = await window.crypto.subtle.importKey("raw", enc.encode(passcode), "PBKDF2", false, ["deriveKey"]);
  const wrapKey = await window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: b64ToBytes(OWNER_WRAPPED_PRIV.salt),
      iterations: 120000,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const rawPkcs8 = await window.crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64ToBytes(OWNER_WRAPPED_PRIV.iv) },
    wrapKey,
    b64ToBytes(OWNER_WRAPPED_PRIV.data)
  );
  return window.crypto.subtle.importKey(
    "pkcs8",
    rawPkcs8,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["decrypt"]
  );
}

async function decryptWishWithKey(encString, privateKey) {
  const payload = JSON.parse(encString);
  if (!payload || payload.v !== 1 || !payload.k || !payload.iv || !payload.ct) {
    throw new Error("Dữ liệu phong thư không hợp lệ.");
  }
  const rawAes = await window.crypto.subtle.decrypt(
    { name: "RSA-OAEP" },
    privateKey,
    b64ToBytes(payload.k)
  );
  const aesKey = await window.crypto.subtle.importKey(
    "raw",
    rawAes,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const plainBuf = await window.crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64ToBytes(payload.iv) },
    aesKey,
    b64ToBytes(payload.ct)
  );
  return new TextDecoder().decode(plainBuf);
}

function initWishesAndPinboard() {
  const form = document.getElementById("wishForm");
  const nameInput = document.getElementById("wishSenderName");
  const msgInput = document.getElementById("wishMessage");
  const errorEl = document.getElementById("wishError");
  const submitBtn = document.getElementById("wishSubmitBtn");

  const foldStage = document.getElementById("letterFoldStage");
  const foldingEnv = document.getElementById("foldingEnvelope");
  const foldSenderName = document.getElementById("foldSenderName");
  const foldCaption = document.getElementById("foldStatusCaption");
  const flyingLayer = document.getElementById("flyingLetterLayer");

  const boardPage = document.getElementById("page7-board");
  const pinboardFrame = document.getElementById("memoryPinboardFrame");
  const pinboardGrid = document.getElementById("pinboardGrid");
  const pinboardEmpty = document.getElementById("pinboardEmpty");
  const boardCountPill = document.getElementById("boardCountPill");
  const boardLockBadge = document.getElementById("boardLockBadge");
  const ownerUnlockBtn = document.getElementById("ownerUnlockBtn");

  const ownerAuthModal = document.getElementById("ownerAuthModal");
  const ownerAuthCloseBtn = document.getElementById("ownerAuthCloseBtn");
  const ownerAuthForm = document.getElementById("ownerAuthForm");
  const ownerPassInput = document.getElementById("ownerPassInput");
  const ownerAuthError = document.getElementById("ownerAuthError");
  const ownerAuthSubmitBtn = document.getElementById("ownerAuthSubmitBtn");

  const letterReadModal = document.getElementById("letterReadModal");
  const letterReadCloseBtn = document.getElementById("letterReadCloseBtn");
  const letterReadSender = document.getElementById("letterReadSender");
  const letterReadDate = document.getElementById("letterReadDate");
  const letterReadBody = document.getElementById("letterReadBody");
  const letterPrevBtn = document.getElementById("letterPrevBtn");
  const letterNextBtn = document.getElementById("letterNextBtn");
  const letterReadCounter = document.getElementById("letterReadCounter");

  if (!form || !pinboardGrid) return;

  const TINTS = ["tint-ivory", "tint-blush", "tint-sage"];
  const PINS = ["pin-brass", "pin-tape-blush", "pin-pearl", "pin-tape-sage"];
  const WAIT = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let ownerPrivateKey = null;
  let isAnimatingFlight = false;
  let activeLetterIndex = 0;

  function loadBoardItems() {
    try {
      const raw = JSON.parse(localStorage.getItem(BOARD_STORAGE_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter((item) => item && item.id && item.enc) : [];
    } catch {
      return [];
    }
  }

  function saveBoardItems(items) {
    try {
      localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(items.slice(0, 120)));
    } catch { /* ignore quota errors */ }
  }

  function mergeBoardItems(localItems, remoteItems) {
    const map = new Map();
    [...localItems, ...remoteItems].forEach((item) => {
      if (item && item.id && item.enc && !map.has(item.id)) {
        map.set(item.id, item);
      }
    });
    return Array.from(map.values()).sort((a, b) => {
      return (Date.parse(b.submittedAt || "") || 0) - (Date.parse(a.submittedAt || "") || 0);
    });
  }

  function formatDateVi(iso) {
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return "";
      return d.toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  }

  function buildPinNode(pinType) {
    const el = document.createElement("span");
    el.setAttribute("aria-hidden", "true");
    if (pinType === "pin-tape-blush" || pinType === "pin-tape-sage") {
      el.className = `pin-tape ${pinType}`;
    } else {
      el.className = `pin-tack ${pinType === "pin-pearl" ? "pin-pearl" : "pin-brass"}`;
    }
    return el;
  }

  function emitFlightSparkle(x, y) {
    if (!flyingLayer) return;
    const sp = document.createElement("span");
    sp.className = "flight-sparkle";
    const glyphs = ["✦", "✧", "♥"];
    sp.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    sp.style.left = `${(x + (Math.random() - 0.5) * 20).toFixed(1)}px`;
    sp.style.top = `${(y + (Math.random() - 0.5) * 14).toFixed(1)}px`;
    sp.style.fontSize = `${(10 + Math.random() * 6).toFixed(0)}px`;
    flyingLayer.appendChild(sp);
    setTimeout(() => sp.remove(), 700);
  }

  function renderPinboard({ hideId = null } = {}) {
    const items = loadBoardItems();
    const unlocked = Boolean(ownerPrivateKey);

    if (boardCountPill) boardCountPill.textContent = `${items.length} lá thư đã ghim`;
    if (boardLockBadge) {
      boardLockBadge.textContent = unlocked
        ? "🔓 Chế độ chủ thiệp (đã mở niêm phong)"
        : "🔒 Đã niêm phong riêng tư";
    }
    if (ownerUnlockBtn) {
      ownerUnlockBtn.textContent = unlocked ? "🔒 Khóa lại bảng thư" : "🔑 Chủ thiệp đọc thư";
    }
    pinboardFrame?.classList.toggle("is-unlocked", unlocked);
    if (pinboardEmpty) pinboardEmpty.hidden = items.length > 0;

    pinboardGrid.innerHTML = "";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pinned-env-card ${TINTS.includes(item.tint) ? item.tint : "tint-ivory"}`;
      btn.setAttribute("data-letter-id", item.id);
      btn.style.setProperty("--pin-rot", `${Number(item.rot || 0).toFixed(1)}deg`);
      btn.setAttribute(
        "aria-label",
        unlocked ? `Đọc thư từ ${item.name}` : `Phong thư đã niêm phong từ ${item.name}`
      );
      if (item.id === hideId) btn.classList.add("is-landing-target");

      const pinEl = buildPinNode(item.pin);
      const sealImg = document.createElement("img");
      sealImg.src = WAX_SEAL_ICON;
      sealImg.alt = "";
      sealImg.className = "pinned-env-seal";
      sealImg.setAttribute("aria-hidden", "true");

      const senderEl = document.createElement("span");
      senderEl.className = "pinned-env-sender";
      senderEl.textContent = item.name || "Khách mời";

      const statusEl = document.createElement("span");
      statusEl.className = "pinned-env-status";
      statusEl.textContent = unlocked ? "💌 Chạm để đọc" : "🔒 Đã niêm phong";

      btn.append(pinEl, sealImg, senderEl, statusEl);
      btn.addEventListener("click", () => handleCardTap(item.id, btn));
      pinboardGrid.appendChild(btn);
    });
  }

  async function openLetterAt(index) {
    const items = loadBoardItems();
    if (!ownerPrivateKey || !items.length || !letterReadModal) return;
    activeLetterIndex = (index + items.length) % items.length;
    const item = items[activeLetterIndex];
    if (letterReadSender) letterReadSender.textContent = item.name || "Khách mời";
    if (letterReadDate) letterReadDate.textContent = formatDateVi(item.submittedAt);
    if (letterReadCounter) letterReadCounter.textContent = `${activeLetterIndex + 1} / ${items.length}`;
    if (letterReadBody) letterReadBody.textContent = "Đang mở niêm phong...";
    if (letterPrevBtn) letterPrevBtn.disabled = items.length <= 1;
    if (letterNextBtn) letterNextBtn.disabled = items.length <= 1;
    letterReadModal.hidden = false;

    try {
      const text = await decryptWishWithKey(item.enc, ownerPrivateKey);
      if (letterReadBody) letterReadBody.textContent = text;
    } catch {
      if (letterReadBody) letterReadBody.textContent = "Không thể giải mã lá thư này.";
    }
  }

  function handleCardTap(letterId, btnEl) {
    if (!ownerPrivateKey) {
      btnEl.classList.remove("locked-wiggle");
      void btnEl.offsetWidth;
      btnEl.classList.add("locked-wiggle");
      setTimeout(() => btnEl.classList.remove("locked-wiggle"), 460);
      showToast("🔒 Chỉ Quỳnh Hương mở đọc được ♥");
      return;
    }
    const items = loadBoardItems();
    const idx = items.findIndex((x) => x.id === letterId);
    if (idx >= 0) openLetterAt(idx);
  }

  async function runFoldAndFlySequence(newItem) {
    if (PREFERS_REDUCED_MOTION || !foldStage || !foldingEnv || !flyingLayer || !boardPage) {
      form.hidden = false;
      msgInput.value = "";
      renderPinboard();
      boardPage?.scrollIntoView({ behavior: "smooth" });
      showToast("Đã niêm phong & ghim thư lên bảng lưu bút ♥");
      return;
    }

    isAnimatingFlight = true;
    try {
      // Act 1: 3D Fold & Wax-Seal Stamp (0–820ms)
      form.hidden = true;
      foldStage.hidden = false;
      foldingEnv.className = `folding-envelope ${newItem.tint}`;
      if (foldSenderName) foldSenderName.textContent = newItem.name;
      if (foldCaption) foldCaption.textContent = "Đang gấp gọn lá thư...";
      void foldingEnv.offsetWidth;

      await WAIT(30);
      foldingEnv.classList.add("phase-tuck");
      await WAIT(270);
      if (foldCaption) foldCaption.textContent = "Đang gập nắp phong bì...";
      foldingEnv.classList.add("phase-close");
      await WAIT(260);
      if (foldCaption) foldCaption.textContent = "Đóng dấu sáp niêm phong riêng tư...";
      foldingEnv.classList.add("phase-seal");
      await WAIT(290);

      // Prepare target slot hidden so we can fly directly into its live viewport coordinates
      renderPinboard({ hideId: newItem.id });
      const targetCard = pinboardGrid.querySelector(`[data-letter-id="${CSS.escape(newItem.id)}"]`);
      const startRect = foldingEnv.getBoundingClientRect();

      // Create flying clone styled identically to pinned card
      const flyer = document.createElement("div");
      flyer.className = `flying-mini-env ${newItem.tint}`;
      const flyerSeal = document.createElement("img");
      flyerSeal.src = WAX_SEAL_ICON;
      flyerSeal.alt = "";
      const flyerSender = document.createElement("span");
      flyerSender.textContent = newItem.name;
      flyer.append(flyerSeal, flyerSender);
      flyer.style.width = `${startRect.width.toFixed(1)}px`;
      flyer.style.height = `${startRect.height.toFixed(1)}px`;
      flyer.style.transform = `translate3d(${startRect.left.toFixed(1)}px, ${startRect.top.toFixed(1)}px, 0) rotate(-1.5deg)`;
      flyingLayer.appendChild(flyer);

      // Restore Page 6 form behind the flying envelope
      foldStage.hidden = true;
      foldingEnv.className = "folding-envelope tint-ivory";
      form.hidden = false;
      msgInput.value = "";

      // Compute target scroll so Page 7 pinboard is comfortably framed
      const startScrollY = window.scrollY;
      const frameRectBefore = (pinboardFrame || boardPage).getBoundingClientRect();
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const desiredFrameTop = Math.max(68, (window.innerHeight - Math.min(frameRectBefore.height, 420)) * 0.42);
      const targetScrollY = Math.max(
        0,
        Math.min(maxScroll, startScrollY + frameRectBefore.top - desiredFrameTop)
      );

      // Act 2: Live-tracked curved Bézier flight synced with smooth instant-step scrolling (1050ms)
      const duration = 1050;
      const t0 = performance.now();
      let lastSparkle = 0;

      await new Promise((resolve) => {
        const step = (now) => {
          const rawT = Math.min(1, (now - t0) / duration);
          const e = easeInOutCubic(rawT);

          // Use behavior: "instant" so html { scroll-behavior: smooth } never fights per-frame tracking
          window.scrollTo({ top: lerp(startScrollY, targetScrollY, e), behavior: "instant" });

          const endRect = targetCard ? targetCard.getBoundingClientRect() : startRect;
          const arcX = Math.sin(rawT * Math.PI) * 34;
          const arcY = -Math.sin(rawT * Math.PI) * 18;
          const curX = lerp(startRect.left, endRect.left, e) + arcX;
          const curY = lerp(startRect.top, endRect.top, e) + arcY;
          const curW = lerp(startRect.width, endRect.width, e);
          const curH = lerp(startRect.height, endRect.height, e);
          const rot = lerp(-1.5, Number(newItem.rot || 0), e) + Math.sin(rawT * Math.PI) * 10;

          flyer.style.width = `${curW.toFixed(1)}px`;
          flyer.style.height = `${curH.toFixed(1)}px`;
          flyer.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;

          if (now - lastSparkle > 95 && rawT < 0.92) {
            emitFlightSparkle(curX + curW * 0.5, curY + curH * 0.48);
            lastSparkle = now;
          }

          if (rawT < 1) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        };
        requestAnimationFrame(step);
      });

      // Act 3: Seamless pin-snap handoff & wobble
      flyer.remove();
      if (targetCard) {
        targetCard.classList.remove("is-landing-target");
        targetCard.classList.add("just-landed");
        setTimeout(() => targetCard.classList.remove("just-landed"), 820);
      }
      showToast("Đã ghim thư niêm phong ♥");
    } finally {
      isAnimatingFlight = false;
    }
  }

  document.querySelectorAll(".wish-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      msgInput.value = chip.getAttribute("data-wish") || "";
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isAnimatingFlight) return;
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
    document.activeElement?.blur?.();

    submitBtn.disabled = true;
    submitBtn.textContent = "Đang niêm phong riêng tư...";
    try {
      const encPayload = await encryptWishForOwner(wish);
      await WAIT(120);
      const items = loadBoardItems();
      const idx = items.length;
      const newItem = {
        id: `w_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name,
        enc: encPayload,
        tint: TINTS[idx % TINTS.length],
        pin: PINS[idx % PINS.length],
        rot: Number(((idx % 2 === 0 ? -1 : 1) * (1.2 + (idx % 3) * 0.9)).toFixed(1)),
        submittedAt: new Date().toISOString(),
      };

      const updated = [newItem, ...items];
      saveBoardItems(updated);

      // Send strictly encrypted ciphertext to Google Apps Script (if configured)
      postToWebhook({ type: "wish_sealed", ...newItem });

      submitBtn.disabled = false;
      submitBtn.textContent = "Niêm phong & Ghim lời chúc ♥";
      await runFoldAndFlySequence(newItem);
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Niêm phong & Ghim lời chúc ♥";
      errorEl.textContent = err?.message || "Chưa thể niêm phong lời chúc, bạn thử lại nhé!";
    }
  });

  // Owner auth modal controls
  ownerUnlockBtn?.addEventListener("click", () => {
    if (ownerPrivateKey) {
      ownerPrivateKey = null;
      if (letterReadModal) letterReadModal.hidden = true;
      renderPinboard();
      showToast("Đã khóa lại bảng thư riêng tư");
      return;
    }
    if (!ownerAuthModal) return;
    if (ownerPassInput) ownerPassInput.value = "";
    if (ownerAuthError) ownerAuthError.textContent = "";
    ownerAuthModal.hidden = false;
    setTimeout(() => ownerPassInput?.focus(), 60);
  });

  ownerAuthCloseBtn?.addEventListener("click", () => { if (ownerAuthModal) ownerAuthModal.hidden = true; });
  ownerAuthModal?.addEventListener("click", (e) => {
    if (e.target === ownerAuthModal) ownerAuthModal.hidden = true;
  });

  ownerAuthForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pass = (ownerPassInput?.value || "").trim();
    if (!pass) {
      if (ownerAuthError) ownerAuthError.textContent = "Bạn vui lòng nhập mật mã chủ thiệp nhé!";
      ownerPassInput?.focus();
      return;
    }
    if (ownerAuthError) ownerAuthError.textContent = "";
    document.activeElement?.blur?.();
    if (ownerAuthSubmitBtn) {
      ownerAuthSubmitBtn.disabled = true;
      ownerAuthSubmitBtn.textContent = "Đang kiểm tra mật mã...";
    }
    try {
      ownerPrivateKey = await unlockOwnerPrivateKey(pass);
      if (ownerAuthModal) ownerAuthModal.hidden = true;
      if (ownerPassInput) ownerPassInput.value = "";
      renderPinboard();
      showToast("Đã mở niêm phong — Chạm vào từng phong thư để đọc ♥");
    } catch {
      if (ownerAuthError) {
        ownerAuthError.textContent = "Mật mã chưa đúng — chỉ chủ thiệp mới mở đọc được nhé!";
      }
      ownerPassInput?.select();
    } finally {
      if (ownerAuthSubmitBtn) {
        ownerAuthSubmitBtn.disabled = false;
        ownerAuthSubmitBtn.textContent = "Mở niêm phong thư";
      }
    }
  });

  // Letter reader modal controls
  letterReadCloseBtn?.addEventListener("click", () => { if (letterReadModal) letterReadModal.hidden = true; });
  letterReadModal?.addEventListener("click", (e) => {
    if (e.target === letterReadModal) letterReadModal.hidden = true;
  });
  letterPrevBtn?.addEventListener("click", () => openLetterAt(activeLetterIndex - 1));
  letterNextBtn?.addEventListener("click", () => openLetterAt(activeLetterIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (ownerAuthModal && !ownerAuthModal.hidden && e.key === "Escape") {
      ownerAuthModal.hidden = true;
      return;
    }
    if (letterReadModal && !letterReadModal.hidden) {
      if (e.key === "Escape") letterReadModal.hidden = true;
      if (e.key === "ArrowLeft") openLetterAt(activeLetterIndex - 1);
      if (e.key === "ArrowRight") openLetterAt(activeLetterIndex + 1);
    }
  });

  // Optional cross-device board sync via Google Apps Script GET endpoint
  async function syncRemoteBoard() {
    if (!INVITATION_CONFIG.rsvpWebhookUrl) return;
    try {
      const sep = INVITATION_CONFIG.rsvpWebhookUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${INVITATION_CONFIG.rsvpWebhookUrl}${sep}action=board`);
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data?.items) && data.items.length) {
        const merged = mergeBoardItems(loadBoardItems(), data.items);
        saveBoardItems(merged);
        if (!isAnimatingFlight) renderPinboard();
      }
    } catch { /* stay on local cache */ }
  }

  renderPinboard();
  syncRemoteBoard();
}

/* ---------------------------------------------------------------------
   11. Page 8: 11-Photo Lightbox & Page 9: Sky Stars + Scroll Top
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
  const page9 = document.getElementById("page9-thankyou");
  const layer = document.getElementById("wishStarsLayer");

  page9?.addEventListener("click", (e) => {
    if (e.target.closest("button, a") || !layer) return;
    const rect = page9.getBoundingClientRect();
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
  initEntryCurtain(music);
  initGoldenDustCanvas();
  initEnvelope(music);
  initCalendarDownload();
  initScrollParallax();
  initInteractiveStickers();
  initConfirmPage();
  initWishesAndPinboard();
  initLightbox();
  initThankYouPage();
});
