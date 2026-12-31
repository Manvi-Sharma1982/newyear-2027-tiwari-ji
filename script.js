(() => {
  'use strict';

  /* =========================================================
     1. MEMORY DATA (All 7 Photos of Tiwari ji)
     ========================================================= */
  const MEMORIES = [
    {
      src: 's1.jpeg',
      caption: 'Mountain trails & loyal company',
      alt: 'Tiwari ji standing by snowy mountain peaks with a dog',
      portrait: false,
      cropTopArtifact: false,
    },
    {
      src: 's2.jpeg',
      caption: 'Kind souls find friends everywhere',
      alt: 'Tiwari ji petting a dog on a misty mountain trail',
      portrait: false,
      cropTopArtifact: false,
    },
    {
      src: 's3.jpeg',
      caption: 'Peaceful moments in the hills',
      alt: 'Tiwari ji resting peacefully on a green mountain slope',
      portrait: false,
      cropTopArtifact: false,
    },
    {
      src: 's4.jpeg',
      caption: 'Calm mind, quiet strength',
      alt: 'Tiwari ji sitting on a boulder overlooking misty pine hills',
      portrait: false,
      cropTopArtifact: false,
    },
    {
      src: 's5.jpeg',
      caption: 'Chasing golden horizons',
      alt: 'Tiwari ji looking toward swirling golden sky at dusk',
      portrait: false,
      cropTopArtifact: false,
    },
    {
      src: 's6.jpeg',
      caption: 'Sunny days & timeless vibes',
      alt: 'Tiwari ji sitting beneath a sunlit tree in front of a historic monument',
      portrait: true,
      cropTopArtifact: true,
    },
    {
      src: 's7.jpeg',
      caption: 'Shining bright like festive sparks',
      alt: 'Tiwari ji standing beside glowing golden celebratory sparks',
      portrait: true,
      cropTopArtifact: false,
    },
  ];

  // Preload photos for instant Polaroid switching
  MEMORIES.forEach((item) => {
    const img = new Image();
    img.src = item.src;
  });

  /* =========================================================
     2. DOM REFERENCES & STATE
     ========================================================= */
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const stepDots = Array.from(document.querySelectorAll('.step-dot'));
  const hudHomeBtn = document.getElementById('hud-home-btn');
  const soundToggleBtn = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');
  const portalFlash = document.getElementById('portal-flash');

  // Scene 1
  const roadCenterline = document.getElementById('road-centerline');
  const roadRibbon = document.getElementById('road-ribbon');
  const roadBorder = document.getElementById('road-border');
  const avatarsGroup = document.getElementById('avatars-group');
  const avatarMe = document.getElementById('avatar-me');
  const avatarTiwari = document.getElementById('avatar-tiwari');
  const skipRoadBtn = document.getElementById('skip-road-btn');

  // Scene 2
  const toMemoriesBtn = document.getElementById('to-memories-btn');

  // Scene 3
  const polaroidCard = document.getElementById('polaroid-card');
  const polaroidImg = document.getElementById('polaroid-img');
  const polaroidCaption = document.getElementById('polaroid-caption');
  const polaroidCounter = document.getElementById('polaroid-counter');
  const prevPhotoBtn = document.getElementById('prev-photo-btn');
  const nextPhotoBtn = document.getElementById('next-photo-btn');
  const galleryDots = document.getElementById('gallery-dots');
  const toLetterBtn = document.getElementById('to-letter-btn');

  // Scene 4
  const envelopeView = document.getElementById('envelope-view');
  const letterView = document.getElementById('letter-view');
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const toFinaleBtn = document.getElementById('to-finale-btn');

  // Scene 5
  const fireworksBtn = document.getElementById('fireworks-btn');
  const replayBtn = document.getElementById('replay-btn');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentScene = 1;
  let currentPhotoIdx = 0;
  let roadAnimId = null;
  let envelopeOpened = false;
  let envelopeTimer = null;

  /* =========================================================
     3. PEACEFUL WEB AUDIO CHIMES ENGINE (Optional Toggle)
     ========================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.loopTimer = null;
      this.noteIdx = 0;
      // Peaceful celebratory pentatonic notes (C5, D5, E5, G5, A5, C6)
      this.melody = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 587.33, 659.25];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.ensureContext();
        this.playChime(783.99, 0.24, 0.08);
        this.startLoop();
      } else {
        this.stopLoop();
      }
      return this.enabled;
    }

    playChime(freq = 659.25, duration = 0.7, volume = 0.06) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.18, now);

      osc.connect(filter);
      harmonic.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + duration + 0.05);
      harmonic.stop(now + duration + 0.05);
    }

    playCelebrationChord() {
      if (!this.enabled) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        setTimeout(() => this.playChime(freq, 0.9, 0.045), idx * 75);
      });
    }

    startLoop() {
      this.stopLoop();
      this.loopTimer = setInterval(() => {
        if (!this.enabled) return;
        const freq = this.melody[this.noteIdx % this.melody.length];
        this.noteIdx += 1;
        this.playChime(freq, 1.35, 0.035);
      }, 950);
    }

    stopLoop() {
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
    }
  }

  const sound = new SoundEngine();

  soundToggleBtn.addEventListener('click', () => {
    const active = sound.toggle();
    soundToggleBtn.setAttribute('aria-pressed', String(active));
    soundToggleBtn.classList.toggle('sound-off', !active);
    soundIcon.textContent = active ? '🎵' : '🔇';
    soundLabel.textContent = active ? 'On' : 'Sound';
  });

  /* =========================================================
     4. SCENE 1: PERSPECTIVE S-CURVE ROAD & WALKING BUDDIES
     ========================================================= */
  function buildPerspectiveRoad() {
    const totalLen = roadCenterline.getTotalLength();
    const steps = 90;
    const leftPts = [];
    const rightPts = [];
    const borderLeftPts = [];
    const borderRightPts = [];

    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const len = t * totalLen;
      const p = roadCenterline.getPointAtLength(len);
      const pPrev = roadCenterline.getPointAtLength(Math.max(0, len - 2));
      const pNext = roadCenterline.getPointAtLength(Math.min(totalLen, len + 2));

      const dx = pNext.x - pPrev.x;
      const dy = pNext.y - pPrev.y;
      const mag = Math.hypot(dx, dy) || 1;
      const nx = -dy / mag;
      const ny = dx / mag;

      // Taper smoothly from wide foreground (58) to portal entrance (35), border (40) matching arch width 80
      const halfW = 58 * (1 - t) + 35 * t;
      const borderHalfW = halfW + (5 * (1 - t) + 4.5 * t);

      leftPts.push(`${(p.x + nx * halfW).toFixed(1)},${(p.y + ny * halfW).toFixed(1)}`);
      rightPts.push(`${(p.x - nx * halfW).toFixed(1)},${(p.y - ny * halfW).toFixed(1)}`);

      borderLeftPts.push(`${(p.x + nx * borderHalfW).toFixed(1)},${(p.y + ny * borderHalfW).toFixed(1)}`);
      borderRightPts.push(`${(p.x - nx * borderHalfW).toFixed(1)},${(p.y - ny * borderHalfW).toFixed(1)}`);
    }

    const ribbonPath = `M ${leftPts.join(' L ')} L ${rightPts.reverse().join(' L ')} Z`;
    const borderPath = `M ${borderLeftPts.join(' L ')} L ${borderRightPts.reverse().join(' L ')} Z`;

    roadRibbon.setAttribute('d', ribbonPath);
    roadBorder.setAttribute('d', borderPath);
  }

  function stopRoadWalk() {
    if (roadAnimId !== null) {
      cancelAnimationFrame(roadAnimId);
      roadAnimId = null;
    }
  }

  function startRoadWalk() {
    stopRoadWalk();
    const totalLen = roadCenterline.getTotalLength();
    const duration = prefersReducedMotion ? 1200 : 4600;
    const startTime = performance.now();

    function step(now) {
      if (currentScene !== 1) return;
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      // Smooth ease-in-out slightly weighted toward portal entry
      const easedT = rawT < 0.5
        ? 2 * rawT * rawT
        : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      const progress = 0.1 + easedT * 0.9;
      const pt = roadCenterline.getPointAtLength(progress * totalLen);
      const scale = 1.12 - progress * 0.58;
      const opacity = progress > 0.88 ? Math.max(0, 1 - (progress - 0.88) / 0.12) : 1;

      const bobLeft = prefersReducedMotion ? 0 : -Math.abs(Math.sin(progress * Math.PI * 14)) * 4.5;
      const bobRight = prefersReducedMotion ? 0 : -Math.abs(Math.sin(progress * Math.PI * 14 + 0.95)) * 4.5;

      avatarsGroup.setAttribute(
        'transform',
        `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) scale(${scale.toFixed(3)})`
      );
      avatarsGroup.style.opacity = opacity.toFixed(3);
      avatarMe.setAttribute('transform', `translate(-19, ${bobLeft.toFixed(2)})`);
      avatarTiwari.setAttribute('transform', `translate(19, ${bobRight.toFixed(2)})`);

      if (rawT < 1) {
        roadAnimId = requestAnimationFrame(step);
      } else {
        roadAnimId = null;
        triggerPortalTransition();
      }
    }

    roadAnimId = requestAnimationFrame(step);
  }

  function triggerPortalTransition() {
    if (currentScene !== 1) return;
    sound.playCelebrationChord();
    portalFlash.classList.add('active');
    setTimeout(() => {
      goToScene(2);
      setTimeout(() => {
        portalFlash.classList.remove('active');
      }, 280);
    }, 260);
  }

  /* =========================================================
     5. COSMIC STARFIELD & FIREWORKS CANVAS
     ========================================================= */
  const cosmicCanvas = document.getElementById('cosmic-canvas');
  const cosmicCtx = cosmicCanvas.getContext('2d');
  let cw = 0;
  let ch = 0;
  let dpr = 1;

  const stars = [];
  const rockets = [];
  const sparks = [];
  let fireworkCooldown = 0;

  const FIREWORK_PALETTE = [
    '#fbbf24', // gold
    '#fde68a', // soft amber
    '#c4b5fd', // lavender
    '#a78bfa', // violet
    '#38bdf8', // sky blue
    '#ffffff', // starlight white
    '#fb7185', // warm coral
  ];

  function initStars() {
    stars.length = 0;
    const count = Math.min(160, Math.max(85, Math.floor((cw * ch) / 9500)));
    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 0.7 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.03,
        tint: i % 5 === 0 ? '#fde68a' : i % 3 === 0 ? '#ddd6fe' : '#ffffff',
      });
    }
  }

  function burstFirework(x, y, count = 46) {
    const colorA = FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)];
    const colorB = FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)];

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 1.6 + Math.random() * 4.4;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
        radius: 1.5 + Math.random() * 2.1,
        color: i % 2 === 0 ? colorA : colorB,
      });
    }
  }

  function launchRocket(targetX = null, targetY = null) {
    const startX = targetX !== null ? targetX + (Math.random() - 0.5) * 30 : cw * (0.16 + Math.random() * 0.68);
    const destX = targetX !== null ? targetX : startX + (Math.random() - 0.5) * 60;
    const destY = targetY !== null ? targetY : ch * (0.14 + Math.random() * 0.36);

    rockets.push({
      x: startX,
      y: ch + 12,
      tx: destX,
      ty: destY,
      vx: (destX - startX) / 28,
      vy: (destY - (ch + 12)) / 28,
      color: FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)],
    });
  }

  function resizeCanvases() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;

    cosmicCanvas.width = Math.floor(cw * dpr);
    cosmicCanvas.height = Math.floor(ch * dpr);
    cosmicCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initStars();
    if (currentScene === 5) {
      initFinaleParticles(false);
    }
  }

  function renderCosmicLoop() {
    cosmicCtx.clearRect(0, 0, cw, ch);

    // Draw twinkling stars
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      s.phase += s.speed;
      const alpha = 0.28 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      cosmicCtx.globalAlpha = alpha;
      cosmicCtx.fillStyle = s.tint;
      cosmicCtx.beginPath();
      cosmicCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      cosmicCtx.fill();
    }
    cosmicCtx.globalAlpha = 1;

    // Auto-launch celebratory fireworks during Scene 2 and Scene 5
    const allowFireworks = currentScene === 2 || currentScene === 5;
    if (allowFireworks && !prefersReducedMotion) {
      fireworkCooldown -= 1;
      if (fireworkCooldown <= 0) {
        launchRocket();
        fireworkCooldown = currentScene === 2 ? 42 + Math.floor(Math.random() * 28) : 56 + Math.floor(Math.random() * 35);
      }
    }

    // Update rising rockets
    for (let i = rockets.length - 1; i >= 0; i -= 1) {
      const r = rockets[i];
      r.x += r.vx;
      r.y += r.vy;

      cosmicCtx.fillStyle = r.color;
      cosmicCtx.beginPath();
      cosmicCtx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
      cosmicCtx.fill();

      if (r.y <= r.ty) {
        burstFirework(r.x, r.y, 44);
        rockets.splice(i, 1);
      }
    }

    // Update sparks
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const p = sparks[i];
      p.vx *= 0.975;
      p.vy = p.vy * 0.975 + 0.045; // subtle gravity
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      cosmicCtx.globalAlpha = p.life;
      cosmicCtx.fillStyle = p.color;
      cosmicCtx.beginPath();
      cosmicCtx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
      cosmicCtx.fill();
    }
    cosmicCtx.globalAlpha = 1;

    requestAnimationFrame(renderCosmicLoop);
  }

  /* =========================================================
     6. SCENE 5: STARDUST CONSTELLATION PARTICLE FINALE
     ========================================================= */
  const finaleCanvas = document.getElementById('finale-canvas');
  const finaleCtx = finaleCanvas.getContext('2d');
  const finaleParticles = [];
  let finaleAnimId = null;
  let pointer = { x: -9999, y: -9999, active: false };
  let finaleStartTime = 0;

  function sampleConstellationTargets(width, height) {
    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    const octx = offscreen.getContext('2d');

    const cy = Math.min(Math.max(height * 0.39, 195), Math.max(195, height - 245));
    const cx = width * 0.5;
    const minScale = Math.min(width, height * 0.9);
    const radius = Math.max(76, Math.min(148, minScale * 0.24));
    const fontSize = Math.max(52, Math.min(118, minScale * 0.195));

    octx.textAlign = 'center';
    octx.textBaseline = 'middle';

    // 1. Radiant starburst halo ring around 2027 (cyan & violet)
    octx.strokeStyle = '#c4b5fd';
    octx.lineWidth = Math.max(3, radius * 0.045);
    octx.setLineDash([7, 10]);
    octx.beginPath();
    octx.arc(cx, cy, radius, 0, Math.PI * 2);
    octx.stroke();

    // Outer dotted celebratory ring
    octx.setLineDash([3, 14]);
    octx.strokeStyle = '#38bdf8';
    octx.lineWidth = Math.max(2.5, radius * 0.03);
    octx.beginPath();
    octx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
    octx.stroke();
    octx.setLineDash([]);

    // 2. Radiant 4-point star crown atop the ring
    const starY = cy - radius * 1.18;
    const starSize = radius * 0.22;
    octx.fillStyle = '#fde68a';
    octx.beginPath();
    octx.moveTo(cx, starY - starSize);
    octx.lineTo(cx + starSize * 0.3, starY - starSize * 0.3);
    octx.lineTo(cx + starSize, starY);
    octx.lineTo(cx + starSize * 0.3, starY + starSize * 0.3);
    octx.lineTo(cx, starY + starSize);
    octx.lineTo(cx - starSize * 0.3, starY + starSize * 0.3);
    octx.lineTo(cx - starSize, starY);
    octx.lineTo(cx - starSize * 0.3, starY - starSize * 0.3);
    octx.closePath();
    octx.fill();

    // 3. Bold "2027" centerpiece in warm gold
    octx.font = `800 ${fontSize}px Outfit, "Segoe UI", sans-serif`;
    octx.fillStyle = '#fbbf24';
    octx.fillText('2027', cx, cy + 4);

    // Sample pixels from offscreen canvas
    const imgData = octx.getImageData(0, 0, width, height).data;
    const targets = [];
    const step = width < 520 ? 4 : 5;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const idx = (y * width + x) * 4;
        const alpha = imgData[idx + 3];
        if (alpha > 110) {
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          // Classify gold vs lavender/sky for luminous palette variation
          let color = '#fde68a';
          if (b > r + 20) {
            color = Math.random() > 0.45 ? '#c4b5fd' : '#38bdf8';
          } else if (r > 240 && g > 170) {
            color = Math.random() > 0.35 ? '#fbbf24' : '#ffffff';
          }
          targets.push({ tx: x, ty: y, color });
        }
      }
    }

    // Shuffle and cap particle count for silky 60fps performance
    for (let i = targets.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = targets[i];
      targets[i] = targets[j];
      targets[j] = tmp;
    }

    return targets.slice(0, 1900);
  }

  function initFinaleParticles(withSwirl = true) {
    finaleCanvas.width = Math.floor(cw * dpr);
    finaleCanvas.height = Math.floor(ch * dpr);
    finaleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targets = sampleConstellationTargets(cw, ch);
    finaleParticles.length = 0;
    finaleStartTime = performance.now();

    const cx = cw * 0.5;
    const cy = ch * 0.42;

    for (let i = 0; i < targets.length; i += 1) {
      const t = targets[i];
      const angle = Math.random() * Math.PI * 2;
      const dist = withSwirl ? 40 + Math.random() * Math.max(cw, ch) * 0.55 : 0;
      finaleParticles.push({
        x: withSwirl ? cx + Math.cos(angle) * dist : t.tx,
        y: withSwirl ? cy + Math.sin(angle) * dist : t.ty,
        vx: withSwirl ? Math.cos(angle + 1.4) * (2 + Math.random() * 4) : 0,
        vy: withSwirl ? Math.sin(angle + 1.4) * (2 + Math.random() * 4) : 0,
        tx: t.tx,
        ty: t.ty,
        color: t.color,
        size: 1.3 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function renderFinaleLoop(now) {
    if (currentScene !== 5) {
      finaleAnimId = null;
      return;
    }

    finaleCtx.clearRect(0, 0, cw, ch);
    const elapsed = now - finaleStartTime;
    const gatherStrength = prefersReducedMotion ? 0.25 : Math.min(0.11, 0.015 + (elapsed / 1200) * 0.095);

    for (let i = 0; i < finaleParticles.length; i += 1) {
      const p = finaleParticles[i];
      p.phase += 0.04;

      // Gentle breathing float around target
      const floatX = Math.cos(p.phase) * 1.1;
      const floatY = Math.sin(p.phase * 1.2) * 1.1;

      const dx = p.tx + floatX - p.x;
      const dy = p.ty + floatY - p.y;

      p.vx = p.vx * 0.84 + dx * gatherStrength;
      p.vy = p.vy * 0.84 + dy * gatherStrength;

      // Interactive ripple away from cursor/finger
      if (pointer.active) {
        const pdx = p.x - pointer.x;
        const pdy = p.y - pointer.y;
        const distSq = pdx * pdx + pdy * pdy;
        if (distSq < 5600 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (75 - dist) / 75;
          p.vx += (pdx / dist) * force * 4.5;
          p.vy += (pdy / dist) * force * 4.5;
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      finaleCtx.globalAlpha = 0.72 + 0.28 * Math.sin(p.phase);
      finaleCtx.fillStyle = p.color;
      finaleCtx.beginPath();
      finaleCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      finaleCtx.fill();
    }

    finaleCtx.globalAlpha = 1;
    finaleAnimId = requestAnimationFrame(renderFinaleLoop);
  }

  function startFinale() {
    document.body.classList.add('finale-active');
    initFinaleParticles(!prefersReducedMotion);
    if (finaleAnimId !== null) cancelAnimationFrame(finaleAnimId);
    finaleAnimId = requestAnimationFrame(renderFinaleLoop);

    // Celebratory welcome burst on Scene 5 entry
    if (!prefersReducedMotion) {
      setTimeout(() => burstFirework(cw * 0.24, ch * 0.22, 36), 300);
      setTimeout(() => burstFirework(cw * 0.76, ch * 0.24, 36), 650);
    }
  }

  function stopFinale() {
    document.body.classList.remove('finale-active');
    if (finaleAnimId !== null) {
      cancelAnimationFrame(finaleAnimId);
      finaleAnimId = null;
    }
  }

  /* =========================================================
     7. SCENE NAVIGATION
     ========================================================= */
  function goToScene(num) {
    currentScene = num;

    scenes.forEach((sceneEl, idx) => {
      sceneEl.classList.toggle('active', idx + 1 === num);
    });

    stepDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx + 1 === num);
    });

    if (num === 1) {
      stopFinale();
      startRoadWalk();
    } else {
      stopRoadWalk();
    }

    if (num === 2 && !prefersReducedMotion) {
      setTimeout(() => burstFirework(cw * 0.25, ch * 0.26, 40), 150);
      setTimeout(() => burstFirework(cw * 0.75, ch * 0.24, 40), 420);
    }

    if (num === 4) {
      resetEnvelope();
    }

    if (num === 5) {
      startFinale();
    } else {
      stopFinale();
    }
  }

  /* =========================================================
     8. SCENE 3: POLAROID GALLERY CONTROLS
     ========================================================= */
  function renderGalleryDots() {
    galleryDots.innerHTML = '';
    MEMORIES.forEach((_, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gallery-dot${idx === currentPhotoIdx ? ' active' : ''}`;
      btn.setAttribute('aria-label', `Photo ${idx + 1} of ${MEMORIES.length}`);
      btn.addEventListener('click', () => showPhoto(idx));
      galleryDots.appendChild(btn);
    });
  }

  function showPhoto(index, immediate = false) {
    const safeIdx = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[safeIdx];
    currentPhotoIdx = safeIdx;

    const applyUpdate = () => {
      polaroidImg.src = item.src;
      polaroidImg.alt = item.alt;
      polaroidImg.classList.toggle('crop-top-artifact', item.cropTopArtifact);
      polaroidCard.classList.toggle('is-portrait', item.portrait);
      polaroidCard.classList.toggle('tilt-right', safeIdx % 2 === 1);
      polaroidCaption.textContent = item.caption;
      polaroidCounter.textContent = `${safeIdx + 1} / ${MEMORIES.length}`;

      Array.from(galleryDots.children).forEach((dot, idx) => {
        dot.classList.toggle('active', idx === safeIdx);
      });
    };

    if (immediate || prefersReducedMotion) {
      applyUpdate();
      return;
    }

    sound.playChime(659.25 + safeIdx * 32, 0.35, 0.03);
    polaroidCard.classList.add('swapping');
    setTimeout(() => {
      applyUpdate();
      polaroidCard.classList.remove('swapping');
    }, 170);
  }

  prevPhotoBtn.addEventListener('click', () => showPhoto(currentPhotoIdx - 1));
  nextPhotoBtn.addEventListener('click', () => showPhoto(currentPhotoIdx + 1));

  // Touch swipe on Polaroid card
  let touchStartX = null;
  polaroidCard.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  polaroidCard.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 38) {
      showPhoto(deltaX < 0 ? currentPhotoIdx + 1 : currentPhotoIdx - 1);
    }
    touchStartX = null;
  }, { passive: true });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (currentScene === 3) {
      if (e.key === 'ArrowLeft') showPhoto(currentPhotoIdx - 1);
      if (e.key === 'ArrowRight') showPhoto(currentPhotoIdx + 1);
    }
  });

  /* =========================================================
     9. SCENE 4: SEALED ENVELOPE INTERACTION
     ========================================================= */
  function resetEnvelope() {
    if (envelopeTimer) {
      clearTimeout(envelopeTimer);
      envelopeTimer = null;
    }
    envelopeOpened = false;
    envelopeWrapper.classList.remove('opened');
    envelopeView.classList.add('active');
    letterView.classList.remove('active');
  }

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelopeWrapper.classList.add('opened');
    sound.playCelebrationChord();

    if (!prefersReducedMotion) {
      burstFirework(cw * 0.5, ch * 0.42, 32);
    }

    envelopeTimer = setTimeout(() => {
      envelopeView.classList.remove('active');
      letterView.classList.add('active');
    }, 760);
  }

  envelopeWrapper.addEventListener('click', openEnvelope);
  envelopeWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  /* =========================================================
     10. EVENT WIRING & INITIALIZATION
     ========================================================= */
  skipRoadBtn.addEventListener('click', () => {
    sound.playChime(783.99, 0.5, 0.04);
    goToScene(2);
  });

  toMemoriesBtn.addEventListener('click', () => {
    sound.playChime(783.99, 0.5, 0.04);
    goToScene(3);
  });

  toLetterBtn.addEventListener('click', () => {
    sound.playChime(880.0, 0.5, 0.04);
    goToScene(4);
  });

  toFinaleBtn.addEventListener('click', () => {
    sound.playCelebrationChord();
    goToScene(5);
  });

  fireworksBtn.addEventListener('click', () => {
    sound.playCelebrationChord();
    launchRocket(cw * 0.28, ch * 0.22);
    launchRocket(cw * 0.5, ch * 0.17);
    launchRocket(cw * 0.72, ch * 0.22);
  });

  replayBtn.addEventListener('click', () => {
    sound.playChime(523.25, 0.5, 0.04);
    goToScene(1);
  });

  hudHomeBtn.addEventListener('click', () => {
    goToScene(1);
  });

  stepDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = Number(dot.dataset.scene);
      if (target >= 1 && target <= 5) {
        goToScene(target);
      }
    });
  });

  // Tap sky for extra fireworks in Scene 2 & Scene 5 + particle ripple tracking
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, .polaroid-frame, .envelope-wrapper, .letter-paper, .top-hud')) {
      return;
    }
    if (currentScene === 2 || currentScene === 5) {
      burstFirework(e.clientX, e.clientY, 38);
      sound.playChime(659.25 + Math.random() * 260, 0.4, 0.03);
    }
  });

  document.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  window.addEventListener('resize', resizeCanvases);

  // Boot everything cleanly
  buildPerspectiveRoad();
  renderGalleryDots();
  showPhoto(0, true);
  resizeCanvases();
  requestAnimationFrame(renderCosmicLoop);

  const hash = window.location.hash;
  if (hash === '#preview-2') {
    goToScene(2);
  } else if (hash.startsWith('#preview-3')) {
    const idx = Number(hash.split('-')[2] || 0);
    goToScene(3);
    showPhoto(Number.isFinite(idx) ? idx : 0, true);
  } else if (hash === '#preview-4') {
    goToScene(4);
  } else if (hash === '#preview-4-open') {
    goToScene(4);
    envelopeOpened = true;
    envelopeView.classList.remove('active');
    letterView.classList.add('active');
  } else if (hash === '#preview-5') {
    goToScene(5);
  } else {
    startRoadWalk();
  }
})();
