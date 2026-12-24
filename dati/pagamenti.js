/* Negozio: qui si apre e si chiude.
   aperto: false = si vede "apre a breve" e il libro rimanda ad Amazon
   aperto: true  = carrello e pagamenti attivi (servono anche gli altri due campi)
   Qui vanno solo dati pubblici. Il codice PayPal e' quello pubblico di ramacciatovintage.it: stesso conto, i due siti restano separati. I codici segreti NON vanno mai scritti in questa cartella. */
const NEGOZIO = {
  aperto: false,
  paypal_client_id: "AVi_0k_3cMqXNb36NhKDYRXLsk3WGsG7-Va01H8nSXra1OutsLpJc0svDtMD5PhpAUPdStRfuCFdTn8t",
  worker_url: "https://custode-negozio.ramacciatoluca.workers.dev"
};
document.documentElement.dataset.negozio = NEGOZIO.aperto ? "aperto" : "chiuso";
