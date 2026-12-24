/* FOTO DELLA GRIGLIA
   Per cambiare una foto: metti il file in img/foto/ e scrivi qui il suo nome.
   forma: "alta" (3:4) oppure "larga" (4:3)
   tipo:  libri, film, musica, documenti, monete, oggetti  (serve ai pulsanti della home)
   zoom:  facoltativo, avvicina l'oggetto (1.5 = una volta e mezza)
   testo: compare passando sopra la foto
   Se la foto manca, al suo posto si vede il disegno con lo stesso nome (img/disegni) */
const FOTO = [
  { file: "libro.webp", forma: "alta",  tipo: "libri",     testo: "Libro rilegato" },
  { file: "moneta.webp", forma: "larga", tipo: "monete",    testo: "Moneta" },
  { file: "pellicola.webp", forma: "alta",  tipo: "film",      testo: "Pellicola", zoom: 1.15 },
  { file: "lettera.webp", forma: "larga", tipo: "documenti", testo: "Lettera" },
  { file: "francobollo.webp", forma: "alta",  tipo: "monete",    testo: "Francobollo", zoom: 1.75 },
  { file: "chiave.webp", forma: "alta",  tipo: "oggetti",   testo: "Chiave" },
  { file: "disco.webp", forma: "alta",  tipo: "musica",    testo: "Disco" },
  { file: "scaffale.webp", forma: "larga", tipo: "libri",     testo: "Scaffale" },
  { file: "mappa.webp", forma: "alta",  tipo: "documenti", testo: "Mappa", zoom: 1.1 },
  { file: "fotografia.webp", forma: "alta",  tipo: "documenti", testo: "Fotografia", zoom: 1.7 },
  { file: "libro-aperto.webp", forma: "larga", tipo: "libri",     testo: "Libro aperto" },
  { file: "medaglia.webp", forma: "alta",  tipo: "oggetti",   testo: "Medaglia" },
  { file: "spartito.webp", forma: "alta",  tipo: "musica",    testo: "Spartito" },
  { file: "cartolina.webp", forma: "larga", tipo: "documenti", testo: "Cartolina" },
  { file: "bobina.webp", forma: "alta",  tipo: "film",      testo: "Bobina", zoom: 1.25 },
  { file: "calamaio.webp", forma: "alta",  tipo: "oggetti",   testo: "Calamaio", zoom: 1.2 },
  { file: "manoscritto.webp", forma: "alta",  tipo: "documenti", testo: "Manoscritto" },
  { file: "scatola.webp", forma: "alta",  tipo: "documenti", testo: "Scatola d'archivio" }
];
