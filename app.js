/* ThayOS 98 — área de trabalho estilo anos 90.
   O conteúdo vem de content.js; este arquivo só cuida da interface. */

const P = PORTFOLIO;

/* ---------- ajudantes ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t = "") =>
  String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isPlaceholder = (u) => !u || /^\[.*\]$/.test(u.trim());
const linkBtn = (url, label) =>
  isPlaceholder(url) ? "" : `<a class="btn98 raised" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;

/* ---------- conteúdo das janelas ---------- */
const APPS = {
  sobre: {
    title: "sobre-mim.txt - Bloco de Notas",
    label: "sobre-mim.txt",
    icon: "notepad",
    w: 480, h: 360,
    menu: ["Arquivo", "Editar", "Pesquisar", "Ajuda"],
    bodyClass: "notepad",
    html: () =>
      `<h2 style="font-family:inherit">${esc(P.nome)}</h2>` +
      `<p>${esc(P.pronomes)}${P.local ? " · " + esc(P.local) : ""}</p>` +
      `<p><b>${esc(P.titulo)}</b></p>` +
      P.sobre.map((t) => `<p>${esc(t)}</p>`).join(""),
  },

  computador: {
    title: "Propriedades do Sistema",
    label: "Meu Computador",
    icon: "computer",
    w: 440, h: 360,
    plain: true,
    html: () => `
      <div class="props">
        ${ICONS.computer}
        <div>
          <fieldset><legend>Sistema</legend>
            <b>${esc(P.sistema)}</b><br>Usuária: ${esc(P.nome)}<br>${esc(P.titulo)}
          </fieldset>
          <fieldset><legend>Componentes instalados</legend>
            ${Object.values(P.habilidades).flat().map((h) => `<div>✔ ${esc(h)}</div>`).join("")}
          </fieldset>
        </div>
      </div>
      <fieldset><legend>Aprendendo coisas novas…</legend>
        <div class="progress sunken">${"<i></i>".repeat(14)}</div>
      </fieldset>
      <div style="text-align:right"><button class="btn98 raised" data-close>OK</button></div>`,
  },

  carreira: {
    title: "C:\\Carreira",
    label: "Carreira",
    icon: "briefcase",
    w: 520, h: 420,
    menu: ["Arquivo", "Editar", "Exibir", "Ajuda"],
    status: () => `${P.experiencia.length} item(ns)`,
    html: () =>
      P.experiencia
        .map(
          (x) => `
        <div class="item raised">
          <h3>${esc(x.cargo)}</h3>
          <div class="meta">${esc(x.onde)}${x.periodo ? " · " + esc(x.periodo) : ""}</div>
          <p style="margin:0">${esc(x.descricao)}</p>
        </div>`
        )
        .join(""),
  },

  projetos: {
    title: "C:\\Meus Projetos",
    label: "Meus Projetos",
    icon: "folder",
    w: 520, h: 360,
    menu: ["Arquivo", "Editar", "Exibir", "Ajuda"],
    status: () => `${P.projetos.length} objeto(s)`,
    html: () =>
      `<div class="explorer">${P.projetos
        .map(
          (p, i) =>
            `<button class="icon" data-open="projeto:${i}">${ICONS.doc}<span>${esc(p.nome)}</span></button>`
        )
        .join("")}</div>
       <p style="margin-top:14px;color:#444">Clique duas vezes num projeto para abrir.</p>`,
  },

  artigos: {
    title: "C:\\Artigos",
    label: "Artigos",
    icon: "book",
    w: 540, h: 400,
    menu: ["Arquivo", "Editar", "Exibir", "Ajuda"],
    status: () => `${P.artigos.length} artigo(s)`,
    html: () =>
      P.artigos
        .map(
          (a) => `
        <div class="item raised">
          <h3>${esc(a.titulo)}</h3>
          <div class="meta">${esc(a.onde)} · ${esc(a.ano)}</div>
          ${a.autores ? `<div class="meta"><i>${esc(a.autores)}</i></div>` : ""}
          <p>${esc(a.resumo)}</p>
          <div class="actions">${linkBtn(a.link, "Ler artigo (DOI)")}</div>
        </div>`
        )
        .join(""),
  },

  contato: {
    title: "Nova mensagem",
    label: "Contato",
    icon: "mail",
    w: 420, h: 300,
    plain: true,
    html: () => `
      <fieldset><legend>Vamos conversar?</legend>
        <p>Me chame por qualquer um destes canais:</p>
        <div class="actions">
          ${P.contatos.map((c) => linkBtn(c.url, c.rotulo) || `<span class="tag">${esc(c.rotulo)} (em breve)</span>`).join("")}
        </div>
      </fieldset>
      <div style="text-align:right"><button class="btn98 raised" data-close>Fechar</button></div>`,
  },

  lixeira: {
    title: "Lixeira",
    label: "Lixeira",
    icon: "trash",
    w: 400, h: 260,
    menu: ["Arquivo", "Editar", "Exibir", "Ajuda"],
    status: () => "3 objeto(s)",
    html: () => `
      <div class="explorer">
        <button class="icon">${ICONS.doc}<span>codigo_que_funcionava.js</span></button>
        <button class="icon">${ICONS.doc}<span>versao_final_FINAL2.html</span></button>
        <button class="icon">${ICONS.doc}<span>medo_de_dar_push.txt</span></button>
      </div>`,
  },
};

function projetoApp(i) {
  const p = P.projetos[i];
  return {
    title: `${p.nome} - Propriedades`,
    label: p.nome,
    icon: "doc",
    w: 460, h: 340,
    plain: true,
    html: () => `
      <div class="item sunken" style="background:#fff">
        <h3>${esc(p.nome)}</h3>
        <p>${esc(p.descricao)}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="actions" style="justify-content:flex-end">
        ${linkBtn(p.demo, p.site ? "Instalar" : "Ver online")}${linkBtn(p.site, "Página")}${linkBtn(p.codigo, "Código")}
        <button class="btn98 raised" data-close>Fechar</button>
      </div>`,
  };
}

/* ---------- gerenciador de janelas ---------- */
const open = new Map(); // id -> { win, task }
let z = 10;
let cascade = 0;

function getApp(id) {
  if (id.startsWith("projeto:")) return projetoApp(+id.split(":")[1]);
  return APPS[id];
}

function focusWin(id) {
  open.forEach((o, key) => {
    const on = key === id;
    o.win.classList.toggle("active", on);
    o.task.classList.toggle("pressed", on && o.win.style.display !== "none");
  });
  const o = open.get(id);
  if (o) o.win.style.zIndex = ++z;
}

function openWin(id) {
  if (open.has(id)) {
    const o = open.get(id);
    o.win.style.display = "";
    focusWin(id);
    return;
  }
  const app = getApp(id);
  if (!app) return;

  const win = document.createElement("div");
  win.className = "window raised";
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", app.title);
  const vw = innerWidth, vh = innerHeight - 30;
  const w = Math.min(app.w, vw - 8), h = Math.min(app.h, vh - 8);
  const off = (cascade++ % 6) * 24;
  win.style.width = w + "px";
  win.style.height = h + "px";
  win.style.left = Math.max(4, Math.min((vw - w) / 2 - 60 + off, vw - w - 4)) + "px";
  win.style.top = Math.max(4, Math.min((vh - h) / 2 - 50 + off, vh - h - 4)) + "px";

  win.innerHTML = `
    <div class="title-bar">${ICONS[app.icon]}<span class="t">${esc(app.title)}</span>
      <button class="raised" data-min aria-label="Minimizar">_</button>
      <button class="raised max" data-max aria-label="Maximizar">□</button>
      <button class="raised close" data-close aria-label="Fechar">✕</button>
    </div>
    ${app.menu ? `<div class="menu-bar">${app.menu.map((m) => `<span>${m}</span>`).join("")}</div>` : ""}
    <div class="window-body ${app.plain ? "plain" : "sunken"} ${app.bodyClass || ""}">${app.html()}</div>
    ${app.status ? `<div class="status-bar"><div>${esc(app.status())}</div><div>${esc(P.sistema)}</div></div>` : ""}`;

  const task = document.createElement("button");
  task.className = "btn98 raised";
  task.innerHTML = `${ICONS[app.icon]}<span>${esc(app.label)}</span>`;
  task.title = app.title;
  task.onclick = () => {
    const hidden = win.style.display === "none";
    if (!hidden && win.classList.contains("active")) {
      win.style.display = "none";
      task.classList.remove("pressed");
      win.classList.remove("active");
    } else {
      win.style.display = "";
      focusWin(id);
    }
  };

  win.addEventListener("pointerdown", () => focusWin(id));
  win.addEventListener("click", (e) => {
    const t = e.target.closest("[data-close],[data-min],[data-max],[data-open]");
    if (!t) return;
    if (t.hasAttribute("data-close")) closeWin(id);
    else if (t.hasAttribute("data-min")) { win.style.display = "none"; task.classList.remove("pressed"); }
    else if (t.hasAttribute("data-max")) win.classList.toggle("max");
    else if (t.dataset.open) selectOrOpen(t, t.dataset.open, e);
  });
  win.addEventListener("dblclick", (e) => {
    const t = e.target.closest("[data-open]");
    if (t) openWin(t.dataset.open);
  });
  $(".title-bar", win).addEventListener("dblclick", (e) => {
    if (!e.target.closest("button")) win.classList.toggle("max");
  });
  makeDraggable(win, $(".title-bar", win));

  document.body.appendChild(win);
  $("#tasks").appendChild(task);
  open.set(id, { win, task });
  focusWin(id);
}

function closeWin(id) {
  const o = open.get(id);
  if (!o) return;
  o.win.remove();
  o.task.remove();
  open.delete(id);
}

function makeDraggable(win, handle) {
  handle.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || win.classList.contains("max") || innerWidth <= 640) return;
    const sx = e.clientX - win.offsetLeft, sy = e.clientY - win.offsetTop;
    handle.setPointerCapture(e.pointerId);
    const move = (ev) => {
      win.style.left = Math.min(Math.max(ev.clientX - sx, -win.offsetWidth + 60), innerWidth - 60) + "px";
      win.style.top = Math.min(Math.max(ev.clientY - sy, 0), innerHeight - 60) + "px";
    };
    const up = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
  });
}

/* Um clique seleciona; duplo clique (ou toque, ou Enter) abre — como no Windows. */
const touch = matchMedia("(pointer: coarse)").matches;
function selectOrOpen(el, id, e) {
  if (touch || e.detail === 0) return openWin(id); // toque ou teclado
  el.focus();
}

/* ---------- área de trabalho ---------- */
const DESKTOP = [
  ["computador", "Meu Computador"],
  ["sobre", "sobre-mim.txt"],
  ["carreira", "Carreira"],
  ["projetos", "Meus Projetos"],
  ["artigos", "Artigos"],
  ["contato", "Contato"],
  ["github", "GitHub"],
  ["lixeira", "Lixeira"],
];

function buildDesktop() {
  const d = $("#desktop");
  d.innerHTML = DESKTOP.map(([id, label]) => {
    const icon = id === "github" ? "github" : APPS[id].icon;
    return `<button class="icon" data-open="${id}">${ICONS[icon]}<span>${esc(label)}</span></button>`;
  }).join("");
  const act = (id) => (id === "github" ? window.open((P.contatos.find((c) => c.rotulo === "GitHub") || P.contatos[0]).url, "_blank", "noopener") : openWin(id));
  d.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open]");
    if (!t) return;
    if (touch || e.detail === 0) act(t.dataset.open);
    else t.focus();
  });
  d.addEventListener("dblclick", (e) => {
    const t = e.target.closest("[data-open]");
    if (t) act(t.dataset.open);
  });
}

/* ---------- menu iniciar ---------- */
function buildStart() {
  const items = [
    ["sobre", "Sobre mim"],
    ["carreira", "Carreira"],
    ["projetos", "Meus Projetos"],
    ["artigos", "Artigos"],
    ["contato", "Contato"],
    ["computador", "Habilidades"],
  ];
  const menu = $("#start-menu");
  menu.innerHTML = `
    <div class="banner"><b>${esc(P.sistema.split(" ")[0])}</b> ${esc(P.sistema.split(" ")[1] || "")}</div>
    <ul>
      ${items.map(([id, l]) => `<li><button data-app="${id}">${ICONS[APPS[id].icon]}${l}</button></li>`).join("")}
      <li><hr></li>
      <li><button data-shutdown>${ICONS.power}Desligar…</button></li>
    </ul>`;
  menu.classList.add("raised");

  const startBtn = $("#start");
  startBtn.innerHTML = `${ICONS.logo}Iniciar`;
  const toggle = (on) => {
    menu.classList.toggle("open", on);
    startBtn.classList.toggle("pressed", on);
    startBtn.setAttribute("aria-expanded", on);
  };
  startBtn.onclick = (e) => { e.stopPropagation(); toggle(!menu.classList.contains("open")); };
  menu.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    toggle(false);
    if (b.dataset.app) openWin(b.dataset.app);
    if (b.hasAttribute("data-shutdown")) $("#shutdown").classList.add("on");
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#start-menu")) toggle(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
  $("#shutdown").onclick = () => { $("#shutdown").classList.remove("on"); };
}

/* ---------- relógio ---------- */
function clock() {
  const now = new Date();
  $("#clock").textContent = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

/* ---------- inicialização ---------- */
document.title = `${P.nome} · ${P.sistema}`;
$("#boot .logo").innerHTML = `${esc(P.sistema.split(" ")[0])}<span> ${esc(P.sistema.split(" ")[1] || "")}</span>`;
buildDesktop();
buildStart();
clock();
setInterval(clock, 10000);

const boot = $("#boot");
const endBoot = () => {
  if (boot.classList.contains("hide")) return;
  boot.classList.add("hide");
  setTimeout(() => openWin("sobre"), 250);
};
boot.addEventListener("click", endBoot);
setTimeout(endBoot, sessionStorage.getItem("booted") ? 0 : 1800);
sessionStorage.setItem("booted", "1");
