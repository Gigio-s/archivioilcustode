// Pagina "Tutto l'archivio": una parete per categoria. I titoli stanno in dati/titoli.js, le funzioni crea, facciata e liscia in scorrevoli.js
(() => {
  const campo = document.getElementById("cerca-tutto"), conta = document.querySelector(".conta"), pulisci = document.querySelector(".pulisci");
  const elenco = document.querySelector(".tags"), niente = document.querySelector(".niente"), indice = document.querySelector(".indice");
  const pareti = [...document.querySelectorAll(".parete")], indirizzo = new URLSearchParams(location.search);
  const quanti = {}, pezzi = [];
  let tag = "";

  pareti.forEach(sez => {
    const cat = sez.dataset.categoria, lista = sez.querySelector(".pezzi"), nome = sez.querySelector("h2").textContent;
    (VOCI[cat] || []).forEach(v => {
      const li = crea("li"), a = crea("a"), quadro = crea("span", "quadro"), fuori = /^https/.test(v.link);
      a.href = fuori ? v.link : PAGINE + v.link;
      if (fuori) { a.target = "_blank"; a.rel = "noopener"; }
      const disegno = () => { const s = crea("span", "ante"); s.style.setProperty("--f", v.forma || 0.667); s.append(facciata(v)); return s; };
      if (v.ritaglio || v.immagine) {
        const img = new Image(); img.alt = ""; img.loading = "lazy"; img.decoding = "async";
        if (v.ritaglio) img.className = "ritaglio";
        img.onerror = () => img.replaceWith(disegno());
        img.src = RADICE + (v.ritaglio || v.immagine); 
        const faccia = crea("span", "faccia"); faccia.append(img); quadro.append(faccia);
        if (v.ritaglio && v.formaGiro) faccia.classList.add("largo");
        altroLato(faccia, v.ritaglio ? v.ritaglioAltro : v.altro);
      } else quadro.append(disegno());
      a.append(quadro, crea("strong", "", v.breve || v.titolo), crea("small", "", v.anno));
      li.append(a); lista.append(li);
      (v.tag || []).forEach(t => { quanti[t] = (quanti[t] || 0) + 1; });
      pezzi.push({ li, sez, tag: v.tag || [], testo: liscia([v.titolo, v.breve, v.anno, v.testo, v.cerca, nome, ...(v.tag || []).map(t => "#" + t + " " + t.replace(/-/g, " "))].filter(Boolean).join(" ")) });
    });
  });

  function bottone(t) {
    const b = crea("button", "tag", "#" + t); b.type = "button"; b.dataset.tag = t;
    b.append(crea("small", "", String(quanti[t])));
    b.addEventListener("click", () => { tag = tag === t ? "" : t; filtra(); });
    return b;
  }
  const primi = [L("fascismo", "fascism"), "mussolini"].filter(t => quanti[t]); // i piu' cercati stanno sempre davanti
  elenco.append(...primi.map(bottone), ...Object.keys(quanti).filter(t => quanti[t] > 2 && !primi.includes(t)).sort((a, b) => quanti[b] - quanti[a] || a.localeCompare(b)).slice(0, 12).map(bottone));

  function filtra(inizio) {
    const parole = liscia(campo.value).split(" ").filter(p => p && p !== "#"), attivo = !!(tag || parole.length);
    const per = new Map(pareti.map(s => [s, 0])); let tot = 0;
    pezzi.forEach(p => {
      const si = (!tag || p.tag.includes(tag)) && parole.every(x => p.testo.includes(x));
      p.li.hidden = !si; if (si) { tot++; per.set(p.sez, per.get(p.sez) + 1); }
    });
    pareti.forEach(s => {
      const n = per.get(s), q = s.querySelector(".quanti"), voce = indice.querySelector(`[data-vai="${s.dataset.categoria}"]`);
      s.hidden = attivo && !n;
      if (q) q.textContent = n === 1 ? L("1 pezzo", "1 piece") : n + L(" pezzi", " pieces");
      if (voce) { voce.querySelector("small").textContent = n; voce.classList.toggle("zero", !n); voce.tabIndex = n ? 0 : -1; }
    });
    conta.textContent = attivo ? `${tot} ${L("su", "of")} ${pezzi.length}` : `${pezzi.length} ${L("pezzi", "pieces")}`;
    pulisci.hidden = !attivo; niente.hidden = tot > 0;
    const c = elenco.querySelector(`[data-tag="${CSS.escape(tag)}"]`);
    elenco.querySelectorAll(".solo-ora").forEach(b => { if (b !== c) b.remove(); });
    if (tag && !c) { const b = bottone(tag); b.classList.add("solo-ora"); elenco.prepend(b); }
    elenco.querySelectorAll(".tag").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tag === tag)));
    if (inizio) return;
    // la ricerca resta nell'indirizzo: tornando da una scheda si ritrova com'era
    const u = new URL(location.href), testo = campo.value.trim();
    if (tag) u.searchParams.set("tag", tag); else u.searchParams.delete("tag");
    if (testo) u.searchParams.set("cerca", testo); else u.searchParams.delete("cerca");
    u.hash = ""; try { history.replaceState(history.state, "", u); } catch {}
  }
  let tempo;
  campo.addEventListener("input", () => { clearTimeout(tempo); tempo = setTimeout(filtra, 120); });
  campo.addEventListener("keydown", e => { if (e.key === "Enter") campo.blur(); });
  pulisci.addEventListener("click", () => { tag = ""; campo.value = ""; filtra(); campo.focus({ preventScroll: true }); });
  campo.value = indirizzo.get("cerca") || "";
  if (quanti[indirizzo.get("tag")]) tag = indirizzo.get("tag");
  filtra(true);

  // nell'indice si vede in quale categoria ci si trova
  const vista = new IntersectionObserver(v => v.forEach(x => {
    const a = indice.querySelector(`[data-vai="${x.target.id}"]`); if (!a) return;
    if (x.isIntersecting) { indice.querySelectorAll("[aria-current]").forEach(y => y.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); if (indice.scrollWidth > indice.clientWidth) indice.scrollTo({ left: a.offsetLeft - 40, behavior: fermo ? "instant" : "smooth" }); }
    else a.removeAttribute("aria-current");
  }), { rootMargin: "-120px 0px -75% 0px" });
  pareti.forEach(s => vista.observe(s));
})();
