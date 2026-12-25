/* Statistiche: Microsoft Clarity e Google Analytics 4, come da manuale Studio Digital Italia.
   Con i due codici vuoti e' tutto spento: niente avviso cookie e nessun contatto con altri siti.
   Scrivendo almeno un codice compaiono l'avviso, "Preferenze cookie" in fondo e il testo giusto nella pagina Privacy.
   Le statistiche partono SOLO dopo il consenso. I codici sono pubblici, non sono password. */
const STATISTICHE = {
  clarity: "zyoklnnul8",
  google: "G-6WF0ZW35M0"
};
document.documentElement.dataset.statistiche = STATISTICHE.clarity || STATISTICHE.google ? "si" : "no";

/* Lingua: sta qui perche' questo file si apre prima della pagina, in tutte le pagine.
   Chi tocca EN o IT resta in quella lingua anche tornando indietro, e alla visita dopo.
   La scelta sta solo sul dispositivo di chi visita. "?testo=it" apre l'italiano senza cambiarla. */
(() => {
  const CHIAVE = "custode-lingua", qui = document.documentElement.lang;
  const verso = pagina => { const u = new URL(location.href); u.searchParams.delete("tag"); location.replace(pagina + u.search + u.hash); }; // i tag hanno nomi diversi nelle due lingue
  const cambia = () => {
    let scelta = null; try { scelta = localStorage.getItem(CHIAVE); } catch {}
    if (!["it", "en"].includes(scelta) || scelta === qui || location.protocol === "file:" || new URLSearchParams(location.search).has("testo")) return;
    const altra = document.querySelector(`link[rel=alternate][hreflang=${scelta}]`);
    if (altra) verso(new URL(altra.href).pathname);
  };
  cambia();
  addEventListener("pageshow", e => e.persisted && cambia());
  document.addEventListener("click", e => {
    const a = e.target.closest("a.lingua"); if (!a) return;
    try { localStorage.setItem(CHIAVE, a.hreflang); } catch {}
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); verso(a.href);
  });
})();
