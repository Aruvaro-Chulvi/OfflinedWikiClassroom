/* WikiAula — Texte von gen/mat7u7.js (Mathematik, Klasse 7, Kapitel 7: Terme und Gleichungen), auf Deutsch.
   Term, Wert des Terms, Koeffizient, Variablenteil, Grad, gleichartig, zusammenfassen, Klammer auflösen.
   Gleichungen: auf beiden Seiten dasselbe rechnen (nichts «hinüberbringen»); Probe: … ✓. Zahlenfolgen: Term für das n-te Glied. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { qty, noun, det, v: vb } = DE;
const semi = s => String(s).replace(/, /g, "; ");
const REIHE = ["", "", "Zweier", "Dreier", "Vierer", "Fünfer", "Sechser", "Siebener", "Achter", "Neuner"];
const VECES = { 2: "doppelt", 3: "dreimal", 4: "viermal" };
const HOLZ = "Streichholz|n|Streichhölzer", HAUS = "Häuschen|n|Häuschen";
Object.assign(S, {
  // m7.al.traducir: [Beschreibung, richtig, falsche, Begründung]. Das Komma zeigt die Reihenfolge wie in der Lektion
  al_trad_q: t => `Welcher Term passt zu „${t}“?`,
  al_trad: [
    ["das Doppelte einer Zahl, vermehrt um 3", "2x + 3", ["2(x + 3)", "x² + 3", "2 + 3x"], "Zuerst verdoppeln wir die Zahl (2x), dann addieren wir 3. Bei 2(x + 3) würden wir vor dem Verdoppeln addieren."],
    ["das Doppelte der Summe aus einer Zahl und 3", "2(x + 3)", ["2x + 3", "x + 6", "2 + x + 3"], "Zuerst addieren wir (x + 3), dann verdoppeln wir alles. Dafür brauchen wir die Klammer."],
    ["das Quadrat einer Zahl, vermindert um 5", "x² − 5", ["(x − 5)²", "2x − 5", "5 − x²"], "Zuerst bilden wir das Quadrat der Zahl (x²), dann subtrahieren wir 5."],
    ["das Quadrat der Differenz aus einer Zahl und 5", "(x − 5)²", ["x² − 5", "x² − 25", "2(x − 5)"], "Zuerst subtrahieren wir (x − 5), dann bilden wir das Quadrat von allem. Dafür brauchen wir die Klammer."],
    ["die Hälfte einer Zahl", "x/2", ["2x", "x − 2", "x²"], "Für die Hälfte teilen wir die Zahl durch 2."],
    ["die Summe aus einer Zahl und ihrem Nachfolger", "x + (x + 1)", ["x + 1", "2x", "x(x + 1)"], "Der Nachfolger von x ist x + 1, und wir addieren beide."],
    ["das Dreifache einer Zahl, vermindert um ihre Hälfte", "3x − x/2", ["3(x − x/2)", "3x − 2x", "x/2 − 3x"], "Das Dreifache ist 3x und die Hälfte x/2. Vom Dreifachen subtrahieren wir die Hälfte."],
    ["ein Drittel einer Zahl, vermehrt um 1", "x/3 + 1", ["(x + 1)/3", "3x + 1", "x + 1/3"], "Zuerst teilen wir die Zahl durch 3 (x/3), dann addieren wir 1."],
    ["ein Drittel der Summe aus einer Zahl und 1", "(x + 1)/3", ["x/3 + 1", "3(x + 1)", "x + 1/3"], "Zuerst addieren wir (x + 1), dann teilen wir alles durch 3."],
    ["das Produkt zweier aufeinanderfolgender Zahlen", "x(x + 1)", ["x + (x + 1)", "2x + 1", "x · 2"], "Zwei aufeinanderfolgende Zahlen sind x und x + 1. Für das Produkt multiplizieren wir sie."],
    ["eine beliebige gerade Zahl", "2x", ["x + 2", "x²", "2x + 1"], "Jede gerade Zahl ist das Doppelte einer anderen Zahl (8 = 2 · 4 und 14 = 2 · 7). Dagegen ist 2x + 1 immer ungerade."],
    ["der Umfang eines Quadrats mit der Seitenlänge x", "4x", ["x²", "x + 4", "2x"], "Das Quadrat hat 4 Seiten der Länge x, zusammen also 4 · x. (x² wäre sein Flächeninhalt.)"],
    ["der Flächeninhalt eines Rechtecks mit der Länge x und der Breite 3", "3x", ["x + 3", "2x + 6", "x³"], "Flächeninhalt = Länge · Breite = x · 3, und das schreiben wir als 3x (die Zahl steht vorn). (2x + 6 wäre sein Umfang.)"],
  ],
  al_trad_s: (r, why) => `Der richtige Term ist <b>${r}</b>. ${why}`,
  // m7.al.valor
  al_val_q: (e, v) => `Berechne den Wert des Terms <b>${e}</b> für <b>${v}</b>.`,
  al_val_s: (e2, r) => `Wir setzen für die Variable die Zahl ein (eine negative Zahl in Klammern) und rechnen: ${e2} = <b>${r}</b>.`,
  al_val_l: {
    sust: (t, negativo) => `Wir setzen die Zahl für x ein${negativo ? " (in Klammern, weil sie negativ ist)" : ""}: ${t}`,
    par: t => `Zuerst berechnen wir die Klammer: ${t}`,
    pot: (p, t) => `Dann kommt die Potenz ${p}, also ${t}`,
    prod: t => /^(−\d+) = <b>(?:\1|0)<\/b>$/.test(t) ? `Vor der Klammer steht nur ein Minus, das Ergebnis ist also ${t.split(" = ")[1]}` : `Wir multiplizieren: ${t}`,
    fin: t => `Wir addieren und subtrahieren: ${t}`,
    y: "; ",
  },
  // m7.al.monomio
  al_mono_q: m => `Welchen Koeffizienten und welchen Grad hat das Monom <b>${m}</b>?`,
  al_mono_f: ["Koeffizient", "Grad"],
  al_mono_s: (c, ex, ey) => `Der Koeffizient ist die Zahl vor den Variablen: <b>${c}</b>${/^−?1$/.test(c) ? " (die 1 schreibt man nicht)" : ""}. ` + (ey
    ? `Der Grad ist die Summe der Exponenten aller Variablen: ${ex} + ${ey} = <b>${ex + ey}</b>.`
    : ex === 1 ? "Es kommt nur die Variable x vor, und ohne Exponent hat sie eine versteckte 1 (x = x¹): Der Grad ist <b>1</b>."
    : `Es kommt nur eine Variable vor, und zwar mit dem Exponenten ${ex}: Der Grad ist <b>${ex}</b>.`),
  // Terme zusammenfassen
  al_q: e => `Vereinfache: <b>${e}</b>`,
  al_hint: "Beispiel: 3x^2 − 2x + 1 (^ für die Exponenten)",
  al_sem_s: (sum, r) => r === "0"
    ? `Die Monome sind gleichartig (gleicher Variablenteil). Wir addieren die Koeffizienten: ${sum}. Die Summe ist 0, also heben sich die Glieder auf, und es bleibt <b>0</b>.`
    : `Die Monome sind gleichartig (gleicher Variablenteil). Wir addieren die Koeffizienten, ${sum}, und behalten den Variablenteil: <b>${r}</b>.`,
  al_prod_s: (c, e, r) => `Wir multiplizieren die Koeffizienten (${c}) und addieren die Exponenten derselben Variablen (${e}): <b>${r}</b>.`,
  al_coc_s: (c, e, r, cero) => cero
    ? `Wir dividieren die Koeffizienten (${c}) und subtrahieren die Exponenten (${e}). Weil x⁰ = 1 ist, verschwindet die Variable, und es bleibt nur die Zahl: <b>${r}</b>.`
    : `Wir dividieren die Koeffizienten (${c}) und subtrahieren die Exponenten (${e}): <b>${r}</b>.`,
  al_red_s: (groups, r) => `Wir fassen gleichartige Glieder zusammen: ${groups} = <b>${r}</b>.`,
  // a: Zahl vor der Klammer; reduce: danach kann man noch zusammenfassen
  al_par_s: (a, step, r, reduce) => (a === 1
    ? "Vor der Klammer steht keine Zahl und kein Minus, also können wir die Klammer einfach weglassen"
    : a === -1
    ? "Ein Minus vor der Klammer bedeutet „mal −1“: Alle Vorzeichen in der Klammer ändern sich"
    : `Wir lösen die Klammer auf und multiplizieren jedes Glied darin mit ${a < 0 ? "−" + Math.abs(a) : a} (Distributivgesetz)`)
    + (reduce ? `: ${step}. Dann fassen wir gleichartige Glieder zusammen: <b>${r}</b>.` : `: <b>${r}</b>.`),
  // Gleichungen
  ec_q: e => `Löse die Gleichung: <b>${e}</b>`,
  ec_hint: "Schreibe den Wert von x. Beispiel: −3",
  ec_steps: "Wir bringen alle x auf eine Seite und alle Zahlen auf die andere. Dazu rechnen wir auf beiden Seiten immer dasselbe: Wir addieren oder subtrahieren, was stört, und dividieren am Ende, wenn nötig, durch die Zahl vor dem x:",
  ec_den_steps: (a, pasa) => pasa
    ? `Damit der Bruch allein steht, addieren oder subtrahieren wir zuerst auf beiden Seiten die Zahl, die stört. Dann multiplizieren wir beide Seiten mit ${a}:`
    : `x wird durch ${a} geteilt. Wir multiplizieren deshalb beide Seiten mit ${a}:`,
  ec_check: (x, l, r) => `Probe: Für x = ${x} hat die linke Seite den Wert ${l} und die rechte Seite den Wert ${r} ✓`,
  ec_sol_q: (e, v) => `Ist <b>x = ${v}</b> eine Lösung der Gleichung <b>${e}</b>?`,
  ec_sol_s: (v, l, r, ok) => `Wir setzen x = ${v} ein: Die linke Seite hat den Wert ${l}, die rechte den Wert ${r}. ${ok ? "Die Werte sind gleich: <b>Ja</b>, das ist eine Lösung." : "Die Werte sind verschieden: <b>Nein</b>, das ist keine Lösung."}`,
  // m7.pat.regla
  pat_q0: seq => `Schreibe den Term für das n-te Glied der Zahlenfolge <b>${semi(seq)}; …</b>`,
  pat_hint: "Schreibe den Term mit der Variablen n. Beispiel: 3n + 2",
  pat_s0: (d, tabla, b, regla, c3) => `Die Folge wächst in ${REIHE[d]}schritten, also vergleichen wir sie mit der ${REIHE[d]}reihe (${semi(tabla)} …). `
    + (b === 0 ? "Beide sind genau gleich" : `Jedes Glied ist um ${Math.abs(b)} ${b > 0 ? "größer" : "kleiner"} als die Zahl aus der Reihe`)
    + `, und der Term ist <b>${regla}</b>. Probe für n = 3: ${d} · 3${b ? (b > 0 ? " + " : " − ") + Math.abs(b) : ""} = ${c3} ✓`,
  pat_ctx: [
    { desc: "Aus Streichhölzern legen wir Quadrate in einer Reihe aneinander", u: "Quadrat", obj: HOLZ, d: 3, a1: 4 },
    { desc: "Aus Streichhölzern legen wir Dreiecke in einer Reihe aneinander", u: "Dreieck", obj: HOLZ, d: 2, a1: 3 },
    { desc: "Wir stellen quadratische Tische in einer Reihe aneinander und an jede freie Seite einen Stuhl", u: "Tisch", obj: "Stuhl", d: 2, a1: 4 },
    { desc: "Aus Streichhölzern legen wir Fünfecke in einer Reihe aneinander", u: "Fünfeck", obj: HOLZ, d: 4, a1: 5 },
    { desc: "Aus Streichhölzern legen wir Sechsecke in einer Reihe aneinander", u: "Sechseck", obj: HOLZ, d: 5, a1: 6 },
    { desc: "Aus Streichhölzern legen wir Häuschen in einer Reihe aneinander (jedes ist ein Quadrat mit einem Dach aus zwei Hölzern)", u: HAUS, obj: HOLZ, d: 5, a1: 6 },
  ],
  pat_q1: (c, t, N) => `${c.desc}. Für ${qty(1, c.u, "a")} brauchen wir ${qty(t[0], c.obj, "a")}, für ${qty(2, c.u, "a")} ${t[1]} und für ${qty(3, c.u, "a")} ${t[2]}. Wie viele ${noun(c.obj, "pl")} brauchen wir für <b>${qty(N, c.u, "a")}</b>?`,
  pat_s1: (c, b, regla, N, r) => `Mit ${det("jeder", c.u, 1, "d")} ${noun(c.u, 1, "d")} kommen ${qty(c.d, c.obj)} dazu, und ${b} ${vb(b, "ist", "sind")} schon am Anfang da. Der Term ist also ${regla} (Probe für n = 1: ${c.d} + ${b} = ${c.d + b} ✓). Für ${qty(N, c.u, "a")} brauchen wir ${c.d} · ${N} + ${b} = <b>${qty(r, c.obj)}</b>.`,
  pat_q2: (c, t, T) => `${c.desc}. Für ${qty(1, c.u, "a")} brauchen wir ${qty(t[0], c.obj, "a")}, für ${qty(2, c.u, "a")} ${t[1]} und für ${qty(3, c.u, "a")} ${t[2]}. Wir haben <b>${qty(T, c.obj, "a")}</b> und verwenden alle. Wie viele ${noun(c.u, "pl")} hat die Reihe?`,
  pat_s2: (c, b, regla, T, N) => `Mit ${det("jeder", c.u, 1, "d")} ${noun(c.u, 1, "d")} kommen ${qty(c.d, c.obj)} dazu, und ${b} ${vb(b, "ist", "sind")} schon am Anfang da: Der Term ist ${regla}. Wir subtrahieren zuerst die ${b} vom Anfang: ${T} − ${b} = ${T - b}. Dann teilen wir durch ${c.d}: ${T - b} : ${c.d} = ${N}. Die Reihe hat <b>${qty(N, c.u, "a")}</b>. Probe: ${c.d} · ${N} + ${b} = ${T} ✓`,
  // m7.ec.plantea
  plant: {
    parejas: [
      { may: "Eine Mutter", el: "die Mutter", men: "ihr Sohn", M: "Mutter", m: "Sohn" },
      { may: "Ein Vater", el: "der Vater", men: "seine Tochter", M: "Vater", m: "Tochter" },
      { may: "Eine Mutter", el: "die Mutter", men: "ihre Tochter", M: "Mutter", m: "Tochter" },
      { may: "Ein Vater", el: "der Vater", men: "sein Sohn", M: "Vater", m: "Sohn" },
    ],
    edad_q: (p, M, h, k) => `${p.may} ist ${M} Jahre alt und ${p.men} ${h}. In wie vielen Jahren ist ${p.el} ${VECES[k]} so alt wie ${p.men}?`,
    edad_s: (p, M, h, k, x, D, k1) => {
      const td = v => `<td style="border:1px solid #a2a9b1;padding:3px 10px;text-align:center">${v}</td>`;
      const tab = `<table style="border-collapse:collapse;margin:6px 0"><tr>${td("")}${td("Jetzt")}${td("In x Jahren")}</tr>`
        + `<tr>${td(p.M)}${td(M)}${td(M + " + x")}</tr><tr>${td(p.m)}${td(h)}${td(h + " + x")}</tr></table>`;
      return `x ist die Anzahl der Jahre bis dahin. In einer Tabelle sehen wir, dass beide x Jahre älter werden:${tab}`
        + `Gleichung: ${M} + x = ${k}(${h} + x)<br>Wir lösen die Klammer auf: ${M} + x = ${k * h} + ${k}x<br>`
        + `Wir sammeln die x rechts, wo es mehr davon gibt, und subtrahieren auf beiden Seiten x und ${k * h}: ${M} − ${k * h} = ${k}x − x, also ${D} = ${k1 === 1 ? "" : k1}x<br>`
        + (k1 === 1 ? "" : `Wir dividieren beide Seiten durch ${k1}: x = ${D} : ${k1} = ${x}<br>`)
        + `In <b>${qty(x, "Jahr", "d")}</b> ist es so weit. Probe: Dann sind beide ${M + x} und ${h + x} Jahre alt, und ${k} · ${h + x} = ${M + x} ✓`;
    },
    // A und B: Wert der großen (big) und der kleinen Sache (small); n: [min, max] für die Gesamtzahl
    ctx: [
      { q: (n, t) => `Auf einem Bauernhof leben Hühner und Kaninchen, zusammen ${n} Tiere mit ${t} Beinen.`, big: "Kaninchen", small: "Hühner", A: 4, B: 2, que: "Beine", n: [12, 40] },
      { q: (n, t) => `Auf einem Parkplatz stehen Autos und Motorräder, zusammen ${n} Fahrzeuge mit ${t} Rädern.`, big: "Autos", small: "Motorräder", A: 4, B: 2, que: "Räder", n: [12, 40] },
      { q: (n, t) => `In einem Verleih stehen Fahrräder und Dreiräder, zusammen ${n} Fahrzeuge mit ${t} Rädern.`, big: "Dreiräder", small: "Fahrräder", A: 3, B: 2, que: "Räder", n: [10, 35] },
      { q: (n, t) => `Eine Eintrittskarte für Erwachsene kostet 7 € und eine für Kinder 4 €. Für einen Ausflug werden ${n} Karten gekauft, und sie kosten zusammen ${t} €.`, big: "Karten für Erwachsene", small: "Karten für Kinder", A: 7, B: 4, que: "Kosten in Euro", n: [10, 40] },
      { q: (n, t) => `In einem Restaurant stehen Tische mit 6 Stühlen und Tische mit 4 Stühlen, zusammen ${n} Tische mit ${t} Stühlen.`, big: "Tische mit 6 Stühlen", small: "Tische mit 4 Stühlen", A: 6, B: 4, que: "Stühle", n: [8, 25] },
    ],
    dos_q: (c, n, tot, big) => `${c.q(n, tot)} Wie viele ${big ? c.big : c.small} sind es?`,
    dos_s: (c, n, tot, x, big) => {
      const k = c.A - c.B, kx = k === 1 ? "x" : k + "x", y = n - x, f = (z, w, on) => on ? `<b>${z} ${w}</b>` : `${z} ${w}`;
      return `x ist die Anzahl der ${c.big}. Für die Anzahl der ${c.small} bleibt <b>das, was bis ${n} fehlt</b>: ${n} − x.`
        + `<br>Gleichung für die ${c.que}: ${c.A}x + ${c.B}(${n} − x) = ${tot}`
        + `<br>Wir lösen die Klammer auf: ${c.A}x + ${c.B * n} − ${c.B}x = ${tot}`
        + `<br>Wir fassen zusammen: ${kx} + ${c.B * n} = ${tot}`
        + `<br>Wir subtrahieren auf beiden Seiten ${c.B * n}: ${kx} = ${tot - c.B * n}`
        + (k === 1 ? "" : `<br>Wir dividieren beide Seiten durch ${k}: x = ${tot - c.B * n} : ${k} = ${x}`)
        + `<br>Es sind ${f(x, c.big, big)} und ${n} − ${x} = ${f(y, c.small, !big)}. Probe: ${c.A} · ${x} + ${c.B} · ${y} = ${c.A * x} + ${c.B * y} = ${tot} ✓`;
    },
  },
  // m7.ec.problema (die Reihenfolge ist im Code festgelegt)
  ec_prob: [
    { q: s => `Die Summe von drei aufeinanderfolgenden Zahlen ist ${s}. Wie heißt die kleinste der drei Zahlen?`,
      s: (s, x) => `x ist die kleinste Zahl. Gleichung: x + (x + 1) + (x + 2) = ${s}<br>Wir fassen zusammen: 3x + 3 = ${s}<br>Wir subtrahieren auf beiden Seiten 3: 3x = ${s - 3}<br>Wir dividieren beide Seiten durch 3: x = <b>${x}</b>` },
    { q: (a, d, y) => `Anna ist ${a} Jahre älter als ihr Bruder. Zusammen sind sie ${y} Jahre alt. Wie alt ist der Bruder?`,
      s: (a, y, x) => `Der Bruder ist x Jahre alt und Anna x + ${a}. Gleichung: x + x + ${a} = ${y}<br>Wir fassen zusammen und subtrahieren auf beiden Seiten ${a}: 2x = ${y - a}<br>Wir dividieren beide Seiten durch 2: x = ${x}. Der Bruder ist <b>${qty(x, "Jahr")}</b> alt.` },
    { q: (p, k) => `Ein Rechteck ist ${k} cm länger als breit, und sein Umfang ist ${p} cm. Wie breit ist es (in cm)?`,
      s: (p, k, x) => `Das Rechteck ist x cm breit und (x + ${k}) cm lang. Gleichung für den Umfang: 2x + 2(x + ${k}) = ${p}<br>Wir lösen die Klammer auf und fassen zusammen: 4x + ${2 * k} = ${p}<br>Wir subtrahieren auf beiden Seiten ${2 * k}: 4x = ${p - 2 * k}<br>Wir dividieren beide Seiten durch 4: x = ${x}. Das Rechteck ist <b>${x} cm</b> breit.` },
    { q: (t, k) => `Zwei Personen teilen sich ${t} €. Die eine bekommt dreimal so viel wie die andere${k ? ` und dazu noch ${k} €` : ""}. Wie viel Euro bekommt die andere, also die mit dem kleineren Betrag?`,
      s: (t, k, x) => `Der kleinere Betrag ist x Euro, der größere 3x${k ? ` + ${k}` : ""}. Gleichung: x + 3x${k ? ` + ${k}` : ""} = ${t}<br>${k ? `Wir fassen zusammen und subtrahieren auf beiden Seiten ${k}` : "Wir fassen zusammen"}: 4x = ${t - k}<br>Wir dividieren beide Seiten durch 4: x = ${x}. Der kleinere Betrag ist <b>${x} €</b>.` },
    { q: (n, r) => `Addiert man zu einer Zahl ihr Doppeltes, dann erhält man ${r}. Wie heißt die Zahl?`,
      s: (r, x) => `x ist die gesuchte Zahl. Gleichung: x + 2x = ${r}<br>Wir fassen zusammen: 3x = ${r}<br>Wir dividieren beide Seiten durch 3: x = <b>${x}</b>` },
  ],
});
DE.wrap(S);
})();
