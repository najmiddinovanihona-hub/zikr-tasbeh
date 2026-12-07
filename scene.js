// Multfilm sahnasi: kichkina odam olov ustidagi ingichka ko'prikda toshdan toshga sakraydi.
// Maqsadga yetganda jannat manzarasi ochiladi.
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
  window.addEventListener("resize", resize);
  resize();

  const STEP = 62, JUMP_MS = 340, JUMP_H = 40;
  const S = { from: 0, to: 0, target: 33, jumpAt: -1, cam: 0, snapCam: true, paradise: 0, paradiseGoal: 0 };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
  const mod = (a, b) => ((a % b) + b) % b;
  const particles = [];

  function update(shown, target, animate) {
    const now = performance.now();
    const wrap = animate && target === S.target && S.to === S.target && shown === 1;
    if (!animate || target !== S.target || (!wrap && Math.abs(shown - S.to) > 1)) {
      S.target = target; S.from = S.to = shown; S.jumpAt = -1; S.snapCam = true;
    } else if (wrap) {
      S.from = 0; S.to = 1; S.jumpAt = now; S.snapCam = true;
    } else if (shown !== S.to) {
      S.from = S.to; S.to = shown; S.jumpAt = now;
    }
    S.paradiseGoal = shown === target && shown > 0 ? 1 : 0;
    if (!animate) S.paradise = S.paradiseGoal;
  }

  // ---------- Do'zax ----------
  function drawHell(t, gy) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1a0404"); g.addColorStop(0.55, "#4a0c06"); g.addColorStop(1, "#8a1c05");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // uzoqdagi qoyalar (parallaks)
    const pc = S.cam * 0.25, o = mod(pc, 40), base = Math.floor(pc / 40);
    ctx.fillStyle = "#2a0705";
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let i = -1; i <= W / 40 + 2; i++) ctx.lineTo(i * 40 - o, gy + 20 - (30 + rnd(i + base) * 70));
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();

    // lava
    const ly = H * 0.82;
    const lg = ctx.createLinearGradient(0, ly, 0, H);
    lg.addColorStop(0, "#ff8a00"); lg.addColorStop(1, "#b31200");
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W + 8; x += 8) ctx.lineTo(x, ly + Math.sin(t * 2 + x * 0.05) * 3);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();

    // olov tillari
    const fg = ctx.createLinearGradient(0, ly - 40, 0, ly);
    fg.addColorStop(0, "rgba(255,220,80,.9)"); fg.addColorStop(1, "rgba(255,80,0,.9)");
    ctx.fillStyle = fg;
    for (let x = -8; x <= W + 16; x += 16) {
      const h = 14 + 14 * (0.5 + 0.5 * Math.sin(t * 7 + x * 0.37)) + rnd(x) * 10;
      const sway = Math.sin(t * 5 + x) * 3;
      ctx.beginPath();
      ctx.moveTo(x - 8, ly + 2);
      ctx.quadraticCurveTo(x - 6, ly - h * 0.6, x + sway, ly - h);
      ctx.quadraticCurveTo(x + 6, ly - h * 0.6, x + 8, ly + 2);
      ctx.fill();
    }

    // uchqunlar
    for (let k = 0; k < 2; k++) {
      if (particles.length < 120) particles.push({
        x: Math.random() * W, y: ly, vy: -(0.5 + Math.random() * 1.3),
        vx: (Math.random() - 0.5) * 0.5, life: 1, r: 1 + Math.random() * 2.2,
      });
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.life -= 0.012;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,${120 + Math.round(p.life * 120)},40,${p.life})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }

    // boshlang'ich qoya
    const sx0 = -S.cam;
    ctx.fillStyle = "#3a1410";
    ctx.beginPath();
    ctx.moveTo(sx0 - 400, gy - 5); ctx.lineTo(sx0 - 14, gy - 5);
    ctx.lineTo(sx0 - 22, H); ctx.lineTo(sx0 - 400, H); ctx.closePath(); ctx.fill();

    // jannat darvozasi va yashil qirg'oq
    const gx = S.target * STEP - S.cam;
    if (gx > -200 && gx < W + 200) {
      const glow = ctx.createRadialGradient(gx, gy - 30, 5, gx, gy - 30, 90);
      glow.addColorStop(0, "rgba(255,230,140,.85)"); glow.addColorStop(1, "rgba(255,230,140,0)");
      ctx.fillStyle = glow; ctx.fillRect(gx - 90, gy - 120, 180, 180);
      ctx.fillStyle = "#2f6b3a";
      ctx.beginPath();
      ctx.moveTo(gx + 14, gy - 5); ctx.lineTo(gx + 400, gy - 5); ctx.lineTo(gx + 400, H); ctx.lineTo(gx + 22, H);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(gx - 20, gy - 5); ctx.lineTo(gx - 20, gy - 50);
      ctx.arc(gx, gy - 50, 20, Math.PI, 0); ctx.lineTo(gx + 20, gy - 5); ctx.stroke();
    }

    // ingichka ko'prik va toshlar
    const k0 = Math.max(0, Math.floor(S.cam / STEP) - 1);
    const k1 = Math.min(S.target, Math.ceil((S.cam + W) / STEP) + 1);
    ctx.strokeStyle = "#8a6a45"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let k = k0; k < k1; k++) {
      const a = k * STEP - S.cam, b = (k + 1) * STEP - S.cam;
      ctx.moveTo(a, gy); ctx.quadraticCurveTo((a + b) / 2, gy + 7, b, gy);
    }
    ctx.stroke();

    ctx.font = "10px system-ui, sans-serif"; ctx.textAlign = "center";
    for (let k = k0; k <= k1; k++) {
      const x = k * STEP - S.cam;
      const w = 22 + rnd(k) * 8;
      const gold = k === S.target;
      ctx.fillStyle = gold ? "#c9a227" : "#5d5550";
      ctx.beginPath(); ctx.ellipse(x, gy + 1, w / 2, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = gold ? "#f3d675" : "#8d857e";
      ctx.beginPath(); ctx.ellipse(x - 1, gy - 1.5, w / 2 - 3, 3, 0, 0, Math.PI * 2); ctx.fill();
      if (k > 0) {
        ctx.fillStyle = k <= S.to ? "rgba(255,215,120,.9)" : "rgba(255,170,130,.45)";
        ctx.fillText(String(k), x, gy + 20);
      }
    }
  }

  // ---------- Jannat ----------
  function drawTree(x, gy, s) {
    ctx.fillStyle = "#8b5a2b"; ctx.fillRect(x - 3 * s, gy - 30 * s, 6 * s, 26 * s);
    ctx.fillStyle = "#3e9a44";
    [[0, -40, 16], [-11, -32, 11], [11, -32, 11]].forEach(([dx, dy, r]) => {
      ctx.beginPath(); ctx.arc(x + dx * s, gy + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#e63946";
    [[-6, -42], [5, -36], [-12, -30], [10, -44], [1, -48]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(x + dx * s, gy + dy * s, 2.2 * s, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawParadise(t, gy) {
    const top = gy - 5;
    const sky = ctx.createLinearGradient(0, 0, 0, top);
    sky.addColorStop(0, "#7cc8ff"); sky.addColorStop(1, "#e3f6ff");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

    // quyosh
    const sx = W * 0.84, sy = H * 0.2;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.3);
    ctx.strokeStyle = "rgba(255,214,90,.8)"; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(34, 0); ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = "#ffe066"; ctx.beginPath(); ctx.arc(sx, sy, 18, 0, Math.PI * 2); ctx.fill();

    // bulutlar
    ctx.fillStyle = "rgba(255,255,255,.95)";
    for (let i = 0; i < 3; i++) {
      const x = mod(i * (W / 3) + t * 12, W + 100) - 50, y = 22 + i * 14;
      [[0, 0, 12], [12, -5, 14], [26, 0, 11]].forEach(([dx, dy, r]) => {
        ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill();
      });
    }

    // uzoqdagi saroy
    const px = W * 0.55, py = top - 34;
    ctx.fillStyle = "#fff6dc"; ctx.fillRect(px - 26, py, 52, 30);
    ctx.fillStyle = "#f0c75e";
    ctx.beginPath(); ctx.arc(px, py, 18, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#fff6dc"; ctx.fillRect(px - 36, py - 18, 6, 48); ctx.fillRect(px + 30, py - 18, 6, 48);
    ctx.fillStyle = "#f0c75e";
    ctx.beginPath(); ctx.arc(px - 33, py - 18, 4, Math.PI, 0); ctx.arc(px + 33, py - 18, 4, Math.PI, 0); ctx.fill();

    // tepaliklar
    ctx.fillStyle = "#9be08a";
    ctx.beginPath(); ctx.moveTo(0, top);
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, top - 18 - Math.sin(x * 0.02 + 1) * 12);
    ctx.lineTo(W, top); ctx.closePath(); ctx.fill();

    // yashil yer
    ctx.fillStyle = "#5cbf5a"; ctx.fillRect(0, top, W, H - top);

    // daryo
    const ry = H * 0.84;
    ctx.fillStyle = "#4fb3e8"; ctx.fillRect(0, ry, W, H * 0.11);
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2;
    for (let i = 0; i < 10; i++) {
      const x = mod(i * 47 + t * 30, W + 40) - 20, y = ry + 5 + (i % 3) * 6;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 12, y); ctx.stroke();
    }

    // daraxtlar
    drawTree(W * 0.1, top, 1);
    drawTree(W * 0.7, top, 0.85);
    drawTree(W * 0.93, top, 1.1);

    // gullar
    const cols = ["#ff6b9a", "#ffd166", "#ffffff", "#c77dff", "#ff8c42"];
    for (let i = 0; i < 16; i++) {
      const x = rnd(i) * W, y = top + 8 + rnd(i + 50) * (ry - top - 14);
      ctx.fillStyle = cols[i % cols.length];
      for (let a = 0; a < 4; a++) {
        ctx.beginPath(); ctx.arc(x + Math.cos(a * Math.PI / 2) * 2.5, y + Math.sin(a * Math.PI / 2) * 2.5, 2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f4a300"; ctx.beginPath(); ctx.arc(x, y, 1.5, 0, Math.PI * 2); ctx.fill();
    }

    // yaltiroq uchqunlar
    for (let i = 0; i < 10; i++) {
      const a = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
      ctx.fillStyle = `rgba(255,240,170,${a})`;
      ctx.beginPath(); ctx.arc(rnd(i + 90) * W, rnd(i + 120) * top * 0.8, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }

  // ---------- Odamcha ----------
  function drawPerson(x, y, t, jp, happy) {
    const air = jp >= 0 ? Math.sin(Math.PI * jp) : 0;
    const bob = jp < 0 ? Math.sin(t * (happy ? 8 : 3)) * (happy ? 2 : 1) : 0;
    ctx.save(); ctx.translate(x, y + bob);
    ctx.lineCap = "round"; ctx.lineJoin = "round";

    ctx.strokeStyle = "#2b2b2b"; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-3, -12); ctx.lineTo(-4 - air * 3, -air * 6);
    ctx.moveTo(3, -12); ctx.lineTo(4 + air * 3, -air * 6);
    ctx.stroke();

    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#cfc8b8"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-7, -32); ctx.lineTo(7, -32); ctx.lineTo(10, -11); ctx.lineTo(-10, -11);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3fa37a"; ctx.fillRect(-8.5, -20, 17, 2.5);

    const up = happy ? 1 : air;
    const wave = happy ? Math.sin(t * 10) * 3 : 0;
    const lh = [-12 - up * 2, -18 - up * 22 + wave], rh = [12 + up * 2, -18 - up * 22 - wave];
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-6, -29); ctx.lineTo(lh[0], lh[1]); ctx.moveTo(6, -29); ctx.lineTo(rh[0], rh[1]); ctx.stroke();
    ctx.fillStyle = "#f3c89f";
    [lh, rh].forEach(([hx, hy]) => { ctx.beginPath(); ctx.arc(hx, hy, 2.5, 0, Math.PI * 2); ctx.fill(); });

    ctx.beginPath(); ctx.arc(0, -41, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(0, -43, 9.3, Math.PI, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#222";
    ctx.beginPath(); ctx.arc(-3, -40.5, 1.3, 0, Math.PI * 2); ctx.arc(3, -40.5, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#222"; ctx.lineWidth = 1.2;
    if (happy) {
      ctx.beginPath(); ctx.arc(0, -38.5, 3.2, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.fillStyle = "rgba(255,120,120,.5)";
      ctx.beginPath(); ctx.arc(-5.5, -38, 1.8, 0, Math.PI * 2); ctx.arc(5.5, -38, 1.8, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(-5, -44); ctx.lineTo(-1.5, -43); ctx.moveTo(5, -44); ctx.lineTo(1.5, -43); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -36.5, 1.4, 0, Math.PI * 2); ctx.fillStyle = "#222"; ctx.fill();
    }
    ctx.restore();
  }

  function frame(now) {
    const t = now / 1000;
    let jp = S.jumpAt < 0 ? -1 : (now - S.jumpAt) / JUMP_MS;
    if (jp >= 1) { jp = -1; S.jumpAt = -1; S.from = S.to; }
    const p = jp < 0 ? 1 : ease(jp);
    const cx = (S.from + (S.to - S.from) * p) * STEP;
    const lift = jp < 0 ? 0 : -Math.sin(Math.PI * jp) * JUMP_H;

    const camGoal = cx - W * 0.35;
    if (S.snapCam) { S.cam = camGoal; S.snapCam = false; } else S.cam += (camGoal - S.cam) * 0.15;

    const goal = S.paradiseGoal && jp >= 0 ? S.paradise : S.paradiseGoal;
    const dt = Math.min(0.1, (now - (S.last || now)) / 1000); S.last = now;
    const speed = goal > S.paradise ? 0.9 : 2.5; // ochilish ~1.1s, yopilish ~0.4s
    S.paradise = goal > S.paradise ? Math.min(goal, S.paradise + speed * dt) : Math.max(goal, S.paradise - speed * dt);

    const gy = Math.round(H * 0.62);
    ctx.clearRect(0, 0, W, H);
    if (S.paradise < 0.99) drawHell(t, gy);
    if (S.paradise > 0.01) { ctx.globalAlpha = S.paradise; drawParadise(t, gy); ctx.globalAlpha = 1; }

    const sx = cx - S.cam;
    const air = jp >= 0 ? Math.sin(Math.PI * jp) : 0;
    ctx.fillStyle = "rgba(0,0,0,.35)";
    ctx.beginPath(); ctx.ellipse(sx, gy - 4, 9 * (1 - air * 0.5), 2.5, 0, 0, Math.PI * 2); ctx.fill();
    drawPerson(sx, gy - 5 + lift, t, jp, S.paradise > 0.5);

    if (S.paradise > 0.3) {
      ctx.globalAlpha = Math.min(1, (S.paradise - 0.3) / 0.5);
      ctx.font = "bold 22px system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.lineWidth = 4; ctx.strokeStyle = "#ffffff"; ctx.strokeText("Barakalloh!", W / 2, 34);
      ctx.fillStyle = "#1f6e45"; ctx.fillText("Barakalloh!", W / 2, 34);
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.Scene = { update };
})();
