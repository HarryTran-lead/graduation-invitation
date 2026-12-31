/* =====================================================================
   GRADUATION INVITATION — CONFIG & INTERACTIONS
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
    volume: 0.65,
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
   3. Background Music Controller (Real MP3 + Soft Web Audio Fallback)
   --------------------------------------------------------------------- */
function createMusicController() {
  const audio = document.getElementById("bgmAudio");
  const toggleBtn = document.getElementById("musicToggleBtn");
  const iconEl = document.getElementById("musicIcon");

  if (audio && INVITATION_CONFIG.music.src) {
    audio.src = INVITATION_CONFIG.music.src;
  }

  let isPlaying = false;
  let audioFailed = false;
  let fadeInterval = null;

  // Fallback warm felt-piano ambient pad (F major ballad mood)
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
    masterGain.gain.exponentialRampToValueAtTime(0.055, now + 1.0);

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
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  function fadeAudioIn() {
    if (!audio) return;
    clearInterval(fadeInterval);
    audio.volume = 0;
    const target = INVITATION_CONFIG.music.volume || 0.65;
    const stepMs = 50;
    const steps = 1200 / stepMs;
    const delta = target / steps;
    fadeInterval = setInterval(() => {
      if (audio.volume + delta >= target) {
        audio.volume = target;
        clearInterval(fadeInterval);
      } else {
        audio.volume += delta;
      }
    }, stepMs);
  }

  if (audio) {
    audio.addEventListener("error", () => {
      audioFailed = true;
    });
  }

  async function play(announce = true) {
    const label = `♪ ${INVITATION_CONFIG.music.title} — ${INVITATION_CONFIG.music.artist}`;
    if (audio && !audioFailed) {
      try {
        await audio.play();
        fadeAudioIn();
        updateUI(true);
        if (announce) showToast(label);
        return;
      } catch {
        // File missing or blocked — fall back smoothly to soft felt piano
        audioFailed = true;
      }
    }
    if (startFallbackPiano()) {
      updateUI(true);
      if (announce) showToast(label);
    }
  }

  function pause() {
    clearInterval(fadeInterval);
    if (audio) audio.pause();
    stopFallbackPiano();
    updateUI(false);
    showToast("Đã tắt nhạc nền", 1800);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        pause();
      } else {
        play(true);
      }
    });
  }

  return { play, pause, isPlaying: () => isPlaying };
}

/* ---------------------------------------------------------------------
   4. Page 1: Interactive 3D Envelope Opening
   --------------------------------------------------------------------- */
function initEnvelope(music) {
  const stage = document.getElementById("envelopeStage");
  const sealBtn = document.getElementById("waxSealBtn");
  const ctaBtn = document.getElementById("coverCtaBtn");
  const ctaText = document.getElementById("coverCtaText");
  const page2 = document.getElementById("page2-invitation");

  if (!stage || !sealBtn) return;

  let opened = false;

  function openEnvelope() {
    if (opened) {
      if (page2) page2.scrollIntoView({ behavior: "smooth" });
      return;
    }
    opened = true;
    stage.classList.add("is-open");
    sealBtn.setAttribute("aria-expanded", "true");
    sealBtn.setAttribute("aria-label", "Cuộn xuống xem thiệp mời chính");
    if (ctaText) ctaText.textContent = "SCROLL TO EXPLORE";
    if (ctaBtn) ctaBtn.classList.add("is-opened");
    if (music && !music.isPlaying()) {
      music.play(true);
    }
  }

  sealBtn.addEventListener("click", openEnvelope);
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
   5. Page 2: Download .ics Calendar Event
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
   6. Scroll Reveal & Subtle Lily Parallax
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
      { threshold: 0.16 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lilies = Array.from(document.querySelectorAll("[data-parallax-speed]"));
  if (!prefersReduced && lilies.length) {
    let ticking = false;
    const updateParallax = () => {
      const vh = window.innerHeight || 800;
      lilies.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.getAttribute("data-parallax-speed") || "0");
        const offset = (rect.top - vh * 0.5) * speed;
        const clamped = Math.max(-18, Math.min(18, offset));
        el.style.setProperty("--parallax-y", `${clamped.toFixed(1)}px`);
      });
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
  }
}

/* ---------------------------------------------------------------------
   7. Page 4: RSVP Modal Popup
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
   8. Page 5: Full-Screen 10-Photo Lightbox with Swipe & Keyboard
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
   9. Page 6: Smooth Scroll to Top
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
  initEnvelope(music);
  initCalendarDownload();
  initScrollEffects();
  initRsvpModal();
  initLightbox();
  initScrollTop();
});
