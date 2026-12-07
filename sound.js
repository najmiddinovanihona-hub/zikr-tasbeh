// Ovozlar — hammasi Web Audio bilan kodda hosil qilinadi (fayl yuklanmaydi, oflayn ishlaydi).
// Do'zax foni: gumburlash, olov, chirsillash. Jannat foni: shabada, daryo, qushlar, yumshoq musiqa.
// Hodisalar: tasbeh doni + sakrash + toshga qo'nish, maqsadga yetganda qo'ng'iroqcha.
(() => {
  const KEY = "zikr-sound-muted";
  let ctx = null, master, reverb, hellBus, paraBus, white, brown;
  let muted = localStorage.getItem(KEY) === "1";
  let mode = "hell";
  const VOL = 0.9;

  const rand = (a, b) => a + Math.random() * (b - a);

  function noiseBuffer(seconds, kind) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const b = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return b;
  }
  function impulse(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return b;
  }
  const loop = (buf, ...chain) => {
    const s = ctx.createBufferSource();
    s.buffer = buf; s.loop = true;
    s.loopStart = 0; s.start(0, rand(0, buf.duration));
    let n = s;
    for (const c of chain) n = n.connect(c);
    return s;
  };
  const filt = (type, f, q = 0.7) => { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; x.Q.value = q; return x; };
  const gain = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const lfo = (freq, depth, param) => {
    const o = ctx.createOscillator(); o.frequency.value = freq;
    const g = gain(depth); o.connect(g).connect(param); o.start();
  };

  function buildHell() {
    // chuqur gumburlash
    loop(brown, filt("lowpass", 110), gain(0.55), hellBus);
    // olov shovqini (sekin "nafas oladi")
    const roarG = gain(0.06);
    loop(white, filt("bandpass", 380, 0.6), roarG, hellBus);
    lfo(0.13, 0.03, roarG.gain);
    const roar2 = filt("lowpass", 900);
    loop(brown, roar2, gain(0.25), hellBus);
    lfo(0.07, 300, roar2.frequency);
    // qo'rqinchli past tovush
    [55, 58.3, 82.4].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i === 2 ? "triangle" : "sine"; o.frequency.value = f;
      const g = gain(i === 2 ? 0.012 : 0.04);
      o.connect(g).connect(hellBus); o.start();
      lfo(0.05 + i * 0.03, 0.015, g.gain);
    });
  }

  function buildParadise() {
    // shabada
    const wf = filt("bandpass", 700, 0.5);
    const wg = gain(0.035);
    loop(white, wf, wg, paraBus);
    lfo(0.08, 350, wf.frequency);
    lfo(0.11, 0.015, wg.gain);
    // daryo shildirashi
    const rf = filt("bandpass", 2600, 1.2);
    const rg = gain(0.03);
    loop(white, filt("highpass", 900), rf, rg, paraBus);
    lfo(3.1, 0.012, rg.gain);
    lfo(0.7, 500, rf.frequency);
    // yumshoq musiqa (akkord)
    const pad = gain(0.0);
    const padLp = filt("lowpass", 1400);
    pad.connect(padLp);
    padLp.connect(paraBus);
    padLp.connect(reverb);
    pad.gain.value = 0.16;
    [261.63, 329.63, 392.0, 493.88, 587.33].forEach((f, i) => {
      [-4, 4].forEach((det) => {
        const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = f; o.detune.value = det;
        const g = gain(0.03);
        o.connect(g).connect(pad); o.start();
        lfo(0.09 + i * 0.023, 0.02, g.gain);
      });
    });
  }

  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = gain(muted ? 0 : VOL);
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    reverb = ctx.createConvolver();
    reverb.buffer = impulse(2.8);
    reverb.connect(gain(0.35)).connect(master);
    hellBus = gain(mode === "hell" ? 1 : 0);
    paraBus = gain(mode === "paradise" ? 1 : 0);
    hellBus.connect(master); paraBus.connect(master);
    white = noiseBuffer(4, "white");
    brown = noiseBuffer(6, "brown");
    buildHell();
    buildParadise();
    setInterval(tick, 60);
  }

  // ---------- tasodifiy hodisalar: chirsillash, qushlar ----------
  let nextBird = 0;
  function crackle() {
    const t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = white;
    const g = gain(0);
    const p = ctx.createStereoPanner(); p.pan.value = rand(-0.8, 0.8);
    s.connect(filt("highpass", rand(1200, 3500))).connect(g).connect(p).connect(hellBus);
    const v = rand(0.04, 0.22), d = rand(0.005, 0.03);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    s.start(t, rand(0, 3), d + 0.02);
  }
  function bird() {
    const t0 = ctx.currentTime;
    const p = ctx.createStereoPanner(); p.pan.value = rand(-0.9, 0.9);
    const out = gain(rand(0.02, 0.05));
    out.connect(p); p.connect(paraBus); p.connect(reverb);
    const base = rand(2200, 3600), n = 2 + Math.floor(rand(0, 5));
    for (let i = 0; i < n; i++) {
      const t = t0 + i * rand(0.09, 0.16);
      const o = ctx.createOscillator(); o.type = "sine";
      const g = gain(0);
      o.frequency.setValueAtTime(base * rand(0.9, 1.1), t);
      o.frequency.exponentialRampToValueAtTime(base * rand(1.2, 1.6), t + 0.06);
      o.frequency.exponentialRampToValueAtTime(base * rand(0.8, 1), t + 0.1);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      o.connect(g).connect(out); o.start(t); o.stop(t + 0.13);
    }
  }
  function tick() {
    if (!ctx || ctx.state !== "running" || muted) return;
    if (mode === "hell") { if (Math.random() < 0.45) crackle(); if (Math.random() < 0.15) crackle(); }
    else if (mode === "paradise" && ctx.currentTime > nextBird) { bird(); nextBird = ctx.currentTime + rand(1.2, 4); }
  }

  // ---------- hodisa tovushlari ----------
  function click(t, f, v) {
    const s = ctx.createBufferSource(); s.buffer = white;
    const g = gain(0);
    s.connect(filt("bandpass", f, 4)).connect(g).connect(master);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
    s.start(t, rand(0, 3), 0.04);
  }
  function tap() {
    init();
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    // tasbeh doni chiqillashi
    click(t, 3200, 0.5);
    click(t + 0.025, 2400, 0.3);
    // sakrash shovqini
    const s = ctx.createBufferSource(); s.buffer = white;
    const bp = filt("bandpass", 300, 1.5);
    const g = gain(0);
    s.connect(bp).connect(g).connect(master);
    bp.frequency.setValueAtTime(300, t); bp.frequency.exponentialRampToValueAtTime(1400, t + 0.2); bp.frequency.exponentialRampToValueAtTime(500, t + 0.36);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.12); g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    s.start(t, rand(0, 3), 0.4);
    // toshga qo'nish
    const tl = t + 0.36;
    const o = ctx.createOscillator(); o.type = "sine";
    const og = gain(0);
    o.frequency.setValueAtTime(120, tl); o.frequency.exponentialRampToValueAtTime(45, tl + 0.2);
    og.gain.setValueAtTime(0.55, tl); og.gain.exponentialRampToValueAtTime(0.001, tl + 0.28);
    o.connect(og).connect(master); o.start(tl); o.stop(tl + 0.3);
    const n = ctx.createBufferSource(); n.buffer = brown;
    const ng = gain(0);
    n.connect(filt("lowpass", 700)).connect(ng).connect(master);
    ng.gain.setValueAtTime(0.5, tl); ng.gain.exponentialRampToValueAtTime(0.001, tl + 0.12);
    n.start(tl, rand(0, 4), 0.15);
  }
  function undo() {
    init();
    if (!ctx || muted) return;
    click(ctx.currentTime, 1400, 0.3);
  }
  function bell(t, f, v, dur = 2.6) {
    [[1, 1], [2.76, 0.45], [5.4, 0.2], [8.93, 0.08]].forEach(([m, a]) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f * m;
      const g = gain(0);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0005, t + dur / m ** 0.3);
      o.connect(g); g.connect(master); g.connect(reverb);
      o.start(t); o.stop(t + dur + 0.1);
    });
  }
  function complete() {
    init();
    if (!ctx || muted) return;
    const t = ctx.currentTime + 0.4;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(t + i * 0.13, f, 0.16));
  }
  function setDone() {
    init();
    if (!ctx || muted) return;
    const t = ctx.currentTime + 0.1;
    [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => bell(t + i * 0.16, f, 0.14, 3.5));
  }

  function setMode(m) {
    if (m === mode) return;
    mode = m;
    if (!ctx) return;
    const t = ctx.currentTime;
    hellBus.gain.setTargetAtTime(m === "hell" ? 1 : 0, t + (m === "hell" ? 0 : 0.35), 0.5);
    paraBus.gain.setTargetAtTime(m === "paradise" ? 1 : 0, t + (m === "paradise" ? 0.35 : 0), 0.6);
  }

  function setMuted(v) {
    muted = v;
    localStorage.setItem(KEY, v ? "1" : "0");
    if (v === false) init();
    if (ctx) master.gain.setTargetAtTime(v ? 0 : VOL, ctx.currentTime, 0.1);
  }

  // Brauzerlar ovozni faqat foydalanuvchi bosgandan keyin ruxsat beradi
  const unlock = () => { if (!muted) init(); };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("keydown", unlock);
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (!muted) ctx.resume();
  });

  // ---------- zikrni arabcha o'qib berish (qurilmada arabcha ovoz bo'lsa) ----------
  const arVoice = () => (window.speechSynthesis?.getVoices() || []).find((v) => /^ar/i.test(v.lang));
  function canSpeak() { return !!arVoice(); }
  function speak(text) {
    const v = arVoice();
    if (!v || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = v; u.lang = v.lang; u.rate = 0.8;
    speechSynthesis.speak(u);
  }

  window.Sound = {
    tap, undo, complete, setDone, setMode, setMuted, speak, canSpeak,
    get muted() { return muted; },
  };
})();
