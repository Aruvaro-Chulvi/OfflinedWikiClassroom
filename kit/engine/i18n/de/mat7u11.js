/* WikiAula — Texte von gen/mat7u11.js (Mathematik, Klasse 7, Kapitel 11: Funktionen und Graphen), auf Deutsch.
   Punkte schreibt man (x | y); x-Koordinate, y-Koordinate, x-Achse, y-Achse; Funktionswert, Wertetabelle, Graph;
   steigend, fallend, konstant; Hochpunkt, Tiefpunkt. Uhrzeiten von 0 bis 24 Uhr. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { and, qty } = DE;
const punkt = (x, y) => `(${x} | ${y})`;
// «+ 3», «− 3» oder nichts (bei 0)
const plus = b => b === "0" ? "" : b.startsWith("−") ? " − " + b.slice(1) : " + " + b;
Object.assign(S, {
  // m7.fn.coordenadas, m7.fn.cuadrante
  fn_coord_q: "Welche Koordinaten hat der Punkt P?",
  fn_coord_f: ["x", "y"],
  fn_coord_s: (x, y) => `Zuerst kommt die x-Koordinate (waagerecht), dann die y-Koordinate (senkrecht): P = <b>${punkt(x, y)}</b>.`,
  fn_cuad_q: p => `Wo liegt der Punkt <b>${p.replace(", ", " | ")}</b>?`,
  fn_cuads: ["Im 1. Quadranten", "Im 2. Quadranten", "Im 3. Quadranten", "Im 4. Quadranten", "Auf einer Achse"],
  fn_cuad_s: (x, y, k) => k === 4 ? `Eine der Koordinaten ist 0. Der Punkt liegt also <b>auf einer Achse</b> (auf der ${x === 0 ? "y-Achse, der senkrechten" : "x-Achse, der waagerechten"}).`
    : `Die x-Koordinate ist ${x > 0 ? "positiv (nach rechts)" : "negativ (nach links)"}, die y-Koordinate ist ${y > 0 ? "positiv (nach oben)" : "negativ (nach unten)"}. Die Vorzeichen sind ${["(+ | +)", "(− | +)", "(− | −)", "(+ | −)"][k]}: Der Punkt liegt im <b>${k + 1}. Quadranten</b>.`,
  // m7.fn.imagen, m7.fn.tabla, m7.fn.formula, m7.fn.grafica
  fn_img_q: (f, k) => `Welchen Funktionswert hat die Funktion <b>y = ${f}</b> für <b>x = ${k}</b>?`,
  fn_img_s: (e, r) => `Wir setzen den Wert von x in die Formel ein: y = ${e} = <b>${r}</b>.`,
  fn_tabla_q: (f, tbl) => `Welche Zahl fehlt in dieser Wertetabelle der Funktion <b>y = ${f}</b>?${tbl}`,
  fn_form_q: tbl => `Welche Formel passt zu dieser Wertetabelle?${tbl}`,
  fn_form_s: (f, a, b, ax, y2) => `Immer wenn x um 1 größer wird, wird y um ${a.startsWith("−") ? `${a.slice(1)} kleiner` : `${a} größer`}: In der Formel steht ${ax}. Für x = 0 ist y = ${b}: `
    + (b === "0" ? "Wir müssen nichts addieren oder subtrahieren" : b.startsWith("−") ? `Wir müssen ${b.slice(1)} subtrahieren` : `Wir müssen ${b} addieren`)
    + `. Die Formel ist <b>y = ${f}</b>. Probe mit x = 2: ${a} · 2${plus(b)} = ${y2} ✓`,
  fn_graf_q: k => `Lies am Graphen ab: Welchen Wert hat y für <b>x = ${k}</b>?`,
  fn_graf_s: (k, v, r) => v === 0 ? `Bei x = ${k} schneidet die Gerade genau die x-Achse: <b>y = 0</b>.` : `Wir gehen von x = ${k} nach ${v > 0 ? "oben" : "unten"} bis zur Geraden und lesen den Wert an der y-Achse ab: <b>y = ${r}</b>.`,
  // m7.fn.esfuncion: [Zuordnung, Funktion?, Begründung]
  fn_es: [
    ["Jeder Person wird ihr Alter zugeordnet.", true, "Jede Person hat genau ein Alter (niemand ist zugleich 12 und 13 Jahre alt)"],
    ["Jeder Zahl wird ihr Doppeltes zugeordnet.", true, "Jede Zahl hat genau ein Doppeltes: Zur 7 gehört die 14"],
    ["Jedem Tag des Jahres wird die Höchsttemperatur in deiner Stadt zugeordnet.", true, "Jeder Tag hat genau eine Höchsttemperatur"],
    ["Jeder Zahl wird ihr Quadrat zugeordnet.", true, "Jede Zahl hat genau ein Quadrat: Zur −3 gehört die 9 (auch zur 3 gehört die 9, aber das ist erlaubt)"],
    ["Jedem Kind der Klasse wird seine Punktzahl im letzten Mathetest zugeordnet.", true, "Jedes Kind hat in diesem Test genau eine Punktzahl bekommen"],
    ["Jeder ganzen Zahl wird ihr Nachfolger zugeordnet.", true, "Jede ganze Zahl hat genau einen Nachfolger: Zur 8 gehört die 9"],
    ["Jedem Kind der Klasse wird sein Geburtsdatum zugeordnet.", true, "Jedes Kind hat genau ein Geburtsdatum"],
    ["Jeder positiven Zahl werden die Zahlen zugeordnet, deren Quadrat sie ist (zum Beispiel gehören zur 9 die 3 und die −3).", false, "Zur 9 gehören zwei Zahlen, die 3 und die −3"],
    ["Jedem Alter werden die Personen zugeordnet, die so alt sind.", false, "Zum Alter 12 Jahre gehören sehr viele Personen"],
    ["Jedem Buchstaben werden die Wörter zugeordnet, die mit ihm beginnen.", false, "Zum Buchstaben M gehören viele Wörter (Mond, Maus, Musik …)"],
    ["Jeder natürlichen Zahl werden ihre Teiler zugeordnet.", false, "Zur 6 gehören mehrere Teiler: 1, 2, 3 und 6"],
    ["Jeder Mutter werden ihre Kinder zugeordnet.", false, "Eine Mutter kann mehrere Kinder haben"],
  ],
  fn_es_q: s => `<i>${s}</i><br>Ist diese Zuordnung eine Funktion? (Tipp: Wenn du den ersten Wert kennst, weißt du dann genau, welcher zweite Wert dazugehört?)`,
  fn_es_s: (ok, why) => ok ? `<b>Ja</b>. ${why}. Zu jedem Wert gehört <b>genau ein</b> anderer Wert, also ist es eine Funktion.`
    : `<b>Nein</b>. ${why}. Bei einer Funktion gehört zu jedem Wert <b>genau ein</b> Funktionswert, also ist es keine Funktion.`,
  // m7.fn.describir: Temperatur an einem Tag
  fn_temp_ejes: ["Uhrzeit", "°C"],
  fn_temp: {
    q: [
      "Der Graph zeigt die Temperatur an einem Tag. Um wie viel Uhr war es am wärmsten?",
      "Der Graph zeigt die Temperatur an einem Tag. Wie hoch war die tiefste Temperatur (in °C)?",
      "Der Graph zeigt die Temperatur an einem Tag. Von wann bis wann war sie steigend?",
      "Der Graph zeigt die Temperatur an einem Tag. Um wie viel Grad ist sie vom Tiefpunkt bis zum Hochpunkt gestiegen?",
      h => `Der Graph zeigt die Temperatur an einem Tag. Wie viel Grad waren es um ${h} Uhr (in °C)?`,
    ],
    f: ["Von … Uhr", "Bis … Uhr"],
    s: [
      (h, M) => `Der Hochpunkt ist der höchste Punkt des Graphen: ${M} °C. Wir gehen von dort senkrecht zur waagerechten Achse: Es war um <b>${h} Uhr</b> am wärmsten. (Achtung: Die Uhrzeit ist der Wert von x, die Temperatur der Wert von y.)`,
      (h, m) => `Der Tiefpunkt ist der tiefste Punkt des Graphen, um ${h} Uhr. Wir gehen von dort waagerecht zur senkrechten Achse: <b>${m} °C</b>.`,
      (a, b, m, M) => `Steigend ist die Temperatur dort, wo die Linie von links nach rechts nach oben geht: vom Tiefpunkt (${m} °C um ${a} Uhr) bis zum Hochpunkt (${M} °C um ${b} Uhr), also von <b>${a} Uhr</b> bis <b>${b} Uhr</b>.`,
      (M, mt, m, r) => `Hochpunkt: ${M} °C. Tiefpunkt: ${mt} °C. Unterschied: ${M} − ${m < 0 ? `(${mt}) = ${M} + ${-m}` : mt} = <b>${r} Grad</b>.`,
      (h, t) => `Wir suchen ${h} Uhr auf der waagerechten Achse, gehen senkrecht bis zum Graphen und lesen die Temperatur ab: <b>${t} °C</b>.`,
    ],
  },
  // m7.fn.pertenece
  fn_pert: {
    q: (x, y, f) => `Liegt der Punkt <b>${punkt(x, y)}</b> auf dem Graphen von <b>y = ${f}</b>?`,
    s: (x, e, y0, y, yes) => `Wir setzen x = ${x} in die Formel ein: y = ${e} = ${y0}. ` + (yes ? "Das ist genau die y-Koordinate des Punkts. <b>Ja</b>, er liegt auf dem Graphen." : `Die y-Koordinate des Punkts ist aber ${y}. <b>Nein</b>, er liegt nicht auf dem Graphen.`),
    unir_q: t => `<i>${t}</i><br>Verbindet man im Graphen dieser Situation die Punkte mit einer Linie, oder lässt man sie einzeln stehen?`,
    unir_opts: ["Man verbindet sie mit einer Linie.", "Man lässt sie einzeln stehen."],
    // [Situation, stetig?, Begründung]
    sit: [
      ["Anzahl der gekauften Kinokarten und Preis", false, "Man kauft nur ganze Karten (1, 2, 3 …), „zweieinhalb Karten“ gibt es nicht"],
      ["Zeit und Wassermenge in einem Behälter, der gerade gefüllt wird", true, "Das Wasser läuft ohne Pause: Auch in jedem Augenblick zwischen der 2. und der 3. Minute ist Wasser im Behälter"],
      ["Anzahl der Kinder in einer Klasse und Anzahl der Tische, die sie braucht", false, "Kinder und Tische zählt man mit ganzen Zahlen"],
      ["Uhrzeit und Temperatur in einem Zimmer", true, "Die Temperatur ändert sich ohne Sprünge, und es gibt sie in jedem Augenblick, auch um Viertel nach zehn"],
      ["Kilogramm Obst und Preis, wenn man das Obst selbst abwiegt", true, "Man kann auch 1,5 kg oder 2,3 kg kaufen: Zu jeder Menge dazwischen gehört ein Preis"],
      ["Anzahl der gekauften Kugelschreiber und Preis", false, "Man kann keinen halben Kugelschreiber kaufen"],
      ["Zeit und Höhe einer Pflanze im Laufe eines Monats", true, "Die Pflanze wächst nach und nach und ohne Sprünge: In jedem Augenblick hat sie eine Höhe"],
      ["Anzahl der Geschwister und Anzahl der Geschenke zu Weihnachten", false, "Geschwister und Geschenke zählt man mit ganzen Zahlen"],
      ["Zeit und zurückgelegte Strecke bei einer Zugfahrt", true, "Der Zug kommt an jeder Stelle der Strecke vorbei, ohne eine zu überspringen"],
    ],
    unir_s: (cont, why) => cont ? `${why}. Auch die Werte dazwischen sind sinnvoll: <b>Man verbindet die Punkte mit einer Linie</b>.` : `${why}. Zwischen zwei Punkten gibt es keine sinnvollen Werte: <b>Man lässt sie einzeln stehen</b>.`,
  },
  // m7.fn.interpretar
  fn_int_q: [
    t => "Dieser Graph zeigt, wie weit Leo bei einem Spaziergang von zu Hause entfernt ist. Wie viele Minuten lang ist er insgesamt stehen geblieben?",
    t => "Dieser Graph zeigt, wie weit Leo bei einem Spaziergang von zu Hause entfernt ist. Wie viele Meter war er höchstens von zu Hause entfernt?",
    t => `Dieser Graph zeigt, wie weit Leo bei einem Spaziergang von zu Hause entfernt ist. Wie viele Meter war er nach ${qty(t, "Minute", "d")} von zu Hause entfernt?`,
  ],
  fn_int_s: [
    (p, st) => st.length ? `Wo die Linie waagerecht ist, ändert sich die Entfernung nicht: Leo steht still. ${st.length === 1 ? "Das kommt einmal vor" : `Das kommt ${DE.times(st.length)} vor`}: ${and(st.map(([a, b]) => `von Minute ${a} bis Minute ${b} (${b - a} min)`))}. Insgesamt sind es <b>${p} Minuten</b>.`
      : "Die Linie ist nirgends waagerecht: Leo ist kein einziges Mal stehen geblieben (<b>0 Minuten</b>).",
    m => `Der höchste Punkt des Graphen zeigt die größte Entfernung: <b>${m} m</b>.`,
    (t, d) => `Wir gehen bei ${t} Minuten senkrecht nach oben bis zum Graphen und lesen links ab: <b>${d} m</b>.`,
  ],
  fn_ejes: ["Minuten", "Meter"],
});
DE.wrap(S);
})();
