(() => {
  "use strict";
  const P = PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const strip = (h) => h.replace(/<[^>]+>/g, "");
  const chips = (arr) => `<div class="chips">${arr.map((t) => `<span class="chip">${t}</span>`).join("")}</div>`;
  const socials = () =>
    P.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}"><i class="${s.icon}"></i></a>`).join("");

  /* ---------------- Toast ---------------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(P.email); toast("Email copied to clipboard ✓"); }
    catch { location.href = "mailto:" + P.email; }
  }

  /* ---------------- Hero ---------------- */
  $("#now-building").textContent = P.nowBuilding;
  $("#hero-title").innerHTML = P.headline;
  $("#hero-intro").textContent = P.intro;
  $("#cv-btn").href = P.resume;
  $("#meta-role").textContent = `${P.title} @ ${P.company}`;
  $("#meta-loc").textContent = P.location;

  // typing effect
  (function typeLoop() {
    const el = $("#typed");
    if (reduced) { el.textContent = P.roles[0]; return; }
    let i = 0, j = 0, deleting = false;
    (function tick() {
      const word = P.roles[i];
      el.textContent = word.slice(0, j);
      if (!deleting && j === word.length) { deleting = true; return setTimeout(tick, 1600); }
      if (deleting && j === 0) { deleting = false; i = (i + 1) % P.roles.length; }
      j += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 35 : 70);
    })();
  })();

  // terminal card
  (function terminal() {
    const el = $("#term");
    const lines = [
      ['<span class="k">from</span> pydantic_ai <span class="k">import</span> Agent', 0],
      ['<span class="c"># network: disabled · gpu: local</span>', 0],
      ['agent = Agent(<span class="s">"local-llm"</span>, tools=[sql, docs])', 0],
      ["", 0],
      ['<span class="k">await</span> agent.run(<span class="s">"Top 5 nodes by downtime?"</span>)', 300],
      ['<span class="c">→ retrieving schema…</span>', 500],
      ['<span class="c">→ generating SQL… validated ✓</span>', 600],
      ['<span class="o">┌ node   ┬ downtime ┐</span>', 400],
      ['<span class="o">│ N-104  │ 6.2 h    │</span>', 120],
      ['<span class="o">│ N-027  │ 4.8 h    │</span>', 120],
      ['<span class="o">└────────┴──────────┘</span>', 120],
      ['<span class="s">✓ answered offline in 1.4s</span>', 500],
    ];
    if (reduced) { el.innerHTML = lines.map((l) => l[0]).join("\n"); return; }
    let n = 0;
    function next() {
      if (n >= lines.length) { setTimeout(() => { el.innerHTML = ""; n = 0; next(); }, 4500); return; }
      const [html, delay] = lines[n++];
      setTimeout(() => { el.innerHTML += (n > 1 ? "\n" : "") + html; next(); }, delay + 260);
    }
    setTimeout(next, 900);
  })();

  /* ---------------- About ---------------- */
  $("#photo").src = P.photo;
  $("#about-text").innerHTML = P.about.map((p) => `<p>${p}</p>`).join("");
  $("#about-socials").innerHTML = socials();
  $("#focus").innerHTML = P.focus
    .map((f) => `<div class="card focus reveal"><i class="${f.icon}"></i><h3>${f.title}</h3><p>${f.text}</p></div>`).join("");
  $("#stats").innerHTML = P.stats
    .map((s) => `<div class="card stat reveal"><h3><b class="count" data-to="${s.value}">0</b><span>${s.suffix}</span></h3><p>${s.label}</p></div>`).join("");

  function countUp(el) {
    const to = +el.dataset.to;
    if (reduced) { el.textContent = to; return; }
    const t0 = performance.now();
    (function f(t) {
      const k = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* ---------------- Experience tabs ---------------- */
  const tabs = $("#exp-tabs"), panel = $("#exp-panel");
  panel.classList.add("card");
  P.experience.forEach((x, i) => {
    const b = document.createElement("button");
    b.className = "exp-tab";
    b.setAttribute("role", "tab");
    b.innerHTML = `<b>${x.short}</b><small>${x.period}</small>`;
    b.addEventListener("click", () => selectExp(i));
    b.addEventListener("keydown", (e) => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); const n = (i + k + P.experience.length) % P.experience.length; selectExp(n); tabs.children[n].focus(); }
    });
    tabs.appendChild(b);
  });
  function selectExp(i) {
    const x = P.experience[i];
    [...tabs.children].forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
    panel.innerHTML = `
      <div class="exp-top">
        <div><h3>${x.role} <span>@ ${x.company}</span></h3>${x.location ? `<p><i class="fas fa-location-dot"></i> ${x.location}</p>` : ""}</div>
        <span class="pill">${x.period}</span>
      </div>
      <ul class="exp-list">${x.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      ${chips(x.tags)}`;
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
  }
  selectExp(0);

  /* ---------------- Projects ---------------- */
  const grid = $("#project-grid"), filters = $("#filters");
  const cats = ["All", ...new Set(P.projects.map((p) => p.category))];
  cats.forEach((c, i) => {
    const count = c === "All" ? P.projects.length : P.projects.filter((p) => p.category === c).length;
    const b = document.createElement("button");
    b.className = "filter" + (i === 0 ? " active" : "");
    b.innerHTML = `${c}<span>${count}</span>`;
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      $$(".filter", filters).forEach((f) => { f.classList.remove("active"); f.setAttribute("aria-pressed", false); });
      b.classList.add("active"); b.setAttribute("aria-pressed", true);
      renderProjects(c);
    });
    filters.appendChild(b);
  });

  function renderProjects(cat) {
    const list = P.projects.map((p, idx) => ({ ...p, idx })).filter((p) => cat === "All" || p.category === cat);
    grid.innerHTML = list.map((p, k) => `
      <button class="card project${p.featured && cat === "All" ? " featured" : ""}" data-idx="${p.idx}" style="animation-delay:${k * 70}ms" aria-haspopup="dialog">
        <div class="p-top"><div class="p-icon"><i class="${p.icon}"></i></div>${badge(p.badge)}</div>
        <span class="p-cat">${p.category}</span>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        ${chips(p.tech.slice(0, 5))}
        <span class="p-more">View details <i class="fas fa-arrow-right"></i></span>
      </button>`).join("");
    $$(".project", grid).forEach(attachTilt);
  }
  const badge = (b) => (b ? `<span class="badge${/progress/i.test(b) ? " live" : ""}">${b}</span>` : "");
  renderProjects("All");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project");
    if (card) openProject(+card.dataset.idx, card);
  });

  function attachTilt(el) {
    if (reduced || matchMedia("(hover: none)").matches) return;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x * 100 + "%");
      el.style.setProperty("--my", y * 100 + "%");
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  }
  // spotlight on focus cards
  document.addEventListener("mousemove", (e) => {
    const f = e.target.closest && e.target.closest(".focus");
    if (!f) return;
    const r = f.getBoundingClientRect();
    f.style.setProperty("--mx", e.clientX - r.left + "px");
    f.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* ---------------- Modal ---------------- */
  const modal = $("#project-modal");
  let lastFocus = null;
  function openProject(i, trigger) {
    const p = P.projects[i];
    lastFocus = trigger || document.activeElement;
    $("#pm-body").innerHTML = `
      <div class="p-top"><div class="p-icon"><i class="${p.icon}"></i></div>${badge(p.badge)}</div>
      <span class="p-cat">${p.category}</span>
      <h3 id="pm-title">${p.title}</h3>
      <p class="lead">${p.summary}</p>
      <ul class="exp-list">${p.points.map((x) => `<li>${x}</li>`).join("")}</ul>
      ${chips(p.tech)}
      <div class="actions">
        ${p.link ? `<a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener"><i class="fab fa-github"></i> View code</a>` : ""}
        <a class="btn btn-ghost" href="#contact" data-close>Ask me about it</a>
      </div>
      ${!p.link && p.badge && /work/i.test(p.badge) ? `<p class="note"><i class="fas fa-lock"></i> Built for an employer — code is private.</p>` : ""}`;
    showOverlay(modal);
  }
  function showOverlay(o) {
    o.hidden = false;
    document.body.style.overflow = "hidden";
    const f = $("button, a, input", o);
    f && setTimeout(() => f.focus(), 30);
  }
  function hideOverlay(o) {
    if (o.hidden) return;
    o.hidden = true;
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) hideOverlay(modal); });

  /* ---------------- Roadmap / Skills / Achievements / Education ---------------- */
  $("#roadmap").innerHTML = P.roadmap
    .map((r, i) => `<div class="card road-item${i === 0 ? " now" : ""}"><span class="stage">${r.stage}</span><h4>${r.title}</h4><p>${r.text}</p></div>`).join("");

  const allSkills = [...new Set(P.skills.slice(0, 4).flatMap((g) => g.items))];
  $("#marquee").innerHTML = [...allSkills, ...allSkills].map((s) => `<span>${s}</span>`).join("");
  $("#skills-grid").innerHTML = P.skills
    .map((g) => `<div class="card skill reveal"><div class="skill-head"><i class="${g.icon}"></i><h3>${g.group}</h3><span>${g.items.length}</span></div>${chips(g.items)}</div>`).join("");

  $("#ach-grid").innerHTML = P.achievements
    .map((a) => `<div class="card ach-item reveal"><i class="${a.icon}"></i><div><small>${a.kind}</small><h4>${a.title}</h4><p>${a.text}</p></div></div>`).join("");
  $("#edu-grid").innerHTML = P.education
    .map((e) => `<div class="card edu-item reveal"><small>${e.period}</small><h4>${e.degree}</h4><p>${e.school}${e.score ? ` · <span class="score">${e.score}</span>` : ""}</p></div>`).join("");

  /* ---------------- Contact ---------------- */
  $("#c-email").textContent = P.email;
  $("#copy-email").addEventListener("click", copyEmail);
  $("#c-phone").textContent = P.phone;
  $("#c-phone-link").href = "tel:" + P.phone.replace(/\s/g, "");
  $("#contact-socials").innerHTML = socials();
  $("#year").textContent = new Date().getFullYear();

  const form = document.forms["submit-to-google-sheet"];
  const scriptURL = "https://script.google.com/macros/s/AKfycbxOSsgpi5e3fEY-o-PuSpx0OJ2TlTnMoM3EJX_d-ZX6CQ8S2HBx7kMhmtNhalc6kSSheg/exec";
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = $("button", form);
    btn.disabled = true;
    btn.innerHTML = 'Sending… <i class="fas fa-spinner fa-spin"></i>';
    fetch(scriptURL, { method: "POST", body: new FormData(form) })
      .then(() => { toast("Message sent — I'll get back to you soon ✓"); form.reset(); })
      .catch(() => toast("Couldn't send — please email me directly"))
      .finally(() => { btn.disabled = false; btn.innerHTML = 'Send message <i class="fas fa-paper-plane"></i>'; });
  });

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const sib = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal")) : [];
      el.style.transitionDelay = Math.min(sib.indexOf(el), 5) * 80 + "ms";
      el.classList.add("visible");
      $$(".count", el).forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------------- Nav: scroll state, active link, progress ---------------- */
  const nav = $("#nav"), progress = $("#progress");
  const navLinks = $$("#nav-links a");
  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    let cur = null;
    sections.forEach((s) => { if (s.offsetTop - 140 <= y) cur = s; });
    navLinks.forEach((a) => a.classList.toggle("active", !!cur && a.getAttribute("href") === "#" + cur.id));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $("#menu-toggle"), navList = $("#nav-links");
  function setMenu(open) {
    navList.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.firstElementChild.className = open ? "fas fa-xmark" : "fas fa-bars";
  }
  menuBtn.addEventListener("click", () => setMenu(!navList.classList.contains("open")));
  navLinks.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => { if (!e.target.closest("#nav")) setMenu(false); });

  /* ---------------- Theme ---------------- */
  const themeBtn = $("#theme-toggle");
  function applyThemeIcon() {
    themeBtn.firstElementChild.className = document.documentElement.dataset.theme === "light" ? "fas fa-moon" : "fas fa-sun";
  }
  function toggleTheme() {
    const t = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch {}
    applyThemeIcon();
  }
  themeBtn.addEventListener("click", toggleTheme);
  applyThemeIcon();

  /* ---------------- Command palette ---------------- */
  const palette = $("#palette"), pInput = $("#palette-input"), pList = $("#palette-list");
  const go = (id) => () => $(id).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  const commands = [
    { label: "About", icon: "fas fa-user", hint: "section", run: go("#about") },
    { label: "Experience", icon: "fas fa-briefcase", hint: "section", run: go("#experience") },
    { label: "Projects", icon: "fas fa-layer-group", hint: "section", run: go("#projects") },
    { label: "Skills", icon: "fas fa-screwdriver-wrench", hint: "section", run: go("#skills") },
    { label: "Research & achievements", icon: "fas fa-scroll", hint: "section", run: go("#achievements") },
    { label: "Contact", icon: "fas fa-paper-plane", hint: "section", run: go("#contact") },
    ...P.projects.map((p, i) => ({ label: p.title, icon: p.icon, hint: "project", run: () => openProject(i) })),
    { label: "Download résumé", icon: "fas fa-file-arrow-down", hint: "action", run: () => window.open(P.resume, "_blank") },
    { label: "Copy email address", icon: "fas fa-copy", hint: "action", run: copyEmail },
    { label: "Ask my AI assistant", icon: "fas fa-comment-dots", hint: "action", run: () => openChat() },
    { label: "Toggle light / dark theme", icon: "fas fa-circle-half-stroke", hint: "action", run: toggleTheme },
    ...P.socials.filter((s) => s.url.startsWith("http")).map((s) => ({ label: "Open " + s.label, icon: s.icon, hint: "link", run: () => window.open(s.url, "_blank") })),
  ];
  let pItems = [], pSel = 0;
  function renderPalette() {
    const q = pInput.value.trim().toLowerCase();
    pItems = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.includes(q));
    pSel = Math.min(pSel, Math.max(pItems.length - 1, 0));
    pList.innerHTML = pItems.length
      ? pItems.map((c, i) => `<li role="option" data-i="${i}" class="${i === pSel ? "sel" : ""}" aria-selected="${i === pSel}"><i class="${c.icon}"></i>${c.label}<small>${c.hint}</small></li>`).join("")
      : `<li class="empty">No results</li>`;
    const sel = $(".sel", pList); sel && sel.scrollIntoView({ block: "nearest" });
  }
  function openPalette() { lastFocus = document.activeElement; pInput.value = ""; pSel = 0; renderPalette(); showOverlay(palette); pInput.focus(); }
  function runPalette(i) { const c = pItems[i]; if (!c) return; hideOverlay(palette); setTimeout(c.run, 50); }
  pInput.addEventListener("input", () => { pSel = 0; renderPalette(); });
  pInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); pSel = (pSel + 1) % Math.max(pItems.length, 1); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); pSel = (pSel - 1 + pItems.length) % Math.max(pItems.length, 1); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runPalette(pSel); }
  });
  pList.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) runPalette(+li.dataset.i); });
  pList.addEventListener("mousemove", (e) => { const li = e.target.closest("li[data-i]"); if (li && +li.dataset.i !== pSel) { pSel = +li.dataset.i; renderPalette(); } });
  palette.addEventListener("click", (e) => { if (e.target.matches("[data-close]")) hideOverlay(palette); });
  $("#open-palette").addEventListener("click", openPalette);

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.hidden ? openPalette() : hideOverlay(palette); }
    if (e.key === "Escape") { hideOverlay(palette); hideOverlay(modal); if (!chat.hidden) closeChat(); setMenu(false); }
  });

  /* ---------------- Ask-my-AI (client-side, no network) ---------------- */
  const chat = $("#chat"), chatBody = $("#chat-body"), chatForm = $("#chat-form"), chatText = $("#chat-text"), fab = $("#chat-fab");
  const cur = P.experience[0];
  const projectList = P.projects.map((p) => `<b>${p.title}</b>${p.badge ? ` (${p.badge})` : ""}`).join(", ");
  const kb = [
    { keys: ["hi", "hello", "hey", "namaste", "yo"], a: () => `Hi! 👋 I'm a tiny assistant that runs entirely in your browser — no cloud calls, in the spirit of what ${P.shortName} builds. Ask me about his work, projects, skills or how to reach him.` },
    { keys: ["who", "about", "yourself", "introduce", "summary", "bunty"], a: () => `${P.name} is an <b>${P.title}</b> at <b>${P.company}</b> in ${P.location}. He builds agentic AI, RAG systems and offline LLM tools that run on private servers.` },
    { keys: ["experience", "work", "job", "bel", "bharat", "current", "role", "company", "doing"], a: () => `Currently <b>${cur.role}</b> at <b>${cur.company}</b> (${cur.period}). Highlights:<br>• ${cur.points.slice(0, 4).map(strip).join("<br>• ")}` },
    { keys: ["coderoofs", "comic", "diffusion", "stable", "comfyui", "image"], a: () => { const x = P.experience[1]; return `At <b>${x.company}</b> (${x.period}) he built a GenAI comic pipeline with Stable Diffusion, ControlNet and IP-Adapter — <b>70%</b> less manual design effort, <b>40%</b> better character consistency, <b>55%</b> higher throughput on Runpod.`; } },
    { keys: ["project", "projects", "built", "portfolio", "showcase"], a: () => `Projects: ${projectList}. Click any card in the <a href="#projects" data-chat-link>Projects section</a> for details.` },
    { keys: ["rag", "retrieval", "vector", "milvus", "document", "documents", "search"], a: () => `RAG is core to his work: an enterprise assistant at BEL that answers questions over corporate documents using <b>Milvus</b> vectors, <b>MinIO</b> storage and <b>PostgreSQL</b> metadata — served with FastAPI, deployed with Docker on on-prem GPUs.` },
    { keys: ["graph", "graphrag", "knowledge", "neo4j"], a: () => `GraphRAG is on his exploring list — knowledge-graph retrieval for multi-hop questions, alongside MCP tools and agent evaluation. See <a href="#projects" data-chat-link>What's next</a>.` },
    { keys: ["agent", "agents", "agentic", "pydantic", "pydanticai", "tool", "tools", "database", "sql"], a: () => `He builds agents with <b>PydanticAI</b>: a Database Assistant that turns plain-English questions into validated SQL over network databases (on an NVIDIA H100), an AI PPT Builder, and a finance agent with validated tool calling.` },
    { keys: ["offline", "local", "desktop", "internet", "airgap", "air", "onprem", "prem", "private"], a: () => `He's currently building an <b>offline desktop AI assistant</b> — local LLM inference, private chat over your documents and desktop automation, all without internet.` },
    { keys: ["next", "upcoming", "future", "plan", "monitoring", "prometheus", "opentelemetry", "infra", "server", "servers"], a: () => P.roadmap.map((r) => `<b>${r.stage}:</b> ${r.title} — ${r.text}`).join("<br>") },
    { keys: ["skill", "skills", "stack", "tech", "technologies", "language", "languages", "tools", "python"], a: () => P.skills.slice(0, 4).map((g) => `<b>${g.group}:</b> ${g.items.join(", ")}`).join("<br>") },
    { keys: ["finance", "financial", "invoice", "erp", "gemma"], a: () => strip(P.projects[1].points.join(" ")) },
    { keys: ["quant", "trading", "backtest", "backtesting", "strategy", "stock"], a: () => `The <b>Quantitative Research</b> platform covers factor engineering, a backtesting engine with costs and slippage, Sharpe/Sortino/drawdown metrics, and walk-forward validation to catch overfitting.` },
    { keys: ["education", "college", "degree", "university", "study", "studied", "graduate", "chandigarh"], a: () => P.education.map((e) => `<b>${e.degree}</b> — ${e.school} (${e.period})${e.score ? " · " + e.score : ""}`).join("<br>") },
    { keys: ["paper", "research", "publication", "published", "certification", "certificate", "azure", "achievement", "achievements", "leetcode"], a: () => P.achievements.map((a) => `<b>${a.title}</b> — ${a.kind}`).join("<br>") },
    { keys: ["contact", "email", "mail", "reach", "phone", "call", "hire", "hiring", "available", "opportunity", "connect", "linkedin"], a: () => `Email <a href="mailto:${P.email}">${P.email}</a> or connect on <a href="${P.socials[1].url}" target="_blank" rel="noopener">LinkedIn</a>. He's open to AI engineering roles and GenAI collaborations.` },
    { keys: ["resume", "cv", "download"], a: () => `Here's his résumé: <a href="${P.resume}" target="_blank" rel="noopener">download PDF</a>.` },
    { keys: ["thanks", "thank", "cool", "great", "nice", "awesome"], a: () => `Happy to help! Anything else you'd like to know?` },
  ];
  const suggestions = ["What does he do at BEL?", "RAG experience", "Current project", "What's next?", "How to contact?"];

  function answer(q) {
    const words = q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    let best = null, score = 0;
    kb.forEach((item) => {
      const s = item.keys.reduce((acc, k) => acc + (words.includes(k) ? 2 : words.some((w) => w.length > 3 && (w.startsWith(k) || k.startsWith(w))) ? 1 : 0), 0);
      if (s > score) { score = s; best = item; }
    });
    return best ? best.a() : `I'm a small offline model, so I only know about ${P.shortName}'s work 🙂 Try asking about his <b>experience</b>, <b>projects</b>, <b>RAG</b>, <b>skills</b> or <b>contact</b>.`;
  }
  function addMsg(html, who) {
    const m = document.createElement("div");
    m.className = "msg " + who;
    m.innerHTML = html;
    chatBody.appendChild(m);
    chatBody.scrollTop = chatBody.scrollHeight;
    return m;
  }
  function ask(q) {
    if (!q.trim()) return;
    addMsg(q.replace(/</g, "&lt;"), "user");
    const t = addMsg("<span></span><span></span><span></span>", "bot typing");
    setTimeout(() => { t.remove(); addMsg(answer(q), "bot"); }, reduced ? 0 : 550 + Math.random() * 400);
  }
  let greeted = false;
  function openChat() {
    chat.hidden = false;
    fab.classList.add("hide");
    if (!greeted) { greeted = true; addMsg(kb[0].a(), "bot"); }
    setTimeout(() => chatText.focus(), 50);
  }
  function closeChat() { chat.hidden = true; fab.classList.remove("hide"); }
  $("#chat-suggest").innerHTML = suggestions.map((s) => `<button type="button">${s}</button>`).join("");
  $("#chat-suggest").addEventListener("click", (e) => { if (e.target.matches("button")) ask(e.target.textContent); });
  chatForm.addEventListener("submit", (e) => { e.preventDefault(); ask(chatText.value); chatText.value = ""; });
  $$("[data-open-chat]").forEach((b) => b.addEventListener("click", openChat));
  $("#chat-close").addEventListener("click", closeChat);
  chatBody.addEventListener("click", (e) => { if (e.target.matches("[data-chat-link]") && innerWidth < 600) closeChat(); });

  /* ---------------- Cursor glow ---------------- */
  const glow = $(".cursor-glow");
  if (!reduced && matchMedia("(hover: hover)").matches) {
    addEventListener("mousemove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
  } else glow.remove();

  /* ---------------- Neural network canvas ---------------- */
  (function network() {
    const canvas = $("#net"), ctx = canvas.getContext("2d");
    const hero = $("#home");
    let w, h, dpr, nodes = [], running = true, mouse = { x: -9999, y: -9999 };
    const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(Math.floor((w * h) / 14000), 110);
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
      }));
    }
    function draw() {
      const dot = cssVar("--net-dot"), line = cssVar("--net-line");
      ctx.clearRect(0, 0, w, h);
      const maxD = 130;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduced) {
          a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
          const mdx = mouse.x - a.x, mdy = mouse.y - a.y, md = Math.hypot(mdx, mdy);
          if (md < 160) { a.x -= mdx * 0.012; a.y -= mdy * 0.012; }
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxD) {
            ctx.strokeStyle = `rgba(${line}, ${(1 - d / maxD) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(mouse.x - a.x, mouse.y - a.y);
        if (md < 200) {
          ctx.strokeStyle = `rgba(${dot}, ${(1 - md / 200) * 0.45})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${dot}, .75)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running && !reduced) requestAnimationFrame(draw);
    }
    hero.addEventListener("mousemove", (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([en]) => {
      const was = running; running = en.isIntersecting;
      if (running && !was) requestAnimationFrame(draw);
    }).observe(hero);
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (reduced) draw(); }, 150); });
    new MutationObserver(() => { if (reduced) draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    resize();
    requestAnimationFrame(draw);
  })();
})();
