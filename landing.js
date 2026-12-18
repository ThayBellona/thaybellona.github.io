/* ThayOS 98 · landing — monta as seções a partir de content.js e dá vida às janelas. */

const P = PORTFOLIO;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t = "") =>
  String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isPlaceholder = (u) => !u || /^\[.*\]$/.test(u.trim());
const linkBtn = (url, label) =>
  isPlaceholder(url) ? "" : `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Janela Win98 gerada por JS (para listas vindas do content.js) */
function win({ title, icon, body, status, plain, cls = "" }) {
  return `
  <div class="win reveal ${cls}" data-win>
    <div class="tb"><span class="ico">${ICONS[icon]}</span><span class="t">${esc(title)}</span>
      <button data-min aria-label="Minimizar">_</button><button data-max aria-label="Maximizar">□</button><button data-close aria-label="Fechar">✕</button></div>
    <div class="body ${plain ? "plain" : ""}">${body}</div>
    ${status ? `<div class="status"><div>${status}</div><div>ThayOS 98</div></div>` : ""}
  </div>`;
}

/* Janela com abas (tab control do Win98) */
let tabSeq = 0;
function tabbedWin({ title, icon, tabs }) {
  const id = "tw" + tabSeq++;
  return `
  <div class="win reveal tabbed" data-win>
    <div class="tb"><span class="ico">${ICONS[icon]}</span><span class="t">${esc(title)}</span>
      <button data-min aria-label="Minimizar">_</button><button data-max aria-label="Maximizar">□</button><button data-close aria-label="Fechar">✕</button></div>
    <div class="body plain">
      <div class="tabs" role="tablist">${tabs
        .map((t, i) => `<button role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(t.label)}</button>`)
        .join("")}</div>
      ${tabs
        .map((t, i) => `<div class="tab-panel" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" ${i ? "hidden" : ""}>${t.html}</div>`)
        .join("")}
    </div>
  </div>`;
}

function bindTabs(root, onShow) {
  const tabs = $$("[role=tab]", root);
  const show = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (onShow) onShow(tab);
  };
  tabs.forEach((t, i) => {
    t.onclick = () => show(t);
    t.onkeydown = (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); show(n); }
    };
  });
  return show;
}

/* ---------------- conteúdo ---------------- */
function render() {
  $$("[data-icon]").forEach((el) => (el.innerHTML = ICONS[el.dataset.icon] || ""));

  $("#sobre-txt").innerHTML =
    `<p><b>${esc(P.nome)}</b> · ${esc(P.pronomes)}${P.local ? " · " + esc(P.local) : ""}</p>` +
    P.sobre.map((t) => `<p>${esc(t)}</p>`).join("");

  $("#sys-props").innerHTML = `
    <div class="props"><span class="pc">${ICONS.computer}</span>
      <div><b>${esc(P.sistema)}</b>Usuária: ${esc(P.nome)}<br>${esc(P.titulo)}<br><br>
      <b>Formação</b>${esc(P.formacao)}</div></div>`;

  $("#cursos").innerHTML = `<ul>${P.cursos.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;

  // Tabby
  const tabby = P.projetos.find((p) => p.destaque);
  $("#tabby-feat").innerHTML = (tabby.recursos || []).map((r) => `<li>${esc(r)}</li>`).join("");
  const tabbyLinks =
    linkBtn(tabby.demo, "🧩 Instalar no Chrome") + linkBtn(tabby.site, "🌐 Página da Tabby") + linkBtn(tabby.codigo, "Código");
  $("#tabby-links").innerHTML = tabbyLinks;
  $("#tabby-top-links").innerHTML = tabbyLinks;

  // outros projetos, numa janela com abas
  $("#proj-list").innerHTML = tabbedWin({
    title: "C:\\Meus Projetos",
    icon: "folder",
    tabs: P.projetos
      .filter((p) => !p.destaque)
      .map((p) => ({
        label: p.nome,
        html: `<h3>${esc(p.nome)}</h3><p>${esc(p.descricao)}</p>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <div class="btns">${linkBtn(p.demo, "Ver online")}${linkBtn(p.site, "Página")}${linkBtn(p.codigo, "Código")}</div>`,
      })),
  });

  // carreira
  $("#timeline").innerHTML = P.experiencia
    .map((x) =>
      win({
        title: x.onde,
        icon: "briefcase",
        body: `<h3 style="margin:0 0 4px">${esc(x.cargo)}</h3>
          <div class="meta">${esc(x.onde)}${x.periodo ? " · " + esc(x.periodo) : ""}</div>
          <p style="margin:0">${esc(x.descricao)}</p>`,
      })
    )
    .join("");

  // artigos, numa janela com abas
  $("#art-list").innerHTML = tabbedWin({
    title: "C:\\Artigos",
    icon: "book",
    tabs: P.artigos.map((a) => ({
      label: a.aba || a.titulo,
      html: `<div class="paper art">
          <h3>${esc(a.titulo)}</h3>
          <div class="meta">${esc(a.onde)} · ${esc(a.ano)}</div>
          ${a.autores ? `<div class="authors">${esc(a.autores)}</div>` : ""}
          <p>${esc(a.resumo)}</p>
        </div>
        <div class="btns">${linkBtn(a.link, "📄 Ler artigo (DOI)")}</div>`,
    })),
  });

  // habilidades em árvore
  const grpIcon = { "Business Intelligence": "chart", Linguagens: "doc", Web: "globe", Design: "notepad", Hardware: "computer" };
  $("#tree").innerHTML =
    `<details open><summary>${ICONS.computer} ${esc(P.nome.split(" ")[0].toUpperCase())}-PC</summary><ul style="display:block">` +
    Object.entries(P.habilidades)
      .map(
        ([g, items], i) => `<li style="display:block"><details ${i < 2 ? "open" : ""}><summary>${ICONS[grpIcon[g] || "folder"]} ${esc(g)}</summary>
          <ul>${items.map((h) => `<li class="${h.includes("★") ? "star" : ""}">${ICONS.gear} ${esc(h)}</li>`).join("")}</ul></details></li>`
      )
      .join("") +
    `</ul></details>`;

  $("#trophies").innerHTML = P.conquistas.map((c) => `<div class="trophy">${ICONS.trophy}<span>${esc(c)}</span></div>`).join("");

  $("#contacts").innerHTML = P.contatos.map((c) => linkBtn(c.url, c.rotulo)).join("");
  $("#year").textContent = new Date().getFullYear();
}

/* ---------------- janelas ---------------- */
function setupWindows() {
  let topZ = 20;
  const focus = (w) => {
    $$("[data-win]").forEach((o) => o.classList.toggle("inactive", o !== w));
    w.style.zIndex = ++topZ;
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".tb button");
    if (!btn) return;
    const w = btn.closest("[data-win]");
    if (btn.hasAttribute("data-min")) w.classList.toggle("min");
    if (btn.hasAttribute("data-max")) {
      w.classList.toggle("max");
      document.body.style.overflow = w.classList.contains("max") ? "hidden" : "";
    }
    if (btn.hasAttribute("data-close") && w.hasAttribute("data-dialog")) { w.hidden = true; return; }
    if (btn.hasAttribute("data-close")) {
      if (w.classList.contains("max")) { w.classList.remove("max"); document.body.style.overflow = ""; }
      w.classList.add("closed");
      const title = $(".t", w).textContent;
      const ico = $(".tb .ico", w).innerHTML;
      const r = document.createElement("button");
      r.className = "reopen";
      r.innerHTML = `${ico}<span>${esc(title)}</span>`;
      r.title = "Clique para abrir de novo";
      r.onclick = () => { w.classList.remove("closed"); r.remove(); focus(w); };
      w.after(r);
      r.focus();
    }
  });

  $$("[data-win]").forEach((w) => {
    w.addEventListener("pointerdown", () => focus(w));
    const tb = $(".tb", w);
    tb.addEventListener("dblclick", (e) => {
      if (e.target.closest("button")) return;
      w.style.transform = ""; // duplo clique devolve a janela pro lugar
    });
    // arrastar livremente (só desloca; o layout continua no lugar)
    tb.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || w.classList.contains("max") || innerWidth < 700) return;
      const m = /translate\((-?[\d.]+)px, (-?[\d.]+)px\)/.exec(w.style.transform) || [0, 0, 0];
      const ox = +m[1], oy = +m[2], sx = e.clientX, sy = e.clientY;
      tb.setPointerCapture(e.pointerId);
      w.classList.add("dragging");
      const move = (ev) => (w.style.transform = `translate(${ox + ev.clientX - sx}px, ${oy + ev.clientY - sy}px)`);
      const up = () => {
        w.classList.remove("dragging");
        tb.removeEventListener("pointermove", move);
        tb.removeEventListener("pointerup", up);
      };
      tb.addEventListener("pointermove", move);
      tb.addEventListener("pointerup", up);
    });
  });

  // abrir ao rolar
  if (reduced || !("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (ents) => ents.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }
}

/* ---------------- texto digitando ---------------- */
function typer() {
  const roles = ["analista de dados", "especialista em Power BI", "desenvolvedora web", "designer gráfica", "pesquisadora", "criadora da Tabby 🐱"];
  const el = $("#typer");
  let r = 0, i = 0, del = false;
  (function tick() {
    const w = roles[r];
    el.textContent = w.slice(0, i);
    if (!del && i++ === w.length) { del = true; return setTimeout(tick, 1400); }
    if (del && i-- === 0) { del = false; r = (r + 1) % roles.length; i = 0; }
    setTimeout(tick, del ? 35 : 75);
  })();
}

/* ---------------- demo da Tabby ---------------- */
const DEMO = {
  meses: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago"],
  baixados: [1480, 1620, 1710, 1555, 1790, 1688, 1802, 1470],
  unidades: [
    ["1ª Vara Cível", 812, 845],
    ["2ª Vara Cível", 760, 701],
    ["Vara de Família", 655, 690],
    ["Juizado Especial", 1204, 1310],
    ["Vara Criminal", 540, 512],
  ],
};

function setupTabby() {
  const max = Math.max(...DEMO.baixados);
  $("#bars").innerHTML = DEMO.baixados
    .map((v, i) => `<i style="height:${(v / max) * 100}%" data-m="${DEMO.meses[i]}" title="${DEMO.meses[i]}: ${v}"></i>`)
    .join("");
  $("#rep-table").innerHTML =
    `<tr><th>Unidade</th><th>Novos</th><th>Baixados</th></tr>` +
    DEMO.unidades.map((u) => `<tr><td>${u[0]}</td><td>${u[1]}</td><td>${u[2]}</td></tr>`).join("");

  const tables = [
    { nome: "Produtividade por unidade", tipo: "Tabela", linhas: 5, v: "v5",
      cols: ["Unidade", "Novos", "Baixados"], rows: DEMO.unidades },
    { nome: "Baixados por mês", tipo: "Gráfico", linhas: 8, v: "v4",
      cols: ["Mês", "Baixados"], rows: DEMO.meses.map((m, i) => [m, DEMO.baixados[i]]) },
    { nome: "Cartões (3)", tipo: "Cartão", linhas: 3, v: "v1",
      cols: ["Indicador", "Valor"], rows: [["Casos novos", 12480], ["Casos baixados", 13115], ["Taxa de congestionamento", 0.582]] },
  ];
  let found = false;
  const status = (t) => ($("#tabby-status").textContent = t);

  // abas
  const tabEls = $$(".tabby-win [role=tab]");
  tabEls.forEach((t) => t.setAttribute("aria-controls", t.dataset.tab));
  const showTab = bindTabs($(".tabby-win"), (t) => { if (t.dataset.tab === "t-exportar") preview(); });
  const show = (id) => showTab(tabEls.find((t) => t.dataset.tab === id));

  $("#scan").onclick = () => {
    const bar = $("#scan-prog"), fill = $("i", bar), list = $("#found");
    list.innerHTML = "";
    bar.hidden = false;
    status("Procurando visuais…");
    let p = 0;
    const t = setInterval(() => {
      p += 9 + Math.random() * 14;
      fill.style.width = Math.min(p, 100) + "%";
      if (p < 100) return;
      clearInterval(t);
      setTimeout(() => {
        bar.hidden = true;
        found = true;
        list.innerHTML = tables
          .map((tb, i) => `<li style="animation-delay:${i * 0.12}s"><input type="checkbox" checked aria-label="Selecionar ${tb.nome}">
            <span>${tb.nome}<br><small>${tb.tipo} · ${tb.linhas} linhas</small></span>
            <button class="btn where" data-v="${tb.v}">📍 Onde está?</button></li>`)
          .join("");
        status(`${tables.length} tabelas encontradas! 😺`);
        $$(".where", list).forEach((b) => (b.onclick = () => {
          const el = $(`[data-visual="${b.dataset.v}"]`);
          el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        }));
      }, 200);
    }, 110);
  };

  const fmt = () => $("input[name=fmt]:checked").value;
  function build(f) {
    const tb = tables[0];
    if (f === "csv") return [tb.cols.join(";"), ...tb.rows.map((r) => r.join(";"))].join("\n");
    if (f === "json") return JSON.stringify(tb.rows.map((r) => Object.fromEntries(tb.cols.map((c, i) => [c, r[i]]))), null, 2);
    return `<table>\n  <tr>${tb.cols.map((c) => `<th>${c}</th>`).join("")}</tr>\n` +
      tb.rows.map((r) => `  <tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n") + "\n</table>";
  }
  function preview() {
    $("#preview").textContent = found ? build(fmt()) : 'Procure as tabelas primeiro na aba "Extrair" 😺';
  }
  $$("input[name=fmt]").forEach((r) => (r.onchange = preview));
  $("#dl").onclick = () => {
    if (!found) { show("t-extrair"); status("Primeiro clique em Procurar tabelas!"); return; }
    const f = fmt();
    const blob = new Blob([build(f)], { type: f === "json" ? "application/json" : f === "html" ? "text/html" : "text/csv" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `produtividade-exemplo.${f}` });
    a.click();
    URL.revokeObjectURL(a.href);
    status(`Baixado em ${f.toUpperCase()}! (dados fictícios)`);
  };
}

/* ---------------- barra de tarefas ---------------- */
const SECTIONS = [
  ["topo", "Início", "computer"],
  ["sobre", "Sobre mim", "notepad"],
  ["tabby", "Tabby", "cat"],
  ["projetos", "Projetos", "folder"],
  ["carreira", "Carreira", "briefcase"],
  ["artigos", "Artigos", "book"],
  ["habilidades", "Habilidades", "gear"],
  ["contato", "Contato", "mail"],
];

function setupTaskbar() {
  $("#tasks").innerHTML = SECTIONS.map(
    ([id, label, ic]) => `<button data-go="${id}" title="${label}">${ICONS[ic]}<span>${label}</span></button>`
  ).join("");
  $("#start-list").innerHTML =
    SECTIONS.slice(1).map(([id, label, ic]) => `<li><a href="#${id}" role="menuitem">${ICONS[ic]}${label}</a></li>`).join("") +
    `<li><hr></li>
     <li><a href="desktop.html" role="menuitem">${ICONS.computer}Modo desktop clássico</a></li>
     <li><button data-shutdown role="menuitem">${ICONS.power}Desligar…</button></li>`;

  $("#tasks").onclick = (e) => {
    const b = e.target.closest("[data-go]");
    if (b) document.getElementById(b.dataset.go).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  const start = $("#start"), menu = $("#start-menu");
  const toggle = (on) => { menu.classList.toggle("open", on); start.classList.toggle("on", on); start.setAttribute("aria-expanded", on); };
  start.onclick = (e) => { e.stopPropagation(); toggle(!menu.classList.contains("open")); };
  menu.onclick = (e) => {
    if (e.target.closest("[data-shutdown]")) $("#shutdown").classList.add("on");
    if (e.target.closest("a,button")) toggle(false);
  };
  document.addEventListener("click", (e) => { if (!e.target.closest("#start-menu")) toggle(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
  $("#shutdown").onclick = () => $("#shutdown").classList.remove("on");

  // seção atual fica "pressionada" na barra
  const io = new IntersectionObserver(
    (ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      $$("#tasks button").forEach((b) => b.classList.toggle("on", b.dataset.go === en.target.id));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  SECTIONS.forEach(([id]) => io.observe(document.getElementById(id)));

  const clock = () => ($("#clock").textContent = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
  clock(); setInterval(clock, 10000);

  // efeito de monitor antigo: liga/desliga e lembra a escolha
  const crtBtn = $("#crt-toggle");
  const setCrt = (on) => {
    document.body.classList.toggle("crt", on);
    crtBtn.setAttribute("aria-pressed", on);
    localStorage.setItem("crt", on ? "1" : "0");
  };
  setCrt(localStorage.getItem("crt") !== "0");
  crtBtn.onclick = () => setCrt(!document.body.classList.contains("crt"));
}

/* ---------------- lixeira ---------------- */
function setupTrash() {
  const win = $("#trash-win"), files = $("#trash-files"), status = $("#trash-status");
  $("#trash-btn").onclick = () => { win.hidden = false; win.style.zIndex = 41000; $("#trash-empty").focus(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") win.hidden = true; });
  $("#trash-empty").onclick = () => {
    if (files.classList.contains("empty")) return;
    files.classList.add("empty");
    status.textContent = "Lixeira vazia ✨";
    setTimeout(() => {
      files.classList.remove("empty");
      status.textContent = "Ops, voltaram. Bugs são assim 🐛";
    }, 2200);
  };
}

render();
setupTrash();
$$(".tabbed").forEach((w) => bindTabs(w));
setupWindows();
typer();
setupTabby();
setupTaskbar();
