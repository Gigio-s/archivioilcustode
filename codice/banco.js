/* Chi siamo: foto del banco ai mercatini. Si scorre col dito o con il trackpad; qui frecce e numero. */
document.querySelectorAll(".banco").forEach(banco => {
  const striscia = banco.querySelector(".banco-foto"), foto = [...striscia.children];
  const comandi = banco.querySelector(".banco-comandi"), numero = banco.querySelector(".banco-numero");
  const passo = () => foto[1].offsetLeft - foto[0].offsetLeft;
  const attuale = () => Math.round(striscia.scrollLeft / passo());
  if (foto.length < 2) return;
  comandi.hidden = false;
  comandi.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const n = (attuale() + Number(b.dataset.verso) + foto.length) % foto.length; // dopo l'ultima si torna alla prima
    striscia.scrollTo({ left: n * passo(), behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
  });
  striscia.addEventListener("scroll", () => {
    const x = `${attuale() + 1} / ${foto.length}`; if (numero.textContent !== x) numero.textContent = x;
  }, { passive: true });
});
