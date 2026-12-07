(() => {
  const DEFAULT_ZIKRS = [
    { id: "subhanalloh", latin: "Subhanalloh", arabic: "سُبْحَانَ ٱللَّٰهِ", meaning: "Alloh pokdir" },
    { id: "alhamdulillah", latin: "Alhamdulillah", arabic: "ٱلْحَمْدُ لِلَّٰهِ", meaning: "Hamd Allohgadir" },
    { id: "allohuakbar", latin: "Allohu akbar", arabic: "ٱللَّٰهُ أَكْبَرُ", meaning: "Alloh ulug'dir" },
    { id: "lailaha", latin: "La ilaha illalloh", arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ", meaning: "Allohdan o'zga iloh yo'q" },
    { id: "astagfirulloh", latin: "Astag'firulloh", arabic: "أَسْتَغْفِرُ ٱللَّٰهَ", meaning: "Allohdan mag'firat so'rayman" },
    { id: "salavot", latin: "Allohumma solli 'ala Muhammad", arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", meaning: "Allohim, Muhammadga salovot yo'lla" },
    { id: "hawqala", latin: "La havla va la quvvata illa billah", arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ", meaning: "Kuch-quvvat faqat Allohdandir" },
  ];

  const KEY = "zikr-app-v1";
  const today = () => new Date().toLocaleDateString("sv"); // YYYY-MM-DD

  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  const state = Object.assign(
    { current: "subhanalloh", target: 33, counts: {}, custom: [], history: {}, total: 0, theme: "dark" },
    load()
  );
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));

  const $ = (id) => document.getElementById(id);
  const allZikrs = () => [...DEFAULT_ZIKRS, ...state.custom];
  const currentZikr = () => allZikrs().find((z) => z.id === state.current) || DEFAULT_ZIKRS[0];

  const ring = $("ringFg");
  const CIRC = 2 * Math.PI * 90;
  ring.style.strokeDasharray = CIRC;

  const vibrate = (p) => { if (navigator.vibrate) navigator.vibrate(p); };

  function renderList() {
    const nav = $("zikrList");
    nav.innerHTML = "";
    allZikrs().forEach((z) => {
      const b = document.createElement("button");
      b.className = "chip" + (z.id === state.current ? " active" : "");
      b.textContent = z.latin;
      b.onclick = () => { state.current = z.id; save(); render(); };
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
          if (state.current === z.id) state.current = DEFAULT_ZIKRS[0].id;
          save(); render();
        };
        b.appendChild(x);
      }
      nav.appendChild(b);
    });
    nav.querySelector(".active")?.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function renderCounter(animate = false) {
    const z = currentZikr();
    const n = state.counts[z.id] || 0;
    const t = Number(state.target);
    $("arabic").textContent = z.arabic || "";
    $("latin").textContent = z.latin;
    $("meaning").textContent = z.meaning || "";
    $("targetSel").value = String(t);

    if (t > 0) {
      const inRound = n % t;
      const shown = n > 0 && inRound === 0 ? t : inRound;
      $("count").textContent = shown;
      $("targetLabel").textContent = "/ " + t;
      ring.style.strokeDashoffset = CIRC * (1 - shown / t);
      const rounds = Math.floor(n / t);
      $("rounds").textContent = rounds > 0 ? `${rounds} marta ${t} — jami ${n}` : "";
    } else {
      $("count").textContent = n;
      $("targetLabel").textContent = "∞";
      ring.style.strokeDashoffset = CIRC;
      $("rounds").textContent = "";
    }
    const st = t > 0 ? t : 33;
    const sn = n > 0 && n % st === 0 ? st : n % st;
    window.sceneState = { sn, st };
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
        const z = allZikrs().find((x) => x.id === id);
        const li = document.createElement("li");
        const name = document.createElement("span");
        name.textContent = z ? z.latin : id;
        const val = document.createElement("b");
        val.textContent = v;
        li.append(name, val);
        ul.appendChild(li);
      });
    }
    $("todayTotal").textContent = entries.reduce((s, [, v]) => s + v, 0);
    $("allTotal").textContent = state.total;
  }

  function render() { renderList(); renderCounter(); renderStats(); }

  function add(delta) {
    const z = currentZikr();
    const n = Math.max(0, (state.counts[z.id] || 0) + delta);
    if (n === (state.counts[z.id] || 0)) return;
    state.counts[z.id] = n;
    const d = (state.history[today()] ||= {});
    d[z.id] = Math.max(0, (d[z.id] || 0) + delta);
    state.total = Math.max(0, state.total + delta);
    save();

    const t = Number(state.target);
    if (delta > 0 && t > 0 && n % t === 0) {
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
    if ((state.counts[z.id] || 0) && confirm(`"${z.latin}" hisobini nolga tushirasizmi?`)) {
      state.counts[z.id] = 0; save(); renderCounter();
    }
  };
  $("targetSel").onchange = (e) => { state.target = Number(e.target.value); save(); renderCounter(); };

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, select, textarea")) return;
    if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); add(1); }
    if (e.code === "Backspace") { e.preventDefault(); add(-1); }
  });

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
      custom: true,
    };
    state.custom.push(z);
    state.current = z.id;
    save(); e.target.reset(); render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const applyTheme = () => document.documentElement.classList.toggle("light", state.theme === "light");
  $("themeBtn").onclick = () => { state.theme = state.theme === "light" ? "dark" : "light"; save(); applyTheme(); };

  // Keep only the last 60 days of history
  const keys = Object.keys(state.history).sort();
  keys.slice(0, Math.max(0, keys.length - 60)).forEach((k) => delete state.history[k]);

  applyTheme();
  render();

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
