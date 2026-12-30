/* WikiAula — Texte von gen/mat11u6.js (Mathematik, Klasse 11, Kapitel 6: Analytische Geometrie), auf Deutsch.
   Teilweise: nur die Schlüssel der Generatoren, die Klasse 10 zitiert (m11.ga.general, ga.posicion);
   die übrigen kommen mit Klasse 11, in einem eigenen Object.assign darunter. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const T = {
  ga_hint_frac: "Wenn das Ergebnis nicht ganzzahlig ist, schreibe es als Bruch, zum Beispiel −3/4.",
  ga_gen_q: e => `Gegeben ist die Gerade <b>${e}</b>. Bestimme ihre Steigung und ihren y-Achsenabschnitt.`,
  ga_gen_f: ["Steigung m", "y-Achsenabschnitt b"],
  ga_gen_s: (e, m, n) => `Wir lösen nach y auf: ${e}. Die Steigung ist <b>${m}</b> und der y-Achsenabschnitt <b>${n}</b>.`,
  ga_pos_q: (r, s) => `Wie liegen die Geraden <b>${r}</b> und <b>${s}</b> zueinander?`,
  ga_pos_opts: ["Sie schneiden sich in einem Punkt", "Sie sind parallel", "Sie sind identisch"],
  ga_pos_s: [
    "Die Koeffizienten von x und y stehen nicht im selben Verhältnis: Die Geraden <b>schneiden sich</b> in einem Punkt.",
    "Die Koeffizienten von x und y stehen im selben Verhältnis, die Absolutglieder aber nicht: Die Geraden sind <b>parallel</b>.",
    "Alle Koeffizienten stehen im selben Verhältnis: Es ist dieselbe Gerade, die beiden sind <b>identisch</b>.",
  ],
};
DE.wrap(T);
Object.assign(S, T);

// ── Klasse 11: die übrigen Schlüssel (m11.ga.*) ──
const V = s => String(s).replace(/ \| /g, "; ");   // Vektoren (3; 4), Punkte (3 | 4)
const EQ = ok => ok ? "=" : "≈";
const PS = s => String(s).replace(/= 0(?=\()/, "= 0 · ").replace(/= 0x$/, "= 0 · x");   // Steigung 0
// «y = 2x + 4 − 3 = 2x + 1» → «y = 2x + 4 − 3, also <b>y = 2x + 1</b>»
const LAST = r => { const k = r.lastIndexOf(" = "); return k > r.indexOf(" = ") ? `${r.slice(0, k)}, also <b>y${r.slice(k)}</b>` : `<b>${r}</b>`; };
const PPF = (pp, r) => pp === r ? `<b>${r}</b>` : `${PS(pp)}. Nach y aufgelöst: ${LAST(r)}`;
const ONE = s => String(s).replace(/(^|= )(−?)1(?=[(xy])/g, "$1$2");   // 1(x − 2) → (x − 2)
const BIS = s => String(s).replace(/\(([xy])\)/g, "$1").replace(/^\(([^()]*)\) =/, "$1 =").replace(/= \(([^()]*)\)$/, "= $1");
const T11 = {
  ga_hint_eq: "Schreibe die Gleichung in der Normalform, zum Beispiel y = 2x − 3 oder y = −x/2 + 1.",
  ga_pend_q: (A, B) => `Berechne die Steigung der Geraden durch A${A} und B${B}.`,
  ga_pend_s: (e, r) => `m = (y₂ − y₁)/(x₂ − x₁) = ${e} = <b>${r}</b>.`,
  ga_dos_q: (A, B) => `Schreibe die Gleichung der Geraden durch A${A} und B${B} in der Normalform.`,
  ga_dos_s: (e, m, A, pp, r) => `Steigung: m = (y₂ − y₁)/(x₂ − x₁) = ${e} = ${m}. Punkt-Steigungs-Form mit A${A}: ${PPF(pp, r)}.`,
  ga_pp_q: (P, m) => `Schreibe die Gleichung der Geraden durch P${P} mit der Steigung ${m} in der Normalform.`,
  ga_pp_s: (e, r) => `Punkt-Steigungs-Form: ${PPF(e, r)}.`,
  ga_corte_q: (r, s) => `Berechne den Schnittpunkt der Geraden <b>${r}</b> und <b>${s}</b>.`,
  ga_corte_mul: (a, b) => `Wir lösen das Gleichungssystem mit den Gleichungen I und II. Damit y wegfällt, rechnen wir ${`${a} − ${b[0] === "−" ? `(${b})` : b}`.replace(/− \(−(.*)\)$/, "+ $1")}`,
  ga_corte_e: (i, k, nk) => (k === 1 ? "" : k === -1 ? "−" : `${nk} · `) + ["", "I", "II"][i],
  ga_corte_s: (st1, st2, x, y) => `${st1}. Wir setzen in I ein: ${st2}. Schnittpunkt: <b>(${x} | ${y})</b>.`,
  ga_dpar_q: (r, s) => `Berechne den Abstand der parallelen Geraden <b>${r}</b> und <b>${s}</b>. (Runde auf Hundertstel.)`,
  ga_dpar_s: (P, sub, r, short) => {
    const [, z, n] = sub.match(/(\d+)\/(\d+)$/), one = n === "1";
    return `Wir nehmen einen Punkt der ersten Geraden${one ? "" : " (für x setzen wir einen bequemen Wert ein und lösen nach y auf)"}: (${P.slice(1, -1)}). Sein Abstand von der zweiten: d = ${one ? sub.replace(/ = \d+\/1$/, "") : sub} ${EQ(Number.isInteger(Math.round(z / n * 1e10) / 1e8))} <b>${r}</b>. (Abkürzung, weil A und B in beiden Gleichungen gleich sind: ${short}.)`;
  },
  ga_ang_m: (m1, m2, e, r, ex) => `Mit den Steigungen m₁ = ${m1} und m₂ = ${m2}: tan α = |(m₂ − m₁)/(1 + m₁ · m₂)| = ${e}, also α ${EQ(ex)} <b>${r}°</b>.`,
  ga_par_q: (r, P) => `Gegeben ist die Gerade <b>${r}</b>. Schreibe die Gleichung der Parallelen durch P${P} in der Normalform.`,
  ga_perp_q: (r, P) => `Gegeben ist die Gerade <b>${r}</b>. Schreibe die Gleichung der Senkrechten durch P${P} in der Normalform.`,
  ga_par_s: (m, e, r) => `Parallele Geraden haben die gleiche Steigung, m = ${m}. Punkt-Steigungs-Form: ${PPF(e, r)}.`,
  ga_perp_s: (m, mp, e, r) => `Die gegebene Gerade hat die Steigung m = ${m}, also haben ihre Senkrechten die Steigung −1/m = ${mp}. Punkt-Steigungs-Form: ${PPF(e, r)}.`,
  ga_dpp_q: (A, B) => `Berechne den Abstand zwischen A${A} und B${B}. (Runde auf Hundertstel.)`,
  ga_dpp_s: (e, r, ex) => `d = √((x₂ − x₁)² + (y₂ − y₁)²) = ${e} ${EQ(ex)} <b>${r}</b>.`,
  ga_dpr_q: (P, r) => `Berechne den Abstand des Punktes P${P} von der Geraden <b>${r}</b>. (Runde auf Hundertstel.)`,
  ga_dpr_s: (e, r, ex) => `d = |Ax₀ + By₀ + C| / √(A² + B²) = ${e} ${EQ(ex)} <b>${r}</b>.`,
  ga_ang_q: (r, s) => `Berechne den Schnittwinkel der Geraden <b>${r}</b> und <b>${s}</b> in Grad. (Runde auf Hundertstel.)`,
  ga_ang_s: (n, e, r, ex) => `Mit den Normalenvektoren (A; B), also ${n} (der Winkel ist derselbe wie bei den Richtungsvektoren): ${e}, also α ${EQ(ex)} <b>${r}°</b>.`,
  ga_ang_n: (u, v) => `${V(u)} und ${V(v)}`,
  ga_med_q: (A, B) => `Schreibe die Gleichung der Mittelsenkrechten der Strecke von A${A} nach B${B} in der Normalform.`,
  ga_med_s: (eq, gen, r, M, m, mp) => `Ein Punkt P(x | y) der Mittelsenkrechten ist von A und B gleich weit entfernt: ${eq}. Beim Ausmultiplizieren fallen x² und y² weg, und es bleibt ${gen}. Nach y aufgelöst: <b>${r}</b>. Probe: Die Gerade geht durch den Mittelpunkt M${M}, und ihre Steigung ${mp} ist die der Senkrechten zu AB (Steigung ${m}).`,
  gf_t: {
    q0: (P, v) => `Welche Gleichung in der allgemeinen Form hat die Gerade durch P${P} mit dem Richtungsvektor v = ${V(v)}?`,
    s0c: (cont, cruz) => `Symmetrische Form: ${cont}. Wir beseitigen die Nenner, indem wir über Kreuz multiplizieren: ${ONE(cruz)}.`,
    s0v: x => `Die erste Koordinate des Richtungsvektors ist 0: Die Gerade ist senkrecht (parallel zur y-Achse), x = ${x}.`,
    s0e: r => `Wir bringen alles auf eine Seite (und vereinfachen, mit positivem Koeffizienten von x): <b>${r}</b>.`,
    q1: (Q, e) => `Liegt der Punkt Q${Q} auf der Geraden <b>${e}</b>?`,
    yn: ["Ja", "Nein"],
    s1: (ex, t1, ey, t2, yes) => `Wir suchen ein t, das zu beiden Koordinaten passt. Mit x: ${ex}, also t = ${t1}. Mit y: ${ey}, also t = ${t2}. ${yes ? "Es ist dasselbe t: <b>Ja</b>, Q liegt auf der Geraden." : "Das sind verschiedene Werte: <b>Nein</b>, Q liegt nicht auf der Geraden."}`,
    q2: (A, B) => `Welche Gleichung hat die Gerade durch A${A} und B${B}?`,
    nope: "Sie hat keine Gleichung",
    s2: (a, r) => `Beide Punkte haben dieselbe x-Koordinate: Die Gerade ist <b>senkrecht</b> (parallel zur y-Achse) und hat keine Steigung; man kann sie nicht als y = mx + b schreiben. Alle ihre Punkte haben die x-Koordinate ${a}: <b>${r}</b>.`,
    q3: (A, B) => `Welche Parameterform hat die Gerade durch A${A} und B${B}?`,
    s3: (v, A, r) => `Ein Richtungsvektor ist AB = ${V(v)}, und ein Punkt ist A${A}: <b>${r}</b>. (Mit B oder mit einem anderen Vielfachen von AB erhält man andere Parameterformen derselben Geraden.)`,
  },
  gl_t: {
    q0: (r, s) => `Welche Gleichungen haben die beiden Winkelhalbierenden der Geraden <b>${r}</b> und <b>${s}</b>?`,
    s0: (eq, e1, e2, r1, r2) => `Die Punkte der Winkelhalbierenden sind von beiden Geraden gleich weit entfernt: ${eq.replace(/\/1(?= |$)/g, "")}. Zwei Beträge sind gleich, wenn die Terme darin gleich sind oder sich nur im Vorzeichen unterscheiden: ${BIS(e1)} oder ${BIS(e2)}. Vereinfacht: <b>${r1}</b> und <b>${r2}</b> (senkrecht zueinander).`,
    q1: e => `Bestimme den Mittelpunkt M(a | b) und den Radius r des Kreises <b>${e}</b>.`,
    pair: (a, b) => `${a} und ${b}`,
    f: ["a (Mittelpunkt)", "b (Mittelpunkt)", "r (Radius)"],
    s1: (cs, red, C, r) => `${cs.includes("(") ? `Quadratische Ergänzung (die Hälfte des Koeffizienten; ihr Quadrat subtrahieren wir wieder): ${cs}. Die Zahlen bringen wir auf die rechte Seite` : "Die Zahl bringen wir auf die rechte Seite"}: ${red}. Mittelpunkt <b>M${C}</b> und Radius <b>r = ${r}</b>.`,
  },
};
DE.wrap(T11);
Object.assign(S, T11);
})();
