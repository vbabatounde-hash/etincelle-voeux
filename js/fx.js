/* Effets visuels (canvas) et ambiance sonore synthétisée (aucun fichier audio) */
'use strict';

function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }

function createFX(cv) {
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, parts = [], rockets = [], flakes = [], running = false, endAt = 0, last = 0, ambient = false;
  let cfg = { fw: ['#ffffff'], conf: ['#ffffff'], fwRate: .09, confRate: .35, snow: false };
  let onBurst = null;

  function size() { const r = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; }
  addEventListener('resize', size); size();

  const pick = a => a[Math.random() * a.length | 0];
  function launch() {
    rockets.push({ x: W * (.15 + Math.random() * .7), y: H, vx: (Math.random() - .5) * 2, vy: -(H / 55) * (.9 + Math.random() * .4),
                   ty: H * (.15 + Math.random() * .3), c: hexToRgb(pick(cfg.fw)) });
  }
  function burst(x, y, c) {
    const n = 100, v0 = W / 260;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * 2 * i / n, v = (Math.random() * .6 + .4) * v0;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c, g: .03 * (W / 800) });
    }
    if (onBurst) onBurst();
  }
  function mkFlake(initial, snow) {
    const k = W / 900 + .5;
    return snow
      ? { snow: true, x: Math.random() * W, y: initial ? Math.random() * H : -10, r: (1.5 + Math.random() * 3) * k, vy: (.5 + Math.random() * 1.2) * k, vx: (Math.random() - .5) * .6, ph: Math.random() * 6.28, c: '#ffffff' }
      : { x: Math.random() * W, y: initial ? -Math.random() * H * .6 : -10, w: (4 + Math.random() * 7) * k, h: (3 + Math.random() * 5) * k,
          vy: (1 + Math.random() * 2.2) * k, vx: (Math.random() - .5) * 1.2, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .2, c: pick(cfg.conf), ph: Math.random() * 6.28 };
  }

  function loop(ts) {
    const dt = Math.min(2, (ts - last) / 16.7 || 1); last = ts;
    const showing = ts < endAt;
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const rate = showing ? cfg.fwRate : (ambient ? cfg.fwRate * .35 : 0);
    if (rate && Math.random() < rate * dt) launch();
    rockets = rockets.filter(r => {
      r.x += r.vx * dt; r.y += r.vy * dt; r.vy += .15 * dt;
      ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillRect(r.x, r.y, 3, 3);
      if (r.vy >= -1 || r.y <= r.ty) { burst(r.x, r.y, r.c); return false; } return true;
    });
    parts = parts.filter(q => {
      q.x += q.vx * dt; q.y += q.vy * dt; q.vy += q.g * dt; q.vx *= .99; q.life -= .012 * dt;
      if (q.life <= 0) return false;
      ctx.fillStyle = `rgba(${q.c[0]},${q.c[1]},${q.c[2]},${q.life})`;
      const s = 2.5 * (W / 900) + 1; ctx.fillRect(q.x, q.y, s, s); return true;
    });
    ctx.globalCompositeOperation = 'source-over';
    if (showing && Math.random() < cfg.confRate * dt) flakes.push(mkFlake(false, false));
    if (cfg.snow && Math.random() < .5 * dt) flakes.push(mkFlake(false, true));
    flakes = flakes.filter(f => {
      f.ph += .04 * dt; f.y += f.vy * dt; f.x += (f.vx + Math.sin(f.ph) * .6) * dt;
      if (f.y > H + 20) return false;
      ctx.globalAlpha = .85; ctx.fillStyle = f.c;
      if (f.snow) { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); }
      else { f.rot += f.vr * dt; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h); ctx.restore(); }
      ctx.globalAlpha = 1; return true;
    });
    if (showing || ambient || cfg.snow || parts.length || rockets.length || flakes.length) requestAnimationFrame(loop);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }
  function start() { if (!running && !reduce) { running = true; last = performance.now(); requestAnimationFrame(loop); } }

  return {
    setCfg(c) {
      cfg = { fw: c.fw, conf: c.conf, fwRate: c.fwRate, confRate: c.confRate, snow: c.snow };
      if (cfg.snow && !reduce) { if (!flakes.some(f => f.snow)) for (let i = 0; i < 70; i++) flakes.push(mkFlake(true, true)); start(); }
    },
    show(ms) {
      if (reduce) return;
      endAt = performance.now() + (ms || 14000);
      for (let i = 0; i < 6; i++) setTimeout(launch, i * 200);
      for (let i = 0; i < 90; i++) flakes.push(mkFlake(true, false));
      start();
    },
    ambient(on) { ambient = on; if (on) start(); },
    onBurst(fn) { onBurst = fn; }
  };
}

/* ---------- Ambiance sonore : air traditionnel du Nouvel An joué avec un son de carillon synthétisé ---------- */
const Sound = (() => {
  let ac = null, master = null, on = false, timer = null;
  const N = { G4:392, C5:523.25, D5:587.33, E5:659.25, G5:783.99, A5:880 };
  const PHRASE = [['G4',1],['C5',1.5],['C5',.5],['C5',1],['E5',1],['D5',1.5],['C5',.5],['D5',1],['E5',1],
                  ['C5',1.5],['C5',.5],['E5',1],['G5',1],['A5',3]];
  const BEAT = .62;

  function init() {
    if (ac) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC(); master = ac.createGain(); master.gain.value = 0;
    const dly = ac.createDelay(1); dly.delayTime.value = .32;
    const fb = ac.createGain(); fb.gain.value = .35; dly.connect(fb); fb.connect(dly);
    const wet = ac.createGain(); wet.gain.value = .35; dly.connect(wet); wet.connect(master);
    master.connect(ac.destination); master.dly = dly;
  }
  function bell(f, when, dur) {
    [[1, .5], [2, .18], [3.01, .07]].forEach(([m, g]) => {
      const o = ac.createOscillator(), e = ac.createGain();
      o.type = 'sine'; o.frequency.value = f * m;
      e.gain.setValueAtTime(0, when); e.gain.linearRampToValueAtTime(g, when + .01);
      e.gain.exponentialRampToValueAtTime(.0005, when + dur + 1.2);
      o.connect(e); e.connect(master); e.connect(master.dly); o.start(when); o.stop(when + dur + 1.3);
    });
  }
  function phrase() {
    if (!on) return;
    let t0 = ac.currentTime + .05, total = 0;
    PHRASE.forEach(([n, b]) => { bell(N[n], t0 + total * BEAT, b * BEAT); total += b; });
    timer = setTimeout(phrase, (total + 1) * BEAT * 1000);
  }
  return {
    get on() { return on; },
    start() { init(); if (!ac) return false; if (ac.state === 'suspended') ac.resume(); on = true;
              master.gain.cancelScheduledValues(ac.currentTime); master.gain.linearRampToValueAtTime(.45, ac.currentTime + .3);
              clearTimeout(timer); phrase(); return true; },
    stop() { on = false; clearTimeout(timer); if (ac) { master.gain.cancelScheduledValues(ac.currentTime); master.gain.linearRampToValueAtTime(0, ac.currentTime + .2); } },
    pop() { // petit « boum » de feu d'artifice
      if (!on || !ac) return;
      const len = ac.sampleRate * .35, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      const s = ac.createBufferSource(); s.buffer = buf;
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
      const g = ac.createGain(); g.gain.value = .25; s.connect(f); f.connect(g); g.connect(ac.destination); s.start();
    }
  };
})();
