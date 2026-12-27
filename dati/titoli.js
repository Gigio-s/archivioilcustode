/* TUTTI I TITOLI DELL'ARCHIVIO, uno per blocco. Da qui escono gli scorrevoli delle categorie e le anteprime della home.
   Per aggiungere un titolo: copia un blocco, cambia i dati, controlla la virgola fra un blocco e l'altro.
   immagine: copertina o anteprima. Se manca, compare una copertina disegnata con sopra, titolo e anno (colore: vino, blu, film)
   forma: larghezza divisa per altezza dell'immagine (0.667 per un libro, 1.778 per un video)
   altro e ritaglioAltro: l'altro lato dell'oggetto, con e senza sfondo. Si vede passando sopra con il mouse
   tag: le etichette con il cancelletto, minuscole e senza spazi. cerca: parole in piu' che il filtro di ricerca trova (materiale, scritte) */
const VOCI = {
 "libri": [
  {
   "id": "artiglierie-1918",
   "titolo": "Note sul puntamento e tiro delle artiglierie",
   "anno": "1918",
   "testo": "Comando della 1ª Armata, 1918. Biblioteca della Grande Guerra. Riproduzione dell’originale, 44 pagine.",
   "immagine": "img/copertine/artiglierie-1918.webp",
   "forma": 0.54,
   "azione": "Portami al libro",
   "link": "schede/artiglierie-1918.html",
   "tag": [
    "grande-guerra",
    "militare",
    "artiglieria",
    "manuale",
    "nostri-originali"
   ],
   "cerca": "Comando della 1ª Armata, Comando Artiglieria 1918 Dai nostri originali"
  },
  {
   "id": "vicenza-1909",
   "titolo": "Vicenza, the Home of “The Saint”",
   "anno": "1909",
   "testo": "Mary Prichard-Agnetti, 1909. Con la prefazione di Antonio Fogazzaro. In preparazione.",
   "sopra": "Mary Prichard-Agnetti",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/vicenza-1909.html",
   "tag": [
    "vicenza",
    "fogazzaro",
    "viaggi",
    "inglese",
    "dal-web"
   ],
   "immagine": "img/copertine/classici/vicenza-1909.webp",
   "forma": 0.625,
   "cerca": "Mary Prichard-Agnetti (1870-1948), traduttrice di Fogazzaro Hodder and Stoughton, Londra 1909 Ritrovati sul web"
  },
  {
   "id": "jekyll-hyde-1886",
   "titolo": "Lo strano caso del dottor Jekyll e del signor Hyde",
   "anno": "1886",
   "testo": "Robert Louis Stevenson, 1886. Una porta senza finestre, una chiave e un uomo che nessuno sa descrivere. In preparazione.",
   "immagine": "img/copertine/classici/jekyll-hyde-1886.webp",
   "forma": 0.625,
   "sopra": "Robert Louis Stevenson",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/jekyll-hyde-1886.html",
   "tag": [
    "romanzo",
    "ottocento",
    "horror",
    "classici"
   ],
   "cerca": "Robert Louis Stevenson (1850-1894) The Strange Case of Dr. Jekyll and Mr. Hyde, 1886 Classici, numero 1"
  },
  {
   "id": "caccia-locomotiva-1881",
   "titolo": "La grande caccia alla locomotiva",
   "anno": "1881",
   "testo": "William Pittenger, 1881. Il furto del treno raccontato da chi c’era. In preparazione.",
   "immagine": "img/copertine/classici/caccia-locomotiva-1881.webp",
   "forma": 0.625,
   "sopra": "William Pittenger",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/caccia-locomotiva-1881.html",
   "tag": [
    "ottocento",
    "treni",
    "guerra-civile-americana",
    "storia-vera",
    "classici"
   ],
   "cerca": "William Pittenger (1840-1904) Capturing a Locomotive, 1881 Classici, numero 2"
  },
  {
   "id": "fantasma-dell-opera-1910",
   "titolo": "Il fantasma dell’Opera",
   "anno": "1910",
   "testo": "Gaston Leroux, 1910. Una voce dietro il muro, un palco sempre vuoto. In preparazione.",
   "immagine": "img/copertine/classici/fantasma-dell-opera-1910.webp",
   "forma": 0.625,
   "sopra": "Gaston Leroux",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/fantasma-dell-opera-1910.html",
   "tag": [
    "romanzo",
    "novecento",
    "horror",
    "mistero",
    "parigi",
    "classici"
   ],
   "cerca": "Gaston Leroux (1868-1927) Le Fantôme de l’Opéra, 1910 Classici, numero 3"
  },
  {
   "id": "mondo-perduto-1912",
   "titolo": "Il mondo perduto",
   "anno": "1912",
   "testo": "Arthur Conan Doyle, 1912. Un altopiano che il tempo ha dimenticato. In preparazione.",
   "immagine": "img/copertine/classici/mondo-perduto-1912.webp",
   "forma": 0.625,
   "sopra": "Arthur Conan Doyle",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/mondo-perduto-1912.html",
   "tag": [
    "romanzo",
    "novecento",
    "avventura",
    "fantascienza",
    "dinosauri",
    "classici"
   ],
   "cerca": "Arthur Conan Doyle (1859-1930) The Lost World, 1912 Classici, numero 4"
  },
  {
   "id": "dalla-terra-alla-luna-1865",
   "titolo": "Dalla Terra alla Luna",
   "anno": "1865",
   "testo": "Jules Verne, 1865. Un cannone, tre uomini e un bersaglio lontanissimo. In preparazione.",
   "immagine": "img/copertine/classici/dalla-terra-alla-luna-1865.webp",
   "forma": 0.625,
   "sopra": "Jules Verne",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/dalla-terra-alla-luna-1865.html",
   "tag": [
    "romanzo",
    "ottocento",
    "fantascienza",
    "spazio",
    "avventura",
    "classici"
   ],
   "cerca": "Jules Verne (1828-1905) De la Terre à la Lune, 1865 Classici, numero 5"
  },
  {
   "id": "intorno-alla-luna-1870",
   "titolo": "Intorno alla Luna",
   "anno": "1870",
   "testo": "Jules Verne, 1870. Il seguito di Dalla Terra alla Luna, visto da dentro il proiettile. In preparazione.",
   "immagine": "img/copertine/classici/intorno-alla-luna-1870.webp",
   "forma": 0.625,
   "sopra": "Jules Verne",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/intorno-alla-luna-1870.html",
   "tag": [
    "romanzo",
    "ottocento",
    "fantascienza",
    "spazio",
    "avventura",
    "classici"
   ],
   "cerca": "Jules Verne (1828-1905) Autour de la Lune, 1870 Classici, numero 6"
  },
  {
   "id": "primi-uomini-sulla-luna-1901",
   "titolo": "I primi uomini sulla Luna",
   "anno": "1901",
   "testo": "H. G. Wells, 1901. Un inventore distratto, un socio pieno di debiti e una sfera. In preparazione.",
   "immagine": "img/copertine/classici/primi-uomini-sulla-luna-1901.webp",
   "forma": 0.625,
   "sopra": "H. G. Wells",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/primi-uomini-sulla-luna-1901.html",
   "tag": [
    "romanzo",
    "novecento",
    "fantascienza",
    "spazio",
    "classici"
   ],
   "cerca": "H. G. Wells (1866-1946) The First Men in the Moon, 1901 Classici, numero 7"
  },
  {
   "id": "alice-1865",
   "titolo": "Alice nel Paese delle Meraviglie",
   "anno": "1865",
   "testo": "Lewis Carroll, 1865. Un coniglio con l’orologio e un mondo senza regole. In preparazione.",
   "immagine": "img/copertine/classici/alice-1865.webp",
   "forma": 0.625,
   "sopra": "Lewis Carroll",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/alice-1865.html",
   "tag": [
    "ottocento",
    "fantastico",
    "ragazzi",
    "classici"
   ],
   "cerca": "Lewis Carroll (1832-1898) Alice’s Adventures in Wonderland, 1865 Classici, numero 8"
  },
  {
   "id": "carmilla-1872",
   "titolo": "Carmilla",
   "anno": "1872",
   "testo": "Joseph Sheridan Le Fanu, 1872. La vampira che arrivò venticinque anni prima di Dracula. In preparazione.",
   "immagine": "img/copertine/classici/carmilla-1872.webp",
   "forma": 0.625,
   "sopra": "Joseph Sheridan Le Fanu",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/carmilla-1872.html",
   "tag": [
    "racconto",
    "ottocento",
    "horror",
    "vampiri",
    "classici"
   ],
   "cerca": "Joseph Sheridan Le Fanu (1814-1873) Carmilla, 1872 Classici, numero 11"
  },
  {
   "id": "peste-scarlatta-1912",
   "titolo": "La peste scarlatta",
   "anno": "1912",
   "testo": "Jack London, 1912. Il 2073 immaginato nel 1912. In preparazione.",
   "immagine": "img/copertine/classici/peste-scarlatta-1912.webp",
   "forma": 0.625,
   "sopra": "Jack London",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/peste-scarlatta-1912.html",
   "tag": [
    "racconto",
    "novecento",
    "fantascienza",
    "classici"
   ],
   "cerca": "Jack London (1876-1916) The Scarlet Plague, 1912 Classici, numero 13"
  },
  {
   "id": "richiamo-di-cthulhu-1928",
   "titolo": "Il richiamo di Cthulhu",
   "anno": "1928",
   "testo": "H. P. Lovecraft, 1928. Un bassorilievo, un culto e il diario di un marinaio. In preparazione.",
   "immagine": "img/copertine/classici/richiamo-di-cthulhu-1928.webp",
   "forma": 0.625,
   "sopra": "H. P. Lovecraft",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/richiamo-di-cthulhu-1928.html",
   "tag": [
    "racconto",
    "novecento",
    "horror",
    "classici"
   ],
   "cerca": "H. P. Lovecraft (1890-1937) The Call of Cthulhu, 1928 Classici, numero 14"
  },
  {
   "id": "orrore-di-dunwich-1929",
   "titolo": "L’orrore di Dunwich",
   "anno": "1929",
   "testo": "H. P. Lovecraft, 1929. Una fattoria del Massachusetts e un libro proibito. In preparazione.",
   "immagine": "img/copertine/classici/orrore-di-dunwich-1929.webp",
   "forma": 0.625,
   "sopra": "H. P. Lovecraft",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/orrore-di-dunwich-1929.html",
   "tag": [
    "racconto",
    "novecento",
    "horror",
    "classici"
   ],
   "cerca": "H. P. Lovecraft (1890-1937) The Dunwich Horror, 1929 Classici, numero 15"
  },
  {
   "id": "salici-1907",
   "titolo": "I salici",
   "anno": "1907",
   "testo": "Algernon Blackwood, 1907. Due amici in canoa sul Danubio, un’isola che si restringe. In preparazione.",
   "immagine": "img/copertine/classici/salici-1907.webp",
   "forma": 0.625,
   "sopra": "Algernon Blackwood",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/salici-1907.html",
   "tag": [
    "racconto",
    "novecento",
    "horror",
    "classici"
   ],
   "cerca": "Algernon Blackwood (1869-1951) The Willows, 1907 Classici, numero 16"
  },
  {
   "id": "mistero-di-bow-1892",
   "titolo": "Il grande mistero di Bow",
   "anno": "1892",
   "testo": "Israel Zangwill, 1892. Uno dei primi gialli della camera chiusa. In preparazione.",
   "immagine": "img/copertine/classici/mistero-di-bow-1892.webp",
   "forma": 0.625,
   "sopra": "Israel Zangwill",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/mistero-di-bow-1892.html",
   "tag": [
    "romanzo",
    "ottocento",
    "giallo",
    "londra",
    "classici"
   ],
   "cerca": "Israel Zangwill (1864-1926) The Big Bow Mystery, 1892 Classici, numero 17"
  },
  {
   "id": "xipehuz-1887",
   "titolo": "Gli Xipehuz",
   "anno": "1887",
   "testo": "J.-H. Rosny aîné, 1887. Uomini della preistoria contro forme che non sono vive come noi. In preparazione.",
   "immagine": "img/copertine/classici/xipehuz-1887.webp",
   "forma": 0.625,
   "sopra": "J.-H. Rosny aîné",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/xipehuz-1887.html",
   "tag": [
    "racconto",
    "ottocento",
    "fantascienza",
    "preistoria",
    "classici"
   ],
   "cerca": "J.-H. Rosny aîné (1856-1940) Les Xipéhuz, 1887 Classici, numero 18"
  },
  {
   "id": "uomo-e-cio-che-pensa-1903",
   "titolo": "L’uomo è ciò che pensa",
   "anno": "1903",
   "testo": "James Allen, 1903. Sette capitoli brevi sul peso dei pensieri. In preparazione.",
   "immagine": "img/copertine/classici/uomo-e-cio-che-pensa-1903.webp",
   "forma": 0.625,
   "sopra": "James Allen",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/uomo-e-cio-che-pensa-1903.html",
   "tag": [
    "saggio",
    "novecento",
    "crescita-personale",
    "classici"
   ],
   "cerca": "James Allen (1864-1912) As a Man Thinketh, 1903 Classici, numero 19"
  },
  {
   "id": "arte-di-fare-soldi-1880",
   "titolo": "L’arte di fare soldi",
   "anno": "1880",
   "testo": "P. T. Barnum, 1880. I consigli dell’uomo del circo. In preparazione.",
   "immagine": "img/copertine/classici/arte-di-fare-soldi-1880.webp",
   "forma": 0.625,
   "sopra": "P. T. Barnum",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/arte-di-fare-soldi-1880.html",
   "tag": [
    "saggio",
    "ottocento",
    "lavoro-e-denaro",
    "classici"
   ],
   "cerca": "P. T. Barnum (1810-1891) The Art of Money Getting, 1880 Classici, numero 20"
  },
  {
   "id": "scienza-del-diventare-ricchi-1910",
   "titolo": "La scienza del diventare ricchi",
   "anno": "1910",
   "testo": "Wallace D. Wattles, 1910. Il libro del 1910 che ha ispirato The Secret. In preparazione.",
   "immagine": "img/copertine/classici/scienza-del-diventare-ricchi-1910.webp",
   "forma": 0.625,
   "sopra": "Wallace D. Wattles",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/scienza-del-diventare-ricchi-1910.html",
   "tag": [
    "saggio",
    "novecento",
    "lavoro-e-denaro",
    "crescita-personale",
    "classici"
   ],
   "cerca": "Wallace D. Wattles (1860-1911) The Science of Getting Rich, 1910 Classici, numero 21"
  },
  {
   "id": "ventiquattro-ore-al-giorno-1908",
   "titolo": "Vivere con 24 ore al giorno",
   "anno": "1908",
   "testo": "Arnold Bennett, 1908. Per chi dice di non avere mai tempo. In preparazione.",
   "immagine": "img/copertine/classici/ventiquattro-ore-al-giorno-1908.webp",
   "forma": 0.625,
   "sopra": "Arnold Bennett",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/ventiquattro-ore-al-giorno-1908.html",
   "tag": [
    "saggio",
    "novecento",
    "crescita-personale",
    "classici"
   ],
   "cerca": "Arnold Bennett (1867-1931) How to Live on 24 Hours a Day, 1908 Classici, numero 22"
  },
  {
   "id": "carta-da-parati-gialla-1892",
   "titolo": "La carta da parati gialla",
   "anno": "1892",
   "testo": "Charlotte Perkins Gilman, 1892. Una stanza, una cura e un disegno che si muove. In preparazione.",
   "immagine": "img/copertine/classici/carta-da-parati-gialla-1892.webp",
   "forma": 0.625,
   "sopra": "Charlotte Perkins Gilman",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/carta-da-parati-gialla-1892.html",
   "tag": [
    "racconto",
    "ottocento",
    "horror",
    "classici"
   ],
   "cerca": "Charlotte Perkins Gilman (1860-1935) The Yellow Wallpaper, 1892 Classici, numero 23"
  },
  {
   "id": "zampa-di-scimmia-1902",
   "titolo": "La zampa di scimmia",
   "anno": "1902",
   "testo": "W. W. Jacobs, 1902. Tre desideri, e il loro prezzo. In preparazione.",
   "immagine": "img/copertine/classici/zampa-di-scimmia-1902.webp",
   "forma": 0.625,
   "sopra": "W. W. Jacobs",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/zampa-di-scimmia-1902.html",
   "tag": [
    "racconto",
    "novecento",
    "horror",
    "classici"
   ],
   "cerca": "W. W. Jacobs (1863-1943) The Monkey’s Paw, 1902 Classici, numero 24"
  },
  {
   "id": "wendigo-1910",
   "titolo": "Il Wendigo",
   "anno": "1910",
   "testo": "Algernon Blackwood, 1910. Qualcosa chiama per nome, nei boschi del Canada. In preparazione.",
   "immagine": "img/copertine/classici/wendigo-1910.webp",
   "forma": 0.625,
   "sopra": "Algernon Blackwood",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/wendigo-1910.html",
   "tag": [
    "racconto",
    "novecento",
    "horror",
    "classici"
   ],
   "cerca": "Algernon Blackwood (1869-1951) The Wendigo, 1910 Classici, numero 25"
  },
  {
   "id": "vampiro-1819",
   "titolo": "Il vampiro",
   "anno": "1819",
   "testo": "John William Polidori, 1819. Nato nella stessa estate di Frankenstein. In preparazione.",
   "immagine": "img/copertine/classici/vampiro-1819.webp",
   "forma": 0.625,
   "sopra": "John William Polidori",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/vampiro-1819.html",
   "tag": [
    "racconto",
    "ottocento",
    "horror",
    "vampiri",
    "classici"
   ],
   "cerca": "John William Polidori (1795-1821) The Vampyre, 1819 Classici, numero 26"
  },
  {
   "id": "grande-dio-pan-1894",
   "titolo": "Il grande dio Pan",
   "anno": "1894",
   "testo": "Arthur Machen, 1894. Un esperimento nel Galles e una donna a Londra. In preparazione.",
   "immagine": "img/copertine/classici/grande-dio-pan-1894.webp",
   "forma": 0.625,
   "sopra": "Arthur Machen",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/grande-dio-pan-1894.html",
   "tag": [
    "racconto",
    "ottocento",
    "horror",
    "classici"
   ],
   "cerca": "Arthur Machen (1863-1947) The Great God Pan, 1894 Classici, numero 27"
  },
  {
   "id": "horla-1887",
   "titolo": "L’Horla",
   "anno": "1887",
   "testo": "Guy de Maupassant, 1887. Il diario di un uomo che non è più solo in casa. In preparazione.",
   "immagine": "img/copertine/classici/horla-1887.webp",
   "forma": 0.625,
   "sopra": "Guy de Maupassant",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/horla-1887.html",
   "tag": [
    "racconto",
    "ottocento",
    "horror",
    "classici"
   ],
   "cerca": "Guy de Maupassant (1850-1893) Le Horla, 1887 Classici, numero 28"
  },
  {
   "id": "venere-d-ille-1837",
   "titolo": "La Venere d’Ille",
   "anno": "1837",
   "testo": "Prosper Mérimée, 1837. Una statua di bronzo, un anello, un matrimonio di venerdì. In preparazione.",
   "immagine": "img/copertine/classici/venere-d-ille-1837.webp",
   "forma": 0.625,
   "sopra": "Prosper Mérimée",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/venere-d-ille-1837.html",
   "tag": [
    "racconto",
    "ottocento",
    "horror",
    "classici"
   ],
   "cerca": "Prosper Mérimée (1803-1870) La Vénus d’Ille, 1837 Classici, numero 29"
  },
  {
   "id": "sleepy-hollow-1820",
   "titolo": "La leggenda di Sleepy Hollow",
   "anno": "1820",
   "testo": "Washington Irving, 1820. Il maestro di scuola e il Cavaliere senza testa. In preparazione.",
   "immagine": "img/copertine/classici/sleepy-hollow-1820.webp",
   "forma": 0.625,
   "sopra": "Washington Irving",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/sleepy-hollow-1820.html",
   "tag": [
    "racconto",
    "ottocento",
    "horror",
    "classici"
   ],
   "cerca": "Washington Irving (1783-1859) The Legend of Sleepy Hollow, 1820 Classici, numero 30"
  },
  {
   "id": "fantasma-di-canterville-1887",
   "titolo": "Il fantasma di Canterville",
   "anno": "1887",
   "testo": "Oscar Wilde, 1887. Un fantasma inglese contro una famiglia americana. In preparazione.",
   "immagine": "img/copertine/classici/fantasma-di-canterville-1887.webp",
   "forma": 0.625,
   "sopra": "Oscar Wilde",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/fantasma-di-canterville-1887.html",
   "tag": [
    "racconto",
    "ottocento",
    "umorismo",
    "ragazzi",
    "classici"
   ],
   "cerca": "Oscar Wilde (1854-1900) The Canterville Ghost, 1887 Classici, numero 31"
  },
  {
   "id": "cella-13-1905",
   "titolo": "Il problema della cella 13",
   "anno": "1905",
   "testo": "Jacques Futrelle, 1905. Una scommessa: uscire di prigione solo pensando. In preparazione.",
   "immagine": "img/copertine/classici/cella-13-1905.webp",
   "forma": 0.625,
   "sopra": "Jacques Futrelle",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/cella-13-1905.html",
   "tag": [
    "racconto",
    "novecento",
    "giallo",
    "classici"
   ],
   "cerca": "Jacques Futrelle (1875-1912) The Problem of Cell 13, 1905 Classici, numero 32"
  },
  {
   "id": "disobbedienza-civile-1849",
   "titolo": "La disobbedienza civile",
   "anno": "1849",
   "testo": "Henry David Thoreau, 1849. Una notte in prigione per una tassa non pagata. In preparazione.",
   "immagine": "img/copertine/classici/disobbedienza-civile-1849.webp",
   "forma": 0.625,
   "sopra": "Henry David Thoreau",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/disobbedienza-civile-1849.html",
   "tag": [
    "saggio",
    "ottocento",
    "politica",
    "classici"
   ],
   "cerca": "Henry David Thoreau (1817-1862) Civil Disobedience, 1849 Classici, numero 33"
  },
  {
   "id": "bartleby-1853",
   "titolo": "Bartleby lo scrivano",
   "anno": "1853",
   "testo": "Herman Melville, 1853. «Preferirei di no». In preparazione.",
   "immagine": "img/copertine/classici/bartleby-1853.webp",
   "forma": 0.625,
   "sopra": "Herman Melville",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/bartleby-1853.html",
   "tag": [
    "racconto",
    "ottocento",
    "classici"
   ],
   "cerca": "Herman Melville (1819-1891) Bartleby, the Scrivener, 1853 Classici, numero 35"
  },
  {
   "id": "metamorfosi-1915",
   "titolo": "La metamorfosi",
   "anno": "1915",
   "testo": "Franz Kafka, 1915. Una mattina Gregor Samsa si sveglia diverso. In preparazione.",
   "immagine": "img/copertine/classici/metamorfosi-1915.webp",
   "forma": 0.625,
   "sopra": "Franz Kafka",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/metamorfosi-1915.html",
   "tag": [
    "racconto",
    "novecento",
    "classici"
   ],
   "cerca": "Franz Kafka (1883-1924) Die Verwandlung, 1915 Classici, numero 36"
  },
  {
   "id": "profeta-1923",
   "titolo": "Il profeta",
   "anno": "1923",
   "testo": "Kahlil Gibran, 1923. Ventisei discorsi prima di una partenza. In preparazione.",
   "immagine": "img/copertine/classici/profeta-1923.webp",
   "forma": 0.625,
   "sopra": "Kahlil Gibran",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/profeta-1923.html",
   "tag": [
    "poesia",
    "novecento",
    "classici"
   ],
   "cerca": "Kahlil Gibran (1883-1931) The Prophet, 1923 Classici, numero 37"
  },
  {
   "id": "flatlandia-1884",
   "titolo": "Flatlandia",
   "anno": "1884",
   "testo": "Edwin A. Abbott, 1884. La vita in un mondo senza altezza, raccontata da un Quadrato. In preparazione.",
   "immagine": "img/copertine/classici/flatlandia-1884.webp",
   "forma": 0.625,
   "sopra": "Edwin A. Abbott",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/flatlandia-1884.html",
   "tag": [
    "romanzo",
    "ottocento",
    "fantascienza",
    "matematica",
    "classici"
   ],
   "cerca": "Edwin A. Abbott (1838-1926) Flatland, 1884 Classici, numero 38"
  },
  {
   "id": "messaggio-a-garcia-1899",
   "titolo": "Un messaggio a Garcia",
   "anno": "1899",
   "testo": "Elbert Hubbard, 1899. Poche pagine sul lavoro, ristampate in tutto il mondo. In preparazione.",
   "immagine": "img/copertine/classici/messaggio-a-garcia-1899.webp",
   "forma": 0.625,
   "sopra": "Elbert Hubbard",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/messaggio-a-garcia-1899.html",
   "tag": [
    "saggio",
    "ottocento",
    "lavoro-e-denaro",
    "classici"
   ],
   "cerca": "Elbert Hubbard (1856-1915) A Message to Garcia, 1899 Classici, numero 39"
  },
  {
   "id": "re-in-giallo-1895",
   "titolo": "Il re in giallo",
   "anno": "1895",
   "testo": "Robert W. Chambers, 1895. Il libro che nessuno dovrebbe finire di leggere. In preparazione.",
   "immagine": "img/copertine/classici/re-in-giallo-1895.webp",
   "forma": 0.625,
   "sopra": "Robert W. Chambers",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/re-in-giallo-1895.html",
   "tag": [
    "racconti",
    "ottocento",
    "horror",
    "parigi",
    "classici"
   ],
   "cerca": "Robert W. Chambers (1865-1933) The King in Yellow, 1895 Classici, numero 40"
  },
  {
   "id": "giro-di-vite-1898",
   "titolo": "Il giro di vite",
   "anno": "1898",
   "testo": "Henry James, 1898. Due bambini, una casa isolata e un dubbio. In preparazione.",
   "immagine": "img/copertine/classici/giro-di-vite-1898.webp",
   "forma": 0.625,
   "sopra": "Henry James",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/giro-di-vite-1898.html",
   "tag": [
    "romanzo",
    "ottocento",
    "horror",
    "classici"
   ],
   "cerca": "Henry James (1843-1916) The Turn of the Screw, 1898 Classici, numero 41"
  },
  {
   "id": "casa-sull-abisso-1908",
   "titolo": "La casa sull’abisso",
   "anno": "1908",
   "testo": "William Hope Hodgson, 1908. Un manoscritto trovato tra le rovine. In preparazione.",
   "immagine": "img/copertine/classici/casa-sull-abisso-1908.webp",
   "forma": 0.625,
   "sopra": "William Hope Hodgson",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/casa-sull-abisso-1908.html",
   "tag": [
    "romanzo",
    "novecento",
    "horror",
    "classici"
   ],
   "cerca": "William Hope Hodgson (1877-1918) The House on the Borderland, 1908 Classici, numero 42"
  },
  {
   "id": "fantasmi-di-un-antiquario-1904",
   "titolo": "Storie di fantasmi di un antiquario",
   "anno": "1904",
   "testo": "M. R. James, 1904. Otto racconti da leggere ad alta voce, d’inverno. In preparazione.",
   "immagine": "img/copertine/classici/fantasmi-di-un-antiquario-1904.webp",
   "forma": 0.625,
   "sopra": "M. R. James",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/fantasmi-di-un-antiquario-1904.html",
   "tag": [
    "racconti",
    "novecento",
    "horror",
    "classici"
   ],
   "cerca": "M. R. James (1862-1936) Ghost Stories of an Antiquary, 1904 Classici, numero 43"
  },
  {
   "id": "golem-1915",
   "titolo": "Il Golem",
   "anno": "1915",
   "testo": "Gustav Meyrink, 1915. Il vecchio ghetto di Praga, come in un sogno. In preparazione.",
   "immagine": "img/copertine/classici/golem-1915.webp",
   "forma": 0.625,
   "sopra": "Gustav Meyrink",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/golem-1915.html",
   "tag": [
    "romanzo",
    "novecento",
    "horror",
    "praga",
    "classici"
   ],
   "cerca": "Gustav Meyrink (1868-1932) Der Golem, 1915 Classici, numero 44"
  },
  {
   "id": "kwaidan-1904",
   "titolo": "Kwaidan, storie di spettri giapponesi",
   "anno": "1904",
   "testo": "Lafcadio Hearn, 1904. Vecchie storie del Giappone, raccolte da chi ci viveva. In preparazione.",
   "immagine": "img/copertine/classici/kwaidan-1904.webp",
   "forma": 0.625,
   "sopra": "Lafcadio Hearn",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/kwaidan-1904.html",
   "tag": [
    "racconti",
    "novecento",
    "horror",
    "giappone",
    "classici"
   ],
   "cerca": "Lafcadio Hearn (1850-1904) Kwaidan, 1904 Classici, numero 45"
  },
  {
   "id": "ospite-di-dracula-1914",
   "titolo": "L’ospite di Dracula",
   "anno": "1914",
   "testo": "Bram Stoker, 1914. La notte di Valpurga, vicino a Monaco. In preparazione.",
   "immagine": "img/copertine/classici/ospite-di-dracula-1914.webp",
   "forma": 0.625,
   "sopra": "Bram Stoker",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/ospite-di-dracula-1914.html",
   "tag": [
    "racconto",
    "novecento",
    "horror",
    "vampiri",
    "classici"
   ],
   "cerca": "Bram Stoker (1847-1912) Dracula’s Guest, 1914 Classici, numero 46"
  },
  {
   "id": "libro-dei-lupi-mannari-1865",
   "titolo": "Il libro dei lupi mannari",
   "anno": "1865",
   "testo": "Sabine Baring-Gould, 1865. Leggende, processi e cronache raccolti da un pastore anglicano. In preparazione.",
   "immagine": "img/copertine/classici/libro-dei-lupi-mannari-1865.webp",
   "forma": 0.625,
   "sopra": "Sabine Baring-Gould",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/libro-dei-lupi-mannari-1865.html",
   "tag": [
    "saggio",
    "ottocento",
    "folklore",
    "classici"
   ],
   "cerca": "Sabine Baring-Gould (1834-1924) The Book of Were-Wolves, 1865 Classici, numero 47"
  },
  {
   "id": "camera-gialla-1907",
   "titolo": "Il mistero della camera gialla",
   "anno": "1907",
   "testo": "Gaston Leroux, 1907. Una stanza chiusa a chiave e un reporter di diciotto anni. In preparazione.",
   "immagine": "img/copertine/classici/camera-gialla-1907.webp",
   "forma": 0.625,
   "sopra": "Gaston Leroux",
   "colore": "vino",
   "azione": "Portami al libro",
   "link": "schede/camera-gialla-1907.html",
   "tag": [
    "romanzo",
    "novecento",
    "giallo",
    "classici"
   ],
   "cerca": "Gaston Leroux (1868-1927) Le Mystère de la chambre jaune, 1907 Classici, numero 48"
  },
  {
   "id": "poltrona-maledetta-1909",
   "titolo": "La poltrona maledetta",
   "anno": "1909",
   "testo": "Gaston Leroux, 1909. All’Académie française si muore durante il discorso. In preparazione.",
   "immagine": "img/copertine/classici/poltrona-maledetta-1909.webp",
   "forma": 0.625,
   "sopra": "Gaston Leroux",
   "colore": "blu",
   "azione": "Portami al libro",
   "link": "schede/poltrona-maledetta-1909.html",
   "tag": [
    "romanzo",
    "novecento",
    "giallo",
    "umorismo",
    "parigi",
    "classici"
   ],
   "cerca": "Gaston Leroux (1868-1927) Le Fauteuil hanté, 1909 Classici, numero 49"
  }
 ],
 "film": [
  {
   "id": "akGH1VXJ9jY",
   "titolo": "Viaggio nella Luna",
   "anno": "1902",
   "testo": "A Trip to the Moon, Georges Méliès. 1902, durata 6:50.",
   "immagine": "img/film/akGH1VXJ9jY.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=akGH1VXJ9jY",
   "tag": [
    "muto",
    "fantascienza",
    "cortometraggio"
   ]
  },
  {
   "id": "GffDqGPeYng",
   "titolo": "A Trip Down Market Street",
   "anno": "1906",
   "testo": "San Francisco prima del terremoto. 1906, durata 13:53.",
   "immagine": "img/film/GffDqGPeYng.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=GffDqGPeYng",
   "tag": [
    "muto",
    "documentario",
    "san-francisco"
   ]
  },
  {
   "id": "VC33JeQDZgw",
   "titolo": "Les Kiriki",
   "anno": "1907",
   "testo": "Acrobati giapponesi, Segundo de Chomón. 1907, durata 2:42.",
   "immagine": "img/film/VC33JeQDZgw.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=VC33JeQDZgw",
   "tag": [
    "muto",
    "cortometraggio"
   ]
  },
  {
   "id": "29gqwGiXDwc",
   "titolo": "His New Job",
   "anno": "1915",
   "testo": "Charlie Chaplin. 1915, durata 27:45.",
   "immagine": "img/film/29gqwGiXDwc.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=29gqwGiXDwc",
   "tag": [
    "muto",
    "comico",
    "chaplin"
   ]
  },
  {
   "id": "wEkC33Xlj-E",
   "titolo": "Alice in Wonderland",
   "anno": "1915",
   "testo": "Alice nel Paese delle Meraviglie. 1915, durata 42:09.",
   "immagine": "img/film/wEkC33Xlj-E.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=wEkC33Xlj-E",
   "tag": [
    "muto",
    "fantastico",
    "dai-libri"
   ]
  },
  {
   "id": "YVczUGsTv-E",
   "titolo": "Intolerance",
   "anno": "1916",
   "testo": "1916, durata 2:56:27.",
   "immagine": "img/film/YVczUGsTv-E.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=YVczUGsTv-E",
   "tag": [
    "muto",
    "drammatico"
   ]
  },
  {
   "id": "xssK9GPHFec",
   "titolo": "The Butcher Boy",
   "anno": "1917",
   "testo": "Con Buster Keaton. 1917, durata 23:59.",
   "immagine": "img/film/xssK9GPHFec.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=xssK9GPHFec",
   "tag": [
    "muto",
    "comico",
    "buster-keaton"
   ]
  },
  {
   "id": "fenF0ic8cOY",
   "titolo": "Dr. Jekyll and Mr. Hyde",
   "anno": "1920",
   "testo": "1920, durata 1:22:00.",
   "immagine": "img/film/fenF0ic8cOY.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=fenF0ic8cOY",
   "tag": [
    "muto",
    "horror",
    "dai-libri"
   ]
  },
  {
   "id": "cDv7LTwtiho",
   "titolo": "Il gabinetto del dottor Caligari",
   "anno": "1920",
   "testo": "Una scena. 1920, durata 1:31.",
   "immagine": "img/film/cDv7LTwtiho.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=cDv7LTwtiho",
   "tag": [
    "muto",
    "horror"
   ]
  },
  {
   "id": "GI2NyCyFsGU",
   "titolo": "Il fantasma dell’Opera",
   "anno": "1925",
   "testo": "The Phantom of the Opera, con Lon Chaney. 1925, durata 1:46:29.",
   "immagine": "img/film/GI2NyCyFsGU.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=GI2NyCyFsGU",
   "tag": [
    "muto",
    "horror",
    "dai-libri"
   ]
  },
  {
   "id": "Rx68twgJy2s",
   "titolo": "The Lost World",
   "anno": "1925",
   "testo": "Il mondo perduto. 1925, durata 1:08:06.",
   "immagine": "img/film/Rx68twgJy2s.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=Rx68twgJy2s",
   "tag": [
    "muto",
    "fantascienza",
    "dai-libri"
   ]
  },
  {
   "id": "Xs0pYo4r3kA",
   "titolo": "The General",
   "anno": "1926",
   "testo": "Buster Keaton. 1926, durata 1:45:00.",
   "immagine": "img/film/Xs0pYo4r3kA.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Cinema muto",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=Xs0pYo4r3kA",
   "tag": [
    "muto",
    "comico",
    "buster-keaton",
    "treni"
   ]
  },
  {
   "id": "uOdz0w1seLk",
   "titolo": "Lights of New York",
   "anno": "1928",
   "testo": "1928, durata 56:47.",
   "immagine": "img/film/uOdz0w1seLk.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "I primi film sonori",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=uOdz0w1seLk",
   "tag": [
    "primo-sonoro",
    "drammatico"
   ]
  },
  {
   "id": "Vt29bRkTSG8",
   "titolo": "Alleluja!",
   "anno": "1929",
   "testo": "1929, durata 1:39:57.",
   "immagine": "img/film/Vt29bRkTSG8.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "I primi film sonori",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=Vt29bRkTSG8",
   "tag": [
    "primo-sonoro",
    "musicale"
   ]
  },
  {
   "id": "w6ESRwgAl1M",
   "titolo": "Dynamite",
   "anno": "1929",
   "testo": "1929, durata 2:06:13.",
   "immagine": "img/film/w6ESRwgAl1M.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "I primi film sonori",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=w6ESRwgAl1M",
   "tag": [
    "primo-sonoro",
    "drammatico"
   ]
  },
  {
   "id": "UurKBiWlByE",
   "titolo": "Finding His Voice",
   "anno": "1929",
   "testo": "Animazione sul suono al cinema. 1929, durata 10:51.",
   "immagine": "img/film/UurKBiWlByE.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "I primi film sonori",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=UurKBiWlByE",
   "tag": [
    "primo-sonoro",
    "animazione",
    "cortometraggio"
   ]
  },
  {
   "id": "Bmrt2SXSZ3A",
   "titolo": "Soup to Nuts",
   "anno": "1930",
   "testo": "1930, durata 1:10:00.",
   "immagine": "img/film/Bmrt2SXSZ3A.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "I primi film sonori",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=Bmrt2SXSZ3A",
   "tag": [
    "primo-sonoro",
    "comico"
   ]
  },
  {
   "id": "uJ6jz6054MA",
   "titolo": "The Battle of Russia, parte 1",
   "anno": "1943",
   "testo": "Serie Why We Fight. 1943, durata 35:00.",
   "immagine": "img/film/uJ6jz6054MA.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "La guerra",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=uJ6jz6054MA",
   "tag": [
    "seconda-guerra",
    "documentario",
    "why-we-fight"
   ]
  },
  {
   "id": "ngOUjvpTrAc",
   "titolo": "The Battle of Russia, parte 2",
   "anno": "1943",
   "testo": "Serie Why We Fight. 1943, durata 46:59.",
   "immagine": "img/film/ngOUjvpTrAc.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "La guerra",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=ngOUjvpTrAc",
   "tag": [
    "seconda-guerra",
    "documentario",
    "why-we-fight"
   ]
  },
  {
   "id": "bnJvuwpSR_s",
   "titolo": "The Battle of China",
   "anno": "1944",
   "testo": "Serie Why We Fight. 1944, durata 1:02:12.",
   "immagine": "img/film/bnJvuwpSR_s.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "La guerra",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=bnJvuwpSR_s",
   "tag": [
    "seconda-guerra",
    "documentario",
    "why-we-fight"
   ]
  },
  {
   "id": "gxLSH0hvPok",
   "titolo": "United News Review n. 23",
   "anno": "1943",
   "testo": "Cinegiornale. 1943, durata 16:54.",
   "immagine": "img/film/gxLSH0hvPok.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "La guerra",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=gxLSH0hvPok",
   "tag": [
    "seconda-guerra",
    "cinegiornale"
   ]
  },
  {
   "id": "VA65QpwB9uc",
   "titolo": "War Comes to America",
   "anno": "1945",
   "testo": "Serie Why We Fight. 1945, durata 1:06:13.",
   "immagine": "img/film/VA65QpwB9uc.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "La guerra",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=VA65QpwB9uc",
   "tag": [
    "seconda-guerra",
    "documentario",
    "why-we-fight"
   ]
  },
  {
   "id": "ZbkeqDbj4_0",
   "titolo": "Special Delivery",
   "anno": "1946",
   "testo": "I test atomici dell’operazione Crossroads. 1946, durata 12:38.",
   "immagine": "img/film/ZbkeqDbj4_0.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "La guerra",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=ZbkeqDbj4_0",
   "tag": [
    "documentario",
    "nucleare",
    "militare"
   ]
  },
  {
   "id": "mIMjIB_K1Pg",
   "titolo": "Guerrilla Girl",
   "anno": "1953",
   "testo": "Film ambientato nella Grecia occupata. 1953, durata 1:19:53.",
   "immagine": "img/film/mIMjIB_K1Pg.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "La guerra",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=mIMjIB_K1Pg",
   "tag": [
    "seconda-guerra",
    "drammatico",
    "grecia"
   ]
  },
  {
   "id": "ayHTxjTVTOM",
   "titolo": "Petaluma",
   "anno": "1932",
   "testo": "1932, durata 3:43.",
   "immagine": "img/film/ayHTxjTVTOM.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentari",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=ayHTxjTVTOM",
   "tag": [
    "cortometraggio"
   ]
  },
  {
   "id": "HoA60z9MzZE",
   "titolo": "Rocket on Rotor",
   "anno": "1953",
   "testo": "Elicotteri sperimentali. 1953, durata 22:01.",
   "immagine": "img/film/HoA60z9MzZE.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentari",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=HoA60z9MzZE",
   "tag": [
    "documentario",
    "aviazione"
   ]
  },
  {
   "id": "KlD4kHBUmfs",
   "titolo": "American Harvest, parte 1",
   "anno": "1955",
   "testo": "L’agricoltura americana. 1955, durata 13:12.",
   "immagine": "img/film/KlD4kHBUmfs.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentari",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=KlD4kHBUmfs",
   "tag": [
    "documentario",
    "agricoltura"
   ]
  },
  {
   "id": "5cTODvtEr2E",
   "titolo": "American Harvest, parte 2",
   "anno": "1955",
   "testo": "L’agricoltura americana. 1955, durata 16:40.",
   "immagine": "img/film/5cTODvtEr2E.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentari",
   "azione": "Guarda su YouTube",
   "link": "https://www.youtube.com/watch?v=5cTODvtEr2E",
   "tag": [
    "documentario",
    "agricoltura"
   ]
  }
 ],
 "musica": [],
 "documenti": [
  {
   "id": "mussolini-libro-e-moschetto-roma-1929",
   "titolo": "Mussolini allo Stadio, «Libro e moschetto»",
   "breve": "Mussolini allo Stadio",
   "anno": "1929",
   "testo": "Il palco dello Stadio di Roma visto dalla folla, il giorno del discorso «Libro e moschetto».",
   "immagine": "img/oggetti/foto-mussolini-stadio-1929-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-mussolini-stadio-1929-ritaglio.webp",
   "formaRitaglio": 0.733,
   "azione": "Leggi la scheda",
   "link": "schede/mussolini-libro-e-moschetto-roma-1929.html",
   "altro": "img/oggetti/foto-mussolini-stadio-1929-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-mussolini-stadio-1929-ritaglio-retro.webp",
   "formaGiro": 1.409,
   "tag": [
    "mussolini",
    "fascismo",
    "fotografia",
    "roma",
    "anni-venti",
    "storia-vera"
   ],
   "cerca": "24 maggio 1929 Fotografia amatoriale, con una scritta a mano sul retro Carta fotografica IL DUCE PARLA AI GOLIARDI ALLO STADIO. ROMA, MAGGIO 1929.VII"
  },
  {
   "id": "mussolini-rivista-a-cavallo",
   "titolo": "Mussolini a cavallo, durante una rivista",
   "breve": "Mussolini a cavallo",
   "anno": "Ventennio",
   "testo": "Fermo su un cavallo bianco, con il fez, mentre gli sfila davanti la bandiera.",
   "immagine": "img/oggetti/foto-mussolini-a-cavallo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-mussolini-a-cavallo-ritaglio.webp",
   "formaRitaglio": 1.562,
   "azione": "Leggi la scheda",
   "link": "schede/mussolini-rivista-a-cavallo.html",
   "tag": [
    "mussolini",
    "fascismo",
    "militare",
    "fotografia"
   ],
   "cerca": "Ventennio, forse anni Trenta Fotografia, in due copie Carta fotografica, una copia con il bordo frastagliato Nessuna, neanche sul retro"
  },
  {
   "id": "il-contabile-della-todt",
   "titolo": "A. R., il contabile della Todt",
   "breve": "Il contabile della Todt",
   "anno": "1944",
   "testo": "La storia di A. R., diciassette anni, ricostruita dalle sue carte: tessera, esonero, viaggi, pasti.",
   "immagine": "img/oggetti/tessera-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tessera-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.394,
   "azione": "Leggi la scheda",
   "link": "schede/il-contabile-della-todt.html",
   "tag": [
    "storia-vera",
    "todt",
    "seconda-guerra",
    "militare",
    "fascismo",
    "verona"
   ],
   "cerca": "1944 Ricostruzione storica da sei documenti della stessa persona Carta e cartoncino, timbri viola A. R. sono le sue iniziali. Il nome intero lo teniamo per noi"
  },
  {
   "id": "tessera-organizzazione-todt-1944",
   "titolo": "Tessera dell’Organizzazione Todt n. 3704",
   "breve": "Tessera Todt n. 3704",
   "anno": "1944",
   "testo": "Cinquantadue caselle, una per settimana. I timbri si fermano a fine settembre 1944.",
   "immagine": "img/oggetti/tessera-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tessera-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.394,
   "azione": "Leggi la scheda",
   "link": "schede/tessera-organizzazione-todt-1944.html",
   "tag": [
    "todt",
    "seconda-guerra",
    "militare",
    "documento"
   ],
   "cerca": "1944 Tessera di riconoscimento di un lavoratore italiano, con un supplemento rosso Cartoncino verde e cartoncino rosso O.T. EINSATZGRUPPE ITALIEN. OT. SONDEREINHEIT TEETZEN. ARBEITERAUSWEIS NR. 3704. ZUSATZKARTE, SUPPLEMENTO"
  },
  {
   "id": "esonero-militare-todt-1944",
   "titolo": "Certificato di esonero da obblighi militari, 1944",
   "breve": "Esonero, 1944",
   "anno": "17 maggio 1944",
   "testo": "Tre timbri, due tedeschi e uno della Repubblica Sociale, per non fare il soldato.",
   "immagine": "img/oggetti/esonero-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/esonero-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.465,
   "azione": "Leggi la scheda",
   "link": "schede/esonero-militare-todt-1944.html",
   "tag": [
    "todt",
    "seconda-guerra",
    "militare",
    "documento",
    "verona"
   ],
   "cerca": "17 maggio 1944 Sicherstellungskarte: esonero dal servizio militare per un lavoratore della Todt Cartoncino rosa, timbri viola e verdi CERTIFICATO DI ESONERO DA OBBLIGHI MILITARI (SICHERSTELLUNGSKARTE). OT. EINSATZGRUPPE ITALIEN. EISENBAHNEINSATZ TEETZEN"
  },
  {
   "id": "lasciapassare-organizzazione-todt-1944",
   "titolo": "Due lasciapassare della Todt, uno in bianco",
   "breve": "Due lasciapassare Todt",
   "anno": "25 agosto 1944",
   "testo": "Uno compilato, uno vuoto ma con il timbro. Bastava scriverci un nome.",
   "immagine": "img/oggetti/lasciapassare-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/lasciapassare-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.409,
   "azione": "Leggi la scheda",
   "link": "schede/lasciapassare-organizzazione-todt-1944.html",
   "tag": [
    "todt",
    "seconda-guerra",
    "militare",
    "documento",
    "verona"
   ],
   "cerca": "25 agosto 1944 Due moduli Sonderausweis, uno compilato e uno vuoto Carta battuta a macchina, timbro viola SONDERAUSWEIS"
  },
  {
   "id": "porto-d-armi-organizzazione-todt",
   "titolo": "Porto d’armi dell’Organizzazione Todt",
   "breve": "Porto d’armi Todt",
   "anno": "1944",
   "testo": "Il permesso di portare una Beretta, dato al ragazzo che teneva i conti.",
   "immagine": "img/oggetti/porto-armi-todt-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/porto-armi-todt-ritaglio.webp",
   "formaRitaglio": 1.224,
   "azione": "Leggi la scheda",
   "link": "schede/porto-d-armi-organizzazione-todt.html",
   "tag": [
    "todt",
    "seconda-guerra",
    "militare",
    "documento"
   ],
   "cerca": "1944 Waffenschein: permesso di portare una Beretta 7,65 Carta battuta a macchina WAFFENSCHEIN"
  },
  {
   "id": "carta-dei-pasti-organizzazione-todt",
   "titolo": "Carta dei pasti n. 69",
   "breve": "Carta dei pasti",
   "anno": "1944",
   "testo": "Colazione, pranzo e cena, segnati a matita per sedici giorni.",
   "immagine": "img/oggetti/carta-pasti-todt-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/carta-pasti-todt-ritaglio.webp",
   "formaRitaglio": 1.221,
   "azione": "Leggi la scheda",
   "link": "schede/carta-dei-pasti-organizzazione-todt.html",
   "tag": [
    "todt",
    "seconda-guerra",
    "militare",
    "documento"
   ],
   "cerca": "1944, probabile Essenkarte: carta dei pasti di un lavoratore della Todt Cartoncino stampato, segni a matita ESSENKARTE N. 69"
  },
  {
   "id": "un-ufficiale-in-etiopia-1936",
   "titolo": "B. V., un ufficiale in Etiopia",
   "breve": "Un ufficiale in Etiopia",
   "anno": "1936",
   "testo": "La storia di B. V., ricostruita da due medaglie al valore, due croci, le fotografie e la Gazzetta Ufficiale.",
   "immagine": "img/oggetti/foto-africa-coloniale-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-africa-coloniale-ritaglio.webp",
   "formaRitaglio": 1.6,
   "azione": "Leggi la scheda",
   "link": "schede/un-ufficiale-in-etiopia-1936.html",
   "tag": [
    "storia-vera",
    "etiopia",
    "africa",
    "militare",
    "al-valore",
    "fascismo"
   ],
   "cerca": "1936 Ricostruzione storica da due medaglie, due croci e quattro fotografie dello stesso ritrovamento Bronzo e carta fotografica B. V. sono le sue iniziali. Il nome intero lo teniamo per noi"
  },
  {
   "id": "fotografia-ufficiali-medici-e-bersaglieri",
   "titolo": "Ufficiali medici e bersaglieri",
   "breve": "Medici e bersaglieri",
   "anno": "Anni Trenta-Quaranta",
   "testo": "Ufficiali con la croce sull’elmetto e bersaglieri con le piume, intorno a una carta.",
   "immagine": "img/oggetti/foto-ufficiali-medici-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-ufficiali-medici-ritaglio.webp",
   "formaRitaglio": 1.323,
   "azione": "Leggi la scheda",
   "link": "schede/fotografia-ufficiali-medici-e-bersaglieri.html",
   "tag": [
    "fotografia",
    "militare",
    "seconda-guerra",
    "bersaglieri"
   ],
   "cerca": "Anni Trenta o primi anni Quaranta Fotografia di un gruppo di militari italiani Carta fotografica con bordo frastagliato Nessuna"
  },
  {
   "id": "cartolina-posta-militare-giugno-1916",
   "titolo": "Cartolina dal fronte, giugno 1916",
   "breve": "Dal fronte, 1916",
   "anno": "1916",
   "testo": "Un prato dipinto, «saluti affettuosi» e il timbro del 160° fanteria: 18 giugno 1916.",
   "immagine": "img/oggetti/cartolina-militare-1916-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-militare-1916-ritaglio.webp",
   "formaRitaglio": 1.63,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-posta-militare-giugno-1916.html",
   "altro": "img/oggetti/cartolina-militare-1916-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-militare-1916-ritaglio-retro.webp",
   "tag": [
    "grande-guerra",
    "militare",
    "cartolina",
    "storia-vera"
   ],
   "cerca": "18 giugno 1916 Cartolina illustrata spedita con la posta militare Cartoncino stampato a colori POSTA MILITARE 8ª DIVISIONE 19.6.16. I BATT.NE DEL 160 REGGIMENTO FANTERIA (M.M.). R. BORGOGNONI, PINX. F. & C. M. 1019"
  },
  {
   "id": "fotografia-parata-di-ragazzi-in-divisa",
   "titolo": "Ragazzi in divisa, in fila nell’anfiteatro",
   "breve": "Ragazzi in parata",
   "anno": "Anni Trenta",
   "testo": "Un plotone di ragazzi in pantaloni corti e fucile, forse nell’Arena di Verona.",
   "immagine": "img/oggetti/foto-parata-ragazzi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-parata-ragazzi-ritaglio.webp",
   "formaRitaglio": 1.52,
   "azione": "Leggi la scheda",
   "link": "schede/fotografia-parata-di-ragazzi-in-divisa.html",
   "tag": [
    "fascismo",
    "fotografia",
    "verona"
   ],
   "cerca": "Anni Trenta, forse primi anni Quaranta Fotografia di una parata, stampata su carta da cartolina Carta fotografica Agfa Sul retro due parole a matita rossa, che teniamo coperte: potrebbero essere un nome"
  },
  {
   "id": "fotografie-africa-coloniale",
   "titolo": "Un ufficiale italiano e i suoi àscari",
   "breve": "Ufficiale e àscari",
   "anno": "Anni Trenta",
   "testo": "Un ufficiale in bianco tra i soldati africani delle colonie italiane. Tre foto da un album.",
   "immagine": "img/oggetti/foto-africa-coloniale-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-africa-coloniale-ritaglio.webp",
   "formaRitaglio": 1.6,
   "azione": "Leggi la scheda",
   "link": "schede/fotografie-africa-coloniale.html",
   "tag": [
    "fascismo",
    "militare",
    "fotografia",
    "africa"
   ],
   "cerca": "Probabilmente intorno al 1936 Tre fotografie amatoriali Carta fotografica Nessuna visibile: sono ancora in un album"
  },
  {
   "id": "carte-di-un-soldato-di-sadowa",
   "titolo": "Le carte di un soldato di Sadowa",
   "breve": "Un soldato di Sadowa",
   "anno": "1884-1902",
   "testo": "Un contadino di Bassano, soldato dell’Austria nel 1866, chiede la sua medaglia 36 anni dopo.",
   "immagine": "img/oggetti/soldato-di-sadowa-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/soldato-di-sadowa-ritaglio.webp",
   "formaRitaglio": 0.831,
   "azione": "Leggi la scheda",
   "link": "schede/carte-di-un-soldato-di-sadowa.html",
   "altro": "img/oggetti/soldato-di-sadowa-retro.webp",
   "ritaglioAltro": "img/oggetti/soldato-di-sadowa-ritaglio-retro.webp",
   "tag": [
    "militare",
    "austria-ungheria",
    "ottocento",
    "bassano-del-grappa",
    "vicenza",
    "storia-vera"
   ],
   "cerca": "1884-1902 Tre documenti dello stesso soldato, nato a Bassano Carta stampata e carta scritta a mano R. ESERCITO ITALIANO, CONGEDO ASSOLUTO. ALL’IMPERIALE REGIO CONSOLATO AUSTRO UNGARICO IN VENEZIA. BESCHEINIGUNG, KRAKAU"
  },
  {
   "id": "carte-di-un-soldato-di-sadowa-congedo",
   "titolo": "Congedo assoluto, Vicenza 1884",
   "breve": "Congedo, 1884",
   "anno": "1884",
   "testo": "Il congedo di un contadino di Bassano, firmato dal Distretto militare di Vicenza.",
   "immagine": "img/oggetti/soldato-di-sadowa-congedo.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/soldato-di-sadowa-congedo-ritaglio.webp",
   "formaRitaglio": 0.792,
   "azione": "Guarda la foto",
   "link": "schede/carte-di-un-soldato-di-sadowa.html#foto-congedo",
   "tag": [
    "militare",
    "documento",
    "vicenza",
    "bassano-del-grappa",
    "ottocento"
   ],
   "cerca": "Il congedo italiano, Vicenza, 10 febbraio 1884"
  },
  {
   "id": "carte-di-un-soldato-di-sadowa-attestato",
   "titolo": "Attestato della medaglia, Cracovia 1902",
   "breve": "Attestato, Cracovia 1902",
   "anno": "1902",
   "testo": "Da Cracovia rispondono al vecchio soldato: la medaglia del giubileo gli spetta.",
   "immagine": "img/oggetti/soldato-di-sadowa-attestato.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/soldato-di-sadowa-attestato-ritaglio.webp",
   "formaRitaglio": 0.715,
   "azione": "Guarda la foto",
   "link": "schede/carte-di-un-soldato-di-sadowa.html#foto-attestato",
   "tag": [
    "militare",
    "documento",
    "austria-ungheria"
   ],
   "cerca": "L’attestato della medaglia, Cracovia, 28 marzo 1902"
  },
  {
   "id": "ordine-di-marcia-organizzazione-todt-1944",
   "titolo": "Ordine di marcia dell’Organizzazione Todt",
   "breve": "Ordine di marcia, 1944",
   "anno": "1944",
   "testo": "5 agosto 1944: un lavoratore italiano della Todt va a casa in licenza.",
   "immagine": "img/oggetti/ordine-di-marcia-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/ordine-di-marcia-1944-ritaglio.webp",
   "formaRitaglio": 1.026,
   "azione": "Leggi la scheda",
   "link": "schede/ordine-di-marcia-organizzazione-todt-1944.html",
   "altro": "img/oggetti/ordine-di-marcia-1944-retro.webp",
   "ritaglioAltro": "img/oggetti/ordine-di-marcia-1944-ritaglio-retro.webp",
   "tag": [
    "todt",
    "seconda-guerra",
    "militare",
    "storia-vera"
   ],
   "cerca": "5 agosto 1944 Marschbefehl: permesso di viaggio di un lavoratore italiano Carta sottile battuta a macchina, timbro viola MARSCHBEFEHL. O.T. SONDEREINHEIT 1. BAULEITUNG 5. DATUM: 5. 8. 44. TIMBRO: ORGANISATION TODT 956"
  },
  {
   "id": "cartella-tombola-vicenza-1933",
   "titolo": "Cartella della tombola di Vicenza",
   "breve": "Tombola di Vicenza",
   "anno": "1933",
   "testo": "La tombola dell’8 settembre 1933 in Piazza dei Signori, con tre numeri segnati a matita.",
   "immagine": "img/oggetti/cartella-tombola-1933-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartella-tombola-1933-ritaglio.webp",
   "formaRitaglio": 3.291,
   "azione": "Leggi la scheda",
   "link": "schede/cartella-tombola-vicenza-1933.html",
   "altro": "img/oggetti/cartella-tombola-1933-retro.webp",
   "ritaglioAltro": "img/oggetti/cartella-tombola-1933-ritaglio-retro.webp",
   "tag": [
    "fascismo",
    "vicenza",
    "anni-trenta",
    "carta"
   ],
   "cerca": "8 settembre 1933 Cartella da gioco, registro 30, numero 9 Carta stampata ENTE OPERE ASSISTENZIALI DEL P.N.F. VICENZA. TOMBOLA DA ESTRARSI IN VICENZA NELLA PIAZZA DEI SIGNORI IL GIORNO 8 SETTEMBRE 1933-XI. PREZZO L. 1"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929",
   "titolo": "Fotografie di uno studente in divisa",
   "breve": "Uno studente in divisa",
   "anno": "1927-1929",
   "testo": "San Pietro, il Colosseo e uno stadio pieno: le foto di uno studente della milizia fascista.",
   "immagine": "img/oggetti/foto-milizia-universitaria-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-ritaglio.webp",
   "formaRitaglio": 0.71,
   "azione": "Leggi la scheda",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html",
   "altro": "img/oggetti/foto-milizia-universitaria-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-milizia-universitaria-ritaglio-retro.webp",
   "formaGiro": 1.402,
   "tag": [
    "fascismo",
    "militare",
    "fotografia",
    "ritratto",
    "firenze",
    "anni-venti",
    "storia-vera"
   ],
   "cerca": "1927-1929 Gruppo di fotografie, con date scritte a mano Carta fotografica PIAZZA S. PIETRO. ROMA 19-23 APRILE 1929.VII. MILIZIA UNIVERSITARIA FIORENTINA"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929-colosseo",
   "titolo": "Due militi universitari al Colosseo",
   "breve": "Al Colosseo in divisa",
   "anno": "1929",
   "testo": "Due giovani in divisa dentro il Colosseo, con una croce alle spalle.",
   "immagine": "img/oggetti/foto-milizia-universitaria-colosseo.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-colosseo-ritaglio.webp",
   "formaRitaglio": 1.278,
   "azione": "Guarda la foto",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html#foto-colosseo",
   "tag": [
    "fascismo",
    "militare",
    "fotografia",
    "roma",
    "anni-venti"
   ],
   "cerca": "Dentro il Colosseo"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929-rivista",
   "titolo": "Dopo la rivista in piazza della Signoria",
   "breve": "Dopo la rivista, 1927",
   "anno": "1927",
   "testo": "Uno studente in divisa il 30 ottobre 1927, dopo la rivista a Firenze.",
   "immagine": "img/oggetti/foto-milizia-universitaria-rivista.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-rivista-ritaglio.webp",
   "formaRitaglio": 0.631,
   "azione": "Guarda la foto",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html#foto-rivista",
   "tag": [
    "fascismo",
    "militare",
    "fotografia",
    "ritratto",
    "firenze",
    "anni-venti"
   ],
   "cerca": "30 ottobre 1927, «dopo la rivista in piazza Signoria»"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929-settembre",
   "titolo": "Uno studente in divisa, settembre 1928",
   "breve": "Settembre 1928",
   "anno": "1928",
   "testo": "Una foto color seppia: la divisa, una casa, l’edera.",
   "immagine": "img/oggetti/foto-milizia-universitaria-settembre.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-settembre-ritaglio.webp",
   "formaRitaglio": 0.723,
   "azione": "Guarda la foto",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html#foto-settembre",
   "tag": [
    "fascismo",
    "militare",
    "fotografia",
    "ritratto",
    "anni-venti"
   ],
   "cerca": "Settembre 1928"
  },
  {
   "id": "cartolina-coorte-universitaria-firenze-1927",
   "titolo": "La coorte universitaria in piazza San Marco",
   "breve": "Coorte universitaria",
   "anno": "1927",
   "testo": "Studenti fiorentini in divisa, il 4 dicembre 1927, passati in rivista con il loro rettore.",
   "immagine": "img/oggetti/cartolina-coorte-universitaria-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-coorte-universitaria-ritaglio.webp",
   "formaRitaglio": 1.562,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-coorte-universitaria-firenze-1927.html",
   "altro": "img/oggetti/cartolina-coorte-universitaria-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-coorte-universitaria-ritaglio-retro.webp",
   "tag": [
    "fascismo",
    "militare",
    "fotografia",
    "cartolina",
    "firenze",
    "anni-venti"
   ],
   "cerca": "4 dicembre 1927 Cartolina fotografica, non spedita Carta fotografica «Rajar» 4 DICEMBRE 1927.VI. DOPO ESSERE STATI PASSATI IN RIVISTA. PIAZZA S. MARCO. COORTE UNIVERSITARIA, 1ª CENTURIA, 2° MANIPOLO, 1ª SQUADRA"
  },
  {
   "id": "cartolina-fanfara-fascio-bassano-1927",
   "titolo": "La fanfara del Fascio di Bassano",
   "breve": "Fanfara di Bassano",
   "anno": "1927",
   "testo": "La fanfara del Fascio di Bassano nel 1927, spedita a uno studente in collegio a Firenze.",
   "immagine": "img/oggetti/cartolina-fanfara-bassano-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-fanfara-bassano-ritaglio.webp",
   "formaRitaglio": 1.503,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-fanfara-fascio-bassano-1927.html",
   "altro": "img/oggetti/cartolina-fanfara-bassano-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-fanfara-bassano-ritaglio-retro.webp",
   "tag": [
    "fascismo",
    "fotografia",
    "cartolina",
    "bassano-del-grappa",
    "musicale",
    "anni-venti"
   ],
   "cerca": "1° aprile 1927 Cartolina fotografica viaggiata, da Bassano a Firenze Carta fotografica FANFARA DEL FASCIO DI BASSANO. BASSANO 1 APRILE 1927. TIMBRO: BASSANO, VICENZA"
  },
  {
   "id": "tovagliolo-rifugio-pradidali",
   "titolo": "Tovagliolo del Rifugio Pradidali",
   "breve": "Rifugio Pradidali",
   "anno": "Anni Trenta",
   "testo": "Un tovagliolo di carta arrivato da un rifugio delle Pale di San Martino, mai usato.",
   "immagine": "img/oggetti/tovagliolo-pradidali-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tovagliolo-pradidali-ritaglio.webp",
   "formaRitaglio": 1.006,
   "azione": "Leggi la scheda",
   "link": "schede/tovagliolo-rifugio-pradidali.html",
   "tag": [
    "montagna",
    "carta",
    "trento",
    "anni-trenta"
   ],
   "cerca": "Dopo il 1924, forse anni Trenta. È un’ipotesi Tovagliolo di carta con stampa blu Carta crespa RIFUGIO PRADIDALI, PRIMIERO"
  },
  {
   "id": "figurina-storia-romana-unica-1932",
   "titolo": "Figurina «Storia romana» spedita da una vetta",
   "breve": "Figurina dalla Vezzana",
   "anno": "1932",
   "testo": "Una figurina del cioccolato diventata il ricordo di una vetta delle Dolomiti.",
   "immagine": "img/oggetti/figurina-storia-romana-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/figurina-storia-romana-ritaglio.webp",
   "formaRitaglio": 1.347,
   "azione": "Leggi la scheda",
   "link": "schede/figurina-storia-romana-unica-1932.html",
   "altro": "img/oggetti/figurina-storia-romana-retro.webp",
   "ritaglioAltro": "img/oggetti/figurina-storia-romana-ritaglio-retro.webp",
   "tag": [
    "montagna",
    "pubblicita",
    "torino",
    "anni-trenta"
   ],
   "cerca": "16 agosto 1932 Figurina pubblicitaria numero 35 Cartoncino STORIA ROMANA ANTICA, LE CELEBRI CENTO INCISIONI DI BARTOLOMEO PINELLI (1781-1835). N. 35. UNICA TORINO. A MANO: DALLA CIMA VEZZANA, 16 AGOSTO 1932"
  },
  {
   "id": "ritratto-balilla-1933",
   "titolo": "Ritratto di un Balilla",
   "breve": "Ritratto di un Balilla",
   "anno": "1933",
   "testo": "Un ragazzo in divisa da Balilla, fotografato in studio il 25 maggio 1933.",
   "immagine": "img/oggetti/ritratto-balilla-1933-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/ritratto-balilla-1933-ritaglio.webp",
   "formaRitaglio": 0.735,
   "azione": "Leggi la scheda",
   "link": "schede/ritratto-balilla-1933.html",
   "altro": "img/oggetti/ritratto-balilla-1933-retro.webp",
   "ritaglioAltro": "img/oggetti/ritratto-balilla-1933-ritaglio-retro.webp",
   "tag": [
    "fascismo",
    "fotografia",
    "ritratto",
    "anni-trenta"
   ],
   "cerca": "25 maggio 1933 Fotografia di un ragazzo in divisa, 6 x 9 centimetri Carta fotografica con il bordo dentellato A MATITA: TUO BACIANDOTI, 25-5-33"
  },
  {
   "id": "album-autografi-lirica-barcellona",
   "titolo": "Album di autografi della lirica",
   "breve": "Autografi della lirica",
   "anno": "1956-1958",
   "testo": "Le firme di Tebaldi, Olivero, Raimondi e altri, raccolte a Barcellona.",
   "immagine": "img/oggetti/album-autografi-lirica-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/album-autografi-lirica-ritaglio.webp",
   "formaRitaglio": 1.398,
   "azione": "Leggi la scheda",
   "link": "schede/album-autografi-lirica-barcellona.html",
   "tag": [
    "autografi",
    "lirica",
    "barcellona",
    "anni-cinquanta"
   ],
   "cerca": "1956-1958 Album con le firme di cantanti, direttori e ballerini Pelle, carta con taglio dorato Autografos, sulla copertina"
  },
  {
   "id": "album-autografi-lirica-barcellona-tebaldi",
   "titolo": "Autografi di Renata Tebaldi e Victoria de los Ángeles",
   "breve": "Tebaldi e de los Ángeles",
   "anno": "1956-1958",
   "testo": "Due soprano sulla stessa pagina, in un album di Barcellona.",
   "immagine": "img/oggetti/album-autografi-lirica-tebaldi.webp",
   "forma": 0.75,
   "azione": "Guarda la foto",
   "link": "schede/album-autografi-lirica-barcellona.html#foto-tebaldi",
   "tag": [
    "autografi",
    "lirica",
    "barcellona",
    "anni-cinquanta"
   ],
   "cerca": "Renata Tebaldi e Victoria de los Ángeles"
  },
  {
   "id": "album-autografi-lirica-barcellona-olivero",
   "titolo": "Autografi di Magda Olivero, Ornella Rovers e Gianni Raimondi",
   "breve": "Olivero, Rovers, Raimondi",
   "anno": "1956-1958",
   "testo": "Tre firme raccolte al teatro di Barcellona.",
   "immagine": "img/oggetti/album-autografi-lirica-olivero.webp",
   "forma": 0.75,
   "azione": "Guarda la foto",
   "link": "schede/album-autografi-lirica-barcellona.html#foto-olivero",
   "tag": [
    "autografi",
    "lirica",
    "barcellona",
    "anni-cinquanta"
   ],
   "cerca": "Magda Olivero, Ornella Rovers e Gianni Raimondi"
  },
  {
   "id": "album-autografi-lirica-barcellona-cillario",
   "titolo": "Autografo di Carlo Felice Cillario",
   "breve": "Carlo Felice Cillario",
   "anno": "1956-1958",
   "testo": "La firma di un direttore d’orchestra e, probabilmente, quella di José Iturbi.",
   "immagine": "img/oggetti/album-autografi-lirica-cillario.webp",
   "forma": 0.75,
   "azione": "Guarda la foto",
   "link": "schede/album-autografi-lirica-barcellona.html#foto-cillario",
   "tag": [
    "autografi",
    "lirica",
    "barcellona",
    "anni-cinquanta"
   ],
   "cerca": "Carlo Felice Cillario e, probabilmente, José Iturbi"
  },
  {
   "id": "ritratto-di-bambina-bignotto-caponero",
   "titolo": "Ritratto di bambina",
   "breve": "Bambina in posa",
   "anno": "Fine Ottocento",
   "testo": "Una bambina in posa tra rocce finte e un bosco dipinto, nello studio Bignotto Caponero di Vicenza.",
   "immagine": "img/oggetti/foto-bambina-bignotto-caponero-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-bambina-bignotto-caponero-ritaglio.webp",
   "formaRitaglio": 0.629,
   "azione": "Leggi la scheda",
   "link": "schede/ritratto-di-bambina-bignotto-caponero.html",
   "altro": "img/oggetti/foto-bambina-bignotto-caponero-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-bambina-bignotto-caponero-ritaglio-retro.webp",
   "tag": [
    "fotografia",
    "ritratto",
    "vicenza",
    "schio",
    "ottocento"
   ],
   "cerca": "Ultimo quarto dell’Ottocento, probabile Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino Davanti: BIGNOTTO CAPONERO, VICENZA SCHIO. Dietro: FOTOGRAFIA BIGNOTTO CAPONERO, CORSO PRINCIPE UMBERTO, ANGOLO VIA LOSCHI, VICENZA"
  },
  {
   "id": "ritratto-di-uomo-con-baffi-farina-bolo",
   "titolo": "Ritratto di uomo con i baffi",
   "breve": "Uomo con i baffi",
   "anno": "Secondo Ottocento",
   "testo": "Il ritratto di un uomo elegante, fatto a Vicenza da Farina e Bolo, fotografi e stampatori.",
   "immagine": "img/oggetti/foto-uomo-farina-bolo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-uomo-farina-bolo-ritaglio.webp",
   "formaRitaglio": 0.646,
   "azione": "Leggi la scheda",
   "link": "schede/ritratto-di-uomo-con-baffi-farina-bolo.html",
   "altro": "img/oggetti/foto-uomo-farina-bolo-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-uomo-farina-bolo-ritaglio-retro.webp",
   "tag": [
    "fotografia",
    "ritratto",
    "vicenza",
    "ottocento"
   ],
   "cerca": "Seconda metà dell’Ottocento Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino Dietro: FOTOGRAFIA E LITOGRAFIA F. FARINA - D. BOLO IN VICENZA, PIAZZA DELL’ISOLA"
  },
  {
   "id": "ritratto-di-ragazzo-otto-lindner-berlino",
   "titolo": "Ritratto di ragazzo, Berlino",
   "breve": "Ragazzo con il libro",
   "anno": "1895 circa",
   "testo": "Un ragazzo con un libro in mano, fotografato a Berlino da Otto Lindner.",
   "immagine": "img/oggetti/foto-ragazzo-otto-lindner-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-ragazzo-otto-lindner-ritaglio.webp",
   "formaRitaglio": 0.64,
   "azione": "Leggi la scheda",
   "link": "schede/ritratto-di-ragazzo-otto-lindner-berlino.html",
   "altro": "img/oggetti/foto-ragazzo-otto-lindner-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-ragazzo-otto-lindner-ritaglio-retro.webp",
   "tag": [
    "fotografia",
    "ritratto",
    "berlino",
    "ottocento"
   ],
   "cerca": "1895 circa Ritratto fotografico su cartoncino Fotografia su cartoncino Davanti: OTTO LINDNER, BERLIN. Dietro: C. KÖNIG-STR. 30, S. RITTER-STR. 96, FERNSPRECHER AMT 4 N. 9827, 1895"
  },
  {
   "id": "tessera-esposizione-bruxelles-1910",
   "titolo": "Tessera dell’Esposizione di Bruxelles",
   "breve": "Tessera di Bruxelles",
   "anno": "1910",
   "testo": "L’abbonamento con fotografia di un ragazzo all’Esposizione universale di Bruxelles.",
   "immagine": "img/oggetti/tessera-bruxelles-1910-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tessera-bruxelles-1910-ritaglio.webp",
   "formaRitaglio": 0.623,
   "azione": "Leggi la scheda",
   "link": "schede/tessera-esposizione-bruxelles-1910.html",
   "altro": "img/oggetti/tessera-bruxelles-1910-retro.webp",
   "ritaglioAltro": "img/oggetti/tessera-bruxelles-1910-ritaglio-retro.webp",
   "formaGiro": 1.605,
   "tag": [
    "fotografia",
    "ritratto",
    "bruxelles",
    "esposizione-universale"
   ],
   "cerca": "1910 Tessera di abbonamento con fotografia del titolare Fotografia su cartoncino, etichetta stampata EXPOSITION UNIVERSELLE & INTERNATIONALE DE BRUXELLES 1910, ABONNEMENT, SÉRIE D., FR. 10, N. 54705"
  },
  {
   "id": "ritratto-di-donna-con-scialle-bignotto-caponero",
   "titolo": "Ritratto di donna con lo scialle",
   "breve": "Donna con lo scialle",
   "anno": "Fine Ottocento",
   "testo": "Una donna con lo scialle a frange, nello studio Bignotto Caponero di Vicenza.",
   "immagine": "img/oggetti/foto-donna-scialle-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-donna-scialle-ritaglio.webp",
   "formaRitaglio": 0.615,
   "azione": "Leggi la scheda",
   "link": "schede/ritratto-di-donna-con-scialle-bignotto-caponero.html",
   "altro": "img/oggetti/foto-donna-scialle-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-donna-scialle-ritaglio-retro.webp",
   "tag": [
    "fotografia",
    "ritratto",
    "vicenza",
    "ottocento"
   ],
   "cerca": "Ultimo quarto dell’Ottocento, probabile Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino con bordo rosso Davanti: BIGNOTTO CAPONERO, VICENZA. Dietro: NUOVA FOTOGRAFIA BIGNOTTO CAPONERO, CORSO PRINCIPE UMBERTO, ANGOLO VIA LOSCHI"
  },
  {
   "id": "ritratto-di-donna-con-ventaglio-bignotto-caponero",
   "titolo": "Ritratto di donna con il ventaglio",
   "breve": "Donna con il ventaglio",
   "anno": "Fine Ottocento",
   "testo": "Una donna in abito chiaro con il ventaglio chiuso, nello studio Bignotto Caponero di Vicenza.",
   "immagine": "img/oggetti/foto-donna-ventaglio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-donna-ventaglio-ritaglio.webp",
   "formaRitaglio": 0.619,
   "azione": "Leggi la scheda",
   "link": "schede/ritratto-di-donna-con-ventaglio-bignotto-caponero.html",
   "altro": "img/oggetti/foto-donna-ventaglio-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-donna-ventaglio-ritaglio-retro.webp",
   "tag": [
    "fotografia",
    "ritratto",
    "vicenza",
    "ottocento"
   ],
   "cerca": "Ultimo quarto dell’Ottocento, probabile Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino con bordo rosso Davanti: BIGNOTTO CAPONERO, VICENZA. Dietro: FOTOGRAFIA BIGNOTTO CAPONERO, CORSO PRINCIPE UMBERTO, ANGOLO VIA LOSCHI"
  }
 ],
 "monete-francobolli": [
  {
   "id": "moneta-5-lepta-grecia-1912",
   "titolo": "Moneta da 5 lepta, Grecia",
   "breve": "5 lepta, Grecia",
   "anno": "1912",
   "testo": "La civetta di Atena su una moneta forata del Regno di Grecia.",
   "immagine": "img/oggetti/moneta-5-lepta-1912-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/moneta-5-lepta-1912-ritaglio.webp",
   "formaRitaglio": 1.026,
   "azione": "Leggi la scheda",
   "link": "schede/moneta-5-lepta-grecia-1912.html",
   "altro": "img/oggetti/moneta-5-lepta-1912-retro.webp",
   "ritaglioAltro": "img/oggetti/moneta-5-lepta-1912-ritaglio-retro.webp",
   "tag": [
    "moneta",
    "grecia"
   ],
   "cerca": "1912 Moneta forata Nichel ΒΑΣΙΛΕΙΟΝ ΤΗΣ ΕΛΛΑΔΟΣ 1912. Dietro: 5 ΛΕΠΤΑ, Ch. Pillet"
  },
  {
   "id": "gettone-francobollo-pirelli",
   "titolo": "Gettone francobollo Pirelli",
   "breve": "Gettone Pirelli",
   "anno": "1919-1923",
   "testo": "Un francobollo da 10 centesimi chiuso in un disco di alluminio, al posto degli spiccioli.",
   "immagine": "img/oggetti/gettone-francobollo-pirelli-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/gettone-francobollo-pirelli-ritaglio.webp",
   "formaRitaglio": 1.01,
   "azione": "Leggi la scheda",
   "link": "schede/gettone-francobollo-pirelli.html",
   "altro": "img/oggetti/gettone-francobollo-pirelli-retro.webp",
   "ritaglioAltro": "img/oggetti/gettone-francobollo-pirelli-ritaglio-retro.webp",
   "tag": [
    "gettone",
    "francobollo",
    "pubblicita",
    "milano"
   ],
   "cerca": "1919-1923 Gettone di necessità con francobollo da 10 centesimi Alluminio e carta GOMME PIRELLI MILANO. CAVI, CONDUTTORI, TACCHI, IMPERMEABILI. BREV. SOLARI, PELLICO 8 MILANO"
  },
  {
   "id": "chiudilettera-universita-di-padova-1922",
   "titolo": "Chiudilettera dell’Università di Padova",
   "breve": "Università di Padova, 1922",
   "anno": "1922",
   "testo": "Il chiudilettera di una libreria di Padova per i settecento anni dell’Università.",
   "immagine": "img/oggetti/chiudilettera-padova-1922-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/chiudilettera-padova-1922-ritaglio.webp",
   "formaRitaglio": 1.163,
   "azione": "Leggi la scheda",
   "link": "schede/chiudilettera-universita-di-padova-1922.html",
   "tag": [
    "carta",
    "anni-venti"
   ],
   "cerca": "1922 Chiudilettera pubblicitaria incollato su una busta Carta dentellata su busta azzurra VII° CENTENARIO DELLA UNIVERSITÀ DI PADOVA. MCCXXII - MCMXXII. LIBRERIA ANGELO DRAGHI DI G.B. RANDI & F°",
   "altro": "img/oggetti/chiudilettera-padova-1922-vignetta.webp"
  },
  {
   "id": "cartolina-certosa-di-firenze-1941",
   "titolo": "Cartolina della Certosa di Firenze",
   "breve": "Certosa di Firenze",
   "anno": "1941",
   "testo": "I saluti da Firenze a un professore di Vicenza, con un francobollo di propaganda del 1941.",
   "immagine": "img/oggetti/cartolina-certosa-1941-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-certosa-1941-ritaglio.webp",
   "formaRitaglio": 1.405,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-certosa-di-firenze-1941.html",
   "altro": "img/oggetti/cartolina-certosa-1941-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-certosa-1941-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "firenze",
    "francobollo",
    "seconda-guerra",
    "mussolini",
    "fascismo"
   ],
   "cerca": "29 giugno 1941 Cartolina viaggiata, da Firenze a Vicenza Cartoncino con bordo dentellato CERTOSA (FIRENZE), PANORAMA DEL CONVENTO. EDIZ. Z.B.F. Timbro: VISITATE L’ITALIA"
  },
  {
   "id": "cartolina-verona-ponte-scaligero",
   "titolo": "Verona, Ponte Scaligero",
   "breve": "Ponte Scaligero",
   "anno": "Anni Trenta?",
   "testo": "Il ponte di Castelvecchio a Verona, saltato in aria il 24 aprile 1945 e poi rifatto uguale.",
   "immagine": "img/oggetti/cartolina-ponte-scaligero-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-ponte-scaligero-ritaglio.webp",
   "formaRitaglio": 1.538,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-verona-ponte-scaligero.html",
   "altro": "img/oggetti/cartolina-ponte-scaligero-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-ponte-scaligero-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "verona",
    "seconda-guerra"
   ],
   "cerca": "Forse anni Trenta Cartolina illustrata, mai spedita Cartoncino stampato in blu VERONA - PONTE SCALIGERO. DITTA P. MARZARI, SCHIO"
  },
  {
   "id": "cartolina-roma-stadio-olimpico-1960",
   "titolo": "Roma, Stadio Olimpico, 1960",
   "breve": "Stadio Olimpico, 1960",
   "anno": "1960",
   "testo": "Lo stadio di Roma nell’anno delle Olimpiadi, chiamato per errore «Olimpionico».",
   "immagine": "img/oggetti/cartolina-stadio-olimpico-1960-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-stadio-olimpico-1960-ritaglio.webp",
   "formaRitaglio": 1.387,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-roma-stadio-olimpico-1960.html",
   "altro": "img/oggetti/cartolina-stadio-olimpico-1960-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-stadio-olimpico-1960-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "francobollo",
    "roma",
    "calcio",
    "anni-sessanta"
   ],
   "cerca": "1960 Cartolina viaggiata, a colori Cartoncino fotografico ROMA. STADIO OLIMPIONICO. STADIOM OLYMPIQUE. OLYMPIC STADIUM. OLYMPISCHER STADIUM"
  },
  {
   "id": "cartoline-barcellona-sagrada-familia",
   "titolo": "Quattro cartoline della Sagrada Família",
   "breve": "Sagrada Família",
   "anno": "Anni Sessanta-1984",
   "testo": "Quattro campanili, poi otto. E una cartolina che rincorse due turisti da un albergo all’altro.",
   "immagine": "img/oggetti/cartoline-sagrada-familia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartoline-sagrada-familia-ritaglio.webp",
   "formaRitaglio": 1.529,
   "azione": "Leggi la scheda",
   "link": "schede/cartoline-barcellona-sagrada-familia.html",
   "altro": "img/oggetti/cartoline-sagrada-familia-retro.webp",
   "ritaglioAltro": "img/oggetti/cartoline-sagrada-familia-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "francobollo",
    "barcellona",
    "anni-sessanta",
    "anni-settanta",
    "anni-ottanta"
   ],
   "cerca": "Dagli anni Sessanta al 1984 Quattro cartoline di Barcellona, due scritte in francese Cartoncino fotografico BARCELONA, VISTA AÉREA DE LA SAGRADA FAMILIA. REEXPEDIDA POR: HOTEL ESPLÉNDIDO, PUERTO DE SÓLLER, MALLORCA"
  },
  {
   "id": "cartolina-berlino-europa-center",
   "titolo": "Berlino Ovest, la rovina e il grattacielo",
   "breve": "Berlino Ovest",
   "anno": "Dopo il 1965",
   "testo": "La torre bombardata, la stella Mercedes e i neon: Berlino Ovest negli anni del Muro.",
   "immagine": "img/oggetti/cartolina-berlino-europa-center-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-berlino-europa-center-ritaglio.webp",
   "formaRitaglio": 1.361,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-berlino-europa-center.html",
   "altro": "img/oggetti/cartolina-berlino-europa-center-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-berlino-europa-center-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "berlino",
    "anni-sessanta"
   ],
   "cerca": "Dopo il 1965 Cartolina a colori, mai spedita Cartoncino fotografico BERLIN. EUROPA CENTER UND KAISER-WILHELM-GEDÄCHTNISKIRCHE. B 1/8256"
  },
  {
   "id": "cartolina-firenze-santa-maria-novella-1932",
   "titolo": "Cartolina di Piazza Santa Maria Novella",
   "breve": "Santa Maria Novella",
   "anno": "1932",
   "testo": "Un’antica veduta di Firenze, spedita due giorni dopo l’uscita del suo francobollo.",
   "immagine": "img/oggetti/cartolina-santa-maria-novella-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-santa-maria-novella-ritaglio.webp",
   "formaRitaglio": 1.538,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-firenze-santa-maria-novella-1932.html",
   "altro": "img/oggetti/cartolina-santa-maria-novella-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-santa-maria-novella-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "firenze",
    "francobollo",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "29 ottobre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino con bordo dentellato FIRENZE - VEDUTA DELLA PIAZZA S. MARIA NOVELLA"
  },
  {
   "id": "cartolina-firenze-santa-croce-1932",
   "titolo": "Cartolina di Piazza Santa Croce",
   "breve": "Santa Croce",
   "anno": "1932",
   "testo": "La piazza e la chiesa di Santa Croce in un’antica veduta, spedita da Firenze a Nove.",
   "immagine": "img/oggetti/cartolina-santa-croce-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-santa-croce-ritaglio.webp",
   "formaRitaglio": 1.534,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-firenze-santa-croce-1932.html",
   "altro": "img/oggetti/cartolina-santa-croce-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-santa-croce-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "firenze",
    "francobollo",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "9 novembre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino con bordo dentellato FIRENZE - VEDUTA DELLA PIAZZA E CHIESA DI S. CROCE"
  },
  {
   "id": "cartolina-putti-in-avorio-1933",
   "titolo": "Cartolina con i putti in avorio",
   "breve": "Putti in avorio",
   "anno": "1933",
   "testo": "L’unica delle nove cartoline con delle parole: buon viaggio, auguri e scusa.",
   "immagine": "img/oggetti/cartolina-putti-avorio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-putti-avorio-ritaglio.webp",
   "formaRitaglio": 1.534,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-putti-in-avorio-1933.html",
   "altro": "img/oggetti/cartolina-putti-avorio-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-putti-avorio-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "nove-cartoline",
    "firenze",
    "francobollo",
    "anni-trenta",
    "bassano-del-grappa"
   ],
   "cerca": "24 luglio 1933 Cartolina viaggiata, da Bassano a Nove di Bassano Carta fotografica FIRENZE - MUSEO NAZIONALE - PUTTI IN AVORIO. 543"
  },
  {
   "id": "cartolina-il-bacio-di-hayez-1933",
   "titolo": "Cartolina con «Il bacio» di Hayez",
   "breve": "Il bacio",
   "anno": "1933",
   "testo": "«Il bacio» di Hayez, spedito a una signorina di Nove con una firma e nient’altro.",
   "immagine": "img/oggetti/cartolina-bacio-hayez-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-bacio-hayez-ritaglio.webp",
   "formaRitaglio": 0.658,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-il-bacio-di-hayez-1933.html",
   "altro": "img/oggetti/cartolina-bacio-hayez-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-bacio-hayez-ritaglio-retro.webp",
   "formaGiro": 1.512,
   "tag": [
    "cartolina",
    "francobollo",
    "pittura",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "9 agosto 1933 Cartolina viaggiata, arrivata a Nove di Bassano Carta spessa con bordo irregolare IL BACIO (F. HAYEZ), LE BAISER. A. FUSETTI, EDITORE, MILANO. FOTOCALCOGRAFIA FUSETTI"
  },
  {
   "id": "cartolina-alberi-sul-torrente-1932",
   "titolo": "Cartolina con gli alberi sul torrente",
   "breve": "Alberi sul torrente",
   "anno": "1932",
   "testo": "Alberi sottili lungo un torrente senza nome, stampati in verde a Milano.",
   "immagine": "img/oggetti/cartolina-alberi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-alberi-ritaglio.webp",
   "formaRitaglio": 0.656,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-alberi-sul-torrente-1932.html",
   "altro": "img/oggetti/cartolina-alberi-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-alberi-ritaglio-retro.webp",
   "formaGiro": 1.525,
   "tag": [
    "cartolina",
    "francobollo",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "8 novembre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Carta spessa con bordo irregolare A. FUSETTI, EDITORE, MILANO 154 B. NEG. G. BELOTTI"
  },
  {
   "id": "cartolina-trento-piazza-dante-1932",
   "titolo": "Cartolina di Trento, piazza Dante",
   "breve": "Piazza Dante, Trento",
   "anno": "1932",
   "testo": "Il monumento a Dante a Trento, nella fotografia di Sergio Perdomi.",
   "immagine": "img/oggetti/cartolina-trento-dante-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-trento-dante-ritaglio.webp",
   "formaRitaglio": 1.512,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-trento-piazza-dante-1932.html",
   "altro": "img/oggetti/cartolina-trento-dante-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-trento-dante-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "trento",
    "francobollo",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "21 agosto 1932 Cartolina fotografica viaggiata, da Trento a Nove di Bassano Carta fotografica TRENTO - PIAZZA DANTE. ED. FOT. S. PERDOMI, TRENTO"
  },
  {
   "id": "cartolina-au-revoir-1933",
   "titolo": "Cartolina «Au revoir»",
   "breve": "Au revoir",
   "anno": "1933",
   "testo": "Un saluto di nascosto in un giardino, spedito da Firenze nel gennaio del 1933.",
   "immagine": "img/oggetti/cartolina-au-revoir-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-au-revoir-ritaglio.webp",
   "formaRitaglio": 1.52,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-au-revoir-1933.html",
   "altro": "img/oggetti/cartolina-au-revoir-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-au-revoir-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "francobollo",
    "pittura",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "7 gennaio 1933 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino con cornice in rilievo SHIRLEY FOX R.I. AU REVOIR! AUF WIEDERSEHEN. DÉPOSÉ SERIES 4514. CARTE POSTALE, POSTKARTE"
  },
  {
   "id": "cartolina-firenze-cattedrale-dalla-cupola-1932",
   "titolo": "Cartolina del Duomo di Firenze dall’alto",
   "breve": "Il Duomo dall’alto",
   "anno": "1932",
   "testo": "Il Duomo di Firenze visto dalla cupola di San Lorenzo, spedito a Nove nell’ottobre del 1932.",
   "immagine": "img/oggetti/cartolina-duomo-cupola-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-duomo-cupola-ritaglio.webp",
   "formaRitaglio": 1.562,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-firenze-cattedrale-dalla-cupola-1932.html",
   "altro": "img/oggetti/cartolina-duomo-cupola-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-duomo-cupola-ritaglio-retro.webp",
   "tag": [
    "cartolina",
    "firenze",
    "francobollo",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "Ottobre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino FIRENZE - LA CATTEDRALE VISTA DALLA CUPOLA DI S. LORENZO"
  },
  {
   "id": "cartolina-firenze-facciata-cattedrale-1932",
   "titolo": "Cartolina della facciata del Duomo",
   "breve": "La facciata del Duomo",
   "anno": "1932",
   "testo": "La facciata del Duomo di Firenze, spedita lo stesso giorno della sua gemella.",
   "immagine": "img/oggetti/cartolina-duomo-facciata-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-duomo-facciata-ritaglio.webp",
   "formaRitaglio": 0.644,
   "azione": "Leggi la scheda",
   "link": "schede/cartolina-firenze-facciata-cattedrale-1932.html",
   "altro": "img/oggetti/cartolina-duomo-facciata-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-duomo-facciata-ritaglio-retro.webp",
   "formaGiro": 1.552,
   "tag": [
    "cartolina",
    "firenze",
    "francobollo",
    "anni-trenta",
    "nove-cartoline"
   ],
   "cerca": "Ottobre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino FIRENZE - FACCIATA DELLA CATTEDRALE"
  }
 ],
 "oggetti": [
  {
   "id": "medaglia-vicenza-1924",
   "titolo": "Medaglia del Congresso eucaristico di Vicenza",
   "breve": "Medaglia di Vicenza",
   "anno": "1924",
   "testo": "La Basilica palladiana da una parte, il nome di Gesù dall’altra. Ricordo del congresso dell’11-14 settembre 1924.",
   "immagine": "img/oggetti/medaglia-vicenza-1924-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-vicenza-1924-ritaglio.webp",
   "formaRitaglio": 0.871,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-congresso-eucaristico-vicenza-1924.html",
   "altro": "img/oggetti/medaglia-vicenza-1924-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-vicenza-1924-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "vicenza",
    "religioso",
    "anni-venti"
   ],
   "cerca": "1924, scritto sulla medaglia Medaglia ricordo con anello, per chi prese parte al congresso Metallo color argento, con patina scura. Non ancora analizzato CONGRESSO EVCARISTICO - VICENZA 1924"
  },
  {
   "id": "elmetto-ricordo-del-grappa",
   "titolo": "Piccolo elmetto, Ricordo del Grappa",
   "breve": "Elmetto del Grappa",
   "anno": "dopo il 1918",
   "testo": "Fuori l’elmetto dei soldati, dentro una piccola Madonna dorata. Un ricordo del Monte Grappa.",
   "immagine": "img/oggetti/elmetto-grappa-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/elmetto-grappa-ritaglio.webp",
   "formaRitaglio": 1.118,
   "azione": "Leggi la scheda",
   "link": "schede/elmetto-ricordo-del-grappa.html",
   "altro": "img/oggetti/elmetto-grappa-lato.webp",
   "ritaglioAltro": "img/oggetti/elmetto-grappa-ritaglio-retro.webp",
   "tag": [
    "grappa",
    "grande-guerra",
    "madonna",
    "ricordo",
    "militare"
   ],
   "cerca": "Dopo il 1918, probabilmente anni Venti o Trenta Soprammobile o fermacarte, ricordo del Monte Grappa Metallo con patina bruna, statuina dorata. Non ancora analizzato RICORDO DEL GRAPPA"
  },
  {
   "id": "medaglia-madonna-del-grappa",
   "titolo": "Medaglia della Madonna del Grappa",
   "breve": "Madonna del Grappa",
   "anno": "dopo il 1918",
   "testo": "La Madonna del Grappa con le ferite di guerra. Sul retro il piccolo tempio distrutto nel 1918.",
   "immagine": "img/oggetti/medaglia-madonna-grappa-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-madonna-grappa-ritaglio.webp",
   "formaRitaglio": 0.704,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-madonna-del-grappa.html",
   "altro": "img/oggetti/medaglia-madonna-grappa-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-madonna-grappa-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "grappa",
    "grande-guerra",
    "madonna",
    "religioso"
   ],
   "cerca": "Dopo il 1918. La data 1918 è quella delle ferite, non per forza quella della medaglia Medaglia ricordo e di devozione Color argento, leggera: probabilmente alluminio. Anello color ottone MADONNA DEL GRAPPA CON LE FERITE DI GUERRA - A. 1918. Dietro: SACELLO SUL GRAPPA - M. 1779"
  },
  {
   "id": "medaglia-santa-casa-di-loreto",
   "titolo": "Medaglia della Santa Casa di Loreto",
   "breve": "Santa Casa di Loreto",
   "anno": "Settecento",
   "testo": "Gli angeli portano in volo la casa di Maria. Una medaglia da pellegrini, quasi certamente del Settecento.",
   "immagine": "img/oggetti/medaglia-loreto-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-loreto-ritaglio.webp",
   "formaRitaglio": 0.785,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-santa-casa-di-loreto.html",
   "altro": "img/oggetti/medaglia-loreto-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-loreto-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "madonna",
    "settecento",
    "loreto"
   ],
   "cerca": "Settecento, per confronto con una medaglia catalogata Medaglia di pellegrinaggio e di devozione Lega di rame, bronzo o ottone. Non ancora analizzata S. DOM. LAVR. (Santa Casa di Loreto). Dietro: IOSEPH (Giuseppe)"
  },
  {
   "id": "medaglia-artiglieria-da-montagna",
   "titolo": "Medaglia dell’artiglieria da montagna",
   "breve": "Artiglieria da montagna",
   "anno": "primo Novecento",
   "testo": "L’aquila sopra il cannone e, dietro, un cartiglio senza nome.",
   "immagine": "img/oggetti/medaglia-artiglieria-montagna-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-artiglieria-montagna-ritaglio.webp",
   "formaRitaglio": 0.919,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-artiglieria-da-montagna.html",
   "altro": "img/oggetti/medaglia-artiglieria-montagna-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-artiglieria-montagna-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "militare",
    "alpini",
    "artiglieria"
   ],
   "cerca": "Primi decenni del Novecento. È un’ipotesi Medaglia militare con anello, da portare come ciondolo Metallo color argento con patina scura. Non ancora analizzato Si legge solo ...ALTO, probabilmente EX ALTO (dall’alto)"
  },
  {
   "id": "medaglia-san-giovanni-bosco",
   "titolo": "Medaglia di san Giovanni Bosco",
   "breve": "Don Bosco",
   "anno": "dal 1934",
   "testo": "Il volto di don Bosco e il motto dei salesiani. La parola Sanctus la data dopo il 1° aprile 1934.",
   "immagine": "img/oggetti/medaglia-don-bosco-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-don-bosco-ritaglio.webp",
   "formaRitaglio": 0.885,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-san-giovanni-bosco.html",
   "altro": "img/oggetti/medaglia-don-bosco-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-don-bosco-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "santi"
   ],
   "cerca": "Dal 1934 in poi Medaglia di devozione Metallo color argento con patina scura. Non ancora analizzato SANCTVS JOANNES BOSCO. Dietro: DA MIHI ANIMAS CÆTERA TOLLE"
  },
  {
   "id": "lamina-sant-antonio",
   "titolo": "Lamina di sant’Antonio con il Bambino",
   "breve": "Sant’Antonio, lamina",
   "anno": "ipotesi: 1880-1950",
   "testo": "Una lamina stampata e mai rifilata: si vede come nasceva un oggetto di devozione.",
   "immagine": "img/oggetti/sant-antonio-lamina-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/sant-antonio-lamina-ritaglio.webp",
   "formaRitaglio": 1.038,
   "azione": "Leggi la scheda",
   "link": "schede/lamina-sant-antonio.html",
   "altro": "img/oggetti/sant-antonio-lamina-retro.webp",
   "ritaglioAltro": "img/oggetti/sant-antonio-lamina-ritaglio-retro.webp",
   "tag": [
    "religioso",
    "santi",
    "sant-antonio"
   ],
   "cerca": "Fine Ottocento o prima metà del Novecento. È un’ipotesi Lamina stampata, probabilmente un pezzo di lavorazione Metallo dorato, forse ottone, con una faccia argentata Nessuna"
  },
  {
   "id": "placchetta-sante-antoni",
   "titolo": "Placchetta «Sancte Antoni protege nos»",
   "breve": "Sant’Antonio, placchetta",
   "anno": "primo Novecento",
   "testo": "Il santo in ginocchio e il Bambino in piedi sul libro. In latino: sant’Antonio, proteggici.",
   "immagine": "img/oggetti/placchetta-sante-antoni-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/placchetta-sante-antoni-ritaglio.webp",
   "formaRitaglio": 0.7,
   "azione": "Leggi la scheda",
   "link": "schede/placchetta-sante-antoni.html",
   "altro": "img/oggetti/placchetta-sante-antoni-retro.webp",
   "ritaglioAltro": "img/oggetti/placchetta-sante-antoni-ritaglio-retro.webp",
   "tag": [
    "placchetta",
    "religioso",
    "santi",
    "sant-antonio"
   ],
   "cerca": "Primi decenni del Novecento, probabile Placchetta, forse da montare su un quadretto o su un libretto Lamina argentata, dal tono più giallo sul retro SANCTE ANTONI PROTEGE NOS (sant’Antonio, proteggici)"
  },
  {
   "id": "placchetta-hoc-est-corpus-meum",
   "titolo": "Placchetta «Hoc est corpus meum»",
   "breve": "Hoc est corpus meum",
   "anno": "primo Novecento",
   "testo": "Un angelo riceve la comunione sotto un arco gotico. Una lamina sottile, fatta per essere applicata.",
   "immagine": "img/oggetti/placchetta-hoc-est-corpus-meum-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/placchetta-hoc-est-corpus-meum-ritaglio.webp",
   "formaRitaglio": 0.742,
   "azione": "Leggi la scheda",
   "link": "schede/placchetta-hoc-est-corpus-meum.html",
   "altro": "img/oggetti/placchetta-hoc-est-corpus-meum-retro.webp",
   "ritaglioAltro": "img/oggetti/placchetta-hoc-est-corpus-meum-ritaglio-retro.webp",
   "tag": [
    "placchetta",
    "religioso"
   ],
   "cerca": "Primi decenni del Novecento, probabile Placchetta, forse per un quadretto, un libretto da messa o un ricordo di Prima Comunione Lamina color argento. Non ancora analizzata HOC EST CORPVS MEVM (questo è il mio corpo)"
  },
  {
   "id": "medaglia-prima-comunione-san-luigi",
   "titolo": "Medaglia della Prima Comunione, in ottone",
   "breve": "Prima Comunione, ottone",
   "anno": "secondo Ottocento",
   "testo": "Probabilmente san Carlo Borromeo che dà la prima comunione a san Luigi Gonzaga.",
   "immagine": "img/oggetti/medaglia-prima-comunione-ottone-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-prima-comunione-ottone-ritaglio.webp",
   "formaRitaglio": 0.812,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-prima-comunione-san-luigi.html",
   "altro": "img/oggetti/medaglia-prima-comunione-ottone-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-prima-comunione-ottone-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "prima-comunione",
    "santi",
    "ottocento"
   ],
   "cerca": "Seconda metà dell’Ottocento, per confronto Medaglia ricordo della Prima Comunione Metallo dorato, probabilmente ottone MEMORIA DELLA MIA PRIMA COMUNIONE"
  },
  {
   "id": "medaglie-prima-comunione-alluminio",
   "titolo": "Due medaglie gemelle della Prima Comunione",
   "breve": "Prima Comunione, le gemelle",
   "anno": "primo Novecento",
   "testo": "Stesso stampo, segni diversi. Due ricordi della Prima Comunione arrivati insieme.",
   "immagine": "img/oggetti/medaglia-prima-comunione-alluminio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-prima-comunione-alluminio-ritaglio.webp",
   "formaRitaglio": 0.898,
   "azione": "Leggi la scheda",
   "link": "schede/medaglie-prima-comunione-alluminio.html",
   "altro": "img/oggetti/medaglia-prima-comunione-alluminio-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-prima-comunione-alluminio-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "prima-comunione"
   ],
   "cerca": "Primi decenni del Novecento, probabile Due medaglie ricordo della Prima Comunione Color argento, leggere: probabilmente alluminio MEMORIA DELLA MIA PRIMA COMUNIONE - IHS"
  },
  {
   "id": "medaglia-immacolata-benedetto-xv",
   "titolo": "Medaglia dell’Immacolata e di Benedetto XV",
   "breve": "Immacolata e Benedetto XV",
   "anno": "1914-1922",
   "testo": "L’Immacolata tra le stelle e, dietro, il papa dell’«inutile strage».",
   "immagine": "img/oggetti/medaglia-immacolata-benedetto-xv-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-immacolata-benedetto-xv-ritaglio.webp",
   "formaRitaglio": 0.865,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-immacolata-benedetto-xv.html",
   "altro": "img/oggetti/medaglia-immacolata-benedetto-xv-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-immacolata-benedetto-xv-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "madonna",
    "papi"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione Color argento, leggera: probabilmente alluminio. Anello color ottone O MARIA CONCEPITA SENZA PECCATO, con il seguito della preghiera in piccolo. Dietro: BENEDICTVS XV PONT. MAX."
  },
  {
   "id": "medaglia-san-pietro-benedetto-xv",
   "titolo": "Medaglia di san Pietro e di Benedetto XV",
   "breve": "San Pietro e Benedetto XV",
   "anno": "1914-1922",
   "testo": "San Pietro e il papa della Grande Guerra sulla stessa medaglia.",
   "immagine": "img/oggetti/medaglia-san-pietro-benedetto-xv-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-san-pietro-benedetto-xv-ritaglio.webp",
   "formaRitaglio": 0.869,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-san-pietro-benedetto-xv.html",
   "altro": "img/oggetti/medaglia-san-pietro-benedetto-xv-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-san-pietro-benedetto-xv-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "santi",
    "papi"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione, forse ricordo di Roma Color argento, leggera: probabilmente alluminio. Anello color ottone S. PIETRO APOSTOLO PREGA PER NOI. Dietro: BENEDICTVS XV PONT. MAX."
  },
  {
   "id": "medaglia-cuore-di-maria-benedetto-xv",
   "titolo": "Medaglia del Cuore di Maria e di Benedetto XV",
   "breve": "Cuore di Maria e Benedetto XV",
   "anno": "1914-1922",
   "testo": "Maria mostra il cuore sotto un arco. Dietro, il profilo di Benedetto XV.",
   "immagine": "img/oggetti/medaglia-cuore-maria-benedetto-xv-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-cuore-maria-benedetto-xv-ritaglio.webp",
   "formaRitaglio": 0.852,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-cuore-di-maria-benedetto-xv.html",
   "altro": "img/oggetti/medaglia-cuore-maria-benedetto-xv-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-cuore-maria-benedetto-xv-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "madonna",
    "papi"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione da portare al collo Metallo scuro con patina uniforme. Non ancora analizzato Attorno alla Madonna si legge in parte S. COR... PRO NOBIS. Dietro: BENEDICTVS XV PONT. MAX."
  },
  {
   "id": "medaglia-montenero-sant-antonio",
   "titolo": "Medaglia della Madonna di Montenero e di sant’Antonio",
   "breve": "Madonna di Montenero",
   "anno": "primo Novecento",
   "testo": "La Madonna del santuario sopra Livorno, caro ai marinai, insieme a sant’Antonio.",
   "immagine": "img/oggetti/medaglia-montenero-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-montenero-ritaglio.webp",
   "formaRitaglio": 0.571,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-montenero-sant-antonio.html",
   "altro": "img/oggetti/medaglia-montenero-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-montenero-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "madonna",
    "santi",
    "sant-antonio"
   ],
   "cerca": "Primi decenni del Novecento, probabile Medaglia di devozione, probabile ricordo del santuario Color argento, leggera: probabilmente alluminio. Anello color ottone MARIA SS. DI MONTENERO. Dietro: S. ANTONI O.P.N. (ora pro nobis, prega per noi)"
  },
  {
   "id": "chiave-a-trifoglio",
   "titolo": "Chiave con testa a trifoglio",
   "breve": "Chiave a trifoglio",
   "anno": "ipotesi: 1880-1920",
   "testo": "Una chiave sottile con la testa a tre lobi. Non sappiamo cosa aprisse.",
   "immagine": "img/oggetti/chiave-trifoglio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/chiave-trifoglio-ritaglio.webp",
   "formaRitaglio": 0.346,
   "azione": "Leggi la scheda",
   "link": "schede/chiave-a-trifoglio.html",
   "altro": "img/oggetti/chiave-trifoglio-retro.webp",
   "ritaglioAltro": "img/oggetti/chiave-trifoglio-ritaglio-retro.webp",
   "tag": [
    "casa",
    "ferro"
   ],
   "cerca": "Fine Ottocento o primo Novecento. È un’ipotesi Chiave, probabilmente da mobile o da cofanetto Metallo scuro, ferro o acciaio Nessuna"
  },
  {
   "id": "ceralacca-fine-london-wax",
   "titolo": "Scatola di ceralacca «Fine London Wax»",
   "breve": "Ceralacca di Londra",
   "anno": "Novecento",
   "testo": "Quattro bastoncini per sigillare le lettere, con la scritta Fine London Wax.",
   "immagine": "img/oggetti/ceralacca-scatola.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/ceralacca-ritaglio.webp",
   "formaRitaglio": 0.613,
   "azione": "Leggi la scheda",
   "link": "schede/ceralacca-fine-london-wax.html",
   "tag": [
    "scrittura",
    "scatola"
   ],
   "cerca": "Prima metà o metà del Novecento. È un’ipotesi Bastoncini di ceralacca nella loro scatola Ceralacca bordeaux e bruna con scaglie dorate, scatola di cartone FINE LONDON WAX, stampato su un bastoncino"
  },
  {
   "id": "fiocco-in-nastro",
   "titolo": "Fiocco in nastro a righe",
   "breve": "Fiocco a righe",
   "anno": "Novecento",
   "testo": "Un piccolo fiocco colorato. Non sappiamo da dove venga: forse lo sapete voi.",
   "immagine": "img/oggetti/fiocco-nastro-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/fiocco-nastro-ritaglio.webp",
   "formaRitaglio": 1.933,
   "azione": "Leggi la scheda",
   "link": "schede/fiocco-in-nastro.html",
   "altro": "img/oggetti/fiocco-nastro-retro.webp",
   "ritaglioAltro": "img/oggetti/fiocco-nastro-ritaglio-retro.webp",
   "tag": [
    "tessuto"
   ],
   "cerca": "Novecento, da definire Piccolo fiocco cucito Nastro in tessuto giallo, rosa, bianco e verde acqua Nessuna"
  },
  {
   "id": "medaglia-al-valore-galgalo-1936",
   "titolo": "Medaglia al valor militare, Galgalò 1936",
   "breve": "Al valore, Galgalò",
   "anno": "14 gennaio 1936",
   "testo": "Una medaglia di bronzo dalla guerra d’Etiopia, con luogo e data incisi sul retro.",
   "immagine": "img/oggetti/medaglia-valore-galgalo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-valore-galgalo-ritaglio.webp",
   "formaRitaglio": 0.869,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-al-valore-galgalo-1936.html",
   "altro": "img/oggetti/medaglia-valore-galgalo-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-valore-galgalo-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "militare",
    "al-valore",
    "etiopia",
    "anni-trenta"
   ],
   "cerca": "14 gennaio 1936, data incisa Medaglia di bronzo al valor militare Bronzo, dalle foto AL VALORE MILITARE. Dietro: GALGALÒ 14 GENNAIO 1936 XIV, e un nome che abbiamo coperto"
  },
  {
   "id": "medaglia-al-valore-monte-dunun-1936",
   "titolo": "Medaglia al valor militare, Monte Dunun 1936",
   "breve": "Al valore, Monte Dunun",
   "anno": "19 maggio 1936",
   "testo": "La seconda medaglia della stessa persona, per un combattimento a guerra quasi finita.",
   "immagine": "img/oggetti/medaglia-valore-dunun-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-valore-dunun-ritaglio.webp",
   "formaRitaglio": 0.879,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-al-valore-monte-dunun-1936.html",
   "altro": "img/oggetti/medaglia-valore-dunun-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-valore-dunun-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "militare",
    "al-valore",
    "etiopia",
    "anni-trenta"
   ],
   "cerca": "19 maggio 1936, data incisa Medaglia di bronzo al valor militare Bronzo, con tracce verdi di ossido AL VALORE MILITARE. Dietro: MONTE DUNUN 19 MAGGIO 1936 XIV, e un nome che abbiamo coperto"
  },
  {
   "id": "medaglia-regia-nave-san-marco-1911",
   "titolo": "Medaglia della Regia Nave San Marco",
   "breve": "Regia Nave San Marco",
   "anno": "1911",
   "testo": "Il leone di Venezia con la spada, ricordo di un incrociatore della Regia Marina.",
   "immagine": "img/oggetti/medaglia-nave-san-marco-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-nave-san-marco-ritaglio.webp",
   "formaRitaglio": 0.867,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-regia-nave-san-marco-1911.html",
   "altro": "img/oggetti/medaglia-nave-san-marco-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-nave-san-marco-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "militare",
    "marina"
   ],
   "cerca": "1911, scritto in numeri romani Medaglia ricordo di una nave da guerra Bronzo, dalle foto CVSTOS VEL VLTOR. Dietro: REGIA NAVE SAN MARCO MCMXI"
  },
  {
   "id": "scatola-iodarsenico-pisa",
   "titolo": "Scatola di Iodarsenico, Pisa",
   "breve": "Iodarsenico",
   "anno": "prima del 1946",
   "testo": "Una scatola di latta per fiale all’arsenico, con un serpente che sale sulla Torre di Pisa.",
   "immagine": "img/oggetti/scatola-iodarsenico-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/scatola-iodarsenico-ritaglio.webp",
   "formaRitaglio": 1.376,
   "azione": "Leggi la scheda",
   "link": "schede/scatola-iodarsenico-pisa.html",
   "altro": "img/oggetti/scatola-iodarsenico-retro.webp",
   "ritaglioAltro": "img/oggetti/scatola-iodarsenico-ritaglio-retro.webp",
   "tag": [
    "scatola",
    "farmacia",
    "pisa"
   ],
   "cerca": "Primi decenni del Novecento, prima del 1946. È un’ipotesi Scatola di latta per fiale Latta stampata a colori LABORATORIO JODARSENICO, GIUSEPPE GUIDOTTI E C., PISA. IODARSENICO PER INIEZIONI DEL DOTT. L. LIVINI, 1° GRADO"
  },
  {
   "id": "medaglia-proteggi-l-alpino",
   "titolo": "Medaglia «Proteggi l’Alpino»",
   "breve": "Proteggi l’Alpino",
   "anno": "ipotesi: 1920-1945",
   "testo": "La Madonna sopra le cime da un lato, un alpino con la piccozza dall’altro.",
   "immagine": "img/oggetti/medaglia-proteggi-alpino-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-proteggi-alpino-ritaglio.webp",
   "formaRitaglio": 0.806,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-proteggi-l-alpino.html",
   "altro": "img/oggetti/medaglia-proteggi-alpino-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-proteggi-alpino-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "madonna",
    "alpini",
    "militare"
   ],
   "cerca": "Anni Venti - Quaranta. È un’ipotesi, dallo stile Medaglia devozionale per gli alpini Metallo color argento PROTEGGI L’ALPINO. Dietro: VERSO LA META"
  },
  {
   "id": "croci-al-merito-di-guerra",
   "titolo": "Due croci al merito di guerra",
   "breve": "Merito di guerra",
   "anno": "dal 1918",
   "testo": "Due croci di bronzo che sembrano uguali e vengono da stampi diversi.",
   "immagine": "img/oggetti/croce-merito-di-guerra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/croce-merito-di-guerra-ritaglio.webp",
   "formaRitaglio": 0.408,
   "azione": "Leggi la scheda",
   "link": "schede/croci-al-merito-di-guerra.html",
   "altro": "img/oggetti/croce-merito-di-guerra-prima-retro.webp",
   "ritaglioAltro": "img/oggetti/croce-merito-di-guerra-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "militare",
    "al-valore",
    "grande-guerra"
   ],
   "cerca": "Dal 1918, regno di Vittorio Emanuele III Decorazione militare, due esemplari Bronzo, nastro azzurro e bianco MERITO DI GVERRA, con il monogramma VE III. Dietro: stella raggiante"
  },
  {
   "id": "crocifisso-a-trifoglio-con-teschio",
   "titolo": "Crocifisso a trifoglio con teschio",
   "breve": "Crocifisso a trifoglio",
   "anno": "ipotesi: 1880-1950",
   "testo": "Bracci a trifoglio, Sacro Cuore e, in basso, il teschio di Adamo.",
   "immagine": "img/oggetti/crocifisso-trifoglio-teschio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/crocifisso-trifoglio-teschio-ritaglio.webp",
   "formaRitaglio": 0.512,
   "azione": "Leggi la scheda",
   "link": "schede/crocifisso-a-trifoglio-con-teschio.html",
   "altro": "img/oggetti/crocifisso-trifoglio-teschio-retro.webp",
   "ritaglioAltro": "img/oggetti/crocifisso-trifoglio-teschio-ritaglio-retro.webp",
   "tag": [
    "crocifisso",
    "religioso",
    "teschio"
   ],
   "cerca": "Tra fine Ottocento e metà Novecento. È un’ipotesi Crocifisso da appendere Metallo color argento, figura fissata con tre perni INRI"
  },
  {
   "id": "crocifisso-a-tubo-con-teschio",
   "titolo": "Crocifisso a tubo con teschio",
   "breve": "Crocifisso a tubo",
   "anno": "ipotesi: 1880-1950",
   "testo": "Bracci lisci, volto consumato dalle dita e un piccolo teschio in rilievo.",
   "immagine": "img/oggetti/crocifisso-tubo-teschio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/crocifisso-tubo-teschio-ritaglio.webp",
   "formaRitaglio": 0.535,
   "azione": "Leggi la scheda",
   "link": "schede/crocifisso-a-tubo-con-teschio.html",
   "tag": [
    "crocifisso",
    "religioso",
    "teschio"
   ],
   "cerca": "Tra fine Ottocento e metà Novecento. È un’ipotesi Crocifisso da appendere o da portare Metallo argentato, consumato INRI"
  },
  {
   "id": "crocifisso-in-rame-sbalzato",
   "titolo": "Crocifisso in rame sbalzato",
   "breve": "Crocifisso in rame",
   "anno": "ipotesi: 1960-1980",
   "testo": "Una lamina battuta a mano, con i bordi arrotolati come un foglio di carta.",
   "immagine": "img/oggetti/crocifisso-rame-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/crocifisso-rame-ritaglio.webp",
   "formaRitaglio": 0.558,
   "azione": "Leggi la scheda",
   "link": "schede/crocifisso-in-rame-sbalzato.html",
   "altro": "img/oggetti/crocifisso-rame-retro.webp",
   "ritaglioAltro": "img/oggetti/crocifisso-rame-ritaglio-retro.webp",
   "tag": [
    "crocifisso",
    "religioso",
    "rame"
   ],
   "cerca": "Seconda metà del Novecento. È un’ipotesi, dallo stile Pannello da parete, lavorato a mano Lamina di rame Un segno in basso, forse una firma, che non riusciamo a leggere"
  },
  {
   "id": "specchio-ceramica-caltagirone",
   "titolo": "Specchio in ceramica di Caltagirone",
   "breve": "Specchio di Caltagirone",
   "anno": "ipotesi: dopo il 1950",
   "testo": "Una cornice in ceramica siciliana, con una firma ancora da decifrare.",
   "immagine": "img/oggetti/specchio-caltagirone-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/specchio-caltagirone-ritaglio.webp",
   "formaRitaglio": 0.746,
   "azione": "Leggi la scheda",
   "link": "schede/specchio-ceramica-caltagirone.html",
   "tag": [
    "specchio",
    "ceramica",
    "casa",
    "sicilia"
   ],
   "cerca": "Seconda metà del Novecento. È un’ipotesi Specchio da parete con cornice in ceramica Ceramica smaltata e dipinta Una firma a mano, forse Verzis o Vercis, e sotto CALTAGIRONE"
  },
  {
   "id": "locandina-arancia-meccanica",
   "titolo": "Locandina di «Arancia meccanica»",
   "breve": "Arancia meccanica",
   "anno": "film del 1971",
   "testo": "Una locandina da cinema con lo spazio bianco per gli orari, mai riempito.",
   "immagine": "img/oggetti/locandina-arancia-meccanica-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/locandina-arancia-meccanica-ritaglio.webp",
   "formaRitaglio": 0.473,
   "azione": "Leggi la scheda",
   "link": "schede/locandina-arancia-meccanica.html",
   "tag": [
    "cinema",
    "carta"
   ],
   "cerca": "Film del 1971. L’anno di stampa della locandina non è verificato Locandina da cinema Carta stampata UN FILM DI STANLEY KUBRICK, ARANCIA MECCANICA. In basso: Rotoedit, WARNER BROS ITALIA SPA, WB 648"
  },
  {
   "id": "portachiavi-170-audacia",
   "titolo": "Portachiavi «170 Audacia»",
   "breve": "170 Audacia",
   "anno": "ipotesi: 1988-1990",
   "testo": "Un portachiavi da corso militare, ancora nella sua bustina blu.",
   "immagine": "img/oggetti/portachiavi-170-audacia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/portachiavi-170-audacia-ritaglio.webp",
   "formaRitaglio": 0.292,
   "azione": "Leggi la scheda",
   "link": "schede/portachiavi-170-audacia.html",
   "tag": [
    "militare",
    "portachiavi",
    "anni-ottanta"
   ],
   "cerca": "Probabilmente 1988-1990 Portachiavi militare, ricordo di corso Metallo color argento, bustina di plastica blu 170, AUDACIA"
  },
  {
   "id": "specchio-da-toeletta-con-monogramma",
   "titolo": "Specchio da toeletta con monogramma",
   "breve": "Specchio con monogramma",
   "anno": "ipotesi: 1880-1920",
   "testo": "Uno specchio a mano con due iniziali intrecciate e un vetro che non riflette più bene.",
   "immagine": "img/oggetti/specchio-toeletta-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/specchio-toeletta-ritaglio.webp",
   "formaRitaglio": 1.436,
   "azione": "Leggi la scheda",
   "link": "schede/specchio-da-toeletta-con-monogramma.html",
   "tag": [
    "specchio",
    "casa"
   ],
   "cerca": "Tra fine Ottocento e primo Novecento. È un’ipotesi Specchio a mano da toeletta Metallo argentato o argento: i punzoni non sono leggibili con certezza Monogramma con le lettere A e D. Due punzoni accanto al vetro"
  },
  {
   "id": "caraffe-cecoslovacchia",
   "titolo": "Due caraffe dalla Cecoslovacchia",
   "breve": "Caraffe cecoslovacche",
   "anno": "prima del 1993",
   "testo": "Fiori rossi e gialli, e sul fondo il nome di un paese che non c’è più.",
   "immagine": "img/oggetti/caraffe-cecoslovacchia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/caraffe-cecoslovacchia-ritaglio.webp",
   "formaRitaglio": 1.837,
   "azione": "Leggi la scheda",
   "link": "schede/caraffe-cecoslovacchia.html",
   "altro": "img/oggetti/caraffe-cecoslovacchia-retro.webp",
   "ritaglioAltro": "img/oggetti/caraffe-cecoslovacchia-ritaglio-retro.webp",
   "tag": [
    "ceramica",
    "casa",
    "cecoslovacchia"
   ],
   "cerca": "Prima del 1993, più probabilmente dopo il 1950. È un’ipotesi Coppia di caraffe da tavola Ceramica smaltata, fiori applicati a decalcomania Sul fondo: CZECHOSLOVAKIA"
  },
  {
   "id": "etichetta-baule-vezzani-torino",
   "titolo": "Etichetta di un baule Vezzani, Torino",
   "breve": "Valigeria Vezzani",
   "anno": "ipotesi: 1920-1945",
   "testo": "Rossa, blu e oro: l’etichetta di un valigiaio davanti alla stazione di Torino.",
   "immagine": "img/oggetti/etichetta-baule-vezzani-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/etichetta-baule-vezzani-ritaglio.webp",
   "formaRitaglio": 1.31,
   "azione": "Leggi la scheda",
   "link": "schede/etichetta-baule-vezzani-torino.html",
   "tag": [
    "carta",
    "viaggi",
    "torino"
   ],
   "cerca": "Anni Venti - Quaranta. È un’ipotesi Etichetta di fabbrica all’interno di un baule Etichetta stampata, su fodera a quadretti PRIMARIA VALIGERIA TORINESE, AMEDEO VEZZANI, TORINO, TEL. 47074, PIAZZA CARLO FELICE 5, PIAZZA LAGRANGE 1"
  },
  {
   "id": "bossoli-e-caricatori-mannlicher",
   "titolo": "Bossoli e caricatori Mannlicher",
   "breve": "Bossoli Mannlicher",
   "anno": "1915-1918, probabile",
   "testo": "Bossoli vuoti e caricatori austro-ungarici, dal fucile che i soldati italiani chiamavano ta-pum.",
   "immagine": "img/oggetti/cartucce-mannlicher-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartucce-mannlicher-ritaglio.webp",
   "formaRitaglio": 1.635,
   "azione": "Leggi la scheda",
   "link": "schede/bossoli-e-caricatori-mannlicher.html",
   "tag": [
    "grande-guerra",
    "militare",
    "austria-ungheria"
   ],
   "cerca": "Prima guerra mondiale, probabile Bossoli, proiettili e caricatori austro-ungarici Ferro e ottone, molto ossidati Tacche sul fondello"
  },
  {
   "id": "caricatori-modello-91",
   "titolo": "Caricatori del modello 91",
   "breve": "Caricatori modello 91",
   "anno": "1915-1918 o dopo",
   "testo": "Un caricatore italiano con i suoi sei bossoli vuoti, ancora in fila.",
   "immagine": "img/oggetti/caricatori-91-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/caricatori-91-ritaglio.webp",
   "formaRitaglio": 1.218,
   "azione": "Leggi la scheda",
   "link": "schede/caricatori-modello-91.html",
   "altro": "img/oggetti/caricatori-91-retro.webp",
   "ritaglioAltro": "img/oggetti/caricatori-91-ritaglio-retro.webp",
   "tag": [
    "grande-guerra",
    "militare"
   ],
   "cerca": "Prima guerra mondiale o dopo Caricatori con bossoli e proiettili italiani Ottone e ferro ossidati Lettere sul fondello, non ancora lette"
  },
  {
   "id": "pallette-di-shrapnel",
   "titolo": "Pallette di shrapnel",
   "breve": "Pallette di shrapnel",
   "anno": "1915-1918, probabile",
   "testo": "Le sfere di piombo e di ferro che stavano dentro i proiettili d’artiglieria della Grande Guerra.",
   "immagine": "img/oggetti/pallette-shrapnel-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/pallette-shrapnel-ritaglio.webp",
   "formaRitaglio": 2.023,
   "azione": "Leggi la scheda",
   "link": "schede/pallette-di-shrapnel.html",
   "tag": [
    "grande-guerra",
    "militare",
    "artiglieria"
   ],
   "cerca": "Prima guerra mondiale, probabile Sfere contenute nei proiettili d’artiglieria Piombo e ferro, dalle foto Nessuna"
  },
  {
   "id": "cappello-alpino-battaglione-reclute-julia",
   "titolo": "Cappello alpino del Battaglione Reclute Julia",
   "breve": "Cappello alpino Julia",
   "anno": "1955-1962",
   "testo": "Il cappello di una recluta della Julia, con i distintivi della caserma di Bassano del Grappa.",
   "immagine": "img/oggetti/cappello-alpino-julia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cappello-alpino-julia-ritaglio.webp",
   "formaRitaglio": 0.769,
   "azione": "Leggi la scheda",
   "link": "schede/cappello-alpino-battaglione-reclute-julia.html",
   "altro": "img/oggetti/cappello-alpino-julia-retro.webp",
   "tag": [
    "militare",
    "alpini",
    "bassano-del-grappa",
    "ricordo"
   ],
   "cerca": "1955-1962, dai distintivi Cappello da alpino con distintivi ricordo Feltro, nastro, metallo smaltato Battaglione Addestramento Reclute Julia, Bassano del Grappa. B.A.R. Julia. 8, O là o rompi. Oltre la morte"
  },
  {
   "id": "flacone-in-vetro-ambra",
   "titolo": "Flacone in vetro ambra",
   "breve": "Flacone in vetro ambra",
   "anno": "Primo Novecento, ipotesi",
   "testo": "Un piccolo flacone da farmacia, ancora tappato. Dentro c’è una sostanza gialla senza nome.",
   "immagine": "img/oggetti/flacone-vetro-ambra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/flacone-vetro-ambra-ritaglio.webp",
   "formaRitaglio": 0.379,
   "azione": "Leggi la scheda",
   "link": "schede/flacone-in-vetro-ambra.html",
   "altro": "img/oggetti/flacone-vetro-ambra-alto.webp",
   "ritaglioAltro": "img/oggetti/flacone-vetro-ambra-ritaglio-retro.webp",
   "tag": [
    "farmacia",
    "vetro"
   ],
   "cerca": "Fine Ottocento o prima metà del Novecento, ipotesi Flaconcino da farmacia o da laboratorio Vetro ambra con bolle, sughero 10, a rilievo sotto la base"
  },
  {
   "id": "medaglia-benedetto-xv-madonna-della-seggiola",
   "titolo": "Medaglia di Benedetto XV con la Madonna della Seggiola",
   "breve": "Benedetto XV e la Seggiola",
   "anno": "1914-1922",
   "testo": "Il ritratto di Benedetto XV e, dietro, la Madonna della Seggiola di Raffaello.",
   "immagine": "img/oggetti/medaglia-madonna-della-seggiola-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-madonna-della-seggiola-ritaglio.webp",
   "formaRitaglio": 0.902,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-benedetto-xv-madonna-della-seggiola.html",
   "altro": "img/oggetti/medaglia-madonna-della-seggiola-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-madonna-della-seggiola-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "madonna",
    "papi"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione con anello Metallo color argento BENEDICTVS XV PONT MAX"
  },
  {
   "id": "fregio-milizia-universitaria",
   "titolo": "Fregio della Milizia universitaria",
   "breve": "Fregio universitario",
   "anno": "1924-1943",
   "testo": "L’aquila, il libro e il moschetto della Milizia universitaria: il regime tra gli studenti.",
   "immagine": "img/oggetti/fregio-milizia-universitaria-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/fregio-milizia-universitaria-ritaglio.webp",
   "formaRitaglio": 1.394,
   "azione": "Leggi la scheda",
   "link": "schede/fregio-milizia-universitaria.html",
   "altro": "img/oggetti/fregio-milizia-universitaria-retro.webp",
   "ritaglioAltro": "img/oggetti/fregio-milizia-universitaria-ritaglio-retro.webp",
   "tag": [
    "militare",
    "fascismo",
    "distintivo"
   ],
   "cerca": "1924-1943 Fregio da uniforme, da cucire Metallo argentato, stampato Nessuna"
  },
  {
   "id": "stella-militare-zigrinata",
   "titolo": "Stella militare zigrinata",
   "breve": "Stella zigrinata",
   "anno": "1915-1918, probabile",
   "testo": "Una stella da uniforme a righe sottili, fissata con una vite. Forse da ufficiale.",
   "immagine": "img/oggetti/stella-zigrinata-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/stella-zigrinata-ritaglio.webp",
   "formaRitaglio": 1.068,
   "azione": "Leggi la scheda",
   "link": "schede/stella-militare-zigrinata.html",
   "altro": "img/oggetti/stella-zigrinata-retro.webp",
   "ritaglioAltro": "img/oggetti/stella-zigrinata-ritaglio-retro.webp",
   "tag": [
    "militare",
    "grande-guerra",
    "distintivo"
   ],
   "cerca": "Prima guerra mondiale, probabile Stella da uniforme con vite Metallo color argento Una piccola stella e altri segni sul dado, poco leggibili"
  },
  {
   "id": "distintivo-partito-nazionale-fascista",
   "titolo": "Distintivo del Partito Nazionale Fascista",
   "breve": "Distintivo del PNF",
   "anno": "1921-1943",
   "testo": "Il distintivo smaltato che gli iscritti al partito portavano all’occhiello.",
   "immagine": "img/oggetti/distintivo-pnf-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/distintivo-pnf-ritaglio.webp",
   "formaRitaglio": 0.627,
   "azione": "Leggi la scheda",
   "link": "schede/distintivo-partito-nazionale-fascista.html",
   "altro": "img/oggetti/distintivo-pnf-retro.webp",
   "ritaglioAltro": "img/oggetti/distintivo-pnf-ritaglio-retro.webp",
   "tag": [
    "fascismo",
    "distintivo"
   ],
   "cerca": "1921-1943 Distintivo da giacca Metallo smaltato, attacco a bottone P N F"
  },
  {
   "id": "medaglia-gioventu-cattolica-1918",
   "titolo": "Medaglia della Gioventù Cattolica Italiana",
   "breve": "Gioventù Cattolica",
   "anno": "1918",
   "testo": "La medaglia per i cinquant’anni della Gioventù Cattolica Italiana, 1868-1918.",
   "immagine": "img/oggetti/medaglia-gioventu-cattolica-1918-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-gioventu-cattolica-1918-ritaglio.webp",
   "formaRitaglio": 0.748,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-gioventu-cattolica-1918.html",
   "altro": "img/oggetti/medaglia-gioventu-cattolica-1918-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-gioventu-cattolica-1918-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "papi"
   ],
   "cerca": "1918 Medaglia commemorativa con anello Metallo argentato o bronzo scurito BENEDICTVS XV PONT MAX. Dietro: CINQVANTENARIO DELLA GIOVENTV CATTOLICA ITALIANA 1868-1918, P A S"
  },
  {
   "id": "medaglia-anno-santo-1933-1934",
   "titolo": "Medaglia dell’Anno Santo 1933-1934",
   "breve": "Anno Santo 1933",
   "anno": "1933-1934",
   "testo": "Pio XI e Cristo Redentore: il ricordo del giubileo straordinario del 1933.",
   "immagine": "img/oggetti/medaglia-anno-santo-1933-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-anno-santo-1933-ritaglio.webp",
   "formaRitaglio": 0.877,
   "azione": "Leggi la scheda",
   "link": "schede/medaglia-anno-santo-1933-1934.html",
   "altro": "img/oggetti/medaglia-anno-santo-1933-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-anno-santo-1933-ritaglio-retro.webp",
   "tag": [
    "medaglia",
    "religioso",
    "papi",
    "anni-trenta"
   ],
   "cerca": "1933-1934 Medaglia ricordo del giubileo, con anello Ottone o bronzo PIO XI P M ROMA ANNO SANTO 1933-1934. Dietro: REDEMPTOR MUNDI"
  },
  {
   "id": "madonna-di-montenero-tascabile",
   "titolo": "Madonna di Montenero tascabile",
   "breve": "Montenero tascabile",
   "anno": "Primo Novecento, ipotesi",
   "testo": "La Madonna di Montenero in una custodia di ferro, da portare in tasca.",
   "immagine": "img/oggetti/madonna-montenero-tascabile-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/madonna-montenero-tascabile-ritaglio.webp",
   "formaRitaglio": 0.45,
   "azione": "Leggi la scheda",
   "link": "schede/madonna-di-montenero-tascabile.html",
   "altro": "img/oggetti/madonna-montenero-tascabile-retro.webp",
   "ritaglioAltro": "img/oggetti/madonna-montenero-tascabile-ritaglio-retro.webp",
   "tag": [
    "religioso",
    "madonna",
    "livorno"
   ],
   "cerca": "Prima metà del Novecento, ipotesi Statuina devozionale con custodia Lega metallica chiara, custodia in ferro MONTENERO, sulla base"
  },
  {
   "id": "set-da-toeletta-in-ceramica",
   "titolo": "Set da toeletta in ceramica dipinta",
   "breve": "Set da toeletta",
   "anno": "Primo Novecento, ipotesi",
   "testo": "Catino, brocca e portasapone dipinti in arancio e lilla: il bagno prima del bagno.",
   "immagine": "img/oggetti/set-toeletta-ceramica-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/set-toeletta-ceramica-ritaglio.webp",
   "formaRitaglio": 1.229,
   "azione": "Leggi la scheda",
   "link": "schede/set-da-toeletta-in-ceramica.html",
   "tag": [
    "ceramica",
    "casa"
   ],
   "cerca": "Fine Ottocento o primo Novecento, ipotesi Catino, brocca e portasapone Ceramica dipinta Un marchio, che non abbiamo fotografato"
  },
  {
   "id": "spille-barcellona-anni-novanta",
   "titolo": "Spille del Barcellona, anni Novanta",
   "breve": "Spille del Barcellona",
   "anno": "Anni Novanta",
   "testo": "Trentatré giocatori e il loro allenatore, Johan Cruyff: il Barcellona di metà anni Novanta.",
   "immagine": "img/oggetti/spille-barcellona-anni-novanta-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spille-barcellona-anni-novanta-ritaglio.webp",
   "formaRitaglio": 0.826,
   "azione": "Leggi la scheda",
   "link": "schede/spille-barcellona-anni-novanta.html",
   "altro": "img/oggetti/spille-barcellona-anni-novanta-retro.webp",
   "tag": [
    "distintivo",
    "calcio",
    "barcellona",
    "anni-novanta"
   ],
   "cerca": "Metà degli anni Novanta Serie di 34 spille con ritratto Metallo e resina Il nome sul cartiglio. Dietro: Sport, Lineva, FCB"
  },
  {
   "id": "bottiglia-in-vetro-ambra",
   "titolo": "Bottiglia quadrata in vetro ambra",
   "breve": "Bottiglia ambra",
   "anno": "Ipotesi: 1880-1950",
   "testo": "Quadrata, scura e senza marchi. Ha ancora il suo tappo di sughero.",
   "immagine": "img/oggetti/bottiglia-vetro-ambra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bottiglia-vetro-ambra-ritaglio.webp",
   "formaRitaglio": 0.562,
   "azione": "Leggi la scheda",
   "link": "schede/bottiglia-in-vetro-ambra.html",
   "altro": "img/oggetti/bottiglia-vetro-ambra-base.webp",
   "tag": [
    "vetro",
    "casa",
    "ottocento"
   ],
   "cerca": "Tra la fine dell’Ottocento e la metà del Novecento. È un’ipotesi Bottiglia con tappo di sughero Vetro color ambra, sughero Nessuna"
  },
  {
   "id": "sigillo-per-ceralacca-in-metallo",
   "titolo": "Sigillo per ceralacca, mai inciso",
   "breve": "Sigillo mai inciso",
   "anno": "Ipotesi: primo Novecento",
   "testo": "Un sigillo per ceralacca con la base liscia: le iniziali non sono mai state incise.",
   "immagine": "img/oggetti/sigillo-ceralacca-metallo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/sigillo-ceralacca-metallo-ritaglio.webp",
   "formaRitaglio": 0.408,
   "azione": "Leggi la scheda",
   "link": "schede/sigillo-per-ceralacca-in-metallo.html",
   "altro": "img/oggetti/sigillo-ceralacca-metallo-base.webp",
   "ritaglioAltro": "img/oggetti/sigillo-ceralacca-metallo-ritaglio-retro.webp",
   "formaGiro": 1.313,
   "tag": [
    "scrittura",
    "novecento"
   ],
   "cerca": "Primo Novecento. È un’ipotesi Sigillo da scrivania Metallo color argento. Non ancora analizzato Nessuna. La base è liscia"
  },
  {
   "id": "timbro-in-legno-e-metallo",
   "titolo": "Timbro in legno e metallo",
   "breve": "Timbro in legno",
   "anno": "Ipotesi: 1900-1950",
   "testo": "Un vecchio timbro con il manico di legno. Il testo c’è, ma per ora non si legge.",
   "immagine": "img/oggetti/timbro-in-legno-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/timbro-in-legno-ritaglio.webp",
   "formaRitaglio": 0.683,
   "azione": "Leggi la scheda",
   "link": "schede/timbro-in-legno-e-metallo.html",
   "altro": "img/oggetti/timbro-in-legno-base.webp",
   "ritaglioAltro": "img/oggetti/timbro-in-legno-ritaglio-retro.webp",
   "tag": [
    "scrittura",
    "novecento"
   ],
   "cerca": "Prima metà del Novecento. È un’ipotesi Timbro da ufficio o da bottega Legno tornito e metallo Un testo in rilievo, non ancora letto"
  },
  {
   "id": "reliquia-anfrosina-berardi",
   "titolo": "Libretto con reliquia di Anfrosina Berardi",
   "breve": "Anfrosina Berardi",
   "anno": "prima del 2021",
   "testo": "Un libretto tascabile dedicato a una bambina abruzzese morta a dodici anni nel 1933.",
   "immagine": "img/oggetti/reliquia-anfrosina-berardi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/reliquia-anfrosina-berardi-ritaglio.webp",
   "formaRitaglio": 0.677,
   "azione": "Leggi la scheda",
   "link": "schede/reliquia-anfrosina-berardi.html",
   "altro": "img/oggetti/reliquia-anfrosina-berardi-retro.webp",
   "ritaglioAltro": "img/oggetti/reliquia-anfrosina-berardi-ritaglio-retro.webp",
   "tag": [
    "religioso",
    "ricordo",
    "novecento"
   ],
   "cerca": "Prima del 2021, probabilmente secondo Novecento. È un’ipotesi Custodia devozionale con placchetta, reliquia e preghiera Placchetta in metallo, stoffa, carta, custodia rigida SERVA DI DIO ANFROSINA BERARDI. EX INDUMENTIS"
  },
  {
   "id": "tagliacarte-val-gardena-1923",
   "titolo": "Tagliacarte dalla Val Gardena",
   "breve": "Tagliacarte 1923",
   "anno": "1923",
   "testo": "Intagliato in Val Gardena, con luogo, date e firma scritti a penna sul retro.",
   "immagine": "img/oggetti/tagliacarte-val-gardena-1923-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tagliacarte-val-gardena-1923-ritaglio.webp",
   "formaRitaglio": 0.256,
   "azione": "Leggi la scheda",
   "link": "schede/tagliacarte-val-gardena-1923.html",
   "altro": "img/oggetti/tagliacarte-val-gardena-1923-retro.webp",
   "ritaglioAltro": "img/oggetti/tagliacarte-val-gardena-1923-ritaglio-retro.webp",
   "tag": [
    "scrittura",
    "anni-venti",
    "ricordo"
   ],
   "cerca": "Agosto 1923, scritto sull’oggetto Tagliacarte intagliato a mano, ricordo di un soggiorno Legno, in parte dipinto Dietro: G.E.C.V. Selva Val Gardena Trentino 16-31.VIII.1923, e una firma"
  },
  {
   "id": "busto-di-nefertiti-in-pietra",
   "titolo": "Busto di Nefertiti in pietra",
   "breve": "Nefertiti",
   "anno": "Ipotesi: 1950-2000",
   "testo": "Un ricordo di viaggio in pietra venata, copia del busto trovato in Egitto nel 1912.",
   "immagine": "img/oggetti/busto-nefertiti-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/busto-nefertiti-ritaglio.webp",
   "formaRitaglio": 0.617,
   "azione": "Leggi la scheda",
   "link": "schede/busto-di-nefertiti-in-pietra.html",
   "altro": "img/oggetti/busto-nefertiti-retro.webp",
   "ritaglioAltro": "img/oggetti/busto-nefertiti-ritaglio-retro.webp",
   "tag": [
    "pietra",
    "ricordo",
    "novecento"
   ],
   "cerca": "Secondo Novecento. È un’ipotesi Souvenir, scultura da tavolo Pietra chiara venata, forse alabastro Nessuna"
  },
  {
   "id": "teschio-decorativo",
   "titolo": "Teschio decorativo",
   "breve": "Teschio",
   "anno": "Novecento, ipotesi",
   "testo": "Una riproduzione con la base piatta e le suture incise a una a una.",
   "immagine": "img/oggetti/teschio-decorativo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/teschio-decorativo-ritaglio.webp",
   "formaRitaglio": 0.617,
   "azione": "Leggi la scheda",
   "link": "schede/teschio-decorativo.html",
   "altro": "img/oggetti/teschio-decorativo-lato.webp",
   "ritaglioAltro": "img/oggetti/teschio-decorativo-ritaglio-retro.webp",
   "tag": [
    "teschio",
    "casa",
    "novecento"
   ],
   "cerca": "Novecento. È un’ipotesi Oggetto decorativo a forma di teschio Forse resina. Non ancora analizzata Nessuna"
  },
  {
   "id": "cucchiaio-con-manico-in-argento",
   "titolo": "Cucchiaio da servizio con manico lavorato",
   "breve": "Cucchiaio lavorato",
   "anno": "Ipotesi: 1880-1920",
   "testo": "Volute, foglie e un medaglione senza iniziali. Il punzone sembra quello dell’argento.",
   "immagine": "img/oggetti/cucchiaio-manico-argento-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cucchiaio-manico-argento-ritaglio.webp",
   "formaRitaglio": 0.296,
   "azione": "Leggi la scheda",
   "link": "schede/cucchiaio-con-manico-in-argento.html",
   "altro": "img/oggetti/cucchiaio-manico-argento-retro.webp",
   "ritaglioAltro": "img/oggetti/cucchiaio-manico-argento-ritaglio-retro.webp",
   "tag": [
    "casa",
    "novecento"
   ],
   "cerca": "Tra la fine dell’Ottocento e i primi del Novecento. È un’ipotesi Cucchiaio da portata Manico in metallo, forse argento. Paletta forse in corno Un piccolo punzone sul manico, sembra 800"
  },
  {
   "id": "vaso-a-tripode-con-figure-classiche",
   "titolo": "Vaso a tripode con figure classiche",
   "breve": "Vaso a tripode",
   "anno": "Novecento, ipotesi",
   "testo": "Un corteo di musici e danzatrici gira intorno a un vaso su tre piedi.",
   "immagine": "img/oggetti/vaso-figure-classiche-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/vaso-figure-classiche-ritaglio.webp",
   "formaRitaglio": 0.488,
   "azione": "Leggi la scheda",
   "link": "schede/vaso-a-tripode-con-figure-classiche.html",
   "altro": "img/oggetti/vaso-figure-classiche-retro.webp",
   "ritaglioAltro": "img/oggetti/vaso-figure-classiche-ritaglio-retro.webp",
   "tag": [
    "casa",
    "novecento"
   ],
   "cerca": "Novecento. È un’ipotesi Vaso ornamentale su tre piedi Forse resina color terracotta. Non ancora analizzata Nessuna trovata"
  }
 ],
 "orologi-gioielli": [
  {
   "id": "seiko-6139-6002-pogue",
   "titolo": "Seiko 6139-6002, il «Pogue»",
   "breve": "Seiko «Pogue»",
   "anno": "1971",
   "testo": "Quadrante giallo, ghiera blu e rossa. Lo stesso modello che William Pogue portò nello spazio nel 1973.",
   "immagine": "img/oggetti/seiko-6139-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/seiko-6139-ritaglio.webp",
   "formaRitaglio": 0.492,
   "azione": "Leggi la scheda",
   "link": "schede/seiko-6139-6002-pogue.html",
   "altro": "img/oggetti/seiko-6139-retro.webp",
   "ritaglioAltro": "img/oggetti/seiko-6139-ritaglio-retro.webp",
   "tag": [
    "orologio",
    "seiko",
    "cronografo",
    "automatico",
    "anni-settanta"
   ],
   "cerca": "Luglio 1971, secondo il numero di serie Cronografo automatico da polso, con giorno e data Acciaio, scritto sul fondello SEIKO CHRONOGRAPH AUTOMATIC - WATER 70m RESIST. Dietro: 6139-6002"
  },
  {
   "id": "seiko-2205-0280",
   "titolo": "Seiko 2205-0280 Hi-Beat",
   "breve": "Seiko Sealion",
   "anno": "1972",
   "testo": "Quadrante grigio azzurro, data in rilievo e un leone marino inciso sul fondello.",
   "immagine": "img/oggetti/seiko-2205-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/seiko-2205-ritaglio.webp",
   "formaRitaglio": 0.594,
   "azione": "Leggi la scheda",
   "link": "schede/seiko-2205-0280.html",
   "altro": "img/oggetti/seiko-2205-retro.webp",
   "ritaglioAltro": "img/oggetti/seiko-2205-ritaglio-retro.webp",
   "tag": [
    "orologio",
    "seiko",
    "automatico",
    "anni-settanta"
   ],
   "cerca": "Maggio 1972, secondo il numero di serie Orologio automatico da polso con data, probabilmente da donna Acciaio, scritto sul fondello SEIKO AUTOMATIC - 17 JEWELS HI-BEAT. Dietro: SEALION LD-330 - 2205-0280"
  },
  {
   "id": "seiko-a939-5000",
   "titolo": "Seiko A939-5000 Alarm Chronograph",
   "breve": "Seiko digitale",
   "anno": "1981",
   "testo": "Sveglia, cronometro e timer in una cassa a otto lati. Sulla chiusura, a mano, la data dell’ultima pila.",
   "immagine": "img/oggetti/seiko-a939-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/seiko-a939-ritaglio.webp",
   "formaRitaglio": 0.525,
   "azione": "Leggi la scheda",
   "link": "schede/seiko-a939-5000.html",
   "altro": "img/oggetti/seiko-a939-retro.webp",
   "ritaglioAltro": "img/oggetti/seiko-a939-ritaglio-retro.webp",
   "tag": [
    "orologio",
    "seiko",
    "digitale",
    "cronografo",
    "anni-ottanta"
   ],
   "cerca": "Dicembre 1981, secondo il numero di serie Orologio digitale al quarzo con display LCD Acciaio, scritto sul fondello SEIKO ALARM - CHRONOGRAPH. Dietro: A939-5000, numero di serie 1D1792. Sulla chiusura, a mano: Pila 02.90"
  },
  {
   "id": "citizen-automatic-1977",
   "titolo": "Citizen Automatic 21 Jewels",
   "breve": "Citizen Automatic",
   "anno": "1977",
   "testo": "Quadrante blu notte e 21 rubini. Il numero sul fondello racconta il mese in cui è nato: ottobre 1977.",
   "immagine": "img/oggetti/citizen-automatic-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/citizen-automatic-ritaglio.webp",
   "formaRitaglio": 0.379,
   "azione": "Leggi la scheda",
   "link": "schede/citizen-automatic-1977.html",
   "altro": "img/oggetti/citizen-automatic-retro.webp",
   "ritaglioAltro": "img/oggetti/citizen-automatic-ritaglio-retro.webp",
   "tag": [
    "orologio",
    "citizen",
    "automatico",
    "anni-settanta"
   ],
   "cerca": "Ottobre 1977, secondo il numero di serie Orologio automatico da polso con data, probabilmente da donna Acciaio, scritto sul fondello CITIZEN AUTOMATIC - 21 JEWELS. Dietro: CITIZEN WATCH CO. - 4-169131 SMK - 7102446 - 74-4255 - JAPAN"
  },
  {
   "id": "bremoka-paracadutisti",
   "titolo": "Bremoka, imitazione di un orologio sovietico",
   "breve": "Bremoka",
   "anno": "ipotesi: anni Ottanta",
   "testo": "Sembra un orologio dei paracadutisti sovietici. Girandolo si legge Made in China.",
   "immagine": "img/oggetti/bremoka-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bremoka-ritaglio.webp",
   "formaRitaglio": 0.627,
   "azione": "Leggi la scheda",
   "link": "schede/bremoka-paracadutisti.html",
   "altro": "img/oggetti/bremoka-retro.webp",
   "ritaglioAltro": "img/oggetti/bremoka-ritaglio-retro.webp",
   "tag": [
    "orologio",
    "militare",
    "anni-ottanta"
   ],
   "cerca": "Dagli anni Ottanta in poi. È un’ipotesi Orologio da polso, 17 rubini, probabilmente a carica manuale Metallo color acciaio, cinturino bordeaux BREMOKA, scritto con una sigma al posto della E - 17 JEWELS. Dietro: adesivo «Made in China»"
  },
  {
   "id": "casio-ltp-1281",
   "titolo": "Casio LTP-1281",
   "breve": "Casio da donna",
   "anno": "ipotesi: dopo il 2000",
   "testo": "Cassa a botte, due numeri e le lancette. Il più giovane tra gli orologi dell’archivio.",
   "immagine": "img/oggetti/casio-ltp-1281-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/casio-ltp-1281-ritaglio.webp",
   "formaRitaglio": 0.388,
   "azione": "Leggi la scheda",
   "link": "schede/casio-ltp-1281.html",
   "altro": "img/oggetti/casio-ltp-1281-retro.webp",
   "ritaglioAltro": "img/oggetti/casio-ltp-1281-ritaglio-retro.webp",
   "tag": [
    "orologio",
    "casio",
    "quarzo",
    "da-donna"
   ],
   "cerca": "Recente, probabilmente dopo il 2000. È un’ipotesi Orologio al quarzo da donna Fondello in acciaio, scritto sul retro. Cassa in metallo cromato, probabilmente CASIO QUARTZ - WATER RESIST. Dietro: LTP-1281P - 1330 - JAPAN MOV’T - CASED IN CHINA"
  },
  {
   "id": "vetta-17-rubis",
   "titolo": "Vetta 17 Rubis",
   "breve": "Vetta 17 Rubis",
   "anno": "ipotesi: 1950-1965",
   "testo": "Quadrante chiaro con piccoli secondi. Svizzero di fabbrica, italiano di nome.",
   "immagine": "img/oggetti/vetta-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/vetta-ritaglio.webp",
   "formaRitaglio": 0.877,
   "azione": "Leggi la scheda",
   "link": "schede/vetta-17-rubis.html",
   "altro": "img/oggetti/vetta-retro.webp",
   "ritaglioAltro": "img/oggetti/vetta-ritaglio-retro.webp",
   "tag": [
    "orologio",
    "vetta",
    "carica-manuale",
    "anni-cinquanta"
   ],
   "cerca": "Anni Cinquanta o Sessanta. È un’ipotesi Orologio da polso a carica manuale Metallo color acciaio, finitura consumata sul bordo Vetta - 17 RUBIS - SWISS MADE. Dietro: SWISS MADE - 4812"
  },
  {
   "id": "tissot-carica-manuale",
   "titolo": "Tissot da polso, color oro",
   "breve": "Tissot dorato",
   "anno": "ipotesi: anni Sessanta",
   "testo": "Quadrante argentato e cassa sottile color oro. Dietro c’è il numero della chiave per aprirlo.",
   "immagine": "img/oggetti/tissot-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tissot-ritaglio.webp",
   "formaRitaglio": 0.933,
   "azione": "Leggi la scheda",
   "link": "schede/tissot-carica-manuale.html",
   "altro": "img/oggetti/tissot-retro.webp",
   "tag": [
    "orologio",
    "tissot",
    "carica-manuale",
    "anni-sessanta"
   ],
   "cerca": "Anni Sessanta. È un’ipotesi Orologio da polso, probabilmente a carica manuale Oro, secondo una scheda di vendita trovata in rete con gli stessi numeri del fondello. Il punzone non si vede nelle foto TISSOT. Dietro: USE KEY N° 315T"
  },
  {
   "id": "yema-quartz-digitale",
   "titolo": "Yema Quartz digitale",
   "breve": "Yema digitale",
   "anno": "Ipotesi: 1975-1990",
   "testo": "Un digitale francese con i giorni della settimana in italiano.",
   "immagine": "img/oggetti/yema-digitale-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/yema-digitale-ritaglio.webp",
   "formaRitaglio": 0.36,
   "azione": "Leggi la scheda",
   "link": "schede/yema-quartz-digitale.html",
   "tag": [
    "orologio",
    "digitale",
    "quarzo",
    "francia"
   ],
   "cerca": "Fine anni Settanta o anni Ottanta. È un’ipotesi Orologio digitale da polso Acciaio e metallo dorato consumato YEMA, HR MN S/D, DO LU MA ME GI VE SA, QUARTZ"
  },
  {
   "id": "swatch-sole-mio-gm124",
   "titolo": "Swatch «Sole Mio»",
   "breve": "Swatch «Sole Mio»",
   "anno": "1994",
   "testo": "Il golfo di Napoli su un orologio svizzero. Il panorama continua sul cinturino.",
   "immagine": "img/oggetti/swatch-o-sole-mio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/swatch-o-sole-mio-ritaglio.webp",
   "formaRitaglio": 0.617,
   "azione": "Leggi la scheda",
   "link": "schede/swatch-sole-mio-gm124.html",
   "tag": [
    "orologio",
    "swatch",
    "quarzo",
    "anni-novanta"
   ],
   "cerca": "1994, secondo i collezionisti Orologio al quarzo da polso Plastica trasparente verde SWATCH"
  },
  {
   "id": "swatch-irony-in-acciaio",
   "titolo": "Swatch Irony in acciaio",
   "breve": "Swatch Irony",
   "anno": "Ipotesi: dal 1993",
   "testo": "Uno Swatch tutto d’acciaio, con un gioco di parole nel nome.",
   "immagine": "img/oggetti/swatch-irony-acciaio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/swatch-irony-acciaio-ritaglio.webp",
   "formaRitaglio": 0.35,
   "azione": "Leggi la scheda",
   "link": "schede/swatch-irony-in-acciaio.html",
   "altro": "img/oggetti/swatch-irony-acciaio-retro.webp",
   "tag": [
    "orologio",
    "swatch",
    "quarzo",
    "anni-novanta"
   ],
   "cerca": "Dagli anni Novanta in poi. È un’ipotesi Orologio al quarzo da polso Acciaio Dietro: STAINLESS STEEL, PATENTED WATERRESISTANT, SWISS MADE"
  },
  {
   "id": "odien-con-datario",
   "titolo": "Odien con datario",
   "breve": "Odien",
   "anno": "Ipotesi: anni Settanta",
   "testo": "Un orologio con una marca sconosciuta e la data ferma sul 30.",
   "immagine": "img/oggetti/odien-con-datario-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/odien-con-datario-ritaglio.webp",
   "formaRitaglio": 0.381,
   "azione": "Leggi la scheda",
   "link": "schede/odien-con-datario.html",
   "tag": [
    "orologio",
    "anni-settanta"
   ],
   "cerca": "Anni Settanta. È un’ipotesi Orologio da polso con la data Metallo color acciaio ODIEN, ANTICHOC"
  },
  {
   "id": "veglia-swiss-appella",
   "titolo": "Veglia Swiss Appella, piccola sveglia",
   "breve": "Sveglia Veglia",
   "anno": "dagli anni Sessanta",
   "testo": "Una piccola sveglia svizzera con le lancette che brillavano al buio.",
   "immagine": "img/oggetti/veglia-appella-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/veglia-appella-ritaglio.webp",
   "formaRitaglio": 1.014,
   "azione": "Leggi la scheda",
   "link": "schede/veglia-swiss-appella.html",
   "altro": "img/oggetti/veglia-appella-retro.webp",
   "ritaglioAltro": "img/oggetti/veglia-appella-ritaglio-retro.webp",
   "tag": [
    "sveglia",
    "anni-sessanta",
    "carica-manuale"
   ],
   "cerca": "Dagli anni Sessanta in poi, per la scritta T SWISS T Piccola sveglia meccanica, da tavolo o da viaggio, senza custodia Metallo color ottone VEGLIA SWISS - APPELLA 7R - T SWISS T. Dietro: SWISS"
  },
  {
   "id": "bracciale-ricordo-di-guerra",
   "titolo": "Bracciale «Ricordo di guerra»",
   "breve": "Ricordo di guerra",
   "anno": "1915-1918",
   "testo": "Un bracciale a forma di cintura con incise a mano le parole «Ricordo di guerra».",
   "immagine": "img/oggetti/bracciale-ricordo-di-guerra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bracciale-ricordo-di-guerra-ritaglio.webp",
   "formaRitaglio": 1.383,
   "azione": "Leggi la scheda",
   "link": "schede/bracciale-ricordo-di-guerra.html",
   "altro": "img/oggetti/bracciale-ricordo-di-guerra-lato.webp",
   "ritaglioAltro": "img/oggetti/bracciale-ricordo-di-guerra-ritaglio-retro.webp",
   "tag": [
    "bracciale",
    "gioiello",
    "grande-guerra",
    "ricordo"
   ],
   "cerca": "Prima guerra mondiale Bracciale rigido a forma di cintura Ottone o bronzo RICORDO DI GUERRA"
  },
  {
   "id": "anello-in-ottone",
   "titolo": "Anello in ottone",
   "breve": "Anello in ottone",
   "anno": "1915-1918, ipotesi",
   "testo": "Un anello largo tagliato a mano nell’ottone, forse da un soldato.",
   "immagine": "img/oggetti/anello-in-ottone-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/anello-in-ottone-ritaglio.webp",
   "formaRitaglio": 1.097,
   "azione": "Leggi la scheda",
   "link": "schede/anello-in-ottone.html",
   "altro": "img/oggetti/anello-in-ottone-lato.webp",
   "ritaglioAltro": "img/oggetti/anello-in-ottone-ritaglio-retro.webp",
   "tag": [
    "anello",
    "gioiello",
    "grande-guerra"
   ],
   "cerca": "Prima guerra mondiale, ipotesi Anello a fascia Ottone Nessuna"
  },
  {
   "id": "cornetto-portafortuna",
   "titolo": "Cornetto portafortuna",
   "breve": "Cornetto portafortuna",
   "anno": "Primo Novecento, ipotesi",
   "testo": "Un ciondolo a forma di corno, l’amuleto più italiano che ci sia.",
   "immagine": "img/oggetti/cornetto-portafortuna-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cornetto-portafortuna-ritaglio.webp",
   "formaRitaglio": 1.933,
   "azione": "Leggi la scheda",
   "link": "schede/cornetto-portafortuna.html",
   "altro": "img/oggetti/cornetto-portafortuna-lato.webp",
   "ritaglioAltro": "img/oggetti/cornetto-portafortuna-ritaglio-retro.webp",
   "tag": [
    "ciondolo",
    "gioiello",
    "amuleto"
   ],
   "cerca": "Prima metà del Novecento, ipotesi Ciondolo portafortuna a forma di corno Materiale chiaro da identificare, anellino in metallo Nessuna"
  },
  {
   "id": "bracciale-strass",
   "titolo": "Bracciale a tre fili di strass",
   "breve": "Bracciale di strass",
   "anno": "ipotesi: 1920-1950",
   "testo": "Tre fili di pietre che imitano il diamante. Un gioiello da sera, forse riparato più volte.",
   "immagine": "img/oggetti/bracciale-strass-intero.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bracciale-strass-ritaglio.webp",
   "formaRitaglio": 0.652,
   "azione": "Leggi la scheda",
   "link": "schede/bracciale-strass.html",
   "tag": [
    "bracciale",
    "gioiello",
    "strass",
    "da-donna"
   ],
   "cerca": "Dagli anni Venti ai Cinquanta del Novecento. È un’ipotesi Bracciale da sera, bigiotteria Pietre trasparenti, che dalle foto sembrano strass, montate su metallo Nessuna trovata finora"
  }
 ],
 "spille-giocattoli": [
  {
   "id": "olivia-pieghevole-bronco",
   "titolo": "Olivia pieghevole",
   "breve": "Olivia",
   "anno": "1978 circa",
   "testo": "La fidanzata di Braccio di Ferro in versione pieghevole. La marca è sotto le scarpe.",
   "immagine": "img/oggetti/olivia-pieghevole-bronco-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/olivia-pieghevole-bronco-ritaglio.webp",
   "formaRitaglio": 0.3,
   "azione": "Leggi la scheda",
   "link": "schede/olivia-pieghevole-bronco.html",
   "altro": "img/oggetti/olivia-pieghevole-bronco-retro.webp",
   "tag": [
    "giocattolo",
    "fumetti",
    "anni-settanta"
   ],
   "cerca": "1978 circa Pupazzo pieghevole Gomma o plastica morbida, con un’anima flessibile Sotto le scarpe: BRONCO CD e © BY K.F.S."
  },
  {
   "id": "spilla-mondiali-usa-94",
   "titolo": "Spilla dei Mondiali USA ’94",
   "breve": "Mondiali USA ’94",
   "anno": "1991-1994",
   "testo": "La spilla ufficiale dei Mondiali persi ai rigori. Dietro c’è una data che non è quella del torneo.",
   "immagine": "img/oggetti/spilla-usa-94-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-usa-94-ritaglio.webp",
   "formaRitaglio": 0.671,
   "azione": "Leggi la scheda",
   "link": "schede/spilla-mondiali-usa-94.html",
   "altro": "img/oggetti/spilla-usa-94-retro.webp",
   "ritaglioAltro": "img/oggetti/spilla-usa-94-ritaglio-retro.webp",
   "tag": [
    "spilla",
    "calcio",
    "anni-novanta"
   ],
   "cerca": "Tra il 1991 e il 1994 Spilla ufficiale dei Mondiali di calcio Metallo dorato e smalto Davanti: WorldCup USA94. Dietro: © 1991 WC’94/ISL"
  },
  {
   "id": "spilla-burghy",
   "titolo": "Spilla Burghy",
   "breve": "Burghy",
   "anno": "1981-1996",
   "testo": "Il ricordo del fast food di San Babila, ritrovo dei paninari.",
   "immagine": "img/oggetti/spilla-burghy-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-burghy-ritaglio.webp",
   "formaRitaglio": 0.973,
   "azione": "Leggi la scheda",
   "link": "schede/spilla-burghy.html",
   "tag": [
    "spilla",
    "pubblicita",
    "milano",
    "anni-ottanta"
   ],
   "cerca": "Tra il 1981 e il 1996 Spilla pubblicitaria rotonda Metallo e plastica BURGHY"
  },
  {
   "id": "spilla-ananas-fresh",
   "titolo": "Spilla «Fresh» con l’ananas",
   "breve": "Ananas «Fresh»",
   "anno": "Ipotesi: 1980-2000",
   "testo": "Un ananas azzurro con la scritta «fresh». Nessuna marca, molto buonumore.",
   "immagine": "img/oggetti/spilla-ananas-fresh-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-ananas-fresh-ritaglio.webp",
   "formaRitaglio": 0.929,
   "azione": "Leggi la scheda",
   "link": "schede/spilla-ananas-fresh.html",
   "altro": "img/oggetti/spilla-ananas-fresh-retro.webp",
   "ritaglioAltro": "img/oggetti/spilla-ananas-fresh-ritaglio-retro.webp",
   "tag": [
    "spilla",
    "anni-ottanta"
   ],
   "cerca": "Anni Ottanta o Novanta. È un’ipotesi Spilla da vestito Plastica smaltata, spilla in metallo FRESH"
  },
  {
   "id": "distintivo-cortina-scoiattolo",
   "titolo": "Distintivo di Cortina",
   "breve": "Scoiattolo di Cortina",
   "anno": "prima del 1995",
   "testo": "Lo scoiattolo rosso di Cortina, firmato dalla ditta milanese che fa la Coppa del Mondo.",
   "immagine": "img/oggetti/distintivo-cortina-scoiattolo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/distintivo-cortina-scoiattolo-ritaglio.webp",
   "formaRitaglio": 0.894,
   "azione": "Leggi la scheda",
   "link": "schede/distintivo-cortina-scoiattolo.html",
   "altro": "img/oggetti/distintivo-cortina-scoiattolo-retro.webp",
   "ritaglioAltro": "img/oggetti/distintivo-cortina-scoiattolo-ritaglio-retro.webp",
   "tag": [
    "distintivo",
    "montagna",
    "cortina"
   ],
   "cerca": "Prima del 1995 Distintivo turistico Metallo dorato e smalto Davanti: CORTINA. Dietro: BERTONI MILANO"
  },
  {
   "id": "spilla-csc-charleroi",
   "titolo": "Spilla del sindacato CSC di Charleroi",
   "breve": "Sindacato CSC",
   "anno": "Ipotesi: 1980-2000",
   "testo": "La spilla di un sindacato belga, a forma di mappa. Come è arrivata qui non lo sappiamo.",
   "immagine": "img/oggetti/spilla-csc-charleroi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-csc-charleroi-ritaglio.webp",
   "formaRitaglio": 0.925,
   "azione": "Leggi la scheda",
   "link": "schede/spilla-csc-charleroi.html",
   "altro": "img/oggetti/spilla-csc-charleroi-retro.webp",
   "ritaglioAltro": "img/oggetti/spilla-csc-charleroi-ritaglio-retro.webp",
   "formaGiro": 1.436,
   "tag": [
    "spilla",
    "politica",
    "belgio"
   ],
   "cerca": "Anni Ottanta o Novanta. È un’ipotesi Spilla di un sindacato belga Metallo e smalto CSC, CHARLEROI SAMBRE ET MEUSE - THUIN"
  },
  {
   "id": "spilla-polonia-aquila",
   "titolo": "Spilla della Polonia",
   "breve": "Aquila polacca",
   "anno": "Ipotesi: dopo il 1989",
   "testo": "La bandiera, l’aquila e una corona che per più di quarant’anni non si poté mettere.",
   "immagine": "img/oggetti/spilla-polonia-aquila-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-polonia-aquila-ritaglio.webp",
   "formaRitaglio": 1.503,
   "azione": "Leggi la scheda",
   "link": "schede/spilla-polonia-aquila.html",
   "tag": [
    "spilla",
    "polonia"
   ],
   "cerca": "Probabilmente dopo il 1989. È un’ipotesi Spilla con la bandiera polacca Metallo e smalto Nessuna"
  },
  {
   "id": "spilla-minnie-disney",
   "titolo": "Spilla di Minnie, sul suo cartoncino",
   "breve": "Minnie",
   "anno": "Ipotesi: 1980-2000",
   "testo": "Minnie in scarpe da ginnastica, ancora sul cartoncino con cui fu venduta.",
   "immagine": "img/oggetti/spilla-minnie-disney-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-minnie-disney-ritaglio.webp",
   "formaRitaglio": 1.068,
   "azione": "Leggi la scheda",
   "link": "schede/spilla-minnie-disney.html",
   "tag": [
    "spilla",
    "disney",
    "anni-ottanta"
   ],
   "cerca": "Anni Ottanta o Novanta. È un’ipotesi Spilla da collezione, mai staccata dal cartoncino Metallo e smalto, cartoncino nero Sul cartoncino: ©Disney"
  },
  {
   "id": "flacone-biancaneve-disney",
   "titolo": "Flacone di Biancaneve",
   "breve": "Biancaneve",
   "anno": "Ipotesi: fine anni Ottanta",
   "testo": "Un flacone con la testa che si svita e due indizi sotto la base che non vanno d’accordo.",
   "immagine": "img/oggetti/flacone-biancaneve-disney-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/flacone-biancaneve-disney-ritaglio.webp",
   "formaRitaglio": 0.285,
   "azione": "Leggi la scheda",
   "link": "schede/flacone-biancaneve-disney.html",
   "altro": "img/oggetti/flacone-biancaneve-disney-retro.webp",
   "ritaglioAltro": "img/oggetti/flacone-biancaneve-disney-ritaglio-retro.webp",
   "tag": [
    "giocattolo",
    "disney",
    "anni-ottanta"
   ],
   "cerca": "Fine anni Ottanta, forse primi Novanta. È un’ipotesi Flacone a forma di personaggio, forse per bagnoschiuma Plastica Sotto: © Walt Disney Productions, All rights reserved, e il simbolo con il numero 3"
  }
 ],
 "tesi-ricerche": [
  {
   "id": "vicenza-1943-45",
   "titolo": "Vicenza 1943-45: antefatti, ragioni storiche e conseguenze dei bombardamenti",
   "breve": "Vicenza",
   "anno": "1943-45",
   "testo": "Luca Ramacciato, tesi di laurea, 2023/2024. Download gratuito.",
   "sopra": "Luca Ramacciato",
   "colore": "blu",
   "azione": "Portami alla tesi",
   "link": "schede/tesi-vicenza-1943-45.html",
   "tag": [
    "vicenza",
    "seconda-guerra",
    "bombardamenti"
   ],
   "cerca": "Luca Ramacciato"
  }
 ]
};
