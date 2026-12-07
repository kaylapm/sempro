(() => {
  const MESSAGE = "Semangat Sempro Teman Teman Ku";
  const STYLES = ["rainbow", "fire3d", "blue3d", "purple", "chrome"];
  const TRACKS = {
    remix1: {
      label: "Jedag Jedug Alay (134 BPM)",
      bpm: 134,
      leadType: "sawtooth",
      // 32-step A minor / C major bouncy party pattern
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0],
      bass: [
        110, 0, 220, 0, 110, 0, 220, 0, 87.31, 0, 174.61, 0, 87.31, 0, 174.61, 0,
        130.81, 0, 261.63, 0, 130.81, 0, 261.63, 0, 98, 0, 196, 0, 98, 0, 196, 0,
      ],
      lead: [
        440, 0, 523.25, 0, 659.25, 0, 523.25, 587.33, 440, 0, 392, 0, 440, 0, 523.25, 0,
        523.25, 0, 659.25, 0, 783.99, 0, 659.25, 587.33, 523.25, 0, 440, 0, 392, 0, 440, 0,
      ],
    },
    remix2: {
      label: "Party Sempro Bootleg (144 BPM)",
      bpm: 144,
      leadType: "square",
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
      hat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1],
      bass: [
        130.81, 0, 130.81, 261.63, 130.81, 0, 261.63, 0, 98, 0, 98, 196, 98, 0, 196, 0,
        110, 0, 110, 220, 110, 0, 220, 0, 87.31, 0, 87.31, 174.61, 98, 0, 196, 0,
      ],
      lead: [
        523.25, 659.25, 783.99, 0, 659.25, 783.99, 1046.5, 0, 783.99, 659.25, 587.33, 0, 587.33, 659.25, 783.99, 0,
        440, 523.25, 659.25, 0, 523.25, 659.25, 880, 0, 698.46, 659.25, 587.33, 523.25, 587.33, 0, 783.99, 0,
      ],
    },
    funkot: {
      label: "Funkot 2003 (164 BPM)",
      bpm: 164,
      leadType: "square",
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0],
      hat: [0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1],
      bass: [
        0, 146.83, 293.66, 0, 0, 146.83, 293.66, 0, 0, 110, 220, 0, 0, 110, 220, 0,
        0, 130.81, 261.63, 0, 0, 130.81, 261.63, 0, 0, 116.54, 233.08, 0, 0, 130.81, 261.63, 0,
      ],
      lead: [
        587.33, 0, 698.46, 880, 0, 880, 783.99, 698.46, 587.33, 0, 523.25, 587.33, 698.46, 0, 587.33, 0,
        523.25, 0, 659.25, 783.99, 0, 783.99, 698.46, 659.25, 587.33, 659.25, 698.46, 783.99, 880, 0, 1046.5, 0,
      ],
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
  let audioCtx = null;
  let masterGain = null;
  let noiseBuffer = null;
  let stepTimer = null;
  let stepIndex = 0;
  let isPlaying = false;
  let isMuted = false;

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
   * Built-in zero-dependency Web Audio API synth sequencer (3 instant tracks).
   */
  function updateTrackButtons(trackKey) {
    trackButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.track === trackKey);
    });
  }

  function ensureAudioEngine() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return false;

    if (!audioCtx) {
      audioCtx = new AudioCtor();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.3, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      const length = Math.floor(audioCtx.sampleRate * 0.2);
      noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return true;
  }

  function triggerKick(time) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(155, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.85, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + 0.15);
  }

  function triggerClap(time) {
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, time);
    filter.Q.setValueAtTime(1.2, time);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.45, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.start(time);
    src.stop(time + 0.12);
  }

  function triggerHat(time, accent) {
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(7500, time);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(accent ? 0.22 : 0.12, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.start(time);
    src.stop(time + 0.045);
  }

  function triggerBass(freq, time, dur) {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(480, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.36, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.01);
  }

  function triggerLead(freq, time, dur, type) {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2600, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.24, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.01);
  }

  function playStep(track, idx) {
    if (!audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const stepDur = 60 / track.bpm / 4;

    if (track.kick[idx]) triggerKick(now);
    if (track.clap[idx]) triggerClap(now);
    if (track.hat[idx]) triggerHat(now, idx % 4 === 2);

    const bassFreq = track.bass[idx];
    if (bassFreq) triggerBass(bassFreq, now, stepDur * 1.45);

    const leadFreq = track.lead[idx];
    if (leadFreq) triggerLead(leadFreq, now, stepDur * 1.65, track.leadType);
  }

  function startTrack(trackKey) {
    const track = TRACKS[trackKey] || TRACKS.remix1;
    currentTrackKey = TRACKS[trackKey] ? trackKey : "remix1";
    updateTrackButtons(currentTrackKey);

    if (stepTimer !== null) {
      window.clearInterval(stepTimer);
      stepTimer = null;
    }

    if (!ensureAudioEngine()) {
      musicEq.classList.remove("is-playing");
      musicToggleBtn.textContent = "▶ Putar";
      musicStatus.textContent = "Browser tidak mendukung Web Audio";
      return;
    }

    isPlaying = true;
    stepIndex = 0;
    const stepMs = (60 / track.bpm / 4) * 1000;

    playStep(track, stepIndex);
    stepIndex = (stepIndex + 1) % 32;

    stepTimer = window.setInterval(() => {
      if (!isPlaying) return;
      playStep(track, stepIndex);
      stepIndex = (stepIndex + 1) % 32;
    }, stepMs);

    musicEq.classList.add("is-playing");
    musicToggleBtn.textContent = "⏸ Pause";
    musicStatus.textContent = `▶ Now Playing: ${track.label}`;
  }

  function stopSong() {
    if (stepTimer !== null) {
      window.clearInterval(stepTimer);
      stepTimer = null;
    }
    isPlaying = false;
    musicEq.classList.remove("is-playing");
    musicToggleBtn.textContent = "▶ Putar";
    const track = TRACKS[currentTrackKey] || TRACKS.remix1;
    musicStatus.textContent = `Paused: ${track.label}`;
  }

  function toggleSong() {
    if (isPlaying) {
      stopSong();
    } else {
      startTrack(currentTrackKey);
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    musicMuteBtn.textContent = isMuted ? "🔇" : "🔊";
    if (audioCtx && masterGain) {
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.3, audioCtx.currentTime);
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

    startTrack(currentTrackKey);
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
      startTrack(btn.dataset.track);
    });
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
})();
