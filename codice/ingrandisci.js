// Fotografie delle schede: si toccano e si aprono grandi, con lo zoom. Lo carica sito.js solo dove serve.
// Se in img/grandi c'e' una versione piu' definita, l'immagine ha "data-grande" e la lente la prende da li'
(() => {
  const foto = [...document.querySelectorAll(".oggetto figure img, .foto-oggetto img")];
  if (!foto.length || !window.HTMLDialogElement) return;
  const fai = (tag, classe, testo) => { const e = document.createElement(tag); if (classe) e.className = classe; if (testo) e.textContent = testo; return e; };
  const tasto = (classe, testo, nome) => { const b = fai("button", classe, testo); b.type = "button"; b.setAttribute("aria-label", nome); return b; };
  const lente = fai("dialog", "lente"), campo = fai("div", "lente-campo"), img = new Image();
  const testo = fai("div", "lente-testo"), scritta = fai("p"), tag = fai("p", "etichette"), conta = fai("p", "lente-conta");
  const chiudi = tasto("lente-chiudi", L("Chiudi", "Close"), L("Chiudi la foto", "Close the photo"));
  const meno = tasto("", "−", L("Rimpicciolisci", "Zoom out")), piu = tasto("", "+", L("Ingrandisci", "Zoom in"));
  const prima = tasto("lente-prima", "←", L("Foto precedente", "Previous photo")), dopo = tasto("lente-dopo", "→", L("Foto successiva", "Next photo"));
  const zoom = fai("div", "lente-zoom"), piede = fai("div", "lente-piede");
  img.draggable = false; campo.append(img); zoom.append(meno, piu); testo.append(scritta, tag); piede.append(testo, zoom);
  lente.setAttribute("aria-label", L("Foto ingrandita", "Enlarged photo"));
  lente.append(campo, conta, chiudi, prima, dopo, piede); document.body.append(lente);
  prima.hidden = dopo.hidden = conta.hidden = foto.length < 2;

  const MAX = 6; let qui = 0, s = 1, x = 0, y = 0, passo = false;
  const dita = new Map(); let mossa = false, x0 = 0, y0 = 0, gap = 0;

  function limiti() {
    const l = Math.max(0, (img.offsetWidth * s - campo.clientWidth) / 2), a = Math.max(0, (img.offsetHeight * s - campo.clientHeight) / 2);
    x = Math.min(l, Math.max(-l, x)); y = Math.min(a, Math.max(-a, y));
  }
  function metti(dolce) {
    limiti(); img.classList.toggle("dolce", !!dolce);
    img.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    campo.classList.toggle("vicino", s > 1); meno.disabled = s <= 1; piu.disabled = s >= MAX;
  }
  // zoom tenendo fermo il punto toccato (coordinate dal centro del campo)
  function avvicina(nuovo, px = 0, py = 0, dolce = true) {
    nuovo = Math.min(MAX, Math.max(1, nuovo)); const k = nuovo / s;
    x = px - (px - x) * k; y = py - (py - y) * k; s = nuovo; metti(dolce);
  }
  const dalCentro = (cx, cy) => { const r = campo.getBoundingClientRect(); return [cx - r.left - r.width / 2, cy - r.top - r.height / 2]; };

  function mostra(i) {
    qui = (i + foto.length) % foto.length; const f = foto[qui], fig = f.closest("figure"), et = fig.querySelector(".etichette");
    s = 1; x = y = 0; img.src = f.currentSrc || f.src; img.alt = f.alt; metti();
    if (f.dataset.grande !== undefined) {
      const g = new Image(), n = qui; g.src = f.src.replace("/img/oggetti/", "/img/grandi/");
      g.decode().then(() => { if (qui === n && lente.open) img.src = g.src; }).catch(() => {});
    }
    scritta.textContent = fig.querySelector("figcaption")?.textContent || document.querySelector("h1")?.textContent || f.alt;
    tag.replaceChildren(...(et ? [...et.querySelectorAll("a")].map(a => a.cloneNode(true)) : [])); tag.hidden = !et;
    conta.textContent = `${qui + 1} / ${foto.length}`;
  }
  function apri(i) {
    if (!lente.open) {
      lente.showModal(); document.documentElement.classList.add("ferma");
      try { history.pushState({ lente: 1 }, ""); passo = true; } catch { passo = false; } // il tasto indietro del telefono chiude la foto, non la pagina
    }
    mostra(i); chiudi.focus({ preventScroll: true });
  }
  function via() {
    if (!lente.open) return;
    lente.close(); document.documentElement.classList.remove("ferma"); dita.clear(); foto[qui].focus({ preventScroll: true });
  }
  const esci = () => { if (passo) { passo = false; history.back(); } via(); };
  addEventListener("popstate", () => { passo = false; via(); });
  lente.addEventListener("cancel", e => { e.preventDefault(); esci(); });
  chiudi.addEventListener("click", esci);
  prima.addEventListener("click", () => mostra(qui - 1)); dopo.addEventListener("click", () => mostra(qui + 1));
  meno.addEventListener("click", () => avvicina(s / 1.6)); piu.addEventListener("click", () => avvicina(s * 1.6));
  lente.addEventListener("keydown", e => {
    const t = { ArrowLeft: () => mostra(qui - 1), ArrowRight: () => mostra(qui + 1), "+": () => avvicina(s * 1.6), "=": () => avvicina(s * 1.6), "-": () => avvicina(s / 1.6), "0": () => avvicina(1) }[e.key];
    if (t) { e.preventDefault(); t(); }
  });
  // un link sulla stessa scheda o a un'altra pagina: niente passo in piu' nella cronologia
  tag.addEventListener("click", e => { const a = e.target.closest("a"); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); passo ? location.replace(a.href) : location.assign(a.href); } });

  campo.addEventListener("wheel", e => { e.preventDefault(); avvicina(s * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0022)), ...dalCentro(e.clientX, e.clientY), false); }, { passive: false });
  campo.addEventListener("pointerdown", e => {
    if (e.button) return;
    campo.setPointerCapture(e.pointerId); dita.set(e.pointerId, [e.clientX, e.clientY]);
    if (dita.size === 1) { mossa = false; x0 = e.clientX; y0 = e.clientY; }
    else { mossa = true; const [a, b] = [...dita.values()]; gap = Math.hypot(a[0] - b[0], a[1] - b[1]); }
  });
  campo.addEventListener("pointermove", e => {
    const p = dita.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; dita.set(e.pointerId, [e.clientX, e.clientY]);
    if (dita.size === 2) {
      const [a, b] = [...dita.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]);
      x += dx / 2; y += dy / 2; avvicina(s * g / (gap || g), ...dalCentro((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), false); gap = g; return;
    }
    if (!mossa && Math.hypot(e.clientX - x0, e.clientY - y0) < 7) return;
    mossa = true;
    if (s > 1) { x += dx; y += dy; metti(); }
  });
  const alza = e => {
    if (!dita.delete(e.pointerId) || dita.size) return;
    if (e.type === "pointercancel") return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (!mossa) { s > 1 ? avvicina(1) : avvicina(2.6, ...dalCentro(e.clientX, e.clientY)); }
    else if (s === 1 && foto.length > 1 && gap === 0 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) mostra(qui + (dx < 0 ? 1 : -1));
    gap = 0;
  };
  campo.addEventListener("pointerup", alza); campo.addEventListener("pointercancel", alza);
  addEventListener("resize", () => lente.open && metti());

  foto.forEach((f, i) => {
    const v = fai("span", "vetro"); f.replaceWith(v); v.append(f);
    f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-haspopup", "dialog");
    v.addEventListener("click", () => apri(i));
    f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(i); } });
  });
  // dall'archivio si arriva direttamente su una foto: ...html#foto-colosseo
  const chiesta = /^#foto-[\w-]+$/.test(location.hash) && document.querySelector(location.hash);
  if (chiesta) { const i = foto.findIndex(f => chiesta.contains(f)); if (i >= 0 && !history.state?.lente) apri(i); }
})();
