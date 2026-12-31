/* =====================================================================
   GRADUATION INVITATION — CONFIG, 2.5D SPATIAL ENGINE & AUDIO
   Chỉnh sửa nhanh toàn bộ thông tin sự kiện tại khối INVITATION_CONFIG.
   ===================================================================== */

const INVITATION_CONFIG = {
  graduateName: "Hồ Quỳnh Hương",
  universityVi: "ĐẠI HỌC NGÂN HÀNG TP.HCM (HUB)",
  universityShortVi: "ĐẠI HỌC NGÂN HÀNG\nTP.HCM",
  universityEn: "HO CHI MINH UNIVERSITY OF BANKING",

  dateDay: "18",
  dateMonth: "July",
  dateYear: "2026",
  isoStart: "20260718T020000Z", // 09:00 AM GMT+7
  isoEnd: "20260718T043000Z",   // 11:30 AM GMT+7
  timeRange: "09:00 AM - 11:30 AM",

  addressShort: "56 HOÀNG DIỆU 2, TP. THỦ ĐỨC",
  addressFull: "56 Hoàng Diệu 2, Linh Chiểu, TP. Thủ Đức",
  googleMapsUrl: "https://maps.google.com/?q=56+Hoang+Dieu+2+Thu+Duc+HCMC",

  miniCardInvite: "Thân mời bạn đến\ndự lễ tốt nghiệp",
  mainInviteBody:
    "Thật hạnh phúc khi được mời bạn đến chung vui\ntrong ngày lễ tốt nghiệp của mình.\nSự hiện diện của bạn sẽ làm khoảnh khắc này\nthêm trọn vẹn.",

  contactNote: "Liên hệ với mình khi tới nhé!",
  phoneDisplay: "0909 123 456",
  phoneHref: "tel:0909123456",
  facebookDisplay: "Hồ Quỳnh Hương",
  facebookHref: "https://facebook.com",
  instagramDisplay: "@quynhhuong",
  instagramHref: "https://instagram.com/quynhhuong",

  // Dán URL Google Apps Script / Web3Forms nếu muốn nhận RSVP online.
  // Để trống "" thì hệ thống tự động lưu trên localStorage trình duyệt.
  rsvpWebhookUrl: "",

  music: {
    title: "Hampstead",
    artist: "Ariana Grande",
    src: "./assets/audio/hampstead.mp3",
    startTime: 8.5, // Bỏ qua 8.5s tiếng ồn đầu, vào thẳng tiếng Piano & giọng hát
    volume: 0.72,
  },
};

const GALLERY_PHOTOS = [
  {
    src: "./assets/05_graduation_photos/photo_04_seated_tulle_gown.jpg",
    caption: "Khoảnh khắc tốt nghiệp tại sân trường HUB",
  },
  {
    src: "./assets/05_graduation_photos/photo_01_corridor_turn_smile.jpg",
    caption: "Hành lang đầy nắng — Celebration of Hồ Quỳnh Hương",
  },
  {
    src: "./assets/05_graduation_photos/photo_07_golden_hour_full.jpg",
    caption: "Nắng chiều vàng — Golden hour portrait",
  },
  {
    src: "./assets/05_graduation_photos/photo_03_hub_campus_gown.jpg",
    caption: "Thanh xuân tại Đại học Ngân hàng TP.HCM",
  },
  {
    src: "./assets/05_graduation_photos/photo_06_corridor_pillar_diploma.jpg",
    caption: "Tự hào cầm trên tay tấm bằng cử nhân",
  },
  {
    src: "./assets/05_graduation_photos/photo_09_golden_hour_collage3.jpg",
    caption: "Ba khoảnh khắc hoàng hôn đáng nhớ",
  },
  {
    src: "./assets/05_graduation_photos/photo_02_hub_sunlit_profile.jpg",
    caption: "Nụ cười rạng rỡ dưới ánh nắng sớm",
  },
  {
    src: "./assets/05_graduation_photos/photo_05_corridor_diploma_wide.jpg",
    caption: "Ngày lễ tốt nghiệp — 18 July 2026",
  },
  {
    src: "./assets/05_graduation_photos/photo_08_hub_diploma_smile.jpg",
    caption: "Cảm ơn bạn đã luôn đồng hành",
  },
  {
    src: "./assets/05_graduation_photos/photo_10_golden_hour_portrait.jpg",
    caption: "With love — Thank you for coming",
  },
];

const RSVP_STORAGE_KEY = "graduation_rsvp_entries";
const MUSIC_ON_ICON = "./assets/04_icons_svg_and_png/svg/icon_music_on.svg";
const MUSIC_OFF_ICON = "./assets/04_icons_svg_and_png/svg/icon_music_off.svg";
const PREFERS_REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------------
   1. Populate DOM from INVITATION_CONFIG
   --------------------------------------------------------------------- */
function applyConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    const val = INVITATION_CONFIG[key];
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
    const key = el.getAttribute("data-config-href");
    if (INVITATION_CONFIG[key]) {
      el.setAttribute("href", INVITATION_CONFIG[key]);
    }
  });
}

/* ---------------------------------------------------------------------
   2. Editorial Toast Helper
   --------------------------------------------------------------------- */
let toastTimer = null;
function showToast(message, duration = 3000) {
  const pill = document.getElementById("toastPill");
  if (!pill) return;
  pill.textContent = message;
  pill.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    pill.classList.remove("is-visible");
  }, duration);
}

/* ---------------------------------------------------------------------
   3. Background Music Controller (Autoplay 0:08.5 + Instant Unlock)
   --------------------------------------------------------------------- */
function createMusicController() {
  const audio = document.getElementById("bgmAudio");
  const toggleBtn = document.getElementById("musicToggleBtn");
  const iconEl = document.getElementById("musicIcon");
  const startTime = Number(INVITATION_CONFIG.music.startTime || 0);
  const targetVolume = Number(INVITATION_CONFIG.music.volume || 0.72);

  if (audio && INVITATION_CONFIG.music.src) {
    audio.src = INVITATION_CONFIG.music.src;
  }

  let isPlaying = false;
  let userMuted = false;
  let audioFailed = false;
  let hasSeekedInitial = false;
  let fadeInterval = null;
  let unlockListenersActive = false;

  // Fallback warm felt-piano ambient pad (used only if MP3 fails to load)
  let audioCtx = null;
  let masterGain = null;
  let chordTimer = null;
  let chordStep = 0;

  const CHORDS = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [146.83, 220.0, 261.63, 349.23], // Dm7
    [196.0, 233.08, 293.66, 349.23], // Gm7
    [130.81, 196.0, 246.94, 329.63], // Cmaj7
  ];

  const UNLOCK_EVENTS = ["pointerdown", "touchstart", "mousedown", "wheel", "keydown", "click"];

  function updateUI(playing) {
    isPlaying = playing;
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(playing));
    }
    if (iconEl) {
      iconEl.src = playing ? MUSIC_ON_ICON : MUSIC_OFF_ICON;
    }
  }

  function seekToStart(force = false) {
    if (!audio || audioFailed || startTime <= 0) return;
    const doSeek = () => {
      try {
        if (force || !hasSeekedInitial || audio.currentTime < startTime - 0.1) {
          audio.currentTime = startTime;
          hasSeekedInitial = true;
        }
      } catch {
        // Ignore transient seek errors before range data arrives
      }
    };
    if (audio.readyState >= 1) {
      doSeek();
    } else {
      audio.addEventListener("loadedmetadata", doSeek, { once: true });
    }
  }

  function removeUnlockListeners() {
    if (!unlockListenersActive) return;
    unlockListenersActive = false;
    UNLOCK_EVENTS.forEach((evt) => {
      window.removeEventListener(evt, handleFirstGesture, true);
    });
  }

  function handleFirstGesture(e) {
    // Let direct click on music button be handled by toggle listener
    if (toggleBtn && e.target && toggleBtn.contains(e.target)) {
      removeUnlockListeners();
      return;
    }
    if (userMuted || isPlaying) {
      removeUnlockListeners();
      return;
    }
    play(true).then((started) => {
      if (started) removeUnlockListeners();
    });
  }

  function registerUnlockListeners() {
    if (unlockListenersActive) return;
    unlockListenersActive = true;
    UNLOCK_EVENTS.forEach((evt) => {
      window.addEventListener(evt, handleFirstGesture, { capture: true, passive: true });
    });
  }

  function startFallbackPiano() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.001;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.055, now + 0.85);

    const playChord = () => {
      if (!audioCtx || !masterGain) return;
      const notes = CHORDS[chordStep % CHORDS.length];
      chordStep += 1;
      const t0 = audioCtx.currentTime;
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, t0);
        noteGain.gain.setValueAtTime(0.0001, t0 + i * 0.14);
        noteGain.gain.exponentialRampToValueAtTime(0.26, t0 + i * 0.14 + 0.25);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.6);
        osc.connect(noteGain);
        noteGain.connect(masterGain);
        osc.start(t0 + i * 0.14);
        osc.stop(t0 + 3.8);
      });
    };

    playChord();
    clearInterval(chordTimer);
    chordTimer = setInterval(playChord, 3800);
    return true;
  }

  function stopFallbackPiano() {
    clearInterval(chordTimer);
    chordTimer = null;
    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.001), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  function fadeAudioIn(from = 0.06, durationMs = 850) {
    if (!audio) return;
    clearInterval(fadeInterval);
    audio.volume = from;
    const stepMs = 40;
    const steps = Math.max(1, durationMs / stepMs);
    const delta = (targetVolume - from) / steps;
    fadeInterval = setInterval(() => {
      if (audio.volume + delta >= targetVolume) {
        audio.volume = targetVolume;
        clearInterval(fadeInterval);
      } else {
        audio.volume = Math.min(targetVolume, audio.volume + delta);
      }
    }, stepMs);
  }

  if (audio) {
    audio.addEventListener("error", () => {
      audioFailed = true;
    });

    // Seamless custom loop back to 0:08.5 (never replays 0:00-0:08.5 pub noise)
    audio.addEventListener("ended", () => {
      if (userMuted) return;
      seekToStart(true);
      audio.play().catch(() => {});
    });

    audio.addEventListener("timeupdate", () => {
      if (
        !audioFailed &&
        !userMuted &&
        Number.isFinite(audio.duration) &&
        audio.duration > startTime + 5 &&
        audio.currentTime >= audio.duration - 0.18
      ) {
        try {
          audio.currentTime = startTime;
        } catch {
          // Wait for ended fallback
        }
      }
    });

    // Pre-seek as soon as metadata is loaded
    audio.addEventListener(
      "loadedmetadata",
      () => {
        if (!hasSeekedInitial && audio.currentTime < startTime - 0.1) {
          try {
            audio.currentTime = startTime;
            hasSeekedInitial = true;
          } catch {
            // Will seek right before play
          }
        }
      },
      { once: true }
    );
  }

  async function play(announce = true, fromAutoplay = false) {
    const label = `♪ ${INVITATION_CONFIG.music.title} — ${INVITATION_CONFIG.music.artist}`;
    userMuted = false;

    if (audio && !audioFailed) {
      seekToStart(false);
      try {
        await audio.play();
        if (audio.currentTime < startTime - 0.25) {
          try {
            audio.currentTime = startTime;
            hasSeekedInitial = true;
          } catch {
            // Ignore
          }
        }
        fadeAudioIn(0.06, fromAutoplay ? 900 : 650);
        updateUI(true);
        removeUnlockListeners();
        if (announce) showToast(label);
        return true;
      } catch (err) {
        // Browser cold-autoplay block (NotAllowedError) is NOT a file error
        if (err && err.name === "NotAllowedError") {
          registerUnlockListeners();
          if (fromAutoplay) {
            showToast("♪ Chạm nhẹ màn hình để bật nhạc Hampstead", 4200);
          }
          return false;
        }
        // Only fall back to felt piano on actual decode/load failures
        if (!fromAutoplay && audio.error) {
          audioFailed = true;
        } else if (fromAutoplay) {
          registerUnlockListeners();
          return false;
        }
      }
    }

    if (audioFailed && startFallbackPiano()) {
      updateUI(true);
      removeUnlockListeners();
      if (announce) showToast(label);
      return true;
    }
    return false;
  }

  function pause() {
    userMuted = true;
    removeUnlockListeners();
    clearInterval(fadeInterval);
    if (audio) audio.pause();
    stopFallbackPiano();
    updateUI(false);
    showToast("Đã tắt nhạc nền", 1800);
  }

  function tryAutoplayOnBoot() {
    play(true, true);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        pause();
      } else {
        play(true, false);
      }
    });
  }

  return { play, pause, tryAutoplayOnBoot, isPlaying: () => isPlaying };
}

/* ---------------------------------------------------------------------
   4. Golden Micro-Dust Canvas (3-Depth Atmospheric Motes, 60fps)
   --------------------------------------------------------------------- */
function initGoldenDustCanvas() {
  const canvas = document.getElementById("goldenDustCanvas");
  if (!canvas || PREFERS_REDUCED_MOTION) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let scrollBoost = 0;
  let lastScrollY = window.scrollY || 0;

  const COLORS = [
    [255, 244, 214], // warm champagne
    [255, 250, 240], // sunlit ivory
    [226, 198, 174], // antique gold
  ];

  const MOTES = Array.from({ length: 26 }, () => {
    const depth = 0.4 + Math.random() * 0.95; // 3-tier depth feel
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    return {
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + depth * 1.45,
      depth,
      speedY: (0.00018 + Math.random() * 0.00028) * depth,
      swayAmp: 0.008 + Math.random() * 0.018,
      swayFreq: 0.0005 + Math.random() * 0.0009,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.22 + depth * 0.26,
      color,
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
    scrollBoost *= 0.92;

    for (let i = 0; i < MOTES.length; i += 1) {
      const m = MOTES[i];
      m.y -= m.speedY + scrollBoost * m.depth * 0.000045;
      if (m.y < -0.04) {
        m.y = 1.04;
        m.x = Math.random();
      } else if (m.y > 1.06) {
        m.y = -0.02;
        m.x = Math.random();
      }

      const drawX = (m.x + Math.sin(now * m.swayFreq + m.phase) * m.swayAmp) * width;
      const drawY = m.y * height;
      const twinkle = 0.72 + Math.sin(now * 0.0018 + m.phase) * 0.28;
      const alpha = m.baseAlpha * twinkle;

      const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, m.r * 3.1);
      grad.addColorStop(0, `rgba(${m.color[0]}, ${m.color[1]}, ${m.color[2]}, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(${m.color[0]}, ${m.color[1]}, ${m.color[2]}, ${(alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${m.color[0]}, ${m.color[1]}, ${m.color[2]}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(drawX, drawY, m.r * 3.1, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "scroll",
    () => {
      const sy = window.scrollY || 0;
      const delta = sy - lastScrollY;
      lastScrollY = sy;
      scrollBoost = Math.max(-28, Math.min(28, scrollBoost + delta * 0.4));
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!rafId) {
      rafId = requestAnimationFrame(frame);
    }
  });

  rafId = requestAnimationFrame(frame);
}

/* ---------------------------------------------------------------------
   5. Page 1: Multi-Plane Spatial 2.5D Tilt (Orbit + Pointer + Gyro)
   --------------------------------------------------------------------- */
function initSpatialCoverStage() {
  const cover = document.getElementById("page1-cover");
  if (!cover || PREFERS_REDUCED_MOTION) return;

  let isVisible = true;
  let rafId = null;
  let userPx = 0;
  let userPy = 0;
  let currentPx = 0;
  let currentPy = 0;
  let pointerActive = false;
  let touchOrigin = null;

  function render(now) {
    if (!isVisible) {
      rafId = null;
      return;
    }
    const orbitX = Math.sin(now * 0.00105) * 0.34;
    const orbitY = Math.cos(now * 0.00082) * 0.28;
    const targetX = pointerActive ? userPx * 0.82 + orbitX * 0.28 : orbitX + userPx * 0.4;
    const targetY = pointerActive ? userPy * 0.82 + orbitY * 0.28 : orbitY + userPy * 0.4;

    currentPx += (targetX - currentPx) * 0.085;
    currentPy += (targetY - currentPy) * 0.085;

    cover.style.setProperty("--px", currentPx.toFixed(4));
    cover.style.setProperty("--py", currentPy.toFixed(4));
    cover.style.setProperty("--rx", (currentPx * 8.5).toFixed(2));
    cover.style.setProperty("--ry", (-currentPy * 6.8).toFixed(2));

    rafId = requestAnimationFrame(render);
  }

  cover.addEventListener("pointermove", (e) => {
    const rect = cover.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    userPx = Math.max(-1, Math.min(1, nx));
    userPy = Math.max(-1, Math.min(1, ny));
    pointerActive = true;
  });

  cover.addEventListener("pointerleave", () => {
    pointerActive = false;
    userPx = 0;
    userPy = 0;
  });

  cover.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches[0]) {
        touchOrigin = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    },
    { passive: true }
  );

  cover.addEventListener(
    "touchmove",
    (e) => {
      if (!touchOrigin || !e.touches[0]) return;
      const dx = (e.touches[0].clientX - touchOrigin.x) / 140;
      const dy = (e.touches[0].clientY - touchOrigin.y) / 180;
      userPx = Math.max(-1, Math.min(1, dx));
      userPy = Math.max(-1, Math.min(1, dy));
      pointerActive = true;
    },
    { passive: true }
  );

  cover.addEventListener("touchend", () => {
    touchOrigin = null;
    pointerActive = false;
    userPx = 0;
    userPy = 0;
  });

  // Gentle gyroscope parallax on supported mobile devices
  window.addEventListener(
    "deviceorientation",
    (e) => {
      if (pointerActive || e.gamma == null || e.beta == null) return;
      userPx = Math.max(-1, Math.min(1, e.gamma / 28));
      userPy = Math.max(-1, Math.min(1, (e.beta - 42) / 30));
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(cover);
  }

  rafId = requestAnimationFrame(render);
}

/* ---------------------------------------------------------------------
   6. Page 1: Interactive 3D Envelope, Seal Particle Burst & Card Focus
   --------------------------------------------------------------------- */
function spawnSealBurst() {
  const layer = document.getElementById("sealParticleLayer");
  if (!layer) return;

  layer.innerHTML = "";

  // Champagne shockwave ring
  const ring = document.createElement("span");
  ring.className = "seal-shockwave";
  layer.appendChild(ring);

  // 16 radial golden micro-dust dots
  const count = 16;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "seal-dust-dot";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const distance = 42 + Math.random() * 68;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 12;
    const size = 2.5 + Math.random() * 4.5;
    const delay = Math.random() * 0.14;

    dot.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    dot.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    dot.style.setProperty("--size", `${size.toFixed(1)}px`);
    dot.style.setProperty("--delay", `${delay.toFixed(2)}s`);
    layer.appendChild(dot);
  }

  setTimeout(() => {
    layer.innerHTML = "";
  }, 1500);
}

function initEnvelope(music) {
  const stage = document.getElementById("envelopeStage");
  const sealBtn = document.getElementById("waxSealBtn");
  const ctaBtn = document.getElementById("coverCtaBtn");
  const ctaText = document.getElementById("coverCtaText");
  const page2 = document.getElementById("page2-invitation");
  const photoboothCard = document.getElementById("photoboothCard");
  const miniInviteCard = document.getElementById("miniInviteCard");

  if (!stage || !sealBtn) return;

  let opened = false;

  function clearCardFocus() {
    photoboothCard?.classList.remove("is-focused");
    miniInviteCard?.classList.remove("is-focused");
    stage.classList.remove("has-focus");
  }

  function toggleCardFocus(card, other) {
    if (!opened || !card) return;
    const willFocus = !card.classList.contains("is-focused");
    other?.classList.remove("is-focused");
    card.classList.toggle("is-focused", willFocus);
    stage.classList.toggle("has-focus", willFocus);
  }

  function openEnvelope() {
    if (opened) {
      if (page2) page2.scrollIntoView({ behavior: "smooth" });
      return;
    }
    opened = true;
    sealBtn.classList.add("is-pressed");
    spawnSealBurst();
    setTimeout(() => sealBtn.classList.remove("is-pressed"), 260);

    stage.classList.add("is-open");
    sealBtn.setAttribute("aria-expanded", "true");
    sealBtn.setAttribute("aria-label", "Cuộn xuống xem thiệp mời chính");
    if (ctaText) ctaText.textContent = "SCROLL TO EXPLORE";
    if (ctaBtn) ctaBtn.classList.add("is-opened");
    if (music && !music.isPlaying()) {
      music.play(true, false);
    }
  }

  sealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelope();
  });

  if (photoboothCard) {
    photoboothCard.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCardFocus(photoboothCard, miniInviteCard);
    });
    photoboothCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCardFocus(photoboothCard, miniInviteCard);
      }
    });
  }

  if (miniInviteCard) {
    miniInviteCard.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCardFocus(miniInviteCard, photoboothCard);
    });
    miniInviteCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCardFocus(miniInviteCard, photoboothCard);
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (!stage.classList.contains("has-focus")) return;
    if (
      photoboothCard?.contains(e.target) ||
      miniInviteCard?.contains(e.target)
    ) {
      return;
    }
    clearCardFocus();
  });

  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      if (!opened) {
        openEnvelope();
      } else if (page2) {
        page2.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

/* ---------------------------------------------------------------------
   7. Page 2: Download .ics Calendar Event
   --------------------------------------------------------------------- */
function initCalendarDownload() {
  const badgeBtn = document.getElementById("dateBadgeBtn");
  if (!badgeBtn) return;

  badgeBtn.addEventListener("click", () => {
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
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "graduation-ho-quynh-huong-2026.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Đã tải lịch nhắc (.ics) — 18/07/2026");
  });
}

/* ---------------------------------------------------------------------
   8. Multi-Plane Scroll Reveal, Parallax & Polaroid Tap Lift
   --------------------------------------------------------------------- */
function initScrollEffects() {
  const reveals = document.querySelectorAll(".reveal-up");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Page 4 Polaroid tap-to-lift on mobile
  const polaroidCol = document.querySelector(".contact-photo-col");
  if (polaroidCol) {
    polaroidCol.addEventListener("click", () => {
      polaroidCol.classList.toggle("is-lifted");
    });
  }

  if (PREFERS_REDUCED_MOTION) return;

  const lilies = Array.from(document.querySelectorAll("[data-parallax-speed]"));
  const heroImg = document.querySelector(".location-hero-img");
  const heroBox = document.querySelector(".location-hero");
  const polaroidFrame = document.querySelector(".contact-photo-frame");
  const contactCard = document.querySelector(".scallop-portrait-card");
  const diaryGrid = document.querySelector(".diary-stagger-grid");
  const diaryColLeft = document.querySelector(".diary-col-left");
  const diaryColRight = document.querySelector(".diary-col-right");

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  let ticking = false;
  const updateParallax = () => {
    const vh = window.innerHeight || 800;

    // Accent lilies with vertical drift + slight rotation
    lilies.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const speed = parseFloat(el.getAttribute("data-parallax-speed") || "0");
      const raw = (rect.top + rect.height * 0.5 - vh * 0.5) * speed;
      const offset = clamp(raw, -26, 26);
      const rot = clamp(raw * 0.18, -6, 6);
      el.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
      el.style.setProperty("--lily-rot", `${rot.toFixed(2)}deg`);
    });

    // Page 3 Window Depth Hero Parallax
    if (heroImg && heroBox) {
      const r = heroBox.getBoundingClientRect();
      const p = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -1, 1);
      heroImg.style.setProperty("--hero-parallax", `${(p * -22).toFixed(1)}px`);
    }

    // Page 4 Floating Polaroid independent tilt & drift
    if (polaroidFrame && contactCard) {
      const r = contactCard.getBoundingClientRect();
      const p = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -1, 1);
      polaroidFrame.style.setProperty("--polaroid-y", `${(p * 10).toFixed(1)}px`);
      polaroidFrame.style.setProperty("--polaroid-rot", `${(p * 1.2).toFixed(2)}deg`);
    }

    // Page 5 Staggered Lookbook Column Scrubbing
    if (diaryGrid && diaryColLeft && diaryColRight) {
      const r = diaryGrid.getBoundingClientRect();
      const p = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -1, 1);
      diaryColLeft.style.setProperty("--diary-left-y", `${(p * 14).toFixed(1)}px`);
      diaryColRight.style.setProperty("--diary-right-y", `${(p * -18 + 2).toFixed(1)}px`);
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );
  updateParallax();
}

/* ---------------------------------------------------------------------
   9. Page 4: RSVP Modal Popup
   --------------------------------------------------------------------- */
function initRsvpModal() {
  const openBtn = document.getElementById("rsvpOpenBtn");
  const modal = document.getElementById("rsvpModal");
  const closeBtn = document.getElementById("rsvpCloseBtn");
  const doneBtn = document.getElementById("rsvpDoneBtn");
  const form = document.getElementById("rsvpForm");
  const formView = document.getElementById("rsvpFormView");
  const successView = document.getElementById("rsvpSuccessView");
  const successMsg = document.getElementById("rsvpSuccessMessage");
  const countWrap = document.getElementById("guestCountWrap");
  const errorEl = document.getElementById("rsvpError");
  const submitBtn = document.getElementById("rsvpSubmitBtn");
  const wishesWrap = document.getElementById("savedWishesWrap");
  const wishesList = document.getElementById("savedWishesList");

  if (!openBtn || !modal || !form) return;

  function loadEntries() {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function renderEntries() {
    const entries = loadEntries();
    if (!entries.length || !wishesWrap || !wishesList) return;
    wishesWrap.hidden = false;
    wishesList.innerHTML = "";
    entries.slice(0, 5).forEach((item) => {
      const li = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = item.name;
      li.appendChild(name);
      const statusText = item.attendance === "yes" ? ` · Tham dự (${item.count} người)` : " · Gửi lời chúc từ xa";
      li.appendChild(document.createTextNode(statusText));
      if (item.wish) {
        const br = document.createElement("br");
        li.appendChild(br);
        li.appendChild(document.createTextNode(`“${item.wish}”`));
      }
      wishesList.appendChild(li);
    });
  }

  function openModal() {
    formView.hidden = false;
    successView.hidden = true;
    errorEl.textContent = "";
    renderEntries();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => document.getElementById("guestName")?.focus(), 80);
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.querySelectorAll('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const attending = form.querySelector('input[name="attendance"]:checked')?.value === "yes";
      if (countWrap) countWrap.hidden = !attending;
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("guestName");
    const wishInput = document.getElementById("guestWish");
    const countSelect = document.getElementById("guestCount");
    const attendance = form.querySelector('input[name="attendance"]:checked')?.value || "yes";
    const name = nameInput.value.trim();

    if (!name) {
      errorEl.textContent = "Bạn vui lòng nhập tên để mình tiện đón nhé!";
      nameInput.focus();
      return;
    }

    errorEl.textContent = "";
    const entry = {
      name,
      attendance,
      count: attendance === "yes" ? Number(countSelect.value || 1) : 0,
      wish: wishInput.value.trim(),
      submittedAt: new Date().toISOString(),
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi...";

    if (INVITATION_CONFIG.rsvpWebhookUrl) {
      try {
        await fetch(INVITATION_CONFIG.rsvpWebhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(entry),
        });
      } catch {
        // Still persist locally so guest confirmation is never lost
      }
    }

    const entries = loadEntries();
    entries.unshift(entry);
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(entries.slice(0, 20)));
    } catch {
      // Ignore storage quota errors
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Gửi xác nhận";

    if (successMsg) {
      successMsg.textContent =
        attendance === "yes"
          ? `Cảm ơn ${name}! Mình đã ghi nhận (${entry.count} người). Hẹn gặp bạn vào ngày 18/07/2026 tại HUB nhé!`
          : `Cảm ơn ${name} đã gửi lời chúc ấm áp tới mình. Hẹn gặp bạn trong một dịp gần nhất nhé!`;
    }

    form.reset();
    if (countWrap) countWrap.hidden = false;
    formView.hidden = true;
    successView.hidden = false;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* ---------------------------------------------------------------------
   10. Page 5: Full-Screen 10-Photo Lightbox with Swipe & Keyboard
   --------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById("lightboxModal");
  const imgEl = document.getElementById("lightboxImage");
  const counterEl = document.getElementById("lightboxCounter");
  const captionEl = document.getElementById("lightboxText");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");

  if (!modal || !imgEl) return;

  let currentIndex = 0;
  let touchStartX = 0;

  function render() {
    const item = GALLERY_PHOTOS[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${GALLERY_PHOTOS.length}`;
    if (captionEl) captionEl.textContent = item.caption;
  }

  function open(index) {
    currentIndex = (index + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    render();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function step(delta) {
    currentIndex = (currentIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    render();
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-lightbox-index") || "0", 10);
      open(idx);
    });
  });

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  modal.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  modal.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        step(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
}

/* ---------------------------------------------------------------------
   11. Page 6: Smooth Scroll to Top
   --------------------------------------------------------------------- */
function initScrollTop() {
  const btn = document.getElementById("scrollTopBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Boot */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  const music = createMusicController();
  music.tryAutoplayOnBoot(); // Tự bật nhạc ngay từ 0:08.5 khi mở web
  initGoldenDustCanvas();
  initSpatialCoverStage();
  initEnvelope(music);
  initCalendarDownload();
  initScrollEffects();
  initRsvpModal();
  initLightbox();
  initScrollTop();
});
