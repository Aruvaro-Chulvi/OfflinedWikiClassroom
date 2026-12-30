/* WikiAula — Oberflächentexte auf Deutsch (de-DE).
   Gleicher Aufbau wie es.js (das Original):
   ui: Oberfläche · ach: Erfolge · gen: Texte der Aufgabengeneratoren (jeder Kurs ergänzt
   seinen Abschnitt aus i18n/de/<Datei>.js) · words: Zahl in Worten · num: Trennzeichen
   · sym: Rechenzeichen · ordAbbr: 3. · gram: Grammatik für die Generatoren (Genus, Kasus,
   Plural, Artikel, Adjektive, Personennamen).
   Typografie: Dezimalkomma; schmales geschütztes Leerzeichen (U+202F) ab 5 Ziffern (12 500);
   U+00A0 zwischen Zahl und Einheit, auch vor % und €; „…“; Rechtschreibung von 2024.
   Siehe auditoria/wikiaula/traduccion/MOTOR.md, traduccion/de/ENCARGO_DE.md und de/motor_de.md. */
"use strict";
(function () {
const WA = window.WA = window.WA || {};
WA.I18N = WA.I18N || {};

// ── Zahlen in Worten (bis 999 999 999 999) ────────────────────────────────
// Unter einer Million zusammen und klein: zweihundertfünf, eintausenddreihundert, fünfundzwanzigtausend.
// Million und Milliarde sind Substantive: «zwei Millionen dreihunderttausend», «eine Million».
const U = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn",
  "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
const T = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
// one: die Form der 1 am Ende («eins»; «ein» vor «tausend»; «eine» vor «Millionen»)
function below1000(n, one) {
  const c = Math.floor(n / 100), r = n % 100;
  let s = c ? (c === 1 ? "ein" : U[c]) + "hundert" : "";
  if (r === 1) s += one;
  else if (r > 0 && r < 20) s += U[r];
  else if (r) s += (r % 10 ? (r % 10 === 1 ? "ein" : U[r % 10]) + "und" : "") + T[Math.floor(r / 10)];
  return s;
}
function words(n) {
  if (n < 0) return "minus " + words(-n);
  if (n === 0) return U[0];
  const out = [];
  [[1e9, "Milliarde", "Milliarden"], [1e6, "Million", "Millionen"]].forEach(([v, sg, pl]) => {
    const k = Math.floor(n / v) % 1000;
    if (k) out.push(k === 1 ? `eine ${sg}` : `${below1000(k, "eine")} ${pl}`);
  });
  const th = Math.floor(n / 1000) % 1000, r = n % 1000;
  if (th || r) out.push((th ? below1000(th, "ein") + "tausend" : "") + (r ? below1000(r, "eins") : ""));
  return out.join(" ");
}

// ── Einzahl oder Mehrzahl ─────────────────────────────────────────────────
// Nur genau 1 (und als Text ein echter Bruch: «3/4 Stunde») ist Einzahl: 0 Kekse, 0,5 Kekse, 1,5 Stunden, 1 1/2 Stunden.
// n: Zahl oder Text («1», «12 500», «3/4»); fehlt n → Einzahl; "pl" → Mehrzahl
function isOne(n) {
  if (n == null || n === true) return true;
  if (n === "pl") return false;
  if (typeof n === "number") return n === 1;
  const s = String(n).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim();
  const f = /^(\d+)\s*\/\s*(\d+)$/.exec(s);
  return f ? +f[1] <= +f[2] : s === "1";
}
const plural = (n, one, many) => isOne(n) ? one : many;

// ── Substantive: Genus und Formen ─────────────────────────────────────────
// «Wort Genus Plural [Genitiv]», mit «;» getrennt. Genus m, f, n oder p (nur Plural). Plural «-»: nicht zählbar.
// Genitiv «w»: schwaches Maskulinum (den, dem, des Jungen). Fehlt ein Wort → Fehler; dann das Wort hier ergänzen
// oder die Angaben mitgeben: "Wort|f|Wörter"; zusammengesetzt mit Grundwort aus der Liste: "Fußball+Karte".
const NOUNS = `
  Kind n Kinder; Junge m Jungen w; Mädchen n Mädchen; Freund m Freunde; Freundin f Freundinnen; Bruder m Brüder; Schwester f Schwestern;
  Mutter f Mütter; Vater m Väter; Oma f Omas; Opa m Opas Opas; Tante f Tanten; Onkel m Onkel; Mensch m Menschen w; Person f Personen; Frau f Frauen; Mann m Männer;
  Schüler m Schüler; Schülerin f Schülerinnen; Lehrer m Lehrer; Lehrerin f Lehrerinnen; Lehrkraft f Lehrkräfte; Gast m Gäste; Mitglied n Mitglieder; Spieler m Spieler;
  Spielerin f Spielerinnen; Arbeiter m Arbeiter; Arbeiterin f Arbeiterinnen; Einwohner m Einwohner; Einwohnerin f Einwohnerinnen; Zuschauer m Zuschauer; Fahrgast m Fahrgäste;
  Leute p; Eltern p; Geschwister p; Großeltern p; Ferien p; Kosten p; Erwachsene p; Jugendliche p; Klasse f Klassen; Gruppe f Gruppen; Mannschaft f Mannschaften;
  Team n Teams Teams; Verein m Vereine; Familie f Familien; Schule f Schulen; Stimme f Stimmen; Haustier n Haustiere;
  Apfel m Äpfel; Birne f Birnen; Orange f Orangen; Banane f Bananen; Erdbeere f Erdbeeren; Kirsche f Kirschen; Tomate f Tomaten; Kartoffel f Kartoffeln; Karotte f Karotten;
  Zitrone f Zitronen; Pflaume f Pflaumen; Melone f Melonen; Traube f Trauben; Nuss f Nüsse; Kichererbse f Kichererbsen; Erbse f Erbsen; Bohne f Bohnen; Nudel f Nudeln; Obst n -;
  Ei n Eier Eies; Brot n Brote; Brötchen n Brötchen; Keks m Kekse; Bonbon n Bonbons Bonbons; Kuchen m Kuchen; Torte f Torten; Muffin m Muffins Muffins; Pizza f Pizzen; Kaugummi m Kaugummis Kaugummis;
  Schokolade f Schokoladen; Eis n -; Eiskugel f Eiskugeln; Joghurt m Joghurts Joghurts; Saft m Säfte; Milch f -; Wasser n -; Mehl n -; Zucker m -; Salz n Salze; Reis m -; Öl n Öle;
  Käse m -; Getränk n Getränke; Nachtisch m Nachtische; Zutat f Zutaten; Riegel m Riegel; Süßigkeit f Süßigkeiten; Milchshake m Milchshakes Milchshakes;
  Murmel f Murmeln; Sticker m Sticker; Aufkleber m Aufkleber; Sammelkarte f Sammelkarten; Karte f Karten; Ball m Bälle; Puppe f Puppen; Spielzeugauto n Spielzeugautos Spielzeugautos;
  Luftballon m Luftballons Luftballons; Ballon m Ballons Ballons; Spiel n Spiele; Spielzeug n Spielzeuge; Würfel m Würfel; Baustein m Bausteine; Perle f Perlen; Kugel f Kugeln; Münze f Münzen; Geldschein m Geldscheine; Schein m Scheine;
  Briefmarke f Briefmarken; Geschenk n Geschenke; Kreisel m Kreisel; Drachen m Drachen; Puzzle n Puzzles Puzzles; Teil n Teile; Los n Lose; Chip m Chips Chips;
  Bleistift m Bleistifte; Buntstift m Buntstifte; Filzstift m Filzstifte; Kugelschreiber m Kugelschreiber; Stift m Stifte; Radiergummi m Radiergummis Radiergummis; Lineal n Lineale; Schere f Scheren;
  Heft n Hefte; Buch n Bücher; Block m Blöcke; Blatt n Blätter; Seite f Seiten; Zeitschrift f Zeitschriften; Geschichte f Geschichten; Mäppchen n Mäppchen; Rucksack m Rucksäcke; Schultasche f Schultaschen; Klebestift m Klebestifte;
  Foto n Fotos Fotos; Bild n Bilder; Plakat n Plakate; Brief m Briefe; Umschlag m Umschläge; Ordner m Ordner; Drucker m Drucker; Computer m Computer; Handy n Handys Handys; Radio n Radios Radios;
  Schachtel f Schachteln; Kiste f Kisten; Karton m Kartons Kartons; Packung f Packungen; Paket n Pakete; Päckchen n Päckchen; Tüte f Tüten; Beutel m Beutel; Sack m Säcke; Korb m Körbe; Dose f Dosen; Glas n Gläser; Flasche f Flaschen; Kanne f Kannen;
  Tablett n Tabletts Tabletts; Teller m Teller; Tasse f Tassen; Becher m Becher; Löffel m Löffel; Eimer m Eimer; Topf m Töpfe; Krug m Krüge; Fass n Fässer; Behälter m Behälter; Tank m Tanks Tanks; Becken n Becken; Eierkarton m Eierkartons Eierkartons;
  Reihe f Reihen; Stapel m Stapel; Haufen m Haufen; Bündel n Bündel; Stück n Stücke; Hälfte f Hälften; Portion f Portionen; Paar n Paare; Dutzend n Dutzende; Strauß m Sträuße; Stange f Stangen;
  Blume f Blumen; Rose f Rosen; Tulpe f Tulpen; Baum m Bäume; Pflanze f Pflanzen; Samen m Samen; Garten m Gärten; Kleeblatt n Kleeblätter; Ast m Äste;
  Hund m Hunde; Katze f Katzen; Kaninchen n Kaninchen; Hase m Hasen w; Pferd n Pferde; Kuh f Kühe; Schaf n Schafe; Ziege f Ziegen; Schwein n Schweine; Huhn n Hühner; Henne f Hennen; Ente f Enten; Vogel m Vögel; Fisch m Fische;
  Tier n Tiere; Schmetterling m Schmetterlinge; Biene f Bienen; Ameise f Ameisen; Spinne f Spinnen; Krake m Kraken w; Schnecke f Schnecken; Frosch m Frösche; Maus f Mäuse; Bär m Bären w; Löwe m Löwen w; Elefant m Elefanten w; Affe m Affen w;
  Bein n Beine; Fuß m Füße; Hand f Hände; Finger m Finger; Arm m Arme; Auge n Augen; Kopf m Köpfe; Zahn m Zähne;
  Auto n Autos Autos; Bus m Busse Busses; Fahrrad n Fahrräder; Dreirad n Dreiräder; Motorrad n Motorräder; Zug m Züge; Wagen m Wagen; Waggon m Waggons Waggons; Rad n Räder; Schiff n Schiffe; Boot n Boote; Flugzeug n Flugzeuge; Fahrzeug n Fahrzeuge; Lkw m Lkws Lkws; Taxi n Taxis Taxis; Roller m Roller;
  Haus n Häuser; Zimmer n Zimmer; Tür f Türen; Fenster n Fenster; Treppe f Treppen; Stufe f Stufen; Stockwerk n Stockwerke; Tisch m Tische; Stuhl m Stühle; Bett n Betten; Regal n Regale; Regalbrett n Regalbretter; Schrank m Schränke; Lampe f Lampen; Sitzplatz m Sitzplätze; Platz m Plätze;
  Hotel n Hotels Hotels; Geschäft n Geschäfte; Laden m Läden; Straße f Straßen; Stadt f Städte; Dorf n Dörfer; Land n Länder; Ort m Orte; Weg m Wege; Brücke f Brücken; Park m Parks Parks; Schwimmbad n Schwimmbäder; Turm m Türme; Wasserhahn m Wasserhähne; Pumpe f Pumpen; Schild n Schilder;
  T-Shirt n T-Shirts T-Shirts; Hose f Hosen; Mütze f Mützen; Schal m Schals Schals; Jacke f Jacken; Pullover m Pullover; Schuh m Schuhe; Socke f Socken; Kleid n Kleider; Rock m Röcke; Hemd n Hemden; Knopf m Knöpfe; Band n Bänder; Seil n Seile; Faden m Fäden; Schnur f Schnüre;
  Eintrittskarte f Eintrittskarten; Fahrkarte f Fahrkarten; Postkarte f Postkarten; Hocker m Hocker; Ticket n Tickets Tickets; Ausflug m Ausflüge; Besuch m Besuche; Fest n Feste; Tor n Tore; Spielrunde f Spielrunden; Runde f Runden; Sprung m Sprünge; Schritt m Schritte; Versuch m Versuche; Ziehung f Ziehungen; Wurf m Würfe;
  Zahl f Zahlen; Ziffer f Ziffern; Stelle f Stellen; Nachkommastelle f Nachkommastellen; Einer m Einer; Zehner m Zehner; Hunderter m Hunderter; Tausender m Tausender; Zehntausender m Zehntausender; Hunderttausender m Hunderttausender;
  Million f Millionen; Milliarde f Milliarden; Billion f Billionen; Zehntel n Zehntel; Hundertstel n Hundertstel; Tausendstel n Tausendstel; Einheit f Einheiten; Menge f Mengen; Anzahl f Anzahlen; Summe f Summen; Summand m Summanden w; Differenz f Differenzen;
  Produkt n Produkte; Faktor m Faktoren; Quotient m Quotienten w; Divisor m Divisoren; Dividend m Dividenden w; Rest m Reste; Teiler m Teiler; Vielfaches n Vielfache; Primzahl f Primzahlen; Bruch m Brüche; Zähler m Zähler; Nenner m Nenner; Quadrat n Quadrate; Potenz f Potenzen; Basis f Basen; Exponent m Exponenten w; Wurzel f Wurzeln;
  Term m Terme; Gleichung f Gleichungen; Ungleichung f Ungleichungen; Unbekannte f Unbekannten; Variable f Variablen; Koeffizient m Koeffizienten w; Polynom n Polynome; Nullstelle f Nullstellen; Lösung f Lösungen; Ergebnis n Ergebnisse; Aufgabe f Aufgaben; Rechnung f Rechnungen; Frage f Fragen; Antwort f Antworten; Beispiel n Beispiele; Regel f Regeln;
  Funktion f Funktionen; Graph m Graphen w; Ableitung f Ableitungen; Integral n Integrale; Grenzwert m Grenzwerte; Folge f Folgen; Glied n Glieder; Vektor m Vektoren; Matrix f Matrizen; Zeile f Zeilen; Spalte f Spalten; Ebene f Ebenen; Tabelle f Tabellen; Diagramm n Diagramme; Wert m Werte; Mittelwert m Mittelwerte; Median m Mediane; Häufigkeit f Häufigkeiten; Wahrscheinlichkeit f Wahrscheinlichkeiten; Ereignis n Ereignisse;
  Punkt m Punkte; Linie f Linien; Strecke f Strecken; Gerade f Geraden; Strahl m Strahlen; Winkel m Winkel; Ecke f Ecken; Kante f Kanten; Fläche f Flächen; Seitenfläche f Seitenflächen; Grundfläche f Grundflächen; Achse f Achsen; Symmetrieachse f Symmetrieachsen; Diagonale f Diagonalen; Höhe f Höhen; Breite f Breiten; Länge f Längen; Radius m Radien Radius; Durchmesser m Durchmesser; Umfang m Umfänge; Flächeninhalt m Flächeninhalte; Volumen n Volumen;
  Dreieck n Dreiecke; Viereck n Vierecke; Rechteck n Rechtecke; Fünfeck n Fünfecke; Sechseck n Sechsecke; Siebeneck n Siebenecke; Achteck n Achtecke; Neuneck n Neunecke; Zehneck n Zehnecke; Elfeck n Elfecke; Zwölfeck n Zwölfecke; Vieleck n Vielecke; Kreis m Kreise; Kreisbogen m Kreisbögen; Raute f Rauten; Parallelogramm n Parallelogramme; Trapez n Trapeze; Drachenviereck n Drachenvierecke; Stern m Sterne; Figur f Figuren; Körper m Körper;
  Quader m Quader; Zylinder m Zylinder; Kegel m Kegel; Pyramide f Pyramiden; Prisma n Prismen; Kästchen n Kästchen; Feld n Felder; Kreuz n Kreuze; Pfeil m Pfeile; Fliese f Fliesen;
  Hypotenuse f Hypotenusen; Kathete f Katheten; Kraft f Kräfte; Masse f Massen; Geschwindigkeit f Geschwindigkeiten; Beschleunigung f Beschleunigungen; Zeit f Zeiten; Energie f Energien; Arbeit f Arbeiten; Leistung f Leistungen; Druck m Drücke; Dichte f Dichten; Temperatur f Temperaturen; Ladung f Ladungen; Strom m Ströme; Spannung f Spannungen; Widerstand m Widerstände; Welle f Wellen; Frequenz f Frequenzen; Wellenlänge f Wellenlängen; Linse f Linsen; Spiegel m Spiegel; Feder f Federn; Rakete f Raketen; Planet m Planeten w; Satellit m Satelliten w; Mond m Monde;
  Atom n Atome; Molekül n Moleküle; Ion n Ionen Ions; Elektron n Elektronen Elektrons; Proton n Protonen Protons; Neutron n Neutronen Neutrons; Atomkern m Atomkerne; Element n Elemente; Verbindung f Verbindungen; Gemisch n Gemische; Säure f Säuren; Base f Basen; Gas n Gase; Stoff m Stoffe; Reaktion f Reaktionen; Bindung f Bindungen; Schale f Schalen; Isotop n Isotope; Metall n Metalle;
  Ass n Asse; König m Könige; Dame f Damen; Bube m Buben w; Jahreszeit f Jahreszeiten; Gießkanne f Gießkannen; Schüssel f Schüsseln; Badewanne f Badewannen; Schwimmbecken n Schwimmbecken; Pilz m Pilze; Wassermelone f Wassermelonen; Stein m Steine; Roboter m Roboter; Wäscheklammer f Wäscheklammern; Frucht f Früchte; Platte f Platten; Stab m Stäbe; Strich m Striche; Säule f Säulen; Handspanne f Handspannen; Flur m Flure; Küche f Küchen; Wohnzimmer n Wohnzimmer; Kinderzimmer n Kinderzimmer; Klassenzimmer n Klassenzimmer; Alarm m Alarme; Punktzahl f Punktzahlen; Betrag m Beträge; Preis m Preise; Rabatt m Rabatte; Euroschein m Euroscheine; Euromünze f Euromünzen; Centmünze f Centmünzen;
  Tag m Tage; Woche f Wochen; Monat m Monate; Jahr n Jahre; Jahrhundert n Jahrhunderte; Stunde f Stunden; Minute f Minuten; Sekunde f Sekunden; Viertelstunde f Viertelstunden; Tonne f Tonnen; Kalorie f Kalorien; Umdrehung f Umdrehungen; Mal n Male`;
// Maßeinheiten ohne Pluralendung nach einer Zahl: 5 Meter, 3 Euro, 20 Prozent. Auf -er im Dativ Plural mit -n («in 5 Metern»;
// steht der Stoff dabei, die Grundform: qty(5, "Liter", "n") + " Wasser» → «mit 5 Liter Wasser»).
const UNITS = `Meter m; Kilometer m; Hektometer m; Dekameter m; Dezimeter m; Zentimeter m; Millimeter m; Mikrometer m; Nanometer m; Quadratmeter m; Quadratkilometer m; Quadratdezimeter m; Quadratzentimeter m; Quadratmillimeter m; Kubikmeter m; Kubikdezimeter m; Kubikzentimeter m; Kubikmillimeter m;
  Liter m; Milliliter m; Zentiliter m; Deziliter m; Hektoliter m; Gramm n; Kilogramm n; Milligramm n; Kilo n; Hektar m; Ar n; Euro m; Cent m; Prozent n; Grad m; Newton n; Joule n; Kilojoule n; Watt n; Kilowatt n; Volt n; Ampere n; Ohm n; Pascal n; Hektopascal n; Hertz n; Kelvin n; Coulomb n; Mol n; Bar n; Radiant m`;
// Unregelmäßig im Singular: [Nom., Akk., Dat., Gen.]
const IRREG = { Name: ["Name", "Namen", "Namen", "Namens"], Buchstabe: ["Buchstabe", "Buchstaben", "Buchstaben", "Buchstabens"], Gedanke: ["Gedanke", "Gedanken", "Gedanken", "Gedankens"],
  Herz: ["Herz", "Herz", "Herzen", "Herzens"], Herr: ["Herr", "Herrn", "Herrn", "Herrn"] };
const LEX = {};
const genitive = w => /nis$/.test(w) ? w + "ses" : /(?:[sßxz]|sch|st)$/.test(w) ? w + "es"
  : /^[^aeiouyäöü]*(?:[aeiouyäöü]|au|äu|ei|ie|eu|ee|oo|aa)[^aeiouyäöü]+$/i.test(w) && !/[aeiouyäöü](?:e[lrn])$/i.test(w) ? w + "es" : w + "s";
NOUNS.split(";").forEach(s => {
  const [w, g, pl, gen] = s.trim().split(/\s+/);
  if (LEX[w]) throw new Error(`de.js: «${w}» doppelt in NOUNS`);
  LEX[w] = { g, pl: g === "p" ? w : pl === "-" ? null : pl, sg: g === "p" ? null : g === "f" ? [w, w, w, w] : gen === "w" ? [w, pl, pl, pl] : [w, w, w, gen || genitive(w)] };
});
UNITS.split(";").forEach(s => {
  const [w, g] = s.trim().split(/\s+/);
  LEX[w] = { g, pl: w, unit: true, sg: [w, w, w, /z$/.test(w) ? w : w + "s"], dat: /er$/.test(w) ? w + "n" : w };
});
[["Name", "m", "Namen"], ["Buchstabe", "m", "Buchstaben"], ["Gedanke", "m", "Gedanken"], ["Herz", "n", "Herzen"], ["Herr", "m", "Herren"]].forEach(([w, g, pl]) => { LEX[w] = { g, pl, sg: IRREG[w] }; });
// Substantivierte Adjektive (nur Plural): «3 Erwachsene», aber «die Erwachsenen»
const ADJ_NOUN = new Set(["Erwachsene", "Jugendliche"]);

// Fälle: "n" "a" "d" "g" (auch nom, akk, dat, gen; Genitiv nur in fester Schriftsprache)
const CASES = { n: 0, a: 1, d: 2, g: 3, nom: 0, akk: 1, dat: 2, gen: 3 };
function kase(c) {
  if (c == null) return 0;
  if (!(c in CASES)) throw new Error(`de.gram: unbekannter Fall «${c}» (n, a, d, g)`);
  return CASES[c];
}
function entry(w) {
  const s = String(w).trim();
  if (Object.prototype.hasOwnProperty.call(LEX, s)) return LEX[s];
  const m = /^([^|]+)\|([mfnp])(?:\|([^|]+))?(?:\|([^|]+))?$/.exec(s);          // "Kiwi|f|Kiwis", "Test|m|Tests|Tests"
  if (m) {
    const [, x, g, pl, gen] = m;
    return { g, pl: g === "p" ? x : pl || null, sg: g === "p" ? null : g === "f" ? [x, x, x, x] : gen === "w" ? [x, pl, pl, pl] : [x, x, x, gen || genitive(x)] };
  }
  const k = s.lastIndexOf("+");                                                    // "Fußball+Karte" → Fußballkarte
  if (k > 0) {
    const e = entry(s.slice(k + 1)), pre = s.slice(0, k).replace(/\+/g, ""), join = x => x && pre + (/-$/.test(pre) ? x : x[0].toLowerCase() + x.slice(1));
    return { g: e.g, pl: join(e.pl), sg: e.sg && e.sg.map(join), unit: e.unit, dat: join(e.dat) };
  }
  throw new Error(`de.gram: Substantiv «${s}» unbekannt (in NOUNS von i18n/de.js ergänzen oder "${s}|Genus|Plural" schreiben)`);
}
// Dativ Plural: + n, außer nach -n und -s (Kinder → Kindern; Murmeln, Autos bleiben)
const datPl = (w, e) => e.unit ? e.dat || w : /[ns]$/.test(w) ? w : w + "n";
// Form des Substantivs: noun("Keks") → «Keks»; noun("Keks", 3) → «Kekse»; noun("Kind", 3, "d") → «Kindern»;
// noun("Junge", 1, "a") → «Jungen». weak: nach bestimmtem Artikel (nur «die Erwachsenen» ändert sich)
function noun(w, n, c, weak) {
  const e = entry(w), k = kase(c);
  if (isOne(n)) {
    if (!e.sg) throw new Error(`de.gram: «${w}» hat keine Einzahl`);
    return e.sg[k];
  }
  if (!e.pl) throw new Error(`de.gram: «${w}» hat keine Mehrzahl (oder sie fehlt: "Wort|Genus|Plural")`);
  if (weak && ADJ_NOUN.has(e.pl)) return e.pl + "n";
  return k === 2 ? datPl(e.pl, e) : e.pl;
}

// ── Personennamen ─────────────────────────────────────────────────────────
// NAMES: aus traduccion/de/nombres.json (herramientas/nombres_de.py --escribir schreibt die Tabelle zwischen die Marken).
// <nombres_de.json> (nicht von Hand ändern: herramientas/nombres_de.py)
const NAMES = {
  "Aaron": "m",
  "Adrian": "m",
  "Ali": "m",
  "Alma": "f",
  "Anna": "f",
  "Anton": "m",
  "Aylin": "f",
  "Bea": "f",
  "Bruno": "m",
  "Carolin": "f",
  "Ceyda": "f",
  "Clara": "f",
  "Daniel": "m",
  "Danilo": "m",
  "David": "m",
  "Elena": "f",
  "Elif": "f",
  "Emre": "m",
  "Eva": "f",
  "Greta": "f",
  "Henri": "m",
  "Hugo": "m",
  "Ida": "f",
  "Ina": "f",
  "Isabel": "f",
  "Ivan": "m",
  "Jakob": "m",
  "Jan": "m",
  "Jonathan": "m",
  "Julia": "f",
  "Karl": "m",
  "Laura": "f",
  "Lennart": "m",
  "Leo": "m",
  "Levi": "m",
  "Lia": "f",
  "Linh": "f",
  "Lotte": "f",
  "Lucia": "f",
  "Luisa": "f",
  "Malte": "m",
  "Maria": "f",
  "Marlene": "f",
  "Marta": "f",
  "Matteo": "m",
  "Mia": "f",
  "Milan": "m",
  "Murat": "m",
  "Nele": "f",
  "Nina": "f",
  "Nora": "f",
  "Omar": "m",
  "Oskar": "m",
  "Paul": "m",
  "Paula": "f",
  "Philipp": "m",
  "Pia": "f",
  "Rafael": "m",
  "Rosa": "f",
  "Ruben": "m",
  "Samuel": "m",
  "Sarah": "f",
  "Sofia": "f",
  "Theo": "m",
  "Tilda": "f",
  "Vera": "f",
};
// </nombres_de.json>

// Genus: "m"/"f"/"n"/"p" · true = weiblich, false = männlich («fem» der Generatoren) · Name (NAMES) · Substantiv
function gender(x) {
  if (x === true) return "f";
  if (x === false) return "m";
  if (/^[mfnp]$/.test(x)) return x;
  const s = String(x).trim();
  return Object.prototype.hasOwnProperty.call(NAMES, s) ? NAMES[s] : entry(s).g;
}
// Genitiv jedes Namens: Annas, Newtons; nach s, ß, x, z, ce nur Apostroph: Max’, Thales’, Moritz’
const of = name => /(?:[sßxz]|ce)$/i.test(name) ? name + "’" : name + "s";

// Spalte der Tabellen: Mehrzahl → "p"
const column = (w, n) => { const g = gender(w); return g === "p" || !isOne(n) ? "p" : g; };
const PRON = { m: ["er", "ihn", "ihm"], f: ["sie", "sie", "ihr"], n: ["es", "es", "ihm"], p: ["sie", "sie", "ihnen"] };
// Pronomen: pron("Anna") → «sie»; pron("Leo", "d") → «ihm»; pron("p", "d") → «ihnen»
function pron(x, c) {
  const k = kase(c);
  if (k > 2) throw new Error("de.gram.pron: kein Genitiv");
  return PRON[column(x)][k];
}
// Besitzwort nach dem Besitzer: his("Anna") → «ihr», his("Leo") → «sein» (dann mit det: det(his("Anna"), "Heft", 1, "d") → «ihrem»)
const his = x => { const g = column(x); return g === "f" || g === "p" ? "ihr" : "sein"; };

// ── Artikel, Begleiter, Adjektive ─────────────────────────────────────────
const DEF = { m: ["der", "den", "dem", "des"], f: ["die", "die", "der", "der"], n: ["das", "das", "dem", "des"], p: ["die", "die", "den", "der"] };
const DER_END = { m: ["er", "en", "em", "es"], f: ["e", "e", "er", "er"], n: ["es", "es", "em", "es"], p: ["e", "e", "en", "er"] };
const EIN_END = { m: ["", "en", "em", "es"], f: ["e", "e", "er", "er"], n: ["", "", "em", "es"], p: ["e", "e", "en", "er"] };
const STRONG = { m: ["er", "en", "em", "en"], f: ["e", "e", "er", "er"], n: ["es", "es", "em", "en"], p: ["e", "e", "en", "er"] };
const DER_WORDS = { dieser: "dies", jeder: "jed", jener: "jen", welcher: "welch", mancher: "manch", solcher: "solch", alle: "all", beide: "beid" };
const EIN_WORDS = new Set(["ein", "kein", "mein", "dein", "sein", "ihr", "unser", "euer"]);
// det("der", "Murmel", 1, "d") → «der»; det("ein", "Keks", 1, "a") → «einen»; det("kein", "Keks", 3) → «keine»;
// det("welcher", "Zahl") → «welche». «ein» gibt es nur in der Einzahl.
function det(d, w, n, c) {
  const col = column(w, n), k = kase(c);
  if (d === "der") return DEF[col][k];
  if (DER_WORDS[d]) {
    if (d === "jeder" && col === "p" || (d === "alle" || d === "beide") && col !== "p") throw new Error(`de.gram: «${d}» passt nicht zur ${col === "p" ? "Mehrzahl" : "Einzahl"} («${w}»)`);
    return DER_WORDS[d] + DER_END[col][k];
  }
  if (EIN_WORDS.has(d)) {
    if (d === "ein" && col === "p") throw new Error(`de.gram: «ein» hat keine Mehrzahl («${w}»)`);
    const e = EIN_END[col][k];
    return (d === "euer" && e ? "eur" : d) + e;
  }
  throw new Error(`de.gram: unbekannter Begleiter «${d}»`);
}
const INV_ADJ = new Set(["rosa", "lila", "orange", "beige", "prima", "extra"]);
const adjStem = a => a === "hoch" ? "hoh" : /el$/.test(a) ? a.replace(/el$/, "l") : /[aä]u[e]r$|euer$/.test(a) ? a.replace(/er$/, "r") : a.replace(/e$/, "");
// Adjektiv: adj("rot", "Murmel") → «rote»; adj("rot", "Ball", 1, "n", "ein") → «roter»; adj("rot", "Ball", 3, "d", "der") → «roten».
// a: Grundform (rot, dunkel, hoch); d: Begleiter davor oder nichts (dann starke Beugung: «3 rote Bälle», «kaltes Wasser»)
function adj(a, w, n, c, d) {
  if (INV_ADJ.has(a)) return a;
  const col = column(w, n), k = kase(c), st = adjStem(a);
  if (!d) return st + STRONG[col][k];
  const bareEin = EIN_WORDS.has(d) && col !== "p";
  if (k === 0 && col !== "p") return st + (bareEin ? STRONG[col][0] : "e");
  if (k === 1 && (col === "f" || col === "n")) return st + (bareEin ? STRONG[col][1] : "e");
  return st + "en";
}
const numText = n => { const H = WA.H; return typeof n === "number" && H ? (Number.isInteger(n) ? H.n(n) : H.dec(n)) : String(n); };
// Zahl in Worten vor dem Substantiv, die 1 gebeugt: count(1, "Keks", "a") → «einen»; count(3, "Keks") → «drei»; über zwölf Ziffern
const count = (n, w, c) => n === 1 ? det("ein", w, 1, c) : Number.isInteger(n) && n >= 2 && n <= 12 ? U[n] : numText(n);
// Ganze Gruppe: np("Ball", { det: "der", adj: "rot", c: "a" }) → «den roten Ball»; np("Ball", { n: 3, adj: "rot", c: "d" }) → «3 roten Bällen»;
// np("Ball", { n: 1, word: true, c: "a" }) → «einen Ball»; np("Ball", { n: 3, word: true }) → «drei Bälle».
// n mit Begleiter: np("Ball", { det: "der", n: 3 }) → «die 3 Bälle»; pl: true → Mehrzahl ohne Zahl
function np(w, o) {
  const { det: d, n, c, word, pl } = o || {}, adjs = [].concat((o || {}).adj || []);
  const m = n != null ? n : pl ? "pl" : 1, out = [];
  const one = n != null && isOne(n), ein = word && n === 1 && !d;
  if (d) out.push(det(d, w, m, c));
  if (n != null && !(d && one)) out.push(word ? count(n, w, c) : numText(n));
  adjs.forEach(a => out.push(adj(a, w, m, c, d || (ein ? "ein" : null))));
  const u = entry(w).unit && n != null && !word && !adjs.length;
  return out.join(" ") + (out.length ? (u ? "\u00a0" : " ") : "") + noun(w, m, c, !!d);
}
// Zahl (Ziffern) + Substantiv: qty(3, "Murmel") → «3 Murmeln»; qty(1, "Keks") → «1 Keks»; qty(5, "Kind", "d") → «5 Kindern»;
// Einheiten mit U+00A0: qty(5, "Meter") → «5 Meter», qty(5, "Meter", "d") → «5 Metern»
const qty = (n, w, c) => np(w, { n, c });
// Mit Zahlwort und gebeugter 1: some(1, "Murmel", "a") → «eine Murmel»; some(3, "Keks") → «drei Kekse»; some(25, "Keks") → «25 Kekse»
const some = (n, w, c) => np(w, { n, c, word: true });
// Kurzformen: the("Kreis", "a") → «den Kreis»; a("Kreis", "d") → «einem Kreis»; no("Keks", 2) → «keine Kekse»
const the = (w, c, n) => np(w, { det: "der", c, pl: n != null && !isOne(n) });
const a = (w, c) => np(w, { det: "ein", c });
const no = (w, n, c) => np(w, { det: "kein", c, pl: n != null && !isOne(n) });
// Präposition + bestimmter Artikel, verschmolzen: prep("in", "Korb", "d") → «im Korb»; prep("zu", "Schule", "d") → «zur Schule»
const MERGE = { "in dem": "im", "in das": "ins", "an dem": "am", "an das": "ans", "zu dem": "zum", "zu der": "zur", "von dem": "vom", "bei dem": "beim" };
const prep = (p, w, c, n) => `${p} ${the(w, c, n)}`.replace(/^\S+ \S+/, m => MERGE[m] || m);

// ── Verb, Ordnungszahlen, Brüche, Aufzählung, Uhr ─────────────────────────
// Verb nach der Zahl: v(1, "ist", "sind") · v(n, "kostet", "kosten")
const v = plural;
// Stamm der Ordnungszahl: erst, zweit, dritt, siebt, acht, zwanzigst, hundertst, hundertdritt, tausendst (ohne «ein-»)
function ordStem(n) {
  if (!Number.isInteger(n) || n < 1) throw new Error(`de.gram.ord: ${n}`);
  const r = n % 100, head = n > r ? words(n - r).toLowerCase().replace(/ /g, "").replace(/^ein(?=hundert|tausend)/, "") : "";
  if (!r) return head + "st";
  return head + (r === 1 ? "erst" : r === 3 ? "dritt" : r === 7 ? "siebt" : r === 8 ? "acht" : words(r) + (r < 20 ? "t" : "st"));
}
// ord(3, "Zahl") → «dritte» (die dritte Zahl); ord(3, "Platz", "d") → «dritten»; ord(1, "Platz", "n", "ein") → «erster». Mit Ziffern: «3.»
const ord = (n, w, c, d) => adj(ordStem(n), w || "f", 1, c, d === undefined ? "der" : d);
const ordNum = n => `${n}.`;
// Nenner: part(2) → «Halbe», part(3) → «Drittel», part(20) → «Zwanzigstel»; frac(3, 4) → «drei Viertel», frac(1, 2) → «ein Halb», frac(1, 4) → «ein Viertel»
const part = d => { if (d === 2) return "Halbe"; const s = ordStem(d) + "el"; return s[0].toUpperCase() + s.slice(1); };
const frac = (n, d) => d === 2 ? (n === 1 ? "ein Halb" : `${words(n)} Halbe`) : `${n === 1 ? "ein" : words(n)} ${part(d)}`;
// einmal, zweimal, 13-mal
const times = n => n === 1 ? "einmal" : n <= 12 ? U[n] + "mal" : `${numText(n)}-mal`;
// Aufzählung: and(["2", "3", "5"]) → «2, 3 und 5»; and(list, "oder")
const and = (xs, w) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + ` ${w || "und"} ` + xs[xs.length - 1];
// Uhrzeit in Worten: clock(7, 0) → «sieben Uhr», clock(1, 0) → «ein Uhr», clock(7, 15) → «Viertel nach sieben», clock(7, 30) → «halb acht»,
// clock(7, 45) → «Viertel vor acht», clock(7, 25) → «fünf vor halb acht», clock(7, 40) → «zwanzig vor acht»
function clock(h, m) {
  const hw = x => U[x % 12 || 12], one = k => k === 1 ? "eine Minute" : below1000(k, "eins"), now = hw(h), nxt = hw(h + 1);
  if (!m) return `${now === "eins" ? "ein" : now} Uhr`;
  if (m === 15) return `Viertel nach ${now}`;
  if (m === 30) return `halb ${nxt}`;
  if (m === 45) return `Viertel vor ${nxt}`;
  if (m <= 20) return `${one(m)} nach ${now}`;
  if (m < 30) return `${one(30 - m)} vor halb ${nxt}`;
  if (m < 40) return `${one(m - 30)} nach halb ${nxt}`;
  return `${one(60 - m)} vor ${nxt}`;
}
// Tageszeit: 5–9 morgens, 10–11 vormittags, 12–13 mittags, 14–17 nachmittags, 18–21 abends, 22–4 nachts
const daytime = h => { h = ((h % 24) + 24) % 24; return h < 5 || h > 21 ? "nachts" : h < 10 ? "morgens" : h < 12 ? "vormittags" : h < 14 ? "mittags" : h < 18 ? "nachmittags" : "abends"; };
// Stellen (mit H.classes): PLACE[3] = «Tausender»; PLACE_ABBR[3] = «T»
const PLACE = ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender", "Millionen", "Zehnmillionen", "Hundertmillionen", "Milliarden"];
const PLACE_ABBR = ["E", "Z", "H", "T", "ZT", "HT", "M", "ZM", "HM", "Mrd"];
const cap = s => s.replace(/^((?:<[^>]*>)*)(\p{Ll})/u, (m, t, x) => t + x.toUpperCase());

// ── Aufräumen der Generatortexte: am Ende jeder Datei i18n/de/<Datei>.js  DE.wrap(S) ──
// tidy(s) außerhalb von Tags, <svg> und $…$: 1) Zahlen ab 5 Ziffern aus dem Code → 12 500 (group: false → nicht: Codes, Postleitzahlen);
// 2) U+00A0 zwischen Zahl und Einheit, %, €, ct, Uhr («25%» → «25 %»); 3) «z. B.», «d. h.», «u. a.» mit U+00A0.
// Ziffernfolgen, die keine Zahl sind (Periode 285714): Funktion mit digits(f) markieren → 1) entfällt, auch wenn wrap mehrmals läuft.
// Zweimal angewendet ändert sich nichts. wrap(o, { group, skip: ["schlüssel"] }): alle Texte und Funktionen eines Objekts, auch verschachtelte.
const UNIT_RE = "(?:(?:da|[kcmdhμn])?m[²³]?|(?:[kmμ])?g|t|ha|(?:[mcdh])?[Ll]|m?s|min|h|°C|k?N|[kM]?J|[kM]?Wh?|k?V|m?A|k?Ω|[kh]?Pa|bar|k?Hz|m?mol|K|%|‰|€|ct|Uhr|Euro|Cent|Prozent|Grad|(?:Kilo|Zenti|Milli|Dezi)?(?:meter|gramm|liter)n?|Meter[n]?|Liter[n]?|Gramm)";
const TIDY_UNIT = new RegExp(`(\\d(?:</b>)?) (?=${UNIT_RE}(?![\\p{L}\\d²³]))`, "gu");
const TIDY_SKIP = /(<svg[\s\S]*?<\/svg>|\$[^$]*\$)/;
const NNBSP = "\u202f";
const tidy = (s, group) => String(s).split(TIDY_SKIP).map((x, i) => i % 2 ? x
  : (group === false ? x : x.split(/(<[^>]*>)/).map((y, j) => j % 2 ? y : y.replace(/(?<![\p{L}\d.,_-])\d{5,}(?![\p{L}\d_]|[.,]\d)/gu, m => m[0] === "0" ? m : m.replace(/\d(?=(?:\d{3})+$)/g, "$&" + NNBSP))).join(""))
    .replace(TIDY_UNIT, "$1\u00a0")
    .split(/(<[^>]*>)/).map((y, j) => j % 2 ? y : y.replace(/(\d)%/g, "$1\u00a0%").replace(/(^|[^\p{L}])(z|d|u|o|i)\. (?=(?:B|h|a|Ä|T|d)\.)/gu, "$1$2.\u00a0")).join("")).join("");
const digits = f => Object.assign(f, { digits: true });
function wrap(o, opt) {
  const { group, skip = [] } = opt || {};
  const fix = (x, g = group) => typeof x === "string" ? tidy(x, g) : Array.isArray(x) ? x.map(y => fix(y, g)) : x;
  for (const k of Object.keys(o)) {
    const x = o[k];
    if (skip.includes(k)) continue;
    if (typeof x === "function") o[k] = x.digits ? digits((...args) => fix(x(...args), false)) : (...args) => fix(x(...args));
    else if (typeof x === "string") o[k] = tidy(x, group);
    else if (x && typeof x === "object") wrap(x, { group });
  }
  return o;
}

// Funktionsnamen: die Generatoren schreiben spanisch (sen, tg, arcsen…) → sin, tan, arcsin…
const FN = { sen: "sin", tg: "tan", arcsen: "arcsin", arctg: "arctan", arccotg: "arccot", cotg: "cot", cosec: "csc" };

WA.I18N.de = {
  words,
  // Hunderter vor weiteren Ziffern: 200 + 5 → «zweihundert» (zweihundertfünf)
  wordsBefore: n => words(n),
  // Ordnungszahl mit Ziffern: 3. (für alle Genera)
  ordAbbr: n => ordNum(n),
  // Trennzeichen: 12 500,75; ab 5 Ziffern (2500 ohne Lücke). Listen mit Semikolon.
  // dotGroup: beim Lesen einer Antwort ist «12.500» = 12 500 (richtige Dreiergruppen); «2.5» bleibt 2,5
  num: { group: NNBSP, decimal: ",", groupMin: 5, list: "; ", dotGroup: true },
  // Antwort mit Feldern: «x: 3; y: 6»
  fields: { colon: ": ", sep: "; " },
  // Zeichen: · und : in allen Klassen, auch in der Grundschule
  sym: { mul: "·", times: "·", div: ":", sci: "·", sciSpace: true },
  // Einheiten, die mit ihrem Namen getippt werden (wikiaula.js, unitKey): Wortstämme ohne Rücksicht auf den Plural
  units: {
    re: [[/^-?mal\b/i, "mal"],   // «310-mal», «310 mal»
      // «15 Schüler», «15 Gäste» = «15 Personen»
      [/(?<!\p{L})(?:Schülerinnen (?:und|oder) Schüler|Schülern?|Schülerin(?:nen)?|Gast|Gästen?|Jugendlichen?)(?!\p{L})/giu, "Personen"],
      [/ ?\bProzent\b/gi, "%"], [/ ?\bGrad Celsius\b/gi, "°C"], [/\b(?:Stundenkilometern?|km in der Stunde|Kilometern? in der Stunde|kmh)(?!\p{L})/giu, "km/h"],
      [/\b(?:Newtonmetern?)(?!\p{L})/giu, "N·m"], [/\bqm\b/gi, "m^2"], [/\bccm\b/gi, "cm^3"],
      [/ (?:pro|je) /gi, "/"], [/\/(?:der|die|das|den|dem) /gi, "/"],
      [/\bQuadrat-?(\p{L}*?(?:metern?|sekunden?))(?!\p{L})/giu, "$1^2"], [/\bKubik-?(\p{L}*?metern?)(?!\p{L})/giu, "$1^3"],
      [/ (?:hoch (?:2|zwei)|zum Quadrat|im Quadrat)(?![\p{L}\d])/giu, "^2"], [/ hoch (?:3|drei)(?![\p{L}\d])/giu, "^3"], [/ hoch (?:minus |[-−–] ?)(\d)/gi, "^-$1"]],
    words: { m: "Meter", cm: "Zentimeter", mm: "Millimeter", km: "Kilometer", dm: "Dezimeter", dam: "Dekameter", hm: "Hektometer", nm: "Nanometer", "μm": "Mikrometer",
      g: "Gramm", kg: "Kilogramm Kilo", mg: "Milligramm", t: "Tonne", ha: "Hektar", L: "Liter l", mL: "Milliliter ml", cL: "Zentiliter cl", dL: "Deziliter dl", hL: "Hektoliter hl",
      s: "Sekunde Sek sek", min: "Minute Min", h: "Stunde Std std", d: "Tag Tage", N: "Newton", kN: "Kilonewton", J: "Joule", kJ: "Kilojoule", MJ: "Megajoule", W: "Watt", kW: "Kilowatt", MW: "Megawatt", Wh: "Wattstunde", kWh: "Kilowattstunde",
      V: "Volt", kV: "Kilovolt", A: "Ampere", mA: "Milliampere", C: "Coulomb", Pa: "Pascal", hPa: "Hektopascal", kPa: "Kilopascal", bar: "Bar", Hz: "Hertz", kHz: "Kilohertz", MHz: "Megahertz", K: "Kelvin",
      mol: "Mol", M: "molar", atm: "Atmosphäre", rad: "Radiant", dpt: "Dioptrie", T: "Tesla", eV: "Elektronenvolt", Lj: "Lichtjahr", FE: "Flächeneinheit", VE: "Volumeneinheit", GB: "Gigabyte", MB: "Megabyte", "Ω": "Ohm", "kΩ": "Kiloohm", "°": "Grad", "€": "Euro EUR", ct: "Cent" }
  },
  // Geld (H.money, H.cents, SVG.money; siehe MOTOR.md): 2,50 € · 46 ct. typed: Zeichen, die beim Lesen wegfallen dürfen.
  // «ct» und «Cent» gehören nicht dazu, sondern zu units: sonst wäre «50 ct» eine richtige Antwort auf 50 €.
  money: { code: "EUR", sym: "€", before: false, space: "\u00a0", cent: "\u00a0ct", coins: [1, 2, 5, 10, 20, 50, 100, 200], bills: [500, 1000, 2000, 5000, 10000, 20000, 50000], typed: /€|\beuros?\b|\bEUR\b/gi },
  // Uhrzeit (H.time): 8:00 Uhr, 19:05 Uhr. Auf Digitaluhren und Zifferblättern steht nur 19:05: S.m2.ampm = false
  time: (h, m) => `${h}:${String(m || 0).padStart(2, "0")}\u00a0Uhr`,
  // Getippte Wörter: ä = ae, ö = oe, ü = ue, ß = ss (schweizerische oder fremde Tastatur); «schon» ≠ «schön»
  fold: s => s.normalize("NFC").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/[ßẞ]/g, "ss"),
  // lg(x) in getippten Termen = Zehnerlogarithmus
  exprFn: { lg: "log" },
  genText: s => s
    .replace(/\\operatorname\{(arcsen|arctg|arccotg|cotg|cosec|sen|tg)\}/g, (m, f) => f === "arccotg" ? "\\operatorname{arccot}" : "\\" + FN[f] + " ")
    .replace(/(^|[^\\A-Za-zÀ-ÿ])(arcsen|arctg|arccotg|cotg|cosec|sen|tg)(?![A-Za-zÀ-ÿ])/g, (m, x, f) => x + FN[f])
    // Zehnerlogarithmus aus dem Code (log 2, log x, log (x − 3)) → lg; log<sub>2</sub>, \log und console.log bleiben
    .replace(/(^|[^\\.A-Za-zÀ-ÿ])log(?=[\s(\[\d])/g, "$1lg"),
  stage: g => `Klasse ${g}`,
  gram: { isOne, plural, v, gender, noun, qty, some, count, np, the, a, no, det, adj, prep, pron, his, of, ord, ordNum, ordStem, part, frac, times, and, clock, daytime, PLACE, PLACE_ABBR, NAMES, cap, tidy, wrap, digits },
  ui: {
    site: "Offlined WikiAula",
    tagline: "Das freie Klassenzimmer",
    grade: "Klasse {g}",
    mastery: ["Nicht begonnen", "Ausprobiert", "Vertraut", "Sicher", "Gemeistert"],
    masteryHelp: "Übe, um aufzusteigen: Vertraut (50 %), Sicher (80 %) und Gemeistert (80 % an einem anderen Tag, in der Wiederholung oder im Kapiteltest).",
    level: "Level {n}",
    xp: "{n} XP",
    streak: "{n} Tage in Folge",
    streak1: "1 Tag in Folge",
    goal: "Tagesziel: {a}/{b} XP",
    goalDone: "Tagesziel erreicht!",
    practice: "Übung",
    practiceStart: "Übung starten",
    practiceNoLoad: "Die Aufgaben konnten nicht geladen werden. Lade die Seite neu; wenn sich nichts ändert, ist die Kursdatei vielleicht unvollständig und muss noch einmal heruntergeladen werden.",
    reload: "Seite neu laden",
    practiceAgain: "Noch einmal üben",
    practiceIntro: "{n} Aufgaben, jedes Mal andere. Was dir nicht gelingt, kommt später in der Wiederholung noch einmal.",
    check: "Prüfen",
    next: "Weiter",
    finish: "Ergebnis ansehen",
    correct: "Richtig!",
    wrong: "Das stimmt leider nicht.",
    rightAnswer: "Richtige Antwort: {a}",
    yourAnswer: "Deine Antwort: {a}",
    showSolution: "Lösung ansehen",
    solution: "Lösung",
    empty: "Schreib eine Antwort",
    combo: "{n} richtige Antworten in Folge",
    questionOf: "Aufgabe {a} von {b}",
    result: "Ergebnis",
    score: "{a} von {b} richtig",
    xpEarned: "+{n} XP",
    masteryUp: "Neue Stufe erreicht: {m}!",
    masteryKeep: "Stufe: {m}",
    perfect: "Alles richtig!",
    nextLesson: "Nächste Lektion",
    backPortal: "Zurück zum Kurs",
    askTutor: "Michael Knowledge fragen",
    askTutorLesson: "Lass es dir von Michael Knowledge erklären",
    aiName: "Michael Knowledge",
    aiChecking: "Deine Antwort wird geprüft",
    aiThinking: "Denkt nach",
    aiWaking: "Wird vorbereitet",
    aiQueued: "Beendet gerade eine andere Antwort",
    aiSecs: "{n} s",
    aiSkip: "Überspringen",
    aiContinue: "Weiter mit Michael Knowledge sprechen",
    aiFailed: "Michael Knowledge konnte deine Antwort nicht prüfen.",
    aiFailedExplain: "Michael Knowledge konnte gerade nicht antworten.",
    yes: "Ja", no: "Nein",
    close: "Schließen",
    hintList: "Trenne die Zahlen mit Semikolon. Beispiel: 1; 2; 4",
    hintListSemi: "Trenne die Zahlen mit Semikolon. Beispiel: 0,5; 2; −3",
    hintNum: "Schreib Dezimalzahlen mit Komma. Beispiel: 2,5",
    hintFrac: "Schreib den Bruch mit einem Schrägstrich. Beispiel: 3/4",
    hintExpr: "Beispiel: 3x^2 − 2x + 1 (^ für Potenzen)",
    hintFactors: "Schreib die Primfaktoren mit Potenzen. Beispiel: 2^3 · 5",
    hintMulti: "Kreuze alle richtigen Antworten an",
    unitTest: "Kapiteltest",
    unitTestIntro: "{n} Aufgaben aus allen Lektionen des Kapitels. Mit 75 % bekommst du die Medaille.",
    unitTestStart: "Test starten",
    unitPassed: "Test bestanden! Du hast die Medaille des Kapitels gewonnen.",
    unitFailed: "Für den Test brauchst du 75 %. Wiederhole den Stoff und versuch es noch einmal!",
    unitMedal: "Medaille gewonnen",
    lessons: "Lektionen",
    lessonN: "Lektion {a} von {b}",
    unitN: "Kapitel {n}",
    continueHere: "Hier geht es weiter",
    soon: "In Vorbereitung",
    mastered: "{a} von {b} gemeistert",
    cardLesson: "Lektion {n}",
    cardMin: "{n} min",
    cardExt: "Vertiefung",
    cardBest: "Bestes Ergebnis: {n} %",
    cardSessions: "{n} Übungen",
    cardSessions1: "1 Übung",
    cardReview: "Zu wiederholen",
    cardUnitTodo: "Schaffe die Lektionen und gewinne die Medaille",
    scNone: "Nicht begonnen",
    scMastered: "{a} von {b} gemeistert",
    review: "Wiederholung",
    reviewDue: "Heute sind {n} Lektionen zu wiederholen.",
    reviewDue1: "Heute ist 1 Lektion zu wiederholen.",
    reviewNone: "Im Moment gibt es nichts zu wiederholen. Schau morgen wieder vorbei!",
    reviewStart: "Wiederholung starten",
    reviewFree: "Freie Wiederholung",
    reviewFreeIntro: "Gemischte Aufgaben aus den Lektionen, die du schon geübt hast.",
    reviewEmpty: "Sobald du eine Lektion übst, erscheinen hier ihre Wiederholungen.",
    reviewDone: "Wiederholung geschafft!",
    toastAch: "Erfolg freigeschaltet!",
    toastXp: "+{n} XP",
    myProgress: "Mein Fortschritt",
    totalXp: "Erfahrung",
    answers: "Antworten",
    accuracy: "Richtig",
    bestStreak: "Längste Serie",
    days: "{n} Tage",
    days1: "1 Tag",
    achievements: "Erfolge",
    courses: "Kurse",
    activity: "Aktivität der letzten Wochen",
    dailyGoal: "Tagesziel",
    goalOpts: { 20: "Ruhig · 20 XP", 50: "Normal · 50 XP", 100: "Intensiv · 100 XP" },
    exportBtn: "Kopie meines Fortschritts speichern",
    importBtn: "Kopie meines Fortschritts laden",
    importOk: "Fortschritt geladen.",
    importBad: "Diese Datei ist keine Kopie aus Offlined WikiAula.",
    resetBtn: "Meinen ganzen Fortschritt löschen",
    resetAsk: "Möchtest du wirklich deinen ganzen Fortschritt in Offlined WikiAula löschen? Das lässt sich nicht rückgängig machen.",
    savedLocal: "Dein Fortschritt wird in diesem Browser gespeichert. Speichere ab und zu eine Kopie, damit du ihn nicht verlierst.",
    savedOfflined: "Dein Fortschritt wird in deinem Offlined-Profil gespeichert.",
    continueLast: "Weiter mit: {t}",
    startCourse: "Kurs starten",
    seenOk: "Lektion gelesen",
    noJs: "Aktiviere JavaScript, um mit immer neuen Aufgaben zu üben.",
  },
  ach: {
    first: ["Erster Schritt", "Schließe deine erste Übung ab"],
    perfect: ["Fehlerfrei", "Schaffe eine Übung ohne Fehler"],
    combo10: ["Nicht zu bremsen", "Gib 10 richtige Antworten in Folge"],
    streak3: ["Ausdauer", "Übe 3 Tage in Folge"],
    streak7: ["Eine Woche", "Übe 7 Tage in Folge"],
    streak30: ["Ein Monat", "Übe 30 Tage in Folge"],
    master1: ["Gemeistert", "Meistere deine erste Lektion"],
    master10: ["Profi", "Meistere 10 Lektionen"],
    unit1: ["Medaille", "Bestehe deinen ersten Kapiteltest"],
    answers100: ["Hundert", "Beantworte 100 Aufgaben"],
    answers1000: ["Tausend", "Beantworte 1000 Aufgaben"],
    review1: ["Gutes Gedächtnis", "Schließe eine Wiederholung ab"],
    reader10: ["Leseratte", "Lies 10 Lektionen"],
    goal7: ["Ziel erreicht", "Erreiche dein Tagesziel an 7 Tagen"],
    course: ["Kurs geschafft", "Meistere alle Lektionen eines Kurses"],
  },

  // ── Aufgabengeneratoren ─────────────────────────────────────────────────
  gen: {
    yesno: ["Ja", "Nein"],
  },
};
})();
