/* VERSIONE INGLESE di titoli.js. La crea il programma di traduzione: non si modifica a mano */
const VOCI = {
 "libri": [
  {
   "id": "artiglierie-1918",
   "titolo": "Notes on Artillery Laying and Fire",
   "anno": "1918",
   "testo": "Command of the 1st Army, 1918. Great War Library. Reproduction of the original, 44 pages.",
   "immagine": "img/copertine/artiglierie-1918.webp",
   "forma": 0.54,
   "azione": "Take me to the book",
   "link": "schede/artiglierie-1918.html",
   "tag": [
    "great-war",
    "military",
    "artillery",
    "manual",
    "our-originals"
   ],
   "cerca": "Comando della 1ª Armata, Comando Artiglieria 1918 Dai nostri originali grande-guerra militare artiglieria manuale nostri-originali Note sul puntamento e tiro delle artiglierie"
  },
  {
   "id": "vicenza-1909",
   "titolo": "Vicenza, the Home of “The Saint”",
   "anno": "1909",
   "testo": "Mary Prichard-Agnetti, 1909. With a preface by Antonio Fogazzaro. In preparation.",
   "sopra": "Mary Prichard-Agnetti",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/vicenza-1909.html",
   "tag": [
    "vicenza",
    "fogazzaro",
    "travel",
    "english",
    "from-the-web"
   ],
   "immagine": "img/copertine/classici/vicenza-1909-moderno.webp",
   "forma": 0.625,
   "cerca": "Mary Prichard-Agnetti (1870-1948), traduttrice di Fogazzaro Hodder and Stoughton, Londra 1909 Ritrovati sul web viaggi inglese dal-web"
  },
  {
   "id": "jekyll-hyde-1886",
   "titolo": "Strange Case of Dr Jekyll and Mr Hyde",
   "anno": "1886",
   "testo": "Robert Louis Stevenson, 1886. A door in a windowless wall, a key and a man no one can describe. In preparation.",
   "immagine": "img/copertine/classici/jekyll-hyde-1886-moderno.webp",
   "forma": 0.625,
   "sopra": "Robert Louis Stevenson",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/jekyll-hyde-1886.html",
   "tag": [
    "novel",
    "19th-century",
    "horror",
    "classics"
   ],
   "cerca": "Robert Louis Stevenson (1850-1894) The Strange Case of Dr. Jekyll and Mr. Hyde, 1886 Classici, numero 1 romanzo ottocento classici Lo strano caso del dottor Jekyll e del signor Hyde"
  },
  {
   "id": "caccia-locomotiva-1881",
   "titolo": "The Great Locomotive Chase",
   "anno": "1881",
   "testo": "William Pittenger, 1881. The theft of the train, told by someone who was there. In preparation.",
   "immagine": "img/copertine/classici/caccia-locomotiva-1881-moderno.webp",
   "forma": 0.625,
   "sopra": "William Pittenger",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/caccia-locomotiva-1881.html",
   "tag": [
    "19th-century",
    "trains",
    "american-civil-war",
    "true-story",
    "classics"
   ],
   "cerca": "William Pittenger (1840-1904) Capturing a Locomotive, 1881 Classici, numero 2 ottocento treni guerra-civile-americana storia-vera classici La grande caccia alla locomotiva"
  },
  {
   "id": "fantasma-dell-opera-1910",
   "titolo": "The Phantom of the Opera",
   "anno": "1910",
   "testo": "Gaston Leroux, 1910. A voice behind the wall, a box that is always empty. In preparation.",
   "immagine": "img/copertine/classici/fantasma-dell-opera-1910-moderno.webp",
   "forma": 0.625,
   "sopra": "Gaston Leroux",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/fantasma-dell-opera-1910.html",
   "tag": [
    "novel",
    "20th-century",
    "horror",
    "mystery",
    "paris",
    "classics"
   ],
   "cerca": "Gaston Leroux (1868-1927) Le Fantôme de l’Opéra, 1910 Classici, numero 3 romanzo novecento mistero parigi classici Il fantasma dell’Opera"
  },
  {
   "id": "mondo-perduto-1912",
   "titolo": "The Lost World",
   "anno": "1912",
   "testo": "Arthur Conan Doyle, 1912. A plateau that time forgot. In preparation.",
   "immagine": "img/copertine/classici/mondo-perduto-1912-moderno.webp",
   "forma": 0.625,
   "sopra": "Arthur Conan Doyle",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/mondo-perduto-1912.html",
   "tag": [
    "novel",
    "20th-century",
    "adventure",
    "science-fiction",
    "dinosaurs",
    "classics"
   ],
   "cerca": "Arthur Conan Doyle (1859-1930) The Lost World, 1912 Classici, numero 4 romanzo novecento avventura fantascienza dinosauri classici Il mondo perduto"
  },
  {
   "id": "dalla-terra-alla-luna-1865",
   "titolo": "From the Earth to the Moon",
   "anno": "1865",
   "testo": "Jules Verne, 1865. A cannon, three men and a very distant target. In preparation.",
   "immagine": "img/copertine/classici/dalla-terra-alla-luna-1865-moderno.webp",
   "forma": 0.625,
   "sopra": "Jules Verne",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/dalla-terra-alla-luna-1865.html",
   "tag": [
    "novel",
    "19th-century",
    "science-fiction",
    "space",
    "adventure",
    "classics"
   ],
   "cerca": "Jules Verne (1828-1905) De la Terre à la Lune, 1865 Classici, numero 5 romanzo ottocento fantascienza spazio avventura classici Dalla Terra alla Luna"
  },
  {
   "id": "intorno-alla-luna-1870",
   "titolo": "Around the Moon",
   "anno": "1870",
   "testo": "Jules Verne, 1870. The sequel to From the Earth to the Moon, seen from inside the projectile. In preparation.",
   "immagine": "img/copertine/classici/intorno-alla-luna-1870-moderno.webp",
   "forma": 0.625,
   "sopra": "Jules Verne",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/intorno-alla-luna-1870.html",
   "tag": [
    "novel",
    "19th-century",
    "science-fiction",
    "space",
    "adventure",
    "classics"
   ],
   "cerca": "Jules Verne (1828-1905) Autour de la Lune, 1870 Classici, numero 6 romanzo ottocento fantascienza spazio avventura classici Intorno alla Luna"
  },
  {
   "id": "primi-uomini-sulla-luna-1901",
   "titolo": "The First Men in the Moon",
   "anno": "1901",
   "testo": "H. G. Wells, 1901. An absent-minded inventor, a partner deep in debt and a sphere. In preparation.",
   "immagine": "img/copertine/classici/primi-uomini-sulla-luna-1901-moderno.webp",
   "forma": 0.625,
   "sopra": "H. G. Wells",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/primi-uomini-sulla-luna-1901.html",
   "tag": [
    "novel",
    "20th-century",
    "science-fiction",
    "space",
    "classics"
   ],
   "cerca": "H. G. Wells (1866-1946) The First Men in the Moon, 1901 Classici, numero 7 romanzo novecento fantascienza spazio classici I primi uomini sulla Luna"
  },
  {
   "id": "alice-1865",
   "titolo": "Alice’s Adventures in Wonderland",
   "anno": "1865",
   "testo": "Lewis Carroll, 1865. A rabbit with a watch and a world without rules. In preparation.",
   "immagine": "img/copertine/classici/alice-1865-moderno.webp",
   "forma": 0.625,
   "sopra": "Lewis Carroll",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/alice-1865.html",
   "tag": [
    "19th-century",
    "fantasy",
    "young-readers",
    "classics"
   ],
   "cerca": "Lewis Carroll (1832-1898) Alice’s Adventures in Wonderland, 1865 Classici, numero 8 ottocento fantastico ragazzi classici Alice nel Paese delle Meraviglie"
  },
  {
   "id": "carmilla-1872",
   "titolo": "Carmilla",
   "anno": "1872",
   "testo": "Joseph Sheridan Le Fanu, 1872. The vampire who came twenty-five years before Dracula. In preparation.",
   "immagine": "img/copertine/classici/carmilla-1872-moderno.webp",
   "forma": 0.625,
   "sopra": "Joseph Sheridan Le Fanu",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/carmilla-1872.html",
   "tag": [
    "short-story",
    "19th-century",
    "horror",
    "vampires",
    "classics"
   ],
   "cerca": "Joseph Sheridan Le Fanu (1814-1873) Carmilla, 1872 Classici, numero 11 racconto ottocento vampiri classici"
  },
  {
   "id": "peste-scarlatta-1912",
   "titolo": "The Scarlet Plague",
   "anno": "1912",
   "testo": "Jack London, 1912. 2073 as imagined in 1912. In preparation.",
   "immagine": "img/copertine/classici/peste-scarlatta-1912-moderno.webp",
   "forma": 0.625,
   "sopra": "Jack London",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/peste-scarlatta-1912.html",
   "tag": [
    "short-story",
    "20th-century",
    "science-fiction",
    "classics"
   ],
   "cerca": "Jack London (1876-1916) The Scarlet Plague, 1912 Classici, numero 13 racconto novecento fantascienza classici La peste scarlatta"
  },
  {
   "id": "richiamo-di-cthulhu-1928",
   "titolo": "The Call of Cthulhu",
   "anno": "1928",
   "testo": "H. P. Lovecraft, 1928. A bas-relief, a cult and a sailor’s diary. In preparation.",
   "immagine": "img/copertine/classici/richiamo-di-cthulhu-1928-moderno.webp",
   "forma": 0.625,
   "sopra": "H. P. Lovecraft",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/richiamo-di-cthulhu-1928.html",
   "tag": [
    "short-story",
    "20th-century",
    "horror",
    "classics"
   ],
   "cerca": "H. P. Lovecraft (1890-1937) The Call of Cthulhu, 1928 Classici, numero 14 racconto novecento classici Il richiamo di Cthulhu"
  },
  {
   "id": "orrore-di-dunwich-1929",
   "titolo": "The Dunwich Horror",
   "anno": "1929",
   "testo": "H. P. Lovecraft, 1929. A Massachusetts farm and a forbidden book. In preparation.",
   "immagine": "img/copertine/classici/orrore-di-dunwich-1929-moderno.webp",
   "forma": 0.625,
   "sopra": "H. P. Lovecraft",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/orrore-di-dunwich-1929.html",
   "tag": [
    "short-story",
    "20th-century",
    "horror",
    "classics"
   ],
   "cerca": "H. P. Lovecraft (1890-1937) The Dunwich Horror, 1929 Classici, numero 15 racconto novecento classici L’orrore di Dunwich"
  },
  {
   "id": "salici-1907",
   "titolo": "The Willows",
   "anno": "1907",
   "testo": "Algernon Blackwood, 1907. Two friends canoeing on the Danube, an island that is shrinking. In preparation.",
   "immagine": "img/copertine/classici/salici-1907-moderno.webp",
   "forma": 0.625,
   "sopra": "Algernon Blackwood",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/salici-1907.html",
   "tag": [
    "short-story",
    "20th-century",
    "horror",
    "classics"
   ],
   "cerca": "Algernon Blackwood (1869-1951) The Willows, 1907 Classici, numero 16 racconto novecento classici I salici"
  },
  {
   "id": "mistero-di-bow-1892",
   "titolo": "The Big Bow Mystery",
   "anno": "1892",
   "testo": "Israel Zangwill, 1892. One of the first locked-room mysteries. In preparation.",
   "immagine": "img/copertine/classici/mistero-di-bow-1892-moderno.webp",
   "forma": 0.625,
   "sopra": "Israel Zangwill",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/mistero-di-bow-1892.html",
   "tag": [
    "novel",
    "19th-century",
    "crime",
    "london",
    "classics"
   ],
   "cerca": "Israel Zangwill (1864-1926) The Big Bow Mystery, 1892 Classici, numero 17 romanzo ottocento giallo londra classici Il grande mistero di Bow"
  },
  {
   "id": "xipehuz-1887",
   "titolo": "The Xipéhuz",
   "anno": "1887",
   "testo": "J.-H. Rosny aîné, 1887. Prehistoric men against forms that are not alive as we are. In preparation.",
   "immagine": "img/copertine/classici/xipehuz-1887-moderno.webp",
   "forma": 0.625,
   "sopra": "J.-H. Rosny aîné",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/xipehuz-1887.html",
   "tag": [
    "short-story",
    "19th-century",
    "science-fiction",
    "prehistory",
    "classics"
   ],
   "cerca": "J.-H. Rosny aîné (1856-1940) Les Xipéhuz, 1887 Classici, numero 18 racconto ottocento fantascienza preistoria classici Gli Xipehuz"
  },
  {
   "id": "uomo-e-cio-che-pensa-1903",
   "titolo": "As a Man Thinketh",
   "anno": "1903",
   "testo": "James Allen, 1903. Seven short chapters on the weight of thoughts. In preparation.",
   "immagine": "img/copertine/classici/uomo-e-cio-che-pensa-1903-moderno.webp",
   "forma": 0.625,
   "sopra": "James Allen",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/uomo-e-cio-che-pensa-1903.html",
   "tag": [
    "essay",
    "20th-century",
    "self-help",
    "classics"
   ],
   "cerca": "James Allen (1864-1912) As a Man Thinketh, 1903 Classici, numero 19 saggio novecento crescita-personale classici L’uomo è ciò che pensa"
  },
  {
   "id": "arte-di-fare-soldi-1880",
   "titolo": "The Art of Money Getting",
   "anno": "1880",
   "testo": "P. T. Barnum, 1880. Advice from the circus man. In preparation.",
   "immagine": "img/copertine/classici/arte-di-fare-soldi-1880-moderno.webp",
   "forma": 0.625,
   "sopra": "P. T. Barnum",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/arte-di-fare-soldi-1880.html",
   "tag": [
    "essay",
    "19th-century",
    "work-and-money",
    "classics"
   ],
   "cerca": "P. T. Barnum (1810-1891) The Art of Money Getting, 1880 Classici, numero 20 saggio ottocento lavoro-e-denaro classici L’arte di fare soldi"
  },
  {
   "id": "scienza-del-diventare-ricchi-1910",
   "titolo": "The Science of Getting Rich",
   "anno": "1910",
   "testo": "Wallace D. Wattles, 1910. The 1910 book that inspired The Secret. In preparation.",
   "immagine": "img/copertine/classici/scienza-del-diventare-ricchi-1910-moderno.webp",
   "forma": 0.625,
   "sopra": "Wallace D. Wattles",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/scienza-del-diventare-ricchi-1910.html",
   "tag": [
    "essay",
    "20th-century",
    "work-and-money",
    "self-help",
    "classics"
   ],
   "cerca": "Wallace D. Wattles (1860-1911) The Science of Getting Rich, 1910 Classici, numero 21 saggio novecento lavoro-e-denaro crescita-personale classici La scienza del diventare ricchi"
  },
  {
   "id": "ventiquattro-ore-al-giorno-1908",
   "titolo": "How to Live on 24 Hours a Day",
   "anno": "1908",
   "testo": "Arnold Bennett, 1908. For those who say they never have time. In preparation.",
   "immagine": "img/copertine/classici/ventiquattro-ore-al-giorno-1908-moderno.webp",
   "forma": 0.625,
   "sopra": "Arnold Bennett",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/ventiquattro-ore-al-giorno-1908.html",
   "tag": [
    "essay",
    "20th-century",
    "self-help",
    "classics"
   ],
   "cerca": "Arnold Bennett (1867-1931) How to Live on 24 Hours a Day, 1908 Classici, numero 22 saggio novecento crescita-personale classici Vivere con 24 ore al giorno"
  },
  {
   "id": "carta-da-parati-gialla-1892",
   "titolo": "The Yellow Wallpaper",
   "anno": "1892",
   "testo": "Charlotte Perkins Gilman, 1892. A room, a cure and a pattern that moves. In preparation.",
   "immagine": "img/copertine/classici/carta-da-parati-gialla-1892-moderno.webp",
   "forma": 0.625,
   "sopra": "Charlotte Perkins Gilman",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/carta-da-parati-gialla-1892.html",
   "tag": [
    "short-story",
    "19th-century",
    "horror",
    "classics"
   ],
   "cerca": "Charlotte Perkins Gilman (1860-1935) The Yellow Wallpaper, 1892 Classici, numero 23 racconto ottocento classici La carta da parati gialla"
  },
  {
   "id": "zampa-di-scimmia-1902",
   "titolo": "The Monkey’s Paw",
   "anno": "1902",
   "testo": "W. W. Jacobs, 1902. Three wishes, and their price. In preparation.",
   "immagine": "img/copertine/classici/zampa-di-scimmia-1902-moderno.webp",
   "forma": 0.625,
   "sopra": "W. W. Jacobs",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/zampa-di-scimmia-1902.html",
   "tag": [
    "short-story",
    "20th-century",
    "horror",
    "classics"
   ],
   "cerca": "W. W. Jacobs (1863-1943) The Monkey’s Paw, 1902 Classici, numero 24 racconto novecento classici La zampa di scimmia"
  },
  {
   "id": "wendigo-1910",
   "titolo": "The Wendigo",
   "anno": "1910",
   "testo": "Algernon Blackwood, 1910. Something calls by name, in the woods of Canada. In preparation.",
   "immagine": "img/copertine/classici/wendigo-1910-moderno.webp",
   "forma": 0.625,
   "sopra": "Algernon Blackwood",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/wendigo-1910.html",
   "tag": [
    "short-story",
    "20th-century",
    "horror",
    "classics"
   ],
   "cerca": "Algernon Blackwood (1869-1951) The Wendigo, 1910 Classici, numero 25 racconto novecento classici Il Wendigo"
  },
  {
   "id": "vampiro-1819",
   "titolo": "The Vampyre",
   "anno": "1819",
   "testo": "John William Polidori, 1819. Born in the same summer as Frankenstein. In preparation.",
   "immagine": "img/copertine/classici/vampiro-1819-moderno.webp",
   "forma": 0.625,
   "sopra": "John William Polidori",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/vampiro-1819.html",
   "tag": [
    "short-story",
    "19th-century",
    "horror",
    "vampires",
    "classics"
   ],
   "cerca": "John William Polidori (1795-1821) The Vampyre, 1819 Classici, numero 26 racconto ottocento vampiri classici Il vampiro"
  },
  {
   "id": "grande-dio-pan-1894",
   "titolo": "The Great God Pan",
   "anno": "1894",
   "testo": "Arthur Machen, 1894. An experiment in Wales and a woman in London. In preparation.",
   "immagine": "img/copertine/classici/grande-dio-pan-1894-moderno.webp",
   "forma": 0.625,
   "sopra": "Arthur Machen",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/grande-dio-pan-1894.html",
   "tag": [
    "short-story",
    "19th-century",
    "horror",
    "classics"
   ],
   "cerca": "Arthur Machen (1863-1947) The Great God Pan, 1894 Classici, numero 27 racconto ottocento classici Il grande dio Pan"
  },
  {
   "id": "horla-1887",
   "titolo": "The Horla",
   "anno": "1887",
   "testo": "Guy de Maupassant, 1887. The diary of a man who is no longer alone in his house. In preparation.",
   "immagine": "img/copertine/classici/horla-1887-moderno.webp",
   "forma": 0.625,
   "sopra": "Guy de Maupassant",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/horla-1887.html",
   "tag": [
    "short-story",
    "19th-century",
    "horror",
    "classics"
   ],
   "cerca": "Guy de Maupassant (1850-1893) Le Horla, 1887 Classici, numero 28 racconto ottocento classici L’Horla"
  },
  {
   "id": "venere-d-ille-1837",
   "titolo": "The Venus of Ille",
   "anno": "1837",
   "testo": "Prosper Mérimée, 1837. A bronze statue, a ring, a Friday wedding. In preparation.",
   "immagine": "img/copertine/classici/venere-d-ille-1837-moderno.webp",
   "forma": 0.625,
   "sopra": "Prosper Mérimée",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/venere-d-ille-1837.html",
   "tag": [
    "short-story",
    "19th-century",
    "horror",
    "classics"
   ],
   "cerca": "Prosper Mérimée (1803-1870) La Vénus d’Ille, 1837 Classici, numero 29 racconto ottocento classici La Venere d’Ille"
  },
  {
   "id": "sleepy-hollow-1820",
   "titolo": "The Legend of Sleepy Hollow",
   "anno": "1820",
   "testo": "Washington Irving, 1820. The schoolmaster and the Headless Horseman. In preparation.",
   "immagine": "img/copertine/classici/sleepy-hollow-1820-moderno.webp",
   "forma": 0.625,
   "sopra": "Washington Irving",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/sleepy-hollow-1820.html",
   "tag": [
    "short-story",
    "19th-century",
    "horror",
    "classics"
   ],
   "cerca": "Washington Irving (1783-1859) The Legend of Sleepy Hollow, 1820 Classici, numero 30 racconto ottocento classici La leggenda di Sleepy Hollow"
  },
  {
   "id": "fantasma-di-canterville-1887",
   "titolo": "The Canterville Ghost",
   "anno": "1887",
   "testo": "Oscar Wilde, 1887. An English ghost against an American family. In preparation.",
   "immagine": "img/copertine/classici/fantasma-di-canterville-1887-moderno.webp",
   "forma": 0.625,
   "sopra": "Oscar Wilde",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/fantasma-di-canterville-1887.html",
   "tag": [
    "short-story",
    "19th-century",
    "humour",
    "young-readers",
    "classics"
   ],
   "cerca": "Oscar Wilde (1854-1900) The Canterville Ghost, 1887 Classici, numero 31 racconto ottocento umorismo ragazzi classici Il fantasma di Canterville"
  },
  {
   "id": "cella-13-1905",
   "titolo": "The Problem of Cell 13",
   "anno": "1905",
   "testo": "Jacques Futrelle, 1905. A bet: getting out of prison by thinking alone. In preparation.",
   "immagine": "img/copertine/classici/cella-13-1905-moderno.webp",
   "forma": 0.625,
   "sopra": "Jacques Futrelle",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/cella-13-1905.html",
   "tag": [
    "short-story",
    "20th-century",
    "crime",
    "classics"
   ],
   "cerca": "Jacques Futrelle (1875-1912) The Problem of Cell 13, 1905 Classici, numero 32 racconto novecento giallo classici Il problema della cella 13"
  },
  {
   "id": "disobbedienza-civile-1849",
   "titolo": "Civil Disobedience",
   "anno": "1849",
   "testo": "Henry David Thoreau, 1849. A night in jail over an unpaid tax. In preparation.",
   "immagine": "img/copertine/classici/disobbedienza-civile-1849-moderno.webp",
   "forma": 0.625,
   "sopra": "Henry David Thoreau",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/disobbedienza-civile-1849.html",
   "tag": [
    "essay",
    "19th-century",
    "politics",
    "classics"
   ],
   "cerca": "Henry David Thoreau (1817-1862) Civil Disobedience, 1849 Classici, numero 33 saggio ottocento politica classici La disobbedienza civile"
  },
  {
   "id": "bartleby-1853",
   "titolo": "Bartleby, the Scrivener",
   "anno": "1853",
   "testo": "Herman Melville, 1853. “I would prefer not to”. In preparation.",
   "immagine": "img/copertine/classici/bartleby-1853-moderno.webp",
   "forma": 0.625,
   "sopra": "Herman Melville",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/bartleby-1853.html",
   "tag": [
    "short-story",
    "19th-century",
    "classics"
   ],
   "cerca": "Herman Melville (1819-1891) Bartleby, the Scrivener, 1853 Classici, numero 35 racconto ottocento classici Bartleby lo scrivano"
  },
  {
   "id": "metamorfosi-1915",
   "titolo": "The Metamorphosis",
   "anno": "1915",
   "testo": "Franz Kafka, 1915. One morning Gregor Samsa wakes up different. In preparation.",
   "immagine": "img/copertine/classici/metamorfosi-1915-moderno.webp",
   "forma": 0.625,
   "sopra": "Franz Kafka",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/metamorfosi-1915.html",
   "tag": [
    "short-story",
    "20th-century",
    "classics"
   ],
   "cerca": "Franz Kafka (1883-1924) Die Verwandlung, 1915 Classici, numero 36 racconto novecento classici La metamorfosi"
  },
  {
   "id": "profeta-1923",
   "titolo": "The Prophet",
   "anno": "1923",
   "testo": "Kahlil Gibran, 1923. Twenty-six discourses before a departure. In preparation.",
   "immagine": "img/copertine/classici/profeta-1923-moderno.webp",
   "forma": 0.625,
   "sopra": "Kahlil Gibran",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/profeta-1923.html",
   "tag": [
    "poetry",
    "20th-century",
    "classics"
   ],
   "cerca": "Kahlil Gibran (1883-1931) The Prophet, 1923 Classici, numero 37 poesia novecento classici Il profeta"
  },
  {
   "id": "flatlandia-1884",
   "titolo": "Flatland",
   "anno": "1884",
   "testo": "Edwin A. Abbott, 1884. Life in a world without height, told by a Square. In preparation.",
   "immagine": "img/copertine/classici/flatlandia-1884-moderno.webp",
   "forma": 0.625,
   "sopra": "Edwin A. Abbott",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/flatlandia-1884.html",
   "tag": [
    "novel",
    "19th-century",
    "science-fiction",
    "mathematics",
    "classics"
   ],
   "cerca": "Edwin A. Abbott (1838-1926) Flatland, 1884 Classici, numero 38 romanzo ottocento fantascienza matematica classici Flatlandia"
  },
  {
   "id": "messaggio-a-garcia-1899",
   "titolo": "A Message to Garcia",
   "anno": "1899",
   "testo": "Elbert Hubbard, 1899. A few pages about work, reprinted all over the world. In preparation.",
   "immagine": "img/copertine/classici/messaggio-a-garcia-1899-moderno.webp",
   "forma": 0.625,
   "sopra": "Elbert Hubbard",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/messaggio-a-garcia-1899.html",
   "tag": [
    "essay",
    "19th-century",
    "work-and-money",
    "classics"
   ],
   "cerca": "Elbert Hubbard (1856-1915) A Message to Garcia, 1899 Classici, numero 39 saggio ottocento lavoro-e-denaro classici Un messaggio a Garcia"
  },
  {
   "id": "re-in-giallo-1895",
   "titolo": "The King in Yellow",
   "anno": "1895",
   "testo": "Robert W. Chambers, 1895. The book nobody should finish reading. In preparation.",
   "immagine": "img/copertine/classici/re-in-giallo-1895-moderno.webp",
   "forma": 0.625,
   "sopra": "Robert W. Chambers",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/re-in-giallo-1895.html",
   "tag": [
    "stories",
    "19th-century",
    "horror",
    "paris",
    "classics"
   ],
   "cerca": "Robert W. Chambers (1865-1933) The King in Yellow, 1895 Classici, numero 40 racconti ottocento parigi classici Il re in giallo"
  },
  {
   "id": "giro-di-vite-1898",
   "titolo": "The Turn of the Screw",
   "anno": "1898",
   "testo": "Henry James, 1898. Two children, a lonely house and a doubt. In preparation.",
   "immagine": "img/copertine/classici/giro-di-vite-1898-moderno.webp",
   "forma": 0.625,
   "sopra": "Henry James",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/giro-di-vite-1898.html",
   "tag": [
    "novel",
    "19th-century",
    "horror",
    "classics"
   ],
   "cerca": "Henry James (1843-1916) The Turn of the Screw, 1898 Classici, numero 41 romanzo ottocento classici Il giro di vite"
  },
  {
   "id": "casa-sull-abisso-1908",
   "titolo": "The House on the Borderland",
   "anno": "1908",
   "testo": "William Hope Hodgson, 1908. A manuscript found among the ruins. In preparation.",
   "immagine": "img/copertine/classici/casa-sull-abisso-1908-moderno.webp",
   "forma": 0.625,
   "sopra": "William Hope Hodgson",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/casa-sull-abisso-1908.html",
   "tag": [
    "novel",
    "20th-century",
    "horror",
    "classics"
   ],
   "cerca": "William Hope Hodgson (1877-1918) The House on the Borderland, 1908 Classici, numero 42 romanzo novecento classici La casa sull’abisso"
  },
  {
   "id": "fantasmi-di-un-antiquario-1904",
   "titolo": "Ghost Stories of an Antiquary",
   "anno": "1904",
   "testo": "M. R. James, 1904. Eight stories to read aloud, in winter. In preparation.",
   "immagine": "img/copertine/classici/fantasmi-di-un-antiquario-1904-moderno.webp",
   "forma": 0.625,
   "sopra": "M. R. James",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/fantasmi-di-un-antiquario-1904.html",
   "tag": [
    "stories",
    "20th-century",
    "horror",
    "classics"
   ],
   "cerca": "M. R. James (1862-1936) Ghost Stories of an Antiquary, 1904 Classici, numero 43 racconti novecento classici Storie di fantasmi di un antiquario"
  },
  {
   "id": "golem-1915",
   "titolo": "The Golem",
   "anno": "1915",
   "testo": "Gustav Meyrink, 1915. Prague’s old ghetto, as in a dream. In preparation.",
   "immagine": "img/copertine/classici/golem-1915-moderno.webp",
   "forma": 0.625,
   "sopra": "Gustav Meyrink",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/golem-1915.html",
   "tag": [
    "novel",
    "20th-century",
    "horror",
    "prague",
    "classics"
   ],
   "cerca": "Gustav Meyrink (1868-1932) Der Golem, 1915 Classici, numero 44 romanzo novecento praga classici Il Golem"
  },
  {
   "id": "kwaidan-1904",
   "titolo": "Kwaidan: Stories and Studies of Strange Things",
   "anno": "1904",
   "testo": "Lafcadio Hearn, 1904. Old stories of Japan, gathered by someone who lived there. In preparation.",
   "immagine": "img/copertine/classici/kwaidan-1904-moderno.webp",
   "forma": 0.625,
   "sopra": "Lafcadio Hearn",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/kwaidan-1904.html",
   "tag": [
    "stories",
    "20th-century",
    "horror",
    "japan",
    "classics"
   ],
   "cerca": "Lafcadio Hearn (1850-1904) Kwaidan, 1904 Classici, numero 45 racconti novecento giappone classici Kwaidan, storie di spettri giapponesi"
  },
  {
   "id": "ospite-di-dracula-1914",
   "titolo": "Dracula’s Guest",
   "anno": "1914",
   "testo": "Bram Stoker, 1914. Walpurgis Night, near Munich. In preparation.",
   "immagine": "img/copertine/classici/ospite-di-dracula-1914-moderno.webp",
   "forma": 0.625,
   "sopra": "Bram Stoker",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/ospite-di-dracula-1914.html",
   "tag": [
    "short-story",
    "20th-century",
    "horror",
    "vampires",
    "classics"
   ],
   "cerca": "Bram Stoker (1847-1912) Dracula’s Guest, 1914 Classici, numero 46 racconto novecento vampiri classici L’ospite di Dracula"
  },
  {
   "id": "libro-dei-lupi-mannari-1865",
   "titolo": "The Book of Were-Wolves",
   "anno": "1865",
   "testo": "Sabine Baring-Gould, 1865. Legends, trials and accounts collected by an Anglican clergyman. In preparation.",
   "immagine": "img/copertine/classici/libro-dei-lupi-mannari-1865-moderno.webp",
   "forma": 0.625,
   "sopra": "Sabine Baring-Gould",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/libro-dei-lupi-mannari-1865.html",
   "tag": [
    "essay",
    "19th-century",
    "folklore",
    "classics"
   ],
   "cerca": "Sabine Baring-Gould (1834-1924) The Book of Were-Wolves, 1865 Classici, numero 47 saggio ottocento classici Il libro dei lupi mannari"
  },
  {
   "id": "camera-gialla-1907",
   "titolo": "The Mystery of the Yellow Room",
   "anno": "1907",
   "testo": "Gaston Leroux, 1907. A locked room and an eighteen-year-old reporter. In preparation.",
   "immagine": "img/copertine/classici/camera-gialla-1907-moderno.webp",
   "forma": 0.625,
   "sopra": "Gaston Leroux",
   "colore": "vino",
   "azione": "Take me to the book",
   "link": "schede/camera-gialla-1907.html",
   "tag": [
    "novel",
    "20th-century",
    "crime",
    "classics"
   ],
   "cerca": "Gaston Leroux (1868-1927) Le Mystère de la chambre jaune, 1907 Classici, numero 48 romanzo novecento giallo classici Il mistero della camera gialla"
  },
  {
   "id": "poltrona-maledetta-1909",
   "titolo": "The Haunted Chair",
   "anno": "1909",
   "testo": "Gaston Leroux, 1909. At the Académie française people die during their speech. In preparation.",
   "immagine": "img/copertine/classici/poltrona-maledetta-1909-moderno.webp",
   "forma": 0.625,
   "sopra": "Gaston Leroux",
   "colore": "blu",
   "azione": "Take me to the book",
   "link": "schede/poltrona-maledetta-1909.html",
   "tag": [
    "novel",
    "20th-century",
    "crime",
    "humour",
    "paris",
    "classics"
   ],
   "cerca": "Gaston Leroux (1868-1927) Le Fauteuil hanté, 1909 Classici, numero 49 romanzo novecento giallo umorismo parigi classici La poltrona maledetta"
  }
 ],
 "film": [
  {
   "id": "akGH1VXJ9jY",
   "titolo": "A Trip to the Moon",
   "anno": "1902",
   "testo": "A Trip to the Moon, Georges Méliès. 1902, running time 6:50.",
   "immagine": "img/film/akGH1VXJ9jY.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=akGH1VXJ9jY",
   "tag": [
    "silent",
    "science-fiction",
    "short-film"
   ],
   "cerca": "muto fantascienza cortometraggio Viaggio nella Luna"
  },
  {
   "id": "GffDqGPeYng",
   "titolo": "A Trip Down Market Street",
   "anno": "1906",
   "testo": "San Francisco before the earthquake. 1906, running time 13:53.",
   "immagine": "img/film/GffDqGPeYng.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=GffDqGPeYng",
   "tag": [
    "silent",
    "documentary",
    "san-francisco"
   ],
   "cerca": "muto documentario"
  },
  {
   "id": "VC33JeQDZgw",
   "titolo": "Les Kiriki",
   "anno": "1907",
   "testo": "Japanese acrobats, Segundo de Chomón. 1907, running time 2:42.",
   "immagine": "img/film/VC33JeQDZgw.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=VC33JeQDZgw",
   "tag": [
    "silent",
    "short-film"
   ],
   "cerca": "muto cortometraggio"
  },
  {
   "id": "29gqwGiXDwc",
   "titolo": "His New Job",
   "anno": "1915",
   "testo": "Charlie Chaplin. 1915, running time 27:45.",
   "immagine": "img/film/29gqwGiXDwc.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=29gqwGiXDwc",
   "tag": [
    "silent",
    "comedy",
    "chaplin"
   ],
   "cerca": "muto comico"
  },
  {
   "id": "wEkC33Xlj-E",
   "titolo": "Alice in Wonderland",
   "anno": "1915",
   "testo": "Alice in Wonderland. 1915, running time 42:09.",
   "immagine": "img/film/wEkC33Xlj-E.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=wEkC33Xlj-E",
   "tag": [
    "silent",
    "fantasy",
    "from-books"
   ],
   "cerca": "muto fantastico dai-libri"
  },
  {
   "id": "YVczUGsTv-E",
   "titolo": "Intolerance",
   "anno": "1916",
   "testo": "1916, running time 2:56:27.",
   "immagine": "img/film/YVczUGsTv-E.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=YVczUGsTv-E",
   "tag": [
    "silent",
    "drama"
   ],
   "cerca": "muto drammatico"
  },
  {
   "id": "xssK9GPHFec",
   "titolo": "The Butcher Boy",
   "anno": "1917",
   "testo": "With Buster Keaton. 1917, running time 23:59.",
   "immagine": "img/film/xssK9GPHFec.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=xssK9GPHFec",
   "tag": [
    "silent",
    "comedy",
    "buster-keaton"
   ],
   "cerca": "muto comico"
  },
  {
   "id": "fenF0ic8cOY",
   "titolo": "Dr. Jekyll and Mr. Hyde",
   "anno": "1920",
   "testo": "1920, running time 1:22:00.",
   "immagine": "img/film/fenF0ic8cOY.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=fenF0ic8cOY",
   "tag": [
    "silent",
    "horror",
    "from-books"
   ],
   "cerca": "muto dai-libri"
  },
  {
   "id": "cDv7LTwtiho",
   "titolo": "The Cabinet of Dr. Caligari",
   "anno": "1920",
   "testo": "One scene. 1920, running time 1:31.",
   "immagine": "img/film/cDv7LTwtiho.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=cDv7LTwtiho",
   "tag": [
    "silent",
    "horror"
   ],
   "cerca": "muto Il gabinetto del dottor Caligari"
  },
  {
   "id": "GI2NyCyFsGU",
   "titolo": "The Phantom of the Opera",
   "anno": "1925",
   "testo": "The Phantom of the Opera, with Lon Chaney. 1925, running time 1:46:29.",
   "immagine": "img/film/GI2NyCyFsGU.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=GI2NyCyFsGU",
   "tag": [
    "silent",
    "horror",
    "from-books"
   ],
   "cerca": "muto dai-libri Il fantasma dell’Opera"
  },
  {
   "id": "Rx68twgJy2s",
   "titolo": "The Lost World",
   "anno": "1925",
   "testo": "The Lost World. 1925, running time 1:08:06.",
   "immagine": "img/film/Rx68twgJy2s.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=Rx68twgJy2s",
   "tag": [
    "silent",
    "science-fiction",
    "from-books"
   ],
   "cerca": "muto fantascienza dai-libri"
  },
  {
   "id": "Xs0pYo4r3kA",
   "titolo": "The General",
   "anno": "1926",
   "testo": "Buster Keaton. 1926, running time 1:45:00.",
   "immagine": "img/film/Xs0pYo4r3kA.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Silent cinema",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=Xs0pYo4r3kA",
   "tag": [
    "silent",
    "comedy",
    "buster-keaton",
    "trains"
   ],
   "cerca": "muto comico treni"
  },
  {
   "id": "uOdz0w1seLk",
   "titolo": "Lights of New York",
   "anno": "1928",
   "testo": "1928, running time 56:47.",
   "immagine": "img/film/uOdz0w1seLk.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The first sound films",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=uOdz0w1seLk",
   "tag": [
    "early-sound",
    "drama"
   ],
   "cerca": "primo-sonoro drammatico"
  },
  {
   "id": "Vt29bRkTSG8",
   "titolo": "Hallelujah",
   "anno": "1929",
   "testo": "1929, running time 1:39:57.",
   "immagine": "img/film/Vt29bRkTSG8.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The first sound films",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=Vt29bRkTSG8",
   "tag": [
    "early-sound",
    "musical"
   ],
   "cerca": "primo-sonoro musicale Alleluja!"
  },
  {
   "id": "w6ESRwgAl1M",
   "titolo": "Dynamite",
   "anno": "1929",
   "testo": "1929, running time 2:06:13.",
   "immagine": "img/film/w6ESRwgAl1M.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The first sound films",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=w6ESRwgAl1M",
   "tag": [
    "early-sound",
    "drama"
   ],
   "cerca": "primo-sonoro drammatico"
  },
  {
   "id": "UurKBiWlByE",
   "titolo": "Finding His Voice",
   "anno": "1929",
   "testo": "Animation about sound in the cinema. 1929, running time 10:51.",
   "immagine": "img/film/UurKBiWlByE.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The first sound films",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=UurKBiWlByE",
   "tag": [
    "early-sound",
    "animation",
    "short-film"
   ],
   "cerca": "primo-sonoro animazione cortometraggio"
  },
  {
   "id": "Bmrt2SXSZ3A",
   "titolo": "Soup to Nuts",
   "anno": "1930",
   "testo": "1930, running time 1:10:00.",
   "immagine": "img/film/Bmrt2SXSZ3A.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The first sound films",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=Bmrt2SXSZ3A",
   "tag": [
    "early-sound",
    "comedy"
   ],
   "cerca": "primo-sonoro comico"
  },
  {
   "id": "uJ6jz6054MA",
   "titolo": "The Battle of Russia, part 1",
   "anno": "1943",
   "testo": "Why We Fight series. 1943, running time 35:00.",
   "immagine": "img/film/uJ6jz6054MA.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The war",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=uJ6jz6054MA",
   "tag": [
    "second-world-war",
    "documentary",
    "why-we-fight"
   ],
   "cerca": "seconda-guerra documentario The Battle of Russia, parte 1"
  },
  {
   "id": "ngOUjvpTrAc",
   "titolo": "The Battle of Russia, part 2",
   "anno": "1943",
   "testo": "Why We Fight series. 1943, running time 46:59.",
   "immagine": "img/film/ngOUjvpTrAc.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The war",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=ngOUjvpTrAc",
   "tag": [
    "second-world-war",
    "documentary",
    "why-we-fight"
   ],
   "cerca": "seconda-guerra documentario The Battle of Russia, parte 2"
  },
  {
   "id": "bnJvuwpSR_s",
   "titolo": "The Battle of China",
   "anno": "1944",
   "testo": "Why We Fight series. 1944, running time 1:02:12.",
   "immagine": "img/film/bnJvuwpSR_s.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The war",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=bnJvuwpSR_s",
   "tag": [
    "second-world-war",
    "documentary",
    "why-we-fight"
   ],
   "cerca": "seconda-guerra documentario"
  },
  {
   "id": "gxLSH0hvPok",
   "titolo": "United News Review no. 23",
   "anno": "1943",
   "testo": "Newsreel. 1943, running time 16:54.",
   "immagine": "img/film/gxLSH0hvPok.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The war",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=gxLSH0hvPok",
   "tag": [
    "second-world-war",
    "newsreel"
   ],
   "cerca": "seconda-guerra cinegiornale United News Review n. 23"
  },
  {
   "id": "VA65QpwB9uc",
   "titolo": "War Comes to America",
   "anno": "1945",
   "testo": "Why We Fight series. 1945, running time 1:06:13.",
   "immagine": "img/film/VA65QpwB9uc.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The war",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=VA65QpwB9uc",
   "tag": [
    "second-world-war",
    "documentary",
    "why-we-fight"
   ],
   "cerca": "seconda-guerra documentario"
  },
  {
   "id": "ZbkeqDbj4_0",
   "titolo": "Special Delivery",
   "anno": "1946",
   "testo": "The atomic tests of Operation Crossroads. 1946, running time 12:38.",
   "immagine": "img/film/ZbkeqDbj4_0.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The war",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=ZbkeqDbj4_0",
   "tag": [
    "documentary",
    "nuclear",
    "military"
   ],
   "cerca": "documentario nucleare militare"
  },
  {
   "id": "mIMjIB_K1Pg",
   "titolo": "Guerrilla Girl",
   "anno": "1953",
   "testo": "Film set in occupied Greece. 1953, running time 1:19:53.",
   "immagine": "img/film/mIMjIB_K1Pg.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "The war",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=mIMjIB_K1Pg",
   "tag": [
    "second-world-war",
    "drama",
    "greece"
   ],
   "cerca": "seconda-guerra drammatico grecia"
  },
  {
   "id": "ayHTxjTVTOM",
   "titolo": "Petaluma",
   "anno": "1932",
   "testo": "1932, running time 3:43.",
   "immagine": "img/film/ayHTxjTVTOM.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentaries",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=ayHTxjTVTOM",
   "tag": [
    "short-film"
   ],
   "cerca": "cortometraggio"
  },
  {
   "id": "HoA60z9MzZE",
   "titolo": "Rocket on Rotor",
   "anno": "1953",
   "testo": "Experimental helicopters. 1953, running time 22:01.",
   "immagine": "img/film/HoA60z9MzZE.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentaries",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=HoA60z9MzZE",
   "tag": [
    "documentary",
    "aviation"
   ],
   "cerca": "documentario aviazione"
  },
  {
   "id": "KlD4kHBUmfs",
   "titolo": "American Harvest, part 1",
   "anno": "1955",
   "testo": "American farming. 1955, running time 13:12.",
   "immagine": "img/film/KlD4kHBUmfs.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentaries",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=KlD4kHBUmfs",
   "tag": [
    "documentary",
    "farming"
   ],
   "cerca": "documentario agricoltura American Harvest, parte 1"
  },
  {
   "id": "5cTODvtEr2E",
   "titolo": "American Harvest, part 2",
   "anno": "1955",
   "testo": "American farming. 1955, running time 16:40.",
   "immagine": "img/film/5cTODvtEr2E.webp",
   "forma": 1.778,
   "colore": "film",
   "sopra": "Documentaries",
   "azione": "Watch on YouTube",
   "link": "https://www.youtube.com/watch?v=5cTODvtEr2E",
   "tag": [
    "documentary",
    "farming"
   ],
   "cerca": "documentario agricoltura American Harvest, parte 2"
  }
 ],
 "musica": [],
 "documenti": [
  {
   "id": "mussolini-libro-e-moschetto-roma-1929",
   "titolo": "Mussolini at the Stadium, “Libro e moschetto”",
   "breve": "Mussolini at the Stadium",
   "anno": "1929",
   "testo": "The platform at the Rome stadium seen from the crowd, on the day of the “Libro e moschetto” (“Book and musket”) speech.",
   "immagine": "img/oggetti/foto-mussolini-stadio-1929-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-mussolini-stadio-1929-ritaglio.webp",
   "formaRitaglio": 0.733,
   "azione": "Read the entry",
   "link": "schede/mussolini-libro-e-moschetto-roma-1929.html",
   "altro": "img/oggetti/foto-mussolini-stadio-1929-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-mussolini-stadio-1929-ritaglio-retro.webp",
   "formaGiro": 1.409,
   "tag": [
    "mussolini",
    "fascism",
    "photography",
    "rome",
    "1920s",
    "true-story"
   ],
   "cerca": "24 maggio 1929 Fotografia amatoriale, con una scritta a mano sul retro Carta fotografica IL DUCE PARLA AI GOLIARDI ALLO STADIO. ROMA, MAGGIO 1929.VII fascismo fotografia roma anni-venti storia-vera Mussolini allo Stadio, «Libro e moschetto» Mussolini allo Stadio"
  },
  {
   "id": "mussolini-rivista-a-cavallo",
   "titolo": "Mussolini on horseback, during a review",
   "breve": "Mussolini on horseback",
   "anno": "1922-1943",
   "testo": "Motionless on a white horse, wearing a fez, as the flag passes before him.",
   "immagine": "img/oggetti/foto-mussolini-a-cavallo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-mussolini-a-cavallo-ritaglio.webp",
   "formaRitaglio": 1.562,
   "azione": "Read the entry",
   "link": "schede/mussolini-rivista-a-cavallo.html",
   "tag": [
    "mussolini",
    "fascism",
    "military",
    "photography"
   ],
   "cerca": "Ventennio, forse anni Trenta Fotografia, in due copie Carta fotografica, una copia con il bordo frastagliato Nessuna, neanche sul retro fascismo militare fotografia Mussolini a cavallo, durante una rivista Mussolini a cavallo"
  },
  {
   "id": "il-contabile-della-todt",
   "titolo": "A. R., the bookkeeper of the Todt",
   "breve": "The bookkeeper of the Todt",
   "anno": "1944",
   "testo": "The story of A. R., aged seventeen, pieced together from his papers: pass, exemption, journeys, meals.",
   "immagine": "img/oggetti/tessera-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tessera-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.394,
   "azione": "Read the entry",
   "link": "schede/il-contabile-della-todt.html",
   "tag": [
    "true-story",
    "todt",
    "second-world-war",
    "military",
    "fascism",
    "verona"
   ],
   "cerca": "1944 Ricostruzione storica da sei documenti della stessa persona Carta e cartoncino, timbri viola A. R. sono le sue iniziali. Il nome intero lo teniamo per noi storia-vera seconda-guerra militare fascismo A. R., il contabile della Todt Il contabile della Todt"
  },
  {
   "id": "tessera-organizzazione-todt-1944",
   "titolo": "Organisation Todt pass no. 3704",
   "breve": "Todt pass no. 3704",
   "anno": "1944",
   "testo": "Fifty-two boxes, one for each week. The stamps stop at the end of September 1944.",
   "immagine": "img/oggetti/tessera-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tessera-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.394,
   "azione": "Read the entry",
   "link": "schede/tessera-organizzazione-todt-1944.html",
   "tag": [
    "todt",
    "second-world-war",
    "military",
    "document"
   ],
   "cerca": "1944 Tessera di riconoscimento di un lavoratore italiano, con un supplemento rosso Cartoncino verde e cartoncino rosso O.T. EINSATZGRUPPE ITALIEN. OT. SONDEREINHEIT TEETZEN. ARBEITERAUSWEIS NR. 3704. ZUSATZKARTE, SUPPLEMENTO seconda-guerra militare documento Tessera dell’Organizzazione Todt n. 3704 Tessera Todt n. 3704"
  },
  {
   "id": "esonero-militare-todt-1944",
   "titolo": "Certificate of exemption from military service, 1944",
   "breve": "Esonero, 1944",
   "anno": "17 May 1944",
   "testo": "Three stamps, two German and one of the Italian Social Republic, to avoid being a soldier.",
   "immagine": "img/oggetti/esonero-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/esonero-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.465,
   "azione": "Read the entry",
   "link": "schede/esonero-militare-todt-1944.html",
   "tag": [
    "todt",
    "second-world-war",
    "military",
    "document",
    "verona"
   ],
   "cerca": "17 maggio 1944 Sicherstellungskarte: esonero dal servizio militare per un lavoratore della Todt Cartoncino rosa, timbri viola e verdi CERTIFICATO DI ESONERO DA OBBLIGHI MILITARI (SICHERSTELLUNGSKARTE). OT. EINSATZGRUPPE ITALIEN. EISENBAHNEINSATZ TEETZEN seconda-guerra militare documento Certificato di esonero da obblighi militari, 1944"
  },
  {
   "id": "lasciapassare-organizzazione-todt-1944",
   "titolo": "Two Todt travel permits, one left blank",
   "breve": "Two Todt travel permits",
   "anno": "25 August 1944",
   "testo": "One filled in, one empty but already stamped. All it needed was a name.",
   "immagine": "img/oggetti/lasciapassare-todt-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/lasciapassare-todt-1944-ritaglio.webp",
   "formaRitaglio": 1.409,
   "azione": "Read the entry",
   "link": "schede/lasciapassare-organizzazione-todt-1944.html",
   "tag": [
    "todt",
    "second-world-war",
    "military",
    "document",
    "verona"
   ],
   "cerca": "25 agosto 1944 Due moduli Sonderausweis, uno compilato e uno vuoto Carta battuta a macchina, timbro viola SONDERAUSWEIS seconda-guerra militare documento Due lasciapassare della Todt, uno in bianco Due lasciapassare Todt"
  },
  {
   "id": "porto-d-armi-organizzazione-todt",
   "titolo": "Gun permit of the Organisation Todt",
   "breve": "Todt gun permit",
   "anno": "1944",
   "testo": "Permission to carry a Beretta, given to the boy who kept the accounts.",
   "immagine": "img/oggetti/porto-armi-todt-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/porto-armi-todt-ritaglio.webp",
   "formaRitaglio": 1.224,
   "azione": "Read the entry",
   "link": "schede/porto-d-armi-organizzazione-todt.html",
   "tag": [
    "todt",
    "second-world-war",
    "military",
    "document"
   ],
   "cerca": "1944 Waffenschein: permesso di portare una Beretta 7,65 Carta battuta a macchina WAFFENSCHEIN seconda-guerra militare documento Porto d’armi dell’Organizzazione Todt Porto d’armi Todt"
  },
  {
   "id": "carta-dei-pasti-organizzazione-todt",
   "titolo": "Meal card no. 69",
   "breve": "Meal card",
   "anno": "1944",
   "testo": "Breakfast, lunch and dinner, marked in pencil for sixteen days.",
   "immagine": "img/oggetti/carta-pasti-todt-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/carta-pasti-todt-ritaglio.webp",
   "formaRitaglio": 1.221,
   "azione": "Read the entry",
   "link": "schede/carta-dei-pasti-organizzazione-todt.html",
   "tag": [
    "todt",
    "second-world-war",
    "military",
    "document"
   ],
   "cerca": "1944, probabile Essenkarte: carta dei pasti di un lavoratore della Todt Cartoncino stampato, segni a matita ESSENKARTE N. 69 seconda-guerra militare documento Carta dei pasti n. 69 Carta dei pasti"
  },
  {
   "id": "un-ufficiale-in-etiopia-1936",
   "titolo": "B. V., an officer in Ethiopia",
   "breve": "An officer in Ethiopia",
   "anno": "1936",
   "testo": "The story of B. V., pieced together from two medals for valour, two crosses, the photographs and the Gazzetta Ufficiale.",
   "immagine": "img/oggetti/foto-africa-coloniale-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-africa-coloniale-ritaglio.webp",
   "formaRitaglio": 1.6,
   "azione": "Read the entry",
   "link": "schede/un-ufficiale-in-etiopia-1936.html",
   "tag": [
    "true-story",
    "ethiopia",
    "africa",
    "military",
    "for-valour",
    "fascism"
   ],
   "cerca": "1936 Ricostruzione storica da due medaglie, due croci e quattro fotografie dello stesso ritrovamento Bronzo e carta fotografica B. V. sono le sue iniziali. Il nome intero lo teniamo per noi storia-vera etiopia militare al-valore fascismo B. V., un ufficiale in Etiopia Un ufficiale in Etiopia"
  },
  {
   "id": "fotografia-ufficiali-medici-e-bersaglieri",
   "titolo": "Medical officers and Bersaglieri",
   "breve": "Doctors and Bersaglieri",
   "anno": "1930s-1940s",
   "testo": "Officers with a cross on their helmets and Bersaglieri with their plumes, around a map.",
   "immagine": "img/oggetti/foto-ufficiali-medici-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-ufficiali-medici-ritaglio.webp",
   "formaRitaglio": 1.323,
   "azione": "Read the entry",
   "link": "schede/fotografia-ufficiali-medici-e-bersaglieri.html",
   "tag": [
    "photography",
    "military",
    "second-world-war",
    "bersaglieri"
   ],
   "cerca": "Anni Trenta o primi anni Quaranta Fotografia di un gruppo di militari italiani Carta fotografica con bordo frastagliato Nessuna fotografia militare seconda-guerra Ufficiali medici e bersaglieri Medici e bersaglieri"
  },
  {
   "id": "cartolina-posta-militare-giugno-1916",
   "titolo": "Postcard from the front, June 1916",
   "breve": "Dal fronte, 1916",
   "anno": "1916",
   "testo": "A painted meadow, “fond greetings” and the stamp of the 160th Infantry: 18 June 1916.",
   "immagine": "img/oggetti/cartolina-militare-1916-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-militare-1916-ritaglio.webp",
   "formaRitaglio": 1.63,
   "azione": "Read the entry",
   "link": "schede/cartolina-posta-militare-giugno-1916.html",
   "altro": "img/oggetti/cartolina-militare-1916-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-militare-1916-ritaglio-retro.webp",
   "tag": [
    "great-war",
    "military",
    "postcard",
    "true-story"
   ],
   "cerca": "18 giugno 1916 Cartolina illustrata spedita con la posta militare Cartoncino stampato a colori POSTA MILITARE 8ª DIVISIONE 19.6.16. I BATT.NE DEL 160 REGGIMENTO FANTERIA (M.M.). R. BORGOGNONI, PINX. F. & C. M. 1019 grande-guerra militare cartolina storia-vera Cartolina dal fronte, giugno 1916"
  },
  {
   "id": "fotografia-parata-di-ragazzi-in-divisa",
   "titolo": "Boys in uniform, lined up in the amphitheatre",
   "breve": "Boys on parade",
   "anno": "1930s",
   "testo": "A platoon of boys in shorts with rifles, perhaps in the Arena of Verona.",
   "immagine": "img/oggetti/foto-parata-ragazzi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-parata-ragazzi-ritaglio.webp",
   "formaRitaglio": 1.52,
   "azione": "Read the entry",
   "link": "schede/fotografia-parata-di-ragazzi-in-divisa.html",
   "tag": [
    "fascism",
    "photography",
    "verona"
   ],
   "cerca": "Anni Trenta, forse primi anni Quaranta Fotografia di una parata, stampata su carta da cartolina Carta fotografica Agfa Sul retro due parole a matita rossa, che teniamo coperte: potrebbero essere un nome fascismo fotografia Ragazzi in divisa, in fila nell’anfiteatro Ragazzi in parata"
  },
  {
   "id": "fotografie-africa-coloniale",
   "titolo": "An Italian officer and his askari",
   "breve": "Officer and askari",
   "anno": "1930s",
   "testo": "An officer in white among the African soldiers of the Italian colonies. Three photographs from an album.",
   "immagine": "img/oggetti/foto-africa-coloniale-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-africa-coloniale-ritaglio.webp",
   "formaRitaglio": 1.6,
   "azione": "Read the entry",
   "link": "schede/fotografie-africa-coloniale.html",
   "tag": [
    "fascism",
    "military",
    "photography",
    "africa"
   ],
   "cerca": "Probabilmente intorno al 1936 Tre fotografie amatoriali Carta fotografica Nessuna visibile: sono ancora in un album fascismo militare fotografia Un ufficiale italiano e i suoi àscari Ufficiale e àscari"
  },
  {
   "id": "carte-di-un-soldato-di-sadowa",
   "titolo": "The papers of a soldier of Sadowa",
   "breve": "A soldier of Sadowa",
   "anno": "1884-1902",
   "testo": "A farmer from Bassano, a soldier of Austria in 1866, asks for his medal 36 years later.",
   "immagine": "img/oggetti/soldato-di-sadowa-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/soldato-di-sadowa-ritaglio.webp",
   "formaRitaglio": 0.831,
   "azione": "Read the entry",
   "link": "schede/carte-di-un-soldato-di-sadowa.html",
   "altro": "img/oggetti/soldato-di-sadowa-retro.webp",
   "ritaglioAltro": "img/oggetti/soldato-di-sadowa-ritaglio-retro.webp",
   "tag": [
    "military",
    "austria-hungary",
    "19th-century",
    "bassano-del-grappa",
    "vicenza",
    "true-story"
   ],
   "cerca": "1884-1902 Tre documenti dello stesso soldato, nato a Bassano Carta stampata e carta scritta a mano R. ESERCITO ITALIANO, CONGEDO ASSOLUTO. ALL’IMPERIALE REGIO CONSOLATO AUSTRO UNGARICO IN VENEZIA. BESCHEINIGUNG, KRAKAU militare austria-ungheria ottocento storia-vera Le carte di un soldato di Sadowa Un soldato di Sadowa"
  },
  {
   "id": "carte-di-un-soldato-di-sadowa-congedo",
   "titolo": "Discharge certificate, Vicenza 1884",
   "breve": "Congedo, 1884",
   "anno": "1884",
   "testo": "The discharge of a farmer from Bassano, signed by the Vicenza military district.",
   "immagine": "img/oggetti/soldato-di-sadowa-congedo.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/soldato-di-sadowa-congedo-ritaglio.webp",
   "formaRitaglio": 0.792,
   "azione": "See the photo",
   "link": "schede/carte-di-un-soldato-di-sadowa.html#foto-congedo",
   "tag": [
    "military",
    "document",
    "vicenza",
    "bassano-del-grappa",
    "19th-century"
   ],
   "cerca": "Il congedo italiano, Vicenza, 10 febbraio 1884 militare documento ottocento Congedo assoluto, Vicenza 1884"
  },
  {
   "id": "carte-di-un-soldato-di-sadowa-attestato",
   "titolo": "Medal certificate, Kraków 1902",
   "breve": "Certificate, Kraków 1902",
   "anno": "1902",
   "testo": "Kraków answers the old soldier: the jubilee medal is his by right.",
   "immagine": "img/oggetti/soldato-di-sadowa-attestato.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/soldato-di-sadowa-attestato-ritaglio.webp",
   "formaRitaglio": 0.715,
   "azione": "See the photo",
   "link": "schede/carte-di-un-soldato-di-sadowa.html#foto-attestato",
   "tag": [
    "military",
    "document",
    "austria-hungary"
   ],
   "cerca": "L’attestato della medaglia, Cracovia, 28 marzo 1902 militare documento austria-ungheria Attestato della medaglia, Cracovia 1902 Attestato, Cracovia 1902"
  },
  {
   "id": "ordine-di-marcia-organizzazione-todt-1944",
   "titolo": "Travel order of the Organisation Todt",
   "breve": "Travel order, 1944",
   "anno": "1944",
   "testo": "5 August 1944: an Italian worker of the Todt goes home on leave.",
   "immagine": "img/oggetti/ordine-di-marcia-1944-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/ordine-di-marcia-1944-ritaglio.webp",
   "formaRitaglio": 1.026,
   "azione": "Read the entry",
   "link": "schede/ordine-di-marcia-organizzazione-todt-1944.html",
   "altro": "img/oggetti/ordine-di-marcia-1944-retro.webp",
   "ritaglioAltro": "img/oggetti/ordine-di-marcia-1944-ritaglio-retro.webp",
   "tag": [
    "todt",
    "second-world-war",
    "military",
    "true-story"
   ],
   "cerca": "5 agosto 1944 Marschbefehl: permesso di viaggio di un lavoratore italiano Carta sottile battuta a macchina, timbro viola MARSCHBEFEHL. O.T. SONDEREINHEIT 1. BAULEITUNG 5. DATUM: 5. 8. 44. TIMBRO: ORGANISATION TODT 956 seconda-guerra militare storia-vera Ordine di marcia dell’Organizzazione Todt Ordine di marcia, 1944"
  },
  {
   "id": "cartella-tombola-vicenza-1933",
   "titolo": "Tombola card from Vicenza",
   "breve": "Vicenza tombola",
   "anno": "1933",
   "testo": "The tombola of 8 September 1933 in Piazza dei Signori, with three numbers marked in pencil.",
   "immagine": "img/oggetti/cartella-tombola-1933-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartella-tombola-1933-ritaglio.webp",
   "formaRitaglio": 3.291,
   "azione": "Read the entry",
   "link": "schede/cartella-tombola-vicenza-1933.html",
   "altro": "img/oggetti/cartella-tombola-1933-retro.webp",
   "ritaglioAltro": "img/oggetti/cartella-tombola-1933-ritaglio-retro.webp",
   "tag": [
    "fascism",
    "vicenza",
    "1930s",
    "paper"
   ],
   "cerca": "8 settembre 1933 Cartella da gioco, registro 30, numero 9 Carta stampata ENTE OPERE ASSISTENZIALI DEL P.N.F. VICENZA. TOMBOLA DA ESTRARSI IN VICENZA NELLA PIAZZA DEI SIGNORI IL GIORNO 8 SETTEMBRE 1933-XI. PREZZO L. 1 fascismo anni-trenta carta Cartella della tombola di Vicenza Tombola di Vicenza"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929",
   "titolo": "Photographs of a student in uniform",
   "breve": "A student in uniform",
   "anno": "1927-1929",
   "testo": "St Peter’s, the Colosseum and a crowded stadium: the photographs of a student in the fascist militia.",
   "immagine": "img/oggetti/foto-milizia-universitaria-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-ritaglio.webp",
   "formaRitaglio": 0.71,
   "azione": "Read the entry",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html",
   "altro": "img/oggetti/foto-milizia-universitaria-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-milizia-universitaria-ritaglio-retro.webp",
   "formaGiro": 1.402,
   "tag": [
    "fascism",
    "military",
    "photography",
    "portrait",
    "florence",
    "1920s",
    "true-story"
   ],
   "cerca": "1927-1929 Gruppo di fotografie, con date scritte a mano Carta fotografica PIAZZA S. PIETRO. ROMA 19-23 APRILE 1929.VII. MILIZIA UNIVERSITARIA FIORENTINA fascismo militare fotografia ritratto firenze anni-venti storia-vera Fotografie di uno studente in divisa Uno studente in divisa"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929-colosseo",
   "titolo": "Two student militiamen at the Colosseum",
   "breve": "At the Colosseum in uniform",
   "anno": "1929",
   "testo": "Two young men in uniform inside the Colosseum, with a cross behind them.",
   "immagine": "img/oggetti/foto-milizia-universitaria-colosseo.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-colosseo-ritaglio.webp",
   "formaRitaglio": 1.278,
   "azione": "See the photo",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html#foto-colosseo",
   "tag": [
    "fascism",
    "military",
    "photography",
    "rome",
    "1920s"
   ],
   "cerca": "Dentro il Colosseo fascismo militare fotografia roma anni-venti Due militi universitari al Colosseo Al Colosseo in divisa"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929-rivista",
   "titolo": "After the review in Piazza della Signoria",
   "breve": "Dopo la rivista, 1927",
   "anno": "1927",
   "testo": "A student in uniform on 30 October 1927, after the review in Florence.",
   "immagine": "img/oggetti/foto-milizia-universitaria-rivista.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-rivista-ritaglio.webp",
   "formaRitaglio": 0.631,
   "azione": "See the photo",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html#foto-rivista",
   "tag": [
    "fascism",
    "military",
    "photography",
    "portrait",
    "florence",
    "1920s"
   ],
   "cerca": "30 ottobre 1927, «dopo la rivista in piazza Signoria» fascismo militare fotografia ritratto firenze anni-venti Dopo la rivista in piazza della Signoria"
  },
  {
   "id": "fotografie-milizia-universitaria-1927-1929-settembre",
   "titolo": "A student in uniform, September 1928",
   "breve": "September 1928",
   "anno": "1928",
   "testo": "A sepia photograph: the uniform, a house, the ivy.",
   "immagine": "img/oggetti/foto-milizia-universitaria-settembre.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-milizia-universitaria-settembre-ritaglio.webp",
   "formaRitaglio": 0.723,
   "azione": "See the photo",
   "link": "schede/fotografie-milizia-universitaria-1927-1929.html#foto-settembre",
   "tag": [
    "fascism",
    "military",
    "photography",
    "portrait",
    "1920s"
   ],
   "cerca": "Settembre 1928 fascismo militare fotografia ritratto anni-venti Uno studente in divisa, settembre 1928 Settembre 1928"
  },
  {
   "id": "cartolina-coorte-universitaria-firenze-1927",
   "titolo": "The university cohort in Piazza San Marco",
   "breve": "University cohort",
   "anno": "1927",
   "testo": "Florentine students in uniform on 4 December 1927, reviewed with their rector.",
   "immagine": "img/oggetti/cartolina-coorte-universitaria-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-coorte-universitaria-ritaglio.webp",
   "formaRitaglio": 1.562,
   "azione": "Read the entry",
   "link": "schede/cartolina-coorte-universitaria-firenze-1927.html",
   "altro": "img/oggetti/cartolina-coorte-universitaria-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-coorte-universitaria-ritaglio-retro.webp",
   "tag": [
    "fascism",
    "military",
    "photography",
    "postcard",
    "florence",
    "1920s"
   ],
   "cerca": "4 dicembre 1927 Cartolina fotografica, non spedita Carta fotografica «Rajar» 4 DICEMBRE 1927.VI. DOPO ESSERE STATI PASSATI IN RIVISTA. PIAZZA S. MARCO. COORTE UNIVERSITARIA, 1ª CENTURIA, 2° MANIPOLO, 1ª SQUADRA fascismo militare fotografia cartolina firenze anni-venti La coorte universitaria in piazza San Marco Coorte universitaria"
  },
  {
   "id": "cartolina-fanfara-fascio-bassano-1927",
   "titolo": "The band of the Bassano Fascio",
   "breve": "Bassano band",
   "anno": "1927",
   "testo": "The band of the Bassano Fascio in 1927, sent to a student at a boarding school in Florence.",
   "immagine": "img/oggetti/cartolina-fanfara-bassano-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-fanfara-bassano-ritaglio.webp",
   "formaRitaglio": 1.503,
   "azione": "Read the entry",
   "link": "schede/cartolina-fanfara-fascio-bassano-1927.html",
   "altro": "img/oggetti/cartolina-fanfara-bassano-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-fanfara-bassano-ritaglio-retro.webp",
   "tag": [
    "fascism",
    "photography",
    "postcard",
    "bassano-del-grappa",
    "musical",
    "1920s"
   ],
   "cerca": "1° aprile 1927 Cartolina fotografica viaggiata, da Bassano a Firenze Carta fotografica FANFARA DEL FASCIO DI BASSANO. BASSANO 1 APRILE 1927. TIMBRO: BASSANO, VICENZA fascismo fotografia cartolina musicale anni-venti La fanfara del Fascio di Bassano Fanfara di Bassano"
  },
  {
   "id": "tovagliolo-rifugio-pradidali",
   "titolo": "Napkin from the Rifugio Pradidali",
   "breve": "Rifugio Pradidali",
   "anno": "1930s",
   "testo": "A paper napkin from a mountain hut in the Pale di San Martino, never used.",
   "immagine": "img/oggetti/tovagliolo-pradidali-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tovagliolo-pradidali-ritaglio.webp",
   "formaRitaglio": 1.006,
   "azione": "Read the entry",
   "link": "schede/tovagliolo-rifugio-pradidali.html",
   "tag": [
    "mountain",
    "paper",
    "trento",
    "1930s"
   ],
   "cerca": "Dopo il 1924, forse anni Trenta. È un’ipotesi Tovagliolo di carta con stampa blu Carta crespa RIFUGIO PRADIDALI, PRIMIERO montagna carta anni-trenta Tovagliolo del Rifugio Pradidali"
  },
  {
   "id": "figurina-storia-romana-unica-1932",
   "titolo": "“Roman History” card sent from a summit",
   "breve": "Card from the Vezzana",
   "anno": "1932",
   "testo": "A chocolate card that became the souvenir of a Dolomite summit.",
   "immagine": "img/oggetti/figurina-storia-romana-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/figurina-storia-romana-ritaglio.webp",
   "formaRitaglio": 1.347,
   "azione": "Read the entry",
   "link": "schede/figurina-storia-romana-unica-1932.html",
   "altro": "img/oggetti/figurina-storia-romana-retro.webp",
   "ritaglioAltro": "img/oggetti/figurina-storia-romana-ritaglio-retro.webp",
   "tag": [
    "mountain",
    "advertising",
    "turin",
    "1930s"
   ],
   "cerca": "16 agosto 1932 Figurina pubblicitaria numero 35 Cartoncino STORIA ROMANA ANTICA, LE CELEBRI CENTO INCISIONI DI BARTOLOMEO PINELLI (1781-1835). N. 35. UNICA TORINO. A MANO: DALLA CIMA VEZZANA, 16 AGOSTO 1932 montagna pubblicita torino anni-trenta Figurina «Storia romana» spedita da una vetta Figurina dalla Vezzana"
  },
  {
   "id": "ritratto-balilla-1933",
   "titolo": "Portrait of a Balilla",
   "breve": "Portrait of a Balilla",
   "anno": "1933",
   "testo": "A boy in Balilla uniform, photographed in a studio on 25 May 1933.",
   "immagine": "img/oggetti/ritratto-balilla-1933-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/ritratto-balilla-1933-ritaglio.webp",
   "formaRitaglio": 0.735,
   "azione": "Read the entry",
   "link": "schede/ritratto-balilla-1933.html",
   "altro": "img/oggetti/ritratto-balilla-1933-retro.webp",
   "ritaglioAltro": "img/oggetti/ritratto-balilla-1933-ritaglio-retro.webp",
   "tag": [
    "fascism",
    "photography",
    "portrait",
    "1930s"
   ],
   "cerca": "25 maggio 1933 Fotografia di un ragazzo in divisa, 6 x 9 centimetri Carta fotografica con il bordo dentellato A MATITA: TUO BACIANDOTI, 25-5-33 fascismo fotografia ritratto anni-trenta Ritratto di un Balilla Ritratto di un Balilla"
  },
  {
   "id": "album-autografi-lirica-barcellona",
   "titolo": "Opera autograph album",
   "breve": "Opera autographs",
   "anno": "1956-1958",
   "testo": "The signatures of Tebaldi, Olivero, Raimondi and others, collected in Barcelona.",
   "immagine": "img/oggetti/album-autografi-lirica-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/album-autografi-lirica-ritaglio.webp",
   "formaRitaglio": 1.398,
   "azione": "Read the entry",
   "link": "schede/album-autografi-lirica-barcellona.html",
   "tag": [
    "autographs",
    "opera",
    "barcelona",
    "1950s"
   ],
   "cerca": "1956-1958 Album con le firme di cantanti, direttori e ballerini Pelle, carta con taglio dorato Autografos, sulla copertina autografi lirica barcellona anni-cinquanta Album di autografi della lirica Autografi della lirica"
  },
  {
   "id": "album-autografi-lirica-barcellona-tebaldi",
   "titolo": "Autographs of Renata Tebaldi and Victoria de los Ángeles",
   "breve": "Tebaldi and de los Ángeles",
   "anno": "1956-1958",
   "testo": "Two sopranos on the same page, in an album from Barcelona.",
   "immagine": "img/oggetti/album-autografi-lirica-tebaldi.webp",
   "forma": 0.75,
   "azione": "See the photo",
   "link": "schede/album-autografi-lirica-barcellona.html#foto-tebaldi",
   "tag": [
    "autographs",
    "opera",
    "barcelona",
    "1950s"
   ],
   "cerca": "Renata Tebaldi e Victoria de los Ángeles autografi lirica barcellona anni-cinquanta Autografi di Renata Tebaldi e Victoria de los Ángeles Tebaldi e de los Ángeles"
  },
  {
   "id": "album-autografi-lirica-barcellona-olivero",
   "titolo": "Autographs of Magda Olivero, Ornella Rovers and Gianni Raimondi",
   "breve": "Olivero, Rovers, Raimondi",
   "anno": "1956-1958",
   "testo": "Three signatures collected at the Barcelona opera house.",
   "immagine": "img/oggetti/album-autografi-lirica-olivero.webp",
   "forma": 0.75,
   "azione": "See the photo",
   "link": "schede/album-autografi-lirica-barcellona.html#foto-olivero",
   "tag": [
    "autographs",
    "opera",
    "barcelona",
    "1950s"
   ],
   "cerca": "Magda Olivero, Ornella Rovers e Gianni Raimondi autografi lirica barcellona anni-cinquanta Autografi di Magda Olivero, Ornella Rovers e Gianni Raimondi"
  },
  {
   "id": "album-autografi-lirica-barcellona-cillario",
   "titolo": "Autograph of Carlo Felice Cillario",
   "breve": "Carlo Felice Cillario",
   "anno": "1956-1958",
   "testo": "A conductor’s signature and, probably, that of José Iturbi.",
   "immagine": "img/oggetti/album-autografi-lirica-cillario.webp",
   "forma": 0.75,
   "azione": "See the photo",
   "link": "schede/album-autografi-lirica-barcellona.html#foto-cillario",
   "tag": [
    "autographs",
    "opera",
    "barcelona",
    "1950s"
   ],
   "cerca": "Carlo Felice Cillario e, probabilmente, José Iturbi autografi lirica barcellona anni-cinquanta Autografo di Carlo Felice Cillario"
  },
  {
   "id": "ritratto-di-bambina-bignotto-caponero",
   "titolo": "Portrait of a little girl",
   "breve": "Little girl posing",
   "anno": "Late nineteenth century",
   "testo": "A little girl posing among fake rocks and a painted wood, in the Bignotto Caponero studio in Vicenza.",
   "immagine": "img/oggetti/foto-bambina-bignotto-caponero-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-bambina-bignotto-caponero-ritaglio.webp",
   "formaRitaglio": 0.629,
   "azione": "Read the entry",
   "link": "schede/ritratto-di-bambina-bignotto-caponero.html",
   "altro": "img/oggetti/foto-bambina-bignotto-caponero-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-bambina-bignotto-caponero-ritaglio-retro.webp",
   "tag": [
    "photography",
    "portrait",
    "vicenza",
    "schio",
    "19th-century"
   ],
   "cerca": "Ultimo quarto dell’Ottocento, probabile Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino Davanti: BIGNOTTO CAPONERO, VICENZA SCHIO. Dietro: FOTOGRAFIA BIGNOTTO CAPONERO, CORSO PRINCIPE UMBERTO, ANGOLO VIA LOSCHI, VICENZA fotografia ritratto ottocento Ritratto di bambina Bambina in posa"
  },
  {
   "id": "ritratto-di-uomo-con-baffi-farina-bolo",
   "titolo": "Portrait of a man with a moustache",
   "breve": "Man with a moustache",
   "anno": "Later nineteenth century",
   "testo": "The portrait of an elegant man, made in Vicenza by Farina and Bolo, photographers and printers.",
   "immagine": "img/oggetti/foto-uomo-farina-bolo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-uomo-farina-bolo-ritaglio.webp",
   "formaRitaglio": 0.646,
   "azione": "Read the entry",
   "link": "schede/ritratto-di-uomo-con-baffi-farina-bolo.html",
   "altro": "img/oggetti/foto-uomo-farina-bolo-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-uomo-farina-bolo-ritaglio-retro.webp",
   "tag": [
    "photography",
    "portrait",
    "vicenza",
    "19th-century"
   ],
   "cerca": "Seconda metà dell’Ottocento Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino Dietro: FOTOGRAFIA E LITOGRAFIA F. FARINA - D. BOLO IN VICENZA, PIAZZA DELL’ISOLA fotografia ritratto ottocento Ritratto di uomo con i baffi Uomo con i baffi"
  },
  {
   "id": "ritratto-di-ragazzo-otto-lindner-berlino",
   "titolo": "Portrait of a boy, Berlin",
   "breve": "Boy with a book",
   "anno": "Around 1895",
   "testo": "A boy with a book in his hand, photographed in Berlin by Otto Lindner.",
   "immagine": "img/oggetti/foto-ragazzo-otto-lindner-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-ragazzo-otto-lindner-ritaglio.webp",
   "formaRitaglio": 0.64,
   "azione": "Read the entry",
   "link": "schede/ritratto-di-ragazzo-otto-lindner-berlino.html",
   "altro": "img/oggetti/foto-ragazzo-otto-lindner-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-ragazzo-otto-lindner-ritaglio-retro.webp",
   "tag": [
    "photography",
    "portrait",
    "berlin",
    "19th-century"
   ],
   "cerca": "1895 circa Ritratto fotografico su cartoncino Fotografia su cartoncino Davanti: OTTO LINDNER, BERLIN. Dietro: C. KÖNIG-STR. 30, S. RITTER-STR. 96, FERNSPRECHER AMT 4 N. 9827, 1895 fotografia ritratto berlino ottocento Ritratto di ragazzo, Berlino Ragazzo con il libro"
  },
  {
   "id": "tessera-esposizione-bruxelles-1910",
   "titolo": "Pass for the Brussels World’s Fair",
   "breve": "Brussels ticket",
   "anno": "1910",
   "testo": "A boy’s season ticket, with photograph, for the Brussels Universal Exhibition.",
   "immagine": "img/oggetti/tessera-bruxelles-1910-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tessera-bruxelles-1910-ritaglio.webp",
   "formaRitaglio": 0.623,
   "azione": "Read the entry",
   "link": "schede/tessera-esposizione-bruxelles-1910.html",
   "altro": "img/oggetti/tessera-bruxelles-1910-retro.webp",
   "ritaglioAltro": "img/oggetti/tessera-bruxelles-1910-ritaglio-retro.webp",
   "formaGiro": 1.605,
   "tag": [
    "photography",
    "portrait",
    "brussels",
    "world-fair"
   ],
   "cerca": "1910 Tessera di abbonamento con fotografia del titolare Fotografia su cartoncino, etichetta stampata EXPOSITION UNIVERSELLE & INTERNATIONALE DE BRUXELLES 1910, ABONNEMENT, SÉRIE D., FR. 10, N. 54705 fotografia ritratto bruxelles esposizione-universale Tessera dell’Esposizione di Bruxelles Tessera di Bruxelles"
  },
  {
   "id": "ritratto-di-donna-con-scialle-bignotto-caponero",
   "titolo": "Portrait of a woman with a shawl",
   "breve": "Woman with a shawl",
   "anno": "Late nineteenth century",
   "testo": "A woman with a fringed shawl, in the Bignotto Caponero studio in Vicenza.",
   "immagine": "img/oggetti/foto-donna-scialle-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-donna-scialle-ritaglio.webp",
   "formaRitaglio": 0.615,
   "azione": "Read the entry",
   "link": "schede/ritratto-di-donna-con-scialle-bignotto-caponero.html",
   "altro": "img/oggetti/foto-donna-scialle-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-donna-scialle-ritaglio-retro.webp",
   "tag": [
    "photography",
    "portrait",
    "vicenza",
    "19th-century"
   ],
   "cerca": "Ultimo quarto dell’Ottocento, probabile Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino con bordo rosso Davanti: BIGNOTTO CAPONERO, VICENZA. Dietro: NUOVA FOTOGRAFIA BIGNOTTO CAPONERO, CORSO PRINCIPE UMBERTO, ANGOLO VIA LOSCHI fotografia ritratto ottocento Ritratto di donna con lo scialle Donna con lo scialle"
  },
  {
   "id": "ritratto-di-donna-con-ventaglio-bignotto-caponero",
   "titolo": "Portrait of a woman with a fan",
   "breve": "Woman with a fan",
   "anno": "Late nineteenth century",
   "testo": "A woman in a light dress with a closed fan, in the Bignotto Caponero studio in Vicenza.",
   "immagine": "img/oggetti/foto-donna-ventaglio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/foto-donna-ventaglio-ritaglio.webp",
   "formaRitaglio": 0.619,
   "azione": "Read the entry",
   "link": "schede/ritratto-di-donna-con-ventaglio-bignotto-caponero.html",
   "altro": "img/oggetti/foto-donna-ventaglio-retro.webp",
   "ritaglioAltro": "img/oggetti/foto-donna-ventaglio-ritaglio-retro.webp",
   "tag": [
    "photography",
    "portrait",
    "vicenza",
    "19th-century"
   ],
   "cerca": "Ultimo quarto dell’Ottocento, probabile Ritratto fotografico su cartoncino, formato carte de visite Fotografia su cartoncino con bordo rosso Davanti: BIGNOTTO CAPONERO, VICENZA. Dietro: FOTOGRAFIA BIGNOTTO CAPONERO, CORSO PRINCIPE UMBERTO, ANGOLO VIA LOSCHI fotografia ritratto ottocento Ritratto di donna con il ventaglio Donna con il ventaglio"
  }
 ],
 "monete-francobolli": [
  {
   "id": "moneta-5-lepta-grecia-1912",
   "titolo": "5 lepta coin, Greece",
   "breve": "5 lepta, Greece",
   "anno": "1912",
   "testo": "Athena’s owl on a holed coin of the Kingdom of Greece.",
   "immagine": "img/oggetti/moneta-5-lepta-1912-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/moneta-5-lepta-1912-ritaglio.webp",
   "formaRitaglio": 1.026,
   "azione": "Read the entry",
   "link": "schede/moneta-5-lepta-grecia-1912.html",
   "altro": "img/oggetti/moneta-5-lepta-1912-retro.webp",
   "ritaglioAltro": "img/oggetti/moneta-5-lepta-1912-ritaglio-retro.webp",
   "tag": [
    "coin",
    "greece"
   ],
   "cerca": "1912 Moneta forata Nichel ΒΑΣΙΛΕΙΟΝ ΤΗΣ ΕΛΛΑΔΟΣ 1912. Dietro: 5 ΛΕΠΤΑ, Ch. Pillet moneta grecia Moneta da 5 lepta, Grecia 5 lepta, Grecia"
  },
  {
   "id": "gettone-francobollo-pirelli",
   "titolo": "Pirelli stamp token",
   "breve": "Pirelli token",
   "anno": "1919-1923",
   "testo": "A 10 centesimi stamp sealed in an aluminium disc, in place of small change.",
   "immagine": "img/oggetti/gettone-francobollo-pirelli-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/gettone-francobollo-pirelli-ritaglio.webp",
   "formaRitaglio": 1.01,
   "azione": "Read the entry",
   "link": "schede/gettone-francobollo-pirelli.html",
   "altro": "img/oggetti/gettone-francobollo-pirelli-retro.webp",
   "ritaglioAltro": "img/oggetti/gettone-francobollo-pirelli-ritaglio-retro.webp",
   "tag": [
    "token",
    "stamp",
    "advertising",
    "milan"
   ],
   "cerca": "1919-1923 Gettone di necessità con francobollo da 10 centesimi Alluminio e carta GOMME PIRELLI MILANO. CAVI, CONDUTTORI, TACCHI, IMPERMEABILI. BREV. SOLARI, PELLICO 8 MILANO gettone francobollo pubblicita milano Gettone francobollo Pirelli Gettone Pirelli"
  },
  {
   "id": "chiudilettera-universita-di-padova-1922",
   "titolo": "Seal label of the University of Padua",
   "breve": "University of Padua, 1922",
   "anno": "1922",
   "testo": "The seal label of a Padua bookshop for the University’s seven hundred years.",
   "immagine": "img/oggetti/chiudilettera-padova-1922-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/chiudilettera-padova-1922-ritaglio.webp",
   "formaRitaglio": 1.163,
   "azione": "Read the entry",
   "link": "schede/chiudilettera-universita-di-padova-1922.html",
   "tag": [
    "paper",
    "1920s"
   ],
   "cerca": "1922 Chiudilettera pubblicitaria incollato su una busta Carta dentellata su busta azzurra VII° CENTENARIO DELLA UNIVERSITÀ DI PADOVA. MCCXXII - MCMXXII. LIBRERIA ANGELO DRAGHI DI G.B. RANDI & F° carta anni-venti Chiudilettera dell’Università di Padova Università di Padova, 1922",
   "altro": "img/oggetti/chiudilettera-padova-1922-vignetta.webp"
  },
  {
   "id": "cartolina-certosa-di-firenze-1941",
   "titolo": "Postcard of the Florence Charterhouse",
   "breve": "Florence Charterhouse",
   "anno": "1941",
   "testo": "Greetings from Florence to a teacher in Vicenza, with a 1941 propaganda stamp.",
   "immagine": "img/oggetti/cartolina-certosa-1941-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-certosa-1941-ritaglio.webp",
   "formaRitaglio": 1.405,
   "azione": "Read the entry",
   "link": "schede/cartolina-certosa-di-firenze-1941.html",
   "altro": "img/oggetti/cartolina-certosa-1941-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-certosa-1941-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "florence",
    "stamp",
    "second-world-war",
    "mussolini",
    "fascism"
   ],
   "cerca": "29 giugno 1941 Cartolina viaggiata, da Firenze a Vicenza Cartoncino con bordo dentellato CERTOSA (FIRENZE), PANORAMA DEL CONVENTO. EDIZ. Z.B.F. Timbro: VISITATE L’ITALIA cartolina firenze francobollo seconda-guerra fascismo Cartolina della Certosa di Firenze Certosa di Firenze"
  },
  {
   "id": "cartolina-verona-ponte-scaligero",
   "titolo": "Verona, Ponte Scaligero",
   "breve": "Ponte Scaligero",
   "anno": "1930s?",
   "testo": "The Castelvecchio bridge in Verona, blown up on 24 April 1945 and then rebuilt as it was.",
   "immagine": "img/oggetti/cartolina-ponte-scaligero-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-ponte-scaligero-ritaglio.webp",
   "formaRitaglio": 1.538,
   "azione": "Read the entry",
   "link": "schede/cartolina-verona-ponte-scaligero.html",
   "altro": "img/oggetti/cartolina-ponte-scaligero-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-ponte-scaligero-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "verona",
    "second-world-war"
   ],
   "cerca": "Forse anni Trenta Cartolina illustrata, mai spedita Cartoncino stampato in blu VERONA - PONTE SCALIGERO. DITTA P. MARZARI, SCHIO cartolina seconda-guerra"
  },
  {
   "id": "cartolina-roma-stadio-olimpico-1960",
   "titolo": "Rome, Stadio Olimpico, 1960",
   "breve": "Stadio Olimpico, 1960",
   "anno": "1960",
   "testo": "Rome’s stadium in the year of the Olympics, mistakenly called “Olimpionico”.",
   "immagine": "img/oggetti/cartolina-stadio-olimpico-1960-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-stadio-olimpico-1960-ritaglio.webp",
   "formaRitaglio": 1.387,
   "azione": "Read the entry",
   "link": "schede/cartolina-roma-stadio-olimpico-1960.html",
   "altro": "img/oggetti/cartolina-stadio-olimpico-1960-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-stadio-olimpico-1960-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "stamp",
    "rome",
    "football",
    "1960s"
   ],
   "cerca": "1960 Cartolina viaggiata, a colori Cartoncino fotografico ROMA. STADIO OLIMPIONICO. STADIOM OLYMPIQUE. OLYMPIC STADIUM. OLYMPISCHER STADIUM cartolina francobollo roma calcio anni-sessanta Roma, Stadio Olimpico, 1960"
  },
  {
   "id": "cartoline-barcellona-sagrada-familia",
   "titolo": "Four postcards of the Sagrada Família",
   "breve": "Sagrada Família",
   "anno": "1960s-1984",
   "testo": "Four bell towers, then eight. And a postcard that chased two tourists from one hotel to another.",
   "immagine": "img/oggetti/cartoline-sagrada-familia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartoline-sagrada-familia-ritaglio.webp",
   "formaRitaglio": 1.529,
   "azione": "Read the entry",
   "link": "schede/cartoline-barcellona-sagrada-familia.html",
   "altro": "img/oggetti/cartoline-sagrada-familia-retro.webp",
   "ritaglioAltro": "img/oggetti/cartoline-sagrada-familia-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "stamp",
    "barcelona",
    "1960s",
    "1970s",
    "1980s"
   ],
   "cerca": "Dagli anni Sessanta al 1984 Quattro cartoline di Barcellona, due scritte in francese Cartoncino fotografico BARCELONA, VISTA AÉREA DE LA SAGRADA FAMILIA. REEXPEDIDA POR: HOTEL ESPLÉNDIDO, PUERTO DE SÓLLER, MALLORCA cartolina francobollo barcellona anni-sessanta anni-settanta anni-ottanta Quattro cartoline della Sagrada Família"
  },
  {
   "id": "cartolina-berlino-europa-center",
   "titolo": "West Berlin, the ruin and the tower block",
   "breve": "West Berlin",
   "anno": "After 1965",
   "testo": "The bombed tower, the Mercedes star and the neon lights: West Berlin in the years of the Wall.",
   "immagine": "img/oggetti/cartolina-berlino-europa-center-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-berlino-europa-center-ritaglio.webp",
   "formaRitaglio": 1.361,
   "azione": "Read the entry",
   "link": "schede/cartolina-berlino-europa-center.html",
   "altro": "img/oggetti/cartolina-berlino-europa-center-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-berlino-europa-center-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "berlin",
    "1960s"
   ],
   "cerca": "Dopo il 1965 Cartolina a colori, mai spedita Cartoncino fotografico BERLIN. EUROPA CENTER UND KAISER-WILHELM-GEDÄCHTNISKIRCHE. B 1/8256 cartolina berlino anni-sessanta Berlino Ovest, la rovina e il grattacielo Berlino Ovest"
  },
  {
   "id": "cartolina-firenze-santa-maria-novella-1932",
   "titolo": "Postcard of Piazza Santa Maria Novella",
   "breve": "Santa Maria Novella",
   "anno": "1932",
   "testo": "An old view of Florence, sent two days after its stamp came out.",
   "immagine": "img/oggetti/cartolina-santa-maria-novella-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-santa-maria-novella-ritaglio.webp",
   "formaRitaglio": 1.538,
   "azione": "Read the entry",
   "link": "schede/cartolina-firenze-santa-maria-novella-1932.html",
   "altro": "img/oggetti/cartolina-santa-maria-novella-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-santa-maria-novella-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "florence",
    "stamp",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "29 ottobre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino con bordo dentellato FIRENZE - VEDUTA DELLA PIAZZA S. MARIA NOVELLA cartolina firenze francobollo anni-trenta nove-cartoline Cartolina di Piazza Santa Maria Novella"
  },
  {
   "id": "cartolina-firenze-santa-croce-1932",
   "titolo": "Postcard of Piazza Santa Croce",
   "breve": "Santa Croce",
   "anno": "1932",
   "testo": "The square and church of Santa Croce in an old view, sent from Florence to Nove.",
   "immagine": "img/oggetti/cartolina-santa-croce-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-santa-croce-ritaglio.webp",
   "formaRitaglio": 1.534,
   "azione": "Read the entry",
   "link": "schede/cartolina-firenze-santa-croce-1932.html",
   "altro": "img/oggetti/cartolina-santa-croce-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-santa-croce-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "florence",
    "stamp",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "9 novembre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino con bordo dentellato FIRENZE - VEDUTA DELLA PIAZZA E CHIESA DI S. CROCE cartolina firenze francobollo anni-trenta nove-cartoline Cartolina di Piazza Santa Croce"
  },
  {
   "id": "cartolina-putti-in-avorio-1933",
   "titolo": "Postcard with the ivory putti",
   "breve": "Ivory putti",
   "anno": "1933",
   "testo": "The only one of the nine postcards with any words: have a good journey, best wishes and sorry.",
   "immagine": "img/oggetti/cartolina-putti-avorio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-putti-avorio-ritaglio.webp",
   "formaRitaglio": 1.534,
   "azione": "Read the entry",
   "link": "schede/cartolina-putti-in-avorio-1933.html",
   "altro": "img/oggetti/cartolina-putti-avorio-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-putti-avorio-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "nine-postcards",
    "florence",
    "stamp",
    "1930s",
    "bassano-del-grappa"
   ],
   "cerca": "24 luglio 1933 Cartolina viaggiata, da Bassano a Nove di Bassano Carta fotografica FIRENZE - MUSEO NAZIONALE - PUTTI IN AVORIO. 543 cartolina nove-cartoline firenze francobollo anni-trenta Cartolina con i putti in avorio Putti in avorio"
  },
  {
   "id": "cartolina-il-bacio-di-hayez-1933",
   "titolo": "Postcard with Hayez’s “The Kiss”",
   "breve": "The Kiss",
   "anno": "1933",
   "testo": "Hayez’s “The Kiss”, sent to a young lady in Nove with a signature and nothing else.",
   "immagine": "img/oggetti/cartolina-bacio-hayez-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-bacio-hayez-ritaglio.webp",
   "formaRitaglio": 0.658,
   "azione": "Read the entry",
   "link": "schede/cartolina-il-bacio-di-hayez-1933.html",
   "altro": "img/oggetti/cartolina-bacio-hayez-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-bacio-hayez-ritaglio-retro.webp",
   "formaGiro": 1.512,
   "tag": [
    "postcard",
    "stamp",
    "painting",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "9 agosto 1933 Cartolina viaggiata, arrivata a Nove di Bassano Carta spessa con bordo irregolare IL BACIO (F. HAYEZ), LE BAISER. A. FUSETTI, EDITORE, MILANO. FOTOCALCOGRAFIA FUSETTI cartolina francobollo pittura anni-trenta nove-cartoline Cartolina con «Il bacio» di Hayez Il bacio"
  },
  {
   "id": "cartolina-alberi-sul-torrente-1932",
   "titolo": "Postcard with trees by a stream",
   "breve": "Trees by the stream",
   "anno": "1932",
   "testo": "Slender trees along a nameless stream, printed in green in Milan.",
   "immagine": "img/oggetti/cartolina-alberi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-alberi-ritaglio.webp",
   "formaRitaglio": 0.656,
   "azione": "Read the entry",
   "link": "schede/cartolina-alberi-sul-torrente-1932.html",
   "altro": "img/oggetti/cartolina-alberi-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-alberi-ritaglio-retro.webp",
   "formaGiro": 1.525,
   "tag": [
    "postcard",
    "stamp",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "8 novembre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Carta spessa con bordo irregolare A. FUSETTI, EDITORE, MILANO 154 B. NEG. G. BELOTTI cartolina francobollo anni-trenta nove-cartoline Cartolina con gli alberi sul torrente Alberi sul torrente"
  },
  {
   "id": "cartolina-trento-piazza-dante-1932",
   "titolo": "Postcard of Trento, Piazza Dante",
   "breve": "Piazza Dante, Trento",
   "anno": "1932",
   "testo": "The Dante monument in Trento, photographed by Sergio Perdomi.",
   "immagine": "img/oggetti/cartolina-trento-dante-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-trento-dante-ritaglio.webp",
   "formaRitaglio": 1.512,
   "azione": "Read the entry",
   "link": "schede/cartolina-trento-piazza-dante-1932.html",
   "altro": "img/oggetti/cartolina-trento-dante-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-trento-dante-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "trento",
    "stamp",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "21 agosto 1932 Cartolina fotografica viaggiata, da Trento a Nove di Bassano Carta fotografica TRENTO - PIAZZA DANTE. ED. FOT. S. PERDOMI, TRENTO cartolina francobollo anni-trenta nove-cartoline Cartolina di Trento, piazza Dante"
  },
  {
   "id": "cartolina-au-revoir-1933",
   "titolo": "“Au revoir” postcard",
   "breve": "Au revoir",
   "anno": "1933",
   "testo": "A secret farewell in a garden, sent from Florence in January 1933.",
   "immagine": "img/oggetti/cartolina-au-revoir-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-au-revoir-ritaglio.webp",
   "formaRitaglio": 1.52,
   "azione": "Read the entry",
   "link": "schede/cartolina-au-revoir-1933.html",
   "altro": "img/oggetti/cartolina-au-revoir-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-au-revoir-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "stamp",
    "painting",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "7 gennaio 1933 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino con cornice in rilievo SHIRLEY FOX R.I. AU REVOIR! AUF WIEDERSEHEN. DÉPOSÉ SERIES 4514. CARTE POSTALE, POSTKARTE cartolina francobollo pittura anni-trenta nove-cartoline Cartolina «Au revoir»"
  },
  {
   "id": "cartolina-firenze-cattedrale-dalla-cupola-1932",
   "titolo": "Postcard of Florence Cathedral from above",
   "breve": "The Cathedral from above",
   "anno": "1932",
   "testo": "Florence Cathedral seen from the dome of San Lorenzo, sent to Nove in October 1932.",
   "immagine": "img/oggetti/cartolina-duomo-cupola-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-duomo-cupola-ritaglio.webp",
   "formaRitaglio": 1.562,
   "azione": "Read the entry",
   "link": "schede/cartolina-firenze-cattedrale-dalla-cupola-1932.html",
   "altro": "img/oggetti/cartolina-duomo-cupola-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-duomo-cupola-ritaglio-retro.webp",
   "tag": [
    "postcard",
    "florence",
    "stamp",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "Ottobre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino FIRENZE - LA CATTEDRALE VISTA DALLA CUPOLA DI S. LORENZO cartolina firenze francobollo anni-trenta nove-cartoline Cartolina del Duomo di Firenze dall’alto Il Duomo dall’alto"
  },
  {
   "id": "cartolina-firenze-facciata-cattedrale-1932",
   "titolo": "Postcard of the Cathedral façade",
   "breve": "The Cathedral façade",
   "anno": "1932",
   "testo": "The façade of Florence Cathedral, sent on the same day as its twin.",
   "immagine": "img/oggetti/cartolina-duomo-facciata-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartolina-duomo-facciata-ritaglio.webp",
   "formaRitaglio": 0.644,
   "azione": "Read the entry",
   "link": "schede/cartolina-firenze-facciata-cattedrale-1932.html",
   "altro": "img/oggetti/cartolina-duomo-facciata-retro.webp",
   "ritaglioAltro": "img/oggetti/cartolina-duomo-facciata-ritaglio-retro.webp",
   "formaGiro": 1.552,
   "tag": [
    "postcard",
    "florence",
    "stamp",
    "1930s",
    "nine-postcards"
   ],
   "cerca": "Ottobre 1932 Cartolina viaggiata, da Firenze a Nove di Bassano Cartoncino FIRENZE - FACCIATA DELLA CATTEDRALE cartolina firenze francobollo anni-trenta nove-cartoline Cartolina della facciata del Duomo La facciata del Duomo"
  }
 ],
 "oggetti": [
  {
   "id": "medaglia-vicenza-1924",
   "titolo": "Medal of the Vicenza Eucharistic Congress",
   "breve": "Vicenza medal",
   "anno": "1924",
   "testo": "The Basilica Palladiana on one side, the name of Jesus on the other. Souvenir of the congress of 11-14 September 1924.",
   "immagine": "img/oggetti/medaglia-vicenza-1924-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-vicenza-1924-ritaglio.webp",
   "formaRitaglio": 0.871,
   "azione": "Read the entry",
   "link": "schede/medaglia-congresso-eucaristico-vicenza-1924.html",
   "altro": "img/oggetti/medaglia-vicenza-1924-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-vicenza-1924-ritaglio-retro.webp",
   "tag": [
    "medal",
    "vicenza",
    "religious",
    "1920s"
   ],
   "cerca": "1924, scritto sulla medaglia Medaglia ricordo con anello, per chi prese parte al congresso Metallo color argento, con patina scura. Non ancora analizzato CONGRESSO EVCARISTICO - VICENZA 1924 medaglia religioso anni-venti Medaglia del Congresso eucaristico di Vicenza Medaglia di Vicenza"
  },
  {
   "id": "elmetto-ricordo-del-grappa",
   "titolo": "Small helmet, Ricordo del Grappa",
   "breve": "Grappa helmet",
   "anno": "after 1918",
   "testo": "Outside, the soldiers’ helmet; inside, a small golden Madonna. A souvenir of Monte Grappa.",
   "immagine": "img/oggetti/elmetto-grappa-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/elmetto-grappa-ritaglio.webp",
   "formaRitaglio": 1.118,
   "azione": "Read the entry",
   "link": "schede/elmetto-ricordo-del-grappa.html",
   "altro": "img/oggetti/elmetto-grappa-lato.webp",
   "ritaglioAltro": "img/oggetti/elmetto-grappa-ritaglio-retro.webp",
   "tag": [
    "grappa",
    "great-war",
    "madonna",
    "souvenir",
    "military"
   ],
   "cerca": "Dopo il 1918, probabilmente anni Venti o Trenta Soprammobile o fermacarte, ricordo del Monte Grappa Metallo con patina bruna, statuina dorata. Non ancora analizzato RICORDO DEL GRAPPA grande-guerra ricordo militare Piccolo elmetto, Ricordo del Grappa Elmetto del Grappa"
  },
  {
   "id": "medaglia-madonna-del-grappa",
   "titolo": "Medal of Our Lady of the Grappa",
   "breve": "Our Lady of the Grappa",
   "anno": "after 1918",
   "testo": "Our Lady of the Grappa with her war wounds. On the back, the little temple destroyed in 1918.",
   "immagine": "img/oggetti/medaglia-madonna-grappa-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-madonna-grappa-ritaglio.webp",
   "formaRitaglio": 0.704,
   "azione": "Read the entry",
   "link": "schede/medaglia-madonna-del-grappa.html",
   "altro": "img/oggetti/medaglia-madonna-grappa-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-madonna-grappa-ritaglio-retro.webp",
   "tag": [
    "medal",
    "grappa",
    "great-war",
    "madonna",
    "religious"
   ],
   "cerca": "Dopo il 1918. La data 1918 è quella delle ferite, non per forza quella della medaglia Medaglia ricordo e di devozione Color argento, leggera: probabilmente alluminio. Anello color ottone MADONNA DEL GRAPPA CON LE FERITE DI GUERRA - A. 1918. Dietro: SACELLO SUL GRAPPA - M. 1779 medaglia grande-guerra religioso Medaglia della Madonna del Grappa Madonna del Grappa"
  },
  {
   "id": "medaglia-santa-casa-di-loreto",
   "titolo": "Medal of the Holy House of Loreto",
   "breve": "Holy House of Loreto",
   "anno": "Eighteenth century",
   "testo": "Angels carry Mary’s house through the air. A pilgrims’ medal, almost certainly from the eighteenth century.",
   "immagine": "img/oggetti/medaglia-loreto-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-loreto-ritaglio.webp",
   "formaRitaglio": 0.785,
   "azione": "Read the entry",
   "link": "schede/medaglia-santa-casa-di-loreto.html",
   "altro": "img/oggetti/medaglia-loreto-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-loreto-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "madonna",
    "18th-century",
    "loreto"
   ],
   "cerca": "Settecento, per confronto con una medaglia catalogata Medaglia di pellegrinaggio e di devozione Lega di rame, bronzo o ottone. Non ancora analizzata S. DOM. LAVR. (Santa Casa di Loreto). Dietro: IOSEPH (Giuseppe) medaglia religioso settecento Medaglia della Santa Casa di Loreto Santa Casa di Loreto"
  },
  {
   "id": "medaglia-artiglieria-da-montagna",
   "titolo": "Medal of the mountain artillery",
   "breve": "Mountain artillery",
   "anno": "early twentieth century",
   "testo": "The eagle above the cannon and, on the back, a scroll with no name.",
   "immagine": "img/oggetti/medaglia-artiglieria-montagna-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-artiglieria-montagna-ritaglio.webp",
   "formaRitaglio": 0.919,
   "azione": "Read the entry",
   "link": "schede/medaglia-artiglieria-da-montagna.html",
   "altro": "img/oggetti/medaglia-artiglieria-montagna-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-artiglieria-montagna-ritaglio-retro.webp",
   "tag": [
    "medal",
    "military",
    "alpini",
    "artillery"
   ],
   "cerca": "Primi decenni del Novecento. È un’ipotesi Medaglia militare con anello, da portare come ciondolo Metallo color argento con patina scura. Non ancora analizzato Si legge solo ...ALTO, probabilmente EX ALTO (dall’alto) medaglia militare artiglieria Medaglia dell’artiglieria da montagna Artiglieria da montagna"
  },
  {
   "id": "medaglia-san-giovanni-bosco",
   "titolo": "Medal of Saint John Bosco",
   "breve": "Don Bosco",
   "anno": "from 1934",
   "testo": "The face of Don Bosco and the Salesians’ motto. The word Sanctus dates it to after 1 April 1934.",
   "immagine": "img/oggetti/medaglia-don-bosco-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-don-bosco-ritaglio.webp",
   "formaRitaglio": 0.885,
   "azione": "Read the entry",
   "link": "schede/medaglia-san-giovanni-bosco.html",
   "altro": "img/oggetti/medaglia-don-bosco-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-don-bosco-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "saints"
   ],
   "cerca": "Dal 1934 in poi Medaglia di devozione Metallo color argento con patina scura. Non ancora analizzato SANCTVS JOANNES BOSCO. Dietro: DA MIHI ANIMAS CÆTERA TOLLE medaglia religioso santi Medaglia di san Giovanni Bosco"
  },
  {
   "id": "lamina-sant-antonio",
   "titolo": "Plaque of Saint Anthony with the Child",
   "breve": "Saint Anthony, sheet",
   "anno": "hypothesis: 1880-1950",
   "testo": "A stamped plaque that was never trimmed: it shows how a devotional object was made.",
   "immagine": "img/oggetti/sant-antonio-lamina-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/sant-antonio-lamina-ritaglio.webp",
   "formaRitaglio": 1.038,
   "azione": "Read the entry",
   "link": "schede/lamina-sant-antonio.html",
   "altro": "img/oggetti/sant-antonio-lamina-retro.webp",
   "ritaglioAltro": "img/oggetti/sant-antonio-lamina-ritaglio-retro.webp",
   "tag": [
    "religious",
    "saints",
    "saint-anthony"
   ],
   "cerca": "Fine Ottocento o prima metà del Novecento. È un’ipotesi Lamina stampata, probabilmente un pezzo di lavorazione Metallo dorato, forse ottone, con una faccia argentata Nessuna religioso santi sant-antonio Lamina di sant’Antonio con il Bambino Sant’Antonio, lamina"
  },
  {
   "id": "placchetta-sante-antoni",
   "titolo": "“Sancte Antoni protege nos” plaque",
   "breve": "Saint Anthony, plaque",
   "anno": "early twentieth century",
   "testo": "The saint kneeling and the Child standing on the book. In Latin: Saint Anthony, protect us.",
   "immagine": "img/oggetti/placchetta-sante-antoni-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/placchetta-sante-antoni-ritaglio.webp",
   "formaRitaglio": 0.7,
   "azione": "Read the entry",
   "link": "schede/placchetta-sante-antoni.html",
   "altro": "img/oggetti/placchetta-sante-antoni-retro.webp",
   "ritaglioAltro": "img/oggetti/placchetta-sante-antoni-ritaglio-retro.webp",
   "tag": [
    "plaque",
    "religious",
    "saints",
    "saint-anthony"
   ],
   "cerca": "Primi decenni del Novecento, probabile Placchetta, forse da montare su un quadretto o su un libretto Lamina argentata, dal tono più giallo sul retro SANCTE ANTONI PROTEGE NOS (sant’Antonio, proteggici) placchetta religioso santi sant-antonio Placchetta «Sancte Antoni protege nos» Sant’Antonio, placchetta"
  },
  {
   "id": "placchetta-hoc-est-corpus-meum",
   "titolo": "“Hoc est corpus meum” plaque",
   "breve": "Hoc est corpus meum",
   "anno": "early twentieth century",
   "testo": "An angel receives communion beneath a Gothic arch. A thin sheet, made to be applied.",
   "immagine": "img/oggetti/placchetta-hoc-est-corpus-meum-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/placchetta-hoc-est-corpus-meum-ritaglio.webp",
   "formaRitaglio": 0.742,
   "azione": "Read the entry",
   "link": "schede/placchetta-hoc-est-corpus-meum.html",
   "altro": "img/oggetti/placchetta-hoc-est-corpus-meum-retro.webp",
   "ritaglioAltro": "img/oggetti/placchetta-hoc-est-corpus-meum-ritaglio-retro.webp",
   "tag": [
    "plaque",
    "religious"
   ],
   "cerca": "Primi decenni del Novecento, probabile Placchetta, forse per un quadretto, un libretto da messa o un ricordo di Prima Comunione Lamina color argento. Non ancora analizzata HOC EST CORPVS MEVM (questo è il mio corpo) placchetta religioso Placchetta «Hoc est corpus meum»"
  },
  {
   "id": "medaglia-prima-comunione-san-luigi",
   "titolo": "First Communion medal, in brass",
   "breve": "First Communion, brass",
   "anno": "later nineteenth century",
   "testo": "Probably Saint Charles Borromeo giving first communion to Saint Aloysius Gonzaga.",
   "immagine": "img/oggetti/medaglia-prima-comunione-ottone-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-prima-comunione-ottone-ritaglio.webp",
   "formaRitaglio": 0.812,
   "azione": "Read the entry",
   "link": "schede/medaglia-prima-comunione-san-luigi.html",
   "altro": "img/oggetti/medaglia-prima-comunione-ottone-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-prima-comunione-ottone-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "first-communion",
    "saints",
    "19th-century"
   ],
   "cerca": "Seconda metà dell’Ottocento, per confronto Medaglia ricordo della Prima Comunione Metallo dorato, probabilmente ottone MEMORIA DELLA MIA PRIMA COMUNIONE medaglia religioso prima-comunione santi ottocento Medaglia della Prima Comunione, in ottone Prima Comunione, ottone"
  },
  {
   "id": "medaglie-prima-comunione-alluminio",
   "titolo": "Two twin First Communion medals",
   "breve": "First Communion, the twins",
   "anno": "early twentieth century",
   "testo": "Same die, different marks. Two First Communion souvenirs that arrived together.",
   "immagine": "img/oggetti/medaglia-prima-comunione-alluminio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-prima-comunione-alluminio-ritaglio.webp",
   "formaRitaglio": 0.898,
   "azione": "Read the entry",
   "link": "schede/medaglie-prima-comunione-alluminio.html",
   "altro": "img/oggetti/medaglia-prima-comunione-alluminio-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-prima-comunione-alluminio-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "first-communion"
   ],
   "cerca": "Primi decenni del Novecento, probabile Due medaglie ricordo della Prima Comunione Color argento, leggere: probabilmente alluminio MEMORIA DELLA MIA PRIMA COMUNIONE - IHS medaglia religioso prima-comunione Due medaglie gemelle della Prima Comunione Prima Comunione, le gemelle"
  },
  {
   "id": "medaglia-immacolata-benedetto-xv",
   "titolo": "Medal of the Immaculate Conception and Benedict XV",
   "breve": "Immaculate Virgin and Benedict XV",
   "anno": "1914-1922",
   "testo": "The Immaculate Virgin among the stars and, on the back, the pope of the “useless slaughter”.",
   "immagine": "img/oggetti/medaglia-immacolata-benedetto-xv-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-immacolata-benedetto-xv-ritaglio.webp",
   "formaRitaglio": 0.865,
   "azione": "Read the entry",
   "link": "schede/medaglia-immacolata-benedetto-xv.html",
   "altro": "img/oggetti/medaglia-immacolata-benedetto-xv-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-immacolata-benedetto-xv-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "madonna",
    "popes"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione Color argento, leggera: probabilmente alluminio. Anello color ottone O MARIA CONCEPITA SENZA PECCATO, con il seguito della preghiera in piccolo. Dietro: BENEDICTVS XV PONT. MAX. medaglia religioso papi Medaglia dell’Immacolata e di Benedetto XV Immacolata e Benedetto XV"
  },
  {
   "id": "medaglia-san-pietro-benedetto-xv",
   "titolo": "Medal of Saint Peter and Benedict XV",
   "breve": "Saint Peter and Benedict XV",
   "anno": "1914-1922",
   "testo": "Saint Peter and the pope of the Great War on the same medal.",
   "immagine": "img/oggetti/medaglia-san-pietro-benedetto-xv-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-san-pietro-benedetto-xv-ritaglio.webp",
   "formaRitaglio": 0.869,
   "azione": "Read the entry",
   "link": "schede/medaglia-san-pietro-benedetto-xv.html",
   "altro": "img/oggetti/medaglia-san-pietro-benedetto-xv-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-san-pietro-benedetto-xv-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "saints",
    "popes"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione, forse ricordo di Roma Color argento, leggera: probabilmente alluminio. Anello color ottone S. PIETRO APOSTOLO PREGA PER NOI. Dietro: BENEDICTVS XV PONT. MAX. medaglia religioso santi papi Medaglia di san Pietro e di Benedetto XV San Pietro e Benedetto XV"
  },
  {
   "id": "medaglia-cuore-di-maria-benedetto-xv",
   "titolo": "Medal of the Heart of Mary and Benedict XV",
   "breve": "Heart of Mary and Benedict XV",
   "anno": "1914-1922",
   "testo": "Mary shows her heart beneath an arch. On the back, the profile of Benedict XV.",
   "immagine": "img/oggetti/medaglia-cuore-maria-benedetto-xv-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-cuore-maria-benedetto-xv-ritaglio.webp",
   "formaRitaglio": 0.852,
   "azione": "Read the entry",
   "link": "schede/medaglia-cuore-di-maria-benedetto-xv.html",
   "altro": "img/oggetti/medaglia-cuore-maria-benedetto-xv-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-cuore-maria-benedetto-xv-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "madonna",
    "popes"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione da portare al collo Metallo scuro con patina uniforme. Non ancora analizzato Attorno alla Madonna si legge in parte S. COR... PRO NOBIS. Dietro: BENEDICTVS XV PONT. MAX. medaglia religioso papi Medaglia del Cuore di Maria e di Benedetto XV Cuore di Maria e Benedetto XV"
  },
  {
   "id": "medaglia-montenero-sant-antonio",
   "titolo": "Medal of Our Lady of Montenero and Saint Anthony",
   "breve": "Our Lady of Montenero",
   "anno": "early twentieth century",
   "testo": "The Madonna of the sanctuary above Livorno, dear to sailors, together with Saint Anthony.",
   "immagine": "img/oggetti/medaglia-montenero-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-montenero-ritaglio.webp",
   "formaRitaglio": 0.571,
   "azione": "Read the entry",
   "link": "schede/medaglia-montenero-sant-antonio.html",
   "altro": "img/oggetti/medaglia-montenero-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-montenero-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "madonna",
    "saints",
    "saint-anthony"
   ],
   "cerca": "Primi decenni del Novecento, probabile Medaglia di devozione, probabile ricordo del santuario Color argento, leggera: probabilmente alluminio. Anello color ottone MARIA SS. DI MONTENERO. Dietro: S. ANTONI O.P.N. (ora pro nobis, prega per noi) medaglia religioso santi sant-antonio Medaglia della Madonna di Montenero e di sant’Antonio Madonna di Montenero"
  },
  {
   "id": "chiave-a-trifoglio",
   "titolo": "Key with a trefoil head",
   "breve": "Trefoil key",
   "anno": "hypothesis: 1880-1920",
   "testo": "A slender key with a three-lobed head. We do not know what it opened.",
   "immagine": "img/oggetti/chiave-trifoglio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/chiave-trifoglio-ritaglio.webp",
   "formaRitaglio": 0.346,
   "azione": "Read the entry",
   "link": "schede/chiave-a-trifoglio.html",
   "altro": "img/oggetti/chiave-trifoglio-retro.webp",
   "ritaglioAltro": "img/oggetti/chiave-trifoglio-ritaglio-retro.webp",
   "tag": [
    "home",
    "iron"
   ],
   "cerca": "Fine Ottocento o primo Novecento. È un’ipotesi Chiave, probabilmente da mobile o da cofanetto Metallo scuro, ferro o acciaio Nessuna casa ferro Chiave con testa a trifoglio Chiave a trifoglio"
  },
  {
   "id": "ceralacca-fine-london-wax",
   "titolo": "Box of “Fine London Wax” sealing wax",
   "breve": "London sealing wax",
   "anno": "Twentieth century",
   "testo": "Four sticks for sealing letters, marked Fine London Wax.",
   "immagine": "img/oggetti/ceralacca-scatola.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/ceralacca-ritaglio.webp",
   "formaRitaglio": 0.613,
   "azione": "Read the entry",
   "link": "schede/ceralacca-fine-london-wax.html",
   "tag": [
    "writing",
    "box"
   ],
   "cerca": "Prima metà o metà del Novecento. È un’ipotesi Bastoncini di ceralacca nella loro scatola Ceralacca bordeaux e bruna con scaglie dorate, scatola di cartone FINE LONDON WAX, stampato su un bastoncino scrittura scatola Scatola di ceralacca «Fine London Wax» Ceralacca di Londra"
  },
  {
   "id": "fiocco-in-nastro",
   "titolo": "Striped ribbon bow",
   "breve": "Striped bow",
   "anno": "Twentieth century",
   "testo": "A small coloured bow. We do not know where it comes from: perhaps you do.",
   "immagine": "img/oggetti/fiocco-nastro-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/fiocco-nastro-ritaglio.webp",
   "formaRitaglio": 1.933,
   "azione": "Read the entry",
   "link": "schede/fiocco-in-nastro.html",
   "altro": "img/oggetti/fiocco-nastro-retro.webp",
   "ritaglioAltro": "img/oggetti/fiocco-nastro-ritaglio-retro.webp",
   "tag": [
    "textile"
   ],
   "cerca": "Novecento, da definire Piccolo fiocco cucito Nastro in tessuto giallo, rosa, bianco e verde acqua Nessuna tessuto Fiocco in nastro a righe Fiocco a righe"
  },
  {
   "id": "medaglia-al-valore-galgalo-1936",
   "titolo": "Medal for military valour, Galgalò 1936",
   "breve": "For valour, Galgalò",
   "anno": "14 January 1936",
   "testo": "A bronze medal from the Ethiopian war, with place and date engraved on the back.",
   "immagine": "img/oggetti/medaglia-valore-galgalo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-valore-galgalo-ritaglio.webp",
   "formaRitaglio": 0.869,
   "azione": "Read the entry",
   "link": "schede/medaglia-al-valore-galgalo-1936.html",
   "altro": "img/oggetti/medaglia-valore-galgalo-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-valore-galgalo-ritaglio-retro.webp",
   "tag": [
    "medal",
    "military",
    "for-valour",
    "ethiopia",
    "1930s"
   ],
   "cerca": "14 gennaio 1936, data incisa Medaglia di bronzo al valor militare Bronzo, dalle foto AL VALORE MILITARE. Dietro: GALGALÒ 14 GENNAIO 1936 XIV, e un nome che abbiamo coperto medaglia militare al-valore etiopia anni-trenta Medaglia al valor militare, Galgalò 1936 Al valore, Galgalò"
  },
  {
   "id": "medaglia-al-valore-monte-dunun-1936",
   "titolo": "Medal for military valour, Monte Dunun 1936",
   "breve": "For valour, Monte Dunun",
   "anno": "19 May 1936",
   "testo": "The same person’s second medal, for a battle fought when the war was almost over.",
   "immagine": "img/oggetti/medaglia-valore-dunun-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-valore-dunun-ritaglio.webp",
   "formaRitaglio": 0.879,
   "azione": "Read the entry",
   "link": "schede/medaglia-al-valore-monte-dunun-1936.html",
   "altro": "img/oggetti/medaglia-valore-dunun-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-valore-dunun-ritaglio-retro.webp",
   "tag": [
    "medal",
    "military",
    "for-valour",
    "ethiopia",
    "1930s"
   ],
   "cerca": "19 maggio 1936, data incisa Medaglia di bronzo al valor militare Bronzo, con tracce verdi di ossido AL VALORE MILITARE. Dietro: MONTE DUNUN 19 MAGGIO 1936 XIV, e un nome che abbiamo coperto medaglia militare al-valore etiopia anni-trenta Medaglia al valor militare, Monte Dunun 1936 Al valore, Monte Dunun"
  },
  {
   "id": "medaglia-regia-nave-san-marco-1911",
   "titolo": "Medal of the Royal Ship San Marco",
   "breve": "Royal Navy ship San Marco",
   "anno": "1911",
   "testo": "The lion of Venice with a sword, a souvenir of a cruiser of the Italian Royal Navy.",
   "immagine": "img/oggetti/medaglia-nave-san-marco-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-nave-san-marco-ritaglio.webp",
   "formaRitaglio": 0.867,
   "azione": "Read the entry",
   "link": "schede/medaglia-regia-nave-san-marco-1911.html",
   "altro": "img/oggetti/medaglia-nave-san-marco-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-nave-san-marco-ritaglio-retro.webp",
   "tag": [
    "medal",
    "military",
    "navy"
   ],
   "cerca": "1911, scritto in numeri romani Medaglia ricordo di una nave da guerra Bronzo, dalle foto CVSTOS VEL VLTOR. Dietro: REGIA NAVE SAN MARCO MCMXI medaglia militare marina Medaglia della Regia Nave San Marco Regia Nave San Marco"
  },
  {
   "id": "scatola-iodarsenico-pisa",
   "titolo": "Iodarsenico box, Pisa",
   "breve": "Iodarsenico",
   "anno": "before 1946",
   "testo": "A tin for arsenic ampoules, with a snake climbing the Tower of Pisa.",
   "immagine": "img/oggetti/scatola-iodarsenico-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/scatola-iodarsenico-ritaglio.webp",
   "formaRitaglio": 1.376,
   "azione": "Read the entry",
   "link": "schede/scatola-iodarsenico-pisa.html",
   "altro": "img/oggetti/scatola-iodarsenico-retro.webp",
   "ritaglioAltro": "img/oggetti/scatola-iodarsenico-ritaglio-retro.webp",
   "tag": [
    "box",
    "pharmacy",
    "pisa"
   ],
   "cerca": "Primi decenni del Novecento, prima del 1946. È un’ipotesi Scatola di latta per fiale Latta stampata a colori LABORATORIO JODARSENICO, GIUSEPPE GUIDOTTI E C., PISA. IODARSENICO PER INIEZIONI DEL DOTT. L. LIVINI, 1° GRADO scatola farmacia Scatola di Iodarsenico, Pisa"
  },
  {
   "id": "medaglia-proteggi-l-alpino",
   "titolo": "“Proteggi l’Alpino” medal",
   "breve": "Protect the Alpino",
   "anno": "hypothesis: 1920-1945",
   "testo": "The Madonna above the peaks on one side, an Alpino with an ice axe on the other.",
   "immagine": "img/oggetti/medaglia-proteggi-alpino-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-proteggi-alpino-ritaglio.webp",
   "formaRitaglio": 0.806,
   "azione": "Read the entry",
   "link": "schede/medaglia-proteggi-l-alpino.html",
   "altro": "img/oggetti/medaglia-proteggi-alpino-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-proteggi-alpino-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "madonna",
    "alpini",
    "military"
   ],
   "cerca": "Anni Venti - Quaranta. È un’ipotesi, dallo stile Medaglia devozionale per gli alpini Metallo color argento PROTEGGI L’ALPINO. Dietro: VERSO LA META medaglia religioso militare Medaglia «Proteggi l’Alpino» Proteggi l’Alpino"
  },
  {
   "id": "croci-al-merito-di-guerra",
   "titolo": "Two War Merit Crosses",
   "breve": "War merit",
   "anno": "from 1918",
   "testo": "Two bronze crosses that look the same and come from different dies.",
   "immagine": "img/oggetti/croce-merito-di-guerra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/croce-merito-di-guerra-ritaglio.webp",
   "formaRitaglio": 0.408,
   "azione": "Read the entry",
   "link": "schede/croci-al-merito-di-guerra.html",
   "altro": "img/oggetti/croce-merito-di-guerra-prima-retro.webp",
   "ritaglioAltro": "img/oggetti/croce-merito-di-guerra-ritaglio-retro.webp",
   "tag": [
    "medal",
    "military",
    "for-valour",
    "great-war"
   ],
   "cerca": "Dal 1918, regno di Vittorio Emanuele III Decorazione militare, due esemplari Bronzo, nastro azzurro e bianco MERITO DI GVERRA, con il monogramma VE III. Dietro: stella raggiante medaglia militare al-valore grande-guerra Due croci al merito di guerra Merito di guerra"
  },
  {
   "id": "crocifisso-a-trifoglio-con-teschio",
   "titolo": "Trefoil crucifix with skull",
   "breve": "Trefoil crucifix",
   "anno": "hypothesis: 1880-1950",
   "testo": "Trefoil arms, Sacred Heart and, at the bottom, Adam’s skull.",
   "immagine": "img/oggetti/crocifisso-trifoglio-teschio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/crocifisso-trifoglio-teschio-ritaglio.webp",
   "formaRitaglio": 0.512,
   "azione": "Read the entry",
   "link": "schede/crocifisso-a-trifoglio-con-teschio.html",
   "altro": "img/oggetti/crocifisso-trifoglio-teschio-retro.webp",
   "ritaglioAltro": "img/oggetti/crocifisso-trifoglio-teschio-ritaglio-retro.webp",
   "tag": [
    "crucifix",
    "religious",
    "skull"
   ],
   "cerca": "Tra fine Ottocento e metà Novecento. È un’ipotesi Crocifisso da appendere Metallo color argento, figura fissata con tre perni INRI crocifisso religioso teschio Crocifisso a trifoglio con teschio Crocifisso a trifoglio"
  },
  {
   "id": "crocifisso-a-tubo-con-teschio",
   "titolo": "Tubular crucifix with skull",
   "breve": "Tubular crucifix",
   "anno": "hypothesis: 1880-1950",
   "testo": "Smooth arms, a face worn by fingers and a small skull in relief.",
   "immagine": "img/oggetti/crocifisso-tubo-teschio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/crocifisso-tubo-teschio-ritaglio.webp",
   "formaRitaglio": 0.535,
   "azione": "Read the entry",
   "link": "schede/crocifisso-a-tubo-con-teschio.html",
   "tag": [
    "crucifix",
    "religious",
    "skull"
   ],
   "cerca": "Tra fine Ottocento e metà Novecento. È un’ipotesi Crocifisso da appendere o da portare Metallo argentato, consumato INRI crocifisso religioso teschio Crocifisso a tubo con teschio Crocifisso a tubo"
  },
  {
   "id": "crocifisso-in-rame-sbalzato",
   "titolo": "Embossed copper crucifix",
   "breve": "Copper crucifix",
   "anno": "hypothesis: 1960-1980",
   "testo": "A hand-beaten sheet of metal, its edges curled like a piece of paper.",
   "immagine": "img/oggetti/crocifisso-rame-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/crocifisso-rame-ritaglio.webp",
   "formaRitaglio": 0.558,
   "azione": "Read the entry",
   "link": "schede/crocifisso-in-rame-sbalzato.html",
   "altro": "img/oggetti/crocifisso-rame-retro.webp",
   "ritaglioAltro": "img/oggetti/crocifisso-rame-ritaglio-retro.webp",
   "tag": [
    "crucifix",
    "religious",
    "copper"
   ],
   "cerca": "Seconda metà del Novecento. È un’ipotesi, dallo stile Pannello da parete, lavorato a mano Lamina di rame Un segno in basso, forse una firma, che non riusciamo a leggere crocifisso religioso rame Crocifisso in rame sbalzato Crocifisso in rame"
  },
  {
   "id": "specchio-ceramica-caltagirone",
   "titolo": "Caltagirone ceramic mirror",
   "breve": "Caltagirone mirror",
   "anno": "hypothesis: after 1950",
   "testo": "A Sicilian ceramic frame, with a signature still to be deciphered.",
   "immagine": "img/oggetti/specchio-caltagirone-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/specchio-caltagirone-ritaglio.webp",
   "formaRitaglio": 0.746,
   "azione": "Read the entry",
   "link": "schede/specchio-ceramica-caltagirone.html",
   "tag": [
    "mirror",
    "ceramics",
    "home",
    "sicily"
   ],
   "cerca": "Seconda metà del Novecento. È un’ipotesi Specchio da parete con cornice in ceramica Ceramica smaltata e dipinta Una firma a mano, forse Verzis o Vercis, e sotto CALTAGIRONE specchio ceramica casa sicilia Specchio in ceramica di Caltagirone Specchio di Caltagirone"
  },
  {
   "id": "locandina-arancia-meccanica",
   "titolo": "“A Clockwork Orange” poster",
   "breve": "A Clockwork Orange",
   "anno": "film from 1971",
   "testo": "A cinema poster with the blank space for show times, never filled in.",
   "immagine": "img/oggetti/locandina-arancia-meccanica-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/locandina-arancia-meccanica-ritaglio.webp",
   "formaRitaglio": 0.473,
   "azione": "Read the entry",
   "link": "schede/locandina-arancia-meccanica.html",
   "tag": [
    "cinema",
    "paper"
   ],
   "cerca": "Film del 1971. L’anno di stampa della locandina non è verificato Locandina da cinema Carta stampata UN FILM DI STANLEY KUBRICK, ARANCIA MECCANICA. In basso: Rotoedit, WARNER BROS ITALIA SPA, WB 648 carta Locandina di «Arancia meccanica» Arancia meccanica"
  },
  {
   "id": "portachiavi-170-audacia",
   "titolo": "“170 Audacia” key ring",
   "breve": "170 Audacia",
   "anno": "hypothesis: 1988-1990",
   "testo": "A military course key ring, still in its blue pouch.",
   "immagine": "img/oggetti/portachiavi-170-audacia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/portachiavi-170-audacia-ritaglio.webp",
   "formaRitaglio": 0.292,
   "azione": "Read the entry",
   "link": "schede/portachiavi-170-audacia.html",
   "tag": [
    "military",
    "key-ring",
    "1980s"
   ],
   "cerca": "Probabilmente 1988-1990 Portachiavi militare, ricordo di corso Metallo color argento, bustina di plastica blu 170, AUDACIA militare portachiavi anni-ottanta Portachiavi «170 Audacia»"
  },
  {
   "id": "specchio-da-toeletta-con-monogramma",
   "titolo": "Dressing-table mirror with monogram",
   "breve": "Mirror with monogram",
   "anno": "hypothesis: 1880-1920",
   "testo": "A hand mirror with two entwined initials and a glass that no longer reflects well.",
   "immagine": "img/oggetti/specchio-toeletta-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/specchio-toeletta-ritaglio.webp",
   "formaRitaglio": 1.436,
   "azione": "Read the entry",
   "link": "schede/specchio-da-toeletta-con-monogramma.html",
   "tag": [
    "mirror",
    "home"
   ],
   "cerca": "Tra fine Ottocento e primo Novecento. È un’ipotesi Specchio a mano da toeletta Metallo argentato o argento: i punzoni non sono leggibili con certezza Monogramma con le lettere A e D. Due punzoni accanto al vetro specchio casa Specchio da toeletta con monogramma Specchio con monogramma"
  },
  {
   "id": "caraffe-cecoslovacchia",
   "titolo": "Two jugs from Czechoslovakia",
   "breve": "Czechoslovak carafes",
   "anno": "before 1993",
   "testo": "Red and yellow flowers, and on the base the name of a country that no longer exists.",
   "immagine": "img/oggetti/caraffe-cecoslovacchia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/caraffe-cecoslovacchia-ritaglio.webp",
   "formaRitaglio": 1.837,
   "azione": "Read the entry",
   "link": "schede/caraffe-cecoslovacchia.html",
   "altro": "img/oggetti/caraffe-cecoslovacchia-retro.webp",
   "ritaglioAltro": "img/oggetti/caraffe-cecoslovacchia-ritaglio-retro.webp",
   "tag": [
    "ceramics",
    "home",
    "czechoslovakia"
   ],
   "cerca": "Prima del 1993, più probabilmente dopo il 1950. È un’ipotesi Coppia di caraffe da tavola Ceramica smaltata, fiori applicati a decalcomania Sul fondo: CZECHOSLOVAKIA ceramica casa cecoslovacchia Due caraffe dalla Cecoslovacchia Caraffe cecoslovacche"
  },
  {
   "id": "etichetta-baule-vezzani-torino",
   "titolo": "Label from a Vezzani trunk, Turin",
   "breve": "Vezzani suitcases",
   "anno": "hypothesis: 1920-1945",
   "testo": "Red, blue and gold: the label of a suitcase maker opposite Turin station.",
   "immagine": "img/oggetti/etichetta-baule-vezzani-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/etichetta-baule-vezzani-ritaglio.webp",
   "formaRitaglio": 1.31,
   "azione": "Read the entry",
   "link": "schede/etichetta-baule-vezzani-torino.html",
   "tag": [
    "paper",
    "travel",
    "turin"
   ],
   "cerca": "Anni Venti - Quaranta. È un’ipotesi Etichetta di fabbrica all’interno di un baule Etichetta stampata, su fodera a quadretti PRIMARIA VALIGERIA TORINESE, AMEDEO VEZZANI, TORINO, TEL. 47074, PIAZZA CARLO FELICE 5, PIAZZA LAGRANGE 1 carta viaggi torino Etichetta di un baule Vezzani, Torino Valigeria Vezzani"
  },
  {
   "id": "bossoli-e-caricatori-mannlicher",
   "titolo": "Mannlicher cases and clips",
   "breve": "Mannlicher cases",
   "anno": "1915-1918, probable",
   "testo": "Empty cases and Austro-Hungarian clips, from the rifle Italian soldiers called ta-pum.",
   "immagine": "img/oggetti/cartucce-mannlicher-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cartucce-mannlicher-ritaglio.webp",
   "formaRitaglio": 1.635,
   "azione": "Read the entry",
   "link": "schede/bossoli-e-caricatori-mannlicher.html",
   "tag": [
    "great-war",
    "military",
    "austria-hungary"
   ],
   "cerca": "Prima guerra mondiale, probabile Bossoli, proiettili e caricatori austro-ungarici Ferro e ottone, molto ossidati Tacche sul fondello grande-guerra militare austria-ungheria Bossoli e caricatori Mannlicher Bossoli Mannlicher"
  },
  {
   "id": "caricatori-modello-91",
   "titolo": "Model 91 clips",
   "breve": "Model 91 clips",
   "anno": "1915-1918 or later",
   "testo": "An Italian clip with its six empty cases, still in line.",
   "immagine": "img/oggetti/caricatori-91-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/caricatori-91-ritaglio.webp",
   "formaRitaglio": 1.218,
   "azione": "Read the entry",
   "link": "schede/caricatori-modello-91.html",
   "altro": "img/oggetti/caricatori-91-retro.webp",
   "ritaglioAltro": "img/oggetti/caricatori-91-ritaglio-retro.webp",
   "tag": [
    "great-war",
    "military"
   ],
   "cerca": "Prima guerra mondiale o dopo Caricatori con bossoli e proiettili italiani Ottone e ferro ossidati Lettere sul fondello, non ancora lette grande-guerra militare Caricatori del modello 91 Caricatori modello 91"
  },
  {
   "id": "pallette-di-shrapnel",
   "titolo": "Shrapnel balls",
   "breve": "Shrapnel balls",
   "anno": "1915-1918, probable",
   "testo": "The lead and iron balls that were inside the artillery shells of the Great War.",
   "immagine": "img/oggetti/pallette-shrapnel-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/pallette-shrapnel-ritaglio.webp",
   "formaRitaglio": 2.023,
   "azione": "Read the entry",
   "link": "schede/pallette-di-shrapnel.html",
   "tag": [
    "great-war",
    "military",
    "artillery"
   ],
   "cerca": "Prima guerra mondiale, probabile Sfere contenute nei proiettili d’artiglieria Piombo e ferro, dalle foto Nessuna grande-guerra militare artiglieria Pallette di shrapnel Pallette di shrapnel"
  },
  {
   "id": "cappello-alpino-battaglione-reclute-julia",
   "titolo": "Alpine hat of the Julia Recruits Battalion",
   "breve": "Julia Alpine hat",
   "anno": "1955-1962",
   "testo": "The hat of a Julia recruit, with badges from the barracks in Bassano del Grappa.",
   "immagine": "img/oggetti/cappello-alpino-julia-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cappello-alpino-julia-ritaglio.webp",
   "formaRitaglio": 0.769,
   "azione": "Read the entry",
   "link": "schede/cappello-alpino-battaglione-reclute-julia.html",
   "altro": "img/oggetti/cappello-alpino-julia-retro.webp",
   "tag": [
    "military",
    "alpini",
    "bassano-del-grappa",
    "souvenir"
   ],
   "cerca": "1955-1962, dai distintivi Cappello da alpino con distintivi ricordo Feltro, nastro, metallo smaltato Battaglione Addestramento Reclute Julia, Bassano del Grappa. B.A.R. Julia. 8, O là o rompi. Oltre la morte militare ricordo Cappello alpino del Battaglione Reclute Julia Cappello alpino Julia"
  },
  {
   "id": "flacone-in-vetro-ambra",
   "titolo": "Amber glass bottle",
   "breve": "Amber glass bottle",
   "anno": "Early twentieth century, hypothesis",
   "testo": "A small pharmacy bottle, still corked. Inside is a yellow substance with no name.",
   "immagine": "img/oggetti/flacone-vetro-ambra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/flacone-vetro-ambra-ritaglio.webp",
   "formaRitaglio": 0.379,
   "azione": "Read the entry",
   "link": "schede/flacone-in-vetro-ambra.html",
   "altro": "img/oggetti/flacone-vetro-ambra-alto.webp",
   "ritaglioAltro": "img/oggetti/flacone-vetro-ambra-ritaglio-retro.webp",
   "tag": [
    "pharmacy",
    "glass"
   ],
   "cerca": "Fine Ottocento o prima metà del Novecento, ipotesi Flaconcino da farmacia o da laboratorio Vetro ambra con bolle, sughero 10, a rilievo sotto la base farmacia vetro Flacone in vetro ambra Flacone in vetro ambra"
  },
  {
   "id": "medaglia-benedetto-xv-madonna-della-seggiola",
   "titolo": "Medal of Benedict XV with the Madonna della Seggiola",
   "breve": "Benedict XV and the Seggiola",
   "anno": "1914-1922",
   "testo": "The portrait of Benedict XV and, on the back, Raphael’s Madonna della Seggiola.",
   "immagine": "img/oggetti/medaglia-madonna-della-seggiola-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-madonna-della-seggiola-ritaglio.webp",
   "formaRitaglio": 0.902,
   "azione": "Read the entry",
   "link": "schede/medaglia-benedetto-xv-madonna-della-seggiola.html",
   "altro": "img/oggetti/medaglia-madonna-della-seggiola-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-madonna-della-seggiola-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "madonna",
    "popes"
   ],
   "cerca": "1914-1922, gli anni del papa Medaglia di devozione con anello Metallo color argento BENEDICTVS XV PONT MAX medaglia religioso papi Medaglia di Benedetto XV con la Madonna della Seggiola Benedetto XV e la Seggiola"
  },
  {
   "id": "fregio-milizia-universitaria",
   "titolo": "Badge of the University Militia",
   "breve": "University badge",
   "anno": "1924-1943",
   "testo": "The eagle, the book and the musket of the University Militia: the regime among the students.",
   "immagine": "img/oggetti/fregio-milizia-universitaria-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/fregio-milizia-universitaria-ritaglio.webp",
   "formaRitaglio": 1.394,
   "azione": "Read the entry",
   "link": "schede/fregio-milizia-universitaria.html",
   "altro": "img/oggetti/fregio-milizia-universitaria-retro.webp",
   "ritaglioAltro": "img/oggetti/fregio-milizia-universitaria-ritaglio-retro.webp",
   "tag": [
    "military",
    "fascism",
    "badge"
   ],
   "cerca": "1924-1943 Fregio da uniforme, da cucire Metallo argentato, stampato Nessuna militare fascismo distintivo Fregio della Milizia universitaria Fregio universitario"
  },
  {
   "id": "stella-militare-zigrinata",
   "titolo": "Knurled military star",
   "breve": "Knurled star",
   "anno": "1915-1918, probable",
   "testo": "A uniform star with fine lines, fixed with a screw. Perhaps an officer’s.",
   "immagine": "img/oggetti/stella-zigrinata-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/stella-zigrinata-ritaglio.webp",
   "formaRitaglio": 1.068,
   "azione": "Read the entry",
   "link": "schede/stella-militare-zigrinata.html",
   "altro": "img/oggetti/stella-zigrinata-retro.webp",
   "ritaglioAltro": "img/oggetti/stella-zigrinata-ritaglio-retro.webp",
   "tag": [
    "military",
    "great-war",
    "badge"
   ],
   "cerca": "Prima guerra mondiale, probabile Stella da uniforme con vite Metallo color argento Una piccola stella e altri segni sul dado, poco leggibili militare grande-guerra distintivo Stella militare zigrinata Stella zigrinata"
  },
  {
   "id": "distintivo-partito-nazionale-fascista",
   "titolo": "Badge of the National Fascist Party",
   "breve": "PNF badge",
   "anno": "1921-1943",
   "testo": "The enamelled badge that party members wore in their buttonhole.",
   "immagine": "img/oggetti/distintivo-pnf-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/distintivo-pnf-ritaglio.webp",
   "formaRitaglio": 0.627,
   "azione": "Read the entry",
   "link": "schede/distintivo-partito-nazionale-fascista.html",
   "altro": "img/oggetti/distintivo-pnf-retro.webp",
   "ritaglioAltro": "img/oggetti/distintivo-pnf-ritaglio-retro.webp",
   "tag": [
    "fascism",
    "badge"
   ],
   "cerca": "1921-1943 Distintivo da giacca Metallo smaltato, attacco a bottone P N F fascismo distintivo Distintivo del Partito Nazionale Fascista Distintivo del PNF"
  },
  {
   "id": "medaglia-gioventu-cattolica-1918",
   "titolo": "Medal of the Italian Catholic Youth",
   "breve": "Catholic Youth",
   "anno": "1918",
   "testo": "The medal for the fiftieth anniversary of the Italian Catholic Youth, 1868-1918.",
   "immagine": "img/oggetti/medaglia-gioventu-cattolica-1918-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-gioventu-cattolica-1918-ritaglio.webp",
   "formaRitaglio": 0.748,
   "azione": "Read the entry",
   "link": "schede/medaglia-gioventu-cattolica-1918.html",
   "altro": "img/oggetti/medaglia-gioventu-cattolica-1918-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-gioventu-cattolica-1918-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "popes"
   ],
   "cerca": "1918 Medaglia commemorativa con anello Metallo argentato o bronzo scurito BENEDICTVS XV PONT MAX. Dietro: CINQVANTENARIO DELLA GIOVENTV CATTOLICA ITALIANA 1868-1918, P A S medaglia religioso papi Medaglia della Gioventù Cattolica Italiana Gioventù Cattolica"
  },
  {
   "id": "medaglia-anno-santo-1933-1934",
   "titolo": "Medal of the Holy Year 1933-1934",
   "breve": "Holy Year 1933",
   "anno": "1933-1934",
   "testo": "Pius XI and Christ the Redeemer: a souvenir of the extraordinary jubilee of 1933.",
   "immagine": "img/oggetti/medaglia-anno-santo-1933-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/medaglia-anno-santo-1933-ritaglio.webp",
   "formaRitaglio": 0.877,
   "azione": "Read the entry",
   "link": "schede/medaglia-anno-santo-1933-1934.html",
   "altro": "img/oggetti/medaglia-anno-santo-1933-retro.webp",
   "ritaglioAltro": "img/oggetti/medaglia-anno-santo-1933-ritaglio-retro.webp",
   "tag": [
    "medal",
    "religious",
    "popes",
    "1930s"
   ],
   "cerca": "1933-1934 Medaglia ricordo del giubileo, con anello Ottone o bronzo PIO XI P M ROMA ANNO SANTO 1933-1934. Dietro: REDEMPTOR MUNDI medaglia religioso papi anni-trenta Medaglia dell’Anno Santo 1933-1934 Anno Santo 1933"
  },
  {
   "id": "madonna-di-montenero-tascabile",
   "titolo": "Pocket Madonna of Montenero",
   "breve": "Pocket Montenero",
   "anno": "Early twentieth century, hypothesis",
   "testo": "Our Lady of Montenero in an iron case, to carry in a pocket.",
   "immagine": "img/oggetti/madonna-montenero-tascabile-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/madonna-montenero-tascabile-ritaglio.webp",
   "formaRitaglio": 0.45,
   "azione": "Read the entry",
   "link": "schede/madonna-di-montenero-tascabile.html",
   "altro": "img/oggetti/madonna-montenero-tascabile-retro.webp",
   "ritaglioAltro": "img/oggetti/madonna-montenero-tascabile-ritaglio-retro.webp",
   "tag": [
    "religious",
    "madonna",
    "livorno"
   ],
   "cerca": "Prima metà del Novecento, ipotesi Statuina devozionale con custodia Lega metallica chiara, custodia in ferro MONTENERO, sulla base religioso Madonna di Montenero tascabile Montenero tascabile"
  },
  {
   "id": "set-da-toeletta-in-ceramica",
   "titolo": "Painted ceramic dressing-table set",
   "breve": "Toilet set",
   "anno": "Early twentieth century, hypothesis",
   "testo": "Basin, jug and soap dish painted in orange and lilac: the bathroom before the bathroom.",
   "immagine": "img/oggetti/set-toeletta-ceramica-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/set-toeletta-ceramica-ritaglio.webp",
   "formaRitaglio": 1.229,
   "azione": "Read the entry",
   "link": "schede/set-da-toeletta-in-ceramica.html",
   "tag": [
    "ceramics",
    "home"
   ],
   "cerca": "Fine Ottocento o primo Novecento, ipotesi Catino, brocca e portasapone Ceramica dipinta Un marchio, che non abbiamo fotografato ceramica casa Set da toeletta in ceramica dipinta Set da toeletta"
  },
  {
   "id": "spille-barcellona-anni-novanta",
   "titolo": "Barcelona pins, 1990s",
   "breve": "Barcelona pins",
   "anno": "1990s",
   "testo": "Thirty-three players and their coach, Johan Cruyff: Barcelona in the mid-1990s.",
   "immagine": "img/oggetti/spille-barcellona-anni-novanta-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spille-barcellona-anni-novanta-ritaglio.webp",
   "formaRitaglio": 0.826,
   "azione": "Read the entry",
   "link": "schede/spille-barcellona-anni-novanta.html",
   "altro": "img/oggetti/spille-barcellona-anni-novanta-retro.webp",
   "tag": [
    "badge",
    "football",
    "barcelona",
    "1990s"
   ],
   "cerca": "Metà degli anni Novanta Serie di 34 spille con ritratto Metallo e resina Il nome sul cartiglio. Dietro: Sport, Lineva, FCB distintivo calcio barcellona anni-novanta Spille del Barcellona, anni Novanta Spille del Barcellona"
  },
  {
   "id": "bottiglia-in-vetro-ambra",
   "titolo": "Square amber glass bottle",
   "breve": "Amber bottle",
   "anno": "Hypothesis: 1880-1950",
   "testo": "Square, dark and unmarked. It still has its cork.",
   "immagine": "img/oggetti/bottiglia-vetro-ambra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bottiglia-vetro-ambra-ritaglio.webp",
   "formaRitaglio": 0.562,
   "azione": "Read the entry",
   "link": "schede/bottiglia-in-vetro-ambra.html",
   "altro": "img/oggetti/bottiglia-vetro-ambra-base.webp",
   "tag": [
    "glass",
    "home",
    "19th-century"
   ],
   "cerca": "Tra la fine dell’Ottocento e la metà del Novecento. È un’ipotesi Bottiglia con tappo di sughero Vetro color ambra, sughero Nessuna vetro casa ottocento Bottiglia quadrata in vetro ambra Bottiglia ambra"
  },
  {
   "id": "sigillo-per-ceralacca-in-metallo",
   "titolo": "Sealing-wax seal, never engraved",
   "breve": "Blank seal",
   "anno": "Hypothesis: early 20th century",
   "testo": "A sealing-wax seal with a smooth base: the initials were never engraved.",
   "immagine": "img/oggetti/sigillo-ceralacca-metallo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/sigillo-ceralacca-metallo-ritaglio.webp",
   "formaRitaglio": 0.408,
   "azione": "Read the entry",
   "link": "schede/sigillo-per-ceralacca-in-metallo.html",
   "altro": "img/oggetti/sigillo-ceralacca-metallo-base.webp",
   "ritaglioAltro": "img/oggetti/sigillo-ceralacca-metallo-ritaglio-retro.webp",
   "formaGiro": 1.313,
   "tag": [
    "writing",
    "20th-century"
   ],
   "cerca": "Primo Novecento. È un’ipotesi Sigillo da scrivania Metallo color argento. Non ancora analizzato Nessuna. La base è liscia scrittura novecento Sigillo per ceralacca, mai inciso Sigillo mai inciso"
  },
  {
   "id": "timbro-in-legno-e-metallo",
   "titolo": "Wood and metal stamp",
   "breve": "Wooden stamp",
   "anno": "Hypothesis: 1900-1950",
   "testo": "An old stamp with a wooden handle. The text is there, but for now it cannot be read.",
   "immagine": "img/oggetti/timbro-in-legno-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/timbro-in-legno-ritaglio.webp",
   "formaRitaglio": 0.683,
   "azione": "Read the entry",
   "link": "schede/timbro-in-legno-e-metallo.html",
   "altro": "img/oggetti/timbro-in-legno-base.webp",
   "ritaglioAltro": "img/oggetti/timbro-in-legno-ritaglio-retro.webp",
   "tag": [
    "writing",
    "20th-century"
   ],
   "cerca": "Prima metà del Novecento. È un’ipotesi Timbro da ufficio o da bottega Legno tornito e metallo Un testo in rilievo, non ancora letto scrittura novecento Timbro in legno e metallo Timbro in legno"
  },
  {
   "id": "reliquia-anfrosina-berardi",
   "titolo": "Devotional case with a relic of Anfrosina Berardi",
   "breve": "Anfrosina Berardi",
   "anno": "before 2021",
   "testo": "A pocket case dedicated to a girl from Abruzzo who died at twelve in 1933.",
   "immagine": "img/oggetti/reliquia-anfrosina-berardi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/reliquia-anfrosina-berardi-ritaglio.webp",
   "formaRitaglio": 0.677,
   "azione": "Read the entry",
   "link": "schede/reliquia-anfrosina-berardi.html",
   "altro": "img/oggetti/reliquia-anfrosina-berardi-retro.webp",
   "ritaglioAltro": "img/oggetti/reliquia-anfrosina-berardi-ritaglio-retro.webp",
   "tag": [
    "religious",
    "souvenir",
    "20th-century"
   ],
   "cerca": "Prima del 2021, probabilmente secondo Novecento. È un’ipotesi Custodia devozionale con placchetta, reliquia e preghiera Placchetta in metallo, stoffa, carta, custodia rigida SERVA DI DIO ANFROSINA BERARDI. EX INDUMENTIS religioso ricordo novecento Libretto con reliquia di Anfrosina Berardi"
  },
  {
   "id": "tagliacarte-val-gardena-1923",
   "titolo": "Paper knife from Val Gardena",
   "breve": "1923 paper knife",
   "anno": "1923",
   "testo": "Carved in Val Gardena, with place, dates and signature in pen on the back.",
   "immagine": "img/oggetti/tagliacarte-val-gardena-1923-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tagliacarte-val-gardena-1923-ritaglio.webp",
   "formaRitaglio": 0.256,
   "azione": "Read the entry",
   "link": "schede/tagliacarte-val-gardena-1923.html",
   "altro": "img/oggetti/tagliacarte-val-gardena-1923-retro.webp",
   "ritaglioAltro": "img/oggetti/tagliacarte-val-gardena-1923-ritaglio-retro.webp",
   "tag": [
    "writing",
    "1920s",
    "souvenir"
   ],
   "cerca": "Agosto 1923, scritto sull’oggetto Tagliacarte intagliato a mano, ricordo di un soggiorno Legno, in parte dipinto Dietro: G.E.C.V. Selva Val Gardena Trentino 16-31.VIII.1923, e una firma scrittura anni-venti ricordo Tagliacarte dalla Val Gardena Tagliacarte 1923"
  },
  {
   "id": "busto-di-nefertiti-in-pietra",
   "titolo": "Stone bust of Nefertiti",
   "breve": "Nefertiti",
   "anno": "Hypothesis: 1950-2000",
   "testo": "A travel souvenir in veined stone, a copy of the bust found in Egypt in 1912.",
   "immagine": "img/oggetti/busto-nefertiti-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/busto-nefertiti-ritaglio.webp",
   "formaRitaglio": 0.617,
   "azione": "Read the entry",
   "link": "schede/busto-di-nefertiti-in-pietra.html",
   "altro": "img/oggetti/busto-nefertiti-retro.webp",
   "ritaglioAltro": "img/oggetti/busto-nefertiti-ritaglio-retro.webp",
   "tag": [
    "stone",
    "souvenir",
    "20th-century"
   ],
   "cerca": "Secondo Novecento. È un’ipotesi Souvenir, scultura da tavolo Pietra chiara venata, forse alabastro Nessuna pietra ricordo novecento Busto di Nefertiti in pietra"
  },
  {
   "id": "teschio-decorativo",
   "titolo": "Decorative skull",
   "breve": "Skull",
   "anno": "20th century, hypothesis",
   "testo": "A reproduction with a flat base and sutures engraved one by one.",
   "immagine": "img/oggetti/teschio-decorativo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/teschio-decorativo-ritaglio.webp",
   "formaRitaglio": 0.617,
   "azione": "Read the entry",
   "link": "schede/teschio-decorativo.html",
   "altro": "img/oggetti/teschio-decorativo-lato.webp",
   "ritaglioAltro": "img/oggetti/teschio-decorativo-ritaglio-retro.webp",
   "tag": [
    "skull",
    "home",
    "20th-century"
   ],
   "cerca": "Novecento. È un’ipotesi Oggetto decorativo a forma di teschio Forse resina. Non ancora analizzata Nessuna teschio casa novecento Teschio decorativo Teschio"
  },
  {
   "id": "cucchiaio-con-manico-in-argento",
   "titolo": "Serving spoon with ornate handle",
   "breve": "Ornate spoon",
   "anno": "Hypothesis: 1880-1920",
   "testo": "Scrolls, leaves and a medallion with no initials. The hallmark looks like the one for silver.",
   "immagine": "img/oggetti/cucchiaio-manico-argento-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cucchiaio-manico-argento-ritaglio.webp",
   "formaRitaglio": 0.296,
   "azione": "Read the entry",
   "link": "schede/cucchiaio-con-manico-in-argento.html",
   "altro": "img/oggetti/cucchiaio-manico-argento-retro.webp",
   "ritaglioAltro": "img/oggetti/cucchiaio-manico-argento-ritaglio-retro.webp",
   "tag": [
    "home",
    "20th-century"
   ],
   "cerca": "Tra la fine dell’Ottocento e i primi del Novecento. È un’ipotesi Cucchiaio da portata Manico in metallo, forse argento. Paletta forse in corno Un piccolo punzone sul manico, sembra 800 casa novecento Cucchiaio da servizio con manico lavorato Cucchiaio lavorato"
  },
  {
   "id": "vaso-a-tripode-con-figure-classiche",
   "titolo": "Tripod vase with classical figures",
   "breve": "Tripod vase",
   "anno": "20th century, hypothesis",
   "testo": "A procession of musicians and dancers runs around a vase on three feet.",
   "immagine": "img/oggetti/vaso-figure-classiche-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/vaso-figure-classiche-ritaglio.webp",
   "formaRitaglio": 0.488,
   "azione": "Read the entry",
   "link": "schede/vaso-a-tripode-con-figure-classiche.html",
   "altro": "img/oggetti/vaso-figure-classiche-retro.webp",
   "ritaglioAltro": "img/oggetti/vaso-figure-classiche-ritaglio-retro.webp",
   "tag": [
    "home",
    "20th-century"
   ],
   "cerca": "Novecento. È un’ipotesi Vaso ornamentale su tre piedi Forse resina color terracotta. Non ancora analizzata Nessuna trovata casa novecento Vaso a tripode con figure classiche Vaso a tripode"
  }
 ],
 "orologi-gioielli": [
  {
   "id": "seiko-6139-6002-pogue",
   "titolo": "Seiko 6139-6002, the “Pogue”",
   "breve": "Seiko “Pogue”",
   "anno": "1971",
   "testo": "Yellow dial, blue and red bezel. The same model William Pogue took into space in 1973.",
   "immagine": "img/oggetti/seiko-6139-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/seiko-6139-ritaglio.webp",
   "formaRitaglio": 0.492,
   "azione": "Read the entry",
   "link": "schede/seiko-6139-6002-pogue.html",
   "altro": "img/oggetti/seiko-6139-retro.webp",
   "ritaglioAltro": "img/oggetti/seiko-6139-ritaglio-retro.webp",
   "tag": [
    "watch",
    "seiko",
    "chronograph",
    "automatic",
    "1970s"
   ],
   "cerca": "Luglio 1971, secondo il numero di serie Cronografo automatico da polso, con giorno e data Acciaio, scritto sul fondello SEIKO CHRONOGRAPH AUTOMATIC - WATER 70m RESIST. Dietro: 6139-6002 orologio cronografo automatico anni-settanta Seiko 6139-6002, il «Pogue» Seiko «Pogue»"
  },
  {
   "id": "seiko-2205-0280",
   "titolo": "Seiko 2205-0280 Hi-Beat",
   "breve": "Seiko Sealion",
   "anno": "1972",
   "testo": "Grey-blue dial, raised date window and a sea lion engraved on the case back.",
   "immagine": "img/oggetti/seiko-2205-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/seiko-2205-ritaglio.webp",
   "formaRitaglio": 0.594,
   "azione": "Read the entry",
   "link": "schede/seiko-2205-0280.html",
   "altro": "img/oggetti/seiko-2205-retro.webp",
   "ritaglioAltro": "img/oggetti/seiko-2205-ritaglio-retro.webp",
   "tag": [
    "watch",
    "seiko",
    "automatic",
    "1970s"
   ],
   "cerca": "Maggio 1972, secondo il numero di serie Orologio automatico da polso con data, probabilmente da donna Acciaio, scritto sul fondello SEIKO AUTOMATIC - 17 JEWELS HI-BEAT. Dietro: SEALION LD-330 - 2205-0280 orologio automatico anni-settanta"
  },
  {
   "id": "seiko-a939-5000",
   "titolo": "Seiko A939-5000 Alarm Chronograph",
   "breve": "Seiko digital",
   "anno": "1981",
   "testo": "Alarm, stopwatch and timer in an eight-sided case. On the clasp, by hand, the date of its last battery.",
   "immagine": "img/oggetti/seiko-a939-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/seiko-a939-ritaglio.webp",
   "formaRitaglio": 0.525,
   "azione": "Read the entry",
   "link": "schede/seiko-a939-5000.html",
   "altro": "img/oggetti/seiko-a939-retro.webp",
   "ritaglioAltro": "img/oggetti/seiko-a939-ritaglio-retro.webp",
   "tag": [
    "watch",
    "seiko",
    "digital",
    "chronograph",
    "1980s"
   ],
   "cerca": "Dicembre 1981, secondo il numero di serie Orologio digitale al quarzo con display LCD Acciaio, scritto sul fondello SEIKO ALARM - CHRONOGRAPH. Dietro: A939-5000, numero di serie 1D1792. Sulla chiusura, a mano: Pila 02.90 orologio digitale cronografo anni-ottanta Seiko digitale"
  },
  {
   "id": "citizen-automatic-1977",
   "titolo": "Citizen Automatic 21 Jewels",
   "breve": "Citizen Automatic",
   "anno": "1977",
   "testo": "Midnight blue dial and 21 jewels. The number on the case back tells the month it was born: October 1977.",
   "immagine": "img/oggetti/citizen-automatic-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/citizen-automatic-ritaglio.webp",
   "formaRitaglio": 0.379,
   "azione": "Read the entry",
   "link": "schede/citizen-automatic-1977.html",
   "altro": "img/oggetti/citizen-automatic-retro.webp",
   "ritaglioAltro": "img/oggetti/citizen-automatic-ritaglio-retro.webp",
   "tag": [
    "watch",
    "citizen",
    "automatic",
    "1970s"
   ],
   "cerca": "Ottobre 1977, secondo il numero di serie Orologio automatico da polso con data, probabilmente da donna Acciaio, scritto sul fondello CITIZEN AUTOMATIC - 21 JEWELS. Dietro: CITIZEN WATCH CO. - 4-169131 SMK - 7102446 - 74-4255 - JAPAN orologio automatico anni-settanta"
  },
  {
   "id": "bremoka-paracadutisti",
   "titolo": "Bremoka, imitation of a Soviet watch",
   "breve": "Bremoka",
   "anno": "hypothesis: 1980s",
   "testo": "It looks like a Soviet paratroopers’ watch. Turn it over and it says Made in China.",
   "immagine": "img/oggetti/bremoka-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bremoka-ritaglio.webp",
   "formaRitaglio": 0.627,
   "azione": "Read the entry",
   "link": "schede/bremoka-paracadutisti.html",
   "altro": "img/oggetti/bremoka-retro.webp",
   "ritaglioAltro": "img/oggetti/bremoka-ritaglio-retro.webp",
   "tag": [
    "watch",
    "military",
    "1980s"
   ],
   "cerca": "Dagli anni Ottanta in poi. È un’ipotesi Orologio da polso, 17 rubini, probabilmente a carica manuale Metallo color acciaio, cinturino bordeaux BREMOKA, scritto con una sigma al posto della E - 17 JEWELS. Dietro: adesivo «Made in China» orologio militare anni-ottanta Bremoka, imitazione di un orologio sovietico"
  },
  {
   "id": "casio-ltp-1281",
   "titolo": "Casio LTP-1281",
   "breve": "Ladies’ Casio",
   "anno": "hypothesis: after 2000",
   "testo": "Tonneau case, two numerals and hands. The youngest of the archive’s watches.",
   "immagine": "img/oggetti/casio-ltp-1281-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/casio-ltp-1281-ritaglio.webp",
   "formaRitaglio": 0.388,
   "azione": "Read the entry",
   "link": "schede/casio-ltp-1281.html",
   "altro": "img/oggetti/casio-ltp-1281-retro.webp",
   "ritaglioAltro": "img/oggetti/casio-ltp-1281-ritaglio-retro.webp",
   "tag": [
    "watch",
    "casio",
    "quartz",
    "ladies"
   ],
   "cerca": "Recente, probabilmente dopo il 2000. È un’ipotesi Orologio al quarzo da donna Fondello in acciaio, scritto sul retro. Cassa in metallo cromato, probabilmente CASIO QUARTZ - WATER RESIST. Dietro: LTP-1281P - 1330 - JAPAN MOV’T - CASED IN CHINA orologio quarzo da-donna Casio da donna"
  },
  {
   "id": "vetta-17-rubis",
   "titolo": "Vetta 17 Rubis",
   "breve": "Vetta 17 Rubis",
   "anno": "hypothesis: 1950-1965",
   "testo": "Light dial with small seconds. Swiss by manufacture, Italian by name.",
   "immagine": "img/oggetti/vetta-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/vetta-ritaglio.webp",
   "formaRitaglio": 0.877,
   "azione": "Read the entry",
   "link": "schede/vetta-17-rubis.html",
   "altro": "img/oggetti/vetta-retro.webp",
   "ritaglioAltro": "img/oggetti/vetta-ritaglio-retro.webp",
   "tag": [
    "watch",
    "vetta",
    "hand-wound",
    "1950s"
   ],
   "cerca": "Anni Cinquanta o Sessanta. È un’ipotesi Orologio da polso a carica manuale Metallo color acciaio, finitura consumata sul bordo Vetta - 17 RUBIS - SWISS MADE. Dietro: SWISS MADE - 4812 orologio carica-manuale anni-cinquanta"
  },
  {
   "id": "tissot-carica-manuale",
   "titolo": "Tissot wristwatch, gold colour",
   "breve": "Gold-coloured Tissot",
   "anno": "hypothesis: 1960s",
   "testo": "Silvered dial and slim gold-coloured case. On the back is the number of the key that opens it.",
   "immagine": "img/oggetti/tissot-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/tissot-ritaglio.webp",
   "formaRitaglio": 0.933,
   "azione": "Read the entry",
   "link": "schede/tissot-carica-manuale.html",
   "altro": "img/oggetti/tissot-retro.webp",
   "tag": [
    "watch",
    "tissot",
    "hand-wound",
    "1960s"
   ],
   "cerca": "Anni Sessanta. È un’ipotesi Orologio da polso, probabilmente a carica manuale Oro, secondo una scheda di vendita trovata in rete con gli stessi numeri del fondello. Il punzone non si vede nelle foto TISSOT. Dietro: USE KEY N° 315T orologio carica-manuale anni-sessanta Tissot da polso, color oro Tissot dorato"
  },
  {
   "id": "yema-quartz-digitale",
   "titolo": "Yema Quartz digital",
   "breve": "Yema digital",
   "anno": "Hypothesis: 1975-1990",
   "testo": "A French digital watch with the days of the week in Italian.",
   "immagine": "img/oggetti/yema-digitale-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/yema-digitale-ritaglio.webp",
   "formaRitaglio": 0.36,
   "azione": "Read the entry",
   "link": "schede/yema-quartz-digitale.html",
   "tag": [
    "watch",
    "digital",
    "quartz",
    "france"
   ],
   "cerca": "Fine anni Settanta o anni Ottanta. È un’ipotesi Orologio digitale da polso Acciaio e metallo dorato consumato YEMA, HR MN S/D, DO LU MA ME GI VE SA, QUARTZ orologio digitale quarzo francia Yema Quartz digitale Yema digitale"
  },
  {
   "id": "swatch-sole-mio-gm124",
   "titolo": "Swatch “Sole Mio”",
   "breve": "Swatch “Sole Mio”",
   "anno": "1994",
   "testo": "The Bay of Naples on a Swiss watch. The view continues on the strap.",
   "immagine": "img/oggetti/swatch-o-sole-mio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/swatch-o-sole-mio-ritaglio.webp",
   "formaRitaglio": 0.617,
   "azione": "Read the entry",
   "link": "schede/swatch-sole-mio-gm124.html",
   "tag": [
    "watch",
    "swatch",
    "quartz",
    "1990s"
   ],
   "cerca": "1994, secondo i collezionisti Orologio al quarzo da polso Plastica trasparente verde SWATCH orologio quarzo anni-novanta Swatch «Sole Mio» Swatch «Sole Mio»"
  },
  {
   "id": "swatch-irony-in-acciaio",
   "titolo": "Swatch Irony in steel",
   "breve": "Swatch Irony",
   "anno": "Hypothesis: from 1993",
   "testo": "An all-steel Swatch, with a play on words in its name.",
   "immagine": "img/oggetti/swatch-irony-acciaio-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/swatch-irony-acciaio-ritaglio.webp",
   "formaRitaglio": 0.35,
   "azione": "Read the entry",
   "link": "schede/swatch-irony-in-acciaio.html",
   "altro": "img/oggetti/swatch-irony-acciaio-retro.webp",
   "tag": [
    "watch",
    "swatch",
    "quartz",
    "1990s"
   ],
   "cerca": "Dagli anni Novanta in poi. È un’ipotesi Orologio al quarzo da polso Acciaio Dietro: STAINLESS STEEL, PATENTED WATERRESISTANT, SWISS MADE orologio quarzo anni-novanta Swatch Irony in acciaio"
  },
  {
   "id": "odien-con-datario",
   "titolo": "Odien with date",
   "breve": "Odien",
   "anno": "Hypothesis: 1970s",
   "testo": "A watch with an unknown name and the date stopped on the 30th.",
   "immagine": "img/oggetti/odien-con-datario-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/odien-con-datario-ritaglio.webp",
   "formaRitaglio": 0.381,
   "azione": "Read the entry",
   "link": "schede/odien-con-datario.html",
   "tag": [
    "watch",
    "1970s"
   ],
   "cerca": "Anni Settanta. È un’ipotesi Orologio da polso con la data Metallo color acciaio ODIEN, ANTICHOC orologio anni-settanta Odien con datario"
  },
  {
   "id": "veglia-swiss-appella",
   "titolo": "Veglia Swiss Appella, small alarm clock",
   "breve": "Veglia alarm clock",
   "anno": "from the 1960s",
   "testo": "A small Swiss alarm clock with hands that glowed in the dark.",
   "immagine": "img/oggetti/veglia-appella-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/veglia-appella-ritaglio.webp",
   "formaRitaglio": 1.014,
   "azione": "Read the entry",
   "link": "schede/veglia-swiss-appella.html",
   "altro": "img/oggetti/veglia-appella-retro.webp",
   "ritaglioAltro": "img/oggetti/veglia-appella-ritaglio-retro.webp",
   "tag": [
    "alarm-clock",
    "1960s",
    "hand-wound"
   ],
   "cerca": "Dagli anni Sessanta in poi, per la scritta T SWISS T Piccola sveglia meccanica, da tavolo o da viaggio, senza custodia Metallo color ottone VEGLIA SWISS - APPELLA 7R - T SWISS T. Dietro: SWISS sveglia anni-sessanta carica-manuale Veglia Swiss Appella, piccola sveglia Sveglia Veglia"
  },
  {
   "id": "bracciale-ricordo-di-guerra",
   "titolo": "“Ricordo di guerra” bracelet",
   "breve": "War souvenir",
   "anno": "1915-1918",
   "testo": "A belt-shaped bracelet with the words “Ricordo di guerra”, war souvenir, engraved by hand.",
   "immagine": "img/oggetti/bracciale-ricordo-di-guerra-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bracciale-ricordo-di-guerra-ritaglio.webp",
   "formaRitaglio": 1.383,
   "azione": "Read the entry",
   "link": "schede/bracciale-ricordo-di-guerra.html",
   "altro": "img/oggetti/bracciale-ricordo-di-guerra-lato.webp",
   "ritaglioAltro": "img/oggetti/bracciale-ricordo-di-guerra-ritaglio-retro.webp",
   "tag": [
    "bracelet",
    "jewellery",
    "great-war",
    "souvenir"
   ],
   "cerca": "Prima guerra mondiale Bracciale rigido a forma di cintura Ottone o bronzo RICORDO DI GUERRA bracciale gioiello grande-guerra ricordo Bracciale «Ricordo di guerra» Ricordo di guerra"
  },
  {
   "id": "anello-in-ottone",
   "titolo": "Brass ring",
   "breve": "Brass ring",
   "anno": "1915-1918, hypothesis",
   "testo": "A wide ring hand-cut from brass, perhaps by a soldier.",
   "immagine": "img/oggetti/anello-in-ottone-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/anello-in-ottone-ritaglio.webp",
   "formaRitaglio": 1.097,
   "azione": "Read the entry",
   "link": "schede/anello-in-ottone.html",
   "altro": "img/oggetti/anello-in-ottone-lato.webp",
   "ritaglioAltro": "img/oggetti/anello-in-ottone-ritaglio-retro.webp",
   "tag": [
    "ring",
    "jewellery",
    "great-war"
   ],
   "cerca": "Prima guerra mondiale, ipotesi Anello a fascia Ottone Nessuna anello gioiello grande-guerra Anello in ottone Anello in ottone"
  },
  {
   "id": "cornetto-portafortuna",
   "titolo": "Lucky horn",
   "breve": "Lucky horn",
   "anno": "Early twentieth century, hypothesis",
   "testo": "A horn-shaped pendant, the most Italian amulet there is.",
   "immagine": "img/oggetti/cornetto-portafortuna-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/cornetto-portafortuna-ritaglio.webp",
   "formaRitaglio": 1.933,
   "azione": "Read the entry",
   "link": "schede/cornetto-portafortuna.html",
   "altro": "img/oggetti/cornetto-portafortuna-lato.webp",
   "ritaglioAltro": "img/oggetti/cornetto-portafortuna-ritaglio-retro.webp",
   "tag": [
    "pendant",
    "jewellery",
    "charm"
   ],
   "cerca": "Prima metà del Novecento, ipotesi Ciondolo portafortuna a forma di corno Materiale chiaro da identificare, anellino in metallo Nessuna ciondolo gioiello amuleto Cornetto portafortuna Cornetto portafortuna"
  },
  {
   "id": "bracciale-strass",
   "titolo": "Three-strand rhinestone bracelet",
   "breve": "Rhinestone bracelet",
   "anno": "hypothesis: 1920-1950",
   "testo": "Three strands of stones imitating diamonds. An evening jewel, perhaps repaired more than once.",
   "immagine": "img/oggetti/bracciale-strass-intero.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/bracciale-strass-ritaglio.webp",
   "formaRitaglio": 0.652,
   "azione": "Read the entry",
   "link": "schede/bracciale-strass.html",
   "tag": [
    "bracelet",
    "jewellery",
    "rhinestones",
    "ladies"
   ],
   "cerca": "Dagli anni Venti ai Cinquanta del Novecento. È un’ipotesi Bracciale da sera, bigiotteria Pietre trasparenti, che dalle foto sembrano strass, montate su metallo Nessuna trovata finora bracciale gioiello strass da-donna Bracciale a tre fili di strass Bracciale di strass"
  }
 ],
 "spille-giocattoli": [
  {
   "id": "olivia-pieghevole-bronco",
   "titolo": "Bendable Olive Oyl",
   "breve": "Olive Oyl",
   "anno": "About 1978",
   "testo": "Popeye’s girlfriend in a bendable version. The maker’s mark is under her shoes.",
   "immagine": "img/oggetti/olivia-pieghevole-bronco-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/olivia-pieghevole-bronco-ritaglio.webp",
   "formaRitaglio": 0.3,
   "azione": "Read the entry",
   "link": "schede/olivia-pieghevole-bronco.html",
   "altro": "img/oggetti/olivia-pieghevole-bronco-retro.webp",
   "tag": [
    "toy",
    "comics",
    "1970s"
   ],
   "cerca": "1978 circa Pupazzo pieghevole Gomma o plastica morbida, con un’anima flessibile Sotto le scarpe: BRONCO CD e © BY K.F.S. giocattolo fumetti anni-settanta Olivia pieghevole Olivia"
  },
  {
   "id": "spilla-mondiali-usa-94",
   "titolo": "USA ’94 World Cup pin",
   "breve": "USA ’94 World Cup",
   "anno": "1991-1994",
   "testo": "The official pin of the World Cup Italy lost on penalties. The date on the back is not that of the tournament.",
   "immagine": "img/oggetti/spilla-usa-94-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-usa-94-ritaglio.webp",
   "formaRitaglio": 0.671,
   "azione": "Read the entry",
   "link": "schede/spilla-mondiali-usa-94.html",
   "altro": "img/oggetti/spilla-usa-94-retro.webp",
   "ritaglioAltro": "img/oggetti/spilla-usa-94-ritaglio-retro.webp",
   "tag": [
    "pin",
    "football",
    "1990s"
   ],
   "cerca": "Tra il 1991 e il 1994 Spilla ufficiale dei Mondiali di calcio Metallo dorato e smalto Davanti: WorldCup USA94. Dietro: © 1991 WC’94/ISL spilla calcio anni-novanta Spilla dei Mondiali USA ’94 Mondiali USA ’94"
  },
  {
   "id": "spilla-burghy",
   "titolo": "Burghy badge",
   "breve": "Burghy",
   "anno": "1981-1996",
   "testo": "A souvenir of the San Babila burger bar, meeting place of the paninari.",
   "immagine": "img/oggetti/spilla-burghy-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-burghy-ritaglio.webp",
   "formaRitaglio": 0.973,
   "azione": "Read the entry",
   "link": "schede/spilla-burghy.html",
   "tag": [
    "pin",
    "advertising",
    "milan",
    "1980s"
   ],
   "cerca": "Tra il 1981 e il 1996 Spilla pubblicitaria rotonda Metallo e plastica BURGHY spilla pubblicita milano anni-ottanta Spilla Burghy"
  },
  {
   "id": "spilla-ananas-fresh",
   "titolo": "“Fresh” pineapple brooch",
   "breve": "“Fresh” pineapple",
   "anno": "Hypothesis: 1980-2000",
   "testo": "A light blue pineapple with the word “fresh”. No maker, plenty of good humour.",
   "immagine": "img/oggetti/spilla-ananas-fresh-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-ananas-fresh-ritaglio.webp",
   "formaRitaglio": 0.929,
   "azione": "Read the entry",
   "link": "schede/spilla-ananas-fresh.html",
   "altro": "img/oggetti/spilla-ananas-fresh-retro.webp",
   "ritaglioAltro": "img/oggetti/spilla-ananas-fresh-ritaglio-retro.webp",
   "tag": [
    "pin",
    "1980s"
   ],
   "cerca": "Anni Ottanta o Novanta. È un’ipotesi Spilla da vestito Plastica smaltata, spilla in metallo FRESH spilla anni-ottanta Spilla «Fresh» con l’ananas Ananas «Fresh»"
  },
  {
   "id": "distintivo-cortina-scoiattolo",
   "titolo": "Cortina badge",
   "breve": "Cortina squirrel",
   "anno": "before 1995",
   "testo": "The red squirrel of Cortina, signed by the Milan firm that makes the World Cup.",
   "immagine": "img/oggetti/distintivo-cortina-scoiattolo-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/distintivo-cortina-scoiattolo-ritaglio.webp",
   "formaRitaglio": 0.894,
   "azione": "Read the entry",
   "link": "schede/distintivo-cortina-scoiattolo.html",
   "altro": "img/oggetti/distintivo-cortina-scoiattolo-retro.webp",
   "ritaglioAltro": "img/oggetti/distintivo-cortina-scoiattolo-ritaglio-retro.webp",
   "tag": [
    "badge",
    "mountain",
    "cortina"
   ],
   "cerca": "Prima del 1995 Distintivo turistico Metallo dorato e smalto Davanti: CORTINA. Dietro: BERTONI MILANO distintivo montagna Distintivo di Cortina Scoiattolo di Cortina"
  },
  {
   "id": "spilla-csc-charleroi",
   "titolo": "CSC trade union pin, Charleroi",
   "breve": "CSC trade union",
   "anno": "Hypothesis: 1980-2000",
   "testo": "The pin of a Belgian trade union, shaped like a map. How it got here we do not know.",
   "immagine": "img/oggetti/spilla-csc-charleroi-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-csc-charleroi-ritaglio.webp",
   "formaRitaglio": 0.925,
   "azione": "Read the entry",
   "link": "schede/spilla-csc-charleroi.html",
   "altro": "img/oggetti/spilla-csc-charleroi-retro.webp",
   "ritaglioAltro": "img/oggetti/spilla-csc-charleroi-ritaglio-retro.webp",
   "formaGiro": 1.436,
   "tag": [
    "pin",
    "politics",
    "belgium"
   ],
   "cerca": "Anni Ottanta o Novanta. È un’ipotesi Spilla di un sindacato belga Metallo e smalto CSC, CHARLEROI SAMBRE ET MEUSE - THUIN spilla politica belgio Spilla del sindacato CSC di Charleroi Sindacato CSC"
  },
  {
   "id": "spilla-polonia-aquila",
   "titolo": "Pin of Poland",
   "breve": "Polish eagle",
   "anno": "Hypothesis: after 1989",
   "testo": "The flag, the eagle and a crown that was banned for over forty years.",
   "immagine": "img/oggetti/spilla-polonia-aquila-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-polonia-aquila-ritaglio.webp",
   "formaRitaglio": 1.503,
   "azione": "Read the entry",
   "link": "schede/spilla-polonia-aquila.html",
   "tag": [
    "pin",
    "poland"
   ],
   "cerca": "Probabilmente dopo il 1989. È un’ipotesi Spilla con la bandiera polacca Metallo e smalto Nessuna spilla polonia Spilla della Polonia Aquila polacca"
  },
  {
   "id": "spilla-minnie-disney",
   "titolo": "Minnie Mouse pin, on its card",
   "breve": "Minnie Mouse",
   "anno": "Hypothesis: 1980-2000",
   "testo": "Minnie Mouse in trainers, still on the card she was sold on.",
   "immagine": "img/oggetti/spilla-minnie-disney-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/spilla-minnie-disney-ritaglio.webp",
   "formaRitaglio": 1.068,
   "azione": "Read the entry",
   "link": "schede/spilla-minnie-disney.html",
   "tag": [
    "pin",
    "disney",
    "1980s"
   ],
   "cerca": "Anni Ottanta o Novanta. È un’ipotesi Spilla da collezione, mai staccata dal cartoncino Metallo e smalto, cartoncino nero Sul cartoncino: ©Disney spilla anni-ottanta Spilla di Minnie, sul suo cartoncino Minnie"
  },
  {
   "id": "flacone-biancaneve-disney",
   "titolo": "Snow White bottle",
   "breve": "Snow White",
   "anno": "Hypothesis: late 1980s",
   "testo": "A bottle whose head unscrews, with two clues under the base that do not agree.",
   "immagine": "img/oggetti/flacone-biancaneve-disney-fronte.webp",
   "forma": 0.75,
   "ritaglio": "img/oggetti/flacone-biancaneve-disney-ritaglio.webp",
   "formaRitaglio": 0.285,
   "azione": "Read the entry",
   "link": "schede/flacone-biancaneve-disney.html",
   "altro": "img/oggetti/flacone-biancaneve-disney-retro.webp",
   "ritaglioAltro": "img/oggetti/flacone-biancaneve-disney-ritaglio-retro.webp",
   "tag": [
    "toy",
    "disney",
    "1980s"
   ],
   "cerca": "Fine anni Ottanta, forse primi Novanta. È un’ipotesi Flacone a forma di personaggio, forse per bagnoschiuma Plastica Sotto: © Walt Disney Productions, All rights reserved, e il simbolo con il numero 3 giocattolo anni-ottanta Flacone di Biancaneve Biancaneve"
  }
 ],
 "tesi-ricerche": [
  {
   "id": "vicenza-1943-45",
   "titolo": "Vicenza 1943-45: background, historical reasons and consequences of the bombings",
   "breve": "Vicenza",
   "anno": "1943-45",
   "testo": "Luca Ramacciato, degree thesis, 2023/2024. Free download, in Italian.",
   "sopra": "Luca Ramacciato",
   "colore": "blu",
   "azione": "Take me to the thesis",
   "link": "schede/tesi-vicenza-1943-45.html",
   "tag": [
    "vicenza",
    "second-world-war",
    "bombing"
   ],
   "cerca": "Luca Ramacciato seconda-guerra bombardamenti Vicenza 1943-45: antefatti, ragioni storiche e conseguenze dei bombardamenti"
  }
 ]
};
