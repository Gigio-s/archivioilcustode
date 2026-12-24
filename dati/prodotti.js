/* LIBRI IN VENDITA. Il prezzo si scrive solo qui: pagine, carrello e pagamento lo leggono da questo file.
   prezzo: con il punto, per esempio 1.99. Vale per ogni versione
   attivo: true = si compra. false = si vede "In preparazione". Si accende un libro solo dopo l'ok alla lettura
   codice: non si cambia mai dopo la prima vendita, serve a ritrovare gli ordini
   versioni: i = italiano, o = originale, m = inglese moderno. file: i nomi dei file da consegnare
   collana: classici, web (ritrovati sul web), originali (libri di carta che abbiamo noi) */
const PRODOTTI = [
 {
  "id": "artiglierie-1918",
  "codice": "A1",
  "nome": "Note sul puntamento e tiro delle artiglierie (1918)",
  "autore": "Comando della 1ª Armata",
  "collana": "originali",
  "pagina": "schede/artiglierie-1918.html",
  "prezzo": 3.99,
  "attivo": true,
  "versioni": [
   {
    "id": "o",
    "nome": "Riproduzione dell’originale",
    "immagine": "img/copertine/artiglierie-1918.webp",
    "file": [
     "note-puntamento-1918.pdf"
    ]
   }
  ]
 },
 {
  "id": "vicenza-1909",
  "codice": "W1",
  "nome": "Vicenza, the Home of “The Saint” (1909)",
  "autore": "Mary Prichard-Agnetti",
  "collana": "web",
  "pagina": "schede/vicenza-1909.html",
  "prezzo": 4.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/vicenza-1909.webp",
    "file": [
     "vicenza-1909.pdf",
     "vicenza-1909.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/vicenza-1909-originale.webp",
    "file": [
     "vicenza-1909-originale.pdf",
     "vicenza-1909-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/vicenza-1909-moderno.webp",
    "file": [
     "vicenza-1909-moderno.pdf",
     "vicenza-1909-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "jekyll-hyde-1886",
  "codice": "1",
  "nome": "Lo strano caso del dottor Jekyll e del signor Hyde (1886)",
  "autore": "Robert Louis Stevenson",
  "collana": "classici",
  "pagina": "schede/jekyll-hyde-1886.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/jekyll-hyde-1886.webp",
    "file": [
     "jekyll-hyde-1886.pdf",
     "jekyll-hyde-1886.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/jekyll-hyde-1886-originale.webp",
    "file": [
     "jekyll-hyde-1886-originale.pdf",
     "jekyll-hyde-1886-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/jekyll-hyde-1886-moderno.webp",
    "file": [
     "jekyll-hyde-1886-moderno.pdf",
     "jekyll-hyde-1886-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "caccia-locomotiva-1881",
  "codice": "2",
  "nome": "La grande caccia alla locomotiva (1881)",
  "autore": "William Pittenger",
  "collana": "classici",
  "pagina": "schede/caccia-locomotiva-1881.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/caccia-locomotiva-1881.webp",
    "file": [
     "caccia-locomotiva-1881.pdf",
     "caccia-locomotiva-1881.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/caccia-locomotiva-1881-originale.webp",
    "file": [
     "caccia-locomotiva-1881-originale.pdf",
     "caccia-locomotiva-1881-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/caccia-locomotiva-1881-moderno.webp",
    "file": [
     "caccia-locomotiva-1881-moderno.pdf",
     "caccia-locomotiva-1881-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "fantasma-dell-opera-1910",
  "codice": "3",
  "nome": "Il fantasma dell’Opera (1910)",
  "autore": "Gaston Leroux",
  "collana": "classici",
  "pagina": "schede/fantasma-dell-opera-1910.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/fantasma-dell-opera-1910.webp",
    "file": [
     "fantasma-dell-opera-1910.pdf",
     "fantasma-dell-opera-1910.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/fantasma-dell-opera-1910-originale.webp",
    "file": [
     "fantasma-dell-opera-1910-originale.pdf",
     "fantasma-dell-opera-1910-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/fantasma-dell-opera-1910-moderno.webp",
    "file": [
     "fantasma-dell-opera-1910-moderno.pdf",
     "fantasma-dell-opera-1910-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "mondo-perduto-1912",
  "codice": "4",
  "nome": "Il mondo perduto (1912)",
  "autore": "Arthur Conan Doyle",
  "collana": "classici",
  "pagina": "schede/mondo-perduto-1912.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/mondo-perduto-1912.webp",
    "file": [
     "mondo-perduto-1912.pdf",
     "mondo-perduto-1912.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/mondo-perduto-1912-originale.webp",
    "file": [
     "mondo-perduto-1912-originale.pdf",
     "mondo-perduto-1912-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/mondo-perduto-1912-moderno.webp",
    "file": [
     "mondo-perduto-1912-moderno.pdf",
     "mondo-perduto-1912-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "dalla-terra-alla-luna-1865",
  "codice": "5",
  "nome": "Dalla Terra alla Luna (1865)",
  "autore": "Jules Verne",
  "collana": "classici",
  "pagina": "schede/dalla-terra-alla-luna-1865.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/dalla-terra-alla-luna-1865.webp",
    "file": [
     "dalla-terra-alla-luna-1865.pdf",
     "dalla-terra-alla-luna-1865.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/dalla-terra-alla-luna-1865-originale.webp",
    "file": [
     "dalla-terra-alla-luna-1865-originale.pdf",
     "dalla-terra-alla-luna-1865-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/dalla-terra-alla-luna-1865-moderno.webp",
    "file": [
     "dalla-terra-alla-luna-1865-moderno.pdf",
     "dalla-terra-alla-luna-1865-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "intorno-alla-luna-1870",
  "codice": "6",
  "nome": "Intorno alla Luna (1870)",
  "autore": "Jules Verne",
  "collana": "classici",
  "pagina": "schede/intorno-alla-luna-1870.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/intorno-alla-luna-1870.webp",
    "file": [
     "intorno-alla-luna-1870.pdf",
     "intorno-alla-luna-1870.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/intorno-alla-luna-1870-originale.webp",
    "file": [
     "intorno-alla-luna-1870-originale.pdf",
     "intorno-alla-luna-1870-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/intorno-alla-luna-1870-moderno.webp",
    "file": [
     "intorno-alla-luna-1870-moderno.pdf",
     "intorno-alla-luna-1870-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "primi-uomini-sulla-luna-1901",
  "codice": "7",
  "nome": "I primi uomini sulla Luna (1901)",
  "autore": "H. G. Wells",
  "collana": "classici",
  "pagina": "schede/primi-uomini-sulla-luna-1901.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/primi-uomini-sulla-luna-1901.webp",
    "file": [
     "primi-uomini-sulla-luna-1901.pdf",
     "primi-uomini-sulla-luna-1901.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/primi-uomini-sulla-luna-1901-originale.webp",
    "file": [
     "primi-uomini-sulla-luna-1901-originale.pdf",
     "primi-uomini-sulla-luna-1901-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/primi-uomini-sulla-luna-1901-moderno.webp",
    "file": [
     "primi-uomini-sulla-luna-1901-moderno.pdf",
     "primi-uomini-sulla-luna-1901-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "alice-1865",
  "codice": "8",
  "nome": "Alice nel Paese delle Meraviglie (1865)",
  "autore": "Lewis Carroll",
  "collana": "classici",
  "pagina": "schede/alice-1865.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/alice-1865.webp",
    "file": [
     "alice-1865.pdf",
     "alice-1865.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/alice-1865-originale.webp",
    "file": [
     "alice-1865-originale.pdf",
     "alice-1865-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/alice-1865-moderno.webp",
    "file": [
     "alice-1865-moderno.pdf",
     "alice-1865-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "carmilla-1872",
  "codice": "11",
  "nome": "Carmilla (1872)",
  "autore": "Joseph Sheridan Le Fanu",
  "collana": "classici",
  "pagina": "schede/carmilla-1872.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/carmilla-1872.webp",
    "file": [
     "carmilla-1872.pdf",
     "carmilla-1872.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/carmilla-1872-originale.webp",
    "file": [
     "carmilla-1872-originale.pdf",
     "carmilla-1872-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/carmilla-1872-moderno.webp",
    "file": [
     "carmilla-1872-moderno.pdf",
     "carmilla-1872-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "peste-scarlatta-1912",
  "codice": "13",
  "nome": "La peste scarlatta (1912)",
  "autore": "Jack London",
  "collana": "classici",
  "pagina": "schede/peste-scarlatta-1912.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/peste-scarlatta-1912.webp",
    "file": [
     "peste-scarlatta-1912.pdf",
     "peste-scarlatta-1912.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/peste-scarlatta-1912-originale.webp",
    "file": [
     "peste-scarlatta-1912-originale.pdf",
     "peste-scarlatta-1912-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/peste-scarlatta-1912-moderno.webp",
    "file": [
     "peste-scarlatta-1912-moderno.pdf",
     "peste-scarlatta-1912-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "richiamo-di-cthulhu-1928",
  "codice": "14",
  "nome": "Il richiamo di Cthulhu (1928)",
  "autore": "H. P. Lovecraft",
  "collana": "classici",
  "pagina": "schede/richiamo-di-cthulhu-1928.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/richiamo-di-cthulhu-1928.webp",
    "file": [
     "richiamo-di-cthulhu-1928.pdf",
     "richiamo-di-cthulhu-1928.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/richiamo-di-cthulhu-1928-originale.webp",
    "file": [
     "richiamo-di-cthulhu-1928-originale.pdf",
     "richiamo-di-cthulhu-1928-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/richiamo-di-cthulhu-1928-moderno.webp",
    "file": [
     "richiamo-di-cthulhu-1928-moderno.pdf",
     "richiamo-di-cthulhu-1928-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "orrore-di-dunwich-1929",
  "codice": "15",
  "nome": "L’orrore di Dunwich (1929)",
  "autore": "H. P. Lovecraft",
  "collana": "classici",
  "pagina": "schede/orrore-di-dunwich-1929.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/orrore-di-dunwich-1929.webp",
    "file": [
     "orrore-di-dunwich-1929.pdf",
     "orrore-di-dunwich-1929.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/orrore-di-dunwich-1929-originale.webp",
    "file": [
     "orrore-di-dunwich-1929-originale.pdf",
     "orrore-di-dunwich-1929-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/orrore-di-dunwich-1929-moderno.webp",
    "file": [
     "orrore-di-dunwich-1929-moderno.pdf",
     "orrore-di-dunwich-1929-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "salici-1907",
  "codice": "16",
  "nome": "I salici (1907)",
  "autore": "Algernon Blackwood",
  "collana": "classici",
  "pagina": "schede/salici-1907.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/salici-1907.webp",
    "file": [
     "salici-1907.pdf",
     "salici-1907.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/salici-1907-originale.webp",
    "file": [
     "salici-1907-originale.pdf",
     "salici-1907-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/salici-1907-moderno.webp",
    "file": [
     "salici-1907-moderno.pdf",
     "salici-1907-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "mistero-di-bow-1892",
  "codice": "17",
  "nome": "Il grande mistero di Bow (1892)",
  "autore": "Israel Zangwill",
  "collana": "classici",
  "pagina": "schede/mistero-di-bow-1892.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/mistero-di-bow-1892.webp",
    "file": [
     "mistero-di-bow-1892.pdf",
     "mistero-di-bow-1892.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/mistero-di-bow-1892-originale.webp",
    "file": [
     "mistero-di-bow-1892-originale.pdf",
     "mistero-di-bow-1892-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/mistero-di-bow-1892-moderno.webp",
    "file": [
     "mistero-di-bow-1892-moderno.pdf",
     "mistero-di-bow-1892-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "xipehuz-1887",
  "codice": "18",
  "nome": "Gli Xipehuz (1887)",
  "autore": "J.-H. Rosny aîné",
  "collana": "classici",
  "pagina": "schede/xipehuz-1887.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/xipehuz-1887.webp",
    "file": [
     "xipehuz-1887.pdf",
     "xipehuz-1887.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/xipehuz-1887-originale.webp",
    "file": [
     "xipehuz-1887-originale.pdf",
     "xipehuz-1887-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/xipehuz-1887-moderno.webp",
    "file": [
     "xipehuz-1887-moderno.pdf",
     "xipehuz-1887-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "uomo-e-cio-che-pensa-1903",
  "codice": "19",
  "nome": "L’uomo è ciò che pensa (1903)",
  "autore": "James Allen",
  "collana": "classici",
  "pagina": "schede/uomo-e-cio-che-pensa-1903.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/uomo-e-cio-che-pensa-1903.webp",
    "file": [
     "uomo-e-cio-che-pensa-1903.pdf",
     "uomo-e-cio-che-pensa-1903.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/uomo-e-cio-che-pensa-1903-originale.webp",
    "file": [
     "uomo-e-cio-che-pensa-1903-originale.pdf",
     "uomo-e-cio-che-pensa-1903-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/uomo-e-cio-che-pensa-1903-moderno.webp",
    "file": [
     "uomo-e-cio-che-pensa-1903-moderno.pdf",
     "uomo-e-cio-che-pensa-1903-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "arte-di-fare-soldi-1880",
  "codice": "20",
  "nome": "L’arte di fare soldi (1880)",
  "autore": "P. T. Barnum",
  "collana": "classici",
  "pagina": "schede/arte-di-fare-soldi-1880.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/arte-di-fare-soldi-1880.webp",
    "file": [
     "arte-di-fare-soldi-1880.pdf",
     "arte-di-fare-soldi-1880.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/arte-di-fare-soldi-1880-originale.webp",
    "file": [
     "arte-di-fare-soldi-1880-originale.pdf",
     "arte-di-fare-soldi-1880-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/arte-di-fare-soldi-1880-moderno.webp",
    "file": [
     "arte-di-fare-soldi-1880-moderno.pdf",
     "arte-di-fare-soldi-1880-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "scienza-del-diventare-ricchi-1910",
  "codice": "21",
  "nome": "La scienza del diventare ricchi (1910)",
  "autore": "Wallace D. Wattles",
  "collana": "classici",
  "pagina": "schede/scienza-del-diventare-ricchi-1910.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/scienza-del-diventare-ricchi-1910.webp",
    "file": [
     "scienza-del-diventare-ricchi-1910.pdf",
     "scienza-del-diventare-ricchi-1910.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/scienza-del-diventare-ricchi-1910-originale.webp",
    "file": [
     "scienza-del-diventare-ricchi-1910-originale.pdf",
     "scienza-del-diventare-ricchi-1910-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/scienza-del-diventare-ricchi-1910-moderno.webp",
    "file": [
     "scienza-del-diventare-ricchi-1910-moderno.pdf",
     "scienza-del-diventare-ricchi-1910-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "ventiquattro-ore-al-giorno-1908",
  "codice": "22",
  "nome": "Vivere con 24 ore al giorno (1908)",
  "autore": "Arnold Bennett",
  "collana": "classici",
  "pagina": "schede/ventiquattro-ore-al-giorno-1908.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/ventiquattro-ore-al-giorno-1908.webp",
    "file": [
     "ventiquattro-ore-al-giorno-1908.pdf",
     "ventiquattro-ore-al-giorno-1908.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/ventiquattro-ore-al-giorno-1908-originale.webp",
    "file": [
     "ventiquattro-ore-al-giorno-1908-originale.pdf",
     "ventiquattro-ore-al-giorno-1908-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/ventiquattro-ore-al-giorno-1908-moderno.webp",
    "file": [
     "ventiquattro-ore-al-giorno-1908-moderno.pdf",
     "ventiquattro-ore-al-giorno-1908-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "carta-da-parati-gialla-1892",
  "codice": "23",
  "nome": "La carta da parati gialla (1892)",
  "autore": "Charlotte Perkins Gilman",
  "collana": "classici",
  "pagina": "schede/carta-da-parati-gialla-1892.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/carta-da-parati-gialla-1892.webp",
    "file": [
     "carta-da-parati-gialla-1892.pdf",
     "carta-da-parati-gialla-1892.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/carta-da-parati-gialla-1892-originale.webp",
    "file": [
     "carta-da-parati-gialla-1892-originale.pdf",
     "carta-da-parati-gialla-1892-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/carta-da-parati-gialla-1892-moderno.webp",
    "file": [
     "carta-da-parati-gialla-1892-moderno.pdf",
     "carta-da-parati-gialla-1892-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "zampa-di-scimmia-1902",
  "codice": "24",
  "nome": "La zampa di scimmia (1902)",
  "autore": "W. W. Jacobs",
  "collana": "classici",
  "pagina": "schede/zampa-di-scimmia-1902.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/zampa-di-scimmia-1902.webp",
    "file": [
     "zampa-di-scimmia-1902.pdf",
     "zampa-di-scimmia-1902.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/zampa-di-scimmia-1902-originale.webp",
    "file": [
     "zampa-di-scimmia-1902-originale.pdf",
     "zampa-di-scimmia-1902-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/zampa-di-scimmia-1902-moderno.webp",
    "file": [
     "zampa-di-scimmia-1902-moderno.pdf",
     "zampa-di-scimmia-1902-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "wendigo-1910",
  "codice": "25",
  "nome": "Il Wendigo (1910)",
  "autore": "Algernon Blackwood",
  "collana": "classici",
  "pagina": "schede/wendigo-1910.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/wendigo-1910.webp",
    "file": [
     "wendigo-1910.pdf",
     "wendigo-1910.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/wendigo-1910-originale.webp",
    "file": [
     "wendigo-1910-originale.pdf",
     "wendigo-1910-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/wendigo-1910-moderno.webp",
    "file": [
     "wendigo-1910-moderno.pdf",
     "wendigo-1910-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "vampiro-1819",
  "codice": "26",
  "nome": "Il vampiro (1819)",
  "autore": "John William Polidori",
  "collana": "classici",
  "pagina": "schede/vampiro-1819.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/vampiro-1819.webp",
    "file": [
     "vampiro-1819.pdf",
     "vampiro-1819.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/vampiro-1819-originale.webp",
    "file": [
     "vampiro-1819-originale.pdf",
     "vampiro-1819-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/vampiro-1819-moderno.webp",
    "file": [
     "vampiro-1819-moderno.pdf",
     "vampiro-1819-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "grande-dio-pan-1894",
  "codice": "27",
  "nome": "Il grande dio Pan (1894)",
  "autore": "Arthur Machen",
  "collana": "classici",
  "pagina": "schede/grande-dio-pan-1894.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/grande-dio-pan-1894.webp",
    "file": [
     "grande-dio-pan-1894.pdf",
     "grande-dio-pan-1894.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/grande-dio-pan-1894-originale.webp",
    "file": [
     "grande-dio-pan-1894-originale.pdf",
     "grande-dio-pan-1894-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/grande-dio-pan-1894-moderno.webp",
    "file": [
     "grande-dio-pan-1894-moderno.pdf",
     "grande-dio-pan-1894-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "horla-1887",
  "codice": "28",
  "nome": "L’Horla (1887)",
  "autore": "Guy de Maupassant",
  "collana": "classici",
  "pagina": "schede/horla-1887.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/horla-1887.webp",
    "file": [
     "horla-1887.pdf",
     "horla-1887.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/horla-1887-originale.webp",
    "file": [
     "horla-1887-originale.pdf",
     "horla-1887-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/horla-1887-moderno.webp",
    "file": [
     "horla-1887-moderno.pdf",
     "horla-1887-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "venere-d-ille-1837",
  "codice": "29",
  "nome": "La Venere d’Ille (1837)",
  "autore": "Prosper Mérimée",
  "collana": "classici",
  "pagina": "schede/venere-d-ille-1837.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/venere-d-ille-1837.webp",
    "file": [
     "venere-d-ille-1837.pdf",
     "venere-d-ille-1837.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/venere-d-ille-1837-originale.webp",
    "file": [
     "venere-d-ille-1837-originale.pdf",
     "venere-d-ille-1837-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/venere-d-ille-1837-moderno.webp",
    "file": [
     "venere-d-ille-1837-moderno.pdf",
     "venere-d-ille-1837-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "sleepy-hollow-1820",
  "codice": "30",
  "nome": "La leggenda di Sleepy Hollow (1820)",
  "autore": "Washington Irving",
  "collana": "classici",
  "pagina": "schede/sleepy-hollow-1820.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/sleepy-hollow-1820.webp",
    "file": [
     "sleepy-hollow-1820.pdf",
     "sleepy-hollow-1820.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/sleepy-hollow-1820-originale.webp",
    "file": [
     "sleepy-hollow-1820-originale.pdf",
     "sleepy-hollow-1820-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/sleepy-hollow-1820-moderno.webp",
    "file": [
     "sleepy-hollow-1820-moderno.pdf",
     "sleepy-hollow-1820-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "fantasma-di-canterville-1887",
  "codice": "31",
  "nome": "Il fantasma di Canterville (1887)",
  "autore": "Oscar Wilde",
  "collana": "classici",
  "pagina": "schede/fantasma-di-canterville-1887.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/fantasma-di-canterville-1887.webp",
    "file": [
     "fantasma-di-canterville-1887.pdf",
     "fantasma-di-canterville-1887.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/fantasma-di-canterville-1887-originale.webp",
    "file": [
     "fantasma-di-canterville-1887-originale.pdf",
     "fantasma-di-canterville-1887-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/fantasma-di-canterville-1887-moderno.webp",
    "file": [
     "fantasma-di-canterville-1887-moderno.pdf",
     "fantasma-di-canterville-1887-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "cella-13-1905",
  "codice": "32",
  "nome": "Il problema della cella 13 (1905)",
  "autore": "Jacques Futrelle",
  "collana": "classici",
  "pagina": "schede/cella-13-1905.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/cella-13-1905.webp",
    "file": [
     "cella-13-1905.pdf",
     "cella-13-1905.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/cella-13-1905-originale.webp",
    "file": [
     "cella-13-1905-originale.pdf",
     "cella-13-1905-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/cella-13-1905-moderno.webp",
    "file": [
     "cella-13-1905-moderno.pdf",
     "cella-13-1905-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "disobbedienza-civile-1849",
  "codice": "33",
  "nome": "La disobbedienza civile (1849)",
  "autore": "Henry David Thoreau",
  "collana": "classici",
  "pagina": "schede/disobbedienza-civile-1849.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/disobbedienza-civile-1849.webp",
    "file": [
     "disobbedienza-civile-1849.pdf",
     "disobbedienza-civile-1849.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/disobbedienza-civile-1849-originale.webp",
    "file": [
     "disobbedienza-civile-1849-originale.pdf",
     "disobbedienza-civile-1849-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/disobbedienza-civile-1849-moderno.webp",
    "file": [
     "disobbedienza-civile-1849-moderno.pdf",
     "disobbedienza-civile-1849-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "bartleby-1853",
  "codice": "35",
  "nome": "Bartleby lo scrivano (1853)",
  "autore": "Herman Melville",
  "collana": "classici",
  "pagina": "schede/bartleby-1853.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/bartleby-1853.webp",
    "file": [
     "bartleby-1853.pdf",
     "bartleby-1853.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/bartleby-1853-originale.webp",
    "file": [
     "bartleby-1853-originale.pdf",
     "bartleby-1853-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/bartleby-1853-moderno.webp",
    "file": [
     "bartleby-1853-moderno.pdf",
     "bartleby-1853-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "metamorfosi-1915",
  "codice": "36",
  "nome": "La metamorfosi (1915)",
  "autore": "Franz Kafka",
  "collana": "classici",
  "pagina": "schede/metamorfosi-1915.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/metamorfosi-1915.webp",
    "file": [
     "metamorfosi-1915.pdf",
     "metamorfosi-1915.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale tedesco",
    "immagine": "img/copertine/classici/metamorfosi-1915-originale.webp",
    "file": [
     "metamorfosi-1915-originale.pdf",
     "metamorfosi-1915-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/metamorfosi-1915-moderno.webp",
    "file": [
     "metamorfosi-1915-moderno.pdf",
     "metamorfosi-1915-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "profeta-1923",
  "codice": "37",
  "nome": "Il profeta (1923)",
  "autore": "Kahlil Gibran",
  "collana": "classici",
  "pagina": "schede/profeta-1923.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/profeta-1923.webp",
    "file": [
     "profeta-1923.pdf",
     "profeta-1923.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/profeta-1923-originale.webp",
    "file": [
     "profeta-1923-originale.pdf",
     "profeta-1923-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/profeta-1923-moderno.webp",
    "file": [
     "profeta-1923-moderno.pdf",
     "profeta-1923-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "flatlandia-1884",
  "codice": "38",
  "nome": "Flatlandia (1884)",
  "autore": "Edwin A. Abbott",
  "collana": "classici",
  "pagina": "schede/flatlandia-1884.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/flatlandia-1884.webp",
    "file": [
     "flatlandia-1884.pdf",
     "flatlandia-1884.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/flatlandia-1884-originale.webp",
    "file": [
     "flatlandia-1884-originale.pdf",
     "flatlandia-1884-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/flatlandia-1884-moderno.webp",
    "file": [
     "flatlandia-1884-moderno.pdf",
     "flatlandia-1884-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "messaggio-a-garcia-1899",
  "codice": "39",
  "nome": "Un messaggio a Garcia (1899)",
  "autore": "Elbert Hubbard",
  "collana": "classici",
  "pagina": "schede/messaggio-a-garcia-1899.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/messaggio-a-garcia-1899.webp",
    "file": [
     "messaggio-a-garcia-1899.pdf",
     "messaggio-a-garcia-1899.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/messaggio-a-garcia-1899-originale.webp",
    "file": [
     "messaggio-a-garcia-1899-originale.pdf",
     "messaggio-a-garcia-1899-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/messaggio-a-garcia-1899-moderno.webp",
    "file": [
     "messaggio-a-garcia-1899-moderno.pdf",
     "messaggio-a-garcia-1899-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "re-in-giallo-1895",
  "codice": "40",
  "nome": "Il re in giallo (1895)",
  "autore": "Robert W. Chambers",
  "collana": "classici",
  "pagina": "schede/re-in-giallo-1895.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/re-in-giallo-1895.webp",
    "file": [
     "re-in-giallo-1895.pdf",
     "re-in-giallo-1895.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/re-in-giallo-1895-originale.webp",
    "file": [
     "re-in-giallo-1895-originale.pdf",
     "re-in-giallo-1895-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/re-in-giallo-1895-moderno.webp",
    "file": [
     "re-in-giallo-1895-moderno.pdf",
     "re-in-giallo-1895-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "giro-di-vite-1898",
  "codice": "41",
  "nome": "Il giro di vite (1898)",
  "autore": "Henry James",
  "collana": "classici",
  "pagina": "schede/giro-di-vite-1898.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/giro-di-vite-1898.webp",
    "file": [
     "giro-di-vite-1898.pdf",
     "giro-di-vite-1898.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/giro-di-vite-1898-originale.webp",
    "file": [
     "giro-di-vite-1898-originale.pdf",
     "giro-di-vite-1898-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/giro-di-vite-1898-moderno.webp",
    "file": [
     "giro-di-vite-1898-moderno.pdf",
     "giro-di-vite-1898-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "casa-sull-abisso-1908",
  "codice": "42",
  "nome": "La casa sull’abisso (1908)",
  "autore": "William Hope Hodgson",
  "collana": "classici",
  "pagina": "schede/casa-sull-abisso-1908.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/casa-sull-abisso-1908.webp",
    "file": [
     "casa-sull-abisso-1908.pdf",
     "casa-sull-abisso-1908.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/casa-sull-abisso-1908-originale.webp",
    "file": [
     "casa-sull-abisso-1908-originale.pdf",
     "casa-sull-abisso-1908-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/casa-sull-abisso-1908-moderno.webp",
    "file": [
     "casa-sull-abisso-1908-moderno.pdf",
     "casa-sull-abisso-1908-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "fantasmi-di-un-antiquario-1904",
  "codice": "43",
  "nome": "Storie di fantasmi di un antiquario (1904)",
  "autore": "M. R. James",
  "collana": "classici",
  "pagina": "schede/fantasmi-di-un-antiquario-1904.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/fantasmi-di-un-antiquario-1904.webp",
    "file": [
     "fantasmi-di-un-antiquario-1904.pdf",
     "fantasmi-di-un-antiquario-1904.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/fantasmi-di-un-antiquario-1904-originale.webp",
    "file": [
     "fantasmi-di-un-antiquario-1904-originale.pdf",
     "fantasmi-di-un-antiquario-1904-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/fantasmi-di-un-antiquario-1904-moderno.webp",
    "file": [
     "fantasmi-di-un-antiquario-1904-moderno.pdf",
     "fantasmi-di-un-antiquario-1904-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "golem-1915",
  "codice": "44",
  "nome": "Il Golem (1915)",
  "autore": "Gustav Meyrink",
  "collana": "classici",
  "pagina": "schede/golem-1915.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/golem-1915.webp",
    "file": [
     "golem-1915.pdf",
     "golem-1915.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale tedesco",
    "immagine": "img/copertine/classici/golem-1915-originale.webp",
    "file": [
     "golem-1915-originale.pdf",
     "golem-1915-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/golem-1915-moderno.webp",
    "file": [
     "golem-1915-moderno.pdf",
     "golem-1915-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "kwaidan-1904",
  "codice": "45",
  "nome": "Kwaidan, storie di spettri giapponesi (1904)",
  "autore": "Lafcadio Hearn",
  "collana": "classici",
  "pagina": "schede/kwaidan-1904.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/kwaidan-1904.webp",
    "file": [
     "kwaidan-1904.pdf",
     "kwaidan-1904.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/kwaidan-1904-originale.webp",
    "file": [
     "kwaidan-1904-originale.pdf",
     "kwaidan-1904-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/kwaidan-1904-moderno.webp",
    "file": [
     "kwaidan-1904-moderno.pdf",
     "kwaidan-1904-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "ospite-di-dracula-1914",
  "codice": "46",
  "nome": "L’ospite di Dracula (1914)",
  "autore": "Bram Stoker",
  "collana": "classici",
  "pagina": "schede/ospite-di-dracula-1914.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/ospite-di-dracula-1914.webp",
    "file": [
     "ospite-di-dracula-1914.pdf",
     "ospite-di-dracula-1914.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/ospite-di-dracula-1914-originale.webp",
    "file": [
     "ospite-di-dracula-1914-originale.pdf",
     "ospite-di-dracula-1914-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/ospite-di-dracula-1914-moderno.webp",
    "file": [
     "ospite-di-dracula-1914-moderno.pdf",
     "ospite-di-dracula-1914-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "libro-dei-lupi-mannari-1865",
  "codice": "47",
  "nome": "Il libro dei lupi mannari (1865)",
  "autore": "Sabine Baring-Gould",
  "collana": "classici",
  "pagina": "schede/libro-dei-lupi-mannari-1865.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/libro-dei-lupi-mannari-1865.webp",
    "file": [
     "libro-dei-lupi-mannari-1865.pdf",
     "libro-dei-lupi-mannari-1865.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale inglese",
    "immagine": "img/copertine/classici/libro-dei-lupi-mannari-1865-originale.webp",
    "file": [
     "libro-dei-lupi-mannari-1865-originale.pdf",
     "libro-dei-lupi-mannari-1865-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/libro-dei-lupi-mannari-1865-moderno.webp",
    "file": [
     "libro-dei-lupi-mannari-1865-moderno.pdf",
     "libro-dei-lupi-mannari-1865-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "camera-gialla-1907",
  "codice": "48",
  "nome": "Il mistero della camera gialla (1907)",
  "autore": "Gaston Leroux",
  "collana": "classici",
  "pagina": "schede/camera-gialla-1907.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/camera-gialla-1907.webp",
    "file": [
     "camera-gialla-1907.pdf",
     "camera-gialla-1907.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/camera-gialla-1907-originale.webp",
    "file": [
     "camera-gialla-1907-originale.pdf",
     "camera-gialla-1907-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/camera-gialla-1907-moderno.webp",
    "file": [
     "camera-gialla-1907-moderno.pdf",
     "camera-gialla-1907-moderno.epub"
    ]
   }
  ]
 },
 {
  "id": "poltrona-maledetta-1909",
  "codice": "49",
  "nome": "La poltrona maledetta (1909)",
  "autore": "Gaston Leroux",
  "collana": "classici",
  "pagina": "schede/poltrona-maledetta-1909.html",
  "prezzo": 1.99,
  "attivo": false,
  "versioni": [
   {
    "id": "i",
    "nome": "Italiano",
    "immagine": "img/copertine/classici/poltrona-maledetta-1909.webp",
    "file": [
     "poltrona-maledetta-1909.pdf",
     "poltrona-maledetta-1909.epub"
    ]
   },
   {
    "id": "o",
    "nome": "Originale francese",
    "immagine": "img/copertine/classici/poltrona-maledetta-1909-originale.webp",
    "file": [
     "poltrona-maledetta-1909-originale.pdf",
     "poltrona-maledetta-1909-originale.epub"
    ]
   },
   {
    "id": "m",
    "nome": "Inglese moderno",
    "immagine": "img/copertine/classici/poltrona-maledetta-1909-moderno.webp",
    "file": [
     "poltrona-maledetta-1909-moderno.pdf",
     "poltrona-maledetta-1909-moderno.epub"
    ]
   }
  ]
 }
];
