/* WikiAula — Texte von gen/mat7u3.js (Mathematik, Klasse 7, Kapitel 3: Ganze Zahlen), auf Deutsch. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { qty, v: vb } = DE;
// Mit dem Vorzeichen: positiv / negativ
const pn = pos => pos ? "positiv" : "negativ";
Object.assign(S, {
  // m7.ent.recta
  recta_q: "Welche ganze Zahl ist auf der Zahlengeraden markiert?",
  recta_s: r => `Wir zählen die Striche von der 0 aus: Der Punkt liegt bei <b>${r}</b>.`,
  // m7.ent.comparar, m7.ent.mayor, m7.ent.abs
  sigPos: "Positiv", sigNeg: "Negativ",
  comp_q: (a, b) => `Welches Zeichen gehört in die Lücke? <b>${a}</b> <span class="wa-hole">□</span> <b>${b}</b>`,
  comp_s: (a, b, gt, dosNeg) => `Auf der Zahlengeraden liegt ${gt ? a : b} weiter rechts, also ist das die größere Zahl: <b>${a} ${gt ? "&gt;" : "&lt;"} ${b}</b>.${dosNeg ? " Von zwei negativen Zahlen ist die größer, die näher an der 0 liegt." : ""}`,
  mayor_q: big => `Welche dieser Zahlen ist die ${big ? "größte" : "kleinste"}?`,
  mayor_s: (big, x, sorted) => `Wir ordnen von der kleinsten zur größten Zahl: ${sorted}. Die ${big ? "größte" : "kleinste"} ist <b>${x}</b>.`,
  abs_q: a => `Berechne den Betrag: <b>|${a}|</b>`,
  abs_s: (a, r) => `Der Betrag ist der Abstand zur 0, also ohne Vorzeichen: |${a}| = <b>${r}</b>.`,
  op_q: a => `Wie heißt die Gegenzahl von <b>${a}</b>?`,
  op_s: (a, r) => `Die Gegenzahl hat denselben Betrag und das andere Vorzeichen: Die Gegenzahl von ${a} ist <b>${r}</b>. Eine Zahl und ihre Gegenzahl ergeben zusammen 0.`,
  // m7.ent.contexto
  ctx: [
    { q: (a, b) => `Um 6 Uhr morgens zeigte das Thermometer ${a} °C. Bis zum Mittag ist die Temperatur um ${b} °C gestiegen. Wie warm war es am Mittag (in °C)?`,
      f: (a, b) => a + b, s: (a, b, r) => `Steigt die Temperatur, dann addieren wir: ${a} + ${b} = <b>${r} °C</b>.`, a: [-12, -1], b: [3, 18] },
    { q: (a, b) => `Ein Aufzug ist im ${a}. Stock und fährt ${b} Stockwerke nach unten. Welche Zahl zeigt er an, wenn er hält? (Das Erdgeschoss ist 0, die Untergeschosse haben negative Zahlen.)`,
      f: (a, b) => a - b, s: (a, b, r) => `Fährt der Aufzug nach unten, dann subtrahieren wir: ${a} − ${b} = <b>${r}</b>.`, a: [2, 6], b: [3, 7] },
    { q: (a, b) => `Ein U-Boot ist auf einer Höhe von ${a} m, also unter dem Meeresspiegel, und steigt um ${b} m auf. Auf welcher Höhe ist es dann (in m)?`,
      f: (a, b) => a + b, s: (a, b, r) => `Steigt das U-Boot auf, dann addieren wir: ${a} + ${b} = <b>${r} m</b>.`, a: [-300, -80], b: [20, 70], step: 10 },
    { q: (a, b) => `In einer Stadt war die höchste Temperatur des Tages ${b} °C und die niedrigste ${a} °C. Wie groß war der Unterschied (in °C)?`,
      f: (a, b) => b - a, s: (a, b, r, na) => `Wir subtrahieren die niedrigste Temperatur von der höchsten: ${b} − (${a}) = ${b} + ${na} = <b>${r} °C</b>.`, a: [-15, -2], b: [1, 16] },
    { q: (a, b) => `Marta hat ${a} € auf ihrem Konto. Eine Rechnung über ${b} € wird abgebucht. Wie hoch ist ihr Kontostand jetzt (in Euro)?`,
      f: (a, b) => a - b, s: (a, b, r, na, neg) => `Wird Geld abgebucht, dann subtrahieren wir: ${a} − ${b} = <b>${r} €</b>.${neg ? " Der Kontostand ist negativ: Marta hat Schulden bei der Bank." : ""}`, a: [10, 80], b: [40, 150] },
  ],
  // m7.ent.traducir
  trad_q: f => `Schreibe als ganze Zahl: <i>${f}</i>.`,
  trad: [
    { q: n => `${n} Grad unter null`, clave: "„unter null“", neg: true, n: [1, 20] },
    { q: n => `${n} Grad über null`, clave: "„über null“", neg: false, n: [1, 35] },
    { q: n => `${n} € Schulden`, clave: "„Schulden“", neg: true, n: [5, 90] },
    { q: n => `eine Einzahlung von ${n} € auf das Konto`, clave: "„Einzahlung“", neg: false, n: [5, 90] },
    { q: n => `das ${n}. Untergeschoss eines Parkhauses`, clave: "„Untergeschoss“ (unter dem Erdgeschoss)", neg: true, n: [1, 4] },
    { q: n => `der ${n}. Stock eines Hauses`, clave: "„Stock“ (über dem Erdgeschoss)", neg: false, n: [1, 12] },
    { q: n => `eine Taucherin in ${n} m Tiefe`, clave: "„Tiefe“ (unter dem Meeresspiegel)", neg: true, n: [5, 60] },
    { q: n => `ein Gipfel in ${n} m Höhe`, clave: "„Höhe“ (über dem Meeresspiegel)", neg: false, n: [800, 3400], st: 100 },
    { q: n => `das Jahr ${n} vor Christus`, clave: "„vor Christus“", neg: true, n: [20, 500] },
    { q: n => `${n} Punkte in einem Spiel verlieren`, clave: "„verlieren“", neg: true, n: [2, 30] },
    { q: n => `${n} Punkte in einem Spiel gewinnen`, clave: "„gewinnen“", neg: false, n: [2, 30] },
  ],
  trad_s: (clave, neg, v) => `Wir achten auf ${/„[^“]* /.test(clave) ? "die Wörter" : "das Wort"} ${clave}. Das liegt ${neg ? "unter der 0, also ist die Zahl negativ" : "über der 0, also ist die Zahl positiv"}: <b>${v}</b>.`,
  trad_dif_q: (a, b) => `Am Morgen zeigte das Thermometer ${a} °C, am Nachmittag ${b} °C. Um wie viel Grad ist die Temperatur gestiegen?`,
  trad_dif_s: (a, na, b, r) => `Wir zählen auf der Zahlengeraden: Von ${a} bis 0 ${+na === 1 ? "ist" : "sind"} es ${na} Grad und von 0 bis ${b} noch einmal ${b} Grad. Zusammen sind das ${na} + ${b} = <b>${r} Grad</b>.`,
  // m7.ent.suma, m7.ent.resta, m7.ent.cadena, m7.ent.parentesis
  suma_q: e => `Berechne: <b>${e}</b>`,
  suma_s_igual: (A, B, r, pos) => `Beide Zahlen sind ${pn(pos)}: Wir addieren die Beträge, ${A} + ${B} = ${A + B}, und behalten das Vorzeichen: <b>${r}</b>.`,
  suma_s_op: (a, b) => `${a} und ${b} sind Gegenzahlen (gleicher Betrag, verschiedene Vorzeichen): Zusammen ergeben sie <b>0</b>.`,
  suma_s_dist: (M, m, r, big, pos) => `Die Vorzeichen sind verschieden: Wir subtrahieren den kleineren Betrag vom größeren, ${M} − ${m} = ${M - m}. Den größeren Betrag hat ${big}, und diese Zahl ist ${pn(pos)}. Also ist das Ergebnis <b>${r}</b>. (Mit Plättchen: ${qty(m, "Paar")} ${vb(m, "hebt", "heben")} sich auf, und ${vb(M - m, "es bleibt", "es bleiben")} ${M - m} ${pos ? "blaue" : "rote"}${M - m === 1 ? "s" : ""} übrig.)`,
  resta_s: (e1, e2, r) => `Statt eine Zahl zu subtrahieren, addieren wir ihre Gegenzahl: ${e1} = ${e2} = <b>${r}</b>.`,
  cadena_s: (pos, negs, sp, sn, r, snAbs) => `Wir fassen die positiven Zahlen zusammen (${pos === sp ? sp : pos + " = " + sp}) und dann die negativen (${negs === sn ? sn : negs + " = " + sn}): ${sp} − ${snAbs} = <b>${r}</b>.`,
  par_s: (steps, flatTxt, r) => `Weg 1: Wir berechnen zuerst, was in den Klammern steht.<br>${steps}<br>Weg 2: Wir lösen die Klammern auf. Ein Minus davor ändert das Vorzeichen <b>aller</b> Zahlen in der Klammer, nicht nur das der ersten: ${flatTxt} = <b>${r}</b>.`,
  // m7.ent.mult, m7.ent.div, m7.ent.signo
  mult_s: (A, B, R, r, same) => `Wir multiplizieren die Beträge: ${A} · ${B} = ${R}. ${same ? "Die Vorzeichen sind gleich, also ist das Ergebnis positiv" : "Die Vorzeichen sind verschieden, also ist das Ergebnis negativ"}: <b>${r}</b>.`,
  div_s: (A, B, R, r, same) => `Wir dividieren die Beträge: ${A} : ${B} = ${R}. ${same ? "Die Vorzeichen sind gleich, also ist das Ergebnis positiv" : "Die Vorzeichen sind verschieden, also ist das Ergebnis negativ"}: <b>${r}</b>.`,
  signo_q: e => `Welches Vorzeichen hat das Ergebnis von <b>${e}</b>? Entscheide, ohne zu rechnen.`,
  signo_s2: (k, pos) => !k ? "Keine der Zahlen ist negativ: Das Ergebnis ist <b>positiv</b>." : `Hier ${vb(k, "ist 1 Zahl", `sind ${k} Zahlen`)} negativ (beim Multiplizieren und beim Dividieren gelten dieselben Vorzeichenregeln). Ist die Anzahl der negativen Zahlen gerade, dann ist das Ergebnis positiv; ist sie ungerade, dann ist es negativ. Hier ist es <b>${pn(pos)}</b>.`,
  signo_s: (k, pos) => `Hier ${vb(k, "ist 1 Faktor", `sind ${k} Faktoren`)} negativ. Ist die Anzahl der negativen Faktoren gerade, dann ist das Ergebnis positiv; ist sie ungerade, dann ist es negativ. Hier ist es <b>${pn(pos)}</b>.`,
  // m7.ent.comb, m7.ent.combpot
  comb_q: e => `Berechne: <b>${e}</b>`,
  comb_s_intro: "Zuerst berechnen wir die Klammern, dann Multiplikationen und Divisionen und zum Schluss Additionen und Subtraktionen. Dabei achten wir auf die Vorzeichenregeln:",
  comb2_s_intro: "Zuerst berechnen wir die Klammern (von innen nach außen), dann die Potenzen, danach Multiplikationen und Divisionen und zum Schluss Additionen und Subtraktionen. Dabei achten wir auf die Vorzeichenregeln:",
  // m7.ent.pot, m7.ent.potsigno, m7.ent.potprop
  pot_q: e => `Berechne: <b>${e}</b>`,
  pot_s_par: (b, n, prod, r) => `Die Basis ist ${b} (mit Vorzeichen): ${prod} = <b>${r}</b>. ${n % 2 ? "Der Exponent ist ungerade, also bleibt das Ergebnis negativ." : "Der Exponent ist gerade, also ist das Ergebnis positiv."}`,
  pot_s_sin: (a, n, r) => `Vorsicht: Ohne Klammern gehört der Exponent nur zur ${a}. Also ist −${a}<sup>${n}</sup> = −(${a}<sup>${n}</sup>) = <b>${r}</b>.`,
  potsig_q: e => `Welches Vorzeichen hat <b>${e}</b>?`,
  potsig_s_sin: (a, n) => `Ohne Klammern gehört der Exponent nur zur ${a}: ${a}<sup>${n}</sup> ist positiv, und durch das Minus davor wird das Ergebnis <b>negativ</b>.`,
  potprop_q: e => `Schreibe als eine einzige Potenz: <b>${e}</b>`,
  potprop_s: (rule, r) => `${rule}: <b>${r}</b>.`,
  rules: { prod: "Bei gleicher Basis addieren wir die Exponenten", coc: "Bei gleicher Basis subtrahieren wir die Exponenten", pp: "Bei der Potenz einer Potenz multiplizieren wir die Exponenten" },
});
DE.wrap(S);
})();
