/* WikiAula — Texte von gen/mat11u7.js (Mathematik, Klasse 11, Kapitel 7: Kegelschnitte), auf Deutsch.
   Mittelpunkt M, große/kleine Halbachse a, b, lineare Exzentrizität c, numerische Exzentrizität ε, Leitlinie. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const B = s => String(s).includes("≈") ? String(s).replace(/≈ (.*)$/, "≈ <b>$1</b>") : `<b>${s}</b>`;   // √5 ≈ <b>2,24</b>
// Rundungshinweis nur, wenn c nicht aufgeht; Nenner aus «x²/25 + y²/9 = 1» (ohne Nenner: 1)
const RND = (e, s) => { const [p, q] = ["x", "y"].map(v => +(String(e).match(new RegExp(v + "²/(\\d+)")) || [0, 1])[1]); return Number.isInteger(Math.sqrt(s < 0 ? Math.abs(p - q) : p + q)) ? "" : " (Runde c auf Hundertstel.)"; };
const T = {
  co_cr_q: e => `Bestimme den Mittelpunkt und den Radius des Kreises <b>${e}</b>.`,
  co_cr_f: ["Mittelpunkt: x", "Mittelpunkt: y", "Radius"],
  co_cr_s: (g, c, red, a, b, r2, r) => `${g.includes("(") ? `Wir ordnen: ${g}. Quadratische Ergänzung (die Hälfte des Koeffizienten; ihr Quadrat subtrahieren wir wieder): ${c}. Die Zahlen bringen wir auf die rechte Seite: ${red}` : `Das ist schon die Mittelpunktsform, wenn die Zahl rechts steht: ${red}`}. Mittelpunkt <b>M(${a} | ${b})</b> und r = √${r2} = <b>${r}</b>.`,
  co_es_q: e => `Was stellt die Gleichung <b>${e}</b> dar?`,
  co_es_opts: ["Einen Kreis", "Einen einzigen Punkt", "Keinen Punkt"],
  co_es_s: (g, c, red, t, C) => `${g.includes("(") ? `Wir ordnen und ergänzen quadratisch: ${g} → ${c} → ${red}` : `Wir bringen die Zahl auf die rechte Seite: ${red}`}. ${t === 0 ? "Die rechte Seite ist positiv: Es ist ein <b>Kreis</b>." : t === 1 ? `Eine Summe von Quadraten ist nur dann 0, wenn beide 0 sind: Es ist <b>ein einziger Punkt</b>, ${C}.` : "Eine Summe von Quadraten kann nicht negativ sein: <b>Kein Punkt</b> erfüllt die Gleichung."}`,
  co_ce_q: (C, r) => `Welche Gleichung hat der Kreis mit dem Mittelpunkt M${C} und dem Radius ${r}?`,
  co_ce_s: (red, dev, e) => `Mittelpunktsform: ${red}. ${/\(/.test(red) ? `Wir multiplizieren die Quadrate aus: ${dev}. ` : ""}Wir bringen alles auf eine Seite: <b>${e}</b>.`,
  cp_t: {
    q0: (l, C, r) => `Wie liegt die Gerade <b>${l}</b> zum Kreis mit dem Mittelpunkt M${C} und dem Radius ${r}?`,
    opts: ["Sie ist eine Sekante", "Sie ist eine Tangente", "Sie ist eine Passante"],
    s0: (num, d, r, t) => `Wir vergleichen den Abstand des Mittelpunkts von der Geraden mit dem Radius: d = ${num}. ${t === 0 ? `Es ist d = ${d} &lt; r = ${r}: Die Gerade schneidet den Kreis in zwei Punkten, sie ist eine <b>Sekante</b>.` : t === 1 ? `Es ist d = r = ${r}: Die Gerade berührt den Kreis in genau einem Punkt, sie ist eine <b>Tangente</b>.` : `Es ist d = ${d} &gt; r = ${r}: Die Gerade und der Kreis haben keinen gemeinsamen Punkt, sie ist eine <b>Passante</b>.`}`,
    q1: (C, l) => `Ein Kreis mit dem Mittelpunkt M${C} hat die Gerade <b>${l}</b> als Tangente. Bestimme seinen Radius.`,
    sep: " und ",
    f1: "Radius",
    s1: (num, eq, r) => `Bei einer Tangente ist der Radius gleich dem Abstand des Mittelpunkts von der Geraden: r = ${num}. Der Kreis hat die Gleichung ${eq}. Radius: <b>${r}</b>.`,
    q2: (P, r2) => `Welche Geraden durch den Punkt P${P}, der außerhalb liegt, sind Tangenten an den Kreis <b>x² + y² = ${r2}</b>?`,
    s2: (l, eq, quad, m1, m2, ok) => `Die Geraden durch P haben die Form ${l}. Sie sind Tangenten, wenn ihr Abstand vom Mittelpunkt (0 | 0) gleich dem Radius ist: ${eq}. Wir quadrieren und ordnen: ${quad}, also m = ${m1} oder m = ${m2}. Tangenten: <b>${ok}</b>.`,
  },
  co_fo_q: e => `Wo liegen die Brennpunkte der Ellipse <b>${e}</b>?`,
  co_fo_s: (a2, v, a, b, c, ok) => `Der größere Nenner, ${a2}, steht unter ${v}: Die Hauptachse ist ${v === "y²" ? "senkrecht (y-Achse)" : "waagerecht (x-Achse)"}. a = ${a}, b = ${b} und c = √(a² − b²) = √(${a * a} − ${b * b}) = ${c}. Brennpunkte: <b>${ok}</b>.`,
  co_ee_q: (F, a) => `Welche Gleichung hat die Ellipse mit dem Mittelpunkt im Ursprung, den Brennpunkten ${F} und der großen Halbachse ${a}?`,
  co_ee_s: (a, c, b2, vert, ok) => `Bei der Ellipse ist b² = a² − c² = ${a * a} − ${c * c} = ${b2}. Die Brennpunkte liegen auf der ${vert ? "y-Achse: Der größere Nenner gehört unter y²" : "x-Achse: Der größere Nenner gehört unter x²"}: <b>${ok}</b>.`,
  co_he_q: (a, c) => `Welche Gleichung hat die Hyperbel mit dem Mittelpunkt im Ursprung, den Scheitelpunkten (±${a} | 0) und den Brennpunkten (±${c} | 0)?`,
  co_he_s: (a, c, b2, ok) => `Bei der Hyperbel ist c² = a² + b², also b² = c² − a² = ${c * c} − ${a * a} = ${b2}. Scheitelpunkte und Brennpunkte liegen auf der x-Achse: Der Term mit x² ist positiv. <b>${ok}</b>.`,
  co_el_q: e => `Gegeben ist die Ellipse <b>${e}</b>. Berechne die große Halbachse a, die kleine Halbachse b und die lineare Exzentrizität c.${RND(e, -1)}`,
  co_el_f: ["a", "b", "c"],
  co_el_s: (a, b, c) => `a² und b² sind die Nenner (a² ist der größere): <b>a = ${a}</b>, <b>b = ${b}</b>. Bei der Ellipse ist a² = b² + c², also c = √(a² − b²) = ${B(c)}.`,
  co_ex_q: e => `Berechne die numerische Exzentrizität ε der Ellipse <b>${e}</b>. (Runde auf Hundertstel.)`,
  co_ex_s: (c, a, r, ex) => `c = √(a² − b²) = ${c}, also ε = c/a = ${c}/${a} ${ex ? "=" : "≈"} <b>${r}</b> (bei der Ellipse immer kleiner als 1).`,
  co_hi_q: e => `Gegeben ist die Hyperbel <b>${e}</b>. Berechne die lineare Exzentrizität c und die positive Steigung ihrer Asymptoten.${RND(e, 1)}`,
  co_hi_f: ["c", "Steigung der Asymptote"],
  co_hi_s: (a, b, c, m, vert) => `${vert ? "Der Term mit y² ist positiv: Die Hauptachse ist senkrecht (es entscheidet das Vorzeichen, nicht der größere Nenner). " : ""}Bei der Hyperbel ist c² = a² + b²: c = √(${a * a} + ${b * b}) = ${B(c)}. Für die Asymptoten setzen wir die linke Seite gleich 0 und lösen nach y auf: y = ±${vert ? "(a/b)" : "(b/a)"}x. Die positive Steigung ist <b>${m}</b>.`,
  co_pa_q: e => `Berechne die Koordinaten des Brennpunkts der Parabel <b>${e}</b>.`,
  co_pa_f: ["Brennpunkt: x", "Brennpunkt: y"],
  co_pa_s: (eq, p, V, v, F, d, open, disp) => `Wir vergleichen mit ${disp ? (v === "x" ? "(y − k)² = 2p(x − h)" : "(x − h)² = 2p(y − k)") : v === "x" ? "y² = 2px" : "x² = 2py"}: ${eq}, also ist p = ${p}. Der Scheitelpunkt ist ${disp ? V : "der Ursprung"}, und der Brennpunkt liegt ${open} davon im Abstand |p/2|: <b>${F}</b>. Die Leitlinie ist ${d}.`,
  co_pa_dir: ["rechts", "links", "oberhalb", "unterhalb"],
  co_tipo_q: e => `Welchen Kegelschnitt stellt die Gleichung <b>${e}</b> dar?`,
  co_tipos: ["Einen Kreis", "Eine Ellipse", "Eine Hyperbel", "Eine Parabel"],
  co_tipo_g: "Um den Kegelschnitt zu erkennen, genügt ein Blick auf die Terme mit x² und y² (die übrigen verschieben ihn nur). ",
  co_tipo_s: ["x² und y² haben denselben Koeffizienten mit demselben Vorzeichen: ein <b>Kreis</b>.", "x² und y² haben verschiedene Koeffizienten, aber dasselbe Vorzeichen: eine <b>Ellipse</b>.", "x² und y² haben verschiedene Vorzeichen: eine <b>Hyperbel</b>.", "Nur eine der Variablen kommt im Quadrat vor: eine <b>Parabel</b>."],
};
DE.wrap(T);
Object.assign(S, T);
})();
