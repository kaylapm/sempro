(() => {
  const MESSAGE = "Semangat Sempro Teman Teman Ku";
  const STYLES = ["rainbow", "fire3d", "blue3d", "purple", "chrome"];
  const YT_VIDEO_IDS = ["TpmcU1jMfiw", "RGqZRGQW3d4"];

  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const envelopeEl = document.getElementById("envelope");
  const letterCard = document.getElementById("letter-card");
  const wordartEl = document.getElementById("wordart-text");
  const closeBtn = document.getElementById("close-btn");
  const foldBtn = document.getElementById("fold-btn");
  const styleTiles = document.querySelectorAll(".wa-tile");
  const effectButtons = document.querySelectorAll(".effect-btn");
  const bgSparkles = document.getElementById("bg-sparkles");
  const musicEq = document.getElementById("music-eq");
  const musicStatus = document.getElementById("music-status");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicMuteBtn = document.getElementById("music-mute-btn");
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");

  let isOpened = false;
  let currentStyleIndex = 0;
  let currentEffect = "wave";
  let particles = [];
  let animationFrameId = null;
  let ytPlayer = null;
  let ytReady = false;
  let pendingPlay = false;
  let isMusicPlaying = false;
  let isMuted = false;
  let videoIdx = 0;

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
   * Initialize YouTube IFrame Player API without race conditions.
   */
  function updateMusicUI(playing, statusText) {
    isMusicPlaying = playing;
    musicEq.classList.toggle("is-playing", playing);
    musicToggleBtn.textContent = playing ? "⏸ Pause" : "▶ Putar";
    if (statusText) {
      musicStatus.textContent = statusText;
    }
  }

  function initYouTubePlayer() {
    window.onYouTubeIframeAPIReady = () => {
      const playerVars = {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        playlist: YT_VIDEO_IDS[0],
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
      };

      if (window.location.protocol.startsWith("http")) {
        playerVars.origin = window.location.origin;
      }

      ytPlayer = new window.YT.Player("yt-player", {
        width: "200",
        height: "200",
        videoId: YT_VIDEO_IDS[0],
        playerVars,
        events: {
          onReady: () => {
            ytReady = true;
            if (pendingPlay && isOpened) {
              startSong();
            }
          },
          onStateChange: (event) => {
            if (!window.YT || !window.YT.PlayerState) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              updateMusicUI(true, "Now Playing: DJ Tante Culik Aku Dong 🔊");
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              updateMusicUI(false, "Paused: DJ Tante Culik Aku Dong");
            } else if (event.data === window.YT.PlayerState.ENDED) {
              try {
                ytPlayer.seekTo(0, true);
                ytPlayer.playVideo();
              } catch {
                // Ignore seek/play errors on teardown.
              }
            }
          },
          onError: () => {
            if (videoIdx + 1 < YT_VIDEO_IDS.length && ytPlayer) {
              videoIdx += 1;
              const fallbackId = YT_VIDEO_IDS[videoIdx];
              try {
                if (isOpened) {
                  ytPlayer.loadVideoById(fallbackId);
                } else {
                  ytPlayer.cueVideoById(fallbackId);
                }
              } catch {
                updateMusicUI(false, "Lagu tidak dapat diputar (cek koneksi)");
              }
            } else {
              updateMusicUI(false, "Lagu tidak dapat diputar (cek koneksi)");
            }
          },
        },
      });
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }

  function startSong() {
    if (!ytReady || !ytPlayer) {
      pendingPlay = true;
      musicStatus.textContent = "Memuat lagu DJ Tante Culik Aku Dong...";
      return;
    }

    pendingPlay = false;
    try {
      if (isMuted) {
        ytPlayer.mute();
      } else {
        ytPlayer.unMute();
      }
      ytPlayer.setVolume(85);
      ytPlayer.seekTo(0, true);
      ytPlayer.playVideo();
    } catch {
      updateMusicUI(false, "Klik ▶ Putar untuk memutar lagu");
    }
  }

  function stopSong() {
    pendingPlay = false;
    if (ytReady && ytPlayer) {
      try {
        ytPlayer.pauseVideo();
        ytPlayer.seekTo(0, true);
      } catch {
        // Ignore pause/seek errors.
      }
    }
    updateMusicUI(false, "Paused: DJ Tante Culik Aku Dong");
  }

  function toggleSong() {
    if (!ytReady || !ytPlayer) {
      startSong();
      return;
    }

    try {
      if (isMusicPlaying) {
        ytPlayer.pauseVideo();
      } else {
        if (isMuted) {
          ytPlayer.mute();
        } else {
          ytPlayer.unMute();
        }
        ytPlayer.playVideo();
      }
    } catch {
      // Ignore toggle errors.
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    musicMuteBtn.textContent = isMuted ? "🔇" : "🔊";
    if (ytReady && ytPlayer) {
      try {
        if (isMuted) {
          ytPlayer.mute();
        } else {
          ytPlayer.unMute();
        }
      } catch {
        // Ignore mute errors.
      }
    }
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

    startSong();
    envelopeEl.classList.add("is-opening");

    window.setTimeout(() => {
      launchConfetti();
      envelopeWrapper.classList.add("is-hidden");
      letterCard.hidden = false;
      letterCard.classList.remove("is-hidden");
    }, 520);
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
  initYouTubePlayer();
})();
