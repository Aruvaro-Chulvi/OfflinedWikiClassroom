/* WikiAula — Texte von gen/mat7u12.js (Mathematik, Klasse 7, Kapitel 12: Statistik und Wahrscheinlichkeit), auf Deutsch. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { qty, noun, and, times } = DE;
const semi = s => String(s).replace(/, /g, "; ");
Object.assign(S, {
  // m7.es.barras (Säulen; die Namen stehen im Bild unter jeder Säule)
  es_frutas: ["Apfel", "Banane", "Orange", "Erdbeere", "Birne", "Traube"],
  es_barras_q: cat => `Das Diagramm zeigt das Lieblingsobst der Kinder einer Klasse. Wie viele Kinder haben <b>${cat}</b> gewählt?`,
  es_barras_tot_q: "Das Diagramm zeigt das Lieblingsobst der Kinder einer Klasse. Jedes Kind hat eine Obstsorte gewählt. Wie viele Kinder sind es insgesamt?",
  es_barras_s: r => `Wir lesen links an der Achse ab, wie hoch die Säule ist: <b>${DE.qty(r, "Kind")}</b>.`,
  es_barras_tot_s: (sum, r) => `Wir addieren die Werte aller Säulen: ${sum} = <b>${DE.qty(r, "Kind")}</b>.`,
  // m7.es.tipovar
  es_var_q: v => `Was für ein Merkmal ist <b>${v}</b>?`,
  es_vars: ["Qualitativ", "Quantitativ diskret", "Quantitativ stetig"],
  es_var_items: [
    ["die Haarfarbe", 0], ["die Lieblingssportart", 0], ["die Handymarke", 0], ["das Geburtsland", 0], ["die Blutgruppe", 0],
    ["die Anzahl der Geschwister", 1], ["die Anzahl der Bücher, die jemand in einem Jahr liest", 1], ["die Punktzahl in einem Test mit 10 Fragen (ein Punkt für jede richtige Antwort)", 1], ["die Anzahl der Haustiere", 1], ["die Anzahl der Tore in einem Spiel", 1],
    ["die Körpergröße", 2], ["das Gewicht", 2], ["die Zeit, die jemand für den Schulweg braucht", 2], ["die Höchsttemperatur eines Tages", 2], ["die Weite eines Sprungs", 2],
    ["die Postleitzahl", 0, "Sie besteht aus Ziffern, ist aber ein Etikett und keine Menge: Es ist nicht sinnvoll, Postleitzahlen zu addieren oder ihren Mittelwert zu berechnen. Das Merkmal ist <b>qualitativ</b>."],
    ["die Trikotnummer", 0, "Sie ist eine Zahl, dient aber nur dazu, die Spieler zu unterscheiden: Es ist nicht sinnvoll, Trikotnummern zu addieren. Das Merkmal ist <b>qualitativ</b>."],
    ["die Telefonnummer", 0, "Sie besteht aus Ziffern, ist aber keine Menge: Man ruft damit jemanden an, und es ist nicht sinnvoll, Telefonnummern zu addieren oder ihren Mittelwert zu berechnen. Das Merkmal ist <b>qualitativ</b>."],
  ],
  es_var_s: [
    "Die Werte sind keine Zahlen, sondern Eigenschaften: Das Merkmal ist <b>qualitativ</b>.",
    "Die Werte sind Zahlen, die man durch Zählen bekommt (0, 1, 2 …), ohne Werte dazwischen: Das Merkmal ist <b>quantitativ diskret</b>.",
    "Die Werte sind Zahlen, die man durch Messen bekommt (mit Maßband, Uhr, Waage …), und auch jeder Wert dazwischen ist möglich: Das Merkmal ist <b>quantitativ stetig</b>.",
  ],
  // m7.es.frecuencia (Datenlisten mit Semikolon)
  es_datos: d => `Das sind die Daten: <b>${semi(d)}</b>.`,
  es_frec_q: v => ` Wie groß ist die absolute Häufigkeit des Werts <b>${v}</b>?`,
  es_frec_s: (v, n) => `Die absolute Häufigkeit gibt an, wie oft ein Wert vorkommt: Die ${v} kommt ${times(n)} vor, die absolute Häufigkeit ist also <b>${n}</b>.`,
  es_frel_q: v => ` Wie groß ist die relative Häufigkeit des Werts <b>${v}</b>? (Schreibe sie als vollständig gekürzten Bruch.)`,
  es_frel_s: (n, N, r) => `Relative Häufigkeit = absolute Häufigkeit : Anzahl aller Daten = ${window.WA.H.frac(n, N)} = <b>${r}</b>.`,
  es_frel_s2: (v, n, N, f0, r) => `Wir zählen: Die ${v} kommt ${times(n)} vor, und insgesamt sind es ${N} Daten. Relative Häufigkeit = absolute Häufigkeit : Anzahl aller Daten = `
    + (r ? `${f0} = <b>${r}</b> (gekürzt).` : `<b>${f0}</b>. Dieser Bruch ist schon vollständig gekürzt.`),
  // m7.es.frecrel
  es_fr2: {
    fa: "Absolute Häufigkeit",
    tablas: [
      ["Haustier", ["Hund", "Katze", "Fisch", "keins"]],
      ["Sportart", ["Fußball", "Basketball", "Schwimmen", "andere"]],
      ["Schulweg", ["zu Fuß", "Bus", "Auto", "Fahrrad"]],
      ["Geschwister", ["0", "1", "2", "3"]],
      ["Obst", ["Apfel", "Banane", "Orange"]],
      ["Testergebnis", ["schlecht", "ausreichend", "gut", "sehr gut"]],
    ],
    total: (sum, N) => `Anzahl aller Daten: ${sum} = ${N}. `,
    rel_q: (tab, c) => `Eine Häufigkeitstabelle:${tab}Wie groß ist die relative Häufigkeit von „${c}“? Schreibe sie als Dezimalzahl.`,
    rel_s: (n, N, d) => `Relative Häufigkeit = absolute Häufigkeit : Anzahl aller Daten = ${n} : ${N} = <b>${d}</b>.`,
    pct_q: (tab, c) => `Eine Häufigkeitstabelle:${tab}Wie viel Prozent der Daten entfallen auf „${c}“?`,
    pct_s: (n, N, d, p) => `Relative Häufigkeit: ${n} : ${N} = ${d}. Für Prozent multiplizieren wir mit 100: <b>${p} %</b>.`,
    encuestas: [["fahren im Urlaub am liebsten ans Meer", "Person"], ["haben ein Haustier", "Person"], ["lesen mindestens ein Buch im Monat", "Person"], ["gehen zu Fuß zur Schule", "Kind"]],
    inv_q: (N, p, que, cosa) => cosa === "Kind" ? `In einer Umfrage unter ${N} Kindern sagen ${p} %: „Ich gehe zu Fuß zur Schule.“ Wie viele Kinder sind das?`
      : `In einer Umfrage mit ${N} Personen zeigt sich: ${p} % ${que}. Wie viele Personen sind das?`,
    inv_s: (N, p, r, cosa) => `Das ist Prozentrechnung wie in Kapitel 6: ${p} % von ${N} sind ${N} · ${p} : 100 = ${N * p} : 100 = <b>${qty(r, cosa)}</b>.`
      + (p % 10 === 0 && p !== 10 ? ` (Im Kopf: 10 % von ${N} sind ${N / 10}, und ${p} % sind ${p === 20 ? "doppelt" : times(p / 10)} so viel.)` : p === 10 ? ` (Im Kopf: Für 10 % teilen wir einfach durch 10.)` : ""),
  },
  // m7.es.media, mediana, moda, rango
  es_media_q: " Wie groß ist der Mittelwert? (Runde auf Hundertstel, wenn es nötig ist.)",
  es_media_s: (xs, sum, n, exact, r) => `Summe der Werte: ${xs} = ${sum}. Es sind ${n} Werte. Mittelwert: ${sum} : ${n} = ${exact ? `${exact} ≈ <b>${r}</b>` : `<b>${r}</b>`}.`,
  es_mediana_q: " Wie groß ist der Median?",
  es_mediana_s: (sorted, r, even) => `Wir ordnen die Werte: ${semi(sorted)}. ${even ? "Ihre Anzahl ist gerade, also ist der Median der Mittelwert der beiden mittleren Werte" : "Der Median ist der Wert in der Mitte"}: <b>${r}</b>.`,
  es_mediana_s2: (sorted, n, pos, cen, r) => `Wir ordnen die Werte: ${semi(sorted)}. Es sind ${n} Werte. `
    + (pos.length === 1 ? `In der Mitte steht der ${pos[0]}. Wert. Der Median ist <b>${r}</b>.`
      : `Das ist eine gerade Anzahl. In der Mitte stehen also zwei Werte, der ${pos[0]}. und der ${pos[1]}.: ${cen[0]} und ${cen[1]}. Median: (${cen[0]} + ${cen[1]}) : 2 = ${cen[0] + cen[1]} : 2 = <b>${r}</b>.`),
  es_moda_q: " Was ist der Modalwert?",
  es_moda_s: (v, n) => `Der Modalwert ist der häufigste Wert: die <b>${v}</b>. Sie kommt ${times(n)} vor.`,
  es_rango_q: " Wie groß ist die Spannweite?",
  es_rango_s: (M, m, r) => `Spannweite = größter Wert − kleinster Wert = ${M} − ${m} = <b>${r}</b>.`,
  // m7.es.sectores
  es_sect_q: (n, N) => `In einer Umfrage mit ${N} Personen ${n === 1 ? "hat 1 Person" : `haben ${n} Personen`} die Antwort A gewählt. Wie viel Grad hat der Kreisausschnitt für diese Antwort im Kreisdiagramm?`,
  es_sect_s: (n, N, g, r) => `Der ganze Kreis (360°) steht für alle ${N} Personen. Auf jede Person entfallen also 360° : ${N} = ${g}°. Für ${qty(n, "Person", "a")} sind es ${n} · ${g}° = <b>${r}°</b>.`,
  // m7.pb.laplace
  pb_q: e => `${e} (Schreibe die Wahrscheinlichkeit als vollständig gekürzten Bruch.)`,
  pb_dado: [
    ["Wir würfeln einmal. Wie groß ist die Wahrscheinlichkeit für eine gerade Zahl?", [3, 6]],
    ["Wir würfeln einmal. Wie groß ist die Wahrscheinlichkeit für eine 5?", [1, 6]],
    ["Wir würfeln einmal. Wie groß ist die Wahrscheinlichkeit für eine Zahl, die größer als 4 ist?", [2, 6]],
    ["Wir würfeln einmal. Wie groß ist die Wahrscheinlichkeit für ein Vielfaches von 3?", [2, 6]],
    ["Wir würfeln einmal. Wie groß ist die Wahrscheinlichkeit für eine Zahl, die kleiner als 3 ist?", [2, 6]],
    ["Wir würfeln einmal. Wie groß ist die Wahrscheinlichkeit für eine Primzahl?", [3, 6]],
  ],
  pb_urna_q: (cols, pick) => `In einem Beutel sind ${cols}. Wir ziehen eine Kugel, ohne hinzusehen. Wie groß ist die Wahrscheinlichkeit, dass sie ${pick} ist?`,
  pb_bolas: (n, c) => `${n} ${DE.adj(c[0], "Kugel", n)} ${noun("Kugel", n)}`,
  pb_lista: l => and(l),
  pb_colores: [["rot", "rot"], ["blau", "blau"], ["grün", "grün"], ["gelb", "gelb"]],
  pb_urna_s: (sum, tot, fav, col) => `Mögliche Ergebnisse: Das sind alle Kugeln, ${sum} = ${tot}. Günstige Ergebnisse: ${fav === 1 ? "Das ist die eine Kugel, die" : `Das sind die ${fav} Kugeln, die`} ${col} ${fav === 1 ? "ist" : "sind"}.`,
  pb_s: (fav, tot, f0, r) => `Laplace-Regel: Anzahl der günstigen durch Anzahl der möglichen Ergebnisse (${fav} von ${tot}) = ${f0 === r ? `<b>${r}</b>` : `${f0} = <b>${r}</b>`}.`,
  // m7.pb.frecrel
  pb_fr: {
    // [Satz mit dem Wurf, Satz mit dem Ergebnis, Ereignis]
    exps: [
      ["Eine Reißzwecke", "landet %-mal mit der Spitze nach oben"], ["Ein Plastikbecher", "bleibt %-mal aufrecht stehen"], ["Ein Kronkorken", "landet %-mal mit der offenen Seite nach oben"],
      ["Eine verbogene Münze", "zeigt %-mal Kopf"], ["Ein gezinkter Würfel", "zeigt %-mal die 1"], ["Eine Wäscheklammer", "landet %-mal auf der Seite"],
    ],
    est_q: (obj, n, suc, k) => `${obj} wird ${n}-mal geworfen und ${suc.replace("%", k)}. Auf welchen Wert schätzt du die Wahrscheinlichkeit dafür? (Schreibe sie als Dezimalzahl.)`,
    est_s: (k, n, f) => `Wir schätzen die Wahrscheinlichkeit mit der relativen Häufigkeit, denn bei vielen Wiederholungen liegt sie in der Nähe der Wahrscheinlichkeit: ${k} : ${n} = <b>${f}</b>.`,
    probs: [
      [[1, 6], "mit einem Würfel eine 5 zu würfeln"], [[1, 2], "mit einer Münze Kopf zu werfen"], [[1, 4], "aus einem Kartenspiel mit 52 Karten eine Herzkarte zu ziehen"],
      [[1, 3], "bei einem Glücksrad mit drei gleich großen Feldern (rot, blau und grün) Rot zu drehen"], [[2, 5], "aus einem Beutel mit 2 blauen und 3 roten Kugeln eine blaue zu ziehen"], [[3, 10], "bei einer Tombola zu gewinnen, bei der 3 von 10 Losen gewinnen"],
    ],
    esp_q: (txt, p, n) => `Die Wahrscheinlichkeit, ${txt}, ist ${p}. Das Experiment wird ${n}-mal unter gleichen Bedingungen durchgeführt. Wie oft erwarten wir dieses Ereignis ungefähr?`,
    esp_s: (p, n, den, num, e) => `Wir erwarten das Ereignis bei ${p} aller Wiederholungen: ${p} von ${n} = ${n} : ${den}${num === 1 ? "" : ` · ${num}`} = <b>${e}</b>, also ungefähr ${e}-mal (genau so oft muss es nicht sein).`,
    dado_q: (n, k) => `Jemand würfelt ${n}-mal mit demselben Würfel, und ${k}-mal kommt die 6. Sieht das nach einem gezinkten Würfel aus?`,
    dado_s: (k, n, f, t, ex) => `Relative Häufigkeit der 6: ${k} : ${n} ${ex ? "=" : "≈"} ${f}. Bei einem normalen Würfel ist die Wahrscheinlichkeit ${window.WA.H.frac(1, 6)} ≈ 0,17. `
      + (t ? `Bei so vielen Würfen ist ${f} viel zu weit von 0,17 entfernt: <b>Ja</b>, der Würfel ist wahrscheinlich gezinkt.` : `Der Wert ${f} liegt ${f === "0,17" ? "genau dort" : "ganz in der Nähe"}: <b>Nein</b>, nichts deutet auf einen gezinkten Würfel hin.`),
    nombres: ["Anna", "Levi", "Marta", "Paul", "Ina", "Hugo"],
    fiable_q: (a, na, fa, b, nb, fb) => `${a} und ${b} schätzen die Wahrscheinlichkeit, dass eine Reißzwecke mit der Spitze nach oben landet. ${a} wirft sie ${na}-mal und bekommt die relative Häufigkeit ${fa}. ${b} wirft sie ${nb}-mal und bekommt ${fb}. Wessen Schätzung ist zuverlässiger?`,
    fiable_s: (w, nmax, nmin) => `Je öfter man das Experiment wiederholt, desto näher liegt die relative Häufigkeit in der Regel bei der Wahrscheinlichkeit. Die Schätzung von <b>${w}</b> (${nmax} Würfe) ist zuverlässiger als die mit nur ${nmin} Würfen.`,
  },
  // m7.pb.tipo
  pb_tipo_q: s => `<i>${s}</i><br>Was für ein Ereignis ist das?`,
  pb_tipos: ["Sicher", "Möglich, aber nicht sicher", "Unmöglich"],
  pb_tipo_items: [
    ["Beim Würfeln kommt eine Zahl, die kleiner als 7 ist.", 0], ["Morgen geht die Sonne im Osten auf.", 0], ["Beim Münzwurf kommt Kopf oder Zahl.", 0],
    ["Beim Würfeln kommt eine 6.", 1], ["Am nächsten Montag regnet es.", 1], ["Jemand zieht aus einem Kartenspiel eine Herzkarte.", 1],
    ["Mit einem normalen Würfel kommt eine 7.", 2], ["Aus einem Beutel mit nur roten und blauen Kugeln zieht jemand eine grüne.", 2], ["Eine einzige Münze zeigt nach dem Wurf zugleich Kopf und Zahl.", 2],
  ],
  pb_tipo_s: ["Das tritt immer ein: Es ist ein <b>sicheres</b> Ereignis (Wahrscheinlichkeit 1).", "Das kann eintreten oder auch nicht: Es ist <b>möglich, aber nicht sicher</b> (Wahrscheinlichkeit zwischen 0 und 1).", "Das kann nie eintreten: Es ist ein <b>unmögliches</b> Ereignis (Wahrscheinlichkeit 0)."],
  // m7.pb.espacio
  pb_esp_q: e => `<i>${e}</i><br>Wie viele mögliche Ergebnisse hat dieses Experiment?`,
  pb_esp_items: [["Wir werfen eine Münze.", 2, "Kopf und Zahl"], ["Wir würfeln einmal mit einem Würfel.", 6, "1, 2, 3, 4, 5 und 6"], ["Wir werfen zwei Münzen, zuerst die eine, dann die andere.", 4, "KK, KZ, ZK und ZZ (K ist Kopf und Z ist Zahl)"],
    ["Wir werfen drei Münzen nacheinander.", 8, "Jedes der 2 Ergebnisse der ersten Münze wird mit den 2 der zweiten und den 2 der dritten kombiniert, 2 · 2 · 2 = 8"],
    ["Wir würfeln mit zwei Würfeln, einem roten und einem blauen.", 36, "Jedes der 6 Ergebnisse des roten Würfels wird mit den 6 des blauen kombiniert, 6 · 6 = 36"],
    ["Wir werfen eine Münze und würfeln einmal.", 12, "Jedes der 2 Ergebnisse der Münze wird mit den 6 des Würfels kombiniert, 2 · 6 = 12"], ["Wir wählen zufällig einen Wochentag.", 7, "die 7 Tage"]],
  pb_esp_s: (n, how) => /^Jedes/.test(how) ? `${how}. Zur Ergebnismenge gehören also <b>${n} Ergebnisse</b>.` : `Alle möglichen Ergebnisse bilden die Ergebnismenge: ${how}. Das sind zusammen <b>${n} Ergebnisse</b>.`,
});
DE.wrap(S);
})();
