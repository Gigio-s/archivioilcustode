/* Statistiche: Microsoft Clarity e Google Analytics 4, come da manuale Studio Digital Italia.
   Con i due codici vuoti e' tutto spento: niente avviso cookie e nessun contatto con altri siti.
   Scrivendo almeno un codice compaiono l'avviso, "Preferenze cookie" in fondo e il testo giusto nella pagina Privacy.
   Le statistiche partono SOLO dopo il consenso. I codici sono pubblici, non sono password. */
const STATISTICHE = {
  clarity: "",  // esempio: "abc123xyz"
  google: ""    // esempio: "G-XXXXXXXXXX"
};
document.documentElement.dataset.statistiche = STATISTICHE.clarity || STATISTICHE.google ? "si" : "no";
