/* =====================================================================
   GRADUATION INVITATION — 6-SCENE INTERACTIVE STORY DECK
   Mỗi trang có 1 thao tác tương tác vật lý riêng & chuyển cảnh độc bản.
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

const SCENE_NUDGES = [
  { selector: "#waxSealBtn", openSelector: "#miniInviteCard", msg: "✦ Chạm con dấu sáp để mở phong bì nhé!", openMsg: "↑ Kéo lên hoặc chạm tấm thiệp trắng để rút thiệp" },
  { selector: "#dateBadgeBtn", msg: "✦ Nhấn giữ hoặc chạm vòng tròn ngày 18 July để mở lộ trình" },
  { selector: "#interactiveMapStage", msg: "✦ Kéo hoặc chạm thả ghim đỏ vào bản đồ HUB" },
  { selector: "#polaroidFlipper", msg: "✦ Vuốt ngang hoặc chạm lật tấm ảnh Polaroid" },
  { selector: "#sunSlider", msg: "✦ Kéo thanh nắng chiều sang phải để mở lời cảm ơn" },
  { selector: "#scrollTopBtn", msg: "✦ Chạm lên bầu trời thả sao, hoặc nhấn Mở lại" },
];

const FORWARD_TRANSITIONS = {
  "0->1": { mode: "unfold", ms: 960 },
  "1->2": { mode: "iris", ms: 1080 },
  "2->3": { mode: "pageturn", ms: 1060 },
  "3->4": { mode: "shutter", ms: 1020 },
  "4->5": { mode: "sunflare", ms: 1120 },
};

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
function showToast(message, duration = 2600) {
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

  let audioCtx = null;
  let masterGain = null;
  let chordTimer = null;
  let chordStep = 0;

  const CHORDS = [
    [174.61, 220.0, 261.63, 329.63],
    [146.83, 220.0, 261.63, 349.23],
    [196.0, 233.08, 293.66, 349.23],
    [130.81, 196.0, 246.94, 329.63],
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
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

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
    audio.addEventListener("error", () => { audioFailed = true; });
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
        fadeAudioIn(0.06, fromAutoplay ? 900 : 650);
        updateUI(true);
        removeUnlockListeners();
        if (announce) showToast(label);
        return true;
      } catch (err) {
        if (err && err.name === "NotAllowedError") {
          registerUnlockListeners();
          if (fromAutoplay) showToast("♪ Chạm nhẹ màn hình để bật nhạc Hampstead", 3800);
          return false;
        }
        if (!fromAutoplay && audio.error) audioFailed = true;
        else if (fromAutoplay) { registerUnlockListeners(); return false; }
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

  toggleBtn?.addEventListener("click", () => {
    if (isPlaying) pause();
    else play(true, false);
  });

  return { play, pause, tryAutoplayOnBoot: () => play(true, true), isPlaying: () => isPlaying };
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

  const COLORS = [
    [255, 244, 214],
    [255, 250, 240],
    [226, 198, 174],
  ];

  const MOTES = Array.from({ length: 26 }, () => {
    const depth = 0.4 + Math.random() * 0.95;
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
    for (let i = 0; i < MOTES.length; i += 1) {
      const m = MOTES[i];
      m.y -= m.speedY;
      if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
      const drawX = (m.x + Math.sin(now * m.swayFreq + m.phase) * m.swayAmp) * width;
      const drawY = m.y * height;
      const alpha = m.baseAlpha * (0.72 + Math.sin(now * 0.0018 + m.phase) * 0.28);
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
   5. Golden Seal Burst Helper
   --------------------------------------------------------------------- */
function spawnSealBurst(container) {
  const layer = container || document.getElementById("sealParticleLayer");
  if (!layer) return;
  layer.innerHTML = "";
  const ring = document.createElement("span");
  ring.className = "seal-shockwave";
  layer.appendChild(ring);

  const count = 16;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "seal-dust-dot";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const distance = 42 + Math.random() * 68;
    dot.style.setProperty("--dx", `${(Math.cos(angle) * distance).toFixed(1)}px`);
    dot.style.setProperty("--dy", `${(Math.sin(angle) * distance - 12).toFixed(1)}px`);
    dot.style.setProperty("--size", `${(2.5 + Math.random() * 4.5).toFixed(1)}px`);
    dot.style.setProperty("--delay", `${(Math.random() * 0.14).toFixed(2)}s`);
    layer.appendChild(dot);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 1500);
}

/* ---------------------------------------------------------------------
   6. Scene Deck Controller (6 Scenes + Unique Transitions + Scroll Guard)
   --------------------------------------------------------------------- */
function createSceneController({ getEnvelopeOpen, onSceneEnter }) {
  const deck = document.getElementById("sceneDeck");
  const scenes = Array.from(document.querySelectorAll(".scene-deck > .page"));
  const dots = Array.from(document.querySelectorAll("#sceneDots .scene-dot"));
  const backBtn = document.getElementById("prevSceneBtn");
  const fxLayer = document.getElementById("sceneTransitionFx");

  let currentScene = 0;
  let isTransitioning = false;
  let lastNudgeAt = 0;

  function isModalOpen() {
    const rsvp = document.getElementById("rsvpModal");
    const lb = document.getElementById("lightboxModal");
    return Boolean((rsvp && !rsvp.hidden) || (lb && !lb.hidden));
  }

  function updateHud() {
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-current", i === currentScene);
      dot.setAttribute("aria-current", i === currentScene ? "step" : "false");
    });
    if (backBtn) backBtn.hidden = currentScene === 0;
  }

  function retriggerReveals(sceneEl) {
    if (!sceneEl) return;
    const reveals = sceneEl.querySelectorAll(".reveal-up");
    reveals.forEach((el) => el.classList.remove("visible"));
    void sceneEl.offsetWidth;
    requestAnimationFrame(() => {
      reveals.forEach((el) => el.classList.add("visible"));
    });
  }

  function triggerFx(mode) {
    if (!fxLayer) return;
    fxLayer.className = "scene-transition-fx";
    void fxLayer.offsetWidth;
    if (mode === "shutter") fxLayer.classList.add("fx-shutter");
    if (mode === "sunflare") fxLayer.classList.add("fx-sunflare");
  }

  function nudgeCurrentScene() {
    const now = Date.now();
    if (now - lastNudgeAt < 1800) return;
    lastNudgeAt = now;
    const cfg = SCENE_NUDGES[currentScene];
    if (!cfg) return;
    const isOpened = currentScene === 0 && getEnvelopeOpen?.();
    const targetSel = isOpened && cfg.openSelector ? cfg.openSelector : cfg.selector;
    const message = isOpened && cfg.openMsg ? cfg.openMsg : cfg.msg;
    const targetEl = document.querySelector(targetSel);
    if (targetEl) {
      targetEl.classList.remove("nudge-pulse");
      void targetEl.offsetWidth;
      targetEl.classList.add("nudge-pulse");
      setTimeout(() => targetEl.classList.remove("nudge-pulse"), 1400);
    }
    showToast(message, 2400);
  }

  function goToScene(targetIdx, customMode) {
    if (targetIdx < 0 || targetIdx >= scenes.length) return;
    if (targetIdx === currentScene || isTransitioning) return;

    const fromIdx = currentScene;
    const fromEl = scenes[fromIdx];
    const toEl = scenes[targetIdx];

    const key = `${fromIdx}->${targetIdx}`;
    const spec = customMode
      ? { mode: customMode, ms: customMode === "rewind" ? 720 : 1040 }
      : FORWARD_TRANSITIONS[key] || { mode: targetIdx > fromIdx ? "unfold" : "rewind", ms: 720 };

    isTransitioning = true;
    currentScene = targetIdx;
    updateHud();

    if (deck) deck.classList.add("is-transitioning");
    toEl.scrollTop = 0;
    retriggerReveals(toEl);
    triggerFx(spec.mode);

    fromEl.setAttribute("data-leave", spec.mode);
    toEl.setAttribute("data-enter", spec.mode);
    toEl.classList.add("is-active");

    setTimeout(() => {
      fromEl.classList.remove("is-active");
      fromEl.removeAttribute("data-leave");
      toEl.removeAttribute("data-enter");
      if (fxLayer) fxLayer.className = "scene-transition-fx";
      if (deck) deck.classList.remove("is-transitioning");
      isTransitioning = false;
      onSceneEnter?.(targetIdx, fromIdx);
    }, PREFERS_REDUCED_MOTION ? 40 : spec.ms);
  }

  // Back button & chapter dots
  backBtn?.addEventListener("click", () => goToScene(currentScene - 1, "rewind"));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-target-scene") || "0", 10);
      goToScene(idx);
    });
  });

  // Intercept plain wheel scrolling -> nudge viewer to interact!
  deck?.addEventListener(
    "wheel",
    (e) => {
      if (isModalOpen()) return;
      const active = scenes[currentScene];
      const canScrollInside = active && active.scrollHeight > active.clientHeight + 8;
      if (!canScrollInside) {
        e.preventDefault();
        if (Math.abs(e.deltaY) > 12) nudgeCurrentScene();
      }
    },
    { passive: false }
  );

  // Intercept vertical page-swipe attempts -> nudge viewer gently
  let swipeStartY = null;
  let swipeTargetInteractive = false;
  deck?.addEventListener(
    "touchstart",
    (e) => {
      if (isModalOpen()) return;
      swipeStartY = e.touches[0]?.clientY ?? null;
      swipeTargetInteractive = Boolean(
        e.target.closest("#miniInviteCard, #interactiveMapStage, #polaroidFlipper, #sunSlider, #dateBadgeBtn")
      );
    },
    { passive: true }
  );
  deck?.addEventListener(
    "touchend",
    (e) => {
      if (swipeStartY == null || swipeTargetInteractive || isModalOpen()) {
        swipeStartY = null;
        return;
      }
      const endY = e.changedTouches[0]?.clientY ?? swipeStartY;
      const dy = endY - swipeStartY;
      swipeStartY = null;
      const active = scenes[currentScene];
      const canScrollInside = active && active.scrollHeight > active.clientHeight + 8;
      if (!canScrollInside && Math.abs(dy) > 55) {
        nudgeCurrentScene();
      }
    },
    { passive: true }
  );

  updateHud();
  return {
    goToScene,
    nudgeCurrentScene,
    getCurrentScene: () => currentScene,
    isTransitioning: () => isTransitioning,
  };
}

/* ---------------------------------------------------------------------
   7. Scene 0: Spatial 2.5D Tilt, Envelope Unseal & Pull-Out Card
   --------------------------------------------------------------------- */
function initSpatialCoverStage(scenes) {
  const cover = document.getElementById("page1-cover");
  if (!cover || PREFERS_REDUCED_MOTION) return;

  let rafId = null;
  let userPx = 0;
  let userPy = 0;
  let currentPx = 0;
  let currentPy = 0;
  let pointerActive = false;

  function render(now) {
    if (scenes.getCurrentScene() === 0 || scenes.isTransitioning()) {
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
    }
    rafId = requestAnimationFrame(render);
  }

  cover.addEventListener("pointermove", (e) => {
    const rect = cover.getBoundingClientRect();
    userPx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    userPy = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    pointerActive = true;
  });
  cover.addEventListener("pointerleave", () => {
    pointerActive = false;
    userPx = 0;
    userPy = 0;
  });
  window.addEventListener(
    "deviceorientation",
    (e) => {
      if (pointerActive || e.gamma == null || e.beta == null) return;
      userPx = Math.max(-1, Math.min(1, e.gamma / 28));
      userPy = Math.max(-1, Math.min(1, (e.beta - 42) / 30));
    },
    { passive: true }
  );

  rafId = requestAnimationFrame(render);
}

function initEnvelopeScene(music, scenes) {
  const stage = document.getElementById("envelopeStage");
  const sealBtn = document.getElementById("waxSealBtn");
  const ctaBtn = document.getElementById("coverCtaBtn");
  const ctaText = document.getElementById("coverCtaText");
  const photoboothCard = document.getElementById("photoboothCard");
  const miniCard = document.getElementById("miniInviteCard");

  if (!stage || !sealBtn) {
    return { isOpen: () => false, reset: () => {} };
  }

  let opened = false;
  let pulling = false;

  function clearFocus() {
    photoboothCard?.classList.remove("is-focused");
    miniCard?.classList.remove("is-focused");
    stage.classList.remove("has-focus");
  }

  function openEnvelope() {
    if (opened) {
      pullOutMiniCard();
      return;
    }
    opened = true;
    sealBtn.classList.add("is-pressed");
    spawnSealBurst(document.getElementById("sealParticleLayer"));
    setTimeout(() => sealBtn.classList.remove("is-pressed"), 260);
    stage.classList.add("is-open");
    sealBtn.setAttribute("aria-expanded", "true");
    sealBtn.setAttribute("aria-label", "Nhấn để rút thiệp mời ra");
    if (ctaText) ctaText.textContent = "KÉO LÊN HOẶC CHẠM RÚT THIỆP MỜI";
    ctaBtn?.classList.add("is-opened");
    if (music && !music.isPlaying()) music.play(true, false);
  }

  function pullOutMiniCard() {
    if (!opened || pulling || scenes.isTransitioning()) return;
    pulling = true;
    clearFocus();
    miniCard?.classList.add("is-pulling-out");
    setTimeout(() => {
      scenes.goToScene(1, "unfold");
      setTimeout(() => {
        pulling = false;
        miniCard?.classList.remove("is-pulling-out");
        miniCard?.style.removeProperty("--pull-dy");
      }, 1050);
    }, 180);
  }

  function resetEnvelope() {
    opened = false;
    pulling = false;
    clearFocus();
    stage.classList.remove("is-open");
    miniCard?.classList.remove("is-pulling-out");
    miniCard?.style.removeProperty("--pull-dy");
    sealBtn.setAttribute("aria-expanded", "false");
    sealBtn.setAttribute("aria-label", "Chạm vào con dấu sáp để mở phong bì thiệp mời");
    if (ctaText) ctaText.textContent = "CLICK THE SEAL TO OPEN";
    ctaBtn?.classList.remove("is-opened");
  }

  sealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelope();
  });

  ctaBtn?.addEventListener("click", () => {
    if (!opened) openEnvelope();
    else pullOutMiniCard();
  });

  // Photobooth tap-to-peek
  photoboothCard?.addEventListener("click", (e) => {
    if (!opened) return;
    e.stopPropagation();
    const willFocus = !photoboothCard.classList.contains("is-focused");
    miniCard?.classList.remove("is-focused");
    photoboothCard.classList.toggle("is-focused", willFocus);
    stage.classList.toggle("has-focus", willFocus);
  });

  // Mini Card drag-up OR single click -> Pull Out Unfold to Scene 1
  if (miniCard) {
    let startY = null;
    let movedDist = 0;

    miniCard.addEventListener("pointerdown", (e) => {
      if (!opened || pulling) return;
      startY = e.clientY;
      movedDist = 0;
      miniCard.setPointerCapture?.(e.pointerId);
    });

    miniCard.addEventListener("pointermove", (e) => {
      if (startY == null || !opened || pulling) return;
      const dy = e.clientY - startY;
      movedDist = Math.max(movedDist, Math.abs(dy));
      if (dy < 0) {
        miniCard.style.setProperty("--pull-dy", `${Math.max(-90, dy).toFixed(1)}px`);
      }
      if (dy <= -36) {
        startY = null;
        pullOutMiniCard();
      }
    });

    const endDrag = () => {
      if (startY == null) return;
      startY = null;
      if (movedDist < 12) {
        pullOutMiniCard();
      } else {
        miniCard.style.removeProperty("--pull-dy");
      }
    };

    miniCard.addEventListener("pointerup", endDrag);
    miniCard.addEventListener("pointercancel", () => {
      startY = null;
      miniCard.style.removeProperty("--pull-dy");
    });
    miniCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!opened) openEnvelope();
        else pullOutMiniCard();
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (!stage.classList.contains("has-focus")) return;
    if (photoboothCard?.contains(e.target) || miniCard?.contains(e.target)) return;
    clearFocus();
  });

  return { isOpen: () => opened, reset: resetEnvelope };
}

/* ---------------------------------------------------------------------
   8. Scene 1: Date Circle Press-Hold / Tap Stamp -> Iris Portal + .ics
   --------------------------------------------------------------------- */
function initDateStampScene(scenes) {
  const badgeBtn = document.getElementById("dateBadgeBtn");
  const deck = document.getElementById("sceneDeck");
  const shell = document.querySelector(".invitation-shell");
  const icsBtn = document.getElementById("icsDownloadBtn");

  // Independent .ics calendar download chip
  icsBtn?.addEventListener("click", () => {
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

  if (!badgeBtn) return;

  let holding = false;
  let triggered = false;
  let progress = 0;
  let rafId = null;
  let lastTs = 0;

  function setProgress(p) {
    progress = Math.max(0, Math.min(1, p));
    badgeBtn.style.setProperty("--hold-p", progress.toFixed(3));
  }

  function fireIris() {
    if (triggered || scenes.isTransitioning()) return;
    triggered = true;
    holding = false;
    cancelAnimationFrame(rafId);

    // Center the iris portal directly on the Date Circle
    if (shell && deck) {
      const sRect = shell.getBoundingClientRect();
      const bRect = badgeBtn.getBoundingClientRect();
      const cx = ((bRect.left + bRect.width * 0.5 - sRect.left) / sRect.width) * 100;
      const cy = ((bRect.top + bRect.height * 0.5 - sRect.top) / sRect.height) * 100;
      deck.style.setProperty("--iris-x", `${cx.toFixed(1)}%`);
      deck.style.setProperty("--iris-y", `${cy.toFixed(1)}%`);
    }

    scenes.goToScene(2, "iris");
    setTimeout(() => {
      triggered = false;
      setProgress(0);
    }, 1150);
  }

  function stepAutoFill(ts) {
    if (!lastTs) lastTs = ts;
    const dt = ts - lastTs;
    lastTs = ts;
    setProgress(progress + dt / 430);
    if (progress >= 1) {
      fireIris();
      return;
    }
    rafId = requestAnimationFrame(stepAutoFill);
  }

  badgeBtn.addEventListener("pointerdown", () => {
    if (triggered || scenes.isTransitioning()) return;
    holding = true;
    lastTs = 0;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(stepAutoFill);
  });

  badgeBtn.addEventListener("pointerup", () => {
    if (!holding || triggered) return;
    holding = false;
    // Quick tap smoothly completes the ring and opens the iris portal!
    if (progress < 1) {
      lastTs = 0;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(stepAutoFill);
    }
  });

  badgeBtn.addEventListener("pointercancel", () => {
    if (triggered) return;
    holding = false;
    cancelAnimationFrame(rafId);
    setProgress(0);
  });

  badgeBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!triggered) {
        lastTs = 0;
        rafId = requestAnimationFrame(stepAutoFill);
      }
    }
  });
}

/* ---------------------------------------------------------------------
   9. Scene 2: Drop / Drag 3D Red Pin onto HUB Map -> Book-Page Turn
   --------------------------------------------------------------------- */
function initMapPinScene(scenes) {
  const stage = document.getElementById("interactiveMapStage");
  const pin = document.getElementById("interactiveMapPin");
  const label = document.getElementById("mapStageLabel");
  if (!stage || !pin) return { reset: () => {} };

  let pinned = false;
  let dragging = false;
  let originX = 0;
  let originY = 0;

  function lockPinAndAdvance() {
    if (pinned || scenes.isTransitioning()) return;
    pinned = true;
    dragging = false;
    stage.classList.remove("is-awaiting-drop");
    stage.classList.add("is-pinned");
    pin.style.removeProperty("--drag-x");
    pin.style.removeProperty("--drag-y");
    if (label) label.textContent = "✓ Đã định vị HUB — 56 Hoàng Diệu 2";

    setTimeout(() => {
      scenes.goToScene(3, "pageturn");
    }, 520);
  }

  function reset() {
    pinned = false;
    dragging = false;
    stage.classList.remove("is-pinned");
    stage.classList.add("is-awaiting-drop");
    pin.style.removeProperty("--drag-x");
    pin.style.removeProperty("--drag-y");
    if (label) label.textContent = "✦ Kéo / chạm thả ghim vào HUB";
  }

  stage.addEventListener("pointerdown", (e) => {
    if (pinned || scenes.isTransitioning()) return;
    dragging = true;
    originX = e.clientX;
    originY = e.clientY;
    stage.setPointerCapture?.(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging || pinned) return;
    const dx = Math.max(-36, Math.min(36, e.clientX - originX));
    const dy = Math.max(-24, Math.min(34, e.clientY - originY));
    pin.style.setProperty("--drag-x", `${dx.toFixed(1)}px`);
    pin.style.setProperty("--drag-y", `${dy.toFixed(1)}px`);
    if (dy >= 16) {
      lockPinAndAdvance();
    }
  });

  stage.addEventListener("pointerup", () => {
    if (!dragging || pinned) return;
    lockPinAndAdvance();
  });

  stage.addEventListener("pointercancel", () => {
    if (pinned) return;
    dragging = false;
    pin.style.removeProperty("--drag-x");
    pin.style.removeProperty("--drag-y");
  });

  stage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      lockPinAndAdvance();
    }
  });

  return { reset };
}

/* ---------------------------------------------------------------------
   10. Scene 3: 3D Flip Polaroid Photo -> Camera Shutter Flash
   --------------------------------------------------------------------- */
function initPolaroidFlipScene(scenes) {
  const flipper = document.getElementById("polaroidFlipper");
  if (!flipper) return { reset: () => {} };

  let flipped = false;
  let startX = null;

  function triggerFlip() {
    if (flipped || scenes.isTransitioning()) return;
    flipped = true;
    flipper.classList.add("is-flipped");
    setTimeout(() => {
      scenes.goToScene(4, "shutter");
    }, 680);
  }

  function reset() {
    flipped = false;
    flipper.classList.remove("is-flipped");
  }

  flipper.addEventListener("pointerdown", (e) => {
    if (flipped) return;
    startX = e.clientX;
  });

  flipper.addEventListener("pointerup", (e) => {
    if (flipped || startX == null) return;
    startX = null;
    triggerFlip();
  });

  flipper.addEventListener(
    "touchmove",
    (e) => {
      if (flipped || startX == null || !e.touches[0]) return;
      if (Math.abs(e.touches[0].clientX - startX) > 24) {
        startX = null;
        triggerFlip();
      }
    },
    { passive: true }
  );

  flipper.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerFlip();
    }
  });

  return { reset };
}

/* ---------------------------------------------------------------------
   11. Scene 4: Golden-Hour Sun Slider -> Sun-Flare Dissolve
   --------------------------------------------------------------------- */
function initSunSliderScene(scenes) {
  const slider = document.getElementById("sunSlider");
  const thumb = document.getElementById("sunSliderThumb");
  const endBtn = document.getElementById("sunSliderEndBtn");
  const page5 = document.getElementById("page5-diary");
  if (!slider || !thumb) return { reset: () => {} };

  let dragging = false;
  let triggered = false;
  let progress = 0;

  function applyProgress(p) {
    progress = Math.max(0, Math.min(1, p));
    const maxSlide = Math.max(120, slider.clientWidth - thumb.offsetWidth - 8);
    slider.style.setProperty("--sun-p", progress.toFixed(3));
    slider.style.setProperty("--sun-x", `${(progress * maxSlide).toFixed(1)}px`);
    slider.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    if (page5) page5.style.setProperty("--sun-p", progress.toFixed(3));
  }

  function completeAndAdvance() {
    if (triggered || scenes.isTransitioning()) return;
    triggered = true;
    dragging = false;
    applyProgress(1);
    setTimeout(() => {
      scenes.goToScene(5, "sunflare");
    }, 220);
  }

  function animateToEnd() {
    if (triggered || scenes.isTransitioning()) return;
    const startP = progress;
    const tStart = performance.now();
    const dur = 360;
    const tick = (now) => {
      const t = Math.min(1, (now - tStart) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      applyProgress(startP + (1 - startP) * eased);
      if (t < 1) requestAnimationFrame(tick);
      else completeAndAdvance();
    };
    requestAnimationFrame(tick);
  }

  function updateFromClientX(clientX) {
    const rect = slider.getBoundingClientRect();
    const usable = Math.max(1, rect.width - thumb.offsetWidth - 8);
    const p = (clientX - rect.left - thumb.offsetWidth * 0.5) / usable;
    applyProgress(p);
    if (progress >= 0.78) completeAndAdvance();
  }

  function reset() {
    triggered = false;
    dragging = false;
    applyProgress(0);
  }

  thumb.addEventListener("pointerdown", (e) => {
    if (triggered) return;
    e.stopPropagation();
    dragging = true;
    thumb.setPointerCapture?.(e.pointerId);
  });

  thumb.addEventListener("pointermove", (e) => {
    if (!dragging || triggered) return;
    updateFromClientX(e.clientX);
  });

  thumb.addEventListener("pointerup", () => {
    if (!dragging || triggered) return;
    dragging = false;
    if (progress < 0.78) applyProgress(0);
  });

  slider.addEventListener("click", (e) => {
    if (triggered || e.target === thumb) return;
    animateToEnd();
  });

  endBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    animateToEnd();
  });

  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      animateToEnd();
    }
  });

  return { reset };
}

/* ---------------------------------------------------------------------
   12. Scene 5: Tap Sky for Star-Wishes & Replay
   --------------------------------------------------------------------- */
function initThankYouScene(scenes, resetAll) {
  const page6 = document.getElementById("page6-thankyou");
  const layer = document.getElementById("wishStarsLayer");
  const replayBtn = document.getElementById("scrollTopBtn");

  page6?.addEventListener("click", (e) => {
    if (e.target.closest("button, a") || !layer) return;
    const rect = page6.getBoundingClientRect();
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

  replayBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    resetAll();
    scenes.goToScene(0, "rewind");
  });
}

/* ---------------------------------------------------------------------
   13. RSVP Modal Popup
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
    } catch { return []; }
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
        li.appendChild(document.createElement("br"));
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
    setTimeout(() => document.getElementById("guestName")?.focus(), 80);
  }

  function closeModal() {
    modal.hidden = true;
  }

  openBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal();
  });
  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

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
      } catch { /* persist locally */ }
    }

    const entries = loadEntries();
    entries.unshift(entry);
    try { localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(entries.slice(0, 20))); } catch { /* ignore */ }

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
   14. Full-Screen 10-Photo Lightbox with Swipe & Keyboard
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
  }

  function close() { modal.hidden = true; }
  function step(delta) {
    currentIndex = (currentIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    render();
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      open(parseInt(btn.getAttribute("data-lightbox-index") || "0", 10));
    });
  });

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  modal.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  modal.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
}

/* Boot */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  const music = createMusicController();
  music.tryAutoplayOnBoot();
  initGoldenDustCanvas();

  let envApi = null;
  let mapApi = null;
  let polaroidApi = null;
  let sunApi = null;

  const scenes = createSceneController({
    getEnvelopeOpen: () => envApi?.isOpen() ?? false,
    onSceneEnter: (nextIdx, prevIdx) => {
      if (prevIdx === 2 && nextIdx !== 2) mapApi?.reset();
      if (prevIdx === 3 && nextIdx !== 3) polaroidApi?.reset();
      if (prevIdx === 4 && nextIdx !== 4) sunApi?.reset();
    },
  });

  initSpatialCoverStage(scenes);
  envApi = initEnvelopeScene(music, scenes);
  initDateStampScene(scenes);
  mapApi = initMapPinScene(scenes);
  polaroidApi = initPolaroidFlipScene(scenes);
  sunApi = initSunSliderScene(scenes);
  initThankYouScene(scenes, () => {
    envApi?.reset();
    mapApi?.reset();
    polaroidApi?.reset();
    sunApi?.reset();
  });

  initRsvpModal();
  initLightbox();
});
