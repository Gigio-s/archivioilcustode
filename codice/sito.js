// Se una foto non si carica: al suo posto il disegno, oppure niente
document.querySelectorAll("img[data-riserva]").forEach(i => {
  const cambia = () => { const r = i.dataset.riserva; i.removeAttribute("data-riserva"); if (r) i.src = r; else i.remove(); };
  i.addEventListener("error", cambia, { once: true });
  if (i.complete && !i.naturalWidth && i.currentSrc) cambia();
});

// Griglia della home: legge l'elenco in dati/griglia.js
const griglia = document.getElementById("griglia");
if (griglia) FOTO.forEach((f, i) => {
  const fig = document.createElement("figure");
  fig.className = "foto " + f.forma;
  fig.dataset.tipo = f.tipo;
  fig.style.setProperty("--n", (i * 7) % FOTO.length); // comparsa sparsa
  const img = new Image();
  img.onerror = () => { img.onerror = null; img.style.transform = ""; img.src = RADICE + "img/disegni/" + f.file.replace(/\.\w+$/, ".svg"); };
  if (f.zoom) img.style.transform = `scale(${f.zoom})`;
  img.src = RADICE + "img/foto/" + f.file;
  img.alt = f.testo;
  const did = document.createElement("figcaption");
  did.textContent = f.testo;
  const quadro = document.createElement("div");
  quadro.append(img);
  fig.append(quadro, did);
  griglia.append(fig);
});

// Pulsanti: evidenziano nella griglia un tipo di materiale
const filtri = [...document.querySelectorAll(".filtri button")];
let fisso = null;
const mostra = tipo => {
  griglia.classList.toggle("attiva", !!tipo);
  griglia.querySelectorAll(".foto").forEach(f => f.classList.toggle("si", f.dataset.tipo === tipo));
};
filtri.forEach(b => {
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("pointerenter", e => e.pointerType === "mouse" && mostra(b.dataset.tipo));
  b.addEventListener("pointerleave", e => e.pointerType === "mouse" && mostra(fisso));
  b.addEventListener("click", () => {
    fisso = fisso === b.dataset.tipo ? null : b.dataset.tipo;
    filtri.forEach(x => x.setAttribute("aria-pressed", String(x.dataset.tipo === fisso)));
    mostra(fisso);
    if (fisso && matchMedia("(max-width:680px)").matches) scrollTo({ top: 0, behavior: "smooth" }); // sul telefono la griglia sta sopra
  });
});

// Menu a tutto schermo
const apri = document.getElementById("apri"), menu = document.getElementById("menu");
const stato = aperto => {
  menu.hidden = !aperto;
  apri.setAttribute("aria-expanded", String(aperto));
  apri.textContent = aperto ? L("Chiudi", "Close") : "Menu";
  document.body.style.overflow = aperto ? "hidden" : "";
};
apri.addEventListener("click", () => stato(menu.hidden));
menu.addEventListener("click", e => e.target.closest("a") && stato(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { stato(false); apri.focus(); } });

// Torna alla pagina da cui si arriva. Se si arriva da fuori, il link porta alla categoria o alla home
document.querySelector(".torna a")?.addEventListener("click", e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || history.length < 2 || (location.protocol !== "file:" && !document.referrer.startsWith(location.origin + "/"))) return;
  e.preventDefault(); history.back();
});

// Lente per le fotografie delle schede
if (document.querySelector(".oggetto figure img")) { const s = document.createElement("script"); s.src = RADICE + "codice/ingrandisci.js"; document.body.append(s); }
