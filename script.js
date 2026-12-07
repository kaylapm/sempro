(() => {
  const MESSAGE = "Semangat Sempro Teman Teman Ku";
  const STYLES = ["rainbow", "fire3d", "blue3d", "purple", "chrome"];
  const TRACKS = {
    remix1: {
      src: "./audio/remix1.mp3",
      label: "DJ Sudah Terbiasa Tante Remix",
      file: "audio/remix1.mp3",
    },
    remix2: {
      src: "./audio/remix2.mp3",
      label: "DJ Tante Culik Aku Dong (Bootleg)",
      file: "audio/remix2.mp3",
    },
    funkot: {
      src: "./audio/funkot.mp3",
      label: "Funkot Tante Culik Aku Dong",
      file: "audio/funkot.mp3",
    },
  };

  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const envelopeEl = document.getElementById("envelope");
  const letterCard = document.getElementById("letter-card");
  const wordartEl = document.getElementById("wordart-text");
  const closeBtn = document.getElementById("close-btn");
  const foldBtn = document.getElementById("fold-btn");
  const styleTiles = document.querySelectorAll(".wa-tile");
  const effectButtons = document.querySelectorAll(".effect-btn");
  const bgSparkles = document.getElementById("bg-sparkles");
  const audioEl = document.getElementById("bg-audio");
  const musicEq = document.getElementById("music-eq");
  const musicStatus = document.getElementById("music-status");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicMuteBtn = document.getElementById("music-mute-btn");
  const trackButtons = document.querySelectorAll(".track-btn");
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");

  let isOpened = false;
  let currentStyleIndex = 0;
  let currentEffect = "wave";
  let particles = [];
  let animationFrameId = null;
  let currentTrackKey = "remix1";

  /**
   * Populate WordArt DOM per word and per character so waves move smoothly
   * without breaking words mid-line on mobile viewports.
   */
  function buildWordArtText(text) {
    wordartEl.textContent = "";
    const words = text.split(" ");
    let charIndex = 0;

    words.forEach((word) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "wa-word";

      for (const ch of word) {
        const charSpan = document.createElement("span");
        charSpan.className = "wa-char";
        charSpan.style.setProperty("--i", String(charIndex));

        const extrudeSpan = document.createElement("span");
        extrudeSpan.className = "wa-extrude";
        extrudeSpan.setAttribute("aria-hidden", "true");
        extrudeSpan.textContent = ch;

        const faceSpan = document.createElement("span");
        faceSpan.className = "wa-face";
        faceSpan.textContent = ch;

        charSpan.append(extrudeSpan, faceSpan);
        wordSpan.appendChild(charSpan);
        charIndex += 1;
      }

      wordartEl.appendChild(wordSpan);
    });
  }

  /**
   * Create subtle background Y2K twinkling stars.
   */
  function createBackgroundSparkles() {
    const glyphs = ["✦", "★", "✧", "✿", "✩"];
    const count = 22;

    for (let i = 0; i < count; i += 1) {
      const star = document.createElement("span");
      star.className = "bg-star";
      star.textContent = glyphs[i % glyphs.length];
      star.style.left = `${(i * 41 + 7) % 96}%`;
      star.style.top = `${(i * 29 + 11) % 94}%`;
      star.style.fontSize = `${0.85 + (i % 4) * 0.45}rem`;
      star.style.setProperty("--dur", `${2.1 + (i % 5) * 0.6}s`);
      star.style.setProperty("--delay", `${(i % 6) * 0.35}s`);
      bgSparkles.appendChild(star);
    }
  }

  /**
   * Local HTML5 MP3 audio playback for fast, lag-free music without YouTube embeds.
   */
  function updateTrackButtons(trackKey) {
    trackButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.track === trackKey);
    });
  }

  function playTrack(trackKey, resetTime = true) {
    const track = TRACKS[trackKey] || TRACKS.remix1;
    currentTrackKey = TRACKS[trackKey] ? trackKey : "remix1";
    updateTrackButtons(currentTrackKey);

    if (audioEl.dataset.src !== track.src) {
      audioEl.src = track.src;
      audioEl.dataset.src = track.src;
    }

    if (resetTime) {
      try {
        audioEl.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata is ready.
      }
    }

    musicStatus.textContent = `▶ Memutar: ${track.label}...`;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          musicEq.classList.add("is-playing");
          musicToggleBtn.textContent = "⏸ Pause";
          musicStatus.textContent = `▶ Now Playing: ${track.label}`;
        })
        .catch(() => {
          musicEq.classList.remove("is-playing");
          musicToggleBtn.textContent = "▶ Putar";
          musicStatus.textContent = audioEl.error
            ? `⚠️ Taruh file ${track.file} dulu ya!`
            : "Klik ▶ Putar untuk memutar lagu";
        });
    } else {
      musicEq.classList.add("is-playing");
      musicToggleBtn.textContent = "⏸ Pause";
      musicStatus.textContent = `▶ Now Playing: ${track.label}`;
    }
  }

  function stopSong() {
    audioEl.pause();
    try {
      audioEl.currentTime = 0;
    } catch {
      // Ignore seek errors.
    }
    musicEq.classList.remove("is-playing");
    musicToggleBtn.textContent = "▶ Putar";
    const track = TRACKS[currentTrackKey] || TRACKS.remix1;
    musicStatus.textContent = `Paused: ${track.label}`;
  }

  function toggleSong() {
    if (audioEl.paused) {
      playTrack(currentTrackKey, false);
    } else {
      audioEl.pause();
      musicEq.classList.remove("is-playing");
      musicToggleBtn.textContent = "▶ Putar";
      const track = TRACKS[currentTrackKey] || TRACKS.remix1;
      musicStatus.textContent = `Paused: ${track.label}`;
    }
  }

  function toggleMute() {
    audioEl.muted = !audioEl.muted;
    musicMuteBtn.textContent = audioEl.muted ? "🔇" : "🔊";
  }

  /**
   * Resize confetti canvas to viewport dimensions.
   */
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  /**
   * Launch colorful retro stars & confetti burst from center.
   */
  function launchConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    resizeCanvas();
    const colors = ["#ff1e90", "#ffe600", "#00d2ff", "#14e84c", "#b517ff", "#ff7700"];
    const shapes = ["★", "✦", "♥", "■"];
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    for (let i = 0; i < 85; i += 1) {
      const angle = (Math.PI * 2 * i) / 85 + (Math.random() - 0.5) * 0.35;
      const speed = 3.5 + Math.random() * 8.5;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 10 + Math.random() * 10,
        color: colors[i % colors.length],
        shape: shapes[i % shapes.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        life: 1,
        decay: 0.011 + Math.random() * 0.01,
      });
    }

    if (!animationFrameId) {
      animationFrameId = requestAnimationFrame(renderConfetti);
    }
  }

  function renderConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.font = `bold ${p.size}px Tahoma, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.shape, 0, 0);
      ctx.restore();
    }

    if (particles.length > 0) {
      animationFrameId = requestAnimationFrame(renderConfetti);
    } else {
      animationFrameId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function setWordArtStyle(styleName) {
    const idx = STYLES.indexOf(styleName);
    if (idx === -1) return;

    currentStyleIndex = idx;
    STYLES.forEach((s) => wordartEl.classList.remove(`style-${s}`));
    wordartEl.classList.add(`style-${styleName}`);

    styleTiles.forEach((tile) => {
      tile.classList.toggle("active", tile.dataset.style === styleName);
    });
  }

  function setWordArtEffect(effectName) {
    currentEffect = effectName;
    ["wave", "bounce", "disco"].forEach((eff) => wordartEl.classList.remove(`effect-${eff}`));
    wordartEl.classList.add(`effect-${effectName}`);

    effectButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.effect === effectName);
    });
  }

  function openEnvelope() {
    if (isOpened) return;
    isOpened = true;

    playTrack(currentTrackKey, true);
    envelopeEl.classList.add("is-opening");

    window.setTimeout(() => {
      if (!isOpened) return;
      launchConfetti();
      envelopeWrapper.classList.add("is-hidden");
      letterCard.hidden = false;
      letterCard.classList.remove("is-hidden");
    }, 500);
  }

  function closeEnvelope() {
    if (!isOpened) return;
    isOpened = false;

    stopSong();
    letterCard.classList.add("is-hidden");
    letterCard.hidden = true;
    envelopeEl.classList.remove("is-opening");
    envelopeWrapper.classList.remove("is-hidden");
    envelopeEl.focus();
  }

  // Event Listeners
  envelopeEl.addEventListener("click", openEnvelope);
  envelopeEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEnvelope();
    }
  });

  closeBtn.addEventListener("click", closeEnvelope);
  foldBtn.addEventListener("click", closeEnvelope);
  musicToggleBtn.addEventListener("click", toggleSong);
  musicMuteBtn.addEventListener("click", toggleMute);
  trackButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      playTrack(btn.dataset.track, true);
    });
  });

  audioEl.addEventListener("error", () => {
    const track = TRACKS[currentTrackKey] || TRACKS.remix1;
    musicEq.classList.remove("is-playing");
    musicToggleBtn.textContent = "▶ Putar";
    musicStatus.textContent = `⚠️ Taruh file ${track.file} dulu ya!`;
  });

  wordartEl.addEventListener("click", () => {
    const nextIndex = (currentStyleIndex + 1) % STYLES.length;
    setWordArtStyle(STYLES[nextIndex]);
  });

  styleTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      setWordArtStyle(tile.dataset.style);
    });
  });

  effectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setWordArtEffect(btn.dataset.effect);
    });
  });

  window.addEventListener("resize", resizeCanvas);

  // Initialize
  buildWordArtText(MESSAGE);
  createBackgroundSparkles();
  setWordArtStyle(STYLES[0]);
  setWordArtEffect(currentEffect);
  audioEl.src = TRACKS.remix1.src;
  audioEl.dataset.src = TRACKS.remix1.src;
})();
