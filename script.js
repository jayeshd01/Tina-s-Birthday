/* ═══════════════════════════════════════════════════════════════════
   BIRTHDAY SURPRISE — script.js
   Made with love for Pratiksha 💗
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

/* ─── HELPERS ────────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);
const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max));

/* ══════════════════════════════════════════════════════════════════
   1. LOADING SCREEN
══════════════════════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const loader = $('loader');
    loader.classList.add('hidden');
    // Boot page 1 animations after load
    setTimeout(bootPage1, 500);
  }, 2000);
});

/* ══════════════════════════════════════════════════════════════════
   2. PAGE MANAGEMENT
══════════════════════════════════════════════════════════════════ */
let currentPage = 1;

function showPage(targetPageNum) {
  // Create overlay for transition
  const overlay = document.createElement('div');
  overlay.className = 'page-transition-overlay';
  document.body.appendChild(overlay);

  // Fade overlay in
  requestAnimationFrame(() => {
    overlay.classList.add('active');
  });

  setTimeout(() => {
    // Hide old page
    const oldPage = $(`page${currentPage}`);
    oldPage.classList.remove('active-page');
    oldPage.style.display = 'none';

    // Show new page
    const newPage = $(`page${targetPageNum}`);
    newPage.style.display = 'flex';
    newPage.classList.add('active-page');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Fade overlay out
    overlay.classList.remove('active');
    setTimeout(() => {
      document.body.removeChild(overlay);
    }, 500);

    currentPage = targetPageNum;

    // Boot the new page
    if (targetPageNum === 2) bootPage2();
    if (targetPageNum === 3) bootPage3();
    if (targetPageNum === 4) bootPage4();

  }, 550);
}

/* ══════════════════════════════════════════════════════════════════
   3. BUTTON WIRING
══════════════════════════════════════════════════════════════════ */
$('startBtn').addEventListener('click', e => {
  sparkBurst(e.clientX, e.clientY);
  showPage(2);
});

$('toPage3Btn').addEventListener('click', e => {
  sparkBurst(e.clientX, e.clientY);
  showPage(3);
});

$('toPage4Btn').addEventListener('click', e => {
  sparkBurst(e.clientX, e.clientY);
  showPage(4);
});

$('patienceBtn').addEventListener('click', () => {
  openFinalOverlay();
});

$('endingBtn').addEventListener('click', () => {
  showCinematicEnding();
});

/* ══════════════════════════════════════════════════════════════════
   4. MUSIC CONTROL
══════════════════════════════════════════════════════════════════ */
const musicBtn = $('musicBtn');
const bgMusic  = $('bgMusic');
let isPlaying  = false;

musicBtn.addEventListener('click', () => {
  if (!isPlaying) {
    bgMusic.play().catch(() => {}); // Graceful fail if no file
    musicBtn.classList.add('playing');
    isPlaying = true;
  } else {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
    isPlaying = false;
  }
});

/* ══════════════════════════════════════════════════════════════════
   5. SPARKLE BURST (click fx)
══════════════════════════════════════════════════════════════════ */
function sparkBurst(x, y) {
  const colors = ['#e8a0bf','#c9b1d4','#d4a843','#f8d7ea','#ffffff','#f5e4b3'];
  const wrap = document.createElement('div');
  wrap.className = 'sparkle-burst';
  wrap.style.left = x + 'px';
  wrap.style.top  = y + 'px';
  document.body.appendChild(wrap);

  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'sparkle-burst-particle';
    const angle  = (360 / 18) * i;
    const dist   = rand(50, 120);
    const tx = `translateX(${Math.cos(angle * Math.PI / 180) * dist}px)`;
    const ty = `translateY(${Math.sin(angle * Math.PI / 180) * dist}px)`;
    p.style.setProperty('--tx', tx);
    p.style.setProperty('--ty', ty);
    p.style.background = colors[randInt(0, colors.length)];
    p.style.animationDelay = rand(0, 0.15) + 's';
    wrap.appendChild(p);
  }

  setTimeout(() => wrap.remove(), 900);
}

/* ══════════════════════════════════════════════════════════════════
   6. FLOATING HEARTS GENERATOR
══════════════════════════════════════════════════════════════════ */
function spawnHearts(containerId, count = 12) {
  const container = $(containerId);
  if (!container) return;
  const emojis = ['💗','🌸','✨','💫','🌷','❤️','🩷','✦'];

  for (let i = 0; i < count; i++) {
    const h = document.createElement('span');
    h.className = 'float-heart';
    h.textContent = emojis[randInt(0, emojis.length)];
    h.style.left     = rand(0, 100) + '%';
    h.style.bottom   = '-10px';
    h.style.fontSize = rand(0.7, 1.5) + 'rem';
    h.style.animationDuration  = rand(8, 18) + 's';
    h.style.animationDelay     = rand(0, 12) + 's';
    container.appendChild(h);
  }
}

/* ══════════════════════════════════════════════════════════════════
   7. STARS LAYER
══════════════════════════════════════════════════════════════════ */
function spawnStars(layerId, count = 40) {
  const layer = $(layerId);
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.style.cssText = `
      position: absolute;
      left: ${rand(0,100)}%;
      top:  ${rand(0,100)}%;
      width: ${rand(1,3)}px;
      height: ${rand(1,3)}px;
      border-radius: 50%;
      background: ${['#f8d7ea','#ecdff5','#f5e4b3','#ffffff'][randInt(0,4)]};
      opacity: ${rand(0.3,0.9)};
      animation: sparkleTwinkle ${rand(2,5)}s ease-in-out ${rand(0,4)}s infinite;
    `;
    layer.appendChild(s);
  }
}

/* ══════════════════════════════════════════════════════════════════
   8. PETAL CANVAS ANIMATION
══════════════════════════════════════════════════════════════════ */
class PetalSystem {
  constructor(canvasId, count = 25) {
    this.canvas = $(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.count = count;
    this.petals = [];
    this.running = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.init();
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    this.canvas.width  = parent ? parent.offsetWidth  : window.innerWidth;
    this.canvas.height = parent ? parent.offsetHeight : window.innerHeight;
  }

  init() {
    this.petals = [];
    for (let i = 0; i < this.count; i++) {
      this.petals.push(this.createPetal(true));
    }
  }

  createPetal(scatter = false) {
    const y = scatter ? rand(0, this.canvas.height) : -20;
    return {
      x: rand(0, this.canvas.width),
      y,
      size:    rand(5, 12),
      speedY:  rand(0.5, 1.8),
      speedX:  rand(-0.6, 0.6),
      rotation: rand(0, 360),
      rotSpeed: rand(-1.5, 1.5),
      opacity:  rand(0.4, 0.85),
      color:    ['#f8d7ea','#ecdff5','#fce4f0','#f5d8e8','#e8d5f5'][randInt(0,5)],
      sway:     rand(0.3, 1.2),
      swayOff:  rand(0, Math.PI * 2),
      t:        0,
    };
  }

  drawPetal(p) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    // Simple petal shape
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo( p.size * 0.6,  -p.size,  p.size * 1.2, -p.size * 0.5,  p.size, 0);
    ctx.bezierCurveTo( p.size * 1.2,  p.size * 0.5,  p.size * 0.6, p.size, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  tick() {
    if (!this.running || !this.canvas) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.petals.forEach(p => {
      p.t += 0.02;
      p.y        += p.speedY;
      p.x        += p.speedX + Math.sin(p.t + p.swayOff) * p.sway;
      p.rotation += p.rotSpeed;

      if (p.y > this.canvas.height + 20 || p.x < -20 || p.x > this.canvas.width + 20) {
        Object.assign(p, this.createPetal(false));
      }
      this.drawPetal(p);
    });

    requestAnimationFrame(() => this.tick());
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.tick();
  }

  stop() { this.running = false; }
}

/* ══════════════════════════════════════════════════════════════════
   9. CONFETTI SYSTEM
══════════════════════════════════════════════════════════════════ */
class ConfettiSystem {
  constructor(canvasId, burst = false) {
    this.canvas = $(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.running = false;
    this.burst = burst;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    this.canvas.width  = parent ? parent.offsetWidth  : window.innerWidth;
    this.canvas.height = parent ? parent.offsetHeight : window.innerHeight;
  }

  createParticle(x, y) {
    const colors = ['#e8a0bf','#c9b1d4','#d4a843','#f8d7ea','#ecdff5','#f5e4b3','#ff9de2','#b8a9f0'];
    return {
      x: x ?? rand(0, this.canvas.width),
      y: y ?? rand(-20, -5),
      w: rand(6, 14),
      h: rand(4, 8),
      color: colors[randInt(0, colors.length)],
      speedX: rand(-3, 3),
      speedY: rand(2, 5),
      rotation: rand(0, 360),
      rotSpeed: rand(-5, 5),
      opacity: 1,
      shape: randInt(0, 3), // 0=rect 1=circle 2=star
    };
  }

  spawnBurst(count = 80) {
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height / 4;
    for (let i = 0; i < count; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(3, 10);
      const p = this.createParticle(cx, cy);
      p.speedX = Math.cos(angle) * speed;
      p.speedY = Math.sin(angle) * speed - 3;
      this.particles.push(p);
    }
  }

  start(continuous = true) {
    if (this.running) return;
    this.running = true;
    if (continuous) {
      this.spawnInterval = setInterval(() => {
        for (let i = 0; i < 5; i++) this.particles.push(this.createParticle());
      }, 300);
    }
    this.tick();
  }

  stop() {
    this.running = false;
    clearInterval(this.spawnInterval);
  }

  tick() {
    if (!this.running || !this.canvas) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles = this.particles.filter(p => p.opacity > 0.05);

    this.particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.speedY += 0.08;  // gravity
      p.speedX *= 0.99;  // drag
      p.rotation += p.rotSpeed;
      if (p.y > this.canvas.height - 30) p.opacity -= 0.025;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      if (p.shape === 0) {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.shape === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // small star
        this.drawStar(ctx, 0, 0, p.w / 2);
      }
      ctx.restore();
    });

    requestAnimationFrame(() => this.tick());
  }

  drawStar(ctx, x, y, r) {
    const n = 5;
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const angle = (i * Math.PI) / n - Math.PI / 2;
      const rad   = i % 2 === 0 ? r : r * 0.4;
      i === 0
        ? ctx.moveTo(x + Math.cos(angle) * rad, y + Math.sin(angle) * rad)
        : ctx.lineTo(x + Math.cos(angle) * rad, y + Math.sin(angle) * rad);
    }
    ctx.closePath();
    ctx.fill();
  }
}

/* ══════════════════════════════════════════════════════════════════
   10. PAGE 1 BOOT
══════════════════════════════════════════════════════════════════ */
function bootPage1() {
  // Reveal text with stagger
  const texts = $$('#page1 .reveal-text');
  texts.forEach(el => {
    const delay = parseFloat(el.dataset.delay || 0);
    setTimeout(() => el.classList.add('visible'), delay * 1000);
  });

  // Petals
  const petalSys1 = new PetalSystem('petalsCanvas1', 20);
  petalSys1.start();

  // Stars
  spawnStars('starsLayer1', 50);

  // Hearts
  spawnHearts('floatingHearts1', 15);
}

/* ══════════════════════════════════════════════════════════════════
   11. PAGE 2 BOOT
══════════════════════════════════════════════════════════════════ */
let confettiSys;

function bootPage2() {
  // Petals
  const petalSys2 = new PetalSystem('petalsCanvas2', 18);
  petalSys2.start();

  // Stars
  spawnStars('starsLayer2', 40);

  // Hearts
  spawnHearts('floatingHearts2', 18);

  // Confetti burst
  confettiSys = new ConfettiSystem('confettiCanvas');
  confettiSys.start(true);
  // Extra burst at start
  setTimeout(() => confettiSys.spawnBurst(100), 400);

  // Photo particles
  spawnPhotoParticles('photoParticles');

  // Reveal all .reveal-on-enter with stagger
  revealWithStagger('#page2 .reveal-on-enter');

  // Cake candle click
  const cake = $('birthdayCake');
  if (cake) {
    cake.addEventListener('click', () => {
      cake.classList.toggle('blown');
      if (!cake.classList.contains('blown')) {
        // Relight after 1s
        setTimeout(() => cake.classList.remove('blown'), 3000);
      }
      confettiSys.spawnBurst(60);
    });
  }
}

function spawnPhotoParticles(id) {
  const wrap = $(id);
  if (!wrap) return;
  const emojis = ['✨','💗','🌸','✦','💫'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('span');
    p.style.cssText = `
      position: absolute;
      font-size: ${rand(0.7, 1.3)}rem;
      left: ${rand(-20, 120)}%;
      top:  ${rand(-20, 120)}%;
      animation: heartFloat ${rand(5,10)}s ease-in-out ${rand(0,5)}s infinite;
      pointer-events: none;
      z-index: 0;
    `;
    p.textContent = emojis[randInt(0, emojis.length)];
    wrap.appendChild(p);
  }
}

/* ══════════════════════════════════════════════════════════════════
   12. PAGE 3 BOOT (MEMORIES)
══════════════════════════════════════════════════════════════════ */
function bootPage3() {
  const petalSys3 = new PetalSystem('petalsCanvas3', 18);
  petalSys3.start();

  spawnHearts('floatingHearts3', 14);

  // Header reveal
  revealWithStagger('#page3 .reveal-on-enter', 200);

  // Intersection Observer for memory items
  const memItems = $$('.memory-item');
  const memObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
          spawnMemoryHearts(entry.target);
        }, 150);
        memObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  memItems.forEach(item => memObserver.observe(item));

  // Show "Happy Journey" button only at the end
  const endEl = $('memoriesEnd');
  if (endEl) {
    const endObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          endEl.classList.add('visible');
          endObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    endObserver.observe(endEl);
  }
}

function spawnMemoryHearts(item) {
  const wrap = item.querySelector('.memory-hearts');
  if (!wrap) return;
  const emojis = ['💗','🌸','✨','💫'];
  for (let i = 0; i < 6; i++) {
    const h = document.createElement('span');
    h.style.cssText = `
      position: absolute;
      font-size: ${rand(0.5, 1.1)}rem;
      left: ${rand(0,100)}%;
      bottom: 0;
      animation: heartFloat ${rand(4,8)}s ease-in-out ${rand(0,3)}s 1 forwards;
      pointer-events: none;
    `;
    h.textContent = emojis[randInt(0, emojis.length)];
    wrap.appendChild(h);
  }
}

/* ══════════════════════════════════════════════════════════════════
   13. PAGE 4 BOOT (STORY)
══════════════════════════════════════════════════════════════════ */
let splashConfettiSys;

function bootPage4() {
  const petalSys4 = new PetalSystem('petalsCanvas4', 18);
  petalSys4.start();

  spawnHearts('floatingHearts4', 14);

  // Intersection observer for story cards
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // If splash card, start confetti
        if (entry.target.id === 'storySplash') {
          startSplashConfetti();
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  $$('#page4 .reveal-on-enter, #page4 .story-card, #page4 .patience-wrap').forEach(el => {
    observer.observe(el);
  });
}

function startSplashConfetti() {
  splashConfettiSys = new ConfettiSystem('splashConfetti');
  splashConfettiSys.start(true);
  splashConfettiSys.spawnBurst(60);
}

/* ══════════════════════════════════════════════════════════════════
   14. REVEAL HELPER
══════════════════════════════════════════════════════════════════ */
function revealWithStagger(selector, baseDelay = 100) {
  const els = $$(selector);
  els.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * baseDelay + 200);
  });
}

/* ══════════════════════════════════════════════════════════════════
   15. FINAL OVERLAY — FOR PATIENCE
══════════════════════════════════════════════════════════════════ */
function openFinalOverlay() {
  const overlay = $('finalOverlay');
  overlay.classList.add('active');

  // Start final petal system
  const finalPetalSys = new PetalSystem('finalPetals', 30);
  finalPetalSys.start();

  // Spawn floating particles
  spawnFinalParticles('finalParticles');

  // Show envelope after short delay
  const envelopeWrap = $('envelopeWrap');
  setTimeout(() => {
    envelopeWrap.classList.add('visible');
  }, 600);

  // After 2s, open envelope and show message
  setTimeout(() => {
    const env = $('envelope');
    env.classList.add('open');
  }, 1800);

  setTimeout(() => {
    envelopeWrap.classList.add('hidden');
    showFinalCard();
  }, 3000);
}

function showFinalCard() {
  const card = $('finalCard');
  card.style.display = 'block';
  // Force reflow
  card.offsetHeight;
  requestAnimationFrame(() => {
    card.classList.add('visible');
  });
}

function spawnFinalParticles(id) {
  const wrap = $(id);
  if (!wrap) return;
  const emojis = ['✨','💗','🌸','💫','🌷','✦','🩷','⭐'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('span');
    p.style.cssText = `
      position: absolute;
      font-size: ${rand(0.6, 1.5)}rem;
      left: ${rand(0, 100)}%;
      top:  ${rand(0, 100)}%;
      animation: heartFloat ${rand(8, 16)}s ease-in-out ${rand(0, 8)}s infinite;
      pointer-events: none;
      opacity: 0.6;
    `;
    p.textContent = emojis[randInt(0, emojis.length)];
    wrap.appendChild(p);
  }
}

/* ══════════════════════════════════════════════════════════════════
   16. CINEMATIC ENDING
══════════════════════════════════════════════════════════════════ */
function showCinematicEnding() {
  const ending = $('cinematicEnding');
  const finalCard = $('finalCard');

  // Fade out card
  finalCard.style.transition = 'opacity 0.8s ease';
  finalCard.style.opacity = '0';

  setTimeout(() => {
    finalCard.style.display = 'none';
    ending.classList.add('active');

    // Start ending petal system
    const endPetals = new PetalSystem('endingCanvas', 35);
    endPetals.start();

    // Spawn ending stars
    spawnEndingStars('endingStars');

    // Spawn rising hearts
    spawnRisingHearts('endingHearts');

  }, 850);
}

function spawnEndingStars(id) {
  const wrap = $(id);
  if (!wrap) return;
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('span');
    s.style.cssText = `
      position: absolute;
      left: ${rand(0,100)}%;
      top:  ${rand(0,100)}%;
      width: ${rand(1,4)}px;
      height: ${rand(1,4)}px;
      border-radius: 50%;
      background: ${['#f8d7ea','#e8c56a','#ecdff5','#ffffff','#f5d8e8'][randInt(0,5)]};
      animation: sparkleTwinkle ${rand(1.5,4)}s ease-in-out ${rand(0,5)}s infinite;
      opacity: ${rand(0.4,1)};
    `;
    wrap.appendChild(s);
  }
}

function spawnRisingHearts(id) {
  const wrap = $(id);
  if (!wrap) return;
  const emojis = ['💗','🌸','✨','💫','🌷','🩷'];
  for (let i = 0; i < 20; i++) {
    const h = document.createElement('span');
    h.style.cssText = `
      position: absolute;
      font-size: ${rand(0.8, 2)}rem;
      left: ${rand(0,100)}%;
      bottom: -5%;
      animation: heartFloat ${rand(8,16)}s ease-in-out ${rand(0,10)}s infinite;
      pointer-events: none;
    `;
    h.textContent = emojis[randInt(0, emojis.length)];
    wrap.appendChild(h);
  }
}

/* ══════════════════════════════════════════════════════════════════
   17. PAGE-LEVEL SCROLL OBSERVER (for page 2 elements)
══════════════════════════════════════════════════════════════════ */
// General scroll-based reveal for page 2 items
const scrollObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

// Observe all reveal-on-enter globally
function attachGlobalObserver() {
  $$('.reveal-on-enter').forEach(el => scrollObserver.observe(el));
}
attachGlobalObserver();

/* ══════════════════════════════════════════════════════════════════
   18. SMOOTH MICRO-INTERACTIONS
══════════════════════════════════════════════════════════════════ */
// Button click ripple
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const ripple = document.createElement('span');
  ripple.style.cssText = `
    position: absolute;
    border-radius: 50%;
    width: 80px;
    height: 80px;
    left: ${x - 40}px;
    top: ${y - 40}px;
    background: rgba(255,255,255,0.35);
    transform: scale(0);
    animation: rippleAnim 0.6s ease forwards;
    pointer-events: none;
  `;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
});

// Inject ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(3); opacity: 0; }
  }
  @keyframes sparkleTwinkle {
    0%, 100% { opacity: 0.3; transform: scale(0.8); }
    50% { opacity: 1; transform: scale(1.4); }
  }
`;
document.head.appendChild(rippleStyle);

/* ══════════════════════════════════════════════════════════════════
   19. SPLASH CARD OBSERVER RE-ATTACH on page 4
══════════════════════════════════════════════════════════════════ */
// Re-attach observer when page changes happen
const mutationObserver = new MutationObserver(() => {
  $$('.reveal-on-enter:not(.visible)').forEach(el => scrollObserver.observe(el));
});
mutationObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

/* ══════════════════════════════════════════════════════════════════
   20. PARALLAX EFFECT on memory photos
══════════════════════════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const frames = $$('.memory-photo-frame');
  frames.forEach(frame => {
    const rect = frame.getBoundingClientRect();
    const center = window.innerHeight / 2;
    const offset = (rect.top + rect.height / 2 - center) / window.innerHeight;
    frame.style.transform = `translateY(${offset * -20}px) scale(${frame.matches(':hover') ? 1.02 : 1})`;
  });
}, { passive: true });

/* ══════════════════════════════════════════════════════════════════
   INIT COMPLETE
══════════════════════════════════════════════════════════════════ */
console.log('💗 Birthday Surprise for Pratiksha — Loaded with Love');
