/* WikiAula — Texte von gen/mat11u8.js (Mathematik, Klasse 11, Kapitel 8: Funktionen), auf Deutsch.
   Oben die Schlüssel, die schon Klasse 10 zitiert (m11.fu.dominio); darunter, in einem eigenen Block, die von Klasse 11. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const T = {
  fu_dom_q: f => `Welche Definitionsmenge hat die Funktion <b>f(x) = ${f}</b>?`,
  fu_dom_s: (k, a, ok) => [
    `Ein Bruch ist nicht definiert, wenn sein Nenner 0 ist: x = ${a} ist ausgeschlossen. Definitionsmenge: <b>${ok}</b>.`,
    `Unter einer Quadratwurzel muss eine Zahl ≥ 0 stehen: x ≥ ${a}. Definitionsmenge: <b>${ok}</b>.`,
    `Unter einer Quadratwurzel muss eine Zahl ≥ 0 stehen: x ≤ ${a}. Definitionsmenge: <b>${ok}</b>.`,
    `Der Logarithmus ist nur für positive Zahlen definiert: x &gt; ${a}. Definitionsmenge: <b>${ok}</b>.`,
    `Der Nenner wird 0, wenn x² = ${ok.replace(/.*\{−(\d+).*/, (m, b) => b * b)} ist, also für x = ±${ok.replace(/.*\{−(\d+).*/, "$1")}. Definitionsmenge: <b>${ok}</b>.`,
    `Der Nenner x² + … ist immer positiv und wird nie 0. Definitionsmenge: <b>ℝ</b>.`,
    `Ein Polynom kann man für jede reelle Zahl berechnen. Definitionsmenge: <b>ℝ</b>.`,
  ][k],
};
DE.wrap(T);
Object.assign(S, T);

/* Klasse 11: die übrigen Schlüssel */
const NEG = n => n < 0 ? "−" + -n : String(n);
const EH = n => `um ${Math.abs(n)} ${Math.abs(n) === 1 ? "Einheit" : "Einheiten"}`;   // um 1 Einheit, um 3 Einheiten
const LR = h => h > 0 ? "nach rechts" : "nach links", OU = v => v > 0 ? "nach oben" : "nach unten";
const T11 = {
  fu_hint: "Schreibe den Term in x, zum Beispiel 3x^2 − 2x + 1, (x − 4)/2, ln(x + 1) oder e^(x − 2).",
  fd_t: {
    s0: (fr, a, b, lo, hi, ok) => `Der Radikand darf nicht negativ sein: ${fr} ≥ 0. Wichtige Stellen: ${a} (dort wird der Zähler 0, der Bruch hat den Wert 0: Die Stelle gehört dazu) und ${b} (dort wird der Nenner 0: Die Stelle gehört nie dazu). Vorzeichentabelle: Der Quotient ist links von ${lo} und rechts von ${hi} positiv und dazwischen negativ. Definitionsmenge: <b>${ok}</b>.`,
    s1: (b2, b, ok) => `Der Logarithmus ist nur für positive Zahlen definiert: x² − ${b2} &gt; 0, also x² &gt; ${b2}. Die Parabel y = x² − ${b2} verläuft außerhalb ihrer Nullstellen −${b} und ${b} oberhalb der x-Achse (die Nullstellen selbst gehören nicht dazu: Den Logarithmus von 0 gibt es nicht). Definitionsmenge: <b>${ok}</b>.`,
    s2: (e, f, lo, hi, ok) => `Der Radikand darf nicht negativ sein: ${e} ≥ 0. Wir faktorisieren: ${e} = ${f}, mit den Nullstellen ${lo} und ${hi}. Die nach oben geöffnete Parabel ist außerhalb ihrer Nullstellen positiv und an den Nullstellen 0 (sie gehören dazu). Definitionsmenge: <b>${ok}</b>.`,
    s3: (a, b, ok) => `Es gibt zwei Bedingungen: für den Radikanden x ≥ ${a} und für den Nenner x ≠ ${b}. Die Definitionsmenge ist die Schnittmenge: <b>${ok}</b>.`,
  },
  fu_rec_d: (eq, s1, s2, s3, a, ok) => `Wir lösen nach x auf: ${eq} → ${s1} → (Terme mit x zusammenfassen) ${s2} → ${s3}. Dieses x existiert für jedes y außer y = ${a}, denn dort wird der Nenner 0. Wertemenge: <b>${ok}</b>.`,
  fu_rec_q: f => `Welche Wertemenge hat die Funktion <b>f(x) = ${f}</b>?`,
  fu_rec_s: (k, v, z, s) => [
    `Ein Quadrat ist nie negativ: ${s}² ≥ 0, also f(x) ≥ ${z}, und im Scheitelpunkt wird dieser Wert angenommen. Wertemenge: <b>[${v}; +∞[</b>.`,
    `−${s}² ist nie positiv, also f(x) ≤ ${v}: Der Scheitelpunkt ist ein Hochpunkt. Wertemenge: <b>]−∞; ${v}]</b>.`,
    `Die Wurzel nimmt alle Werte ≥ 0 an${v === "0" ? "" : `; mit dem Summanden ${v} ist f(x) ≥ ${v}`}. Wertemenge: <b>[${v}; +∞[</b>.`,
    `e<sup>x</sup> nimmt alle positiven Werte an, aber nie den Wert 0${v === "0" ? "" : `; mit dem Summanden ${v} ist f(x) &gt; ${v}`}. Wertemenge: <b>]${v}; +∞[</b>.`,
    `1/${s} nimmt alle Werte außer 0 an${v === "0" ? " (y = 0 ist die waagerechte Asymptote)" : `; mit dem Summanden ${v} wird der Wert ${v} nie angenommen (y = ${v} ist die waagerechte Asymptote)`}. Wertemenge: <b>ℝ \\ {${v}}</b>.`,
  ][k],
  fu_sim_q: f => `Welche Symmetrie hat die Funktion <b>f(x) = ${f}</b>?`,
  fu_sim_o: ["Sie ist gerade (achsensymmetrisch zur y-Achse)", "Sie ist ungerade (punktsymmetrisch zum Ursprung)", "Sie ist weder gerade noch ungerade"],
  fu_sim_s: (k, m) => `Wir berechnen f(−x) = ${m}. ` + [
    "Das ist gleich f(x): Die Funktion ist <b>gerade</b> (x kommt nur mit geraden Exponenten vor).",
    "Das ist gleich −f(x): Die Funktion ist <b>ungerade</b> (x kommt nur mit ungeraden Exponenten vor).",
    "Das ist weder f(x) noch −f(x): Die Funktion ist <b>weder gerade noch ungerade</b> (gerade und ungerade Exponenten sind gemischt).",
  ][k],
  fu_sim_s2: (m, k) => `Wir berechnen f(−x) = ${m}. ` + ["Das ist gleich f(x): Die Funktion ist <b>gerade</b>.", "Das ist gleich −f(x): Die Funktion ist <b>ungerade</b>.", "Das ist weder f(x) noch −f(x): Die Funktion ist <b>weder gerade noch ungerade</b>."][k],
  fc_t: {
    pair: (f, g) => `f(x) = ${f} und g(x) = ${g}`,
    q0: h => `Wir möchten h(x) = ${h} als g(f(x)) schreiben. Wie lauten f (die innere Funktion, die man zuerst anwendet) und g?`,
    s0: (inn, n) => `Zuerst berechnet man aus x den Wert ${inn}: Das ist die innere Funktion, <b>f(x) = ${inn}</b>. Danach potenziert man mit ${n}: <b>g(x) = x<sup>${n}</sup></b>. Probe: g(f(x)) = (${inn})<sup>${n}</sup> ✓.`,
    q1: f => `Es ist f(x) = ${f} und g(x) = √x. Welche Definitionsmenge hat g ∘ f?`,
    s1: (f, a, ok) => `(g ∘ f)(x) = ${f === "x" ? "√x" : `√(${f})`}. f ist auf ganz ℝ definiert, aber g braucht einen Wert ≥ 0: ${f === "x" ? "" : `${f} ≥ 0, also `}x ≥ ${a}. Definitionsmenge: <b>${ok}</b>.`,
  },
  fu_cn_q: (op, f, g, t) => `Es ist f(x) = ${f} und g(x) = ${g}. Berechne <b>(${op})(${t})</b>.`,
  fu_cn_s: (p, t, pt, q, r) => `Zuerst wenden wir ${p} an: ${p}(${t}) = ${pt}. Danach ${q}: ${q}(${pt}) = <b>${r}</b>.`,
  fu_cx_q: (op, f, g) => `Es ist f(x) = ${f} und g(x) = ${g}. Bestimme den Term von <b>(${op})(x)</b>.`,
  fu_cx_s: (paso, r) => `${paso} = <b>${r}</b>.`,
  fu_inv_q: f => `Bestimme die Umkehrfunktion von <b>f(x) = ${f}</b>.`,
  fu_inv_s: (k, r) => [
    `Wir schreiben y = f(x), lösen nach x auf und vertauschen die Namen der Variablen: <b>f⁻¹(x) = ${r}</b>.`,
    `Wir schreiben y = f(x), lösen nach x auf (zuerst multiplizieren, dann subtrahieren) und vertauschen die Namen: <b>f⁻¹(x) = ${r}</b>.`,
    `y = e<sup>x</sup> + c → e<sup>x</sup> = y − c → x = ln(y − c). Wir vertauschen die Namen: <b>f⁻¹(x) = ${r}</b> (Exponential- und Logarithmusfunktion sind Umkehrfunktionen voneinander).`,
    `y = ln x + c → ln x = y − c → x = e<sup>y − c</sup>. Wir vertauschen die Namen: <b>f⁻¹(x) = ${r}</b>.`,
    `y = a/(x − b) → x − b = a/y → x = a/y + b. Wir vertauschen die Namen: <b>f⁻¹(x) = ${r}</b>.`,
  ][k],
  fu_inv_s2: (st, r) => `Wir schreiben y = f(x) und lösen nach x auf: ${st}. Wir vertauschen die Namen (die Variable, die man einsetzt, heißt üblicherweise x): <b>f⁻¹(x) = ${r}</b>.`,
  fu_inv_v_q: (f, y) => `Es ist f(x) = ${f}. Berechne <b>f⁻¹(${y})</b>.`,
  fu_inv_v_s: (f, y, t) => `f⁻¹(${y}) ist die Zahl x mit f(x) = ${y}: ${f} = ${y} → x = <b>${t}</b>.`,
  fu_tr_q: (b, g) => `Den Graphen von <b>y = ${g}</b> erhält man, indem man den von y = ${b} verschiebt. Um wie viele Einheiten wird er verschoben? (Positiv: nach rechts oder nach oben; negativ: nach links oder nach unten.)`,
  fu_tr_f: ["In x-Richtung", "In y-Richtung"],
  fu_tr_s: (h, v) => `y = f(x − h) + v ist der Graph von f, um h Einheiten in x-Richtung und um v in y-Richtung verschoben. Achte auf das Vorzeichen in der Klammer: „x − 3“ verschiebt nach rechts (h = 3) und „x + 3“ nach links (h = −3). In x-Richtung: <b>${h}</b>; in y-Richtung: <b>${v}</b>.`,
  fu_tr2_q: (b, g) => `Wie erhält man den Graphen von <b>y = ${g}</b> aus dem von y = ${b}?`,
  ft_t: {
    d: (c, h, v) => `${c === -1 ? "Spiegelung an der x-Achse" : c === 1 ? "Keine Streckung" : c < 0 ? `Streckung in y-Richtung mit dem Faktor ${-c} und Spiegelung an der x-Achse` : `Streckung in y-Richtung mit dem Faktor ${c}`}; Verschiebung ${EH(h)} ${LR(h)} und um ${Math.abs(v)} ${OU(v)}`,
    s: (c, h, v) => `Wir vergleichen mit y = c · f(x − h) + v. Der Faktor vor der Funktion, c = ${NEG(c)}, ${c === -1 ? "ändert nur das Vorzeichen der Funktionswerte (Spiegelung an der x-Achse)" : c < 0 ? `streckt den Graphen in y-Richtung (Faktor ${-c}), und sein Vorzeichen spiegelt ihn an der x-Achse` : `streckt den Graphen in y-Richtung (Faktor ${c})`}. Innen steht x ${h > 0 ? "−" : "+"} ${Math.abs(h)}: h = ${NEG(h)}, also <b>${EH(h)} ${LR(h)}</b>. Der Summand ${NEG(v)} außen verschiebt den Graphen <b>${EH(v)} ${OU(v)}</b>.`,
  },
  fu_tr2_o: c => ["Spiegelung an der x-Achse", "Spiegelung an der y-Achse", `Streckung in y-Richtung mit dem Faktor ${c}`, `Stauchung in x-Richtung auf 1/${c} der Breite`],
  fu_tr2_s: [
    "−f(x) ändert das Vorzeichen jedes Funktionswerts: <b>Spiegelung an der x-Achse</b>.",
    "f(−x) ändert das Vorzeichen jeder x-Koordinate: <b>Spiegelung an der y-Achse</b>.",
    "c · f(x) multipliziert jeden Funktionswert mit c: <b>Streckung in y-Richtung</b>.",
    "f(c · x) nimmt an jeder Stelle x den Wert an, den f an der Stelle c · x hatte: Der Graph wird zur y-Achse hin zusammengedrückt (<b>Stauchung in x-Richtung</b>, die Breite wird durch c geteilt).",
  ],
  fu_tipo_q: f => `Zu welchem Typ gehört die Funktion <b>f(x) = ${f}</b>?`,
  fu_tipo_o: ["Lineare Funktion", "Quadratische Funktion", "Exponentialfunktion", "Logarithmusfunktion", "Antiproportionale Funktion (auch verschoben)", "Wurzelfunktion"],
  fu_tipo_s: [
    "x kommt nur in der ersten Potenz vor: eine <b>lineare Funktion</b>, ihr Graph ist eine Gerade.",
    "Der höchste Exponent von x ist 2: eine <b>quadratische Funktion</b>, ihr Graph ist eine Parabel.",
    "Das x steht im Exponenten: eine <b>Exponentialfunktion</b>.",
    "Es ist ein Logarithmus von x: eine <b>Logarithmusfunktion</b>.",
    "Der Term hat die Form k/x (oder ist eine Verschiebung davon): eine <b>antiproportionale Funktion</b>, ihr Graph ist eine Hyperbel.",
    "Das x steht unter einer Wurzel: eine <b>Wurzelfunktion</b>.",
  ],
};
DE.wrap(T11);
Object.assign(S, T11);
})();
