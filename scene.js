// Birinchi shaxs sahnasi: siz olov ustidagi ingichka ko'prikda turibsiz.
// Har bir zikrda keyingi toshga sakraysiz; maqsadga yetganda darvozadan jannatga kirasiz.
(() => {
  const cv = document.getElementById("scene");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  let W = 0, H = 0;

  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const JUMP_MS = 380, LAVA_Y = -5, D = 1.6; // D — toshlar orasidagi masofa
  const S = { from: 0, to: 0, target: 33, jumpAt: -1, paradise: 0, paradiseGoal: 0, last: 0 };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
  const mod = (a, b) => ((a % b) + b) % b;
  const embers = [];
  const cam = { x: 0, y: 0.7, z: 0, hz: 0, F: 0 };

  // 3D nuqtani ekranga proyeksiya qilish
  const proj = (c, x, y, z) => {
    const dz = z - c.z;
    if (dz < 0.12) return null;
    const s = c.F / dz;
    return { x: W / 2 + (x - c.x) * s, y: c.hz + (c.y - y) * s, s, dz };
  };

  function update(shown, target, animate) {
    const now = performance.now();
    const wrap = animate && target === S.target && S.to === S.target && shown === 1;
    if (!animate || target !== S.target || (!wrap && Math.abs(shown - S.to) > 1)) {
      S.target = target; S.from = S.to = shown; S.jumpAt = -1;
    } else if (wrap) {
      S.from = 0; S.to = 1; S.jumpAt = now;
    } else if (shown !== S.to) {
      S.from = S.to; S.to = shown; S.jumpAt = now;
    }
    S.paradiseGoal = shown === target && shown > 0 ? 1 : 0;
    if (!animate) S.paradise = S.paradiseGoal;
  }

  // ================= DO'ZAX =================
  function drawHell(t) {
    const hz = cam.hz;
    const sky = ctx.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, "#0d0202"); sky.addColorStop(1, "#6a1a06");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz + 1);

    // uzoqdagi qoyalar
    ctx.fillStyle = "#1f0503";
    ctx.beginPath(); ctx.moveTo(0, hz);
    for (let x = 0; x <= W + 24; x += 24) ctx.lineTo(x, hz - 6 - rnd(Math.floor(x / 24) + 3) * 30);
    ctx.lineTo(W, hz); ctx.closePath(); ctx.fill();

    // pastdagi lava tubsizligi
    const lg = ctx.createLinearGradient(0, hz, 0, H);
    lg.addColorStop(0, "#ffb020"); lg.addColorStop(0.25, "#ff5a00"); lg.addColorStop(1, "#7a0f00");
    ctx.fillStyle = lg; ctx.fillRect(0, hz, W, H - hz);

    // ufq yog'dusi
    const hg = ctx.createLinearGradient(0, hz - 30, 0, hz + 30);
    hg.addColorStop(0, "rgba(255,150,30,0)"); hg.addColorStop(0.5, "rgba(255,190,60,.6)"); hg.addColorStop(1, "rgba(255,150,30,0)");
    ctx.fillStyle = hg; ctx.fillRect(0, hz - 30, W, 60);

    // lava to'lqinlari (siz oldinga yurganda yaqinlashadi)
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,230,140,.28)";
    const z0 = Math.floor(cam.z / 0.8) + 1;
    for (let i = 0; i < 45; i++) {
      const z = (z0 + i) * 0.8;
      const p = proj(cam, 0, LAVA_Y, z);
      if (!p || p.y > H + 4) continue;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 10) {
        const y = p.y + Math.sin(x * 0.03 + t * 2 + z * 3) * Math.min(6, p.s * 0.06);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // ikki chetdagi olov tillari (uzoqdan yaqinga)
    const fk0 = Math.floor(cam.z / 0.9) + 1;
    for (let i = 34; i >= 0; i--) {
      const k = fk0 + i, z = k * 0.9;
      for (const sideSeed of [1, 2]) {
        const side = sideSeed === 1 ? -1 : 1;
        const x = side * (2.2 + rnd(k * 7 + sideSeed) * 7);
        const flick = 0.75 + 0.25 * Math.sin(t * 8 + k * 1.7 + sideSeed);
        const hgt = (2.5 + rnd(k * 11 + sideSeed) * 3) * flick;
        const b = proj(cam, x, LAVA_Y, z), tip = proj(cam, x + Math.sin(t * 5 + k) * 0.2, LAVA_Y + hgt, z);
        if (!b || !tip) continue;
        const w = 0.5 * b.s;
        if (w < 0.6) continue;
        ctx.fillStyle = `rgba(255,${110 + Math.round(70 * flick)},20,.85)`;
        ctx.beginPath();
        ctx.moveTo(b.x - w, b.y);
        ctx.quadraticCurveTo(b.x - w * 0.8, (b.y + tip.y) / 2, tip.x, tip.y);
        ctx.quadraticCurveTo(b.x + w * 0.8, (b.y + tip.y) / 2, b.x + w, b.y);
        ctx.fill();
        ctx.fillStyle = "rgba(255,230,110,.85)";
        ctx.beginPath();
        ctx.moveTo(b.x - w * 0.45, b.y);
        ctx.quadraticCurveTo(b.x - w * 0.3, (b.y * 2 + tip.y) / 3, (tip.x + b.x) / 2, (b.y + tip.y) / 2);
        ctx.quadraticCurveTo(b.x + w * 0.3, (b.y * 2 + tip.y) / 3, b.x + w * 0.45, b.y);
        ctx.fill();
      }
    }

    // jannat darvozasi (ko'prik oxirida)
    const kNear = Math.max(0, Math.floor(cam.z / D));
    const kFar = Math.min(S.target, kNear + 22);
    const g = proj(cam, 0, 0, S.target * D);
    if (g && S.target <= kFar) {
      const s = g.s, L = g.x - 0.9 * s, R = g.x + 0.9 * s, top = g.y - 2.0 * s, r = 0.9 * s;
      const glow = ctx.createRadialGradient(g.x, g.y - s, 2, g.x, g.y - s, 3.2 * s + 30);
      glow.addColorStop(0, "rgba(255,240,170,.9)"); glow.addColorStop(1, "rgba(255,220,120,0)");
      ctx.fillStyle = glow; ctx.fillRect(g.x - 3.2 * s - 30, g.y - 4.2 * s - 30, 6.4 * s + 60, 6.4 * s + 60);
      const inside = ctx.createLinearGradient(0, top - r, 0, g.y);
      inside.addColorStop(0, "#bfe9ff"); inside.addColorStop(0.6, "#e9f9ff"); inside.addColorStop(1, "#8ee08a");
      ctx.fillStyle = inside;
      ctx.beginPath(); ctx.moveTo(L, g.y); ctx.lineTo(L, top); ctx.arc(g.x, top, r, Math.PI, 0); ctx.lineTo(R, g.y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = Math.max(2, 0.14 * s);
      ctx.stroke();
    }

    // ingichka ko'prik taxtasi
    ctx.fillStyle = "#6e4f30";
    for (let k = kFar - 1; k >= kNear - 1; k--) {
      if (k < 0) continue;
      const left = [], right = [];
      for (let j = 0; j <= 6; j++) {
        const z = (k + j / 6) * D, sag = -Math.sin(Math.PI * j / 6) * 0.15;
        const a = proj(cam, -0.07, sag, z), b = proj(cam, 0.07, sag, z);
        if (a && b) { left.push(a); right.push(b); }
      }
      if (left.length < 2) continue;
      ctx.beginPath();
      left.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i].x, right[i].y);
      ctx.closePath(); ctx.fill();
    }

    // toshlar (uzoqdan yaqinga)
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (let k = kFar; k >= kNear; k--) {
      if (k === 0) continue;
      const p = proj(cam, 0, 0, k * D);
      if (!p) continue;
      const w = (0.85 + rnd(k) * 0.3) * p.s;
      const flat = Math.max(0.18, Math.min(0.6, cam.y / p.dz));
      const h = w * flat;
      const gold = k === S.target;
      ctx.fillStyle = gold ? "#9c7a12" : "#3d3632";
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 0.1 * p.s, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = gold ? "#e9c46a" : "#7b726b";
      ctx.beginPath(); ctx.ellipse(p.x, p.y, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = gold ? "#fff1b8" : "#9b928a";
      ctx.beginPath(); ctx.ellipse(p.x - w * 0.08, p.y - h * 0.12, w * 0.3, h * 0.22, 0, 0, Math.PI * 2); ctx.fill();
      const fs = Math.min(30, p.s * 0.28);
      if (fs >= 7) {
        ctx.font = `bold ${fs}px system-ui, sans-serif`;
        ctx.fillStyle = k <= S.to ? "rgba(255,210,90,.95)" : "rgba(40,20,15,.75)";
        ctx.fillText(String(k), p.x, p.y);
      }
    }

    // ko'tarilayotgan uchqunlar
    for (let n = 0; n < 2; n++) {
      if (embers.length < 90) embers.push({
        x: Math.random() * W, y: H + 4, vy: -(0.8 + Math.random() * 1.8),
        vx: (Math.random() - 0.5) * 0.6, life: 1, r: 1 + Math.random() * 2.4,
      });
    }
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i];
      e.x += e.vx; e.y += e.vy; e.life -= 0.009;
      if (e.life <= 0 || e.y < 0) { embers.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,${120 + Math.round(e.life * 120)},40,${e.life})`;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }

    // qorong'i chetlar
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.55)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }

  // ================= JANNAT =================
  function drawTree(p, fruitSeed) {
    const s = p.s;
    ctx.fillStyle = "#8b5a2b"; ctx.fillRect(p.x - 0.08 * s, p.y - 1.1 * s, 0.16 * s, 1.1 * s);
    ctx.fillStyle = "#3e9a44";
    [[0, -1.5, 0.6], [-0.4, -1.15, 0.42], [0.4, -1.15, 0.42]].forEach(([dx, dy, r]) => {
      ctx.beginPath(); ctx.arc(p.x + dx * s, p.y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = fruitSeed > 0.5 ? "#e63946" : "#ffb703";
    [[-0.2, -1.55], [0.2, -1.3], [-0.45, -1.1], [0.38, -1.62], [0.02, -1.8]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(p.x + dx * s, p.y + dy * s, Math.max(1, 0.07 * s), 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawParadise(t) {
    const c = { x: Math.sin(t * 0.5) * 0.05, y: 0.9, z: t * 0.35, hz: H * 0.4, F: H * 0.55 };
    const hz = c.hz;

    const sky = ctx.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, "#6ec3ff"); sky.addColorStop(1, "#e6f7ff");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz + 1);

    // quyosh
    const sx = W * 0.8, sy = H * 0.14;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.3);
    ctx.strokeStyle = "rgba(255,214,90,.8)"; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(34, 0); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = "#ffe066"; ctx.beginPath(); ctx.arc(sx, sy, 18, 0, Math.PI * 2); ctx.fill();

    // bulutlar
    ctx.fillStyle = "rgba(255,255,255,.95)";
    for (let i = 0; i < 3; i++) {
      const x = mod(i * (W / 3) + t * 12, W + 100) - 50, y = 22 + i * 14;
      [[0, 0, 12], [12, -5, 14], [26, 0, 11]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill(); });
    }

    // ufqdagi saroy
    const px = W / 2, py = hz - 22;
    ctx.fillStyle = "#fff6dc"; ctx.fillRect(px - 24, py, 48, 22);
    ctx.fillStyle = "#f0c75e"; ctx.beginPath(); ctx.arc(px, py, 16, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#fff6dc"; ctx.fillRect(px - 34, py - 16, 5, 38); ctx.fillRect(px + 29, py - 16, 5, 38);
    ctx.fillStyle = "#f0c75e";
    ctx.beginPath(); ctx.arc(px - 31.5, py - 16, 3.5, Math.PI, 0); ctx.arc(px + 31.5, py - 16, 3.5, Math.PI, 0); ctx.fill();

    // tepaliklar
    ctx.fillStyle = "#9be08a";
    ctx.beginPath(); ctx.moveTo(0, hz);
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, hz - 8 - Math.abs(Math.sin(x * 0.015 + 1)) * 14 * (Math.abs(x - px) > 45 ? 1 : 0.2));
    ctx.lineTo(W, hz); ctx.closePath(); ctx.fill();

    // o'tloq
    const gg = ctx.createLinearGradient(0, hz, 0, H);
    gg.addColorStop(0, "#8fd86f"); gg.addColorStop(1, "#3f9e45");
    ctx.fillStyle = gg; ctx.fillRect(0, hz, W, H - hz);

    // oltin yo'lak va daryo
    const strip = (x0, x1, color) => {
      const a = proj(c, x0, 0, c.z + 0.3), b = proj(c, x1, 0, c.z + 0.3), d = proj(c, x0, 0, c.z + 200), e = proj(c, x1, 0, c.z + 200);
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(d.x, d.y); ctx.lineTo(e.x, e.y); ctx.lineTo(b.x, b.y); ctx.closePath(); ctx.fill();
    };
    strip(-0.45, 0.45, "#f6e7b0");
    strip(1.6, 2.8, "#4fb3e8");
    ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2;
    for (let i = 0; i < 30; i++) {
      const z = Math.floor(c.z / 0.7) * 0.7 + 0.7 + i * 0.7 + (t * 0.4) % 0.7;
      const p = proj(c, 2.0 + rnd(Math.floor(z / 0.7)) * 0.5, 0, z);
      if (!p || p.y > H) continue;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.25 * p.s, p.y); ctx.stroke();
    }

    // gullar
    const cols = ["#ff6b9a", "#ffd166", "#ffffff", "#c77dff", "#ff8c42"];
    const f0 = Math.floor(c.z / 0.35) + 1;
    for (let i = 70; i >= 0; i--) {
      const k = f0 + i;
      const side = rnd(k * 5) > 0.5 ? 1 : -1;
      let x = side * (0.6 + rnd(k * 9) * 4.5);
      if (x > 1.5 && x < 2.9) x += 1.5;
      const p = proj(c, x, 0, k * 0.35);
      if (!p || p.y > H + 5) continue;
      const r = Math.max(0.8, 0.05 * p.s);
      ctx.fillStyle = cols[k % cols.length];
      for (let a = 0; a < 4; a++) {
        ctx.beginPath(); ctx.arc(p.x + Math.cos(a * Math.PI / 2) * r, p.y + Math.sin(a * Math.PI / 2) * r * 0.6, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f4a300"; ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.7, 0, Math.PI * 2); ctx.fill();
    }

    // daraxtlar ikki tomonda (uzoqdan yaqinga)
    const t0 = Math.floor(c.z / 1.8) + 1;
    for (let i = 25; i >= 0; i--) {
      const k = t0 + i;
      for (const side of [-1, 1]) {
        const x = side < 0 ? -(1.2 + rnd(k * 3) * 1.4) : 3.3 + rnd(k * 13) * 1.5;
        const p = proj(c, x, 0, k * 1.8 + (side > 0 ? 0.9 : 0));
        if (!p || p.dz < 0.5) continue;
        drawTree(p, rnd(k + side));
      }
    }

    // yaltiroq uchqunlar
    for (let i = 0; i < 14; i++) {
      const a = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
      ctx.fillStyle = `rgba(255,240,170,${a})`;
      ctx.beginPath(); ctx.arc(rnd(i + 90) * W, rnd(i + 120) * hz, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }

  function frame(now) {
    if (cv.clientWidth !== W || cv.clientHeight !== H) resize();
    const t = now / 1000;
    let jp = S.jumpAt < 0 ? -1 : (now - S.jumpAt) / JUMP_MS;
    if (jp >= 1) { jp = -1; S.jumpAt = -1; S.from = S.to; }
    const p = jp < 0 ? 1 : ease(jp);
    const pos = S.from + (S.to - S.from) * p;
    const lift = jp < 0 ? 0 : Math.sin(Math.PI * jp) * 0.4;

    cam.F = H * 0.6; cam.hz = H * 0.3;
    cam.z = pos * D - 1.0;
    cam.y = 0.85 + lift + Math.sin(t * 2) * 0.01;
    cam.x = Math.sin(t * 1.1) * 0.03;

    const goal = S.paradiseGoal && jp >= 0 ? S.paradise : S.paradiseGoal;
    const dt = Math.min(0.1, (now - (S.last || now)) / 1000); S.last = now;
    const speed = goal > S.paradise ? 0.9 : 2.5;
    S.paradise = goal > S.paradise ? Math.min(goal, S.paradise + speed * dt) : Math.max(goal, S.paradise - speed * dt);

    ctx.clearRect(0, 0, W, H);
    if (S.paradise < 0.99) drawHell(t);
    if (S.paradise > 0.01) {
      ctx.globalAlpha = S.paradise; drawParadise(t); ctx.globalAlpha = 1;
      // darvozadan o'tishdagi nur
      const flash = Math.sin(Math.PI * S.paradise) * 0.6;
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,248,220,${flash})`; ctx.fillRect(0, 0, W, H); }
    }

    if (S.paradise > 0.3) {
      ctx.globalAlpha = Math.min(1, (S.paradise - 0.3) / 0.5);
      ctx.font = "bold 24px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      ctx.lineWidth = 4; ctx.strokeStyle = "#ffffff"; ctx.strokeText("Barakalloh!", W / 2, 36);
      ctx.fillStyle = "#1f6e45"; ctx.fillText("Barakalloh!", W / 2, 36);
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.Scene = { update };
})();
