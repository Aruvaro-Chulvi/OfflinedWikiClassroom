/* WikiAula — Texte von gen/mat7u4.js (Mathematik, Klasse 7, Kapitel 4: Brüche), auf Deutsch.
   erweitern/kürzen «mit»; gleichnamig machen mit dem Hauptnenner (kgV); dividieren = mit dem Kehrwert multiplizieren. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { noun } = DE;
const semi = s => String(s).replace(/, /g, "; ");
// Verb nach einem Bruch: Zähler 1 → Einzahl (1/3 der Kinder kommt, 2/3 der Kinder kommen)
const fv = (f, sg, pl) => /<span>1<\/span><span class="wa-frs">/.test(f) ? sg : pl;
// Zahl + Einheit: Zeichen bleiben, Substantive bekommen die Mehrzahl
const am = (n, u) => !u ? String(n) : /^(€|km)$/.test(u) ? `${n} ${u}` : `${n} ${noun(u, String(n) === "1" ? 1 : 2)}`;
// Ergebnis, wenn nötig noch gekürzt
const fin = (r0, r) => r0 === r ? `<b>${r}</b>` : `${r0} = <b>${r}</b> (gekürzt)`;
Object.assign(S, {
  fr_q: e => `Berechne: <b>${e}</b>`,
  fr_hint_simp: "Kürze das Ergebnis vollständig. Beispiel: 3/4",
  fr_comp_q: e => `Welche Zahl gehört in die Lücke, damit die Brüche gleichwertig sind? <b>${e}</b>`,
  fr_comp_s: (k, mult, r) => `Von einem Bruch zum anderen ${mult ? `wurde mit ${k} erweitert: Zähler und Nenner werden beide mit ${k} multipliziert` : `wurde mit ${k} gekürzt: Zähler und Nenner werden beide durch ${k} geteilt`}. In die Lücke gehört <b>${r}</b>.`,
  fr_simp_q: f => `Kürze vollständig: <b>${f}</b>`,
  fr_simp_s: (g, f, r) => `Der ggT von Zähler und Nenner ist ${g}. Wir kürzen mit ${g}: ${f} = <b>${r}</b>.`,
  fr_eq_q: (a, b) => `Sind <b>${a}</b> und <b>${b}</b> gleichwertig?`,
  fr_eq_s: (p1, p2, ok) => `Wir multiplizieren über Kreuz, also jeden Zähler mit dem Nenner des anderen Bruchs: ${p1} und ${p2}. ${ok ? "Die Produkte sind gleich: <b>Ja</b>, die Brüche sind gleichwertig." : "Die Produkte sind verschieden: <b>Nein</b>, die Brüche sind nicht gleichwertig."}`,
  fr_graf_q: "Welcher Bruchteil der Figur ist gefärbt?",
  fr_graf_s: (n, d, r) => `Die Figur hat ${d} gleich große Teile, und ${n === 1 ? "1 Teil ist" : `${n} Teile sind`} gefärbt: <b>${r}</b>.`,
  fr_cant_u: ["€", "km", "Person", "Liter", "", "Gramm"],
  fr_cant_q: (f, c, u) => `Berechne ${f} von ${!u ? c : /^(€|km)$/.test(u) ? `${c} ${u}` : `${c} ${noun(u, 2, "d")}`}.`,
  fr_de: (a, b) => `${a} von ${b}`,
  // u: Einheit (nur Deutsch benutzt sie in der Lösung)
  fr_cant_s: (c, d, n, r, u) => `Wir teilen durch den Nenner und multiplizieren ${n === 1 ? "mit dem Zähler 1" : "mit dem Zähler"}: ${c} : ${d} = ${c / d} und ${c / d} · ${n} = <b>${am(r, u)}</b>.`,
  fr_cmp_q: (a, b) => `Welches Zeichen gehört in die Lücke? <b>${a}</b> <span class="wa-hole">□</span> <b>${b}</b>`,
  fr_cmp_s: (a2, b2, sign) => `Wir machen die Brüche gleichnamig: ${a2} und ${b2}. Jetzt vergleichen wir die Zähler: <b>${sign}</b>.`,
  fr_cmp_s1: (a, b, sign) => `Beide Brüche haben denselben Nenner, also vergleichen wir die Zähler: ${a} ${a > b ? "&gt;" : "&lt;"} ${b}. Deshalb ist <b>${sign}</b>.`,
  fr_may_q: big => `Welcher dieser Brüche ist der ${big ? "größte" : "kleinste"}?`,
  fr_may_s: (list, r) => `Wir machen die Brüche gleichnamig: ${semi(list)}. Dann vergleichen wir die Zähler. Gesucht ist <b>${r}</b>.`,
  fr_sum_s: (m, e2, r0, r) => `Wir machen die Brüche gleichnamig (der Hauptnenner ist ${m}): ${e2} = ${fin(r0, r)}.`,
  fr_sum_s1: (e, r0, r) => `Die Nenner sind gleich, also rechnen wir nur mit den Zählern: ${e} = ${fin(r0, r)}.`,
  fr_mul_s: (e, r0, r) => `Wir multiplizieren Zähler mit Zähler und Nenner mit Nenner: ${e} = ${fin(r0, r)}.`,
  fr_cruz_par: (up, down, g) => `${up} (oben) und ${down} (unten) mit ${g}`,
  fr_mul_cruz: (e, pairs, mid, r) => `Vor dem Multiplizieren kürzen wir eine Zahl oben gegen eine Zahl unten: ${pairs.join("; ")}. Dann multiplizieren wir Zähler mit Zähler und Nenner mit Nenner: ${e} = ${mid} = <b>${r}</b>.`,
  fr_div_s: (e, e2, r0, r) => `Statt durch einen Bruch zu dividieren, multiplizieren wir mit seinem Kehrwert: ${e} = ${e2} = ${fin(r0, r)}.`,
  fr_inv_q: f => `Wie heißt der Kehrwert von <b>${f}</b>?`,
  fr_inv_s: (f, r) => `Beim Kehrwert tauschen Zähler und Nenner die Plätze: Aus ${f} wird <b>${r}</b>. Das Produkt der beiden Zahlen ist 1.`,
  fr_comb_s: "Zuerst berechnen wir die Klammern, dann Multiplikationen und Divisionen und zum Schluss Additionen und Subtraktionen. Gleichnamig machen wir die Brüche nur zum Addieren und Subtrahieren. Wenn es geht, kürzen wir schon vor dem Multiplizieren:",
  fr_comb_par: (p1, p2) => `Erste Klammer: ${p1}. Zweite Klammer: ${p2}.`,
  // m7.fr.problema
  fr_prob: [
    { q: (f1, f2) => `Lucia gibt ${f1} ihres Taschengelds für Bücher aus und ${f2} fürs Kino. Welcher Bruchteil des Taschengelds bleibt übrig?`,
      s: (a, b, sum, rest, note) => `Lucia gibt ${a} + ${b} = ${sum} ihres Taschengelds aus${note}.<br>Übrig bleibt 1 − ${rest}.` },
    { q: (f1, f2) => `Von den Jugendlichen einer Schule ${fv(f1, "kommt", "kommen")} ${f1} zu Fuß und ${f2} mit dem Bus. Der Rest kommt mit dem Fahrrad. Welcher Bruchteil kommt mit dem Fahrrad?`,
      s: (a, b, sum, rest, note) => `Zu Fuß oder mit dem Bus ${fv(sum.split(" = ").pop(), "kommt", "kommen")} ${a} + ${b} = ${sum}${note}.<br>Mit dem Fahrrad kommt der Rest, also 1 − ${rest}.` },
  ],
  fr_prob_mcm: (d1, d2, m) => ` (Hauptnenner von ${d1} und ${d2}: ${m})`,
  fr_prob2_q: (tot, f1, f2) => `In einem vollen Tank sind ${tot} Liter Wasser. Zuerst ${fv(f1, "wird", "werden")} ${f1} des Wassers verbraucht und dann ${f2} von dem, was noch da ist. Wie viele Liter bleiben übrig?`,
  fr_prob2_s: (f1, tot, d1, n1, g1, q1, f2, d2, n2, g2, r) => `Zuerst ${fv(f1, "wird", "werden")} ${f1} von ${tot} L verbraucht: ${tot} : ${d1} · ${n1} = ${g1} L. Es bleiben ${tot} − ${g1} = ${q1} L.<br>` +
    `Dann ${fv(f2, "wird", "werden")} ${f2} <b>vom Rest</b> verbraucht (nicht vom Ganzen): ${q1} : ${d2} · ${n2} = ${g2} L. Es bleiben ${q1} − ${g2} = <b>${r} Liter</b>.`,
  // Zähler immer ≥ 2 (Mehrzahl)
  fr_prob3: [
    { q: (f, p) => `Von den Jugendlichen einer Schule kommen ${f} mit dem Bus. Das sind ${p} Jugendliche. Wie viele Jugendliche hat die Schule insgesamt?`, u: "Jugendliche" },
    { q: (f, p) => `Malte hat schon ${f} eines Buches gelesen. Das sind ${p} Seiten. Wie viele Seiten hat das Buch?`, u: "Seiten" },
    { q: (f, p) => `Eine Wandergruppe hat schon ${f} ihres Weges geschafft. Das sind ${p} km. Wie viele Kilometer ist der ganze Weg lang?`, u: "km" },
    { q: (f, p) => `Anna hat schon ${f} vom Preis eines Fahrrads gespart. Das sind ${p} €. Wie viel Euro kostet das Fahrrad?`, u: "€" },
  ],
  fr_prob3_s: (f, p, n, d, k, tot, u) => { const e = window.WA.H.frac(1, d);
    return `Wir kennen einen Teil und suchen das Ganze. Weil ${f} zusammen ${p} ${u} sind, ist ${e} so viel wie ${p} : ${n} = ${k} ${u}.<br>` +
      `Das Ganze sind ${window.WA.H.frac(d, d)}, also ${d} · ${k} = <b>${tot} ${u}</b>.<br>Probe: ${f} von ${tot} sind ${tot} : ${d} · ${n} = ${p} ✓`; },
});
DE.wrap(S);
})();
