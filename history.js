// "Tarix" bo'limi: statistika, 14 kunlik grafik, oylik taqvim, eng ko'p zikrlar va zaxira nusxa
(() => {
  const KEY = "zikr-app-v1";
  const EXTRA_KEYS = ["zikr-qa-known", "zikr-sound-muted"];
  const MONTHS = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"];
  const WD = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const dkey = (d) => d.toLocaleDateString("sv"); // YYYY-MM-DD (mahalliy vaqt)
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const dayTotal = (h, k) => Object.values(h[k] || {}).reduce((s, v) => s + v, 0);
  const fmt = (n) => n.toLocaleString("uz-UZ").replace(/,/g, " ");

  let state = {}, view = new Date(), selected = null;

  function nameOf(id) {
    const z = [...(window.ZIKR_LIBRARY || []), ...(state.custom || [])].find((x) => x.id === id);
    const t = z ? z.latin : id;
    return t.length > 42 ? t.slice(0, 40) + "…" : t;
  }

  function streaks(h) {
    const today = new Date();
    let cur = 0, d = dayTotal(h, dkey(today)) > 0 ? today : addDays(today, -1);
    while (dayTotal(h, dkey(d)) > 0) { cur++; d = addDays(d, -1); }
    const days = Object.keys(h).filter((k) => dayTotal(h, k) > 0).sort();
    let best = 0, run = 0, prev = null;
    for (const k of days) {
      run = prev && dkey(addDays(new Date(prev + "T12:00"), 1)) === k ? run + 1 : 1;
      best = Math.max(best, run);
      prev = k;
    }
    return { cur, best: Math.max(best, cur) };
  }

  function renderStats() {
    const h = state.history || {};
    const today = new Date();
    const wdIdx = (today.getDay() + 6) % 7; // dushanba = 0
    let week = 0, month = 0;
    for (let i = 0; i <= wdIdx; i++) week += dayTotal(h, dkey(addDays(today, -i)));
    for (let i = 0; i < today.getDate(); i++) month += dayTotal(h, dkey(addDays(today, -i)));
    const s = streaks(h);
    $("hToday").textContent = fmt(dayTotal(h, dkey(today)));
    $("hWeek").textContent = fmt(week);
    $("hMonth").textContent = fmt(month);
    $("hTotal").textContent = fmt(state.total || 0);
    $("hStreak").textContent = s.cur;
    $("hBest").textContent = s.best;
  }

  function renderBars() {
    const h = state.history || {};
    const box = $("hBars");
    box.innerHTML = "";
    const days = [];
    for (let i = 13; i >= 0; i--) { const d = addDays(new Date(), -i); days.push([d, dayTotal(h, dkey(d))]); }
    const max = Math.max(1, ...days.map(([, v]) => v));
    days.forEach(([d, v], i) => {
      const col = el("div", "bar-col" + (i === 13 ? " today" : ""));
      col.title = `${d.getDate()} ${MONTHS[d.getMonth()]}: ${v}`;
      col.append(el("span", "v", v ? String(v) : ""));
      const b = el("div", "b" + (v ? "" : " zero"));
      b.style.height = Math.max(2, (v / max) * 100) + "%";
      col.append(b, el("span", "d", String(d.getDate())));
      col.onclick = () => { selected = dkey(d); view = new Date(d); renderCal(); };
      box.append(col);
    });
  }

  function renderCal() {
    const h = state.history || {};
    const y = view.getFullYear(), m = view.getMonth();
    $("calTitle").textContent = `${MONTHS[m]} ${y}`;
    const cal = $("cal");
    cal.innerHTML = "";
    WD.forEach((w) => cal.append(el("div", "wd", w)));
    const first = new Date(y, m, 1);
    const pad = (first.getDay() + 6) % 7;
    for (let i = 0; i < pad; i++) cal.append(el("div"));
    const dim = new Date(y, m + 1, 0).getDate();
    const todayKey = dkey(new Date());
    let max = 1;
    for (let d = 1; d <= dim; d++) max = Math.max(max, dayTotal(h, dkey(new Date(y, m, d))));
    for (let d = 1; d <= dim; d++) {
      const date = new Date(y, m, d), k = dkey(date), v = dayTotal(h, k);
      const lvl = v === 0 ? 0 : v / max <= 0.25 ? 1 : v / max <= 0.5 ? 2 : v / max <= 0.75 ? 3 : 4;
      const future = k > todayKey;
      const b = el("button", `day${lvl ? " l" + lvl : ""}${k === todayKey ? " today" : ""}${k === selected ? " sel" : ""}${future ? " future" : ""}`, String(d));
      b.title = v ? `${v} ta zikr` : "Zikr yo'q";
      if (!future) b.onclick = () => { selected = k; renderCal(); };
      cal.append(b);
    }
    const now = new Date();
    $("calNext").disabled = y > now.getFullYear() || (y === now.getFullYear() && m >= now.getMonth());
    renderDay();
  }

  function renderDay() {
    const box = $("dayDetail");
    box.innerHTML = "";
    const k = selected || dkey(new Date());
    const d = new Date(k + "T12:00");
    const entries = Object.entries((state.history || {})[k] || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    box.append(el("h3", null, `${d.getDate()} ${MONTHS[d.getMonth()]} — ${entries.reduce((s, [, v]) => s + v, 0)} ta zikr`));
    if (!entries.length) { box.append(el("p", "intro-a", "Bu kunda zikr qilinmagan.")); return; }
    const ul = el("ul");
    entries.forEach(([id, v]) => { const li = el("li"); li.append(el("span", null, nameOf(id)), el("b", null, String(v))); ul.append(li); });
    box.append(ul);
  }

  function renderTop() {
    const ul = $("hTop");
    ul.innerHTML = "";
    const list = Object.entries(state.counts || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 10);
    if (!list.length) { ul.innerHTML = '<li class="empty">Hali zikr qilinmadi</li>'; return; }
    list.forEach(([id, v]) => { const li = el("li"); li.append(el("span", null, nameOf(id)), el("b", null, fmt(v))); ul.append(li); });
  }

  function render() {
    state = load();
    renderStats(); renderBars(); renderCal(); renderTop();
  }

  $("calPrev").onclick = () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); renderCal(); };
  $("calNext").onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); renderCal(); };

  // ---------- Zaxira ----------
  const msg = (t, err) => { $("bkMsg").textContent = t; $("bkMsg").style.color = err ? "#ff6b6b" : ""; };

  $("bkExport").onclick = () => {
    const data = { [KEY]: load() };
    EXTRA_KEYS.forEach((k) => { const v = localStorage.getItem(k); if (v != null) data[k] = v; });
    const payload = { app: "zikr-tasbeh", version: 1, exportedAt: new Date().toISOString(), data };
    const blob = new Blob([JSON.stringify(payload, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `zikr-zaxira-${dkey(new Date())}.json`;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    msg("Zaxira fayli yuklab olindi ✓");
  };

  // Zaxirani joriy ma'lumot bilan birlashtirish: hech narsa yo'qolmaydi (har bir son uchun kattasi olinadi)
  function merge(cur, inc) {
    const out = { ...cur };
    out.counts = { ...(cur.counts || {}) };
    for (const [id, v] of Object.entries(inc.counts || {})) out.counts[id] = Math.max(out.counts[id] || 0, +v || 0);
    out.history = { ...(cur.history || {}) };
    for (const [day, m] of Object.entries(inc.history || {})) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || typeof m !== "object") continue;
      const dst = { ...(out.history[day] || {}) };
      for (const [id, v] of Object.entries(m)) dst[id] = Math.max(dst[id] || 0, +v || 0);
      out.history[day] = dst;
    }
    out.total = Math.max(cur.total || 0, +inc.total || 0);
    const ids = new Set((cur.custom || []).map((c) => c.id));
    out.custom = [...(cur.custom || []), ...(inc.custom || []).filter((c) => c && c.id && !ids.has(c.id))];
    out.favs = [...new Set([...(cur.favs || []), ...(inc.favs || [])])];
    return out;
  }

  $("bkFile").onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    try {
      const p = JSON.parse(await f.text());
      const inc = p?.data?.[KEY];
      if (p.app !== "zikr-tasbeh" || !inc || typeof inc !== "object") throw new Error("format");
      const days = Object.keys(inc.history || {}).length;
      if (!confirm(`Zaxirada ${days} kunlik tarix va jami ${inc.total || 0} ta zikr bor.\nU hozirgi ma'lumotlar bilan birlashtiriladi (hech narsa o'chmaydi). Davom etasizmi?`)) return;
      localStorage.setItem(KEY, JSON.stringify(merge(load(), inc)));
      if (typeof p.data["zikr-qa-known"] === "string") {
        let a = [], b = [];
        try { a = JSON.parse(localStorage.getItem("zikr-qa-known")) || []; } catch {}
        try { b = JSON.parse(p.data["zikr-qa-known"]) || []; } catch {}
        localStorage.setItem("zikr-qa-known", JSON.stringify([...new Set([...a, ...b])]));
      }
      sessionStorage.setItem("zikr-open-page", "pageHist");
      location.reload();
    } catch {
      msg("Bu fayl Zikr ilovasining zaxira fayli emas yoki buzilgan.", true);
    }
  };

  window.History = { render };

  // Tiklashdan keyin "Tarix" sahifasiga qaytish
  if (sessionStorage.getItem("zikr-open-page") === "pageHist") {
    sessionStorage.removeItem("zikr-open-page");
    document.querySelector('.nav-btn[data-page="pageHist"]')?.click();
    msg("Zaxira tiklandi va birlashtirildi ✓");
  }
})();
