/* WikiAula — textes de gen/mat11u10.js (Mathématiques, 1re · unité 10 : dérivation), en français de France.
   Créé par le G de 2de (2026-11-25) avec les seules clés de m11.de.tvm, que citent les leçons de 2de.
   Complété par le G de 1re (2026-12-10) : toutes les clés de es/mat11u10.js (consignes à l’infinitif, comme au lycée).
   Typographie : même enveloppement que i18n/fr/mat10.js (espaces fines, insécables, 1 000, « × »). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  // ── Ajouté par le G de 1re (2026-12-10) : nombre dérivé, fonction dérivée, tangente et normale, dérivée d’une
  // fonction composée, nombres dérivés à gauche et à droite.
  de_hint: "Écrire la dérivée en x: 6x^2 − 4, 3/(2*sqrt(x)), e^(2x), 5cos(5x), ln(x)…",
  de_def_q: (f, a) => `En utilisant la définition, calculer le nombre dérivé de f(x) = ${f} en x = ${a}.`,
  de_def_s: (a, e, v) => `f′(${a}) = lim<sub>h→0</sub> [f(${a} + h) − f(${a})]/h. En développant et en simplifiant, le quotient devient ${e}, qui tend vers <b>${v}</b> quand h → 0.`,
  de_def_s2: (a, sub, exp, fa, dif, quo, v) => `f′(${a}) = lim<sub>h→0</sub> [f(${a} + h) − f(${a})]/h. On développe: f(${a} + h) = ${sub}${exp === sub ? "" : ` = ${exp}`}; et f(${a}) = ${fa}. On soustrait et on divise par h: (${dif})/h = ${quo}, qui tend vers <b>${v}</b> quand h → 0.`,
  de_set_hint: "Écrire les abscisses séparées par des points-virgules. Exemple: −2; 2",
  de_ch_s2: (o, od, u, du, d) => `Dérivée d’une fonction composée. À l’extérieur: ${o}, de dérivée ${od}; à l’intérieur: u = ${u}, avec u′ = ${du}. On dérive la fonction extérieure en gardant u, puis on multiplie par u′: f′(x) = <b>${d}</b>.`,
  dl_t: {
    si: "si",
    q: (f, c) => `Soit ${f}. Cette fonction est continue en x = ${c}. Calculer ses nombres dérivés à gauche et à droite en x = ${c}.`,
    f: ["f′ à gauche", "f′ à droite"],
    s: (c, L, d1, cuenta, dl, m, ok) => `Les deux expressions valent ${L} en x = ${c}: f est continue. À gauche, on dérive la première expression: f′(x) = ${d1}, qui vaut ${cuenta} = ${dl} en x = ${c}. À droite, la seconde est une droite de coefficient directeur ${m}. ${ok ? "Ils sont égaux: f est <b>dérivable</b> en x = " + c + "." : "Ils sont différents: la courbe a un point anguleux et f <b>n’est pas dérivable</b> en x = " + c + "."}`,
  },
  tc_t: {
    q0: (f, r) => `En quel point la tangente à la courbe de f(x) = ${f} est-elle parallèle à la droite ${r}?`,
    s0: (fp, m, fp2, x0, y0) => `Parallèle signifie de même coefficient directeur, ${m}. Comme f′(x) = ${fp}, on écrit ${fp2} = ${m} → x = ${x0}. Le point est (${x0}; f(${x0})) = <b>(${x0}; ${y0})</b>.`,
    q1: f => `En quelles abscisses la courbe de f(x) = ${f} admet-elle une tangente horizontale?`,
    s1: (fp, a2, a) => `Tangente horizontale signifie coefficient directeur nul: f′(x) = ${fp} = 0 → x² = ${a2} → <b>x = −${a} et x = ${a}</b>.`,
    q2: (f, a) => `Déterminer l’équation de la normale à la courbe de f(x) = ${f} au point d’abscisse x = ${a}.`,
    s2: (a, fa, fp, m, mn, r) => `Point: (${a}; ${fa}). Coefficient directeur de la tangente: f′(x) = ${fp}, f′(${a}) = ${m}. La normale est perpendiculaire à la tangente: son coefficient directeur est −1/${m.startsWith("−") ? `(${m})` : m}${mn === null ? "" : ` = ${mn}`}. Droite: <b>${r}</b>.`,
    q3: P => `Quelles sont les tangentes à la parabole y = x² qui passent par le point extérieur P${P}?`,
    s3: (p, q, eq, t1, t2, ok) => `Le point P n’est pas sur la courbe: on ne connaît pas le coefficient directeur. La tangente au point (t; t²) a pour équation y − t² = 2t(x − t), c’est-à-dire y = 2tx − t². On écrit qu’elle passe par P(${p}; ${q}): ${q} = 2t · ${p.startsWith("−") ? `(${p})` : p} − t², c’est-à-dire ${eq} → t = ${t1} ou t = ${t2}. Tangentes: <b>${ok}</b>.`,
    s4: (c, k, r) => `Point: f(0) = e⁰ = 1. Coefficient directeur: f′(x) = ${k}e<sup>${c}x</sup> (dérivée d’une fonction composée), donc f′(0) = ${k}. Droite: <b>${r}</b>.`,
    s5: "Point: f(1) = ln 1 = 0. Coefficient directeur: f′(x) = 1/x, donc f′(1) = 1. Droite: y − 0 = 1 · (x − 1), c’est-à-dire <b>y = x − 1</b>.",
  },
  de_q: f => `Dériver la fonction <b>${f}</b>.`,
  de_poli_s: d => `On dérive terme à terme: (axⁿ)′ = naxⁿ⁻¹ et la dérivée d’une constante est 0. f′(x) = <b>${d}</b>.`,
  de_rg_s: (k, d, pre, st) => [
    "Dérivée d’une puissance: (axⁿ)′ = naxⁿ⁻¹.",
    "(√x)′ = 1/(2√x), que l’on multiplie par le coefficient.",
    "On l’écrit comme une puissance d’exposant négatif: a/xⁿ = ax⁻ⁿ, puis on dérive comme une puissance.",
    "(eˣ)′ = eˣ et (ln x)′ = 1/x.",
    "(sin x)′ = cos x et (cos x)′ = −sin x.",
    "Dérivée d’un produit: (uv)′ = u′v + uv′.",
    "Dérivée d’un quotient: (u/v)′ = (u′v − uv′)/v².",
    "Par changement de base, log<sub>b</sub> x = ln x / ln b, une constante fois ln x: (log<sub>b</sub> x)′ = 1/(x ln b).",
  ][k] + (st ? ` Ici, ${st}.` : "") + (pre ? ` f′(x) = ${pre} = <b>${d}</b> (après simplification).` : ` f′(x) = <b>${d}</b>.`),
  de_ch_s: (u, du, d) => `Dérivée d’une fonction composée: la fonction intérieure est u = ${u}, avec u′ = ${du}. On dérive la fonction extérieure en gardant u, puis on multiplie par u′: f′(x) = <b>${d}</b>.`,
  de_tg_q: (f, a) => `Déterminer l’équation de la tangente à la courbe de f(x) = ${f} au point d’abscisse x = ${a}.`,
  de_tg_hint: "Écrire la droite sous la forme y = mx + p, par exemple y = 3x − 2.",
  de_tg_s: (a, fa, d, m, ps, r) => `Point: f(${a}) = ${fa}. Coefficient directeur: f′(x) = ${d}, donc f′(${a}) = ${m}. Tangente, y = f′(a)(x − a) + f(a): ${ps} → <b>y = ${r}</b>.`,
  de_vm_q: (p, t1, t2) => `Un objet parcourt d(t) = ${p}t² mètres en t secondes. Quelle est sa vitesse moyenne (en m/s) entre t = ${t1} et t = ${t2}?`,
  de_vm_s: (p, t1, t2, s1, s2, v) => `Vitesse moyenne = (d(${t2}) − d(${t1}))/(${t2} − ${t1}) = (${s2} − ${s1})/${t2 - t1} = <b>${v} m/s</b>.`,
  de_tvm_q: (f, a, b) => `Calculer le taux de variation de la fonction f(x) = ${f} entre ${a} et ${b}.`,
  de_tvm_s: (a, b, fa, fb, d, v) => `Taux de variation = (f(${b}) − f(${a}))/(${b} − ${a[0] === "−" ? "(" + a + ")" : a}) = (${fb} − ${fa === "0" || fa[0] !== "−" ? fa : "(" + fa + ")"})/${d} = <b>${v}</b>.`,
};
// ── Mise en forme (comme i18n/fr/mat10.js) ──
const FORMULA = /(\$(?!\d[\d.,{}]*[,;:.]?\s+[A-Za-zÀ-ÿ]{2,})[^$\n]+?\$)/;
const g4 = s => s.replace(/(?<![\d√∛∜]|\d[.,]|overline">)\d{4,}(?!\d|<\/sup>)/g, n => window.WA.H.n(+n));   // aussi dans les fractions (1 200/x), jamais sous un radical (∛1296)
const UNIT = /([\dπ](?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const typo = s => g4(s).replace(UNIT, "$1 ").replace(/·/g, "×")
  .replace(/(?<=[^\s  ])(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, " ;")
  .replace(/(?<=[^\s  ])([:?])(?=[\s<)]|$)/g, " $1")
  .replace(/(?<=[^\s  \d)])!(?=[\s<)]|$)/g, " !")
  .replace(/(\d)[  ]?%/g, "$1 %")
  .replace(/«[   ]?/g, "« ").replace(/[   ]?»/g, " »");
const fx = s => typeof s === "string" ? s.split(FORMULA).map((t, j) => j % 2 ? t
    : t.replace(/(<\/(?:sup|sub|span)>)([;:?])(?=[\s<]|$)/g, "$1 $2")
      .split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : typo(p)).join("")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
