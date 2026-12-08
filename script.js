/* ============================================================================
   PINK ROMANTIC LUXURY BIRTHDAY SURPRISE — INTERACTIVE ENGINE
   ============================================================================ */

(() => {
  "use strict";

  const CFG = window.BIRTHDAY_CONFIG || {};
  const CAPTION_STORAGE_KEY = "indri_birthday_captions_v1";

  // Helper DOM selector
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Core Elements
  const body = document.body;
  const openingScreen = $("#opening-screen");
  const giftStage = $("#gift-stage");
  const openSurpriseBtn = $("#open-surprise-btn");
  const mainContent = $("#main-content");
  const siteFooter = $("#site-footer");
  const floatingNav = $("#floating-nav");
  const progressBar = $("#scroll-progress-bar");

  // Music Elements
  const bgMusic = $("#bg-music");
  const musicNotice = $("#music-notice");
  const musicFabWrap = $("#music-fab-wrap");
  const musicToggleBtn = $("#music-toggle-btn");
  const musicTooltip = $("#music-tooltip");

  // Envelope & Letter Elements
  const envelope3d = $("#envelope-3d");
  const envelopeHint = $("#envelope-hint");
  const letterSheet = $("#love-letter-sheet");
  const letterGreeting = $("#letter-greeting");
  const letterBody = $("#letter-body");
  const letterFooter = $("#letter-footer");
  const letterClosing = $("#letter-closing");
  const letterSignature = $("#letter-signature");
  const letterSkipBtn = $("#letter-skip-btn");
  const letterReplayBtn = $("#letter-replay-btn");
  const letterCloseBtn = $("#letter-close-btn");

  // Lightbox & Caption Edit Elements
  const lightboxModal = $("#lightbox-modal");
  const lightboxBackdrop = $("#lightbox-backdrop");
  const lightboxClose = $("#lightbox-close");
  const lightboxImg = $("#lightbox-img");
  const lightboxTag = $("#lightbox-tag");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxNote = $("#lightbox-note");
  const lightboxEditBtn = $("#lightbox-edit-btn");

  const captionModal = $("#caption-modal");
  const captionModalBackdrop = $("#caption-modal-backdrop");
  const editCaptionInput = $("#edit-caption-input");
  const editNoteInput = $("#edit-note-input");
  const editCaptionSave = $("#edit-caption-save");
  const editCaptionCancel = $("#edit-caption-cancel");
  const editCaptionReset = $("#edit-caption-reset");

  // Final Surprise Elements
  const celebrateMoreBtn = $("#celebrate-more-btn");
  const replaySurpriseBtn = $("#replay-surprise-btn");

  // State
  let isOpened = false;
  let musicNoticeTimer = null;
  let heroTypingTimer = null;
  let letterTypingRunId = 0;
  let finalCelebratedOnce = false;
  let activeLightboxItem = null;
  let editingMemoryItem = null;

  // ==========================================================================
  // CAPTION OVERRIDES (LOCALSTORAGE FOR LIVE EDITABLE CAPTIONS)
  // ==========================================================================
  function getSavedCaptions() {
    try {
      const raw = localStorage.getItem(CAPTION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function setSavedCaptions(data) {
    try {
      localStorage.setItem(CAPTION_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function getMemoryText(item) {
    const overrides = getSavedCaptions();
    const saved = item.id && overrides[item.id] ? overrides[item.id] : null;
    return {
      caption: saved?.caption ?? item.caption ?? "",
      note: saved?.note ?? item.note ?? "",
    };
  }

  // ==========================================================================
  // 1. HYDRATE CONTENT FROM CONFIG
  // ==========================================================================
  function createMemoryCard(item, idx, isFeatured, revealImmediately = false) {
    const text = getMemoryText(item);
    const card = document.createElement("article");
    card.className = `polaroid-card${isFeatured ? " is-featured" : ""} reveal-item${
      revealImmediately ? " is-revealed" : ""
    }`;
    card.style.setProperty("--tilt", isFeatured ? "0deg" : item.tilt || "0deg");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Lihat foto ${text.caption || idx + 1}`);

    const tape = document.createElement("div");
    tape.className = `polaroid-tape ${item.tape || "pink"}`;

    const sticker = document.createElement("span");
    sticker.className = "polaroid-sticker";
    sticker.setAttribute("aria-hidden", "true");
    sticker.textContent = idx % 2 === 0 ? "✿" : "♥";

    const photoWrap = document.createElement("div");
    photoWrap.className = "polaroid-photo-wrap";
    if (item.pos) {
      photoWrap.style.setProperty("--img-pos", item.pos);
    }

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = text.caption || `Kenangan ${idx + 1}`;
    img.loading = isFeatured ? "eager" : "lazy";

    const tag = document.createElement("span");
    tag.className = "polaroid-tag";
    tag.textContent = item.tag || `Memory ${idx + 1}`;

    const editChip = document.createElement("button");
    editChip.type = "button";
    editChip.className = "polaroid-edit-chip";
    editChip.setAttribute("aria-label", `Edit caption ${text.caption || idx + 1}`);
    editChip.textContent = "✎ Edit";
    editChip.addEventListener("click", (e) => {
      e.stopPropagation();
      openCaptionModal(item);
    });

    photoWrap.appendChild(img);
    photoWrap.appendChild(tag);
    photoWrap.appendChild(editChip);

    const caption = document.createElement("h3");
    caption.className = "polaroid-caption";
    caption.textContent = text.caption;

    card.appendChild(tape);
    card.appendChild(sticker);
    card.appendChild(photoWrap);
    card.appendChild(caption);

    if (isFeatured && text.note) {
      const notePreview = document.createElement("p");
      notePreview.className = "polaroid-note-preview";
      notePreview.textContent = text.note;
      card.appendChild(notePreview);
    }

    const sub = document.createElement("p");
    sub.className = "polaroid-sub";
    sub.textContent = "Ketuk foto untuk memperbesar ♥";
    card.appendChild(sub);

    const openCard = () => openLightbox(item);
    card.addEventListener("click", openCard);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCard();
      }
    });

    return card;
  }

  function renderMemoriesGallery(revealImmediately = false) {
    const featuredWrap = $("#memories-featured");
    const memoriesGrid = $("#memories-grid");
    const memories = CFG.memories || [];

    featuredWrap.innerHTML = "";
    memoriesGrid.innerHTML = "";

    if (!memories.length) return;

    const featuredIndex = Math.max(
      0,
      memories.findIndex((m) => m.featured)
    );
    const featuredItem = memories[featuredIndex];
    featuredWrap.appendChild(
      createMemoryCard(featuredItem, featuredIndex, true, revealImmediately)
    );

    memories.forEach((item, idx) => {
      if (idx === featuredIndex) return;
      memoriesGrid.appendChild(createMemoryCard(item, idx, false, revealImmediately));
    });
  }

  function hydrateFromConfig() {
    const r = CFG.recipient || {};
    const o = CFG.opening || {};
    const ht = CFG.heroTyping || {};
    const l = CFG.letter || {};
    const f = CFG.finalSurprise || {};

    if (r.mainGreeting) {
      document.title = `${r.mainGreeting} ✨`;
      $("#hero-main-greeting").textContent = r.mainGreeting;
    }
    if (r.chapterNumber) $("#hero-chapter-num").textContent = r.chapterNumber;
    if (r.birthDate) $("#hero-birthdate").textContent = r.birthDate;
    if (r.heroTitle) $("#hero-title").textContent = r.heroTitle;
    if (r.heroSubtitle) $("#hero-subtitle").textContent = r.heroSubtitle;

    if (o.badge) $("#opening-badge").textContent = o.badge;
    if (o.headline) $("#opening-headline").textContent = o.headline;
    if (o.subtext) $("#opening-subtext").textContent = o.subtext;
    if (o.buttonText) $("#open-btn-label").textContent = o.buttonText;

    if (ht.miniQuote) $("#hero-mini-quote").textContent = ht.miniQuote;

    // Music ("Sometimes I Wish" – Picture This)
    const musicSrc = CFG.music?.src || "assets/music/sometimes-i-wish.mp3";
    if (bgMusic.getAttribute("src") !== musicSrc) {
      bgMusic.src = musicSrc;
    }
    bgMusic.loop = true;
    bgMusic.volume = typeof CFG.music?.volume === "number" ? CFG.music.volume : 0.4;
    musicTooltip.textContent = CFG.music?.title || "Sometimes I Wish — Picture This";

    // Memories Gallery (Featured + Scrapbook Polaroids)
    renderMemoriesGallery(false);

    // Letter static fields
    if (l.envelopePrompt) $("#letter-prompt").textContent = l.envelopePrompt;
    if (l.envelopeHint) envelopeHint.textContent = l.envelopeHint;
    if (l.stampText) $("#envelope-stamp").textContent = l.stampText;
    letterGreeting.textContent = l.greeting || "";
    letterClosing.textContent = l.closing || "";
    letterSignature.textContent = l.signature || "";

    // Why You Are Special Grid
    const iconMap = {
      smile: "😊",
      sparkles: "✨",
      heart: "💖",
      rose: "🌹",
      star: "⭐",
      crown: "👑",
    };

    const reasonsGrid = $("#reasons-grid");
    reasonsGrid.innerHTML = "";
    (CFG.reasons || []).forEach((reason) => {
      const card = document.createElement("article");
      card.className = "reason-card reveal-item";

      const badge = document.createElement("div");
      badge.className = "reason-icon-badge";
      badge.innerHTML = `<span aria-hidden="true">${iconMap[reason.icon] || "♥"}</span>`;

      const title = document.createElement("h3");
      title.textContent = reason.title;

      const desc = document.createElement("p");
      desc.textContent = reason.desc;

      card.appendChild(badge);
      card.appendChild(title);
      card.appendChild(desc);

      card.addEventListener("click", (e) => {
        spawnClickHearts(e.clientX, e.clientY, 5);
      });

      reasonsGrid.appendChild(card);
    });

    // Our Special Moments Timeline
    const timeline = $("#moments-timeline");
    timeline.innerHTML = "";
    (CFG.moments || []).forEach((moment) => {
      const item = document.createElement("article");
      item.className = "timeline-item reveal-item";

      const node = document.createElement("div");
      node.className = "timeline-node";
      node.setAttribute("aria-hidden", "true");
      node.textContent = "♥";

      const card = document.createElement("div");
      card.className = "timeline-card";

      const thumb = document.createElement("div");
      thumb.className = "timeline-thumb";
      if (moment.pos) {
        thumb.style.setProperty("--img-pos", moment.pos);
      }
      const img = document.createElement("img");
      img.src = moment.image;
      img.alt = moment.title;
      img.loading = "lazy";
      thumb.appendChild(img);

      const info = document.createElement("div");
      const date = document.createElement("span");
      date.className = "timeline-date";
      date.textContent = moment.date;

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = moment.title;

      const story = document.createElement("p");
      story.className = "timeline-story";
      story.textContent = moment.story;

      info.appendChild(date);
      info.appendChild(title);
      info.appendChild(story);

      card.appendChild(thumb);
      card.appendChild(info);
      item.appendChild(node);
      item.appendChild(card);

      timeline.appendChild(item);
    });

    // Final Surprise
    if (f.badge) $("#final-badge").textContent = f.badge;
    if (f.line1) $("#final-line-1").textContent = f.line1;
    if (f.line2) $("#final-line-2").textContent = f.line2;
    if (f.line3) $("#final-line-3").textContent = f.line3;
    if (f.emotionalNote) $("#final-note").textContent = f.emotionalNote;
    if (f.replayButtonText) $("#replay-btn-label").textContent = f.replayButtonText;
    if (f.celebrateButtonText) $("#celebrate-btn-label").textContent = f.celebrateButtonText;
  }

  // ==========================================================================
  // 2. OPENING SURPRISE & REPLAY FLOW
  // ==========================================================================
  function openSurprise() {
    if (isOpened) return;
    isOpened = true;

    // Trigger audio.play() immediately inside the user click gesture
    if (bgMusic.paused) {
      playMusic();
    }

    giftStage.classList.add("is-opened");
    openSurpriseBtn.disabled = true;

    // Sparkle & Pink/Gold Confetti burst around gift box
    const rect = giftStage.getBoundingClientRect();
    launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 70);

    setTimeout(() => {
      openingScreen.classList.add("is-leaving");
      body.classList.remove("is-locked");
      mainContent.classList.add("is-visible");
      mainContent.setAttribute("aria-hidden", "false");
      siteFooter.setAttribute("aria-hidden", "false");
      floatingNav.hidden = false;
      musicFabWrap.hidden = false;

      // Briefly show music tooltip
      musicFabWrap.classList.add("show-tooltip");
      setTimeout(() => musicFabWrap.classList.remove("show-tooltip"), 3400);

      startHeroTyping();
      observeReveals();
    }, 680);
  }

  function replaySurprise() {
    isOpened = false;
    finalCelebratedOnce = false;
    openSurpriseBtn.disabled = false;

    // Reset envelope & scroll-reveal states
    closeLetter(false);
    $$(".reveal-item").forEach((el) => el.classList.remove("is-revealed"));

    // Scroll to top & restore opening screen
    window.scrollTo({ top: 0, behavior: "instant" });
    giftStage.classList.remove("is-opened");
    openingScreen.classList.remove("is-leaving");
    mainContent.classList.remove("is-visible");
    mainContent.setAttribute("aria-hidden", "true");
    siteFooter.setAttribute("aria-hidden", "true");
    floatingNav.hidden = true;
    body.classList.add("is-locked");

    if (heroTypingTimer) {
      clearTimeout(heroTypingTimer);
      heroTypingTimer = null;
    }
  }

  openSurpriseBtn.addEventListener("click", openSurprise);
  giftStage.addEventListener("click", openSurprise);
  giftStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSurprise();
    }
  });
  replaySurpriseBtn.addEventListener("click", replaySurprise);

  // ==========================================================================
  // 3. BACKGROUND MUSIC CONTROLS ("Sometimes I Wish" – Picture This)
  // ==========================================================================
  function showMusicNotice(message) {
    if (!musicNotice) return;
    musicNotice.textContent = message;
    musicNotice.hidden = false;
    if (musicNoticeTimer) clearTimeout(musicNoticeTimer);
    musicNoticeTimer = setTimeout(() => {
      musicNotice.hidden = true;
    }, 5200);
  }

  function hideMusicNotice() {
    if (!musicNotice) return;
    if (musicNoticeTimer) {
      clearTimeout(musicNoticeTimer);
      musicNoticeTimer = null;
    }
    musicNotice.hidden = true;
  }

  function updateMusicUI(playing) {
    musicToggleBtn.classList.toggle("is-playing", playing);
    musicToggleBtn.setAttribute("aria-pressed", String(playing));
    musicToggleBtn.setAttribute(
      "aria-label",
      playing ? "Jeda musik latar" : "Putar musik latar"
    );
  }

  async function playMusic() {
    if (!bgMusic || !bgMusic.getAttribute("src")) {
      updateMusicUI(false);
      return;
    }

    bgMusic.volume = typeof CFG.music?.volume === "number" ? CFG.music.volume : 0.4;

    try {
      await bgMusic.play();
      hideMusicNotice();
      musicTooltip.textContent =
        CFG.music?.title || "Sometimes I Wish — Picture This";
      updateMusicUI(true);
    } catch (err) {
      updateMusicUI(false);
      if (err && err.name === "NotAllowedError") {
        showMusicNotice("Ketuk tombol musik di kanan bawah untuk memutar lagu ♥");
      } else {
        showMusicNotice(
          "Musik belum dapat diputar. Pastikan file assets/music/sometimes-i-wish.mp3 tersedia."
        );
      }
    }
  }

  function pauseMusic() {
    bgMusic.pause();
    updateMusicUI(false);
  }

  bgMusic.addEventListener("play", () => {
    hideMusicNotice();
    updateMusicUI(true);
  });

  bgMusic.addEventListener("pause", () => {
    updateMusicUI(false);
  });

  bgMusic.addEventListener("error", () => {
    updateMusicUI(false);
    if (isOpened) {
      showMusicNotice(
        "File assets/music/sometimes-i-wish.mp3 belum ditemukan atau gagal dimuat."
      );
    }
  });

  musicToggleBtn.addEventListener("click", async () => {
    if (bgMusic.paused) {
      if (bgMusic.error) {
        bgMusic.load();
      }
      await playMusic();
    } else {
      pauseMusic();
    }
  });

  // ==========================================================================
  // 4. HERO TYPING ANIMATION
  // ==========================================================================
  function startHeroTyping() {
    const output = $("#hero-typed-output");
    const lines = CFG.heroTyping?.lines || [
      "Happy Birthday, Indri Awalia! Semoga semua impianmu tercapai.",
    ];

    if (heroTypingTimer) clearTimeout(heroTypingTimer);

    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = lines[lineIdx];

      if (!deleting) {
        charIdx++;
        output.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          heroTypingTimer = setTimeout(tick, 2800);
          return;
        }
        heroTypingTimer = setTimeout(tick, 32);
      } else {
        charIdx--;
        output.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % lines.length;
          heroTypingTimer = setTimeout(tick, 420);
          return;
        }
        heroTypingTimer = setTimeout(tick, 16);
      }
    }

    output.textContent = "";
    tick();
  }

  // ==========================================================================
  // 5. 3D ENVELOPE & TYPING LOVE LETTER
  // ==========================================================================
  function openEnvelopeAndType() {
    if (envelope3d.classList.contains("is-open")) return;
    envelope3d.classList.add("is-open");
    envelope3d.setAttribute("aria-expanded", "true");
    envelopeHint.classList.add("is-hidden");

    setTimeout(() => {
      letterSheet.hidden = false;
      typeLetterContent();
    }, 520);
  }

  function closeLetter(scrollBack = true) {
    letterTypingRunId++;
    letterSheet.hidden = true;
    envelope3d.classList.remove("is-open");
    envelope3d.setAttribute("aria-expanded", "false");
    envelopeHint.classList.remove("is-hidden");
    letterBody.innerHTML = "";
    letterFooter.hidden = true;
    if (scrollBack) {
      envelope3d.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function showFullLetterImmediately() {
    letterTypingRunId++;
    const paragraphs = CFG.letter?.paragraphs || [];
    letterBody.innerHTML = "";
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBody.appendChild(p);
    });
    letterFooter.hidden = false;
  }

  async function typeLetterContent() {
    const runId = ++letterTypingRunId;
    const paragraphs = CFG.letter?.paragraphs || [];
    letterBody.innerHTML = "";
    letterFooter.hidden = true;

    for (let i = 0; i < paragraphs.length; i++) {
      if (runId !== letterTypingRunId) return;
      const p = document.createElement("p");
      letterBody.appendChild(p);
      const text = paragraphs[i];

      for (let c = 0; c < text.length; c++) {
        if (runId !== letterTypingRunId) return;
        p.textContent += text[c];
        await new Promise((res) => setTimeout(res, 16));
      }

      await new Promise((res) => setTimeout(res, 200));
    }

    if (runId === letterTypingRunId) {
      letterFooter.hidden = false;
    }
  }

  envelope3d.addEventListener("click", openEnvelopeAndType);
  envelope3d.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelopeAndType();
    }
  });

  letterSkipBtn.addEventListener("click", showFullLetterImmediately);
  letterReplayBtn.addEventListener("click", typeLetterContent);
  letterCloseBtn.addEventListener("click", () => closeLetter(true));

  // ==========================================================================
  // 7. POLAROID LIGHTBOX, CAPTION EDITOR & CLICK HEART BURSTS
  // ==========================================================================
  function openLightbox(item) {
    activeLightboxItem = item;
    const text = getMemoryText(item);
    lightboxImg.src = item.image;
    lightboxImg.alt = text.caption || "Kenangan";
    lightboxTag.textContent = item.tag || "Our Memory";
    lightboxCaption.textContent = text.caption;
    lightboxNote.textContent = text.note;
    lightboxModal.hidden = false;
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    activeLightboxItem = null;
  }

  function openCaptionModal(item) {
    editingMemoryItem = item;
    const text = getMemoryText(item);
    editCaptionInput.value = text.caption;
    editNoteInput.value = text.note;
    captionModal.hidden = false;
    setTimeout(() => editCaptionInput.focus(), 40);
  }

  function closeCaptionModal() {
    captionModal.hidden = true;
    editingMemoryItem = null;
  }

  editCaptionSave.addEventListener("click", () => {
    if (!editingMemoryItem || !editingMemoryItem.id) {
      closeCaptionModal();
      return;
    }
    const overrides = getSavedCaptions();
    overrides[editingMemoryItem.id] = {
      caption: editCaptionInput.value.trim() || editingMemoryItem.caption,
      note: editNoteInput.value.trim() || editingMemoryItem.note,
    };
    setSavedCaptions(overrides);
    renderMemoriesGallery(true);
    if (activeLightboxItem && activeLightboxItem.id === editingMemoryItem.id) {
      openLightbox(editingMemoryItem);
    }
    closeCaptionModal();
  });

  editCaptionReset.addEventListener("click", () => {
    if (!editingMemoryItem || !editingMemoryItem.id) return;
    const overrides = getSavedCaptions();
    delete overrides[editingMemoryItem.id];
    setSavedCaptions(overrides);
    editCaptionInput.value = editingMemoryItem.caption || "";
    editNoteInput.value = editingMemoryItem.note || "";
    renderMemoriesGallery(true);
    if (activeLightboxItem && activeLightboxItem.id === editingMemoryItem.id) {
      openLightbox(editingMemoryItem);
    }
  });

  lightboxEditBtn.addEventListener("click", () => {
    if (activeLightboxItem) openCaptionModal(activeLightboxItem);
  });

  editCaptionCancel.addEventListener("click", closeCaptionModal);
  captionModalBackdrop.addEventListener("click", closeCaptionModal);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxClose.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!captionModal.hidden) closeCaptionModal();
      else if (!lightboxModal.hidden) closeLightbox();
    }
  });

  function spawnClickHearts(x, y, count = 4) {
    const symbols = ["♥", "💖", "✦", "🌸"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "click-heart";
      el.textContent = symbols[i % symbols.length];
      const offsetX = (Math.random() - 0.5) * 44;
      const offsetY = (Math.random() - 0.5) * 24;
      el.style.left = `${x + offsetX}px`;
      el.style.top = `${y + offsetY}px`;
      el.style.color = i % 2 === 0 ? "#ff6b93" : "#d4af37";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1000);
    }
  }

  // ==========================================================================
  // 8. SCROLL REVEAL, PROGRESS BAR & NAV DOTS
  // ==========================================================================
  function observeReveals() {
    const items = $$(".reveal-item");
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => revealObs.observe(el));

    // Active section observer + final surprise trigger
    const sections = $$("main .section");
    const dots = $$(".floating-nav .nav-dot");

    const sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          dots.forEach((dot) => {
            dot.classList.toggle("active", dot.getAttribute("href") === `#${id}`);
          });

          if (id === "section-final" && !finalCelebratedOnce) {
            finalCelebratedOnce = true;
            triggerGrandCelebration();
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => sectionObs.observe(sec));
  }

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  // ==========================================================================
  // 9. AMBIENT PARTICLES CANVAS (FLOATING HEARTS, ROSE PETALS & SPARKLES)
  // ==========================================================================
  const ambientCanvas = $("#ambient-canvas");
  const actx = ambientCanvas.getContext("2d");
  let ambientParticles = [];
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initAmbientCanvas() {
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;

    const count = Math.min(42, Math.max(20, Math.floor(window.innerWidth / 34)));
    ambientParticles = Array.from({ length: count }, (_, i) => {
      const types = ["heart", "petal", "spark", "petal", "star"];
      const type = types[i % types.length];
      return {
        type,
        x: Math.random() * ambientCanvas.width,
        y: Math.random() * ambientCanvas.height,
        size: 3.5 + Math.random() * 5.5,
        vx: (Math.random() - 0.5) * 0.4,
        // Rose petals drift gently downward; hearts & sparkles float softly upward
        vy: type === "petal" ? 0.35 + Math.random() * 0.45 : -0.25 - Math.random() * 0.4,
        alpha: 0.28 + Math.random() * 0.4,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.022,
        color:
          i % 3 === 0
            ? "255, 133, 162"
            : i % 3 === 1
            ? "212, 175, 55"
            : "224, 159, 151",
      };
    });
  }

  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    const topCurve = size * 0.3;
    ctx.moveTo(x, y + topCurve);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurve);
    ctx.bezierCurveTo(
      x - size / 2,
      y + (size + topCurve) / 2,
      x,
      y + (size + topCurve) / 1.35,
      x,
      y + size
    );
    ctx.bezierCurveTo(
      x,
      y + (size + topCurve) / 1.35,
      x + size / 2,
      y + (size + topCurve) / 2,
      x + size / 2,
      y + topCurve
    );
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurve);
    ctx.closePath();
    ctx.fill();
  }

  function renderAmbient() {
    actx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);

    for (const p of ambientParticles) {
      p.x += p.vx + Math.sin(p.angle) * 0.22;
      p.y += p.vy;
      p.angle += p.spin;

      if (p.vy < 0 && p.y < -20) {
        p.y = ambientCanvas.height + 20;
        p.x = Math.random() * ambientCanvas.width;
      } else if (p.vy > 0 && p.y > ambientCanvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * ambientCanvas.width;
      }
      if (p.x < -20) p.x = ambientCanvas.width + 20;
      if (p.x > ambientCanvas.width + 20) p.x = -20;

      actx.save();
      actx.fillStyle = `rgba(${p.color}, ${p.alpha})`;

      if (p.type === "heart") {
        drawHeart(actx, p.x, p.y, p.size * 1.45);
      } else if (p.type === "petal") {
        actx.translate(p.x, p.y);
        actx.rotate(p.angle);
        actx.beginPath();
        actx.ellipse(0, 0, p.size * 0.95, p.size * 0.48, 0, 0, Math.PI * 2);
        actx.fill();
      } else if (p.type === "star") {
        actx.translate(p.x, p.y);
        actx.rotate(p.angle);
        actx.font = `${Math.round(p.size * 1.65)}px serif`;
        actx.fillText("✦", -p.size / 2, p.size / 2);
      } else {
        actx.beginPath();
        actx.arc(p.x, p.y, p.size * 0.42, 0, Math.PI * 2);
        actx.fill();
      }

      actx.restore();
    }

    if (!reducedMotionQuery.matches) {
      requestAnimationFrame(renderAmbient);
    }
  }

  // ==========================================================================
  // 10. CELEBRATION CANVAS (PINK & GOLD CONFETTI, FIREWORKS, ROSES & HEARTS)
  // ==========================================================================
  const celebCanvas = $("#celebration-canvas");
  const cctx = celebCanvas.getContext("2d");
  let celebItems = [];
  let celebActive = false;

  function resizeCelebCanvas() {
    celebCanvas.width = window.innerWidth;
    celebCanvas.height = window.innerHeight;
  }

  function launchBurst(originX, originY, count = 65) {
    const colors = ["#ff85a2", "#ffb8cc", "#ebd075", "#d4af37", "#e09f97", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 2.2 + Math.random() * 6.5;
      const kindRoll = Math.random();
      const kind =
        kindRoll < 0.48
          ? "spark"
          : kindRoll < 0.78
          ? "confetti"
          : kindRoll < 0.9
          ? "heart"
          : "rose";

      celebItems.push({
        kind,
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        gravity: kind === "heart" || kind === "rose" ? 0.03 : 0.11,
        drag: 0.985,
        size: kind === "rose" ? 18 : 4 + Math.random() * 5,
        alpha: 1,
        decay: kind === "spark" ? 0.015 + Math.random() * 0.01 : 0.007,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.18,
        color: colors[i % colors.length],
      });
    }
    ensureCelebLoop();
  }

  function spawnConfettiShower(count = 45) {
    const colors = ["#ff85a2", "#ffb8cc", "#ebd075", "#d4af37", "#e09f97"];
    for (let i = 0; i < count; i++) {
      const isSpecial = i % 5 === 0;
      celebItems.push({
        kind: isSpecial ? (i % 10 === 0 ? "rose" : "heart") : "confetti",
        x: Math.random() * celebCanvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 1.8 + Math.random() * 2.8,
        gravity: 0.02,
        drag: 0.995,
        size: isSpecial ? 18 : 6 + Math.random() * 5,
        alpha: 1,
        decay: 0.0045,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.12,
        color: colors[i % colors.length],
      });
    }
    ensureCelebLoop();
  }

  function triggerGrandCelebration() {
    const w = celebCanvas.width;
    const h = celebCanvas.height;
    spawnConfettiShower(55);
    launchBurst(w * 0.25, h * 0.34, 60);
    setTimeout(() => launchBurst(w * 0.75, h * 0.3, 60), 260);
    setTimeout(() => launchBurst(w * 0.5, h * 0.22, 75), 540);
    setTimeout(() => launchBurst(w * 0.35, h * 0.42, 50), 900);
    setTimeout(() => launchBurst(w * 0.68, h * 0.4, 50), 1180);
  }

  function ensureCelebLoop() {
    if (celebActive) return;
    celebActive = true;
    requestAnimationFrame(renderCelebration);
  }

  function renderCelebration() {
    cctx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);

    for (let i = celebItems.length - 1; i >= 0; i--) {
      const p = celebItems[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > celebCanvas.height + 60) {
        celebItems.splice(i, 1);
        continue;
      }

      cctx.save();
      cctx.globalAlpha = Math.max(0, p.alpha);
      cctx.fillStyle = p.color;

      if (p.kind === "spark") {
        cctx.beginPath();
        cctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
        cctx.fill();
      } else if (p.kind === "confetti") {
        cctx.translate(p.x, p.y);
        cctx.rotate(p.rot);
        cctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.52);
      } else if (p.kind === "heart") {
        cctx.fillStyle = p.color;
        drawHeart(cctx, p.x, p.y, p.size * 1.6);
      } else if (p.kind === "rose") {
        cctx.font = `${p.size}px serif`;
        cctx.fillText("🌹", p.x - p.size / 2, p.y + p.size / 2);
      }

      cctx.restore();
    }

    if (celebItems.length > 0) {
      requestAnimationFrame(renderCelebration);
    } else {
      cctx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);
      celebActive = false;
    }
  }

  celebrateMoreBtn.addEventListener("click", triggerGrandCelebration);

  // ==========================================================================
  // INIT
  // ==========================================================================
  window.addEventListener("resize", () => {
    initAmbientCanvas();
    resizeCelebCanvas();
  });

  hydrateFromConfig();
  initAmbientCanvas();
  resizeCelebCanvas();
  renderAmbient();
})();
