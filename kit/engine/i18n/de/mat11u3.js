/* WikiAula — Texte von gen/mat11u3.js (Mathematik, Klasse 11, Kapitel 3: Algebra), auf Deutsch.
   Zuerst m11.al.racional (ec_q, rac_s), das Klasse 9 zitiert (u5-ecuaciones/fracciones-algebraicas), und darunter
   m11.al.irracional, al.inec1 und al.inecracional, die Klasse 10 zitiert; die übrigen (Klasse 11) stehen in einem
   eigenen Object.assign am Ende. Schreibweise der Intervalle und Listen: S.m11.nota (de/mat11u1.js). */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
Object.assign(S, {
  ec_q: e => `Löse die Gleichung <b>${e}</b>.`,
  rac_s: (steps, x) => `Wir multiplizieren beide Seiten mit dem Nenner (er darf nicht 0 sein): ${steps}, also <b>x = ${x}</b>. Für diesen Wert ist der Nenner nicht 0.`,
});
DE.wrap(S);

// ── Klasse 10: m11.al.irracional, m11.al.inec1, m11.al.inecracional ──
const T = {
  ec_hint_set: "Schreibe alle Lösungen mit einem Semikolon dazwischen, zum Beispiel −2; 3.",
  irr_s: (steps, checks, ok) => `Die Wurzel steht schon allein: Wir quadrieren beide Seiten: ${steps}. Probe in der ursprünglichen Gleichung (beim Quadrieren können Scheinlösungen dazukommen): ${checks}. ${ok.includes(";") ? "Lösungen" : "Lösung"}: ${ok.includes(";") ? ok.replace("x = ", "") : ok}.`,
  irr_chk: (x, lhs, rhs, ok) => `x = ${x}: ${lhs === null ? "Unter der Wurzel steht eine negative Zahl ✗" : `${lhs.replace(/= -(?=\d)/g, "= −")}, und die andere Seite ist ${rhs} ${ok ? "✓" : "✗"}`}`,
  in_q: e => `Löse die Ungleichung <b>${e}</b>.`,
  in1_s: (steps, r) => `${steps}. Lösungsmenge: <b>${r}</b>.`,
  in1_flip: " (beim Dividieren durch eine negative Zahl dreht sich das Ungleichheitszeichen um)",
  inr_s: (a, b, r, closedA, lo, hi, pos, rel) => `Der Zähler wird 0 für x = ${a}, der Nenner für x = ${b}. Vorzeichentabelle: In ]−∞; ${lo}[ sind beide Faktoren negativ (Quotient +); zwischen ${lo} und ${hi} ist einer positiv und der andere negativ (Quotient −); in ]${hi}; +∞[ sind beide positiv (Quotient +). Gesucht ist ${rel} 0: ${pos ? "außerhalb" : "dazwischen"}. Die ${b} gehört nie dazu (dort ist der Nenner 0)${closedA ? `, die ${a} dagegen schon, denn dort ist der Bruch 0` : ""}. Lösungsmenge: <b>${r}</b>.`,
};
DE.wrap(T);
Object.assign(S, T);

// ── Klasse 11: die übrigen Schlüssel (m11.al.*) ──
const LS = s => String(s).includes(";") ? "Lösungen" : "Lösung";
const NEG = n => n < 0 ? "−" + -n : String(n);
// Der Code nummeriert mit E₁, E₂, E₃; in der Lektion heißen die Gleichungen I, II, III: E₂ − 2E₁ → II − 2 · I
const ROW = s => String(s).replace(/(\d*)E<sub>(\d)<\/sub>/g, (m, k, i) => (k ? k + " · " : "") + ["", "I", "II", "III"][i]);
// Vorzeichentabelle: «]−∞; −2[: −; ]−2; 0[: +» → «]−∞; −2[ negativ, ]−2; 0[ positiv»
const TAB = s => String(s).replace(/: −(?=;|$)/g, " negativ").replace(/: \+(?=;|$)/g, " positiv").replace(/(negativ|positiv);/g, "$1,");
const T11 = {
  bic_s: (eq, t1, t2, neg, a, sols) => `Substitution t = x²: ${eq} → t = ${NEG(t1)} oder t = ${t2}. Rücksubstitution, x = ±√t: ${neg < 0 ? `t = −${-neg} liefert keine Lösung (x² kann nicht negativ sein); t = ${a * a} ergibt x = ±${a}` : `t = ${t2} ergibt x = ±${Math.sqrt(t2)}; t = ${t1} ergibt ${t1 ? `x = ±${Math.sqrt(t1)}` : "x = 0"}`}. ${LS(sols)}: <b>${sols}</b>.`,
  ef_t: {
    s0: (den, a, st, xs, bad, good) => `Wir multiplizieren beide Seiten mit ${den} (dieser Term darf nicht 0 sein, also x ≠ ${a}): ${st} → x = ${xs.replace("; ", " oder x = ")}. Aber für x = ${bad} wird der Nenner 0: Diese Scheinlösung scheidet aus. Lösung: <b>x = ${good}</b>.`,
    q1: " Was trifft zu?",
    none: "Es gibt keine Lösung",
    s1: (den, st, a) => `Wir multiplizieren mit ${den} (mit x ≠ ${a}): ${st}. Aber für x = ${a} wird der Nenner 0: Diese Scheinlösung scheidet aus. Die Gleichung <b>hat keine Lösung</b>.`,
    s2: (iso, st, chk, ok) => `Zuerst isolieren wir die Wurzel: ${iso}. Wir quadrieren: ${st}. Probe in der ursprünglichen Gleichung: ${chk}. ${LS(ok)}: <b>${ok.includes(";") ? "" : "x = "}${ok}</b>.`,
    s3: (iso, sq1, iso2, sq2, chk, ok) => `Es kommen zwei Wurzeln vor: Wir isolieren eine davon, ${iso}, und quadrieren (rechts steht das Quadrat einer Summe): ${sq1}. Wir isolieren die Wurzel, die übrig bleibt: ${iso2}. Wir quadrieren noch einmal: ${sq2}. Probe in der ursprünglichen Gleichung: ${chk}. ${LS(ok)}: <b>${ok.includes(";") ? "" : "x = "}${ok}</b>.`,
  },
  exp_s: (k, eq, t1, t2, te, sols) => `Es ist ${k}<sup>2x</sup> = (${k}<sup>x</sup>)². Mit der Substitution t = ${k}<sup>x</sup> wird daraus ${eq} → t = ${NEG(t1)} oder t = ${t2}. Rücksubstitution: ${te.map(([t, e]) => e === null ? `${k}<sup>x</sup> = −${-t} hat keine Lösung (eine Potenz mit positiver Basis ist nie negativ)` : `${k}<sup>x</sup> = ${t} ergibt x = ${e}`).join("; ")}. ${LS(sols)}: <b>${sols}</b>.`,
  sis_q: e => `Löse das Gleichungssystem. Es hat zwei Lösungen, (x₁ | y₁) und (x₂ | y₂): Gib zuerst die mit dem kleineren x an. ${e}`,
  sis_f: ["x₁", "y₁", "x₂", "y₂"],
  sis_and: " und ",
  sis_s: (y, sub, quad, xs, ys, pairs) => `Aus der ersten Gleichung folgt y = ${y}. Wir setzen in die zweite ein: ${sub} → ${quad} → x = ${xs.replace("; ", " oder x = ")}. Zu jedem x gehört ein y: ${ys}. Die Lösungen sind <b>${pairs}</b>.`,
  sis_cr: (y, r2, q2, q1, ys, pairs) => `Wir lösen die Gleichung der Geraden nach y auf: y = ${y}. Wir setzen in die Kreisgleichung ein: x² + ${y === "x" ? "x" : `(${y})`}² = ${r2} → ${q2} → ${q1} (durch 2 dividiert). Zu jedem x gehört ein y: ${ys}. Das sind die beiden Schnittpunkte der Geraden mit dem Kreis: <b>${pairs}</b>.`,
  in2_t: {
    s: (poly, fac, r1, r2, a, inside, rel, strict, ok) => `Wir faktorisieren: ${poly} = ${fac}, mit den Nullstellen ${r1} und ${r2}. Wegen a = ${NEG(a)} ${a > 0 ? "&gt; 0 ist die Parabel nach oben geöffnet: Sie ist zwischen den Nullstellen negativ und außerhalb positiv" : "&lt; 0 ist die Parabel nach unten geöffnet: Sie ist zwischen den Nullstellen positiv und außerhalb negativ"}. Gesucht ist ${rel} 0: ${inside ? "zwischen den Nullstellen" : "außerhalb der Nullstellen"}${strict ? "" : ", und die Nullstellen gehören dazu (Klammer nach innen)"}. Lösungsmenge: <b>${ok}</b>.`,
    sa: (c, less, ok) => `x² ist nie negativ, also ist x² + ${c} ≥ ${c} &gt; 0 für alle x (die Parabel schneidet die x-Achse nicht und liegt darüber). ${less ? "Die Ungleichung gilt nie" : "Die Ungleichung gilt immer"}: <b>${ok}</b>.`,
    sb: (poly, sq, r, rel, ok) => `${poly} = ${sq} ist ein Quadrat: Es ist nie negativ und nur für x = ${r} gleich 0 (doppelte Nullstelle). Gesucht ist ${rel} 0: <b>${ok}</b>.`,
  },
  ip_t: {
    fz: (e, f1, f2) => `Wir klammern x aus und faktorisieren den quadratischen Term: ${e} = ${f1} = ${f2}. `,
    s0: (how, pts, tram, rel, ok) => `${how}Die Nullstellen der Faktoren sind ${pts}. Vorzeichentabelle (wir setzen aus jedem Abschnitt eine Zahl ein): ${TAB(tram)}. Gesucht ist ${rel} 0: <b>${ok}</b>.`,
    s1: (m, den, red, z, b, tram, rel, ok) => `Mit ${den} darf man nicht einfach multiplizieren, denn das Vorzeichen ist nicht bekannt. Wir bringen die ${m} auf die linke Seite und fassen zu einem einzigen Bruch zusammen: ${red} ${rel} 0. Wichtige Stellen: ${z} (dort ist der Zähler 0) und ${b} (dort ist der Nenner 0; diese Zahl gehört nie dazu). Vorzeichentabelle: ${TAB(tram)}. Lösungsmenge: <b>${ok}</b>.`,
    q2: e => `Ein Unternehmen stellt x Tausend Teile her und macht damit den Gewinn G(x) = ${e} (in Tausend Euro). Für welche Werte von x ist der Gewinn positiv (G(x) &gt; 0)?`,
    s2: (e, r1, r2, ok, n1, n2) => `Nullstellen von ${e}: x = ${r1} und x = ${r2}. Wegen a = −1 &lt; 0 ist die Parabel nach unten geöffnet: Sie ist <b>zwischen</b> den Nullstellen positiv. Das Unternehmen macht Gewinn, wenn es mehr als ${n1} und weniger als ${n2} Teile herstellt: <b>${ok}</b>.`,
    q3: (e1, e2) => `Löse das System von Ungleichungen: <b>${e1}</b> und <b>${e2}</b>`,
    s3: (e1, s1, e2, s2, frac, ok) => `Wir lösen jede Ungleichung für sich. ${e1}: Die Parabel ist zwischen ihren Nullstellen negativ, also ${s1}. ${e2}: ${frac ? "Ein Bruch mit positivem Zähler ist genau dann positiv, wenn sein Nenner positiv ist, also " : ""}${s2}. Die Lösungsmenge des Systems ist der Schnitt (die x, die beide Ungleichungen erfüllen): <b>${ok}</b>.`,
  },
  ga_q: e => `Löse das Gleichungssystem mit dem Gauß-Verfahren:${e}`,
  ga_f: ["x", "y", "z"],
  ga_s: (ops, tri, back, x, y, z) => `Die Gleichungen heißen von oben nach unten I, II und III. Wir erzeugen Nullen unter der Diagonale. ${ROW(ops)}. Das ist die Stufenform:${tri} Wir lösen von unten nach oben. Aus III: ${back[0]}. Aus II${/y [+−]/.test(back[1]) ? ", mit diesem Wert von z" : ""}: ${back[1]}. Aus I: ${back[2]}. Lösung: <b>x = ${x}; y = ${y}; z = ${z}</b>.`,
  ga_tipo_q2: e => `Bring das Gleichungssystem auf Stufenform. Wie viele Lösungen hat es? (Achte auf die dritte Gleichung.)${e}`,
  ga_tipo_s2: (last, k) => `Die linke Seite der dritten Gleichung ist die Summe der beiden anderen linken Seiten. III − I − II ergibt ${last}: ${k === 1 ? "Diese Gleichung sagt nichts aus; es bleiben zwei Gleichungen für drei Unbekannte. Das System ist <b>nicht eindeutig lösbar</b> (unendlich viele Lösungen)" : "Das ist unmöglich. Das System ist <b>unlösbar</b> (keine Lösung)"}.`,
  ga_tipo_q: e => `Mit dem Gauß-Verfahren hat sich dieses Gleichungssystem in Stufenform ergeben. Wie viele Lösungen hat es?${e}`,
  ga_tipos: ["Eindeutig lösbar (genau eine Lösung)", "Nicht eindeutig lösbar (unendlich viele Lösungen)", "Unlösbar (keine Lösung)"],
  ga_tipo_s: [
    "Die letzte Gleichung liefert einen bestimmten Wert für z, und daraus ergeben sich die anderen Unbekannten: <b>genau eine Lösung</b>.",
    "Die letzte Gleichung ist 0 = 0: Eine Unbekannte ist frei wählbar, und es gibt <b>unendlich viele Lösungen</b>.",
    "Die letzte Gleichung ist 0 = k mit k ≠ 0, und das ist unmöglich: Das System <b>hat keine Lösung</b>.",
  ],
};
DE.wrap(T11);
Object.assign(S, T11);
})();
