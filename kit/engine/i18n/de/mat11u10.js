/* WikiAula — Texte von gen/mat11u10.js (Mathematik, Klasse 11, Kapitel 10: Ableitungen), auf Deutsch.
   Oben die Schlüssel, die schon Klasse 10 zitiert (m11.de.tvm); darunter, in einem eigenen Block, die von Klasse 11. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const T = {
  de_vm_q: (p, t1, t2) => `Ein Körper legt in t Sekunden s(t) = ${p}t² Meter zurück. Wie groß ist seine mittlere Geschwindigkeit (in m/s) zwischen t = ${t1} und t = ${t2}?`,
  de_vm_s: (p, t1, t2, s1, s2, v) => `Mittlere Geschwindigkeit = (s(${t2}) − s(${t1}))/(${t2} − ${t1}) = (${s2} − ${s1})/${t2 - t1} = <b>${v} m/s</b>.`,
  de_tvm_q: (f, a, b) => `Berechne die mittlere Änderungsrate von f(x) = ${f} im Intervall [${a}; ${b}].`,
  de_tvm_s: (a, b, fa, fb, d, v) => `Mittlere Änderungsrate = (f(${b}) − f(${a}))/(${b} − ${a[0] === "−" ? "(" + a + ")" : a}) = (${fb} − ${fa === "0" || fa[0] !== "−" ? fa : "(" + fa + ")"})/${d} = <b>${v}</b>.`,
};
DE.wrap(T);
Object.assign(S, T);

/* Klasse 11: die übrigen Schlüssel */
const PAR = s => String(s).startsWith("−") ? `(${s})` : s;
const EX = "e<sup>x</sup>";
const T11 = {
  de_hint: "Schreibe die Ableitung in x, zum Beispiel 6x^2 − 4, 3/(2*sqrt(x)), e^(2x), 5cos(5x) oder ln(x).",
  de_def_q: (f, a) => `Berechne mit der Definition die Ableitung von f(x) = ${f} an der Stelle x = ${a}.`,
  de_def_s: (a, e, v) => `f′(${a}) = lim<sub>h→0</sub> [f(${a} + h) − f(${a})]/h. Wir multiplizieren aus und vereinfachen: Der Differenzenquotient ist ${e} und strebt für h → 0 gegen <b>${v}</b>.`,
  de_def_s2: (a, sub, exp, fa, d0, quo, v, dif = d0.replace(/^(−?)1h/, "$1h")) => `f′(${a}) = lim<sub>h→0</sub> [f(${a === "0" ? "" : `${a} + `}h) − f(${a})]/h. Wir multiplizieren aus: f(${a === "0" ? "" : `${a} + `}h) = ${sub}${exp === sub ? "" : ` = ${exp}`}; außerdem ist f(${a}) = ${fa}. Wir subtrahieren und teilen durch h: (${dif})/h = ${quo}. Für h → 0 strebt das gegen <b>${v}</b>.`,
  de_set_hint: "Schreibe die Stellen mit einem Semikolon dazwischen, zum Beispiel −2; 2.",
  de_ch_s2: (o, od, u, du, d) => `Kettenregel. Außen: ${o} mit der Ableitung ${od}. Innen: u = ${u} mit u′ = ${du}. Wir leiten die äußere Funktion ab, lassen u dabei stehen und multiplizieren mit u′: f′(x) = ${/^(\d+) \/ \(\1x\)$/.test(d) ? `${d} = <b>1/x</b>` : `<b>${d}</b>`}.`,
  dl_t: {
    si: "für",
    q: (f, c) => `Es ist ${f}. Die Funktion ist an der Stelle x = ${c} stetig. Berechne dort ihre einseitigen Ableitungen.`,
    f: ["Linksseitige Ableitung", "Rechtsseitige Ableitung"],
    s: (c, L, d1, cuenta, dl, m, ok) => `Beide Terme haben für x = ${c} den Wert ${L}: f ist dort stetig. Von links leiten wir den ersten Term ab: f′(x) = ${d1}, und für x = ${c} erhalten wir ${cuenta} = <b>${dl}</b>. Von rechts ist der Graph eine Gerade mit der Steigung <b>${m}</b>. ${ok ? `Die beiden Werte stimmen überein: f ist an der Stelle x = ${c} differenzierbar.` : `Die beiden Werte sind verschieden: Der Graph hat einen Knick, und f ist an der Stelle x = ${c} nicht differenzierbar.`}`,
  },
  tc_t: {
    q0: (f, r) => `In welchem Punkt ist die Tangente an den Graphen von f(x) = ${f} parallel zur Geraden ${r}?`,
    s0: (fp, m, fp2, x0, y0) => `Parallel bedeutet: gleiche Steigung, also ${m}. Wegen f′(x) = ${fp} lösen wir ${fp2} = ${m} → x = ${x0}. Der Punkt ist (${x0} | f(${x0})) = <b>(${x0} | ${y0})</b>.`,
    q1: f => `An welchen Stellen hat der Graph von f(x) = ${f} eine waagerechte Tangente?`,
    s1: (fp, a2, a) => `Waagerechte Tangente bedeutet Steigung 0: f′(x) = ${fp} = 0 → x² = ${a2} → x = ±${a}. Stellen: <b>−${a}; ${a}</b>.`,
    q2: (f, a) => `Bestimme die Gleichung der Normalen an den Graphen von f(x) = ${f} an der Stelle x = ${a}.`,
    s2: (a, fa, fp, m, mn, r) => `Punkt: (${a} | ${fa}). Steigung der Tangente: f′(x) = ${fp}, also f′(${a}) = ${m}. Die Normale steht senkrecht auf der Tangente: Ihre Steigung ist −1/${PAR(m)}${mn === null ? "" : ` = ${mn}`}. Normale: <b>${r}</b>.`,
    q3: P => `Welche Tangenten an die Parabel y = x² gehen durch den Punkt P${P}, der nicht auf ihr liegt?`,
    s3: (p, q, eq, t1, t2, ok) => `P liegt nicht auf der Parabel: Wir kennen die Steigung nicht. Die Tangente im Punkt (t | t²) ist y − t² = 2t(x − t), das heißt y = 2tx − t². Sie soll durch P(${p} | ${q}) gehen: ${q} = 2t · ${PAR(p)} − t², also ${eq} → t = ${t1} oder t = ${t2}. Tangenten: <b>${ok}</b>.`,
    s4: (c, k, r) => `Punkt: f(0) = e⁰ = 1. Steigung: f′(x) = ${c}e<sup>${c}x</sup>${c === "" ? "" : " (Kettenregel)"}, also f′(0) = ${k}. Tangente: <b>${r}</b>.`,
    s5: "Punkt: f(1) = ln 1 = 0. Steigung: f′(x) = 1/x, also f′(1) = 1. Tangente: y − 0 = 1 · (x − 1), das heißt <b>y = x − 1</b>.",
  },
  de_q: f => `Leite die Funktion <b>${f}</b> ab.`,
  de_poli_s: d => `Wir leiten Glied für Glied ab: (a · xⁿ)′ = a · n · xⁿ⁻¹, und die Ableitung einer Konstanten ist 0. f′(x) = <b>${d}</b>.`,
  de_rg_s: (k, d, pre, st) => [
    "Potenzregel: (a · xⁿ)′ = a · n · xⁿ⁻¹.",
    "Es ist (√x)′ = 1/(2√x), und der Faktor vor der Wurzel bleibt stehen (Faktorregel).",
    "Wir schreiben den Bruch als Potenz mit negativem Exponenten, a/xⁿ = a · x⁻ⁿ, und wenden die Potenzregel an.",
    `Es ist (${EX})′ = ${EX} und (ln x)′ = 1/x.`,
    "Es ist (sin x)′ = cos x und (cos x)′ = −sin x.",
    "Produktregel: (u · v)′ = u′ · v + u · v′.",
    "Quotientenregel: (u/v)′ = (u′ · v − u · v′)/v².",
    "Mit dem Basiswechsel ist log<sub>b</sub> x = ln x / ln b, also eine Konstante mal ln x: (log<sub>b</sub> x)′ = 1/(x ln b).",
  ][k] + (st ? ` Hier ist ${st}.` : "") + (pre ? ` f′(x) = ${pre} = <b>${d}</b> (vereinfacht).` : ` f′(x) = <b>${d}</b>.`),
  de_ch_s: (u, du, d) => `Kettenregel: Die innere Funktion ist u = ${u} mit u′ = ${du}. Wir leiten die äußere Funktion ab, lassen u dabei stehen und multiplizieren mit u′: f′(x) = <b>${d}</b>.`,
  de_tg_q: (f, a) => `Bestimme die Gleichung der Tangente an den Graphen von f(x) = ${f} an der Stelle x = ${a}.`,
  de_tg_hint: "Schreibe die Gerade in der Form y = mx + b, zum Beispiel y = 3x − 2.",
  de_tg_s: (a, fa, d, m, ps, r) => `Punkt: f(${a}) = ${fa}. Steigung: f′(x) = ${d}, also m = f′(${a}) = ${m}. Tangente: ${ps === `y = ${r}` ? "" : `${ps} → `}<b>y = ${r}</b>.`,
};
DE.wrap(T11);
Object.assign(S, T11);
})();
