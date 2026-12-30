/* WikiAula — Texte von gen/mat11u11.js (Mathematik, Klasse 11, Kapitel 11: Anwendungen der Ableitung), auf Deutsch.
   linksgekrümmt (∪) / rechtsgekrümmt (∩); Gewinn G(x); Extremstelle = x-Wert, Hoch-/Tief-/Wendepunkt = Punkt. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const U = s => s.replace(" ∪ ", " und auf ");   // eine Funktion steigt «auf A und auf B», nicht «auf A ∪ B»
const T = {
  ap_ex_q: f => `Bestimme die lokalen Extremstellen von <b>f(x) = ${f}</b>: Gib an, an welcher Stelle das Maximum und an welcher das Minimum liegt.`,
  ap_ex_f: ["Maximum bei x =", "Minimum bei x ="],
  ap_ex_s: (d, fac, p, q, tv, mx, fmx, mn, fmn) => `f′(x) = ${d} = ${fac} wird für x = ${p} und für x = ${q} null. Wir testen in jedem Abschnitt einen Wert: ${tv}. Bei x = ${mx} wechselt f′ das Vorzeichen von + nach −: <b>Maximum bei x = ${mx}</b> mit f(${mx}) = ${fmx}. Bei x = ${mn} wechselt es von − nach +: <b>Minimum bei x = ${mn}</b> mit f(${mn}) = ${fmn}.`,
  ap_pa_q: (f, P) => `Bestimme a und b so, dass der Graph von <b>f(x) = ${f}</b> einen lokalen Extrempunkt in ${P} hat.`,
  ap_pa_w: [", also ", "; wir setzen b ein: ", " und "],
  ap_pa_s: (p, y, d, e1, P, e2, d2, v2, max) => `Extremstelle bei x = ${p}: f′(${p}) = 0. Mit f′(x) = ${d} erhalten wir ${e1}. Der Graph geht durch ${P}: f(${p}) = ${y}, also ${e2}. Probe mit der zweiten Ableitung f″(x) = ${d2}: Wegen f″(${p}) = ${v2} ${max ? "&lt;" : "&gt;"} 0 ist es ein <b>${max ? "Maximum" : "Minimum"}</b>.`,
  ap_cr_q: f => `Auf welchen Intervallen steigt <b>f(x) = ${f}</b>, und auf welchen fällt die Funktion?`,
  ap_cr_sm: "; ",
  ap_cr_o: (c, d) => `Sie steigt auf ${U(c)} und fällt auf ${U(d)}`,
  ap_cr_s: (d, p, q, tv, inc, dec) => `f′(x) = ${d} wird für x = ${p} und für x = ${q} null. Diese Stellen teilen die Zahlengerade in drei Abschnitte. Wir testen in jedem einen Wert: ${tv}. <b>Die Funktion steigt auf ${U(inc)} und fällt auf ${U(dec)}</b>.`,
  ap_in_q: f => `Bestimme den Wendepunkt des Graphen von <b>f(x) = ${f}</b>.`,
  ap_in_s: (d2, k, y) => `f″(x) = ${d2} wird für x = ${k} null und wechselt dort das Vorzeichen. Mit f(${k}) = ${y} erhalten wir den Wendepunkt <b>(${k} | ${y})</b>.`,
  ap_cv_q: f => `Wie ist der Graph von <b>f(x) = ${f}</b> gekrümmt? (∪: linksgekrümmt; ∩: rechtsgekrümmt.)`,
  ap_cv_o: k => [`∩ auf ]−∞; ${k}[ und ∪ auf ]${k}; +∞[`, `∪ auf ]−∞; ${k}[ und ∩ auf ]${k}; +∞[`, "∪ auf ganz ℝ", "∩ auf ganz ℝ"],
  ap_cv_s: (d2, k, up) => `f″(x) = ${d2} wird für x = ${k} null. ` + (up
    ? `Links davon ist f″(x) &lt; 0 (∩) und rechts davon f″(x) &gt; 0 (∪): <b>∩ auf ]−∞; ${k}[ und ∪ auf ]${k}; +∞[</b>.`
    : `Links davon ist f″(x) &gt; 0 (∪) und rechts davon f″(x) &lt; 0 (∩): <b>∪ auf ]−∞; ${k}[ und ∩ auf ]${k}; +∞[</b>.`),
  ap_cv4_s: (d2, up) => `f″(x) = ${d2}: Wegen x² ≥ 0 wechselt f″ nie das Vorzeichen (bei x = 0 ist f″(x) = 0, aber ohne Vorzeichenwechsel, also gibt es keinen Wendepunkt). ` +
    (up ? "<b>∪ auf ganz ℝ</b>." : "<b>∩ auf ganz ℝ</b>."),
  ap_le_q: (c, x) => `Von einer differenzierbaren Funktion f ist bekannt: ${c}. Was hat der Graph von f an der Stelle x = ${x}?`,
  ap_le_c: [
    c => `f′(${c}) = 0 und f″(${c}) &lt; 0`,
    c => `f′(${c}) = 0 und f″(${c}) &gt; 0`,
    c => `f′(x) &gt; 0 für x &lt; ${c} und f′(x) &lt; 0 für x &gt; ${c}`,
    c => `f′(x) &lt; 0 für x &lt; ${c} und f′(x) &gt; 0 für x &gt; ${c}`,
    c => `f″(x) &lt; 0 für x &lt; ${c} und f″(x) &gt; 0 für x &gt; ${c}`,
    c => `f″(x) &gt; 0 für x &lt; ${c} und f″(x) &lt; 0 für x &gt; ${c}`,
  ],
  ap_le_o: ["Einen Hochpunkt", "Einen Tiefpunkt", "Einen Wendepunkt"],
  ap_le_s: [
    "Die Tangente ist waagerecht, und der Graph ist rechtsgekrümmt (∩, f″ &lt; 0): Es ist ein <b>Hochpunkt</b>.",
    "Die Tangente ist waagerecht, und der Graph ist linksgekrümmt (∪, f″ &gt; 0): Es ist ein <b>Tiefpunkt</b>.",
    "Die Funktion steigt zuerst und fällt danach: Es ist ein <b>Hochpunkt</b>.",
    "Die Funktion fällt zuerst und steigt danach: Es ist ein <b>Tiefpunkt</b>.",
    "Die Krümmung wechselt von ∩ zu ∪: Es ist ein <b>Wendepunkt</b>.",
    "Die Krümmung wechselt von ∪ zu ∩: Es ist ein <b>Wendepunkt</b>.",
  ],
  ap_op_q: [
    s => `Zwei positive Zahlen haben die Summe ${s}. Wie groß muss jede sein, damit ihr Produkt möglichst groß ist?`,
    p => `Mit ${p} m Zaun soll ein rechteckiges Grundstück eingezäunt werden. Wie groß kann der Flächeninhalt höchstens sein (in m²)?`,
    l => `Ein rechteckiges Grundstück an einem Fluss soll mit ${l} m Zaun eingezäunt werden (die Seite am Fluss braucht keinen Zaun). Wie lang müssen die Seiten senkrecht zum Fluss sein, damit der Flächeninhalt möglichst groß ist (in m)?`,
    a => `Aus einem quadratischen Blech mit ${a} cm Seitenlänge schneidet man an den Ecken vier gleich große Quadrate aus und biegt die Ränder zu einer Schachtel ohne Deckel hoch. Welche Seitenlänge müssen die ausgeschnittenen Quadrate haben (in cm), damit das Volumen möglichst groß ist?`,
    p => `Das Produkt zweier positiver Zahlen ist ${p}. Wie groß ist ihre Summe mindestens?`,
    b => `Ein Unternehmen macht mit x hergestellten Stück einen Gewinn von G(x) = ${b} Euro. Wie viele Stück muss es herstellen, damit der Gewinn möglichst groß ist?`,
  ],
  ap_op_s: [
    (s, x) => `Die Zahlen sind x und ${s} − x, und ihr Produkt ist P(x) = x(${s} − x) = ${s}x − x². P′(x) = ${s} − 2x = 0 → x = ${x}. Wegen P″(x) = −2 &lt; 0 ist es ein Maximum: Beide Zahlen sind <b>${x}</b>.`,
    (p, l, a) => `Die Seiten sind x und ${p / 2} − x lang: A(x) = x(${p / 2} − x). A′(x) = ${p / 2} − 2x = 0 → x = ${l}, und wegen A″(x) = −2 &lt; 0 ist es ein Maximum. Das Grundstück ist ein Quadrat mit ${l} m Seitenlänge und dem Flächeninhalt <b>${a} m²</b>.`,
    (l, x, y, a) => `Die Seiten senkrecht zum Fluss sind x lang, die Seite parallel dazu ist ${l} − 2x lang: A(x) = x(${l} − 2x) = ${l}x − 2x². A′(x) = ${l} − 4x = 0 → x = <b>${x} m</b>. Wegen A″(x) = −4 &lt; 0 ist es ein Maximum (die andere Seite ist ${y} m lang, und der Flächeninhalt ist ${a} m²).`,
    (a, x, v) => `Schneidet man Quadrate mit der Seitenlänge x aus, dann hat die Schachtel die Maße (${a} − 2x) × (${a} − 2x) × x: V(x) = x(${a} − 2x)². V′(x) = (${a} − 2x)(${a} − 6x) = 0 → x = ${x} (die andere Lösung ergibt das Volumen 0). Die Quadrate haben die Seitenlänge <b>${x} cm</b> (Volumen: ${v} cm³).`,
    (p, r, s) => `Die Zahlen sind x und ${p}/x, und ihre Summe ist S(x) = x + ${p}/x. S′(x) = 1 − ${p}/x² = 0 → x = ${r}. Beide Zahlen sind ${r}, und die kleinste Summe ist <b>${s}</b>.`,
    (d, x, b) => `G′(x) = ${d} = 0 → x = ${x}. Wegen G″(x) &lt; 0 ist es ein Maximum: <b>${x} Stück</b> (${/^[−-]/.test(b) ? `auch dann macht das Unternehmen noch ${b.slice(1)} € Verlust, aber weniger als mit jeder anderen Stückzahl` : `der Gewinn ist dann ${b} €`}).`,
  ],
};
DE.wrap(T);
Object.assign(S, T);
})();
