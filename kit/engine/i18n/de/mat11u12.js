/* WikiAula — Texte von gen/mat11u12.js (Mathematik, Klasse 11, Kapitel 12: Statistik und Wahrscheinlichkeit), auf Deutsch.
   Oben die Schlüssel, die schon Klasse 10 zitiert (m11.es.correl); darunter, in einem eigenen Block, die von Klasse 11. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const nk = (s, n) => { const [a, b] = String(s).split(","); return a + "," + (b || "").padEnd(n, "0"); };   // gerundeter Wert mit n Nachkommastellen: 36,6 → 36,60 (wie in mat10.js)
const T = {
  es_co_q: r => `Der Korrelationskoeffizient zweier Merkmale ist r = ${r}. Wie ist der Zusammenhang zwischen ihnen?`,
  es_co_o: ["Stark und positiv", "Schwach und positiv", "Praktisch kein linearer Zusammenhang", "Schwach und negativ", "Stark und negativ"],
  es_co_s: [
    r => `r = ${r} liegt zwischen 0,7 und 1: Die Punkte liegen fast auf einer steigenden Geraden. Der Zusammenhang ist <b>stark und positiv</b>.`,
    r => `r = ${r} liegt zwischen 0,3 und 0,7: Die Tendenz ist steigend, aber die Punkte streuen deutlich. Der Zusammenhang ist <b>schwach und positiv</b>.`,
    r => `r = ${r} liegt zwischen −0,3 und 0,3: Es gibt <b>praktisch keinen linearen Zusammenhang</b> (einen anderen Zusammenhang könnte es trotzdem geben).`,
    r => `r = ${r} liegt zwischen −0,7 und −0,3: Die Tendenz ist fallend, aber die Punkte streuen deutlich. Der Zusammenhang ist <b>schwach und negativ</b>.`,
    r => `r = ${r} liegt zwischen −1 und −0,7: Die Punkte liegen fast auf einer fallenden Geraden. Der Zusammenhang ist <b>stark und negativ</b>.`,
  ],
};
DE.wrap(T);
Object.assign(S, T);

/* Klasse 11: die übrigen Schlüssel */
const nu = s => Number(String(s).replace("−", "-").replace(",", "."));
const semi = s => String(s).replace(/ \| |, /g, "; ");                    // Listen aus dem Code: «2, 3» oder «0 | 1» → «2; 3»
const EQ = ok => ok ? "=" : "≈";
const same = (a, b) => Math.abs(a - b) < 1e-9;
const sig = (sd, v) => same(nu(sd) ** 2, nu(v)) ? `= <b>${sd}</b>` : `≈ <b>${nk(sd, 2)}</b>`;   // σ aus σ²: genau 0,8, gerundet 0,80
const eur = s => /,\d$/.test(s) ? `${s}0` : String(s);                      // Geld: 2,5 → 2,50
const pot = (b, n) => n === 1 ? b : `${b}<sup>${n}</sup>`;                 // ohne «x¹»
const ueber = (m, n) => `„${m} über ${n}“`;                                // Binomialkoeffizient in Fließtext (wie in mat10)
const falling = (m, n) => Array.from({ length: n }, (_, i) => m - i).join(" · ");
const P4 = "(Runde auf 4 Nachkommastellen.)";
const WS = "Wie groß ist die Wahrscheinlichkeit";
const BR = "(Gib sie als Bruch an.)";
const DAT = (xb, yb, sx2, sxy) => `Bei zweidimensionalen Daten ist x̄ = ${xb}, ȳ = ${yb}, s<sub>x</sub>² = ${sx2} und s<sub>xy</sub> = ${sxy}.`;
const kor = (f, pos) => f[0] === "p" ? `Es gibt ${f}` : `Der Zusammenhang ist ${f} und ${pos ? "positiv" : "negativ"}`;
const raus = (raw, f) => raw === f ? `<b>${f}</b>` : `${raw} = <b>${f}</b>`;
const T11 = {
  es_rg_q: (xb, yb, sx2, sxy) => `${DAT(xb, yb, sx2, sxy)} Bestimme die Regressionsgerade von y in Abhängigkeit von x, y = mx + b.`,
  es_rg_f: ["m", "b"],
  es_rg_s: (sxy, sx2, m, sub, n) => `Steigung: m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = <b>${m}</b>. Die Gerade geht durch den Punkt der Mittelwerte (x̄ | ȳ), also ist der y-Achsenabschnitt b = ȳ − m · x̄ = ${sub} = <b>${n}</b>.`,
  es_est_q: (xb, yb, sx2, sxy, x0) => `${DAT(xb, yb, sx2, sxy)} Schätze mit der Regressionsgeraden von y in Abhängigkeit von x den Wert von y für x = ${x0}.`,
  es_est_s: (m, yb, xb, x0, y0, sub) => `m = s<sub>xy</sub>/s<sub>x</sub>² = ${m}. Die Gerade ist y − ${yb} = ${m}(x − ${xb}). Für x = ${x0} ist y = ${sub} = <b>${y0}</b>.`,
  es_cov_q: (xs, ys) => `Berechne die Kovarianz der Daten x: ${semi(xs)} und y: ${semi(ys)} (jedes x gehört zu dem y an derselben Stelle). Runde auf Hundertstel.`,
  es_cov_s: (mx, my, mxy, c, sg, sub, ex, exc) => `Mittelwerte: x̄ ${EQ(ex)} ${mx} und ȳ ${EQ(ex)} ${my}; der Mittelwert der Produkte x · y ist ${ex ? "" : "ungefähr "}${mxy}. s<sub>xy</sub> = (Mittelwert von x · y) − x̄ · ȳ ${EQ(ex)} ${sub} ${EQ(exc)} <b>${exc ? c : nk(c, 2)}</b>. ${sg > 0 ? "Sie ist positiv: Wird x größer, dann wird y tendenziell auch größer." : sg < 0 ? "Sie ist negativ: Wird x größer, dann wird y tendenziell kleiner." : "Sie ist 0: Es gibt keine lineare Tendenz."}`,
  es_di_q: (xs, ps) => `Eine Zufallsgröße X nimmt die Werte x<sub>i</sub> = ${semi(xs)} mit den Wahrscheinlichkeiten p<sub>i</sub> = ${semi(ps)} an. Berechne p und den Erwartungswert μ von X.`,
  es_di_s: (p, terms, mu) => `Die Wahrscheinlichkeiten ergeben zusammen 1, also ist <b>p = ${p}</b>. Der Erwartungswert ist μ = Σ x<sub>i</sub> · p<sub>i</sub> = ${terms} = <b>${mu}</b>.`,
  es_bi_q: (n, p, k) => `X ist binomialverteilt nach B(${n}; ${p}). Berechne P(X = ${k}). ${P4}`,
  es_bi_s: (n, k, c, p, q, nk, r) => `Es ist q = 1 − p = ${q}. Es gibt ${ueber(n, k)} = ${c} ${c === 1 ? "Möglichkeit" : "Möglichkeiten"}, ${k === 1 ? "den Treffer" : `die ${k} Treffer`} auf die ${n} Versuche zu verteilen, und ${c === 1 ? "sie" : "jede"} hat die Wahrscheinlichkeit p<sup>k</sup> · q<sup>n−k</sup>. P(X = ${k}) = ${c} · ${pot(p, k)} · ${pot(q, nk)} ${EQ(same(c * nu(p) ** k * nu(q) ** nk, nu(r)))} <b>${r}</b>.`
    .replace(/, die 0 Treffer auf die \d+ Versuche zu verteilen, und sie hat/, " ohne Treffer, und sie hat"),
  es_bi1_q: (n, p) => `Ein Versuch mit der Trefferwahrscheinlichkeit ${p} wird ${n}-mal unabhängig wiederholt. ${WS} für mindestens einen Treffer? ${P4}`,
  es_bi1_s: (q, n, r) => `Einfacher geht es mit dem Gegenereignis „kein Treffer“: P(X ≥ 1) = 1 − P(X = 0) = 1 − ${q}<sup>${n}</sup> ${EQ(same(1 - nu(q) ** n, nu(r)))} <b>${r}</b>.`,
  es_bi2_q: (n, p, ge) => `X ist binomialverteilt nach B(${n}; ${p}). Berechne ${ge ? "P(X ≥ 2), also die Wahrscheinlichkeit für mindestens zwei Treffer" : "P(X ≤ 1), also die Wahrscheinlichkeit für höchstens einen Treffer"}. ${P4}`,
  es_bi2_s: (n, p, q, n1, p0, p1, le, ge, r) => {
    const a = nu(q) ** n, b = n * nu(p) * nu(q) ** n1, ex = same(a, nu(p0)) && same(b, nu(p1));
    return `„Höchstens einer“ heißt 0 oder 1 Treffer: P(X ≤ 1) = P(X = 0) + P(X = 1) = ${q}<sup>${n}</sup> + ${n} · ${p} · ${pot(q, n1)} ${EQ(ex)} ${p0} + ${p1} ${EQ(ex)} ${ge ? le : `<b>${le}</b>`}.${ge ? ` „Mindestens zwei“ ist das Gegenereignis: P(X ≥ 2) = 1 − P(X ≤ 1) ${EQ(ex)} 1 − ${le} = <b>${r}</b>.` : ""}`;
  },
  es_bims_q: (n, p) => `Berechne den Erwartungswert μ und die Standardabweichung σ der Binomialverteilung B(${n}; ${p}). (Runde σ auf Hundertstel.)`,
  es_bims_s: (n, p, q, mu, v, sd) => `Bei der Binomialverteilung ist μ = n · p = ${n} · ${p} = <b>${mu}</b> und σ = √(n · p · q) = √(${n} · ${p} · ${q}) = √${v} ${sig(sd, v)}.`,
  VA: {
    q: (xs, ps) => `Eine Zufallsgröße X nimmt die Werte x<sub>i</sub> = ${semi(xs)} mit den Wahrscheinlichkeiten p<sub>i</sub> = ${semi(ps)} an. Berechne den Erwartungswert μ, die Varianz σ² und die Standardabweichung σ. (Runde σ² und σ auf Hundertstel.)`,
    s: (t1, mu, t2, m2, v, sd, v2) => `μ = Σ x<sub>i</sub> · p<sub>i</sub> = ${t1} = <b>${mu}</b>. Für die Varianz berechnen wir zuerst Σ x<sub>i</sub>² · p<sub>i</sub> = ${t2} = ${m2} und subtrahieren dann μ² (das wird am häufigsten vergessen): σ² = ${m2} − ${mu}² = ${v2 ? `${v} ≈ <b>${nk(v2, 2)}</b>` : `<b>${v}</b>`}. Zum Schluss ist σ = √σ² ${sig(sd, v)}.`,
    // [«Fällt …», Anzahl der günstigen Augenzahlen]
    ev: [["eine 6", 1], ["eine 5 oder eine 6", 2], ["eine gerade Zahl", 3], ["eine Primzahl", 3], ["eine 1 oder eine 2", 2], ["ein Vielfaches von 3", 2], ["eine 1", 1]],
    jq: (c, g, ev) => `Bei einem Spiel beträgt der Einsatz ${c} €. Man wirft einen Würfel, und wenn ${ev} fällt, bekommt man ${g} € ausgezahlt. Wie hoch ist der durchschnittliche Gewinn pro Spiel (in €)? (Schreibe einen Verlust mit Minuszeichen; runde auf Cent.)`,
    js: (g, P, c, gp, m, sg, ex) => `Durchschnittlicher Gewinn = Auszahlung · P(Auszahlung) − Einsatz = ${g} · ${P} − ${c} ${EQ(ex)} ${eur(gp)} − ${c} = <b>${eur(m)} €</b>. ${sg > 0 ? "Er ist positiv: Das Spiel ist nicht fair, es begünstigt die Spielenden." : sg < 0 ? "Er ist negativ: Auf lange Sicht verliert man, das Spiel ist nicht fair." : "Er ist 0: Das Spiel ist <b>fair</b>."}`,
    jq2: (c, ev) => `Bei einem Spiel beträgt der Einsatz ${c} €. Man wirft einen Würfel, und wenn ${ev} fällt, bekommt man eine Auszahlung. Wie viel Euro muss sie betragen, damit das Spiel fair ist?`,
    js2: (P, c, g) => `Fair heißt: Der durchschnittliche Gewinn ist 0. Auszahlung · ${P} − ${c} = 0, also Auszahlung = ${c} : ${P} = <b>${g} €</b>.`.replace(/: (\d+\/\d+)/, ": ($1)"),
  },
  CR2: {
    f: ["stark", "schwach", "praktisch keinen linearen Zusammenhang"],
    q0: (sxy, sx, sy) => `Bei zweidimensionalen Daten ist die Kovarianz s<sub>xy</sub> = ${sxy}, und die Standardabweichungen sind s<sub>x</sub> = ${sx} und s<sub>y</sub> = ${sy}. Berechne den Korrelationskoeffizienten r und das Bestimmtheitsmaß R². (Runde auf Hundertstel.)`,
    s0: (sxy, sx, sy, pr, r, f, pos, r2, pc, exr, exr2) => `r = s<sub>xy</sub>/(s<sub>x</sub> · s<sub>y</sub>) = ${sxy}/(${sx} · ${sy}) = ${sxy}/${pr} ${EQ(exr)} <b>${exr ? r : nk(r, 2)}</b>. ${kor(f, pos)}. R² = r² ${EQ(exr2)} <b>${exr2 ? r2 : nk(r2, 2)}</b>: Die Gerade erklärt ungefähr ${pc} % der Streuung von y.`,
    q1: (xs, ys) => `Berechne den Korrelationskoeffizienten r der Daten x: ${semi(xs)} und y: ${semi(ys)} (jedes x gehört zu dem y an derselben Stelle). Runde auf Hundertstel.`,
    s1: (mx, my, mx2, vx, my2, vy, mxy, c, pmx, pmy, r, f, pos) => `Mittelwerte: x̄ = ${mx} und ȳ = ${my}. Varianzen: s<sub>x</sub>² = (Mittelwert von x²) − x̄² = ${mx2} − ${pmx}² = ${vx} und s<sub>y</sub>² = ${my2} − ${pmy}² = ${vy}. Kovarianz: s<sub>xy</sub> = (Mittelwert von x · y) − x̄ · ȳ = ${mxy} − ${pmx} · ${pmy} = ${c}. Also ist r = s<sub>xy</sub>/(s<sub>x</sub> · s<sub>y</sub>) = ${c}/√(${vx} · ${vy}) ${(ex => `${EQ(ex)} <b>${ex ? r : nk(r, 2)}</b>`)(same(nu(r) ** 2 * nu(vx) * nu(vy), nu(c) ** 2))}. ${kor(f, pos)}.`,
  },
  MU: {
    estratos: [["An einer Schule sind", ["Jugendliche in Klasse 10", "in Klasse 11", "in Klasse 12"]], ["In einer Fabrik arbeiten", ["Personen in der Frühschicht", "in der Spätschicht", "in der Nachtschicht"]], ["Zu einem Sportverein gehören", ["Kinder", "Jugendliche", "Erwachsene"]]],
    q0: (ctx, parts, n) => `${ctx} ${DE.and(parts)}. Man wählt eine proportional geschichtete Stichprobe aus ${n} Personen. Wie viele muss man aus jeder Gruppe nehmen?`,
    s0: (n, N, f, list) => `Insgesamt sind es ${N} Personen, und die ${n} Personen der Stichprobe sind ${n}/${N} = 1/${f} davon. Aus jeder Gruppe nimmt man also 1/${f}: <b>${semi(list)}</b>.`,
    // [Hauptsatz nach «… Personen», Relativsatz]
    props: [["fahren mit dem Rad zur Arbeit", "die mit dem Rad zur Arbeit fahren"], ["tragen eine Brille", "die eine Brille tragen"], ["haben ein Haustier", "die ein Haustier haben"],
      ["haben im letzten Monat ein Buch gelesen", "die im letzten Monat ein Buch gelesen haben"], ["treiben jede Woche Sport", "die jede Woche Sport treiben"]],
    pers: "Personen",
    q1: (n, N, what, x) => `In einer Stadt mit ${N} Einwohnern werden ${n} zufällig ausgewählte Personen befragt, und ${x} davon ${what[0]}. Schätze, wie viel Prozent der Einwohner es sind, ${what[1]}, und wie viele Personen das in der ganzen Stadt sind.`,
    s1: (x, n, fr, pc, N, t) => `Der Anteil in der Stichprobe ist eine Punktschätzung für den Anteil in der Grundgesamtheit: ${x}/${n} = ${fr}, also <b>${pc} %</b>. In der ganzen Stadt: ${fr} · ${N} = <b>${t}</b> Personen. (Eine andere Stichprobe würde einen etwas anderen Wert liefern.)`,
    medias: [["wie viele Minuten die Jugendlichen im Durchschnitt für den Schulweg brauchen", 5, 40, "min"], ["wie viele Stunden die Jugendlichen im Durchschnitt schlafen", 6, 10, "h"],
      ["wie viele Bücher die Jugendlichen im letzten Jahr im Durchschnitt gelesen haben", 0, 12, "Bücher"], ["wie groß die Jugendlichen im Durchschnitt sind (in cm)", 150, 185, "cm"]],
    q2: (what, vals, u) => `An einer Schule möchte man wissen, ${what}. Fünf zufällig ausgewählte Jugendliche werden befragt; ihre Antworten: ${semi(vals)}. Welchen Mittelwert schätzt du für die ganze Schule?`,
    s2: (sum, s, m, u) => `Der Mittelwert der Stichprobe ist die Punktschätzung für den Mittelwert der Grundgesamtheit: x̄ = (${sum})/5 = ${s}/5 = <b>${m} ${m === "1" && u === "Bücher" ? "Buch" : u}</b>.`,
  },
  es_no_z_q: (mu, sd, a) => `X ist nach N(${mu}; ${sd}) verteilt. Standardisiere den Wert x = ${a}: Wie groß ist z?`,
  es_no_z_s: (a, mu, sd, z) => `z = (x − μ)/σ = (${a} − ${mu})/${sd} = <b>${z}</b>: Der Wert liegt ${z} ${z === "1" ? "Standardabweichung" : "Standardabweichungen"} über dem Erwartungswert.`,
  es_no_q: [
    (mu, sd, a, b, z, ph) => `X ist nach N(${mu}; ${sd}) verteilt. Berechne P(X ≤ ${a}). (Gegeben ist P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X ist nach N(${mu}; ${sd}) verteilt. Berechne P(X ≥ ${a}). (Gegeben ist P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X ist nach N(${mu}; ${sd}) verteilt. Berechne P(X ≤ ${b}). (Gegeben ist P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X ist nach N(${mu}; ${sd}) verteilt. Berechne P(${b} ≤ X ≤ ${a}). (Gegeben ist P(Z ≤ ${z}) = ${ph}.)`,
  ],
  es_no_s: [
    (a, b, mu, sd, z, ph, r) => `Wir standardisieren: z = (${a} − ${mu})/${sd} = ${z}. P(X ≤ ${a}) = P(Z ≤ ${z}) = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Wir standardisieren: z = (${a} − ${mu})/${sd} = ${z}. P(X ≥ ${a}) = 1 − P(Z ≤ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Wir standardisieren: z = (${b} − ${mu})/${sd} = −${z}. Die Glockenkurve ist symmetrisch, also ist P(Z ≤ −${z}) = P(Z ≥ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Standardisiert ist das Intervall −${z} ≤ Z ≤ ${z}. Wegen der Symmetrie ist P = P(Z ≤ ${z}) − (1 − P(Z ≤ ${z})) = 2 · ${ph} − 1 = <b>${r}</b>.`,
  ],
  // ── Zählverfahren ── (ohne V, VR, P, C: «8 über 3» wie in Klasse 10)
  RC: {
    sit: [
      m => `In einem Finale laufen ${m} Personen. Gesucht ist die Anzahl der Möglichkeiten, Gold, Silber und Bronze zu verteilen.`,
      (m, n) => `Eine PIN hat ${n} Ziffern, die sich wiederholen dürfen. Gesucht ist die Anzahl der verschiedenen PINs.`,
      m => `${m} verschiedene Bücher werden in ein Regal gestellt. Gesucht ist die Anzahl der möglichen Reihenfolgen.`,
      (m, n) => `Eine Klasse mit ${m} Personen wählt ${n} von ihnen in die Klassenvertretung (ohne feste Ämter). Gesucht ist die Anzahl der möglichen Gruppen.`,
      m => `${m} Freunde geben sich zur Begrüßung die Hand, jedes Paar einmal. Gesucht ist die Anzahl der Händedrücke.`,
      (m, n) => `Aus ${m} verschiedenen Buchstaben werden „Wörter“ mit ${n} verschiedenen Buchstaben gebildet (mit oder ohne Sinn). Gesucht ist die Anzahl der möglichen Wörter.`,
      m => `Eine Flagge hat drei waagerechte Streifen in verschiedenen Farben, und ${m} Farben stehen zur Wahl. Gesucht ist die Anzahl der möglichen Flaggen.`,
      (m, n) => `Beim Fußball-Toto tippt man bei ${n} Spielen jeweils 1, 0 oder 2. Gesucht ist die Anzahl der verschiedenen Tippreihen.`,
      m => `Eine Klasse mit ${m} Personen wählt eine Person für die Klassensprechung und eine andere für die Stellvertretung. Gesucht ist die Anzahl der möglichen Ergebnisse.`,
      m => `Eine Eisdiele hat ${m} Sorten, und du nimmst einen Becher mit 2 Kugeln aus verschiedenen Sorten. Gesucht ist die Anzahl der möglichen Becher.`,
    ],
    tipo_q: s => `${s} Womit berechnet man sie?`,
    tipos: ["Mit Variationen ohne Wiederholung", "Mit Variationen mit Wiederholung", "Mit Permutationen", "Mit Kombinationen"],
    cuantos: "Wie groß ist sie?",
    tipo_s: ["Es kommen nicht alle vor, <b>die Reihenfolge ist wichtig</b>, und nichts wiederholt sich: <b>Variationen ohne Wiederholung</b>.", "Die Reihenfolge ist wichtig, und die Elemente <b>dürfen sich wiederholen</b>: <b>Variationen mit Wiederholung</b>.",
      "Es kommen <b>alle</b> Elemente vor, und nur ihre Reihenfolge ändert sich: <b>Permutationen</b>.", "Es kommen nicht alle vor, und <b>die Reihenfolge ist unwichtig</b> (es ist eine Gruppe): <b>Kombinationen</b>."],
    cuenta: (k, m, n, r) => `Anzahl: ${[falling(m, n), `${m}<sup>${n}</sup>`, `${m}!`, `${ueber(m, n)} = (${falling(m, n)}) / ${n}!`][k]} = <b>${r}</b>.`,
    comb_q: (m, n) => `Wie groß ist der Binomialkoeffizient ${ueber(m, n)}?`,
    comb_s: (m, n, n2, r, sym) => `${sym ? `Wegen der Symmetrie ist ${ueber(m, n)} = ${ueber(m, m - n)}. ` : ""}${ueber(m, n2)} = (${falling(m, n2)}) / ${n2}! = <b>${r}</b>.`,
    bin1_q: (n, k) => `Welcher Koeffizient steht vor ${pot("x", k)}, wenn man (1 + x)<sup>${n}</sup> ausmultipliziert?`,
    bin1_s: (n, k, row, r) => `Nach dem binomischen Lehrsatz steht vor ${pot("x", k)} der Koeffizient ${ueber(n, k)}. Zeile ${n} des Pascalschen Dreiecks: ${semi(row)}. Der Koeffizient ist <b>${r}</b>.`,
    binab_q: (n, p, k) => `Welcher Koeffizient steht vor ${pot("a", p)}${pot("b", k)}, wenn man (a + b)<sup>${n}</sup> ausmultipliziert?`,
    binab_s: (n, k, r) => `Nach dem binomischen Lehrsatz steht in (a + b)<sup>${n}</sup> vor ${pot("a", n - k)}${pot("b", k)} der Koeffizient ${ueber(n, k)} = <b>${r}</b>.`,
    // [Situation, Stufen, Frage]
    etapas: [["Ein Menü besteht aus einer Vorspeise, einem Hauptgericht und einem Dessert", ["Vorspeisen", "Hauptgerichte", "Desserts"], "Wie viele verschiedene Menüs gibt es?"],
      ["Du ziehst ein T-Shirt, eine Hose und ein Paar Schuhe an", ["T-Shirts", "Hosen", "Paar Schuhe"], "Auf wie viele verschiedene Arten kannst du dich anziehen?"],
      ["Bei einer Pizza wählt man den Teig, die Soße und den Belag", ["Teigsorten", "Soßen", "Beläge"], "Wie viele verschiedene Pizzen kann man bestellen?"],
      ["Zu einer Reise gehören die Anreise, ein Hotel und ein Ausflug", ["Verkehrsmittel für die Anreise", "Hotels", "Ausflüge"], "Wie viele verschiedene Reisen sind möglich?"]],
    mult_q: (w, list, que) => `${w}. Zur Wahl stehen ${DE.and(list)}. ${que}`,
    mult_s: (p, r) => `Zählprinzip: Jede Möglichkeit einer Stufe lässt sich mit allen Möglichkeiten der nächsten Stufen verbinden (wie im Baumdiagramm). ${p} = <b>${r}</b>.`,
  },
  // ── Wahrscheinlichkeit ──
  PL: {
    ev: { mayor: k => `eine Zahl größer als ${k}`, menor: k => `eine Zahl kleiner als ${k}`, par: "eine gerade Zahl", impar: "eine ungerade Zahl", mult3: "ein Vielfaches von 3", primo: "eine Primzahl", div6: "einen Teiler von 6" },
    dado_q: t => `Man wirft einen Würfel. ${WS}, ${t} zu werfen? ${BR}`,
    dado_s: (fav, n, r, raw) => `Die 6 Ergebnisse sind gleich wahrscheinlich: Laplace-Regel. Günstige Ergebnisse: ${semi(fav)}, also ${n}. P = ${raus(raw, r)}.`,
    union_q: (a, b, i) => `Es ist P(A) = ${a}, P(B) = ${b} und P(A ∩ B) = ${i}. Wie groß ist P(A ∪ B)?`,
    union_s: (a, b, i, u) => `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${a} + ${b} − ${i} = <b>${u}</b>. Den Schnitt subtrahieren wir, weil er beim Addieren doppelt gezählt wird.`,
    inter_q: (a, b, u) => `Es ist P(A) = ${a}, P(B) = ${b} und P(A ∪ B) = ${u}. Wie groß ist P(A ∩ B)?`,
    inter_s: (a, b, u, i) => `Aus P(A ∪ B) = P(A) + P(B) − P(A ∩ B) folgt P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${a} + ${b} − ${u} = <b>${i}</b>.`,
    almenos_q: n => `Man wirft einen Würfel ${n}-mal. ${WS}, mindestens eine 6 zu werfen? ${P4}`,
    almenos_s: (n, q, r) => `Einfacher geht es mit dem Gegenereignis „keine 6“: (5/6)<sup>${n}</sup> ≈ ${q}. Also ist P(mindestens eine 6) ≈ 1 − ${q} = <b>${r}</b>.`,
    suma_q: s => `Man wirft zwei Würfel. ${WS}, dass die Augensumme ${s} ist? ${BR}`,
    suma_s: (s, cases, f, r, raw) => `Es gibt 6 · 6 = 36 gleich wahrscheinliche Ergebnisse. Bei ${f === 1 ? "einem" : f} davon ist die Augensumme ${s}: ${semi(cases).replace(/\+/g, " + ")}. P = ${raus(raw, r)}.`,
    bolsa_q: (r, b) => `In einem Beutel sind ${r} rote und ${b} blaue Kugeln. Man zieht 2 Kugeln auf einmal. ${WS}, dass beide rot sind? ${BR}`,
    bolsa_s: (r, b, f, p, x) => `Mögliche Paare: ${ueber(r + b, 2)} = ${p}. Günstige Paare: ${ueber(r, 2)} = ${f}. P = ${raus(`${f}/${p}`, x)}.`,
    comite_q: (a, b) => `In einer Gruppe sind ${a} Mädchen und ${b} Jungen. Drei Personen werden ausgelost. ${WS}, dass es drei Mädchen sind? ${BR}`,
    comite_s: (a, b, f, p, x) => `Mögliche Dreiergruppen: ${ueber(a + b, 3)} = ${p}. Günstige: ${ueber(a, 3)} = ${f}. P = ${raus(`${f}/${p}`, x)}.`,
    op_q: (a, b) => `Man wirft einen Würfel. A: „${a} werfen“, B: „${b} werfen“. Wie groß ist P(A ∪ B)? ${BR}`,
    op_s: (A, B, U, n, r, I) => `A = {${semi(A)}} und B = {${semi(B)}}. Vereinigung: A ∪ B = {${semi(U)}}. (Schnitt: A ∩ B = ${I === "∅" ? I : `{${semi(I)}}`}.) P(A ∪ B) = ${raus(`${n}/6`, r)}.`,
    incomp_q: (a, b) => `Man wirft einen Würfel. A: „${a} werfen“, B: „${b} werfen“. Sind A und B unvereinbar?`,
    sino: ["Ja", "Nein"],
    incomp_s: (A, B, I) => I ? `A = {${semi(A)}} und B = {${semi(B)}} haben gemeinsame Ergebnisse: A ∩ B = {${semi(I)}}. Sie können zugleich eintreten, also <b>nein</b>: Sie sind nicht unvereinbar.` : `A = {${semi(A)}} und B = {${semi(B)}} haben kein gemeinsames Ergebnis: A ∩ B = ∅. Also <b>ja</b>: Sie sind unvereinbar.`,
    objs: [["Eine Reißzwecke", "bleibt sie mit der Spitze nach oben liegen"], ["Ein Kronkorken", "bleibt er mit der offenen Seite nach unten liegen"], ["Ein Plastikbecher", "bleibt er auf der Seite liegen"]],
    frec_q: (o, N, ev, f) => `${o} wird ${N}-mal geworfen, und ${f}-mal ${ev}. Schätze die Wahrscheinlichkeit dafür. (Gib sie mit 3 Nachkommastellen an.)`,
    frec_s: (f, N, h) => `Der Gegenstand ist nicht symmetrisch: Wir dürfen nicht annehmen, dass die Ergebnisse gleich wahrscheinlich sind (die Laplace-Regel gilt hier nicht). Deshalb schätzen wir mit der relativen Häufigkeit, die sich bei vielen Wiederholungen stabilisiert: P ≈ ${f}/${N} = <b>${h}</b>.`,
  },
};
DE.wrap(T11);
/* m11.es.recuento und m11.es.laplace lesen S.RC und S.PL aus demselben Objekt */
Object.assign(S, T11);
})();
