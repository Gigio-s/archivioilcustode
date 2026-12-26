# Il Custode - archivioilcustode.it

Versione 13, 25/12/2026. Adattata al "Manuale di creazione siti web" di Studio Digital Italia, v1.2.
Sito statico HTML + CSS + JS, senza framework. Questa cartella e' il contenuto della repo.
Questo file non si legge dal sito: netlify.toml lo blocca.

## Dove si cambia cosa
- dati/titoli.js: titoli dell'archivio. "tag" sono le etichette con il cancelletto, "cerca" le parole in piu' che la ricerca trova. Se si cambia un tag, cambiarlo anche nella scheda (riga "etichette")
- archivio/index.html: la pagina "Tutto l'archivio". Si riempie da sola da dati/titoli.js (codice in codice/archivio.js). Quando una categoria vuota riceve i primi titoli, la sua sezione va aggiornata copiando quella di un'altra
- Categorie: dal 25/12/2026 c'e' anche "Spille e giocattoli" (colore --salvia). Per una categoria nuova servono: pagina in archivio/, menu di tutte le pagine, riga in index.html, sezione in archivio/index.html, disegno in img/disegni, colore in stile.css
- dati/prodotti.js: libri in vendita e prezzi. Il prezzo si scrive solo li'
- dati/griglia.js: foto della prima pagina
- dati/pagamenti.js: negozio aperto o chiuso
- dati/statistiche.js: codici Clarity e Google Analytics. Vuoti = tutto spento, niente avviso cookie

## Frase fissa per l'edizione, in tutte le schede dei libri
- Traduzioni: "Nuova traduzione italiana dall'originale [lingua], realizzata con l'aiuto dell'intelligenza artificiale. Esce solo dopo essere stata revisionata e approvata."
- Trascrizioni: "Trascrizione realizzata con l'aiuto dell'intelligenza artificiale, revisionata e approvata prima dell'uscita."
- Mai scrivere "da una persona" o il nome di Luca

## Italiano e inglese (25/12/2026)
- Le pagine inglesi stanno in en/, con gli stessi nomi di quelle italiane. In alto c'e' EN o IT: porta alla stessa pagina nell'altra lingua
- Il sito si ricorda la lingua scelta (codice in fondo a dati/statistiche.js): anche tornando indietro si resta in quella lingua. Per far aprire apposta il testo italiano si aggiunge ?testo=it al link
- Si modifica solo la pagina italiana. en/, dati/titoli-en.js, dati/prodotti-en.js e dati/griglia-en.js li rifa' il programma di traduzione (Custode 2027, "fuori dal sito", "traduzione inglese.zip"), che avvisa se manca una frase
- Foto, stile e prezzi sono gli stessi per le due lingue: non ci sono copie
- Nelle pagine inglesi dei libri e' gia' scelta la versione in inglese moderno, con la sua copertina
- Da tradurre quando apre il negozio: email e avvisi del worker

## Negozio: tre collane e tre versioni (25/12/2026)
- Collane: "Dai nostri originali" (carta che abbiamo noi), "Ritrovati sul web" (scansioni trovate online, per esempio Vicenza 1909), "Classici" (45 libri)
- Versioni: italiano, originale, inglese moderno. Si scelgono nella pagina del libro: cambiano copertina e file. Il prezzo vale per una versione
- Prezzi decisi il 24/12: classici 1,99, Vicenza 4,99, Note sul puntamento 3,99. Su Amazon KDP (ebook e cartaceo) costeranno di piu'
- Tutti "In preparazione". Un libro si vende solo dopo l'ok di Luca: in dati/prodotti.js attivo: true. Tasto e carrello si accendono da soli
- Due file per versione, PDF ed EPUB. Nomi: codice-del-libro, codice-originale, codice-moderno. Li consegna il worker, che sta fuori da questa cartella (Custode 2027, "fuori dal sito", "pagamenti")

## Decisioni e deroghe al manuale
- Cartelle in italiano (codice, dati, font, img) invece di assets/: struttura gia' approvata da Luca
- Statistiche accese dal 25/12/2026: Clarity e Google Analytics 4, solo dopo il consenso
- Niente link alla piattaforma ODR: l'Unione europea l'ha chiusa il 20/7/2025
- Contatti: si conservano 12 mesi. E' una proposta, la conferma Luca
- Nessun modulo sul sito: meno dati raccolti

## Prima di andare online
- [x] P.IVA, sede (Vicenza), email e WhatsApp: presi da ramacciatovintage.it e l2traslochi.it
- [ ] Prima di accendere il negozio: indirizzo completo in Condizioni di vendita (serve per la vendita a distanza)
- [x] Testo di Chi siamo: scritto da Luca il 24/12. Il riquadro della foto e' stato tolto: si rimette quando c'e' una foto vera
- [ ] Frase del progetto in index.html: scriverla e togliere "hidden". Facoltativa
- [x] Data in fondo alla Privacy: 24/12/2026
- [ ] Privacy da consulente, Condizioni di vendita dal commercialista (servono quando apre il negozio)
- [x] Fatto: noindex, nofollow diventa index, follow in tutte le pagine tranne 404.html e negozio/grazie.html
- [x] Tolti dalla pagina Film: Louisiana Story, Morocco, The Big Trail. Gli altri film non sono stati controllati
- [ ] Ok di Luca, poi push

## Dopo che e' online
- [ ] HTTPS attivo e un solo indirizzo: www rimanda a archivioilcustode.it
- [ ] securityheaders.com e PageSpeed da telefono
- [ ] Content-Security-Policy: se la console del browser non segnala nulla, togliere "-Report-Only" in netlify.toml
- [ ] Search Console e sitemap. Google Business Profile solo se serve: non c'e' una sede aperta al pubblico

## Indirizzi da aggiungere alla Content-Security-Policy
- Negozio: script-src, connect-src, frame-src https://www.paypal.com; img-src https://www.paypalobjects.com;
  connect-src e form-action con l'indirizzo del worker
- Clarity e Analytics: gia' aggiunti il 25/12/2026
Gli elenchi dei fornitori cambiano: controllare in modalita' Report-Only prima di attivare.

## Immagini create con intelligenza artificiale (Higgsfield)
Tutte quelle in img/foto. Ricavati da quelle o disegnati da noi: img/disegni.
Vere: img/mercatini (il banco di Luca, codice/banco.js le fa scorrere) e img/copertine (il libro del 1918). Fotogrammi dei film: img/film.
Sul sito e' scritto in prima pagina, nel negozio, in fondo a ogni pagina e in Come lavoriamo.

## Mappa dei dati personali
- Visita: Netlify, dati tecnici
- Contatto diretto: email o WhatsApp, solo quando lo inseriamo
- Acquisto (negozio spento): PayPal, Cloudflare, Resend
- Statistiche, solo con il consenso: Microsoft, Google

## Lente e foto dentro le schede (26/12/2026)
- Tutte le foto delle schede degli oggetti si toccano e si aprono grandi: codice/ingrandisci.js, lo carica sito.js solo dove serve
- Versione piu' definita (2400x3200): stesso nome del file in img/oggetti, dentro img/grandi. Nella scheda l'immagine ha la parola data-grande. Anche li' nomi, firme e volti dei minori vanno coperti
- Una foto che non ha una pagina sua puo' avere i tag e comparire in archivio: nella scheda la figura ha id="foto-nome" e la riga "etichette", in dati/titoli.js c'e' una voce con link "schede/pagina.html#foto-nome". Il link apre subito la foto
- archivio/documenti.html: la sezione "rilievo" mette in evidenza i pezzi del Ventennio, sempre con la frase di contesto. In archivio i tag fascismo e mussolini stanno per primi (codice/archivio.js)
