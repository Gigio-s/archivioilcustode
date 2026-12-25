// Scorrevoli delle pagine categoria e anteprime della home. I titoli stanno in dati/titoli.js
const crea = (tag, classe, testo) => { const e = document.createElement(tag); if (classe) e.className = classe; if (testo) e.textContent = testo; return e; };
const fermo = matchMedia("(prefers-reduced-motion: reduce)").matches;

function facciata(v) {
  const f = crea("span", "fac " + (v.colore || ""));
  if (v.sopra) f.append(crea("span", "", v.sopra));
  f.append(crea("strong", "", v.breve || v.titolo), crea("em", "", v.anno));
  return f;
}
// Con il mouse sopra, l'oggetto si gira e mostra l'altro lato ("altro" e "ritaglioAltro" in titoli.js). Si carica solo quando serve
function altroLato(quadro, file) {
  if (!file || !matchMedia("(hover: hover)").matches) return;
  quadro.classList.add("due-lati");
  const carica = () => {
    if (quadro.lastChild.className === "altro") return;
    const img = new Image(); img.alt = ""; img.draggable = false; img.className = "altro";
    img.onload = () => requestAnimationFrame(() => requestAnimationFrame(() => quadro.classList.add("pronto")));
    img.onerror = () => quadro.classList.remove("due-lati");
    img.src = RADICE + file; quadro.append(img);
  };
  quadro.addEventListener("pointerenter", carica, { once: true });
  setTimeout(() => { const chi = quadro.closest("a, button"); if (chi) { chi.addEventListener("pointerenter", carica, { once: true }); chi.addEventListener("focus", carica, { once: true }); } }, 0);
}
// In home gli oggetti stanno senza sfondo: se c'e' "ritaglio" si usa quello
function anteprima(v, home) {
  const solo = home && v.ritaglio, a = crea("span", solo ? "ante ritaglio" : "ante");
  a.style.setProperty("--f", (solo ? v.formaRitaglio : v.forma) || 0.667);
  if (v.immagine) {
    const img = new Image(); img.alt = ""; img.draggable = false;
    img.onerror = () => img.replaceWith(facciata(v));
    img.src = RADICE + (solo || v.immagine); a.append(img);
    if (solo && v.formaGiro) { a.classList.add("largo"); a.style.setProperty("--g", v.formaGiro); } // davanti verticale, dietro orizzontale
    altroLato(a, solo ? v.ritaglioAltro : v.altro);
  } else a.append(facciata(v));
  return a;
}

// Con il mouse le righe si trascinano: si tiene premuto e si sposta. Sul telefono c'e' gia' il dito
function trascina(riga, { giro, fine } = {}) {
  let x0 = 0, da = 0, mossa = false, giu = false, ultimoX = 0, ultimoT = 0, v = 0, corsa = 0;
  const metti = x => { const g = giro ? giro() : 0; if (g) x = ((x % g) + g) % g; riga.scrollLeft = x; };
  riga.classList.add("trascinabile");
  riga.addEventListener("dragstart", e => e.preventDefault());
  riga.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button) return;
    cancelAnimationFrame(corsa); riga.classList.remove("in-corsa");
    giu = true; mossa = false; v = 0; x0 = ultimoX = e.clientX; ultimoT = e.timeStamp; da = riga.scrollLeft;
  });
  riga.addEventListener("pointermove", e => {
    if (!giu) return;
    if (!mossa) {
      if (Math.abs(e.clientX - x0) < 6) return;
      mossa = true; x0 = e.clientX; riga.setPointerCapture(e.pointerId); riga.classList.add("trascinata");
    }
    const dt = e.timeStamp - ultimoT;
    if (dt > 0) v = v * .6 + (ultimoX - e.clientX) / dt * .4;
    ultimoX = e.clientX; ultimoT = e.timeStamp;
    metti(da + x0 - e.clientX);
  });
  const lascia = e => {
    if (!giu) return;
    giu = false;
    if (!mossa) return;
    setTimeout(() => { mossa = false; }, 0); // il clic arriva subito dopo: non deve aprire niente
    if (e.timeStamp - ultimoT > 80 || fermo) v = 0;
    if (fine) { riga.classList.remove("trascinata"); fine(v); return; }
    let t0 = 0; riga.classList.add("in-corsa"); riga.classList.remove("trascinata");
    let x = riga.scrollLeft;
    const scivola = t => {
      const dt = Math.min(40, t - (t0 || t)); t0 = t; x += v * dt; v *= Math.pow(.995, dt);
      metti(x);
      if (Math.abs(v) > .03) corsa = requestAnimationFrame(scivola); else riga.classList.remove("in-corsa");
    };
    corsa = requestAnimationFrame(scivola);
  };
  riga.addEventListener("pointerup", lascia);
  riga.addEventListener("pointercancel", lascia);
  addEventListener("pointerup", e => { if (giu && !mossa) giu = false; });
  riga.addEventListener("click", e => { if (mossa) { e.preventDefault(); e.stopPropagation(); } }, true);
}

// Ricerca: senza accenti, maiuscole e segni
const liscia = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9#]+/g, " ").trim();

// ---- Pagine categoria ----
const sezione = document.querySelector("[data-vetrina]");
if (sezione && (VOCI[sezione.dataset.vetrina] || []).length) {
  const tutte = VOCI[sezione.dataset.vetrina];
  let voci = tutte, pezzi = [];
  const giostra = sezione.querySelector(".giostra"), info = sezione.querySelector(".info");
  let qui = 0, aperta = -1;
  const tessere = tutte.map(v => {
    const li = crea("li"), b = crea("button");
    b.type = "button"; b.setAttribute("aria-label", `${v.titolo}, ${v.anno}${L(": mostra i dettagli", ": show details")}`); b.setAttribute("aria-expanded", "false");
    b.append(anteprima(v));
    b.addEventListener("click", () => { const i = voci.indexOf(v); apri_(aperta === i ? -1 : i); vai(i); });
    li.append(b);
    return li;
  });
  const centro = li => li.offsetLeft + li.offsetWidth / 2 - giostra.clientWidth / 2;
  function vai(i, subito) {
    if (!pezzi.length) return;
    i = (i + pezzi.length) % pezzi.length;
    giostra.scrollTo({ left: centro(pezzi[i]), behavior: subito || fermo ? "instant" : "smooth" });
    segna(i);
  }
  function segna(i) { qui = i; pezzi.forEach((p, k) => p.classList.toggle("attiva", k === i)); }
  function apri_(i) {
    aperta = i;
    pezzi.forEach((p, k) => p.firstChild.setAttribute("aria-expanded", String(k === i)));
    info.replaceChildren(); info.classList.toggle("aperta", i >= 0);
    if (i < 0) { if (voci.length) info.append(crea("p", "invito", voci.length > 1 ? L("Scorrete e toccate un’anteprima", "Scroll and tap a preview") : L("Toccate l’anteprima", "Tap the preview"))); return; }
    const v = voci[i], a = crea("a", "tasto", v.azione);
    a.href = /^https/.test(v.link) ? v.link : PAGINE + v.link;
    if (/^https/.test(v.link)) { a.target = "_blank"; a.rel = "noopener"; }
    info.append(crea("h3", "", v.titolo), crea("p", "", v.testo));
    if (conFiltri && v.tag) { const p = crea("p", "etichette"); p.append(...v.tag.map(t => bottoneTag(t))); info.append(p); }
    info.append(a);
  }
  let attesa;
  giostra.addEventListener("scroll", () => {
    clearTimeout(attesa);
    attesa = setTimeout(() => {
      if (!pezzi.length || giostra.classList.contains("trascinata")) return;
      const m = giostra.scrollLeft;
      let k = 0; pezzi.forEach((p, i) => { if (Math.abs(centro(p) - m) < Math.abs(centro(pezzi[k]) - m)) k = i; });
      if (k !== qui) segna(k);
      if (aperta >= 0 && aperta !== k) apri_(k); // i dettagli seguono l'anteprima al centro
    }, 90);
  }, { passive: true });
  const frecce = sezione.querySelectorAll(".freccia");
  frecce.forEach(f => { f.addEventListener("click", () => vai(qui + Number(f.dataset.verso))); });
  giostra.addEventListener("keydown", e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d && pezzi.length) { e.preventDefault(); vai(qui + d); pezzi[qui].firstChild.focus({ preventScroll: true }); }
  });
  addEventListener("resize", () => vai(qui, true));
  // Trascinando ci si ferma sull'anteprima piu' vicina, un po' piu' in la' se il gesto e' veloce
  trascina(giostra, { fine: v => {
    const m = giostra.scrollLeft + v * 220;
    let k = 0; pezzi.forEach((p, i) => { if (Math.abs(centro(p) - m) < Math.abs(centro(pezzi[k]) - m)) k = i; });
    if (aperta >= 0 && aperta !== k) apri_(k);
    vai(k);
  } });

  // Filtro: parole libere e tag con il cancelletto. Compare da due titoli in su
  const conFiltri = tutte.length > 1, indirizzo = new URLSearchParams(location.search);
  const testi = tutte.map(v => liscia([v.titolo, v.breve, v.anno, v.testo, v.cerca, ...(v.tag || []).map(t => "#" + t + " " + t.replace(/-/g, " "))].filter(Boolean).join(" ")));
  let tag = "", campo, conta, pulisci, elenco;
  function bottoneTag(t, quanti) {
    const b = crea("button", "tag", "#" + t); b.type = "button"; b.dataset.tag = t;
    b.setAttribute("aria-pressed", String(t === tag));
    if (quanti) b.append(crea("small", "", String(quanti)));
    b.addEventListener("click", () => { tag = tag === t ? "" : t; campo.value = ""; filtra(); });
    return b;
  }
  function filtra(subito) {
    const parole = campo ? liscia(campo.value).split(" ").filter(p => p && p !== "#") : [];
    const buone = tutte.map((v, i) => (!tag || (v.tag || []).includes(tag)) && parole.every(p => testi[i].includes(p)));
    voci = tutte.filter((v, i) => buone[i]); pezzi = tessere.filter((p, i) => buone[i]);
    giostra.replaceChildren(...pezzi);
    frecce.forEach(f => { f.hidden = voci.length < 2; });
    apri_(-1);
    const attivo = !!(tag || parole.length);
    if (conFiltri) {
      conta.textContent = !voci.length ? L("Nessun risultato. Provate con un’altra parola.", "No results. Try another word.") : attivo ? `${voci.length} ${L("su", "of")} ${tutte.length}` : `${tutte.length} ${L("titoli", "titles")}`;
      pulisci.hidden = !attivo; sezione.classList.toggle("vuota", !voci.length);
      let c = elenco.querySelector(`[data-tag="${CSS.escape(tag)}"]`);
      elenco.querySelectorAll(".solo-ora").forEach(b => { if (b !== c) b.remove(); });
      if (tag && !c) { c = bottoneTag(tag); c.classList.add("solo-ora"); elenco.prepend(c); }
      elenco.querySelectorAll(".tag").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tag === tag)));
      const u = new URL(location.href); if (tag) u.searchParams.set("tag", tag); else u.searchParams.delete("tag");
      if (!subito) { u.searchParams.delete("voce"); try { history.replaceState(history.state, "", u); } catch {} }
    }
    vai(0, true);
  }
  if (conFiltri) {
    const box = crea("div", "filtro"), riga = crea("div", "cerca");
    campo = crea("input"); campo.type = "search"; campo.placeholder = L("Cercate qui", "Search here"); campo.autocomplete = "off"; campo.enterKeyHint = "search";
    campo.setAttribute("aria-label", L("Cerca in questa categoria", "Search this category"));
    let tempo; campo.addEventListener("input", () => { clearTimeout(tempo); tempo = setTimeout(filtra, 120); });
    campo.addEventListener("keydown", e => { if (e.key === "Enter") campo.blur(); });
    pulisci = crea("button", "pulisci", L("Mostra tutto", "Show all")); pulisci.type = "button";
    pulisci.addEventListener("click", () => { tag = ""; campo.value = ""; filtra(); campo.focus({ preventScroll: true }); });
    conta = crea("p", "conta"); conta.setAttribute("role", "status");
    elenco = crea("div", "tags"); elenco.setAttribute("role", "group"); elenco.setAttribute("aria-label", L("Filtra per tag", "Filter by tag"));
    const quanti = {}; tutte.forEach(v => (v.tag || []).forEach(t => { quanti[t] = (quanti[t] || 0) + 1; }));
    // nell'elenco i tag che raccolgono almeno due titoli, dal piu' usato. Gli altri stanno nelle schede e nella ricerca
    const scelti = Object.keys(quanti).filter(t => quanti[t] > 1 && quanti[t] < tutte.length).sort((a, b) => quanti[b] - quanti[a] || a.localeCompare(b)).slice(0, 14);
    elenco.append(...scelti.map(t => bottoneTag(t, quanti[t])));
    riga.append(campo, conta, pulisci); box.append(riga, elenco);
    sezione.querySelector("h2").after(box);
    const t = indirizzo.get("tag"); if (t && quanti[t]) tag = t;
  }
  filtra(true);
  if (tag) requestAnimationFrame(() => { sezione.scrollIntoView({ behavior: "instant" }); vai(0, true); });
  const chiesta = voci.findIndex(v => v.id === indirizzo.get("voce"));
  vai(Math.max(0, chiesta), true);
  if (chiesta >= 0) requestAnimationFrame(() => { sezione.scrollIntoView({ behavior: "instant" }); vai(chiesta, true); });
}

// ---- Home: la categoria si apre e le anteprime scorrono da sole ----
document.querySelectorAll(".reparti li[data-categoria]").forEach(li => {
  const cat = li.dataset.categoria, voci = VOCI[cat] || [], riga = li.querySelector("a");
  const pagina = riga.getAttribute("href"), nome = li.querySelector("h3").textContent;
  const cassetto = crea("div", "cassetto"), dentro = crea("div"), nastro = crea("div", "nastro");
  cassetto.id = "cassetto-" + cat; cassetto.inert = true;
  dentro.append(nastro); cassetto.append(dentro); li.append(cassetto);
  riga.setAttribute("role", "button"); riga.setAttribute("aria-expanded", "false"); riga.setAttribute("aria-controls", cassetto.id);
  let pronto = false, giro = 0, pos = 0, pausa = false, manuale = 0, bottone;

  const tessera = (v, copia) => {
    const a = crea("a"); a.href = `${pagina}?voce=${encodeURIComponent(v.id)}`; a.draggable = false;
    if (copia) { a.tabIndex = -1; a.setAttribute("aria-hidden", "true"); } else a.setAttribute("aria-label", `${v.titolo}, ${v.anno}`);
    a.append(anteprima(v, true)); return a;
  };
  function prepara() {
    pronto = true;
    const piede = crea("p", "piede"), vai = crea("a", "", L("Apri la pagina ", "Open the page ") + nome); vai.href = pagina;
    if (!voci.length) { nastro.remove(); piede.append(crea("span", "", L("Le prime schede sono in preparazione.", "The first entries are in preparation.")), vai); dentro.append(piede); return; }
    nastro.append(...voci.map(v => tessera(v)));
    piede.append(vai); dentro.append(piede);
    if (nastro.scrollWidth <= nastro.clientWidth + 4) { nastro.classList.add("pochi"); return; }
    nastro.append(...voci.map(v => tessera(v, true)));
    bottone = crea("button", "", fermo ? L("Fai scorrere", "Play") : L("Ferma", "Pause")); bottone.type = "button"; pausa = fermo;
    bottone.addEventListener("click", () => { pausa = !pausa; bottone.textContent = pausa ? L("Fai scorrere", "Play") : L("Ferma", "Pause"); });
    piede.append(bottone);
    let sopra = false;
    nastro.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") sopra = true; });
    nastro.addEventListener("pointerleave", () => { sopra = false; });
    trascina(nastro, { giro: () => nastro.children[voci.length].offsetLeft - nastro.children[0].offsetLeft });
    ["touchstart", "wheel", "focusin"].forEach(t => nastro.addEventListener(t, () => { manuale = performance.now() + 2500; }, { passive: true }));
    let prima = 0;
    const passo = t => {
      const dt = Math.min(50, t - (prima || t)); prima = t;
      const meta = nastro.children[voci.length].offsetLeft - nastro.children[0].offsetLeft;
      if (!pausa && !sopra && t > manuale && !nastro.matches(".trascinata,.in-corsa")) { pos += dt * 0.045; if (pos >= meta) pos -= meta; nastro.scrollLeft = pos; }
      else { pos = nastro.scrollLeft; if (pos >= meta) { pos -= meta; nastro.scrollLeft = pos; } }
      giro = requestAnimationFrame(passo);
    };
    nastro.avvia = () => { cancelAnimationFrame(giro); prima = 0; giro = requestAnimationFrame(passo); };
  }
  li.chiudi = () => { riga.setAttribute("aria-expanded", "false"); li.classList.remove("aperta"); cassetto.inert = true; cancelAnimationFrame(giro); };
  riga.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (li.classList.contains("aperta")) return li.chiudi();
    const y = riga.getBoundingClientRect().top;
    document.querySelectorAll(".reparti li.aperta").forEach(x => x.chiudi());
    li.classList.add("aperta"); riga.setAttribute("aria-expanded", "true"); cassetto.inert = false;
    if (!pronto) prepara();
    if (nastro.avvia) nastro.avvia();
    // la riga toccata resta dov'era anche se sopra se n'e' chiusa un'altra
    let n = 0; const tieni = () => { const d = riga.getBoundingClientRect().top - y; if (Math.abs(d) > 1) scrollBy({ top: d, behavior: "instant" }); if (++n < 30) requestAnimationFrame(tieni); };
    tieni();
  });
  riga.addEventListener("keydown", e => { if (e.key === " ") { e.preventDefault(); riga.click(); } });
});
