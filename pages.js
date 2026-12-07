// Bo'limlar: pastki menyu, "99 ism" (Asmaul Husna) va "Savol-javob" kartochkalari
(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const norm = (s) => (s || "").toLowerCase().replace(/[ʻʼ'`’‘-]/g, "").replace(/\s+/g, " ");

  // ---------- Pastki menyu ----------
  function show(pageId) {
    document.querySelectorAll(".page").forEach((p) => (p.hidden = p.id !== pageId));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.page === pageId));
    window.scrollTo({ top: 0 });
    if (pageId === "pageZikr") window.App?.refresh();
    else window.Sound?.setMode("none");
    if (pageId === "pageAsma" && !$("asmaGrid").childElementCount) renderAsma();
    if (pageId === "pageQa" && !$("qaGrid").childElementCount) renderQa();
    if (pageId === "pageHist") window.History?.render();
  }
  document.querySelectorAll(".nav-btn").forEach((b) => (b.onclick = () => show(b.dataset.page)));

  // ---------- 99 ism ----------
  $("asmaIntroTitle").textContent = window.ASMA_INTRO?.title || "";
  $("asmaIntroText").textContent = window.ASMA_INTRO?.text || "";

  function renderAsma() {
    const q = norm($("asmaSearch").value.trim());
    const grid = $("asmaGrid");
    grid.innerHTML = "";
    const list = (window.ASMA || []).filter(([n, ar, lt, mn, why]) => !q || norm(`${n} ${lt} ${mn} ${why}`).includes(q) || ar.includes($("asmaSearch").value.trim()));
    if (!list.length) { grid.appendChild(el("p", "empty-note", "Hech narsa topilmadi")); return; }
    list.forEach(([n, ar, lt, mn, why]) => {
      const c = el("article", "asma-card");
      c.append(el("span", "asma-num", String(n)));
      const a = el("p", "asma-ar", ar); a.lang = "ar"; a.dir = "rtl";
      c.append(a, el("p", "asma-lt", lt), el("p", "asma-mn", mn));
      const w = el("p", "asma-why");
      w.append(el("b", null, "Nima uchun zikr qilinadi: "), why);
      c.append(w);
      const go = el("button", "btn primary small", "📿 Zikr qilish");
      go.onclick = () => { window.App?.selectZikr("asma-" + n); show("pageZikr"); };
      c.append(go);
      grid.appendChild(c);
    });
  }
  $("asmaSearch").addEventListener("input", renderAsma);

  // ---------- Savol-javob ----------
  const KNOWN_KEY = "zikr-qa-known";
  let known = new Set();
  try { known = new Set(JSON.parse(localStorage.getItem(KNOWN_KEY)) || []); } catch {}
  const saveKnown = () => localStorage.setItem(KNOWN_KEY, JSON.stringify([...known]));
  const QA = (window.QA || []).map((x, i) => ({ ...x, id: "q" + i }));
  let qaCat = "all", onlyUnknown = false;

  function renderQaStat() {
    const total = QA.length, k = QA.filter((x) => known.has(x.id)).length;
    $("qaStat").textContent = `Bilaman: ${k} / ${total}`;
    $("qaBar").style.width = (total ? (k / total) * 100 : 0) + "%";
  }

  function qaCard(item) {
    const card = el("article", "qa-card" + (known.has(item.id) ? " known" : ""));
    const inner = el("div", "qa-inner");
    const front = el("div", "qa-face qa-front");
    const catName = (window.QA_CATS || []).find((c) => c.id === item.cat)?.name || "";
    front.append(el("span", "qa-tag", catName), el("p", "qa-q", item.q), el("span", "qa-hint", "Javobni ko'rish uchun bosing ↻"));
    const back = el("div", "qa-face qa-back");
    back.append(el("p", "qa-a", item.a));
    if (item.src) back.append(el("p", "qa-src", "Manba: " + item.src));
    const kb = el("button", "btn small know-btn", known.has(item.id) ? "✓ Bilaman" : "Bilaman deb belgilash");
    kb.onclick = (e) => {
      e.stopPropagation();
      known.has(item.id) ? known.delete(item.id) : known.add(item.id);
      saveKnown();
      card.classList.toggle("known", known.has(item.id));
      kb.textContent = known.has(item.id) ? "✓ Bilaman" : "Bilaman deb belgilash";
      renderQaStat();
    };
    back.append(kb);
    inner.append(front, back);
    card.append(inner);
    card.onclick = () => card.classList.toggle("flipped");
    return card;
  }

  function renderQa() {
    const cats = $("qaCats");
    cats.innerHTML = "";
    [{ id: "all", name: "Barchasi" }, ...(window.QA_CATS || [])].forEach((c) => {
      const b = el("button", "chip" + (c.id === qaCat ? " active" : ""), c.name);
      b.onclick = () => { qaCat = c.id; renderQa(); };
      cats.appendChild(b);
    });
    $("qaUnknown").classList.toggle("on", onlyUnknown);
    const grid = $("qaGrid");
    grid.innerHTML = "";
    const list = QA.filter((x) => (qaCat === "all" || x.cat === qaCat) && (!onlyUnknown || !known.has(x.id)));
    if (!list.length) grid.appendChild(el("p", "empty-note", onlyUnknown ? "Barakalloh! Bu bo'limdagi hamma savollarni bilasiz 🎉" : "Savollar yo'q"));
    list.forEach((x) => grid.appendChild(qaCard(x)));
    renderQaStat();
  }

  $("qaUnknown").onclick = () => { onlyUnknown = !onlyUnknown; renderQa(); };
  $("qaRandom").onclick = () => {
    const cards = [...$("qaGrid").querySelectorAll(".qa-card")];
    if (!cards.length) return;
    cards.forEach((c) => c.classList.remove("flipped", "pick"));
    const c = cards[Math.floor(Math.random() * cards.length)];
    c.classList.add("pick");
    c.scrollIntoView({ behavior: "smooth", block: "center" });
  };
})();
