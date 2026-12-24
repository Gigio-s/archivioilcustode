// Carrello e pagamento. I libri in vendita stanno in dati/prodotti.js
const RADICE = document.documentElement.dataset.radice || ""; // "../" nelle sottocartelle
const CHIAVE = "custode_carrello";
const euro = n => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
// Nel carrello ogni titolo e' codice + versione, per esempio "36i"
const trova = c => { const p = PRODOTTI.find(x => x.codice === c.slice(0, -1)), v = p && p.versioni.find(x => x.id === c.slice(-1)); return v && p.attivo && p.prezzo > 0 ? { ...p, v } : null; };
const leggi = () => { if (!NEGOZIO.aperto) return []; try { const v = JSON.parse(localStorage.getItem(CHIAVE)); return Array.isArray(v) ? v.filter(id => typeof id === "string" && trova(id)) : []; } catch { return []; } };
const scrivi = ids => { try { localStorage.setItem(CHIAVE, JSON.stringify(ids)); } catch {} aggiorna(); };

function borsa() {
  const n = leggi().length, b = document.querySelector(".borsa");
  if (b) { b.hidden = !n; b.textContent = n; b.setAttribute("aria-label", `Carrello: ${n} ${n === 1 ? "titolo" : "titoli"}`); }
}
// Dove c'è data-prodotto compare lo stato oppure il tasto per comprare: decide dati/prodotti.js
document.querySelectorAll("[data-prodotto]").forEach(z => {
  const p = PRODOTTI.find(x => x.id === z.dataset.prodotto), corto = !!z.closest(".collana");
  if (!p) return;
  if (!NEGOZIO.aperto || !p.attivo || !(p.prezzo > 0)) { const s = z.querySelector(".stato, .attesa"); if (s && p.prezzo > 0) s.textContent = "In preparazione, " + euro(p.prezzo); return; }
  if (corto && p.versioni.length > 1) { // nell'elenco si va alla pagina, dove si sceglie la versione
    const a = document.createElement("a"); a.className = "tasto"; a.href = RADICE + p.pagina + "#compra"; a.textContent = "Scegli, " + euro(p.prezzo); a.setAttribute("aria-label", `${p.nome}: scegli la versione, ${euro(p.prezzo)}`);
    return z.replaceChildren(a);
  }
  const b = document.createElement("button");
  b.type = "button"; b.className = "tasto"; b.dataset.aggiungi = p.codice + p.versioni[0].id;
  b.dataset.testo = "Compra, " + euro(p.prezzo);
  z.replaceChildren(b); if (!corto) z.id = "compra";
});
// Scelta della versione: cambia la copertina, la spiegazione e quello che si compra
document.querySelectorAll("[data-versioni]").forEach(f => {
  const p = PRODOTTI.find(x => x.id === f.dataset.versioni), img = document.querySelector(".edizione .copertina-vera"), nota = f.querySelector(".nota-versione");
  const cambia = () => {
    const i = f.querySelector("input:checked"); if (!i) return;
    if (img.getAttribute("src") !== i.dataset.copertina) img.src = i.dataset.copertina;
    nota.textContent = i.dataset.nota;
    const b = document.querySelector(`[data-prodotto="${p.id}"] [data-aggiungi]`); if (b) { b.dataset.aggiungi = p.codice + i.value; bottoni(); }
  };
  f.addEventListener("change", cambia); cambia();
});
function bottoni() {
  document.querySelectorAll("[data-aggiungi]").forEach(b => {
    const dentro = leggi().includes(b.dataset.aggiungi);
    b.textContent = dentro ? "Vai al carrello" : b.dataset.testo;
  });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-aggiungi]");
  if (b) {
    if (!leggi().includes(b.dataset.aggiungi)) scrivi([...leggi(), b.dataset.aggiungi]);
    else location.href = RADICE + "negozio/index.html#carrello";
    return;
  }
  const t = e.target.closest("[data-togli]");
  if (t) scrivi(leggi().filter(id => id !== t.dataset.togli));
});

const cassa = document.getElementById("cassa");
function carrello() {
  if (!cassa) return;
  const codici = leggi(), righe = codici.map(trova);
  document.getElementById("vuoto").hidden = !!righe.length;
  cassa.hidden = !righe.length;
  const ul = document.getElementById("righe");
  ul.replaceChildren(...righe.map((p, i) => {
    const li = document.createElement("li");
    const img = new Image(); img.src = RADICE + p.v.immagine; img.alt = "";
    const d = document.createElement("div"), s = document.createElement("strong"), t = document.createElement("span");
    s.textContent = p.nome; t.textContent = p.v.nome + (p.v.file.length > 1 ? ", PDF e Kindle" : ", PDF"); d.append(s, t);
    const x = document.createElement("button"); x.type = "button"; x.dataset.togli = codici[i]; x.textContent = "Togli"; x.setAttribute("aria-label", `Togli ${p.nome}, ${p.v.nome}`);
    const e = document.createElement("b"); e.textContent = euro(p.prezzo);
    li.append(img, d, e, x);
    return li;
  }));
  document.getElementById("totale").textContent = euro(righe.reduce((s, p) => s + p.prezzo, 0));
}
function aggiorna() { borsa(); bottoni(); carrello(); paga(); }

// PayPal
const messaggio = t => { const m = document.getElementById("messaggio"); if (m) { m.textContent = t; m.hidden = !t; } };
const chiama = async (via, corpo) => {
  const r = await fetch(NEGOZIO.worker_url.replace(/\/$/, "") + via, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.errore || "Qualcosa non ha funzionato. Riprovate fra poco.");
  return d;
};
let pronto = false;
function paga() { // PayPal si carica solo quando c'è qualcosa nel carrello
  if (!cassa || pronto || !NEGOZIO.aperto || !leggi().length) return;
  pronto = true;
  const ok = document.getElementById("consenso"), zona = document.getElementById("paypal");
  if (!NEGOZIO.paypal_client_id || !NEGOZIO.worker_url) return messaggio("Il pagamento non è ancora attivo: il negozio apre a breve.");
  const s = document.createElement("script");
  s.src = "https://www.paypal.com/sdk/js?currency=EUR&locale=it_IT&client-id=" + encodeURIComponent(NEGOZIO.paypal_client_id);
  s.onerror = () => messaggio("PayPal non si è caricato. Ricaricate la pagina.");
  s.onload = () => paypal.Buttons({
    onInit: (_, a) => { if (!ok.checked) a.disable(); ok.addEventListener("change", () => { ok.checked ? a.enable() : a.disable(); messaggio(""); }); },
    onClick: () => { if (!ok.checked) messaggio("Prima di pagare serve la spunta qui sopra."); },
    createOrder: async () => { messaggio(""); return (await chiama("/crea", { articoli: leggi(), consenso: ok.checked })).id; },
    onApprove: async d => { await chiama("/incassa", { ordine: d.orderID }); scrivi([]); location.href = RADICE + "negozio/grazie.html?ordine=" + encodeURIComponent(d.orderID); },
    onError: e => messaggio(e && e.message && !/zoid|paypal/i.test(e.message) ? e.message : "Il pagamento non si è completato. Prima di riprovare controllate su PayPal se risulta già un addebito.")
  }).render(zona);
  document.head.append(s);
}

// Pagina di ringraziamento: chiede i link per scaricare
const consegna = document.getElementById("consegna");
if (consegna) {
  const ordine = new URLSearchParams(location.search).get("ordine");
  if (!ordine || !NEGOZIO.worker_url) consegna.textContent = "Ordine non trovato. Se avete pagato, scriveteci: vi mandiamo il file.";
  else chiama("/incassa", { ordine }).then(d => {
    consegna.replaceChildren(...d.file.map(f => { const a = document.createElement("a"); a.className = "tasto"; a.href = f.link; a.textContent = `Scarica ${f.nome}` + (f.tipo ? `, ${f.tipo}` : ""); return a; }));
    document.getElementById("numero").textContent = "Numero d’ordine: " + ordine + ". " + (d.email ? "Vi abbiamo mandato i link anche a " + d.email + ". " : "") + "Conservate questa pagina tra i preferiti.";
  }).catch(e => { consegna.textContent = e.message; });
}

aggiorna();
