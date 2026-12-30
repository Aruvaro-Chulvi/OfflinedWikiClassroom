/* WikiAula — Texte von gen/mat3.js (Mathematik, Klasse 3; einige Generatoren auch in Klasse 4 und 5), auf Deutsch.
   Rechnen im Heft nach deutscher Art (Glossar, Teil Q): Übertrag, Entbündeln, Malnehmen ab den Zehnern. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m3 = G.m3 || {};
const DE = window.WA.I18N.de.gram;
const { qty, cap } = DE;
Object.assign(S, {
  // m3.circulo
  diam_q: r => `Ein Kreis hat einen Radius von ${r} cm. Wie lang ist sein Durchmesser (in cm)?`,
  diam_s: (r, d) => `Der Durchmesser ist doppelt so lang wie der Radius: 2 · ${r} = ${d}, also <b>${d} cm</b>.`,
  rad_q: d => `Ein Kreis hat einen Durchmesser von ${d} cm. Wie lang ist sein Radius (in cm)?`,
  rad_s: (d, r) => `Der Radius ist halb so lang wie der Durchmesser: ${d} : 2 = ${r}, also <b>${r} cm</b>.`,
  cc_q: ["Wie heißt die geschlossene gekrümmte Linie, die den Rand eines Rades bildet?", "Wie heißt die ebene Fläche, die innerhalb eines Kreises liegt, wie die Oberseite einer Münze?"],
  cc_o: ["Kreislinie", "Kreisfläche"],
  cc_s: ["Es ist nur der Rand, also eine Linie: die <b>Kreislinie</b>.", "Es ist die Fläche innerhalb der Linie: die <b>Kreisfläche</b>."],
});
// m3.simetria
S.SI = {
  // [Name, Achsen, warum, Bild («txt» = der Buchstabe: der Name muss mit ihm enden)]
  figs: [["ein Quadrat", 4, "eine senkrechte, eine waagerechte und die beiden Diagonalen", "sq"], ["dieses Rechteck", 2, "eine senkrechte und eine waagerechte; faltet man an einer Diagonale, passen die Hälften nicht aufeinander", "rect"],
    ["ein gleichseitiges Dreieck", 3, "von jeder Ecke eine zur Mitte der gegenüberliegenden Seite", "eq"], ["dieses gleichschenklige Dreieck", 1, "nur die von der Spitze zur Mitte der Grundseite", "iso"],
    ["ein Dreieck mit drei verschieden langen Seiten", 0, "Beim Falten passen nie zwei Hälften aufeinander", "esc"], ["diese Raute", 2, "ihre beiden Diagonalen", "rombo"],
    ["dieses Trapez", 1, "eine senkrechte durch die Mitte", "trap"], ["der Buchstabe A", 1, "eine senkrechte durch die Mitte", "txt"], ["der Buchstabe H", 2, "eine senkrechte und eine waagerechte", "txt"],
    ["der Buchstabe E", 1, "eine waagerechte durch die Mitte", "txt"], ["der Buchstabe F", 0, "Beim Falten passen nie zwei Hälften aufeinander", "txt"], ["der Buchstabe T", 1, "eine senkrechte durch die Mitte", "txt"],
    ["der Buchstabe X", 2, "eine senkrechte und eine waagerechte", "txt"], ["der Buchstabe L", 0, "Beim Falten passen nie zwei Hälften aufeinander", "txt"], ["der Buchstabe M", 1, "eine senkrechte durch die Mitte", "txt"]],
  ejes_q: n => `Wie viele Symmetrieachsen hat ${n}?`,
  ejes_s: (n, a, why) => `${cap(n)} hat <b>${a}</b> ${DE.noun("Symmetrieachse", a)}: ${why}.`,
  punto_q: c => `Der blaue Punkt liegt in Spalte ${c}, und die rote Linie ist die Symmetrieachse. In welcher Spalte liegt sein Spiegelpunkt?`,
  punto_s: (c, e, d, tc) => `Vom Punkt bis zur Achse ${d === 1 ? `ist es 1 Kästchen (Spalte ${c})` : `sind es ${qty(d, "Kästchen")} (Spalte ${c} bis ${e})`}. Der Spiegelpunkt liegt auf der anderen Seite ${d === 1 ? "auch 1 Kästchen" : `ebenfalls ${qty(d, "Kästchen")}`} weit, in derselben Zeile: Spalte <b>${tc}</b>.`,
  hor_q: "Ist das Bild symmetrisch zur roten waagerechten Linie?",
  hor_o: ["Ja", "Nein"],
  hor_s: ["Faltet man an der roten Linie, liegt die obere Hälfte genau auf der unteren: <b>Ja</b>, es ist symmetrisch.", "Faltet man an der roten Linie, hat mindestens ein Kästchen keinen Partner auf der anderen Seite: <b>Nein</b>, es ist nicht symmetrisch."],
};
// ═════ Klasse 4: fraccomp, propmult, tiempo, graficos ═════
const hm3 = (h, m) => `${h}:${String(m).padStart(2, "0")}`;
const uhr3 = (h, m) => `${hm3(h, m)}\u00a0Uhr`;
const min3 = n => qty(n, "Minute");
const lang3 = d => d < 60 ? min3(d) : `${qty(Math.floor(d / 60), "Stunde")}${d % 60 ? ` und ${min3(d % 60)}` : ""}`;
const VON = ["Eine Folge der Zeichentrickserie", "Das Training", "Der Film"];
// Zeitsprünge vorwärts: zuerst ganze Stunden, dann bis zur vollen Stunde, dann der Rest
function schritte(h, m, d) {
  const out = [];
  let H = h, M = m, left = d;
  while (left >= 60) { H++; left -= 60; out.push(`${uhr3(H - 1, M)} + 1 Stunde → ${uhr3(H, M)}`); }
  if (left && M + left >= 60 && M) { const a = 60 - M; out.push(`${uhr3(H, M)} + ${min3(a)} → ${uhr3(H + 1, 0)}`); H++; M = 0; left -= a; }
  if (left) { out.push(`${uhr3(H, M)} + ${min3(left)} → ${uhr3(H, M + left)}`); }
  return out.join("<br>");
}
Object.assign(S, {
  // m3.fraccomp
  fc_q: (a, c, b, d) => `Wähle das richtige Zeichen: <b>${a}/${c} ☐ ${b}/${d}</b>`,
  fc_s1: (a, b, c, k) => `Die Nenner sind gleich, also sind alle Stücke gleich groß. Der Bruch mit mehr Stücken ist größer: <b>${a}/${c} ${k ? "&lt;" : "&gt;"} ${b}/${c}</b>.`,
  fc_s2: (a, c, d, k) => `Die Zähler sind gleich. Je mehr Teile ein Ganzes hat, desto kleiner ist jedes Teil: <b>${a}/${c} ${k ? "&lt;" : "&gt;"} ${a}/${d}</b>.`,
  // m3.propmult
  facil_q: e => `Rechne möglichst geschickt: <b>${e}</b>.`,
  facil_s: (p, q, pq, m, r) => `Wir suchen zwei Partnerzahlen, die zusammen eine glatte Zahl ergeben: ${p} · ${q} = ${pq}. Dann rechnen wir ${pq} · ${m} = <b>${r}</b>. (Faktoren darf man vertauschen und beliebig verbinden, das Ergebnis bleibt gleich.)`,
  partir_q: (m, n) => `Berechne <b>${m} · ${n}</b>. Zerlege dazu ${n} in 10 + ${n - 10}.`,
  partir_s: (m, c, a, b, r) => `Wir zerlegen ${10 + c} in 10 + ${c}: ${m} · 10 = ${a} und ${m} · ${c} = ${b}. Dann addieren wir: ${a} + ${b} = <b>${r}</b>.`,
  hueco_q: e => `Welche Zahl gehört in die Lücke? <b>${e}</b>`,
  pm_dist_s: (m, c) => `Verteilungsgesetz: Wir zerlegen ${10 + c} in 10 + ${c}, multiplizieren jeden Teil mit ${m} und addieren: ${m} · ${10 + c} = ${m} · 10 + ${m} · ${c}. In die Lücke gehört <b>${c}</b>.`,
  pm_s: ["Vertauschungsgesetz: Vertauschen wir die Faktoren, bleibt das Produkt gleich.", "Verbindungsgesetz: Es ist egal, welche Faktoren wir zuerst multiplizieren.", "Verteilungsgesetz: Statt eine Summe zu multiplizieren, können wir jeden Summanden multiplizieren und dann addieren.", "Multiplizieren wir eine Zahl mit 1, bleibt sie gleich. In die Lücke gehört <b>1</b>.", "Multiplizieren wir eine Zahl mit 0, ist das Ergebnis immer <b>0</b>."],
  // m3.tiempo
  minSolo: true,   // dauert es weniger als eine Stunde, gibt es nur das Feld für die Minuten
  hm_f: ["Stunden", "Minuten"],
  hora_q: "Wie spät ist es auf der Uhr? Schreibe die Stunden und die Minuten auf.",
  hora_s: (h, m) => {
    const a = m % 5 ? `Der lange Zeiger steht ${qty(m % 5, "Strich|m|Striche")} hinter der ${Math.floor(m / 5) || 12}: ${m > 5 ? `${Math.floor(m / 5)} · 5 + ${m % 5} = ${m}, also ${min3(m)}` : min3(m)}.` : m ? `Der lange Zeiger steht auf der ${m / 5}: ${m / 5} · 5 = ${m}, also ${min3(m)}.` : "Der lange Zeiger steht auf der 12: Es ist eine volle Stunde.";
    const b = m ? `Der kurze Zeiger steht zwischen der ${h} und der ${h % 12 + 1}, also ist ${h} Uhr schon vorbei.` : `Der kurze Zeiger steht auf der ${h}.`;
    return `${b} ${a} Es ist <b>${uhr3(h, m)}</b>.`;
  },
  // dice: richtig. diceY und diceMenos schreibt der Generator nur in die falschen Antworten: nie die richtige Uhrzeit
  dice: (h, m) => DE.clock(h, m),
  diceY: (h, m) => m === 30 ? DE.clock((h + 9) % 12 + 1, 30) : DE.clock(h, m < 30 ? m : 60 - m),
  diceMenos: (h, m) => DE.clock((h + 10) % 12 + 1, 60 - m),
  dice_q: t => `Wie sagt man die Uhrzeit <b>${t} Uhr</b>?`,
  dice_s: (h, m, good) => {
    const n = h % 12 + 1, half = `Um ${uhr3(h, 30)} ist die Hälfte der Stunde bis ${n} Uhr vorbei`;
    const why = m === 30 ? `${half}. Das nennt man „halb“ und dazu die nächste Stunde` : m === 25 || m === 35 ? `${half}. ${uhr3(h, m)} ist 5 Minuten ${m < 30 ? "davor" : "danach"}` : m === 15 ? `Seit ${h} Uhr ist eine Viertelstunde vergangen` : m === 45 ? `Bis ${n} Uhr fehlt noch eine Viertelstunde` : m < 30 ? `Seit ${h} Uhr sind ${m} Minuten vergangen` : `Bis ${n} Uhr fehlen noch 60 − ${m} = ${60 - m} Minuten`;
    return `${why}: <b>${good}</b>.`;
  },
  h24_q: (h, m) => `Die Zeigeruhr zeigt ${uhr3(h, m)}. Es ist ${h < 5 ? "Nachmittag" : h < 10 ? "Abend" : "Nacht"}. Was zeigt eine Digitaluhr mit 24 Stunden?`,
  h24_s: (h, m) => `Ab 1 Uhr nachmittags rechnen wir zu den Stunden 12 dazu: ${h} + 12 = ${h + 12}. Die Digitaluhr zeigt <b>${hm3(h + 12, m)}</b>.`,
  dur_q: (h, m, d, c) => `${VON[c == null ? 2 : c]} beginnt um ${uhr3(h, m)} und dauert ${lang3(d)}. Um wie viel Uhr ist Schluss?`,
  dur_s: (h, m, d, H2, M2) => `Wir rechnen in Zeitsprüngen:<br>${schritte(h, m, d)}<br>Schluss ist um <b>${uhr3(H2, M2)}</b>.`,
  cuanto_q: (h, m, H2, M2, c) => `${VON[c]} beginnt um ${uhr3(h, m)} und endet um ${uhr3(H2, M2)}. Wie lange dauert ${c === 0 ? "sie" : c === 1 ? "es" : "er"}?`,
  cuanto_s: (h, m, H2, M2, d) => `Wir rechnen in Zeitsprüngen von ${uhr3(h, m)} bis ${uhr3(H2, M2)}:<br>${schritte(h, m, d)}<br>Zusammen: <b>${d < 60 ? `${d} min` : `${Math.floor(d / 60)} h${d % 60 ? ` ${d % 60} min` : ""}`}</b>.`,
  // m3.graficos (Mehrzahl; kurze Namen: die Beschriftung der Säulen ist 56 px breit)
  cats: ["Hunde", "Katzen", "Fische", "Vögel", "Hamster"],
  gb_q: c => `Das Diagramm zeigt die Haustiere der Kinder einer Schule. Wie viele <b>${c}</b> sind es? (Achte auf die Skala.)`,
  gb_s: (step, c, v) => `Von einer Linie zur nächsten sind es ${step}. Die Säule „${c}“ ${v % step ? `endet genau in der Mitte zwischen ${v - v % step} und ${v - v % step + step}` : `reicht bis ${v}`}: Es sind <b>${v} ${c}</b>.`,
  gp_q: (c, e) => `Das Bilddiagramm zeigt die Haustiere der Kinder einer Schule. Jeder Stern steht für ${e} Tiere. Wie viele <b>${c}</b> sind es?`,
  gp_s: (c, n, e, half, r) => `In der Zeile „${c}“ ${n === 1 ? "steht 1 ganzer Stern" : `stehen ${n} ganze Sterne`}${half ? ` und ein halber: ${n} · ${e} = ${n * e}. Der halbe Stern steht für ${e / 2 === 1 ? "1 Tier" : `${e / 2} Tiere`}: ${n * e} + ${e / 2} = ${r}` : `: ${n} · ${e} = ${r}`}, also <b>${r} ${c}</b>.`,
  gd_q: (a, b) => `Das Diagramm zeigt die Haustiere der Kinder einer Schule. Wie viele ${a} gibt es mehr als ${b}?`,
  gd_s: (a, b, r) => `${a} − ${b} = <b>${r}</b>.`,
  gt_q: "Das Diagramm zeigt die Haustiere der Kinder einer Schule. Wie viele Haustiere sind es insgesamt?",
  gt_s: (sum, r) => `${sum} = ${r}, also <b>${r} Haustiere</b>.`,
});
// ═════ Klasse 3: Zahlen, Rechnen, Brüche, Größen, Geometrie, Zufall (Kapitel 1–8) ═════
const { v, noun } = DE;
const ST3 = ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender"];
// ein halbes, ein viertel, drei viertel und eineinhalb mal 1000
const WIE3 = r => ({ 500: "Ich nehme die Hälfte davon: 1000 : 2", 250: "Ich nehme ein Viertel davon: 1000 : 4", 750: "Ich nehme drei Viertel davon: 1000 : 4 = 250, und 3 · 250", 1500: "Dazu kommt noch die Hälfte davon: 1000 + 500" })[r];
// Behälter → was darin ist (jeder Behälter von S.paq gehört zu genau einer Sache)
const PAQ3 = { Schachtel: "Stift", Eierkarton: "Ei", Tablett: "Ei", "Tüte": "Sticker", Kiste: "Flasche", Packung: "Keks", Regal: "Buch", Reihe: "Platz" };
const semi = s => String(s).replace(/, | · /g, "; ");   // «·» heißt hier «mal»: nie zwischen den Zahlen einer Aufzählung
const undL = s => DE.and(String(s).split(", "));
// Überträge und Entbündeln in Worten: von der Stelle p + 1 + z aus, der Reihe nach bis zur Stelle p
function entb3(p, z) {
  if (!z) return `Ich entbündele einen ${ST3[p + 1]}`;
  const leer = Array.from({ length: z }, (_, i) => `keine ${ST3[p + 1 + i]}`), kette = [];
  for (let i = p + z; i >= p; i--) kette.push(`einen ${i === p + z ? ST3[i + 1] : "davon"} in 10 ${ST3[i]}`);
  return `Es sind ${DE.and(leer)} da. Ich entbündele ${DE.and(kette)}`;
}
Object.assign(S, {
  // 14 Namen in dieser Reihenfolge: Der Generator erkennt am Platz, wer ein Mädchen ist (0, 2, 4, 6, 8, 10 und 12)
  nombres: ["Lucia", "Hugo", "Sarah", "Leo", "Nora", "Matteo", "Alma", "Omar", "Ida", "Bruno", "Aylin", "Emre", "Linh", "Danilo"],
  // m3.millares, m3.decmillar
  pos: ["Einerstelle", "Zehnerstelle", "Hunderterstelle", "Tausenderstelle", "Zehntausenderstelle"],
  um_q: n => `Wie viele Tausender, Hunderter, Zehner und Einer hat die Zahl <b>${n}</b>?`,
  um_f: ["T", "H", "Z", "E"],
  um_s: (n, d) => `${n} = ${d[0]} T + ${d[1]} H + ${d[2]} Z + ${d[3]} E = ${d[0] * 1000} + ${d[1] * 100} + ${d[2] * 10} + ${d[3]}.`,
  cuantasd_q: n => `Wie viele <b>Zehner</b> stecken insgesamt in ${n}? (Gemeint sind alle Zehner, nicht nur die Ziffer an der Zehnerstelle.)`,
  cuantasd_s: (n, a, b, c, r) => `${v(a, "1 Tausender hat", `${a} Tausender haben`)} ${a * 100} Zehner, ${v(b, "1 Hunderter hat", `${b} Hunderter haben`)} ${b * 10} Zehner, und an der Zehnerstelle ${v(c, "steht noch 1", `stehen noch ${c}`)}: ${a * 100} + ${b * 10} + ${c} = <b>${r} Zehner</b>. Das sind ${r} Zehnerstäbe.`,
  cuantasc_q: n => `Wie viele <b>Hunderter</b> stecken insgesamt in ${n}? (Gemeint sind alle Hunderter, nicht nur die Ziffer an der Hunderterstelle.)`,
  cuantasc_s: (n, a, b, r) => `${v(a, "1 Tausender hat", `${a} Tausender haben`)} ${a * 10} Hunderter, und an der Hunderterstelle ${v(b, "steht noch 1", `stehen noch ${b}`)}: ${a * 10} + ${b} = <b>${r} Hunderter</b>. Das sind ${r} Hunderterplatten.`,
  desc_q: p => `Welche Zahl ist <b>${p}</b>?`,
  desc_s: (p, n) => `Ich addiere: ${p} = <b>${n}</b>.`,
  valor_q: (n, d) => `Welchen Wert hat die Ziffer <b>${d}</b> in der Zahl <b>${n}</b>?`,
  valor_s: (d, pos, w) => `Die ${d} steht an der ${pos}, also hat sie den Wert <b>${w}</b>.`,
  letras_q: w => `Schreibe mit Ziffern: <b>${w}</b>.`,
  letras2_q: n => `Wie liest man die Zahl <b>${n}</b>?`,
  letras_s: (w, n) => `Die Zahl <b>${n}</b> liest man <b>${w}</b>.`,
  // m3.comparar
  comp_q: (a, b) => `Wähle das richtige Zeichen: <b>${a} ☐ ${b}</b>`,
  comp_s: (st, a, b, k) => `${st} Also gilt: <b>${a} ${k ? "&lt;" : "&gt;"} ${b}</b>.`,
  comp_len: (a, la, b, lb) => `${a} hat ${la === 5 ? "fünf" : "vier"} Ziffern und ${b} hat ${lb === 5 ? "fünf" : "vier"}: Die Zahl mit mehr Ziffern ist größer.`,
  comp_eq: (p, x) => `${ST3[p]}: ${x} und ${x}, gleich.`,
  comp_dif: (p, x, y) => `${ST3[p]}: ${x} und ${y}, verschieden! ${x} ${x > y ? "&gt;" : "&lt;"} ${y}.`,
  ordenar_q: s => `Ordne die Zahlen <b>von der kleinsten zur größten</b>: ${semi(s)}`,
  ordenar_s: (s1, s2, s3, r) => `Ich vergleiche immer zwei Zahlen und beginne links.<br>${s1}<br>${s2}<br>${s3}<br>Richtig geordnet: <b>${r}</b>.`,
  mayor_q: s => `Welche Zahl ist <b>am größten</b>? ${semi(s)}`,
  menor_q: s => `Welche Zahl ist <b>am kleinsten</b>? ${semi(s)}`,
  orden_s: (s, r) => `Geordnet: ${semi(s)}. Die gesuchte Zahl ist <b>${r}</b>.`,
  // m3.redondeo
  redp: ["Zehner", "Hunderter", "Tausender"],
  red_q: (n, p) => `Runde <b>${n}</b> auf ${p}.`,
  red_s: (p, look, up, nine, r) => `Ich runde auf ${ST3[p]}. Also schaue ich auf die Ziffer rechts daneben, an der ${S.pos[p - 1]}: Dort steht ${look === 0 ? "eine 0" : `die ${look}`}. ` +
    (up ? `Bei 5, 6, 7, 8 und 9 runde ich auf. ${nine ? `Aus 9 ${ST3[p]}n werden 10, und 10 ${ST3[p]} sind 1 ${ST3[p + 1]} mehr! Darum ändert sich auch die Ziffer links daneben` : `Es ist 1 ${ST3[p]} mehr`}.` : `Bei 0, 1, 2, 3 und 4 runde ich ab: Die Ziffer an der ${S.pos[p]} bleibt gleich.`) +
    ` Rechts davon schreibe ich nur Nullen: <b>${r}</b>.`,
  // m3.ordinales
  ord: ["erste", "zweite", "dritte", "vierte", "fünfte", "sechste", "siebte", "achte", "neunte", "zehnte", "elfte", "zwölfte",
    "dreizehnte", "vierzehnte", "fünfzehnte", "sechzehnte", "siebzehnte", "achtzehnte", "neunzehnte", "zwanzigste"],
  ord_q: n => `Wie liest man die Ordnungszahl <b>${n}.</b>?`,
  ord_s: (n, w) => `Die Ordnungszahl <b>${n}.</b> liest man <b>${w}</b>.`,
  ord2_q: w => `Schreibe die Ordnungszahl <b>${w}</b> mit Ziffern (nur die Zahl, ohne den Punkt).`,
  ord2_s: (n, w) => `<b>${cap(w)}</b> gehört zu Platz ${n}: Man schreibt <b>${n}.</b> mit einem Punkt.` + (n > 12 && n < 20 ? ` In „${w}“ steckt die Zahl ${w.slice(0, -2)}.` : n === 20 ? " Ab 20 endet die Ordnungszahl auf „-ste“." : ""),
  fila_q: (N, t, k) => `In einer Schlange stehen ${t} Personen. ${N} steht von vorn an ${k}. Stelle. An wievielter Stelle steht ${N} von hinten gezählt?`,
  fila_s: (t, k, r, fem) => `Hinter ${fem ? "ihr" : "ihm"} ${v(t - k, "steht", "stehen")} ${t} − ${k} = ${qty(t - k, "Person")}. Von hinten gezählt steht ${fem ? "sie" : "er"} also an Stelle ${t - k} + 1 = <b>${r}</b>.`,
  // m3.sumaresta
  op_q: e => `Berechne <b>${e}</b>.`,
  op_s: (add, r) => `Ich addiere schriftlich und beginne bei den Einern. Ergebnis: <b>${r}</b>.`,
  su_col: (p, x, y, carry, s, last) => {
    const terms = [x, y].filter(z => z !== null).concat(carry ? [1] : []);
    if (terms.length === 1 && !carry) return `${ST3[p]}: Hier steht nur eine ${s}. Ich schreibe <b>${s}</b>.`;
    const re = terms.length > 1 ? `${terms.join(" + ")} = ${s}` : `Hier steht nur der Übertrag 1`;
    return `${ST3[p]}: ${re}. ${s < 10 ? `Ich schreibe <b>${s}</b>.` : last ? `Es kommt keine Spalte mehr, also schreibe ich <b>${s}</b>.` : `Ich schreibe <b>${s % 10}</b> und übertrage 1.`}`;
  },
  suma_s: (st, r) => `Ich schreibe die Zahlen untereinander und beginne bei den Einern. Kommt in einer Spalte 10 oder mehr heraus, schreibe ich die Einer davon auf und übertrage 1 in die nächste Spalte links.<br>${st.join("<br>")}<br>Ergebnis: <b>${r}</b>.`,
  // Abziehen mit Entbündeln (Glossar Q2). carry: von dieser Stelle wurde schon einer entbündelt; war oben eine 0, sind es danach 9
  rs_col: (p, top, b0, has, carry, borrow, r, lead, z) => {
    const neun = carry && top === 0, t = neun ? 9 : carry ? top - 1 : top;
    const pre = neun ? "Nach dem Entbündeln sind es oben 9. " : carry ? `Oben ${v(t, "ist es nur noch 1", t ? `sind es nur noch ${t}` : "bleibt 0")}. ` : "";
    if (!has) return lead && !t ? `${ST3[p]}: ${pre}Eine 0 ganz vorn schreibt man nicht.` : `${ST3[p]}: ${pre}Unten steht nichts. Ich schreibe <b>${t}</b>.`;
    if (borrow && !neun) return `${ST3[p]}: ${pre}${t} − ${b0} geht nicht. ${entb3(p, z)}: ${t + 10} − ${b0} = <b>${r}</b>.`;
    return `${ST3[p]}: ${pre}${t} − ${b0} = ${lead ? `${r}. Eine 0 ganz vorn schreibt man nicht` : `<b>${r}</b>`}.`;
  },
  resta_s: (steps, a, b, r) => `Ich schreibe die Zahlen untereinander und beginne bei den Einern. Reicht es oben nicht, entbündele ich an der nächsten Stelle links.<br>${steps.join("<br>")}<br>${a} − ${b} = <b>${r}</b>. Probe: ${r} + ${b} = ${a}.`,
  est_q: (e, p) => `Überschlage <b>${e}</b>. Runde dazu beide Zahlen auf ${p}.`,
  est_s: (a, b, add, e, exact) => `Ich runde und rechne: ${a} ${add ? "+" : "−"} ${b} = <b>${e}</b>. (Das genaue Ergebnis ist ${exact}: ${e === exact ? "Der Überschlag trifft es genau!" : "Der Überschlag liegt in der Nähe."})`,
  // m3.problemas (Zahlen kommen als Text)
  pb_q: [
    (N, a, b, c) => `Eine Bücherei hat ${a} Bücher. Am Montag werden ${b} ausgeliehen und am Dienstag ${c}. Wie viele Bücher stehen noch in den Regalen?`,
    (N, n, p, pay) => `${N} kauft ${qty(n, "Kino+Karte")} für je ${p}\u00a0€ und bezahlt mit ${pay}\u00a0€. Wie viel Euro Rückgeld bekommt ${N}?`,
    (a, b) => `Ein Bauernhof erntet im ersten Jahr ${a}\u00a0kg Kartoffeln und im zweiten Jahr ${b}\u00a0kg mehr. Wie viel Kilogramm sind es in beiden Jahren zusammen?`,
    (f, m, g) => `In einem Theater gibt es ${f} Reihen mit je ${m} Plätzen. ${g} Plätze sind besetzt. Wie viele Plätze sind noch frei?`],
  pb_s: [
    (a, b, c, p, r) => `Nach dem Montag sind noch ${a} − ${b} = ${p} Bücher da. Nach dem Dienstag sind es ${p} − ${c} = <b>${r} Bücher</b>.`,
    (n, p, t, pay, r) => `Die Karten kosten ${n} · ${p}\u00a0€ = ${t}\u00a0€. Das Rückgeld ist ${pay}\u00a0€ − ${t}\u00a0€ = <b>${r}\u00a0€</b>.`,
    (a, b2, r) => `Im zweiten Jahr sind es ${b2}\u00a0kg. In beiden Jahren zusammen: ${a}\u00a0kg + ${b2}\u00a0kg = <b>${r}\u00a0kg</b>.`,
    (f, m, t, g, r) => `Insgesamt gibt es ${f} · ${m} = ${t} Plätze. Frei ${r === 1 ? "ist" : "sind"} noch ${t} − ${g} = <b>${r} ${r === 1 ? "Platz" : "Plätze"}</b>.`],
  // m3.mult1, mult10, mult2, probmult
  mu_col: (p, x, b, carry, w, last) => {
    const re = carry ? `${x} · ${b} = ${x * b}, dazu ${carry === 1 ? "die 1" : `die ${carry}`} vom Übertrag: ${w}` : `${x} · ${b} = ${w}`;
    return `${ST3[p]}: ${re}. ${last ? `Es kommt keine Ziffer mehr, also schreibe ich <b>${w}</b>.` : w >= 10 ? `Ich schreibe <b>${w % 10}</b> und übertrage ${Math.floor(w / 10)}.` : `Ich schreibe <b>${w}</b>.`}`;
  },
  mult1_s: (st, r) => `Ich nehme jede Ziffer mal und beginne bei den Einern. Der Übertrag kommt immer erst nach dem Malnehmen dazu.<br>${st.join("<br>")}<br>Ergebnis: <b>${r}</b>.`,
  m10_s: (z, a, r) => `Beim Malnehmen mit 1${"0".repeat(z)} springt jede Ziffer von ${a} ${z === 1 ? "eine Stelle" : `${DE.count(z, "Stelle")} Stellen`} nach links. ${z === 1 ? "In die Lücke kommt eine Null" : `In die ${DE.count(z, "Stelle")} Lücken kommen Nullen`}: <b>${r}</b>.`,
  m10r_s: (d, b, p, nz, a, r) => `${a} sind ${d} ${nz === 1 ? "Zehner" : "Hunderter"}. Ich rechne zuerst ohne die ${nz === 1 ? "Null" : "Nullen"}: ${d} · ${b} = ${p}. Dann hänge ich ${nz === 1 ? "die Null" : "die zwei Nullen"} von ${a} wieder an: <b>${r}</b>.`,
  mult2_s: (a, d, u, pu, pd, r) => u === 0 ? `Ich rechne zuerst ohne die Null: ${a} · ${d} = ${a * d}. Dann hänge ich eine Null an: <b>${r}</b>.` : `Mal die Zehner: ${a} · ${d}0 = ${pd}. Mal die Einer: ${a} · ${u} = ${pu}. Ich addiere: ${pd} + ${pu} = <b>${r}</b>.`,
  // [Sache, Behälter, –, wie viele in einem sind (glaubwürdige Mengen)]
  paq: [["Stift", "Schachtel", 1, [12, 24, 36, 48]], ["Ei", "Eierkarton", 1, [6, 12]], ["Ei", "Tablett", 1, [30]], ["Sticker", "Tüte", 0, [5, 6, 8, 10]],
    ["Flasche", "Kiste", 1, [6, 12, 24]], ["Keks", "Packung", 0, [12, 16, 20, 24, 30, 36]], ["Buch", "Regal", 1, [15, 20, 25, 30, 35, 40]], ["Platz", "Reihe", 1, [14, 16, 18, 20, 22, 24]]],
  pmq: (n, cont, per, obj) => `Es gibt ${qty(n, cont)} mit je ${qty(per, obj, "d")}. Wie viele ${noun(obj, "pl")} sind es insgesamt?`,
  pms: (n, cont, per, a, b, steps) => `Das sind ${n} gleich große Gruppen (${qty(n, cont)}) mit je ${per}, also nehme ich mal. Die größere Zahl schreibe ich zuerst: ${a} · ${b}.<br>${steps}<br>Es sind <b>${qty(n * per, PAQ3[cont])}</b>.`,
  // m3.reparto, exacta, div1, prueba
  objs: [["Bonbon", 0], ["Murmel", 1], ["Sticker", 0], ["Keks", 1], ["Perle", 1], ["Bleistift", 0], ["Erdbeere", 1]],
  rep_q: (N, n, obj, k) => `${N} verteilt ${qty(n, obj, "a")} gerecht an ${qty(k, "Kind", "a")}. Wie viele ${noun(obj, "pl")} bekommt jedes Kind?`,
  rep_s: (n, k, r, obj) => `${n} : ${k} = ${r}, denn ${k} · ${r} = ${n}. Jedes Kind bekommt <b>${qty(r, obj, "a")}</b>.`,
  agr_q: (N, n, obj, k) => `${N} hat ${qty(n, obj, "a")} und füllt damit Tüten. In jede Tüte kommen ${qty(k, obj)}. Wie viele Tüten werden voll?`,
  agr_s: (n, k, r) => `Ich bilde Gruppen zu je ${k}: ${n} : ${k} = ${r}, denn ${k} · ${r} = ${n}. Es ${v(r, "wird", "werden")} <b>${qty(r, "Tüte")}</b> voll.`,
  ex_q: (D, d) => `Geht die Division <b>${D} : ${d}</b> auf, oder bleibt ein Rest?`,
  ex_o: ["Die Division geht auf", "Es bleibt ein Rest"],
  ex_s: (D, d, q, r) => `${D} = ${d} · ${q} + ${r}. Der Quotient ist ${q} und der Rest ist ${r}: ${r ? "<b>Es bleibt ein Rest</b>" : "<b>Die Division geht auf</b>"}.`,
  div_q: (D, d) => `Dividiere <b>${D} : ${d}</b>. Gib den Quotienten und den Rest an.`,
  div_f: ["Quotient", "Rest"],
  dv_dos: (a, d, n) => `${a} ist kleiner als ${d}: Das reicht nicht. Ich nehme zwei Ziffern: ${n}.`,
  dv_paso: (n, d, q, p, r) => `${d} passt ${DE.times(q)} in ${n}: Ich schreibe <b>${q}</b> in den Quotienten. ${d} · ${q} = ${p}, ${n} − ${p} = ${r}.`,
  dv_cero: (n, d) => `${d} passt nicht in ${n}, also nullmal: Ich schreibe <b>0</b> in den Quotienten. Es ${v(n, "bleibt", "bleiben")} ${n}.`,
  dv_baja: (c, n) => `Ich hole die ${c} herunter und habe ${n}.`,
  div1_s: (st, D, d, q, r) => `Ich teile Ziffer für Ziffer und beginne links.<br>${st.join("<br>")}<br>Der Quotient ist <b>${q}</b> und der Rest ist <b>${r}</b>. Probe: ${d} · ${q} + ${r} = ${D}.`,
  pr_q: (d, q, r) => `Bei einer Division ist der Divisor ${d}, der Quotient ${q} und der Rest ${r}. Wie heißt der Dividend?`,
  pr_s: (d, q, r, D) => `Dividend = Divisor · Quotient + Rest = ${d} · ${q} + ${r} = <b>${D}</b>.`,
  pr2_q: (D, d, q, r) => `Jemand rechnet <b>${D} : ${d} = ${q} Rest ${r}</b>. Stimmt das?`,
  pr2_o: ["Ja", "Nein"],
  pr2_s: (d, q, r, t, D, wrong) => `Ich mache die Probe: ${d} · ${q} + ${r} = ${t}. ${wrong ? `Das ist nicht ${D}: <b>Nein</b>, es stimmt nicht.` : `Das ist ${D}, und der Rest (${r}) ist kleiner als der Divisor (${d}): <b>Ja</b>, es stimmt.`}`,
  pr3_s: (d, q, r, D, q2, r2) => `Ich mache die Probe: ${d} · ${q} + ${r} = ${D}. Die Zahl passt, aber der Rest (${r}) ist nicht kleiner als der Divisor (${d}). Die ${d} passt noch einmal hinein: <b>Nein</b>, es stimmt nicht. Richtig ist ${D} : ${d} = ${q2} Rest ${r2}.`,
  // m3.fracdibujo, fracleer, fraccant
  globos: ["rot", "grün", "gelb"],
  fd_q: "Welcher Bruchteil der Figur ist angemalt?",
  frac_hint: "Schreibe den Bruch mit einem Schrägstrich, zum Beispiel 3/4.",
  fd_s: (n, d) => `Die Figur hat ${d} gleich große Teile (Nenner). Angemalt ${n === 1 ? "ist 1 Teil" : `sind ${n} Teile`} (Zähler): <b>${n}/${d}</b>.`,
  fd2_q: "Welcher Bruchteil der Figur ist <b>nicht</b> angemalt?",
  fd2_s: (n, d) => `Die Figur hat ${d} gleich große Teile. Angemalt ${n === 1 ? "ist 1 Teil" : `sind ${n} Teile`}. Nicht angemalt ${v(d - n, "ist", "sind")} ${d} − ${n} = ${qty(d - n, "Teil")}: <b>${d - n}/${d}</b>.`,
  fg_q: (d, n, c) => `Von ${qty(d, "Luftballon", "d")} ${n === 1 ? "ist 1" : `sind ${n}`} ${c}. Welcher Bruchteil der Luftballons ist ${c}?`,
  fg_s: (d, n, c) => `Die ganze Gruppe hat ${qty(d, "Luftballon", "a")} (Nenner). ${cap(c)} ${n === 1 ? "ist 1 davon" : `sind ${n} davon`} (Zähler): <b>${n}/${d}</b>.`,
  fq_ctx: [
    (n, d, N) => `Du hast ${N} Sticker und verschenkst ${n}/${d} davon. Wie viele Sticker verschenkst du?`,
    (n, d, N) => `Im Garten sind ${N} Erdbeeren reif, und ihr pflückt ${n}/${d} davon. Wie viele Erdbeeren pflückt ihr?`,
    (n, d, N) => `Ein Buch hat ${N} Seiten, und Nora hat schon ${n}/${d} davon gelesen. Wie viele Seiten hat sie gelesen?`,
    (n, d, N) => `Im Bus sitzen ${N} Kinder, und ${n}/${d} davon tragen eine Mütze. Wie viele Kinder tragen eine Mütze?`,
    (n, d, N) => `In einer Tüte sind ${N} Bonbons, und du gibst deinen Freunden ${n}/${d} davon. Wie viele Bonbons gibst du ihnen?`],
  fname: (n, d) => DE.frac(n, d),
  fl_q: w => `Schreibe den Bruch mit Zahlen: <b>${w}</b>.`,
  fl2_q: (n, d) => `Wie liest man den Bruch <b>${n}/${d}</b>?`,
  fl_s: (w, n, d) => `Den Bruch <b>${n}/${d}</b> liest man <b>${w}</b>. Zuerst kommt der Zähler (${n}). Der Nenner (${d}) sagt, wie die Teile heißen.`,
  fq_q: (n, d, N) => `Wie viel sind <b>${n}/${d} von ${N}</b>?`,
  fq_s: (N, d, p, n, r, c) => `Zuerst teile ich durch den Nenner: ${N} : ${d} = ${p}. Dann nehme ich mit dem Zähler mal: ${p} · ${n} = <b>${c == null ? r : qty(r, ["Sticker", "Erdbeere", "Seite", "Kind", "Bonbon"][c])}</b>.`,
  // m3.longitud, masa, capacidad
  conv_q: (w, a, b) => `Wie viele <b>${b}</b> sind <b>${w} ${a}</b>?`,
  conv_s: (a, f, b, w, r) => `1 ${a} = ${f} ${b}. Ich rechne ${w} · ${f} = ${r}, also ${w} ${a} = <b>${r} ${b}</b>.`,
  conv2_s: (a, f, b, w, r) => `1 ${a} = ${f} ${b}. Ich rechne ${w} : ${f} = ${r}, also ${w} ${b} = <b>${r} ${a}</b>.`,
  gr_w: ["ein halbes Kilo", "ein Viertelkilo", "ein Dreiviertelkilo", "eineinhalb Kilo"],
  gr_q: w => `Wie viel Gramm sind <b>${w}</b>?`,
  gr_s: (w, r) => `1 kg = 1000 g. ${WIE3(r)} = <b>${r} g</b>.`,
  bal_q: (a, b) => `Auf einer Waage liegen ${a} g Mehl und ${b} g Zucker. Wie viel Gramm fehlen noch bis 1 kg?`,
  bal_s: (a, b, s, r) => `Zusammen sind es ${a} g + ${b} g = ${s} g. 1 kg = 1000 g, also fehlen noch 1000 g − ${s} g = <b>${r} g</b>.`,
  ml_w: ["ein halber Liter", "ein Viertelliter", "eineinhalb Liter", "ein Dreiviertelliter"],
  ml_q: w => `Wie viel Milliliter sind <b>${w}</b>?`,
  ml_s: (w, r) => `1 L = 1000 mL. ${WIE3(r)} = <b>${r} mL</b>.`,
  vasos_q: (L, b) => `In einem Krug ${v(L, "ist", "sind")} ${qty(L, "Liter")} Wasser. Wie viele Gläser zu je ${b} mL kann man damit füllen?`,
  vasos_s: (L, ml, b, r) => `${L} L = ${ml} mL. ${ml} : ${b} = ${r}. Es ${v(r, "wird", "werden")} <b>${qty(r, "Glas")}</b> voll.`,
  mc_q: (a, g, b, p) => `Wie viele <b>${p}</b> sind <b>${a} ${g} ${b} ${p}</b>?`,
  mc_s: (a, g, b, p, f, af, r) => `1 ${g} = ${f} ${p}${a === 1 ? "" : `, also ${a} ${g} = ${af} ${p}`}. Dazu kommen noch ${b} ${p}: ${af} ${p} + ${b} ${p} = <b>${r} ${p}</b>.`,
  mc2_q: (w, p, g) => `Schreibe <b>${w} ${p}</b> in ${g} und ${p}.`,
  mc2_s: (w, p, g, f, a, af, b) => `1 ${g} = ${f} ${p}. In ${w} ${p} ${v(a, "steckt", "stecken")} ${a} ${g} (${af} ${p}), und es ${v(b, "bleibt", "bleiben")} ${b} ${p}: <b>${a} ${g} ${b} ${p}</b>.`,
  mc_w: ["Was ist länger", "Was ist schwerer", "Welcher Rauminhalt ist größer"],
  mc_igual: "Beides ist gleich",
  mc3_q: (w, a, b) => `${w}: <b>${a}</b> oder <b>${b}</b>?`,
  mc3_s: (a, g, af, p, w, good) => `Zum Vergleichen schreibe ich beides in derselben Einheit: ${a} ${g} = ${af} ${p}, und die andere Angabe ist ${w} ${p}. ${good === S.mc_igual ? "<b>Beides ist gleich</b>" : `${p === "g" ? "Schwerer" : p === "mL" ? "Größer" : "Länger"} ist also <b>${good}</b>`}.`,
  // m3.dinero: [Sache, kleinster und größter Preis in Cent]
  papeleria: [["ein Heft", 120, 450], ["einen Kugelschreiber", 50, 250], ["einen Radiergummi", 30, 120], ["einen Bleistift", 40, 150], ["ein Mäppchen", 300, 900],
    ["eine Mappe", 150, 400], ["einen Filzstift", 80, 250], ["ein Lineal", 80, 300], ["einen Anspitzer", 50, 200], ["einen Klebestift", 100, 300]],
  juguetes: [["Ein Jo-Jo", 150, 450], ["Ein Ball", 300, 900], ["Ein Puzzle", 500, 1500], ["Ein Comic", 300, 900], ["Ein Drachen", 600, 1600], ["Ein Geschichtenbuch", 800, 1900], ["Ein Kartenspiel", 300, 800]],
  din_q: (x, a, y, b) => `Du kaufst ${x} für ${a} und ${y} für ${b}. Wie viel bezahlst du insgesamt?`,
  eur_f: "€",
  cent: "ct",
  din_s: (a, b, s, t) => `Ich addiere die Euro und die Cent getrennt (100 Cent = 1 Euro). Insgesamt sind es <b>${s % 100 ? `${Math.floor(s / 100)} € ${s % 100} ct` : t}</b>${s % 100 ? `, also ${t}` : ""}.`,
  vuelta_q: (t, a, pay) => `${t} kostet ${a}. Du bezahlst mit einem ${pay}-Euro-Schein. Wie viel Rückgeld bekommst du?`,
  vsalto: (x, y, d) => `von ${x} bis ${y}: ${d}`,
  vuelta_s: (js, sum, e, c, t) => `Ich ergänze vom Preis bis zu dem, was ich bezahle: ${js.join("; ")}. ${js.length > 1 ? `Zusammen: ${sum} = ${e ? `${e} € ${c ? `${c} ct` : ""}`.trim() : `${c} ct`}. ` : ""}Du bekommst <b>${c ? `${e ? `${e} € ` : ""}${c} ct` : t}</b> zurück${c ? `, also ${t}` : ""}.`,
  // m3.angulos, rectas, poligonos, triangcuad, perimetro
  ang_q: "Was für ein Winkel ist das?",
  ang_o: ["Ein spitzer Winkel", "Ein rechter Winkel", "Ein stumpfer Winkel"],
  ang_s: ["Er ist kleiner als die Ecke eines Blattes Papier: ein <b>spitzer</b> Winkel.", "Er ist so groß wie die Ecke eines Blattes Papier (das zeigt das kleine Quadrat): ein <b>rechter</b> Winkel.", "Er ist weiter geöffnet als die Ecke eines Blattes Papier: ein <b>stumpfer</b> Winkel."],
  angr_q: h => `Was für ein Winkel ist um Punkt ${h} Uhr zwischen den Uhrzeigern?`,
  angr_s: (h, d, c) => `Der lange Zeiger steht auf der 12 und der kurze auf der ${h}. Dazwischen ${v(d, "liegt", "liegen")} auf dem kürzeren Weg ${qty(d, "Stunde")}. ` + ["Die Zeiger sind weniger weit geöffnet als die Ecke eines Blattes Papier: ein <b>spitzer</b> Winkel.", "Die Zeiger bilden eine Ecke wie bei einem Blatt Papier (eine Vierteldrehung): ein <b>rechter</b> Winkel.", "Die Zeiger sind weiter geöffnet als die Ecke eines Blattes Papier: ein <b>stumpfer</b> Winkel."][c],
  angc_q: big => `Welcher der drei Winkel ist <b>am ${big ? "größten" : "kleinsten"}</b>?`,
  angc_s: (big, l) => `Es kommt nur darauf an, wie weit die Schenkel geöffnet sind. Ihre Länge und ihre Richtung sind egal. Der ${big ? "größte" : "kleinste"} Winkel ist <b>${l}</b>.`,
  rec_q: "Wie liegen diese zwei Geraden zueinander?",
  rec_o: ["Sie sind parallel", "Sie sind senkrecht zueinander", "Sie schneiden sich, aber nicht senkrecht"],
  rec_s: ["Sie treffen sich nie, auch wenn wir sie verlängern: <b>Sie sind parallel</b>.", "Sie schneiden sich und bilden rechte Winkel: <b>Sie sind senkrecht zueinander</b>.", "Sie treffen sich in einem Punkt, bilden aber keine rechten Winkel: <b>Sie schneiden sich, aber nicht senkrecht</b>."],
  el_w: ["Seiten", "Ecken", "Winkel"],
  el_q: w => `Wie viele <b>${w}</b> hat dieses Vieleck?`,
  el_s: (n, w) => `Es hat <b>${n} ${w}</b>. Ein Vieleck hat immer gleich viele Seiten, Ecken und Winkel.`,
  cu_q: "Welcher Name passt am genauesten zu diesem Viereck?",
  cu_o: ["Quadrat", "Rechteck", "Raute", "Trapez", "Allgemeines Viereck"],
  cu_s: ["Es hat 4 gleich lange Seiten und 4 rechte Winkel (die kleinen Quadrate): Es ist ein <b>Quadrat</b>. Auch gedreht bleibt es ein Quadrat.", "Es hat 4 rechte Winkel (die kleinen Quadrate), aber nicht alle Seiten sind gleich lang: Es ist ein <b>Rechteck</b>.", "Es hat 4 gleich lange Seiten, aber keine rechten Winkel: Es ist eine <b>Raute</b>.", "Es hat zwei parallele Seiten, und die anderen beiden sind nicht parallel: Es ist ein <b>Trapez</b>.", "Keine Seite ist zu einer anderen parallel: Es ist ein <b>allgemeines Viereck</b>."],
  tr_q: s => `Ein Dreieck hat Seiten von ${undL(s)}. Welcher Name passt am genauesten?`,
  tr_o: ["Gleichseitig", "Gleichschenklig", "Unregelmäßig"],
  tr_s: ["Alle drei Seiten sind gleich lang: Das Dreieck ist <b>gleichseitig</b>.", "Zwei Seiten sind gleich lang, die dritte nicht: Das Dreieck ist <b>gleichschenklig</b>.", "Alle drei Seiten sind verschieden lang: Das Dreieck ist <b>unregelmäßig</b>."],
  per_rect_q: "Wie groß ist der Umfang dieses Rechtecks (in cm)?",
  per_q: s => `Ein Vieleck hat Seiten von ${undL(s)}. Wie groß ist sein Umfang (in cm)?`,
  regn: ["Ein gleichseitiges Dreieck", "Ein Quadrat", "Ein regelmäßiges Fünfeck", "Ein regelmäßiges Sechseck"],
  per_reg_q: (w, a) => `${w} hat lauter gleich lange Seiten. Jede ist ${a} cm lang. Wie groß ist der Umfang (in cm)?`,
  per_s: (sum, r) => `Für den Umfang addiere ich alle Seitenlängen: ${sum} = ${r}, also <b>${r} cm</b>.`,
  // m3.probable (col: Grundform, auch Antwort; die Endung kommt im Text dazu)
  col: ["rot", "blau", "grün"],
  colpl: ["rote", "blaue", "grüne"],
  pb2_q: (a, b) => `Wir ziehen eine Kugel, ohne hinzusehen. Welche Farbe ist wahrscheinlicher: <b>${cap(a)}</b> oder <b>${cap(b)}</b>?`,
  pb2_o: ["Die erste Farbe ist wahrscheinlicher", "Die zweite Farbe ist wahrscheinlicher", "Beide sind gleich wahrscheinlich"],
  pb2_s: (a, na, b, nb, k) => {
    const txt = `${cap(a)}e Kugeln: ${na}; ${b}e Kugeln: ${nb}. `;
    const imp = !na && nb ? ` Eine ${a}e Kugel ist <b>unmöglich</b>, denn es gibt keine.` : !nb && na ? ` Eine ${b}e Kugel ist <b>unmöglich</b>, denn es gibt keine.` : "";
    return txt + [`Es gibt mehr ${a}e Kugeln: <b>${cap(a)}</b> ist wahrscheinlicher.`, `Es gibt mehr ${b}e Kugeln: <b>${cap(b)}</b> ist wahrscheinlicher.`, na ? "Es sind gleich viele: <b>Beide sind gleich wahrscheinlich</b>." : "Beide Farben sind unmöglich, also: <b>Beide sind gleich wahrscheinlich</b>."][k] + imp;
  },
});
// ═════ Zahlenfolgen, Einmaleins, Kopfrechnen, Körper, Kalender, Schätzen, Bewegungen, Plan und Umfragen ═════
const REIHE = ["", "Einer", "Zweier", "Dreier", "Vierer", "Fünfer", "Sechser", "Siebener", "Achter", "Neuner", "Zehner"];
const reihe = t => `${REIHE[t]}reihe`;

// m3.series, m3.patron, m3.escondido
S.SR = {
  sig_q: s => `Welche Zahl kommt als Nächstes? <b>${semi(s)}; …</b>`,
  sig_s: (t, s, up, r) => { const z = up ? "+" : "−"; return `${t[0]} ${z} ${s} = ${t[1]}, ${t[1]} ${z} ${s} = ${t[2]}, ${t[2]} ${z} ${s} = ${t[3]}. Die Regel ist <b>${up ? "plus" : "minus"} ${s}</b>: ${t[3]} ${z} ${s} = <b>${r}</b>.`; },
  falta_q: s => `Welche Zahl fehlt? <b>${semi(s)}</b>`,
  falta_s: (a, s, up, r, b) => `Die Regel ist ${up ? "plus" : "minus"} ${s}: ${a} ${up ? "+" : "−"} ${s} = <b>${r}</b>. Probe: ${r} ${up ? "+" : "−"} ${s} = ${b}.`,
  regla_q: s => `Welche Regel hat die Zahlenfolge <b>${semi(s)}</b>?`,
  sumar: s => `Plus ${s}`,
  restar: s => `Minus ${s}`,
  por2: "Mal 2",
  regla_s: (t, s, up) => { const z = up ? "+" : "−"; return `Jede Zahl ist um ${s} ${up ? "größer" : "kleiner"} als die Zahl davor: ${t[0]} ${z} ${s} = ${t[1]}, ${t[1]} ${z} ${s} = ${t[2]} … Die Regel ist <b>${up ? "plus" : "minus"} ${s}</b>.`; },
  doble_s: t => `${t[0]} · 2 = ${t[1]}, ${t[1]} · 2 = ${t[2]}, ${t[2]} · 2 = ${t[3]} … Jede Zahl ist das Doppelte der Zahl davor: Die Regel ist <b>mal 2</b>. (Es kommt nicht immer gleich viel dazu. Prüfe deshalb alle Sprünge.)`,
  doble2_s: (t, r) => `Jede Zahl ist das Doppelte der Zahl davor: ${t[0]} · 2 = ${t[1]}, ${t[1]} · 2 = ${t[2]}, ${t[2]} · 2 = ${t[3]}. Als Nächstes kommt das Doppelte von ${t[3]}: ${t[3]} · 2 = <b>${r}</b>.`,
  cols: ["rot", "blau", "grün", "gelb"],
  pulsera_q: n => `Deine Schwester fädelt Perlen zu einem Armband auf. Dasselbe Grundmuster wiederholt sich immer wieder. Welche Farbe hat Perle Nummer <b>${n}</b>?`,
  pulsera_s: (nuc, L, ends, n, r, c) => `Das Grundmuster hat ${qty(L, "Perle", "a")} (${nuc}) und wiederholt sich. ${ends ? `${String(ends).includes(",") ? `Mit den Perlen ${undL(ends)} endet jeweils` : `Mit Perle ${ends} endet`} ein Grundmuster. ` : ""}Perle Nummer ${n} ist die ${r}. Perle${r === L ? " (also die letzte)" : ""} in einem Grundmuster: Sie ist <b>${c}</b>.`,
  torre_q: k => `Die Türme wachsen immer gleich weiter. Wie viele Würfel hat Turm Nummer ${k}?`,
  torre_s: (d, list, k, r) => `Jeder Turm hat ${qty(d, "Würfel", "a")} mehr als der Turm davor: ${semi(list)}. Turm Nummer ${k} hat <b>${r} Würfel</b>.`,
  esc_q: e => `Welche Zahl gehört in die Lücke? <b>${e}</b>`,
  salto: (a, t, x, b, y, r) => `Ich ergänze von ${a} bis ${b}: Von ${a} bis ${t} ${v(x, "ist", "sind")} es ${x}, von ${t} bis ${b} ${v(y, "ist", "sind")} es ${y}. Zusammen: ${x} + ${y} = <b>${r}</b>.`,
  directo: (a, b, r) => `Ich ergänze von ${a} bis ${b}: ${b} − ${a} = <b>${r}</b>.`,
  resta_s: (a, b, r) => `Von ${b} nehme ich etwas weg, und ${a} ${v(a, "bleibt", "bleiben")} übrig. Weggenommen habe ich ${b} − ${a} = <b>${r}</b>.`,
  quita_s: (x, a, b) => `Von der versteckten Zahl nehme ich ${x} weg, und ${a} ${v(a, "bleibt", "bleiben")} übrig. Vorher waren es also ${a} + ${x} = <b>${b}</b>.`,
  comp: e => `Probe: ${e}.`,
};

// m3.tablas
S.TB = {
  hueco_q: e => `Welche Zahl gehört in die Lücke? <b>${e}</b>`,
  hueco_s: (t, m, p) => `Ich suche ${p} in der ${reihe(t)}: ${t} · <b>${m}</b> = ${p}.`,
  hueco2_s: (t, m, p) => `Ich suche ${p} in der ${reihe(t)}: ${t} · ${m} = ${p}. Vertausche ich die Zahlen, bleibt das Ergebnis gleich: <b>${m}</b> · ${t} = ${p}.`,
  // [wer oder was (einzeln), was dazugehört, wie viele]
  grupos: [["Spinne", "Bein", 8], ["Dreirad", "Rad", 3], ["Auto", "Rad", 4], ["Hand", "Finger", 5], ["Eierkarton", "Ei", 6], ["Woche", "Tag", 7],
    ["Tisch", "Stuhl", 4], ["Tüte", "Bonbon", 9], ["Umschlag", "Sticker", 5], ["Kleeblatt", "Blatt", 3], ["Packung", "Joghurt", 4], ["Krake", "Arm", 8]],
  grupos_q: (g, cont, per, obj) => {
    const w = `Wie viele ${noun(obj, "pl")}`, p = cont === "Tisch" ? "an" : ["Eierkarton", "Tüte", "Umschlag", "Packung"].includes(cont) ? "in" : null;
    if (!p) return `${cap(DE.a(cont))} hat ${qty(per, obj, "a")}. ${w} ${v(g, "hat", "haben")} ${qty(g, cont)}${g === 1 ? "" : " zusammen"}?`;
    const vb = p === "an" ? "stehen" : "sind";
    return `${cap(p)} ${DE.np(cont, { det: "jeder", c: "d" })} ${vb} ${qty(per, obj)}. ${w} ${vb} ${p} ${qty(g, cont, "d")}${g === 1 ? "" : " zusammen"}?`;
  },
  grupos_s: (g, per, obj) => `Das sind ${g} Gruppen zu je ${per}: ${g} · ${per} = ${g * per}, also <b>${qty(g * per, obj)}</b>.`,
  noesta_q: t => `Welche dieser Zahlen steht <b>nicht</b> in der ${reihe(t)}?`,
  noesta_s: (t, out, k, lo, hi) => `In der ${reihe(t)} ist ${k} · ${t} = ${lo} und ${k + 1} · ${t} = ${hi}. Die <b>${out}</b> liegt dazwischen, also steht sie nicht in der ${reihe(t)}. Die anderen Zahlen stehen darin.`,
  comb: [["T-Shirts", "Hosen", "T-Shirt", "Hosen"], ["Eissorten", "Waffelsorten", "Eissorte", "Waffelsorten"],
    ["Brotsorten", "Beläge", "Brotsorte", "Beläge"], ["Mützen", "Schals", "Mütze", "Schals"]],
  comb_q: (x, a, y, b) => `Es gibt ${x} ${a} und ${y} ${b}. Du wählst von jedem genau eins aus. Wie viele verschiedene Kombinationen gibt es?`,
  comb_s: (x, a, y, b, r) => `Zu ${{ "T-Shirts": "jedem T-Shirt", Eissorten: "jeder Eissorte", Brotsorten: "jeder Brotsorte", "Mützen": "jeder Mütze" }[a]} passen ${y} ${b}. Das sind ${x} Gruppen zu je ${y}: ${x} · ${y} = <b>${r}</b> Kombinationen.`,
  veces: ["doppelt so viele", "dreimal so viele", "viermal so viele"],
  cosas: [["Sticker"], ["Murmel"], ["Perle"], ["Buch"], ["Euro"]],
  veces_q: (N, base, obj, M, w) => `${N} hat ${qty(base, obj, "a")}, und ${M} hat ${obj === "Euro" ? w.replace("viele", "viel") : w}. Wie ${obj === "Euro" ? "viel Euro" : `viele ${noun(obj, "pl")}`} hat ${M}?`,
  veces_s: (w, k, base, obj) => `${cap(obj === "Euro" ? w.replace("viele", "viel") : w)} heißt mal ${k}: ${k} · ${base} = ${k * base}, also <b>${qty(k * base, obj)}</b>.`,
};

// m3.mental
S.MN = {
  q: e => `Rechne im Kopf: <b>${e}</b>.`,
  nueve_s: (add, n, r10, a, mid, r) => add
    ? `Statt ${n} addiere ich ${r10} und ziehe 1 wieder ab: ${a} + ${r10} = ${mid}, und ${mid} − 1 = <b>${r}</b>.`
    : `Statt ${n} ziehe ich ${r10} ab und gebe 1 zurück: ${a} − ${r10} = ${mid}, und ${mid} + 1 = <b>${r}</b>.`,
  cent_s: (A, a, b, add, r, R) => `Ich rechne mit Hunderterplatten: ${A} ${v(a, "ist", "sind")} ${qty(a, "Hunderterplatte|f|Hunderterplatten")}. ${add ? `Dazu ${v(b, "kommt", "kommen")} ${b}` : `Davon ${v(b, "geht", "gehen")} ${b} weg`}: ${a} ${add ? "+" : "−"} ${b} = ${r}. ${qty(r, "Hunderterplatte|f|Hunderterplatten")} sind <b>${R}</b>.`,
  desc_s: (a, b, d, u, m, r) => `Ich zerlege ${b} in ${d} + ${u}. Zuerst die Zehner: ${a} + ${d} = ${m}. Dann die Einer: ${m} + ${u} = <b>${r}</b>.`,
  salto: (x, y, n) => `von ${x} bis ${y} ${v(n, "ist", "sind")} es ${n}`,
  contar_s: (jumps, sum, r) => `Ich ergänze von der kleinen bis zur großen Zahl und springe zu glatten Zahlen: ${jumps.join("; ")}. Zusammen: ${sum} = <b>${r}</b>.`,
  par_s: (x, y, m, t, r) => `Ich suche zwei Zahlen, die zusammen ${t} ergeben: ${x} + ${y} = ${t}. Dann addiere ich die dritte Zahl: ${t} + ${m} = <b>${r}</b>.`,
};

// m3.cuerpos
S.CU = {
  fam_q: "Ist das ein eckiger Körper oder ein runder Körper?",
  fam_o: ["Eckiger Körper", "Runder Körper"],
  nom: { cube: "ein Würfel", prism: "ein Prisma", pyramid: "eine Pyramide", cylinder: "ein Zylinder", cone: "ein Kegel", sphere: "eine Kugel" },
  fam_s: (n, poly) => poly ? `Es ist ${n}, und alle Flächen sind eben: ein <b>eckiger Körper</b>.` : `Es ist ${n}, und eine Fläche ist gekrümmt: ein <b>runder Körper</b>.`,
  pp: [["Ein eckiger Körper hat zwei gleiche Grundflächen, die sich gegenüberliegen. Seine Seitenflächen sind Rechtecke. Ist er ein Prisma oder eine Pyramide?", 0],
    ["Ein eckiger Körper hat nur eine Grundfläche. Seine Seitenflächen sind Dreiecke, die sich in einer Spitze treffen. Ist er ein Prisma oder eine Pyramide?", 1],
    ["Welche Form hat ein Schuhkarton?", 0], ["Welche Form hat eine eckige Milchpackung?", 0], ["Welche Form hat das spitze Dach eines Turms mit quadratischer Grundfläche?", 1],
    ["Welche Form hat ein Zelt, das wie ein Dach aussieht, mit einem Dreieck vorn und einem gleichen Dreieck hinten?", 0], ["Welche Form haben die Pyramiden in Ägypten?", 1],
    ["Welche Form hat ein Schokoriegel mit zwei dreieckigen Grundflächen?", 0], ["Welche Form hat ein Briefbeschwerer mit quadratischer Grundfläche, der oben spitz ist?", 1]],
  pp_q: t => t,
  pp_o: ["Prisma", "Pyramide"],
  pp_s: ["Der Körper hat zwei gleiche Grundflächen, die sich gegenüberliegen, und seine Seitenflächen sind Rechtecke: Er ist ein <b>Prisma</b>.", "Der Körper hat nur eine Grundfläche, und seine Seitenflächen sind Dreiecke, die sich in einer Spitze treffen: Er ist eine <b>Pyramide</b>."],
  tabla: [["ein Würfel", "cube", true, 4], ["ein Prisma mit rechteckiger Grundfläche, zum Beispiel ein Schuhkarton,", "prism", true, 4], ["eine quadratische Pyramide", "pyramid", false, 4],
    ["ein dreiseitiges Prisma", null, true, 3], ["eine dreiseitige Pyramide", null, false, 3], ["eine fünfseitige Pyramide", null, false, 5], ["ein fünfseitiges Prisma", null, true, 5]],
  elem: ["Flächen", "Kanten", "Ecken"],
  cuenta_q: (e, n) => `Wie viele <b>${e}</b> hat ${n.replace(/,$/, "")}?`,
  cuenta_s: (w, name, pri, n, r) => {
    const N = cap(name.split(",")[0]);
    if (pri) return [`${N} hat 2 Grundflächen (oben und unten) und ${n} Seitenflächen, eine an jeder Seite der Grundfläche: 2 + ${n} = <b>${r} Flächen</b>.`,
      `${N} hat ${n} Kanten unten, ${n} oben und ${n}, die nach oben führen: ${n} + ${n} + ${n} = <b>${r} Kanten</b>.`,
      `${N} hat ${n} Ecken unten und ${n} oben: ${n} + ${n} = <b>${r} Ecken</b>.`][w];
    return [`${N} hat 1 Grundfläche und ${n} Dreiecke, eins an jeder Seite der Grundfläche: 1 + ${n} = <b>${r} Flächen</b>.`,
      `${N} hat ${n} Kanten an der Grundfläche und ${n}, die zur Spitze führen: ${n} + ${n} = <b>${r} Kanten</b>.`,
      `${N} hat ${n} Ecken an der Grundfläche und 1 an der Spitze: ${n} + 1 = <b>${r} Ecken</b>.`][w];
  },
};

// m3.calendario
S.CA = {
  dias: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
  letras: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  meses: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  sem_q: n => `Wie viele Tage ${v(n, "hat", "haben")} ${qty(n, "Woche")}?`,
  sem_s: n => `Eine Woche hat 7 Tage: ${n} · 7 = ${7 * n}, also <b>${7 * n} Tage</b>.`,
  anos_q: n => `Wie viele Monate ${v(n, "hat", "haben")} ${qty(n, "Jahr")}?`,
  anos_s: n => `Ein Jahr hat 12 Monate: ${n} · 12 = ${12 * n}, also <b>${12 * n} Monate</b>.`,
  dias_q: d => `Wie viele Wochen sind ${d} Tage?`,
  dias_s: n => `Eine Woche hat 7 Tage, und ${n} · 7 = ${7 * n}: Es ${v(n, "ist", "sind")} <b>${qty(n, "Woche")}</b>.`,
  medio_q: "Wie viele Monate hat ein halbes Jahr?",
  medio_s: "Ein halbes Jahr ist die Hälfte von 12 Monaten: <b>6 Monate</b>.",
  dec_q: n => `Wie viele Jahre sind ${qty(n, "Jahrzehnt|n|Jahrzehnte")}?`,
  dec_s: n => `Ein Jahrzehnt hat 10 Jahre: ${n} · 10 = ${10 * n}, also <b>${10 * n} Jahre</b>.`,
  sig_q: n => `Wie viele Jahre sind ${qty(n, "Jahrhundert")}?`,
  sig_s: n => `Ein Jahrhundert hat 100 Jahre: ${n} · 100 = ${100 * n}, also <b>${100 * n} Jahre</b>.`,
  mesd_q: (m, feb, bis) => `Wie viele Tage hat der ${m}${feb ? (bis ? " in einem Schaltjahr" : " in einem Jahr, das kein Schaltjahr ist") : ""}?`,
  mesd_s: (m, n, feb, bis) => feb ? `Der Februar hat 28 Tage, im Schaltjahr 29. ${bis ? "Hier ist es ein Schaltjahr" : "Hier ist es kein Schaltjahr"}: <b>${n} Tage</b>.`
    : `Denk an die Knöchelregel: Auf den Knöcheln liegen die Monate mit 31 Tagen, in den Lücken die kürzeren. Der ${m} liegt ${n === 31 ? "auf einem Knöchel" : "in einer Lücke"}: <b>${n} Tage</b>.`,
  semdia_q: (w, d, d2) => `Heute ist ${w}, der ${d}. Welcher Wochentag ist der ${d2}. im selben Monat?`,
  semdia_s: (w, d, d2, add, r) => add % 7 === 0 ? `Vom ${d}. bis zum ${d2}. sind es ${add} Tage, also genau ${add === 7 ? "eine Woche" : "zwei Wochen"}. Es ist wieder ein <b>${r}</b>.` : `Vom ${d}. bis zum ${d2}. ${v(add, "ist", "sind")} es ${qty(add, "Tag")}. Ich zähle vom ${w} aus ${qty(add, "Tag", "a")} weiter: Es ist ein <b>${r}</b>.`,
  faltan_q: (d1, m1, d2, m2) => `Heute ist der ${d1}. ${m1}. Wie viele Tage sind es noch bis zum ${d2}. ${m2}?`,
  faltan1_s: (d1, d2) => `${d2} − ${d1} = ${d2 - d1}, also <b>${qty(d2 - d1, "Tag")}</b>. (Der heutige Tag zählt nicht mit.)`,
  faltan2_s: (m1, L, d1, d2, m2) => `Der ${m1} hat ${L} Tage. Vom ${d1}. bis zum ${L}. ${v(L - d1, "ist", "sind")} es ${L} − ${d1} = ${qty(L - d1, "Tag")}. Dann ${v(d2, "kommt", "kommen")} noch ${qty(d2, "Tag")} im ${m2}: ${L - d1} + ${d2} = <b>${L - d1 + d2} Tage</b>.`,
  hoja_q: d => `Schau auf das Kalenderblatt. Welcher Wochentag ist der <b>${d}.</b>?`,
  hoja_s: (d, l, w) => `Ich suche die ${d} und gehe in der Spalte nach oben. Dort steht <b>${l}</b>, also ist es ein <b>${w}</b>.`,
  cuantos_q: w => `Schau auf das Kalenderblatt. Wie viele ${w}e hat dieser Monat?`,
  cuantos_s: (w, list, n) => `Ich suche die Spalte für ${w} und zähle die Tage darin: ${semi(list)}. Es sind <b>${n} ${w}e</b>.`,
  primer_q: w => `Schau auf das Kalenderblatt. Der wievielte Tag des Monats ist der erste ${w}? (Schreibe nur die Zahl.)`,
  primer_s: (w, l, d) => `Ganz oben in der Spalte ${l} (${w}) steht die <b>${d}</b>: Es ist der ${d}. Tag des Monats.`,
  fecha: (d, m, y) => `${d}.${m}.${y}`,   // Tag.Monat.Jahr
  fecha_q: f => `Auf einer Einladung steht das Datum <b>${f}</b>. In welchem Monat ist das Fest?`,
  fecha_s: (d, m, mes, y) => `In Deutschland schreibt man zuerst den Tag, dann den Monat und am Ende das Jahr: Tag ${d}, Monat ${m}, Jahr ${String(y).replace(/^(\d+)$/, "$1")}. Der ${m}. Monat ist der <b>${mes}</b>.`,
};

// m3.estmedidas
S.EM = {
  bank_q: w => `Welche Angabe ist sinnvoll? <b>${w}</b>`,
  bank: [
    ["Höhe eines Hauses mit 5 Stockwerken", ["Ungefähr 15 m", "Ungefähr 15 cm", "Ungefähr 15 km"], "Ein Stockwerk ist ungefähr 3 m hoch: 5 · 3 = 15. Das Haus ist <b>ungefähr 15 m</b> hoch."],
    ["Entfernung von deinem Dorf zum Nachbardorf", ["Ungefähr 8 km", "Ungefähr 8 m", "Ungefähr 8 cm"], "8 m ist so lang wie ein Klassenzimmer. Zwischen zwei Dörfern liegen <b>ungefähr 8 km</b>: Zu Fuß sind das ungefähr zwei Stunden."],
    ["Länge eines neuen Bleistifts", ["Ungefähr 18 cm", "Ungefähr 18 m", "Ungefähr 18 mm"], "Ein neuer Bleistift ist etwas länger als eine Handspanne: <b>ungefähr 18 cm</b>. 18 mm sind weniger als ein Finger, und 18 m sind länger als ein Klassenzimmer."],
    ["Dicke einer 1-Euro-Münze", ["Ungefähr 2 mm", "Ungefähr 2 cm", "Ungefähr 2 m"], "Eine Münze ist sehr dünn, so wie 20 Blätter Papier übereinander: <b>ungefähr 2 mm</b>."],
    ["Länge einer Ameise", ["Ungefähr 5 mm", "Ungefähr 5 cm", "Ungefähr 5 m"], "Der Nagel deines kleinen Fingers ist ungefähr 1 cm breit, und eine Ameise ist noch kleiner: <b>ungefähr 5 mm</b>."],
    ["Höhe der Tür im Klassenzimmer", ["Ungefähr 2 m", "Ungefähr 2 cm", "Ungefähr 20 m"], "Erwachsene gehen hindurch, ohne sich zu bücken: Die Tür ist <b>ungefähr 2 m</b> hoch, so viel wie zwei große Schritte."],
    ["Gewicht eines Apfels", ["Ungefähr 200 g", "Ungefähr 200 kg", "Ungefähr 2 g"], "2 g wiegen nur 2 Büroklammern, und 200 kg sind mehr als zwei Erwachsene. Ein Apfel wiegt <b>ungefähr 200 g</b>: 5 Äpfel wiegen ungefähr so viel wie eine 1-kg-Packung Reis."],
    ["Gewicht eines Kindes in der 3. Klasse", ["Ungefähr 30 kg", "Ungefähr 3 kg", "Ungefähr 300 kg"], "3 kg wiegt ein neugeborenes Baby, und 300 kg wiegt ein großes Motorrad. Ein Kind mit 8 oder 9 Jahren wiegt <b>ungefähr 30 kg</b>."],
    ["Gewicht eines Bleistifts", ["Ungefähr 5 g", "Ungefähr 5 kg", "Ungefähr 500 g"], "Ein Bleistift wiegt so viel wie ein paar Büroklammern: <b>ungefähr 5 g</b>. 5 kg wären 5 Packungen Reis zu je 1 kg."],
    ["Gewicht einer großen Packung Reis", ["Ungefähr 1 kg", "Ungefähr 1 g", "Ungefähr 100 kg"], "Eine große Packung Reis wiegt <b>ungefähr 1 kg</b>. Das ist eine unserer Vergleichsgrößen."],
    ["Wasser in einem vollen Putzeimer", ["Ungefähr 10 L", "Ungefähr 10 mL", "Ungefähr 1000 L"], "10 mL sind zwei Teelöffel, und mit 1000 L füllt man einen riesigen Tank. In einen Putzeimer passen <b>ungefähr 10 L</b>, so viel wie in 10 Milchpackungen."],
    ["Wasser in einem vollen Trinkglas", ["Ungefähr 250 mL", "Ungefähr 250 L", "Ungefähr 25 mL"], "In ein Trinkglas passt ein Viertelliter: <b>ungefähr 250 mL</b>. 250 L passen nicht einmal in eine Badewanne."],
    ["Wasser in einem vollen Teelöffel", ["Ungefähr 5 mL", "Ungefähr 5 L", "Ungefähr 500 mL"], "Ein Teelöffel ist sehr klein: <b>ungefähr 5 mL</b>. 500 mL sind zwei Gläser voll."],
    ["Wasser in einer vollen Badewanne", ["Ungefähr 200 L", "Ungefähr 200 mL", "Ungefähr 2 L"], "2 L sind nur zwei große Flaschen. In eine Badewanne passen <b>ungefähr 200 L</b>."],
  ],
  sitios: ["zum Park", "zu deinen Großeltern", "zur Bücherei", "zum Schwimmbad"],
  km_q: (m, w) => `Zu Fuß schaffst du 1 km in ungefähr 15 Minuten. Bis ${w} brauchst du ${m} Minuten. Wie weit ist es ungefähr (in km)?`,
  km_s: (m, n) => n === 1 ? "15 Minuten brauchst du genau für 1 km: Es ist ungefähr <b>1 km</b>." : `${n} · 15 Minuten = ${m} Minuten, und in 15 Minuten schaffst du 1 km: Es sind ungefähr <b>${n} km</b>.`,
  min_q: n => `Zu Fuß schaffst du 1 km in ungefähr 15 Minuten. Wie viele Minuten brauchst du ungefähr für ${n} km?`,
  min_s: n => `Für 1 km brauchst du 15 Minuten: ${n} · 15 = ${15 * n}, also ungefähr <b>${15 * n} Minuten</b>.`,
  clip_q: n => `Eine Büroklammer wiegt ungefähr 1 g. Wie viel Gramm wiegen ungefähr ${n} Büroklammern?`,
  clip_s: n => `Jede Büroklammer wiegt ungefähr 1 g: ${n} · 1 g = ${n} g, also ungefähr <b>${n} g</b>.`,
  hojas_q: n => `10 Blätter Papier sind zusammen ungefähr 1 mm dick. Wie dick ist ungefähr ein Heft mit ${n} Blättern (in mm)?`,
  hojas_s: n => `Je 10 Blätter sind 1 mm dick: ${n} : 10 = ${n / 10}. Das Heft ist ungefähr <b>${n / 10} mm</b> dick.`,
  pisos_q: n => `Ein Stockwerk ist ungefähr 3 m hoch. Wie hoch ist ungefähr ein Haus mit ${n} Stockwerken (in m)?`,
  pisos_s: n => `${n} · 3 = ${3 * n}. Das Haus ist ungefähr <b>${3 * n} m</b> hoch.`,
  largos: ["über den Schulhof", "durch den Schulflur", "durch die Turnhalle", "über die Brücke am Fluss"],
  pasos_q: (w, n) => `Ein großer Schritt von Erwachsenen ist ungefähr 1 m lang. Deine Lehrerin geht mit ${n} großen Schritten ${w}. Wie lang ist dieser Weg ungefähr (in m)?`,
  pasos_s: (w, n) => `Jeder große Schritt ist ungefähr 1 m lang: ${n} Schritte sind ungefähr <b>${n} m</b>.`,
  nombres: ["Leo", "Nora", "Hugo", "Alma", "Omar", "Ida"],
  medir: [["die Länge des Schultisches", "cm", 60, 90], ["die Länge der Tafel", "cm", 250, 350], ["die Länge des Schulhofs", "m", 25, 45], ["das Wasser in einem Krug", "mL", 1000, 2000], ["das Gewicht einer Wassermelone", "g", 3000, 6000]],
  quien_q: (w, a, ea, b, eb, real, u) => `${a} und ${b} schätzen ${w}. ${a} sagt: „Ungefähr ${ea} ${u}.“ ${b} sagt: „Ungefähr ${eb} ${u}.“ Gemessen sind es ${real} ${u}. Wer hat besser geschätzt?`,
  quien_s: (real, g, b, u, who) => `Zwischen ${g} ${u} und ${real} ${u} ${v(Math.abs(g - real), "liegt", "liegen")} nur ${Math.abs(g - real)} ${u}, zwischen ${b} ${u} und ${real} ${u} liegen ${Math.abs(b - real)} ${u}. Besser geschätzt hat <b>${who}</b>. Beim Schätzen musst du nicht genau treffen, sondern nur nah herankommen.`,
};

// m3.movimientos
S.MV = {
  movs: ["Eine Verschiebung", "Eine Drehung", "Eine Spiegelung"],
  cual_q: "Welche Bewegung bringt die blaue Figur auf die rote?",
  cual_s: ["Die rote Figur zeigt in dieselbe Richtung wie die blaue und liegt nur an einer anderen Stelle: Es ist eine <b>Verschiebung</b>.", "Die rote Figur hat sich um einen Punkt gedreht, eine Vierteldrehung weit, und liegt jetzt quer: Es ist eine <b>Drehung</b>.", "Die rote Figur sieht aus wie im Spiegel, und ihr Fuß zeigt zur anderen Seite: Es ist eine <b>Spiegelung</b>."],
  hacia: ["nach rechts", "nach links", "nach oben", "nach unten"],
  tras_q: h => `Die blaue Figur wurde ${h} verschoben, bis zur roten. Um wie viele Kästchen wurde sie verschoben?`,
  tras_s: (n, h) => `Bei einer Verschiebung wandern alle Punkte gleich weit. Wähle eine Ecke der blauen Figur und zähle bis zur selben Ecke der roten: <b>${n} Kästchen</b> ${h}.`,
  vueltas: ["eine Vierteldrehung", "eine halbe Drehung", "eine Dreivierteldrehung"],
  vueltasO: ["Eine halbe Drehung", "Eine Dreivierteldrehung", "Eine ganze Drehung"],
  reloj_q: (h, w, cw) => `Der lange Zeiger einer Uhr zeigt auf die ${h}. Er macht ${w} ${cw ? "im" : "gegen den"} Uhrzeigersinn. Auf welche Zahl zeigt er jetzt?`,
  reloj_s: (h, q, cw, e, w) => `Eine Vierteldrehung geht auf der Uhr 3 Zahlen weit. ${q === 1 ? "Ich zähle also 3 Zahlen" : `${cap(w)}: ${q} · 3 = ${3 * q}. Ich zähle also ${3 * q} Zahlen`} von der ${h} aus ${cw ? "vorwärts" : "rückwärts"}: Er zeigt auf die <b>${e}</b>.`,
  dirs: ["nach oben", "nach rechts", "nach unten", "nach links"],
  dirsO: ["Nach oben", "Nach rechts", "Nach unten", "Nach links"],
  bandera_q: (d, w, cw) => `Die Fahne zeigt ${d}. Sie macht ${w} um den Punkt O, und zwar ${cw ? "im" : "gegen den"} Uhrzeigersinn. Wohin zeigt sie jetzt?`,
  bandera_s: (q, cw, d) => `Ich drehe ${cw ? "im" : "gegen den"} Uhrzeigersinn ${q === 1 ? "eine Vierteldrehung weiter" : `immer eine Vierteldrehung weiter: ${q === 2 ? "zwei Vierteldrehungen, also eine halbe Drehung" : "drei Vierteldrehungen"}`}. Jetzt zeigt die Fahne <b>${d}</b>.`,
  bank_q: w => `Welche Bewegung ist das? <b>${cap(w)}</b>`,
  bank: [["eine Schublade beim Öffnen", 0], ["ein Aufzug auf dem Weg nach oben", 0], ["ein Schiebefenster beim Öffnen", 0], ["ein Zug auf geraden Schienen", 0], ["eine Person auf der Rolltreppe", 0],
    ["ein Riesenrad", 1], ["der Zeiger einer Uhr", 1], ["eine Tür beim Öffnen", 1], ["der Flügel einer Windmühle", 1], ["das Lenkrad eines Autos beim Lenken", 1],
    ["du und dein Bild im Spiegel", 2], ["der rechte und der linke Flügel eines Schmetterlings", 2]],
  bank_s: [w => `${cap(w)} bewegt sich geradeaus und dreht sich nicht: Es ist eine <b>Verschiebung</b>.`, w => `${cap(w)} dreht sich um einen Punkt, der sich nicht bewegt: Es ist eine <b>Drehung</b>.`, w => "Beide Seiten passen zueinander wie ein Bild und sein Spiegelbild: Es ist eine <b>Spiegelung</b>."],
  cuartos_q: n => `Wie viele Vierteldrehungen sind ${v(n, "eine ganze Drehung", `${n} ganze Drehungen`)}?`,
  cuartos_s: n => `Eine ganze Drehung sind 4 Vierteldrehungen: ${n} · 4 = ${4 * n}, also <b>${4 * n} Vierteldrehungen</b>.`,
  cuantos_q: q => `Du machst ${q} Vierteldrehungen hintereinander in dieselbe Richtung. Wie weit hast du dich insgesamt gedreht?`,
  cuantos_s: q => `Zwei Vierteldrehungen sind eine halbe Drehung${q >= 3 ? ", drei sind eine Dreivierteldrehung" : ""}${q === 4 ? " und vier sind eine ganze Drehung" : ""}. Du hast <b>${["eine halbe Drehung", "eine Dreivierteldrehung", "eine ganze Drehung"][q - 2]}</b> gemacht.`,
};

// m3.plano
S.PL = {
  sitios: ["Linhs Haus", "der Park", "der Brunnen", "die Schule", "der Laden"],
  donde_q: s => `Schau auf den Plan. Auf welchem Feld ist ${s}?`,
  donde_s: (s, l, n) => `Ich suche auf dem Plan: ${cap(s)} liegt in Spalte <b>${l}</b> und in Zeile <b>${n}</b>, also auf dem Feld <b>${l}${n}</b>. (Zuerst kommt der Buchstabe, dann die Zahl.)`,
  que_q: c => `Schau auf den Plan. Was ist auf dem Feld <b>${c}</b>?`,
  que_s: (c, l, n, s) => `Ich suche Spalte ${l} und Zeile ${n}: Auf dem Feld ${c} ist <b>${s}</b>.`,
  mov: ["nach rechts", "nach links", "nach oben", "nach unten"],
  fila: n => `in Zeile ${n}`,
  columna: l => `in Spalte ${l}`,
  robot_q: (c, n, d, by) => `Ein Plan hat die Spalten A bis F und die Zeilen 1 (unten) bis 5 (oben). Ein Roboter steht auf dem Feld ${c} und fährt ${by}, und zwar ${qty(n, "Feld", "a")} ${d}. Auf welchem Feld kommt er an?`,
  robot_s: (c, n, d, c2, h) => `${h ? "Der Buchstabe ändert sich, die Zeile bleibt gleich" : "Die Zahl ändert sich, die Spalte bleibt gleich"}. Ich zähle ${qty(n, "Feld", "a")} ${d}, das Startfeld zählt nicht mit: Er kommt auf <b>${c2}</b> an.`,
  rumbo: ["nach oben (zu Zeile 5)", "nach rechts (zu Spalte F)", "nach unten (zu Zeile 1)", "nach links (zu Spalte A)"],
  rumboO: ["Auf dem Plan nach oben", "Auf dem Plan nach rechts", "Auf dem Plan nach unten", "Auf dem Plan nach links"],
  gira_q: (h, right) => `Du gehst auf dem Plan ${h}. Dann biegst du nach <b>${right ? "rechts" : "links"}</b> ab. In welche Richtung gehst du jetzt?`,
  gira_s: (h, right, h2, h0) => `Stell dir vor, du bist im Plan und gehst ${h}.${h0 === 2 ? " Weil du nach unten gehst, ist deine rechte Seite auf dem Plan links." : ""} Biegst du nach ${right ? "rechts" : "links"} ab, gehst du auf dem Plan <b>${h2}</b>.`,
  manoO: ["Auf meiner rechten Seite", "Auf meiner linken Seite"],
  mano_q: (facing, r) => `Deine Freundin ${facing ? "schaut dich an" : "steht mit dem Rücken zu dir (sie schaut in dieselbe Richtung wie du)"} und hebt ihre <b>${r ? "rechte" : "linke"}</b> Hand. Auf welcher Seite siehst du diese Hand?`,
  mano_s: (facing, r, seen) => facing ? `Schaut dich jemand an, sind rechts und links vertauscht: Ihre ${r ? "rechte" : "linke"} Hand ist auf <b>deiner ${seen ? "rechten" : "linken"} Seite</b>.` : `Schaut sie in dieselbe Richtung wie du, sind rechts und links gleich: Du siehst die Hand auf <b>deiner ${seen ? "rechten" : "linken"} Seite</b>.`,
  giros: { d: "eine Vierteldrehung nach rechts", i: "eine Vierteldrehung nach links", m: "eine halbe Drehung" },
  y: " und danach ",
  clase: ["zur Tafel", "zum Fenster", "zur Rückwand", "zur Tür"],
  claseO: ["Zur Tafel", "Zum Fenster", "Zur Rückwand", "Zur Tür"],
  clase_q: g => `Der Roboter im Klassenzimmer schaut zur Tafel. Rechts von ihm ist das Fenster, links von ihm die Tür und hinter ihm die Rückwand. Er macht ${g}. Wohin schaut er jetzt?`,
  paso: (t, w, i) => i ? `Danach ${S.PL.giros[t]}: Am Ende schaut er <b>${w}</b>.` : `Zuerst ${S.PL.giros[t]}: Er schaut ${w}.`,
  clase_s: w => `Am Ende schaut er <b>${w}</b>.`,
  clase1_s: (t, w) => ({ d: `Er dreht sich nach rechts. Dort ist das Fenster, also schaut er jetzt <b>${w}</b>.`,
    i: `Er dreht sich nach links. Dort ist die Tür, also schaut er jetzt <b>${w}</b>.`,
    m: `Nach einer halben Drehung schaut er genau in die andere Richtung: <b>${w}</b>.` })[t],
};

// m3.encuesta
S.EN = {
  // [Thema, mögliche Antworten]: kurze Namen, die Spalte der Strichliste ist 80 px breit
  temas: [["Lieblingsobst", ["Apfel", "Banane", "Erdbeere", "Orange", "Birne"]], ["Lieblingstier", ["Hund", "Katze", "Fisch", "Vogel", "Kaninchen"]],
    ["Lieblingssport", ["Fußball", "Basketball", "Schwimmen", "Tennis", "Turnen"]], ["Weg zur Schule", ["zu Fuß", "Auto", "Bus", "Fahrrad"]], ["Lieblingsfarbe", ["Blau", "Grün", "Rot", "Gelb", "Lila"]],
    ["Zahl der Geschwister", ["keine", "eins", "zwei", "über zwei"]], ["Zahl der Haustiere", ["keine", "eins", "zwei", "über zwei"]]],
  leer: (c, g, s, n) => {
    const einzeln = `${s} ${v(s, "einzelner Strich", "einzelne Striche")}`, kinder = qty(n, "Kind"), fives = Array(g).fill(5).join(" + ");
    if (g === 0) return `${c}: ${einzeln}, also <b>${kinder}</b>`;
    if (!s) return g === 1 ? `${c}: 1 volle Gruppe, also <b>${kinder}</b>` : `${c}: ${g} volle Gruppen, ${fives} = <b>${kinder}</b>`;
    return g === 1 ? `${c}: 1 volle Gruppe (5) und ${einzeln}, 5 + ${s} = <b>${kinder}</b>` : `${c}: ${g} volle Gruppen (${fives} = ${5 * g}) und ${einzeln}, ${5 * g} + ${s} = <b>${kinder}</b>`;
  },
  frec_q: (t, c) => `Das ist die Strichliste zur Umfrage „${t}“. Wie viele Kinder haben „<b>${c}</b>“ gewählt?`,
  total_q: t => `Das ist die Strichliste zur Umfrage „${t}“. Wie viele Kinder haben insgesamt geantwortet?`,
  total_s: (sum, n) => `Ich zähle die Striche bei jeder Antwort (jede volle Gruppe zählt 5) und addiere alle Häufigkeiten: ${sum} = ${n}, also <b>${n} Kinder</b>.`,
  mas_q: t => `Das ist die Strichliste zur Umfrage „${t}“. Welche Antwort hat <b>die meisten</b> Stimmen?`,
  menos_q: t => `Das ist die Strichliste zur Umfrage „${t}“. Welche Antwort hat <b>die wenigsten</b> Stimmen?`,
  masmenos_s: (list, c, n, more) => `Ich schreibe die Striche als Zahlen: ${list}. Die ${more ? "meisten" : "wenigsten"} Stimmen hat „<b>${c}</b>“, nämlich ${n}.`,
  dif_q: (a, b) => `Schau auf die Strichliste. Wie viele Stimmen hat „<b>${a}</b>“ mehr als „<b>${b}</b>“?`,
  dif_s: (ra, rb, a, b) => `${ra}; ${rb}. ${a} − ${b} = ${a - b}, also <b>${qty(a - b, "Stimme")}</b> mehr.`,
  o_q: (a, b) => `Schau auf die Strichliste. Wie viele Kinder haben „<b>${a}</b>“ oder „<b>${b}</b>“ gewählt?`,
  o_s: (a, b) => `Ich addiere die beiden Häufigkeiten: ${a} + ${b} = ${a + b}, also <b>${qty(a + b, "Kind")}</b>.`,
  grupos_q: (g, s) => `Eine Strichliste hat ${g === 1 ? "1 volle Gruppe" : `${g} volle Gruppen`}${s ? ` und ${s} ${v(s, "einzelner Strich", "einzelne Striche")}` : ""}. Wie viele Antworten sind das?`,
  grupos_s: (g, s) => `Jede volle Gruppe zählt 5 (der schräge Strich ist der fünfte): ${g} · 5 = ${s ? `${5 * g}. Dazu ${v(s, "kommt", "kommen")} noch ${s}: ${5 * g} + ${s} = ` : ""}<b>${5 * g + s} Antworten</b>.`,
  cuantos_q: n => `Du machst eine Strichliste mit ${n} Antworten. Wie viele volle Gruppen (zu je 5) werden es?`,
  cuantos_s: n => { const g = Math.floor(n / 5), r = n % 5;
    return `${n} : 5 = ${g}${r ? ` Rest ${r}` : ""}. Es ${g === 1 ? "wird <b>1 volle Gruppe</b>" : `werden <b>${g} volle Gruppen</b>`}${r ? `, und ${r} ${v(r, "einzelner Strich bleibt", "einzelne Striche bleiben")} übrig` : ""}.`; },
  preg_q: t => `Wir planen eine Umfrage in der Klasse zum Thema „${t}“. Welche Frage ist am besten?`,
  preg_s: "Die beste Frage ist <b>klar</b>, passt zum Thema und nennt <b>Antworten zur Auswahl</b>. Dann kann man die Antworten gut mit Strichen zählen.",
  preguntas: [
    ["Lieblingssport", "Welchen Sport magst du am liebsten: Fußball, Basketball, Schwimmen oder etwas anderes?", "Magst du Sport?", "Wie groß bist du?"],
    ["Obst für die Pause", "Welches Obst magst du am liebsten: Apfel, Banane, Erdbeere oder Orange?", "Magst du Obst?", "Wie alt bist du?"],
    ["Lieblingstier", "Welches Haustier magst du am liebsten: Hund, Katze, Fisch oder ein anderes?", "Hast du ein Haustier?", "Welche Farbe hat dein Rucksack?"],
    ["Weg zur Schule", "Wie kommst du zur Schule: zu Fuß, mit dem Auto, mit dem Bus oder mit dem Fahrrad?", "Kommst du gern zur Schule?", "Wann stehst du auf?"],
    ["Ausflug am Schuljahresende", "Wohin möchtest du am liebsten: in den Zoo, ins Museum oder auf den Bauernhof?", "Magst du Ausflüge?", "Wie viele Geschwister hast du?"],
  ],
};
DE.wrap(S);
})();
