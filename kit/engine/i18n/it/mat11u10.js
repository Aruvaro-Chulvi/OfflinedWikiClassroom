/* WikiAula — testi di gen/mat11u10.js in italiano (3ª superiore, unità 10: Le derivate). m11.de.tvm è usato anche dal corso di
   2ª superiore (mat10, u8). Le chiavi nuove vanno in T, prima di IT.wrap(T). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
const par = s => String(s).startsWith("−") ? `(${s})` : String(s);   // negativi tra parentesi
const T = {
  // m11.de.tvm
  de_vm_q: (p, t1, t2) => `Un oggetto percorre s(t) = ${p}t² metri in t secondi. Qual è la sua velocità media (in m/s) tra t = ${t1} e t = ${t2}?`,
  de_vm_s: (p, t1, t2, s1, s2, v) => `Velocità media = (s(${t2}) − s(${t1}))/(${t2} − ${t1}) = (${s2} − ${s1})/${t2 - t1} = <b>${v} m/s</b>.`,
  de_tvm_q: (f, a, b) => `Calcola il tasso di variazione medio di f(x) = ${f} nell’intervallo [${a}; ${b}].`,
  de_tvm_s: (a, b, fa, fb, d, v) => `TVM = (f(${b}) − f(${a}))/(${b} − ${par(a)}) = (${fb} − ${par(fa)})/${d} = <b>${v}</b>.`,
  // ── Resto del corso di 3ª superiore ──
  de_hint: "Scrivi la derivata in x: 6x^2 − 4, 3/(2*sqrt(x)), e^(2x), 5cos(5x), ln(x)…",
  // m11.de.def
  de_def_q: (f, a) => `Usando la definizione, calcola la derivata di f(x) = ${f} in x = ${a}.`,
  de_def_s: (a, e, v) => `f′(${a}) = lim<sub>h→0</sub> [f(${a} + h) − f(${a})]/h. Sviluppando e semplificando, il rapporto diventa ${e}, che tende a <b>${v}</b> per h → 0.`,
  de_def_s2: (a, sub, exp, fa, dif, quo, v) => `f′(${a}) = lim<sub>h→0</sub> [f(${a} + h) − f(${a})]/h. Sviluppiamo: f(${a} + h) = ${sub}${exp === sub ? "" : ` = ${exp}`}; inoltre f(${a}) = ${fa}. Sottraendo e dividendo per h: (${dif})/h = ${quo}, che tende a <b>${v}</b> per h → 0.`,
  // m11.de.lateral
  dl_t: {
    si: "se",
    q: (f, c) => `Sia ${f}. La funzione è continua in x = ${c}. Calcola le sue derivate laterali in x = ${c}.`,
    f: ["Derivata sinistra", "Derivata destra"],
    s: (c, L, d1, cuenta, dl, m, ok) => `In x = ${c} i due tratti valgono ${L}: la funzione è continua. A sinistra deriviamo il primo tratto: f′(x) = ${d1}, che in x = ${c} vale ${cuenta} = ${dl}. A destra, il secondo tratto è una retta di coefficiente angolare ${m}. ${ok ? `Le due derivate coincidono: f è <b>derivabile</b> in x = ${c}.` : `Le due derivate sono diverse: c’è un punto angoloso e f <b>non è derivabile</b> in x = ${c}.`}`,
  },
  // m11.de.poli, .reglas, .cadena
  de_q: f => `Deriva la funzione <b>${f}</b>.`,
  de_poli_s: d => `Deriviamo termine per termine: (a·xⁿ)′ = a·n·xⁿ⁻¹, e la derivata di una costante è 0. f′(x) = <b>${d}</b>.`,
  de_rg_s: (k, d, pre, st) => [
    "Regola della potenza: (a·xⁿ)′ = a·n·xⁿ⁻¹.",
    "(√x)′ = 1/(2√x), moltiplicato per il coefficiente.",
    "Scriviamo la funzione come potenza con esponente negativo, a/xⁿ = a·x⁻ⁿ, e applichiamo la regola della potenza.",
    "(eˣ)′ = eˣ e (ln x)′ = 1/x.",
    "(sin x)′ = cos x e (cos x)′ = −sin x.",
    "Regola del prodotto: (u·v)′ = u′·v + u·v′.",
    "Regola del quoziente: (u/v)′ = (u′·v − u·v′)/v².",
    "Con il cambiamento di base, log<sub>b</sub> x = ln x / ln b, cioè una costante per ln x: (log<sub>b</sub> x)′ = 1/(x ln b).",
  ][k] + (st ? ` Qui ${st}.` : "") + (pre ? ` f′(x) = ${pre} = <b>${d}</b> (semplificando).` : ` f′(x) = <b>${d}</b>.`),
  de_ch_s: (u, du, d) => `Regola della catena: la funzione interna è u = ${u}, con u′ = ${du}. Deriviamo quella esterna lasciando intatta u e moltiplichiamo per u′: f′(x) = <b>${d}</b>.`,
  de_ch_s2: (o, od, u, du, d) => `Regola della catena. Funzione esterna: ${o}, con derivata ${od}; funzione interna: u = ${u}, con u′ = ${du}. Deriviamo quella esterna lasciando intatta u e moltiplichiamo per u′: f′(x) = <b>${d}</b>.`,
  // m11.de.tangente
  de_tg_q: (f, a) => `Calcola l’equazione della retta tangente al grafico di f(x) = ${f} nel punto di ascissa x = ${a}.`,
  de_tg_hint: "Scrivi la retta nella forma y = mx + q, per esempio y = 3x − 2.",
  de_tg_s: (a, fa, d, m, ps, r) => `Punto: f(${a}) = ${fa}. Coefficiente angolare: f′(x) = ${d}, quindi m = f′(${a}) = ${m}. Retta: ${ps} → <b>y = ${r}</b>.`,
  // m11.de.tgcond
  de_set_hint: "Scrivi tutte le ascisse separate dal punto e virgola. Per esempio: −2; 2",
  tc_t: {
    q0: (f, r) => `In quale punto la tangente al grafico di f(x) = ${f} è parallela alla retta ${r}?`,
    s0: (fp, m, fp2, x0, y0) => `Parallela significa con lo stesso coefficiente angolare, ${m}. Poiché f′(x) = ${fp}, uguagliamo: ${fp2} = ${m} → x = ${x0}. Il punto è (${x0}; f(${x0})) = <b>(${x0}; ${y0})</b>.`,
    q1: f => `Per quali ascisse f(x) = ${f} ha tangente orizzontale?`,
    s1: (fp, a2, a) => `Tangente orizzontale significa coefficiente angolare 0: f′(x) = ${fp} = 0 → x² = ${a2} → <b>x = −${a} oppure x = ${a}</b>.`,
    q2: (f, a) => `Calcola l’equazione della retta normale al grafico di f(x) = ${f} nel punto di ascissa x = ${a}.`,
    s2: (a, fa, fp, m, mn, r) => `Punto: (${a}; ${fa}). Coefficiente angolare della tangente: f′(x) = ${fp}, f′(${a}) = ${m}. La normale è perpendicolare alla tangente: il suo coefficiente angolare è −1/${par(m)}${mn === null ? "" : ` = ${mn}`}. Retta: <b>${r}</b>.`,
    q3: P => `Quali rette tangenti alla parabola y = x² passano per il punto esterno P${P}?`,
    s3: (p, q, eq, t1, t2, ok) => `Il punto P non sta sulla curva: non conosciamo il coefficiente angolare. La tangente in un punto (t; t²) è y − t² = 2t(x − t), cioè y = 2tx − t². Imponiamo il passaggio per P(${p}; ${q}): ${q} = 2t · ${par(p)} − t², cioè ${eq} → t = ${t1} oppure t = ${t2}. Tangenti: <b>${ok}</b>.`,
    s4: (c, k, r) => `Punto: f(0) = e⁰ = 1. Coefficiente angolare: f′(x) = ${c}e<sup>${c}x</sup> (regola della catena), quindi f′(0) = ${k}. Retta: <b>${r}</b>.`,
    s5: "Punto: f(1) = ln 1 = 0. Coefficiente angolare: f′(x) = 1/x, quindi f′(1) = 1. Retta: y − 0 = 1 · (x − 1), cioè <b>y = x − 1</b>.",
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
