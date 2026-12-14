/* =========================================================
   EconoPrep · Simulador de exámenes — lógica de la app
   Todo se guarda en el navegador (localStorage) y se puede
   exportar / importar como archivo .json
   ========================================================= */
(function () {
  "use strict";

  const STORE_KEY = "econoprep_v1";
  const NOTA_APROBAR = 61;

  /* ---------- Íconos (trazos estilo Lucide) ---------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v12"/>',
    check2: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    arrowR: '<path d="M5 12h14M13 5l7 7-7 7"/>',
    arrowL: '<path d="M19 12H5M11 19l-7-7 7-7"/>',
    flag: '<path d="M4 22V4a1 1 0 0 1 1-1h11l-2 4 2 4H5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    source: '<path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'
  };
  const ico = (n, cls) => `<svg ${cls ? `class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg>`;

  /* ---------- Utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byId = Object.fromEntries(BANCO.map(q => [q.id, q]));
  const fmtTime = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), x = s % 60; return `${m}:${String(x).padStart(2, "0")}`; };
  const fmtDate = ts => new Date(ts).toLocaleString("es-GT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const notaColor = n => n >= 80 ? "var(--ok)" : n >= NOTA_APROBAR ? "var(--warn)" : "var(--bad)";
  const LETRAS = ["A", "B", "C", "D", "E"];

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------- Almacenamiento ---------- */
  const defaultData = () => ({
    version: 1,
    intentos: [],
    stats: {},
    enCurso: null,
    config: { cantidad: 15, temas: Object.keys(TEMAS), tipo: "todas", modo: "practica", tiempo: false, minutos: 20, soloEx: false, soloFalladas: false }
  });
  let DATA;
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      DATA = raw ? Object.assign(defaultData(), JSON.parse(raw)) : defaultData();
      DATA.config = Object.assign(defaultData().config, DATA.config || {});
    } catch (e) { DATA = defaultData(); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(DATA)); }
    catch (e) { toast("No se pudo guardar en el navegador. Exporta un respaldo."); }
  }

  /* ---------- Navegación ---------- */
  const VIEWS = [
    { id: "panel", label: "Panel", icon: "home" },
    { id: "nuevo", label: "Nuevo examen", icon: "play" },
    { id: "examen", label: "Examen en curso", icon: "edit", onlyIf: () => DATA.enCurso },
    { id: "banco", label: "Banco de preguntas", icon: "book" },
    { id: "tarjetas", label: "Tarjetas de repaso", icon: "cards" },
    { id: "resuelto", label: "Parcial resuelto", icon: "check2" },
    { id: "historial", label: "Historial", icon: "history" }
  ];
  let current = "panel";
  let timerId = null;

  function renderNav() {
    $("#nav").innerHTML = VIEWS.filter(v => !v.onlyIf || v.onlyIf()).map(v =>
      `<button data-go="${v.id}" class="${current === v.id || (current === "resultado" && v.id === "historial") ? "active" : ""}">${ico(v.icon)}<span>${v.label}</span>${v.id === "examen" ? '<span class="badge">●</span>' : ""}</button>`
    ).join("");
  }
  function setHeader(title, sub, actions) {
    $("#view-title").textContent = title;
    $("#view-sub").textContent = sub || "";
    $("#topbar-actions").innerHTML = actions || "";
  }
  function go(view, arg) {
    clearInterval(timerId); timerId = null;
    current = view;
    renderNav();
    const fn = { panel: viewPanel, nuevo: viewNuevo, examen: viewExamen, banco: viewBanco, tarjetas: viewTarjetas, resuelto: viewResuelto, historial: viewHistorial, resultado: viewResultado }[view];
    fn(arg);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  document.addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if (g) { go(g.dataset.go, g.dataset.arg); }
  });

  /* ---------- Estadísticas ---------- */
  function statsPorTema() {
    const r = {};
    Object.keys(TEMAS).forEach(t => r[t] = { ok: 0, total: 0 });
    Object.entries(DATA.stats).forEach(([id, s]) => {
      const q = byId[id]; if (!q) return;
      r[q.tema].ok += s.aciertos; r[q.tema].total += s.aciertos + s.fallos;
    });
    return r;
  }
  function falladasIds() {
    return Object.entries(DATA.stats).filter(([id, s]) => byId[id] && s.ultimo === false).map(([id]) => +id);
  }

  /* =================== VISTA: PANEL =================== */
  function viewPanel() {
    setHeader("Panel", "Tu avance en Economía General");
    const I = DATA.intentos;
    const notas = I.map(i => i.nota);
    const prom = notas.length ? Math.round(notas.reduce((a, b) => a + b, 0) / notas.length) : 0;
    const mejor = notas.length ? Math.max(...notas) : 0;
    const vistas = Object.keys(DATA.stats).length;
    const fall = falladasIds().length;
    const st = statsPorTema();

    const resume = DATA.enCurso ? `<div class="card" style="border-color:#c7d2fe;background:var(--accent-50)"><div class="row"><div>${ico("edit")}</div><div><b>Tienes un examen sin terminar</b><div class="muted" style="font-size:13px">${DATA.enCurso.preguntas.length} preguntas · respondidas ${DATA.enCurso.respuestas.filter(x => x !== null).length}</div></div><div class="spacer"></div><button class="btn btn-accent" data-go="examen">${ico("play")}Continuar</button></div></div>` : "";

    $("#view").innerHTML = `
      ${resume}
      <div class="hero ${resume ? "mt" : ""}">
        <div>
          <h2>Prepárate para el parcial de Economía General</h2>
          <p>${BANCO.length} preguntas basadas en tus 6 presentaciones y el 1er parcial. Preguntas y respuestas en orden aleatorio, explicación al instante y nota sobre 100.</p>
        </div>
        <div class="row">
          <button class="btn btn-primary btn-lg" id="quick15">${ico("zap")}Examen rápido (15)</button>
          <button class="btn btn-ghost btn-lg" id="simulacro">${ico("graduation")}Simulacro del parcial</button>
        </div>
      </div>

      <div class="grid g-4 mt">
        ${statCard("layers", "#ecfdf5", "#059669", I.length, "Exámenes realizados")}
        ${statCard("target", "#eef2ff", "#4f46e5", notas.length ? prom : "—", "Promedio (sobre 100)")}
        ${statCard("trophy", "#fffbeb", "#d97706", notas.length ? mejor : "—", "Mejor nota")}
        ${statCard("book", "#f0f9ff", "#0284c7", `${vistas}/${BANCO.length}`, "Preguntas practicadas")}
      </div>

      <div class="grid g-21 mt">
        <div class="card">
          <h3>${ico("chart")}Evolución de tus notas</h3>
          ${lineChart(I.slice(-15))}
        </div>
        <div class="card">
          <h3>${ico("refresh")}Repaso inteligente</h3>
          <p class="muted" style="margin-top:0">Preguntas que fallaste la última vez que aparecieron:</p>
          <div class="stat-val" style="color:${fall ? "var(--bad)" : "var(--ok)"}">${fall}</div>
          <button class="btn btn-ghost mt" style="width:100%" id="repFall" ${fall ? "" : "disabled"}>${ico("refresh")}Practicar mis errores</button>
          <button class="btn btn-ghost" style="width:100%;margin-top:8px" data-go="tarjetas">${ico("cards")}Tarjetas de repaso</button>
        </div>
      </div>

      <div class="card mt">
        <h3>${ico("layers")}Dominio por tema</h3>
        <div class="grid g-2" style="gap:6px 30px">
          ${Object.entries(TEMAS).map(([k, t]) => {
            const s = st[k]; const pct = s.total ? Math.round(s.ok / s.total * 100) : 0;
            const n = BANCO.filter(q => q.tema === k).length;
            return `<div class="bar-row"><div class="bar-top"><b>${t.nombre}</b><span class="muted">${s.total ? pct + "% de aciertos" : "sin practicar"} · ${n} preg.</span></div><div class="bar"><span style="width:${pct}%;background:${t.color}"></span></div></div>`;
          }).join("")}
        </div>
      </div>`;

    $("#quick15").onclick = () => iniciarExamen({ ...DATA.config, cantidad: 15, temas: Object.keys(TEMAS), tipo: "todas", soloEx: false, soloFalladas: false, tiempo: false }, "Examen rápido");
    $("#simulacro").onclick = () => iniciarExamen({ ...DATA.config, cantidad: 30, temas: Object.keys(TEMAS), tipo: "todas", modo: "examen", tiempo: true, minutos: 45, soloEx: false, soloFalladas: false }, "Simulacro del parcial");
    const rf = $("#repFall"); if (rf) rf.onclick = () => iniciarExamen({ ...DATA.config, cantidad: Math.min(fall, 25), temas: Object.keys(TEMAS), tipo: "todas", modo: "practica", tiempo: false, soloEx: false, soloFalladas: true }, "Repaso de errores");
  }
  function statCard(icon, bg, fg, val, lbl) {
    return `<div class="card stat"><div class="stat-ico" style="background:${bg};color:${fg}">${ico(icon)}</div><div><div class="stat-val">${val}</div><div class="stat-lbl">${lbl}</div></div></div>`;
  }
  function lineChart(list) {
    if (!list.length) return `<div class="empty">${ico("chart")}Aún no tienes exámenes. ¡Haz el primero!</div>`;
    const W = 640, H = 220, pl = 34, pr = 14, pt = 14, pb = 26;
    const n = list.length, x = i => pl + (n === 1 ? (W - pl - pr) / 2 : i * (W - pl - pr) / (n - 1)), y = v => pt + (100 - v) * (H - pt - pb) / 100;
    const pts = list.map((it, i) => [x(i), y(it.nota)]);
    const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    const area = path + ` L${pts[n - 1][0]},${y(0)} L${pts[0][0]},${y(0)} Z`;
    let g = "";
    [0, 25, 50, 75, 100].forEach(v => g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="#e2e8f0"/><text x="${pl - 8}" y="${y(v) + 4}" font-size="11" fill="#94a3b8" text-anchor="end">${v}</text>`);
    g += `<line x1="${pl}" x2="${W - pr}" y1="${y(NOTA_APROBAR)}" y2="${y(NOTA_APROBAR)}" stroke="#dc2626" stroke-dasharray="5 5" opacity=".6"/><text x="${W - pr}" y="${y(NOTA_APROBAR) - 6}" font-size="11" fill="#dc2626" text-anchor="end">Aprobado 61</text>`;
    const dots = pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="${notaColor(list[i].nota)}" stroke-width="3"><title>${list[i].nota} pts · ${fmtDate(list[i].fecha)}</title></circle>`).join("");
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto"><defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#059669" stop-opacity=".25"/><stop offset="1" stop-color="#059669" stop-opacity="0"/></linearGradient></defs>${g}<path d="${area}" fill="url(#ga)"/><path d="${path}" fill="none" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>${dots}</svg>`;
  }

  /* =================== VISTA: NUEVO EXAMEN =================== */
  function poolFor(c) {
    let pool = BANCO.filter(q => c.temas.includes(q.tema));
    if (c.tipo !== "todas") pool = pool.filter(q => q.tipo === c.tipo);
    if (c.soloEx) pool = pool.filter(q => q.ex);
    if (c.soloFalladas) { const f = new Set(falladasIds()); pool = pool.filter(q => f.has(q.id)); }
    return pool;
  }
  function viewNuevo() {
    setHeader("Nuevo examen", "Configura tu examen de práctica");
    const c = DATA.config;
    const draw = () => {
      const pool = poolFor(c);
      const n = Math.min(c.cantidad, pool.length);
      $("#view").innerHTML = `
      <div class="grid g-21">
        <div class="card">
          <div class="field"><span class="field-title">Número de preguntas</span>
            <div class="chips">${[10, 15, 20, 25, 30, 50, 75, 125].map(v => `<button class="chip ${c.cantidad === v ? "on" : ""}" data-cant="${v}">${v}</button>`).join("")}</div>
          </div>
          <div class="field"><span class="field-title">Modo</span>
            <div class="mode-cards">
              <div class="mode ${c.modo === "practica" ? "on" : ""}" data-modo="practica"><b>${ico("eye")}Práctica</b><span>Ves la respuesta correcta y la explicación al instante después de cada pregunta.</span></div>
              <div class="mode ${c.modo === "examen" ? "on" : ""}" data-modo="examen"><b>${ico("graduation")}Examen real</b><span>Respondes todo y ves respuestas, explicaciones y nota al final.</span></div>
            </div>
          </div>
          <div class="field"><span class="field-title">Temas <button class="btn btn-sm btn-ghost" id="allT" style="margin-left:8px">${c.temas.length === Object.keys(TEMAS).length ? "Quitar todos" : "Todos"}</button></span>
            <div class="check-grid">${Object.entries(TEMAS).map(([k, t]) => {
              const on = c.temas.includes(k);
              return `<label class="check ${on ? "on" : ""}" data-tema="${k}"><span class="box">${ico("check")}</span><span><b style="font-size:14px">${t.nombre}</b><small>${BANCO.filter(q => q.tema === k).length} preguntas</small></span></label>`;
            }).join("")}</div>
          </div>
          <div class="field"><span class="field-title">Tipo de pregunta</span>
            <div class="chips">${[["todas", "Todas"], ["mc", "Opción múltiple"], ["vf", "Verdadero / Falso"]].map(([k, l]) => `<button class="chip ${c.tipo === k ? "on" : ""}" data-tipo="${k}">${l}</button>`).join("")}</div>
          </div>
          <div class="field" style="display:flex;flex-direction:column;gap:14px">
            <div class="toggle ${c.tiempo ? "on" : ""}" id="tgTime"><span class="sw"></span><span><b>Tiempo límite</b> <span class="muted">— el examen se entrega solo al acabarse</span></span></div>
            ${c.tiempo ? `<div class="row" style="padding-left:54px"><input type="number" min="1" max="240" class="num-input" id="mins" value="${c.minutos}"><span class="muted">minutos</span></div>` : ""}
            <div class="toggle ${c.soloEx ? "on" : ""}" id="tgEx"><span class="sw"></span><span><b>Solo preguntas del 1er parcial</b> <span class="muted">— ${BANCO.filter(q => q.ex).length} preguntas tomadas del examen real</span></span></div>
            <div class="toggle ${c.soloFalladas ? "on" : ""}" id="tgFall"><span class="sw"></span><span><b>Solo preguntas que fallé</b> <span class="muted">— ${falladasIds().length} disponibles</span></span></div>
          </div>
        </div>
        <div>
          <div class="card" style="position:sticky;top:20px">
            <h3>${ico("flag")}Resumen</h3>
            <div class="summary-box">
              <div class="big">${n}</div>
              <div class="muted">preguntas aleatorias de ${pool.length} disponibles</div>
            </div>
            <ul style="padding-left:18px;color:var(--text-2);font-size:14px;margin:14px 0">
              <li>Modo: <b>${c.modo === "practica" ? "Práctica (respuestas al instante)" : "Examen real"}</b></li>
              <li>Tiempo: <b>${c.tiempo ? c.minutos + " min" : "sin límite"}</b></li>
              <li>Preguntas y opciones en orden aleatorio</li>
              <li>Nota sobre 100 · se aprueba con ${NOTA_APROBAR}</li>
            </ul>
            ${n < c.cantidad && pool.length ? `<p style="font-size:13px;color:var(--warn)">Solo hay ${pool.length} preguntas con estos filtros.</p>` : ""}
            <button class="btn btn-primary btn-lg" style="width:100%" id="start" ${n ? "" : "disabled"}>${ico("play")}Comenzar examen</button>
            ${!n ? `<p style="font-size:13px;color:var(--bad);margin-bottom:0">No hay preguntas con estos filtros.</p>` : ""}
          </div>
        </div>
      </div>`;
      $$("[data-cant]").forEach(b => b.onclick = () => { c.cantidad = +b.dataset.cant; save(); draw(); });
      $$("[data-modo]").forEach(b => b.onclick = () => { c.modo = b.dataset.modo; save(); draw(); });
      $$("[data-tipo]").forEach(b => b.onclick = () => { c.tipo = b.dataset.tipo; save(); draw(); });
      $$("[data-tema]").forEach(b => b.onclick = e => { e.preventDefault(); const k = b.dataset.tema; c.temas = c.temas.includes(k) ? c.temas.filter(x => x !== k) : [...c.temas, k]; save(); draw(); });
      $("#allT").onclick = () => { c.temas = c.temas.length === Object.keys(TEMAS).length ? [] : Object.keys(TEMAS); save(); draw(); };
      $("#tgTime").onclick = () => { c.tiempo = !c.tiempo; save(); draw(); };
      $("#tgEx").onclick = () => { c.soloEx = !c.soloEx; save(); draw(); };
      $("#tgFall").onclick = () => { c.soloFalladas = !c.soloFalladas; save(); draw(); };
      const m = $("#mins"); if (m) m.onchange = () => { c.minutos = Math.max(1, Math.min(240, +m.value || 20)); save(); draw(); };
      $("#start").onclick = () => iniciarExamen(c, "Examen personalizado");
    };
    draw();
  }

  function iniciarExamen(cfg, titulo) {
    if (DATA.enCurso && !confirm("Tienes un examen sin terminar. ¿Descartarlo y empezar uno nuevo?")) return;
    const pool = poolFor(cfg);
    if (!pool.length) { toast("No hay preguntas con esos filtros"); return; }
    const sel = shuffle(pool).slice(0, Math.min(cfg.cantidad, pool.length));
    DATA.enCurso = {
      titulo, modo: cfg.modo, inicio: Date.now(),
      limiteSeg: cfg.tiempo ? cfg.minutos * 60 : null,
      preguntas: sel.map(q => ({ id: q.id, orden: q.tipo === "vf" ? [0, 1] : shuffle(q.opciones.map((_, i) => i)) })),
      respuestas: sel.map(() => null),
      idx: 0
    };
    save();
    go("examen");
  }

  /* =================== VISTA: EXAMEN =================== */
  function viewExamen() {
    const E = DATA.enCurso;
    if (!E) { go("nuevo"); return; }
    const total = E.preguntas.length;
    const practica = E.modo === "practica";
    setHeader(E.titulo, `${practica ? "Modo práctica · verás la respuesta al instante" : "Modo examen · respuestas al final"}`,
      `<button class="btn btn-ghost btn-sm" id="abandon">${ico("x")}Descartar</button><button class="btn btn-primary btn-sm" id="finish">${ico("flag")}Entregar examen</button>`);

    const draw = () => {
      const P_ = E.preguntas[E.idx];
      const q = byId[P_.id];
      const resp = E.respuestas[E.idx];
      const answered = resp !== null;
      const reveal = practica && answered;
      const nAns = E.respuestas.filter(r => r !== null).length;
      const nOk = E.respuestas.filter((r, i) => r !== null && r === byId[E.preguntas[i].id].correcta).length;
      const tema = TEMAS[q.tema];

      const opts = P_.orden.map((orig, pos) => {
        let cls = "";
        if (reveal) { if (orig === q.correcta) cls = "right"; else if (orig === resp) cls = "wrong"; }
        else if (orig === resp) cls = "sel";
        const icR = reveal && orig === q.correcta ? ico("check", "ico-r") : reveal && orig === resp ? ico("x", "ico-r") : "";
        return `<button class="opt ${cls}" data-opt="${orig}" ${reveal ? "disabled" : ""}><span class="k">${q.tipo === "vf" ? (orig === 0 ? "V" : "F") : LETRAS[pos]}</span><span>${esc(q.opciones[orig])}</span>${icR}</button>`;
      }).join("");

      const okAns = resp === q.correcta;
      const fb = reveal ? `
        <div class="feedback ${okAns ? "ok" : "bad"}">
          <div class="fb-title">${ico(okAns ? "check" : "x")}${okAns ? "¡Correcto!" : "Incorrecto"}</div>
          ${okAns ? "" : `<div class="fb-ans">Respuesta correcta: ${esc(q.opciones[q.correcta])}</div>`}
          <div>${esc(q.explicacion)}</div>
          <div class="fb-src">${ico("source")}${esc(q.fuente)}</div>
        </div>` : "";

      $("#view").innerHTML = `
        <div class="exam-head">
          <span class="q-num">Pregunta ${E.idx + 1} de ${total}</span>
          <div class="progress"><span style="width:${(nAns / total) * 100}%"></span></div>
          ${practica ? `<span class="score-live">${nOk}/${nAns} correctas</span>` : `<span class="score-live">${nAns}/${total} respondidas</span>`}
          ${E.limiteSeg ? `<span class="timer" id="timer">${ico("clock")}<span>--:--</span></span>` : ""}
        </div>
        <div class="grid g-21">
          <div class="card qcard ${q.tipo === "vf" ? "vf" : ""}">
            <div class="q-meta">
              <span class="pill"><span class="dot" style="background:${tema.color}"></span>${tema.nombre}</span>
              <span class="pill">${q.tipo === "vf" ? "Verdadero / Falso" : "Opción múltiple"}</span>
              ${q.ex ? `<span class="pill pill-ex">${ico("flag")}Salió en el parcial</span>` : ""}
            </div>
            <div class="q-text">${esc(q.pregunta)}</div>
            <div class="opts">${opts}</div>
            ${fb}
            <div class="q-nav">
              <button class="btn btn-ghost" id="prev" ${E.idx === 0 ? "disabled" : ""}>${ico("arrowL")}Anterior</button>
              ${E.idx < total - 1
                ? `<button class="btn btn-primary" id="next">Siguiente${ico("arrowR")}</button>`
                : `<button class="btn btn-primary" id="finish2">${ico("flag")}Entregar y ver nota</button>`}
            </div>
            <div class="kbd-hint">Atajos: <kbd>${q.tipo === "vf" ? "V / F" : "1-4"}</kbd> responder · <kbd>←</kbd> <kbd>→</kbd> navegar · <kbd>Enter</kbd> siguiente</div>
          </div>
          <div class="card">
            <h3>${ico("layers")}Navegador</h3>
            <div class="navgrid">${E.preguntas.map((p, i) => {
              const r = E.respuestas[i]; let c = "";
              if (r !== null) c = practica ? (r === byId[p.id].correcta ? "r" : "w") : "ans";
              return `<button class="${c} ${i === E.idx ? "cur" : ""}" data-jump="${i}">${i + 1}</button>`;
            }).join("")}</div>
            <div class="legend">${practica
              ? `<span><i style="background:var(--ok-50);border:1px solid #86efac"></i>Correcta</span><span><i style="background:var(--bad-50);border:1px solid #fca5a5"></i>Incorrecta</span>`
              : `<span><i style="background:var(--accent-50);border:1px solid #c7d2fe"></i>Respondida</span>`}<span><i style="background:#fff;border:1px solid var(--border)"></i>Pendiente</span></div>
          </div>
        </div>`;

      $$("[data-opt]").forEach(b => b.onclick = () => responder(+b.dataset.opt));
      $$("[data-jump]").forEach(b => b.onclick = () => { E.idx = +b.dataset.jump; save(); draw(); });
      const pv = $("#prev"); if (pv) pv.onclick = () => { if (E.idx > 0) { E.idx--; save(); draw(); } };
      const nx = $("#next"); if (nx) nx.onclick = () => { E.idx++; save(); draw(); };
      const f2 = $("#finish2"); if (f2) f2.onclick = () => entregar(false);
      tick();
    };

    function responder(orig) {
      if (practica && E.respuestas[E.idx] !== null) return;
      E.respuestas[E.idx] = orig;
      save(); draw();
      if (!practica && E.idx < total - 1) setTimeout(() => { if (DATA.enCurso === E && E.respuestas[E.idx] === orig) { E.idx++; save(); draw(); } }, 280);
    }

    function tick() {
      if (!E.limiteSeg) return;
      const el = $("#timer"); if (!el) return;
      const rest = E.limiteSeg - (Date.now() - E.inicio) / 1000;
      el.querySelector("span").textContent = fmtTime(rest);
      el.classList.toggle("low", rest < 60);
      if (rest <= 0) { clearInterval(timerId); toast("¡Se acabó el tiempo!"); entregar(true); }
    }
    clearInterval(timerId);
    if (E.limiteSeg) timerId = setInterval(tick, 500);

    document.onkeydown = e => {
      if (current !== "examen" || !DATA.enCurso) return;
      if (e.target.tagName === "INPUT") return;
      const q = byId[E.preguntas[E.idx].id];
      const k = e.key.toLowerCase();
      if (q.tipo === "vf" && (k === "v" || k === "f")) { responder(k === "v" ? 0 : 1); return; }
      if (q.tipo === "mc" && ["1", "2", "3", "4", "a", "b", "c", "d"].includes(k)) {
        const pos = isNaN(+k) ? "abcd".indexOf(k) : +k - 1;
        if (E.preguntas[E.idx].orden[pos] !== undefined) responder(E.preguntas[E.idx].orden[pos]);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "Enter") { if (E.idx < total - 1) { E.idx++; save(); draw(); } else if (e.key === "Enter") entregar(false); }
      if (e.key === "ArrowLeft" && E.idx > 0) { E.idx--; save(); draw(); }
    };

    $("#finish").onclick = () => entregar(false);
    $("#abandon").onclick = () => { if (confirm("¿Descartar este examen? No se guardará la nota.")) { DATA.enCurso = null; save(); go("panel"); } };
    draw();
  }

  function entregar(auto) {
    const E = DATA.enCurso; if (!E) return;
    const pend = E.respuestas.filter(r => r === null).length;
    if (!auto && pend && !confirm(`Tienes ${pend} pregunta(s) sin responder; contarán como incorrectas. ¿Entregar de todos modos?`)) return;
    clearInterval(timerId);
    const det = E.preguntas.map((p, i) => {
      const q = byId[p.id], r = E.respuestas[i], ok = r === q.correcta;
      const s = DATA.stats[p.id] || { aciertos: 0, fallos: 0, ultimo: null };
      if (ok) s.aciertos++; else s.fallos++;
      s.ultimo = ok; DATA.stats[p.id] = s;
      return { id: p.id, orden: p.orden, r, ok };
    });
    const correctas = det.filter(d => d.ok).length;
    const intento = {
      fecha: Date.now(), titulo: E.titulo, modo: E.modo,
      duracion: Math.round((Date.now() - E.inicio) / 1000),
      n: det.length, correctas, nota: Math.round(correctas / det.length * 100), detalle: det
    };
    DATA.intentos.push(intento);
    DATA.enCurso = null;
    document.onkeydown = null;
    save();
    go("resultado", DATA.intentos.length - 1);
  }

  /* =================== VISTA: RESULTADO =================== */
  function viewResultado(idx) {
    idx = idx === undefined ? DATA.intentos.length - 1 : +idx;
    const it = DATA.intentos[idx];
    if (!it) { go("historial"); return; }
    setHeader("Resultado", `${it.titulo} · ${fmtDate(it.fecha)}`,
      `<button class="btn btn-ghost btn-sm" data-go="historial">${ico("history")}Historial</button>`);
    const aprobado = it.nota >= NOTA_APROBAR;
    const C = 2 * Math.PI * 72, off = C * (1 - it.nota / 100);
    const porTema = {};
    it.detalle.forEach(d => { const t = byId[d.id] && byId[d.id].tema; if (!t) return; porTema[t] = porTema[t] || { ok: 0, n: 0 }; porTema[t].n++; if (d.ok) porTema[t].ok++; });
    const fallas = it.detalle.filter(d => !d.ok).length;
    let filtro = "todas";

    $("#view").innerHTML = `
      <div class="card">
        <div class="result-hero">
          <div class="ring">
            <svg viewBox="0 0 170 170"><circle cx="85" cy="85" r="72" stroke="#e2e8f0" stroke-width="14" fill="none"/><circle cx="85" cy="85" r="72" stroke="${notaColor(it.nota)}" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset 1s"/></svg>
            <div class="ring-txt"><div><b style="color:${notaColor(it.nota)}">${it.nota}</b><span>de 100 puntos</span></div></div>
          </div>
          <div style="flex:1;min-width:240px">
            <div class="verdict ${aprobado ? "ok" : "bad"}">${it.nota >= 90 ? "¡Excelente! " : ""}${aprobado ? "Aprobado" : "Reprobado"}</div>
            <div class="muted">${aprobado ? "Vas por buen camino. Repasa los errores para asegurar la nota." : `Necesitas ${NOTA_APROBAR} puntos para aprobar. Repasa las preguntas falladas abajo.`}</div>
            <div class="kpis">
              <div><b style="color:var(--ok)">${it.correctas}</b><span>Correctas</span></div>
              <div><b style="color:var(--bad)">${fallas}</b><span>Incorrectas</span></div>
              <div><b>${it.n}</b><span>Preguntas</span></div>
              <div><b>${fmtTime(it.duracion)}</b><span>Tiempo</span></div>
            </div>
            <div class="row mt">
              ${fallas ? `<button class="btn btn-accent" id="retryFails">${ico("refresh")}Repetir las ${fallas} falladas</button>` : ""}
              <button class="btn btn-primary" data-go="nuevo">${ico("play")}Nuevo examen</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card mt">
        <h3>${ico("layers")}Resultado por tema</h3>
        <div class="grid g-2" style="gap:6px 30px">${Object.entries(porTema).map(([k, s]) => {
          const pct = Math.round(s.ok / s.n * 100);
          return `<div class="bar-row"><div class="bar-top"><b>${TEMAS[k].nombre}</b><span class="muted">${s.ok}/${s.n} · ${pct}%</span></div><div class="bar"><span style="width:${pct}%;background:${TEMAS[k].color}"></span></div></div>`;
        }).join("")}</div>
      </div>

      <div class="card mt">
        <h3>${ico("eye")}Revisión con respuestas</h3>
        <div class="tabs" id="rtabs">
          <button data-f="todas" class="on">Todas (${it.n})</button>
          <button data-f="mal">Incorrectas (${fallas})</button>
          <button data-f="bien">Correctas (${it.correctas})</button>
        </div>
        <div id="rlist"></div>
      </div>`;

    const drawList = () => {
      const list = it.detalle.map((d, i) => ({ ...d, i })).filter(d => filtro === "todas" || (filtro === "mal" ? !d.ok : d.ok));
      $("#rlist").innerHTML = list.length ? list.map(d => {
        const q = byId[d.id]; if (!q) return "";
        return `<div class="review-item ${d.ok ? "r" : "w"}">
          <div class="row"><span class="q-num">#${d.i + 1}</span><span class="pill ${d.ok ? "pill-ok" : "pill-bad"}">${d.ok ? "Correcta" : "Incorrecta"}</span><span class="pill"><span class="dot" style="background:${TEMAS[q.tema].color}"></span>${TEMAS[q.tema].nombre}</span></div>
          <div class="rq">${esc(q.pregunta)}</div>
          ${!d.ok ? `<div class="ra" style="color:var(--bad)">${ico("x")}<span>Tu respuesta: ${d.r === null ? "<i>sin responder</i>" : esc(q.opciones[d.r])}</span></div>` : ""}
          <div class="ra" style="color:var(--ok)">${ico("check")}<span><b>${esc(q.opciones[q.correcta])}</b></span></div>
          <div class="rx">${esc(q.explicacion)} <span class="muted">— ${esc(q.fuente)}</span></div>
        </div>`;
      }).join("") : `<div class="empty">${ico("check")}Nada que mostrar aquí.</div>`;
    };
    $$("#rtabs button").forEach(b => b.onclick = () => { filtro = b.dataset.f; $$("#rtabs button").forEach(x => x.classList.toggle("on", x === b)); drawList(); });
    drawList();
    const rf = $("#retryFails");
    if (rf) rf.onclick = () => {
      const ids = new Set(it.detalle.filter(d => !d.ok).map(d => d.id));
      if (DATA.enCurso && !confirm("Tienes un examen sin terminar. ¿Descartarlo?")) return;
      const sel = shuffle(BANCO.filter(q => ids.has(q.id)));
      DATA.enCurso = { titulo: "Repaso de errores", modo: "practica", inicio: Date.now(), limiteSeg: null, preguntas: sel.map(q => ({ id: q.id, orden: q.tipo === "vf" ? [0, 1] : shuffle(q.opciones.map((_, i) => i)) })), respuestas: sel.map(() => null), idx: 0 };
      save(); go("examen");
    };
  }

  /* =================== VISTA: BANCO =================== */
  function viewBanco() {
    setHeader("Banco de preguntas", `${BANCO.length} preguntas con su respuesta y explicación`);
    let q = "", tema = "", tipo = "", mostrar = true, soloEx = false;
    $("#view").innerHTML = `
      <div class="card">
        <div class="row">
          <div class="search">${ico("search")}<input id="bq" placeholder="Buscar: inflación, Keynes, plusvalía..."></div>
          <select class="sel" id="bt"><option value="">Todos los temas</option>${Object.entries(TEMAS).map(([k, t]) => `<option value="${k}">${t.nombre}</option>`).join("")}</select>
          <select class="sel" id="bty"><option value="">Todos los tipos</option><option value="mc">Opción múltiple</option><option value="vf">Verdadero / Falso</option></select>
        </div>
        <div class="row" style="margin-top:12px">
          <div class="toggle on" id="bshow"><span class="sw"></span><b>Mostrar respuestas</b></div>
          <div class="toggle" id="bex" style="margin-left:14px"><span class="sw"></span><b>Solo del parcial</b></div>
          <div class="spacer"></div><span class="muted" id="bcount"></span>
        </div>
      </div>
      <div class="mt" id="blist"></div>`;
    const draw = () => {
      const qq = q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const list = BANCO.filter(x => (!tema || x.tema === tema) && (!tipo || x.tipo === tipo) && (!soloEx || x.ex) &&
        (!qq || norm(x.pregunta + " " + x.opciones.join(" ") + " " + x.explicacion).includes(qq)));
      $("#bcount").textContent = `${list.length} resultado(s)`;
      $("#blist").className = "mt " + (mostrar ? "" : "hidden-ans");
      $("#blist").innerHTML = list.length ? list.map(x => {
        const s = DATA.stats[x.id];
        return `<div class="bank-item">
          <div class="row"><span class="q-num">#${x.id}</span><span class="pill"><span class="dot" style="background:${TEMAS[x.tema].color}"></span>${TEMAS[x.tema].nombre}</span><span class="pill">${x.tipo === "vf" ? "V/F" : "Opción múltiple"}</span>${x.ex ? `<span class="pill pill-ex">Parcial</span>` : ""}${s ? `<span class="pill ${s.ultimo ? "pill-ok" : "pill-bad"}">${s.aciertos}✓ ${s.fallos}✗</span>` : ""}</div>
          <div class="bq">${esc(x.pregunta)}</div>
          <ul class="bopts">${x.opciones.map((o, i) => `<li class="${i === x.correcta ? "c" : ""}">${esc(o)}</li>`).join("")}</ul>
          <div class="bx">${esc(x.explicacion)} <span class="muted">— ${esc(x.fuente)}</span></div>
        </div>`;
      }).join("") : `<div class="card empty">${ico("search")}Sin resultados.</div>`;
    };
    $("#bq").oninput = e => { q = e.target.value; draw(); };
    $("#bt").onchange = e => { tema = e.target.value; draw(); };
    $("#bty").onchange = e => { tipo = e.target.value; draw(); };
    $("#bshow").onclick = e => { mostrar = !mostrar; e.currentTarget.classList.toggle("on", mostrar); draw(); };
    $("#bex").onclick = e => { soloEx = !soloEx; e.currentTarget.classList.toggle("on", soloEx); draw(); };
    draw();
  }

  /* =================== VISTA: TARJETAS =================== */
  function viewTarjetas() {
    setHeader("Tarjetas de repaso", "Lee la pregunta, piensa la respuesta y voltea la tarjeta");
    let tema = "", deck = [], i = 0, flip = false;
    const build = () => { deck = shuffle(BANCO.filter(x => !tema || x.tema === tema)); i = 0; flip = false; };
    build();
    $("#view").innerHTML = `
      <div class="row" style="justify-content:center;margin-bottom:18px">
        <select class="sel" id="ft"><option value="">Todos los temas</option>${Object.entries(TEMAS).map(([k, t]) => `<option value="${k}">${t.nombre}</option>`).join("")}</select>
        <button class="btn btn-ghost" id="fs">${ico("shuffle")}Mezclar</button>
      </div>
      <div class="flash-wrap"><div class="flash" id="fc"></div></div>
      <div class="row" style="justify-content:center;margin-top:20px">
        <button class="btn btn-ghost" id="fp">${ico("arrowL")}Anterior</button>
        <span class="muted" id="fn" style="min-width:90px;text-align:center;font-weight:600"></span>
        <button class="btn btn-primary" id="fnx">Siguiente${ico("arrowR")}</button>
      </div>
      <p class="kbd-hint"><kbd>Espacio</kbd> voltear · <kbd>←</kbd> <kbd>→</kbd> navegar</p>`;
    const draw = () => {
      const x = deck[i];
      const fc = $("#fc");
      fc.classList.toggle("flip", flip);
      fc.innerHTML = `
        <div class="face front">
          <div class="row"><span class="pill"><span class="dot" style="background:${TEMAS[x.tema].color}"></span>${TEMAS[x.tema].nombre}</span>${x.ex ? `<span class="pill pill-ex">Parcial</span>` : ""}</div>
          <div class="q-text">${esc(x.pregunta)}</div>
          <div class="hint">Toca para ver la respuesta</div>
        </div>
        <div class="face back">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;opacity:.7;margin-bottom:8px">Respuesta</div>
          <div class="ans">${esc(x.opciones[x.correcta])}</div>
          <p>${esc(x.explicacion)}</p>
          <div class="hint">${esc(x.fuente)}</div>
        </div>`;
      $("#fn").textContent = `${i + 1} / ${deck.length}`;
    };
    $("#fc").onclick = () => { flip = !flip; $("#fc").classList.toggle("flip", flip); };
    $("#fnx").onclick = () => { i = (i + 1) % deck.length; flip = false; draw(); };
    $("#fp").onclick = () => { i = (i - 1 + deck.length) % deck.length; flip = false; draw(); };
    $("#fs").onclick = () => { build(); draw(); };
    $("#ft").onchange = e => { tema = e.target.value; build(); draw(); };
    document.onkeydown = e => {
      if (current !== "tarjetas") return;
      if (e.key === " ") { e.preventDefault(); $("#fc").click(); }
      if (e.key === "ArrowRight") $("#fnx").click();
      if (e.key === "ArrowLeft") $("#fp").click();
    };
    draw();
  }

  /* =================== VISTA: PARCIAL RESUELTO =================== */
  function fppSVG() {
    const pts = [[0, 300, "A"], [100, 275, "B"], [200, 210, "C"], [300, 120, "D"], [400, 0, "E"]];
    const W = 520, H = 360, pl = 60, pb = 50, pt = 20, pr = 30;
    const x = v => pl + v * (W - pl - pr) / 400, y = v => H - pb - v * (H - pb - pt) / 300;
    let d = "M" + pts.map(p => `${x(p[0])},${y(p[1])}`).join(" L");
    let g = "";
    [0, 100, 200, 300, 400].forEach(v => g += `<line x1="${x(v)}" x2="${x(v)}" y1="${y(0)}" y2="${y(300)}" stroke="#f1f5f9"/><text x="${x(v)}" y="${y(0) + 18}" font-size="11" fill="#64748b" text-anchor="middle">${v}</text>`);
    [0, 100, 200, 300].forEach(v => g += `<line x1="${x(0)}" x2="${x(400)}" y1="${y(v)}" y2="${y(v)}" stroke="#f1f5f9"/><text x="${x(0) - 8}" y="${y(v) + 4}" font-size="11" fill="#64748b" text-anchor="end">${v}</text>`);
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:520px;height:auto;margin:auto">
      ${g}
      <path d="${d} L${x(0)},${y(0)} Z" fill="#059669" opacity=".08"/>
      <path d="${d}" fill="none" stroke="#059669" stroke-width="3"/>
      <line x1="${x(0)}" y1="${y(0)}" x2="${x(410)}" y2="${y(0)}" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="${x(0)}" y1="${y(0)}" x2="${x(0)}" y2="${y(310)}" stroke="#0f172a" stroke-width="1.5"/>
      ${pts.map(p => `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="5" fill="#059669"/><text x="${x(p[0]) + 8}" y="${y(p[1]) - 8}" font-size="13" font-weight="700" fill="#065f46">${p[2]}</text>`).join("")}
      <circle cx="${x(150)}" cy="${y(130)}" r="6" fill="#d97706"/><text x="${x(150) + 9}" y="${y(130) + 4}" font-size="12" font-weight="700" fill="#b45309">U (ineficiente)</text>
      <circle cx="${x(330)}" cy="${y(220)}" r="6" fill="#dc2626"/><text x="${x(330) + 9}" y="${y(220) + 4}" font-size="12" font-weight="700" fill="#dc2626">X (inalcanzable)</text>
      <text x="${(x(0) + x(400)) / 2}" y="${H - 8}" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">Entretenimiento (unidades)</text>
      <text x="16" y="${(y(0) + y(300)) / 2}" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600" transform="rotate(-90 16 ${(y(0) + y(300)) / 2})">Alimentos (unidades)</text>
    </svg>`;
  }
  function viewResuelto() {
    setHeader("1er Parcial resuelto", "Economía General · Escuela de Vacaciones, junio 2026");
    const s1 = [
      ["Economía", "Ciencia social que estudia cómo las personas, las empresas y los gobiernos administran recursos escasos para producir, distribuir y consumir bienes y servicios que satisfacen necesidades humanas."],
      ["Inflación", "Aumento generalizado y sostenido de los precios de los bienes y servicios de una economía durante un periodo de tiempo; el dinero pierde poder adquisitivo."],
      ["Deflación", "Bajada generalizada y prolongada del nivel de precios de bienes y servicios; es lo contrario de la inflación. Es peligrosa porque la gente posterga sus compras (espiral deflacionaria)."],
      ["Ciclo económico", "Fluctuaciones recurrentes de la actividad económica general (PIB, empleo, producción), con fases alternas de expansión y contracción a lo largo de una serie de años."],
      ["Escasez", "Situación en la que los recursos son limitados frente a necesidades humanas ilimitadas; obliga a elegir qué producir, cómo y para quién."],
      ["Costo de oportunidad", "Valor de la mejor alternativa a la que se renuncia al tomar una decisión."],
      ["Mercado", "Conjunto de mecanismos mediante los cuales los compradores y vendedores de un bien o servicio están en contacto para comerciarlo."],
      ["Precio natural", "Precio a largo plazo, determinado objetivamente por la cantidad de trabajo incorporado en la mercancía, más las tasas normales de ganancia del capital y la renta de la tierra."],
      ["¿Qué era lo más importante en la Edad Media para evaluar el comercio?", "La moral (ética cristiana): todo se revisaba bajo la lupa de la moral; el comercio debía respetar el «precio justo» de Tomás de Aquino, sin engaño ni usura."],
      ["Usura", "Cobro de intereses (especialmente excesivos) por prestar dinero. Fue criticada por Aristóteles y condenada por la escolástica medieval."]
    ];
    const s2 = [
      ["En la Edad Media la escolástica consideraba la usura como un impulsor sano de la actividad económica.", "F", "La escolástica condenaba la usura."],
      ["Los ciclos económicos son previsibles y evitables.", "F", "Son recurrentes pero no periódicos ni predecibles."],
      ["La inflación solo tiene un origen y es monetario.", "F", "Causas: exceso de demanda, costos de producción y emisión monetaria."],
      ["Decretar precios fijos es una acción de economía positiva.", "F", "Es economía normativa (lo que debería ser)."],
      ["La mano invisible corrige las deficiencias del mercado.", "V", "Es la tesis de Adam Smith: el interés propio autorregula el mercado."],
      ["La mano invisible tiene un tiempo concreto en corregir las deficiencias del mercado.", "F", "No hay un plazo definido."],
      ["La mano invisible corrige de inmediato las deficiencias del mercado.", "F", "El ajuste no es inmediato."],
      ["Las crisis económicas son previsibles y no pueden ser importadas.", "F", "No son previsibles y se contagian entre países (efecto ola)."],
      ["Según David Ricardo un país siempre puede sacar provecho del comercio.", "V", "Ventaja comparativa: beneficia a todos, incluso a los menos desarrollados."],
      ["La plusvalía es la porción que el empresario quita al trabajador, lo enajena de ello.", "V", "Trabajo no pagado del que el obrero queda alienado (Marx)."],
      ["Elinor Ostrom luchaba por el respeto de los intereses de los pueblos originarios.", "F", "Su aporte: las comunidades pueden gestionar bienes comunes."],
      ["Keynes pedía la no intervención de los gobiernos en los problemas económicos.", "F", "Pedía intervención con gasto público."],
      ["Keynes se oponía a la mano invisible.", "V", "El mercado no garantiza solo el pleno empleo."],
      ["La inflación se produce cuando hay una mala producción de mangos y sube su precio.", "F", "Un solo producto no es inflación (debe ser generalizado)."],
      ["Una inflación moderada puede considerarse buena para la economía.", "V", "Estimula consumo e inversión y evita la deflación."]
    ];
    $("#view").innerHTML = `
      <div class="card solved">
        <h3>${ico("edit")}Serie I · Definiciones (30 pts)</h3>
        ${s1.map((x, i) => `<div class="sol"><b class="n">${i + 1}.</b><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join("")}
      </div>

      <div class="card solved mt">
        <h3>${ico("check2")}Serie II · Falso o verdadero (15 pts)</h3>
        <div style="overflow-x:auto"><table>
          <thead><tr><th>No.</th><th>Enunciado</th><th>Resp.</th><th>Por qué</th></tr></thead>
          <tbody>${s2.map((x, i) => `<tr><td><b>${i + 1}</b></td><td>${esc(x[0])}</td><td><span class="vf-badge ${x[1].toLowerCase()}">${x[1]}</span></td><td class="muted">${esc(x[2])}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>

      <div class="card solved mt">
        <h3>${ico("layers")}Serie III · Preguntas de desarrollo (25 pts)</h3>

        <h4>1. ¿Cuáles son las fases de un ciclo económico?</h4>
        <div class="sol"><ul>
          <li><b>Recuperación:</b> después de la crisis, la economía se estabiliza y crece levemente.</li>
          <li><b>Expansión:</b> el crecimiento se acelera; más producción, empleo y optimismo.</li>
          <li><b>Auge o pico:</b> punto máximo del ciclo; aparecen presiones inflacionarias.</li>
          <li><b>Recesión:</b> la actividad disminuye, sube el desempleo y baja la confianza.</li>
          <li><b>Depresión o crisis:</b> punto más bajo; caída drástica y prolongada, alto desempleo y menor consumo.</li>
        </ul></div>

        <h4>2. Gráfica de la Frontera de Posibilidades de Producción</h4>
        <div class="sol">
          ${fppSVG()}
          <p>Curva cóncava con los datos de la clase (A 0/300, B 100/275, C 200/210, D 300/120, E 400/0). Los puntos <b>sobre</b> la curva son eficientes; un punto <b>dentro</b> (U) indica recursos ociosos; un punto <b>fuera</b> (X) es inalcanzable con los recursos y la tecnología actuales. El costo de oportunidad es creciente: 25, 65, 90 y 120 unidades de alimentos por cada 100 de entretenimiento.</p>
        </div>

        <h4>3. Factores de la producción</h4>
        <div class="sol"><ul>
          <li><b>Recursos naturales (tierra):</b> la tierra y todo lo que produce o genera.</li>
          <li><b>Trabajo:</b> el esfuerzo humano.</li>
          <li><b>Capital físico:</b> todo lo generado por el ser humano (máquinas, herramientas, edificios).</li>
          <li><b>Tecnología:</b> define cómo se combinan la tierra, el trabajo y el capital.</li>
          <li><b>Iniciativa empresarial:</b> esfuerzo para coordinar la producción y la venta de bienes o servicios.</li>
        </ul></div>

        <h4>4. Precio natural y precio de mercado</h4>
        <div class="sol"><div class="compare">
          <div class="k"><b>Precio natural</b><br>Precio a <b>largo plazo</b>. Se determina por el trabajo incorporado en la mercancía (horas necesarias) más la ganancia normal del capital y la renta de la tierra. Es el «centro de gravedad».</div>
          <div class="l"><b>Precio de mercado</b><br>Precio a <b>corto plazo</b> al que realmente se venden los productos. Sube o baja alrededor del precio natural según la oferta y la demanda inmediatas.</div>
        </div></div>

        <h4>5. Diferencias entre keynesianismo y pensamiento libertario</h4>
        <div class="sol"><div class="compare">
          <div class="k"><b>Keynesianismo</b><ul>
            <li>El mercado no se autorregula; no garantiza el pleno empleo.</li>
            <li>El Estado debe intervenir con gasto público, aun con déficit.</li>
            <li>Políticas contracíclicas y efecto multiplicador.</li>
            <li>Motor: la demanda agregada (consumo + inversión + gasto público).</li>
            <li>Ejemplo: el New Deal.</li>
          </ul></div>
          <div class="l"><b>Pensamiento libertario</b><ul>
            <li>Nadie (ni el Estado) puede usar la fuerza contra otro o sus bienes.</li>
            <li>El Estado es inmoral; los impuestos son un robo.</li>
            <li>Minarquismo: Estado solo para justicia, policía y ejército.</li>
            <li>Anarcocapitalismo: el Estado debe desaparecer.</li>
            <li>Antisistema: rechaza bancos centrales y regulaciones.</li>
          </ul></div>
        </div></div>
      </div>

      <div class="row mt" style="justify-content:center">
        <button class="btn btn-primary btn-lg" id="practEx">${ico("play")}Practicar las preguntas del parcial</button>
      </div>`;
    $("#practEx").onclick = () => iniciarExamen({ ...DATA.config, cantidad: 125, temas: Object.keys(TEMAS), tipo: "todas", modo: "practica", tiempo: false, soloEx: true, soloFalladas: false }, "Preguntas del 1er parcial");
  }

  /* =================== VISTA: HISTORIAL =================== */
  function viewHistorial() {
    setHeader("Historial", "Tus exámenes guardados en este navegador",
      `<button class="btn btn-ghost btn-sm" id="exp">${ico("download")}Exportar respaldo</button><button class="btn btn-ghost btn-sm" id="imp">${ico("upload")}Importar</button><button class="btn btn-danger btn-sm" id="rst">${ico("trash")}Borrar todo</button>`);
    const I = DATA.intentos.map((it, i) => ({ it, i })).reverse();
    $("#view").innerHTML = `
      <div class="card">
        ${I.length ? `<div style="overflow-x:auto"><table class="hist">
          <thead><tr><th>Fecha</th><th>Examen</th><th>Modo</th><th>Correctas</th><th>Tiempo</th><th>Nota</th><th></th></tr></thead>
          <tbody>${I.map(({ it, i }) => `<tr>
            <td>${fmtDate(it.fecha)}</td>
            <td><b>${esc(it.titulo)}</b></td>
            <td><span class="pill">${it.modo === "practica" ? "Práctica" : "Examen"}</span></td>
            <td>${it.correctas}/${it.n}</td>
            <td>${fmtTime(it.duracion)}</td>
            <td><b style="color:${notaColor(it.nota)};font-size:17px">${it.nota}</b></td>
            <td style="text-align:right;white-space:nowrap"><button class="btn btn-ghost btn-sm" data-go="resultado" data-arg="${i}">${ico("eye")}Ver</button> <button class="btn btn-danger btn-sm" data-del="${i}" title="Eliminar">${ico("trash")}</button></td>
          </tr>`).join("")}</tbody></table></div>`
        : `<div class="empty">${ico("history")}Todavía no hay exámenes guardados.<div class="mt"><button class="btn btn-primary" data-go="nuevo">${ico("play")}Hacer mi primer examen</button></div></div>`}
      </div>
      <div class="card mt">
        <h3>${ico("download")}Respaldo en archivo</h3>
        <p class="muted" style="margin:0">Tu progreso se guarda automáticamente en Chrome. Si limpias el navegador o cambias de computadora, usa <b>Exportar respaldo</b> para descargar un archivo <code>.json</code> y luego <b>Importar</b> para recuperarlo.</p>
      </div>`;
    $$("[data-del]").forEach(b => b.onclick = () => { if (confirm("¿Eliminar este examen del historial?")) { DATA.intentos.splice(+b.dataset.del, 1); save(); viewHistorial(); toast("Examen eliminado"); } });
    $("#exp").onclick = exportar;
    $("#imp").onclick = () => $("#import-file").click();
    $("#rst").onclick = () => {
      if (confirm("¿Borrar TODO el historial y estadísticas? Esta acción no se puede deshacer (exporta un respaldo antes).")) {
        const cfg = DATA.config; DATA = defaultData(); DATA.config = cfg; save(); go("historial"); toast("Datos borrados");
      }
    };
  }

  function exportar() {
    const blob = new Blob([JSON.stringify(DATA, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `econoprep_respaldo_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Respaldo descargado");
  }
  $("#import-file").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || !Array.isArray(d.intentos) || typeof d.stats !== "object") throw 0;
        if (!confirm(`El respaldo tiene ${d.intentos.length} examen(es). ¿Reemplazar tus datos actuales con este respaldo?`)) return;
        DATA = Object.assign(defaultData(), d);
        DATA.config = Object.assign(defaultData().config, d.config || {});
        save(); go("historial"); toast("Respaldo importado");
      } catch (err) { toast("Archivo no válido"); }
      e.target.value = "";
    };
    rd.readAsText(f);
  });

  /* ---------- Inicio ---------- */
  load();
  go("panel");
})();
