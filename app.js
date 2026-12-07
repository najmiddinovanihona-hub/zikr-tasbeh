(() => {
  const LIB = window.ZIKR_LIBRARY || [];
  const CATS = window.ZIKR_CATEGORIES || [];
  const SETS = window.ZIKR_SETS || [];
  const DEFAULT_FAVS = ["subhanalloh", "alhamdulillah", "allohuakbar", "lailaha", "astagfirulloh", "salavot", "hawqala"];
  const TARGETS = [1, 3, 7, 10, 21, 33, 34, 40, 99, 100, 129, 300, 1000];

  const KEY = "zikr-app-v1";
  const today = () => new Date().toLocaleDateString("sv"); // YYYY-MM-DD

  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  const state = Object.assign(
    { current: "subhanalloh", target: 33, counts: {}, custom: [], history: {}, total: 0, theme: "dark", favs: DEFAULT_FAVS.slice(), set: null },
    load()
  );
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));

  const $ = (id) => document.getElementById(id);
  const allZikrs = () => [...LIB, ...state.custom];
  const findZikr = (id) => allZikrs().find((z) => z.id === id);
  const currentZikr = () => findZikr(state.current) || LIB[0];

  const ring = $("ringFg");
  const CIRC = 2 * Math.PI * 90;
  ring.style.strokeDasharray = CIRC;

  const vibrate = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch {} };

  // ---------- Maqsad ro'yxati ----------
  function renderTargets() {
    const sel = $("targetSel");
    const vals = new Set(TARGETS);
    if (state.target > 0) vals.add(Number(state.target));
    sel.innerHTML = "";
    [...vals].sort((a, b) => a - b).forEach((v) => sel.add(new Option(String(v), String(v))));
    sel.add(new Option("Cheksiz", "0"));
    sel.value = String(state.target);
  }

  // ---------- Zikr tanlash ----------
  function selectZikr(id, target) {
    state.current = id;
    const z = findZikr(id);
    if (target != null) state.target = target;
    else if (z && z.count) state.target = z.count;
    save();
    render();
  }

  // ---------- Chiplar (sevimlilar) ----------
  function renderList() {
    const nav = $("zikrList");
    nav.innerHTML = "";
    const lib = document.createElement("button");
    lib.className = "chip lib-chip";
    lib.textContent = "📚 Zikrlar to'plami";
    lib.onclick = openLib;
    nav.appendChild(lib);

    const ids = [...state.favs, ...state.custom.map((c) => c.id)];
    if (!ids.includes(state.current)) ids.unshift(state.current);
    ids.forEach((id) => {
      const z = findZikr(id);
      if (!z) return;
      const b = document.createElement("button");
      b.className = "chip" + (z.id === state.current ? " active" : "");
      b.textContent = z.latin.length > 28 ? z.latin.slice(0, 26) + "…" : z.latin;
      b.title = z.latin;
      b.onclick = () => { if (state.set) stopSet(); selectZikr(z.id); };
      if (z.custom) {
        const x = document.createElement("span");
        x.className = "del";
        x.textContent = "✕";
        x.title = "O'chirish";
        x.onclick = (e) => {
          e.stopPropagation();
          if (!confirm(`"${z.latin}" zikrini o'chirasizmi?`)) return;
          state.custom = state.custom.filter((c) => c.id !== z.id);
          delete state.counts[z.id];
          if (state.current === z.id) state.current = LIB[0].id;
          save(); render();
        };
        b.appendChild(x);
      }
      nav.appendChild(b);
    });
    nav.querySelector(".chip.active")?.scrollIntoView({ inline: "center", block: "nearest" });
  }

  // ---------- To'plam (ketma-ket zikrlar) ----------
  function startSet(setId) {
    const set = SETS.find((s) => s.id === setId);
    if (!set) return;
    state.set = { id: setId, i: 0, done: false };
    const [zid, cnt] = set.items[0];
    state.counts[zid] = 0;
    selectZikr(zid, cnt);
  }
  function stopSet() { state.set = null; save(); renderSetBar(); }
  function currentSet() { return state.set && SETS.find((s) => s.id === state.set.id); }
  function advanceSet() {
    const set = currentSet();
    if (!set) return;
    state.set.i++;
    state.set.done = false;
    if (state.set.i >= set.items.length) {
      state.set = null;
      save();
      render();
      $("rounds").textContent = `"${set.name}" to'plami yakunlandi! Alloh qabul qilsin 🤲`;
      window.Sound?.setDone();
      return;
    }
    const [zid, cnt] = set.items[state.set.i];
    state.counts[zid] = 0;
    selectZikr(zid, cnt);
  }
  function renderSetBar() {
    const set = currentSet();
    $("setBar").hidden = !set;
    if (!set) return;
    const names = set.items.map(([id]) => findZikr(id)?.latin.split(",")[0] || id);
    $("setInfo").innerHTML = "";
    const b = document.createElement("b");
    b.textContent = set.name;
    $("setInfo").append(b, ` · ${state.set.i + 1}/${set.items.length}` + (state.set.i + 1 < set.items.length ? ` · keyingisi: ${names[state.set.i + 1]}` : ""));
  }

  // ---------- Hisoblagich ----------
  function renderCounter(animate = false) {
    const z = currentZikr();
    const n = state.counts[z.id] || 0;
    const t = Number(state.target);
    $("arabic").textContent = z.arabic || "";
    $("latin").textContent = z.latin;
    $("meaning").textContent = z.meaning || "";
    $("arabic").classList.toggle("long", (z.arabic || "").length > 45);
    $("latin").classList.toggle("long", z.latin.length > 45);
    $("speakBtn").hidden = !(z.arabic && window.Sound?.canSpeak());

    if (t > 0) {
      const inRound = n % t;
      const shown = n > 0 && inRound === 0 ? t : inRound;
      $("count").textContent = shown;
      $("targetLabel").textContent = "/ " + t;
      ring.style.strokeDashoffset = CIRC * (1 - shown / t);
      const rounds = Math.floor(n / t);
      $("rounds").textContent = state.set?.done
        ? "Bajarildi! Keyingi zikrga o'tish uchun bosing ➜"
        : rounds > 0 ? `${rounds} marta ${t} — jami ${n}` : "";
    } else {
      $("count").textContent = n;
      $("targetLabel").textContent = "∞";
      ring.style.strokeDashoffset = CIRC;
      $("rounds").textContent = "";
    }
    const st = t > 0 ? t : 33;
    const sn = n > 0 && n % st === 0 ? st : n % st;
    window.sceneState = { sn, st };
    window.Sound?.setMode(sn === st && sn > 0 ? "paradise" : "hell");
    window.Scene?.update(sn, st, animate);
  }

  function renderStats() {
    const day = state.history[today()] || {};
    const ul = $("todayList");
    ul.innerHTML = "";
    const entries = Object.entries(day).filter(([, v]) => v > 0);
    if (!entries.length) {
      ul.innerHTML = '<li class="empty">Hali zikr qilinmadi</li>';
    } else {
      entries.sort((a, b) => b[1] - a[1]).forEach(([id, v]) => {
        const z = findZikr(id);
        const li = document.createElement("li");
        const name = document.createElement("span");
        name.textContent = z ? (z.latin.length > 40 ? z.latin.slice(0, 38) + "…" : z.latin) : id;
        const val = document.createElement("b");
        val.textContent = v;
        li.append(name, val);
        ul.appendChild(li);
      });
    }
    $("todayTotal").textContent = entries.reduce((s, [, v]) => s + v, 0);
    $("allTotal").textContent = state.total;
  }

  function render() { renderTargets(); renderList(); renderSetBar(); renderCounter(); renderStats(); }

  function add(delta) {
    if (delta > 0 && state.set?.done) { advanceSet(); window.Sound?.undo(); return; }
    const z = currentZikr();
    const n = Math.max(0, (state.counts[z.id] || 0) + delta);
    if (n === (state.counts[z.id] || 0)) return;
    state.counts[z.id] = n;
    const d = (state.history[today()] ||= {});
    d[z.id] = Math.max(0, (d[z.id] || 0) + delta);
    state.total = Math.max(0, state.total + delta);

    const t = Number(state.target);
    const reached = delta > 0 && t > 0 && n % t === 0;
    if (state.set) state.set.done = reached && n === t;
    save();

    if (delta > 0) window.Sound?.tap(); else window.Sound?.undo();
    if (reached) {
      window.Sound?.complete();
      vibrate([80, 60, 80]);
      const btn = $("tapBtn");
      btn.classList.remove("done"); void btn.offsetWidth; btn.classList.add("done");
    } else if (delta > 0) {
      vibrate(15);
    }
    renderCounter(true); renderStats();
  }

  $("tapBtn").addEventListener("click", () => add(1));
  $("scene").addEventListener("click", () => add(1));
  $("undoBtn").onclick = () => add(-1);
  $("resetBtn").onclick = () => {
    const z = currentZikr();
    if ((state.counts[z.id] || 0) && confirm(`"${z.latin.slice(0, 40)}" hisobini nolga tushirasizmi?`)) {
      state.counts[z.id] = 0;
      if (state.set) state.set.done = false;
      save(); renderCounter();
    }
  };
  $("targetSel").onchange = (e) => { state.target = Number(e.target.value); save(); renderCounter(); };
  $("setStop").onclick = () => { stopSet(); renderCounter(); };

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, select, textarea") || $("libDlg").open) return;
    if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); add(1); }
    if (e.code === "Backspace") { e.preventDefault(); add(-1); }
  });

  // ---------- Kutubxona oynasi ----------
  let libCat = "all";
  function openLib() { renderLib(); renderSets(); $("libDlg").showModal(); }
  $("libClose").onclick = () => $("libDlg").close();
  $("libDlg").addEventListener("click", (e) => { if (e.target === $("libDlg")) $("libDlg").close(); });
  document.querySelectorAll(".lib .tab").forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll(".lib .tab").forEach((x) => x.classList.toggle("active", x === b));
      $("tabZikr").hidden = b.dataset.tab !== "zikr";
      $("tabSets").hidden = b.dataset.tab !== "sets";
    };
  });
  $("libSearch").addEventListener("input", renderLib);

  const norm = (s) => (s || "").toLowerCase().replace(/[ʻʼ'`’‘]/g, "").replace(/\s+/g, " ");

  function renderLib() {
    const cats = $("libCats");
    cats.innerHTML = "";
    [{ id: "all", name: "Barchasi" }, { id: "fav", name: "★ Sevimlilar" }, ...CATS, ...(state.custom.length ? [{ id: "custom", name: "Mening zikrlarim" }] : [])].forEach((c) => {
      const b = document.createElement("button");
      b.className = "chip" + (c.id === libCat ? " active" : "");
      b.textContent = c.name;
      b.onclick = () => { libCat = c.id; renderLib(); };
      cats.appendChild(b);
    });

    const raw = $("libSearch").value.trim();
    const q = norm(raw);
    const list = allZikrs().filter((z) => {
      if (libCat === "fav" && !state.favs.includes(z.id)) return false;
      if (libCat === "custom" && !z.custom) return false;
      if (!["all", "fav", "custom"].includes(libCat) && z.cat !== libCat) return false;
      return !q || norm(z.latin + " " + z.meaning).includes(q) || (z.arabic || "").includes(raw);
    });

    const ul = $("libList");
    ul.innerHTML = "";
    if (!list.length) { ul.innerHTML = '<li class="lib-empty">Hech narsa topilmadi</li>'; return; }
    list.forEach((z) => {
      const li = document.createElement("li");
      const star = document.createElement("button");
      const fav = state.favs.includes(z.id);
      star.className = "star" + (fav ? " on" : "");
      star.textContent = fav ? "★" : "☆";
      star.title = fav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish";
      star.onclick = (e) => {
        e.stopPropagation();
        state.favs = fav ? state.favs.filter((x) => x !== z.id) : [...state.favs, z.id];
        save(); renderLib(); renderList();
      };
      const body = document.createElement("div");
      body.className = "body";
      const ar = document.createElement("p"); ar.className = "ar"; ar.textContent = z.arabic || "";
      const lt = document.createElement("p"); lt.className = "lt"; lt.textContent = z.latin;
      const mn = document.createElement("p"); mn.className = "mn"; mn.textContent = z.meaning || "";
      body.append(ar, lt, mn);
      const cnt = document.createElement("span");
      cnt.className = "cnt";
      cnt.textContent = "×" + (z.count || 33);
      li.append(star, body, cnt);
      li.onclick = () => { if (state.set) stopSet(); selectZikr(z.id); $("libDlg").close(); window.scrollTo({ top: 0, behavior: "smooth" }); };
      ul.appendChild(li);
    });
  }

  function renderSets() {
    const ul = $("setList");
    ul.innerHTML = "";
    SETS.forEach((s) => {
      const li = document.createElement("li");
      const body = document.createElement("div");
      body.className = "body";
      const lt = document.createElement("p"); lt.className = "lt"; lt.textContent = s.name;
      const mn = document.createElement("p"); mn.className = "mn"; mn.textContent = s.desc;
      const it = document.createElement("p"); it.className = "set-items";
      const short = (t) => { t = t.split(",")[0].split(":")[0]; return t.length > 30 ? t.slice(0, 28) + "…" : t; };
      it.textContent = s.items.map(([id, c]) => `${short(findZikr(id)?.latin || id)} ×${c}`).join(" → ");
      body.append(lt, mn, it);
      const go = document.createElement("span");
      go.className = "cnt";
      go.textContent = "Boshlash ▶";
      li.append(body, go);
      li.onclick = () => { startSet(s.id); $("libDlg").close(); window.scrollTo({ top: 0, behavior: "smooth" }); };
      ul.appendChild(li);
    });
  }

  // ---------- O'z zikringiz ----------
  $("addForm").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const latin = f.get("latin").trim();
    if (!latin) return;
    const z = {
      id: "c-" + Date.now().toString(36),
      latin,
      arabic: f.get("arabic").trim(),
      meaning: f.get("meaning").trim(),
      count: 33,
      custom: true,
    };
    state.custom.push(z);
    e.target.reset();
    selectZikr(z.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ---------- Butun ekran ----------
  $("fsBtn").onclick = (e) => {
    e.stopPropagation();
    const w = document.querySelector(".scene-wrap");
    if (document.fullscreenElement) document.exitFullscreen();
    else (w.requestFullscreen || w.webkitRequestFullscreen)?.call(w);
  };

  // ---------- Ovoz ----------
  const renderSoundBtn = () => { $("soundBtn").textContent = window.Sound?.muted ? "🔇" : "🔊"; };
  $("soundBtn").onclick = () => { window.Sound?.setMuted(!window.Sound.muted); renderSoundBtn(); };
  $("speakBtn").onclick = () => window.Sound?.speak(currentZikr().arabic);
  renderSoundBtn();
  if (window.speechSynthesis) speechSynthesis.addEventListener?.("voiceschanged", () => renderCounter());

  const applyTheme = () => document.documentElement.classList.toggle("light", state.theme === "light");
  $("themeBtn").onclick = () => { state.theme = state.theme === "light" ? "dark" : "light"; save(); applyTheme(); };

  // Tarix: oxirgi 400 ta zikr qilingan kun saqlanadi (taxminan bir yildan ko'proq)
  const keys = Object.keys(state.history).sort();
  keys.slice(0, Math.max(0, keys.length - 400)).forEach((k) => delete state.history[k]);
  if (!Array.isArray(state.favs)) state.favs = DEFAULT_FAVS.slice();

  applyTheme();
  render();
  window.App = {
    selectZikr: (id) => { if (state.set) stopSet(); selectZikr(id); },
    refresh: () => renderCounter(),
  };

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
