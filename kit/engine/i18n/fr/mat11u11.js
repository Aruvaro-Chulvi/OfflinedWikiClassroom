/* WikiAula — textes de gen/mat11u11.js (Mathématiques, 1re · unité 11 : applications de la dérivation), en français
   de France. Créé par le G de 1re (2026-12-10). Consignes à l’infinitif (lycée), solutions avec « on ». Extremums
   locaux, sens de variation, convexité (∪ convexe, ∩ concave), point d’inflexion, optimisation ; intervalles ]a ; b[
   par S.m11.nota (fr/mat11u1.js). Typographie : même enveloppement que i18n/fr/mat10.js. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  ap_ex_q: f => `Déterminer les extremums locaux de <b>f(x) = ${f}</b>: donner l’abscisse du maximum et celle du minimum.`,
  ap_ex_f: ["Maximum en x =", "Minimum en x ="],
  ap_ex_s: (d, fac, p, q, tv, mx, fmx, mn, fmn) => `f′(x) = ${d} = ${fac}, qui s’annule en x = ${p} et en x = ${q}. On teste une valeur dans chaque intervalle: ${tv}. En x = ${mx}, f′ passe de + à −: <b>maximum en x = ${mx}</b>, de valeur f(${mx}) = ${fmx}; en x = ${mn}, f′ passe de − à +: <b>minimum en x = ${mn}</b>, de valeur f(${mn}) = ${fmn}.`,
  ap_pa_q: (f, P, p, y) => `Déterminer a et b pour que <b>f(x) = ${f}</b> admette un extremum local en x = ${p} et que sa courbe passe par le point ${P}.`,
  ap_pa_w: [", c’est-à-dire ", "; en remplaçant b: ", ", et "],   // morceaux de la résolution de m11.ap.param (type ax³ + bx)
  ap_pa_s: (p, y, d, e1, P, e2, d2, v2, max) => `Extremum en x = ${p}: f′(${p}) = 0. Comme f′(x) = ${d}, on obtient ${e1}. La courbe passe par ${P}: f(${p}) = ${y}, c’est-à-dire ${e2}. Vérification avec la dérivée seconde: f″(x) = ${d2}, donc f″(${p}) = ${v2} ${max ? "&lt;" : "&gt;"} 0: c’est un <b>${max ? "maximum" : "minimum"}</b>.`,
  ap_cr_q: f => `Sur quels intervalles la fonction <b>f(x) = ${f}</b> est-elle croissante, et sur quels intervalles est-elle décroissante?`,
  ap_cr_sm: "; ",
  ap_cr_o: (c, d) => `Croissante sur ${c} et décroissante sur ${d}`,
  ap_cr_s: (d, p, q, tv, inc, dec) => `f′(x) = ${d} s’annule en x = ${p} et en x = ${q}, qui partagent la droite des réels en trois intervalles. On teste une valeur dans chacun: ${tv}. <b>f est croissante sur ${inc} et décroissante sur ${dec}</b>.`,
  ap_in_q: f => `Déterminer le point d’inflexion de la courbe de <b>f(x) = ${f}</b>.`,
  ap_in_s: (d2, k, y) => `f″(x) = ${d2}, qui s’annule et change de signe en x = ${k}. Point d’inflexion: <b>(${k}; ${y})</b>.`,
  ap_cv_q: f => `Quelle est la convexité de <b>f(x) = ${f}</b>? (∪: convexe; ∩: concave.)`,
  ap_cv_o: k => [`∩ sur ]−∞; ${k}[ et ∪ sur ]${k}; +∞[`, `∪ sur ]−∞; ${k}[ et ∩ sur ]${k}; +∞[`, "∪ sur ℝ", "∩ sur ℝ"],
  ap_cv_s: (d2, k, up) => `f″(x) = ${d2} s’annule en x = ${k}. ` + (up
    ? `À gauche, f″ &lt; 0 (∩) et à droite, f″ &gt; 0 (∪): <b>∩ sur ]−∞; ${k}[ et ∪ sur ]${k}; +∞[</b>.`
    : `À gauche, f″ &gt; 0 (∪) et à droite, f″ &lt; 0 (∩): <b>∪ sur ]−∞; ${k}[ et ∩ sur ]${k}; +∞[</b>.`),
  ap_cv4_s: (d2, up) => `f″(x) = ${d2}: comme x² ≥ 0, f″ garde toujours le même signe (elle s’annule en 0 mais ne change pas de signe, donc il n’y a pas de point d’inflexion). ` +
    (up ? "<b>∪ sur ℝ</b>." : "<b>∩ sur ℝ</b>."),
  ap_le_q: (c, x) => `On sait qu’une fonction dérivable f vérifie: ${c}. Que présente f en x = ${x}?`,
  ap_le_c: [
    c => `f′(${c}) = 0 et f″(${c}) &lt; 0`,
    c => `f′(${c}) = 0 et f″(${c}) &gt; 0`,
    c => `f′(x) &gt; 0 si x &lt; ${c} et f′(x) &lt; 0 si x &gt; ${c}`,
    c => `f′(x) &lt; 0 si x &lt; ${c} et f′(x) &gt; 0 si x &gt; ${c}`,
    c => `f″(x) &lt; 0 si x &lt; ${c} et f″(x) &gt; 0 si x &gt; ${c}`,
    c => `f″(x) &gt; 0 si x &lt; ${c} et f″(x) &lt; 0 si x &gt; ${c}`,
  ],
  ap_le_o: ["Un maximum local", "Un minimum local", "Un point d’inflexion"],
  ap_le_s: [
    "Tangente horizontale et courbe concave (f″ &lt; 0): <b>maximum local</b>.",
    "Tangente horizontale et courbe convexe (f″ &gt; 0): <b>minimum local</b>.",
    "La fonction passe de croissante à décroissante: <b>maximum local</b>.",
    "La fonction passe de décroissante à croissante: <b>minimum local</b>.",
    "La convexité change de ∩ à ∪: <b>point d’inflexion</b>.",
    "La convexité change de ∪ à ∩: <b>point d’inflexion</b>.",
  ],
  ap_op_q: [
    s => `La somme de deux nombres positifs est ${s}. Quelle valeur faut-il donner à chacun pour que leur produit soit le plus grand possible?`,
    p => `Avec ${p} m de grillage, on veut clôturer un terrain rectangulaire. Quelle est l’aire maximale (en m²) que l’on peut clôturer?`,
    l => `On veut clôturer un terrain rectangulaire le long d’une rivière avec ${l} m de grillage (le côté de la rivière n’est pas clôturé). Quelle doit être la longueur des côtés perpendiculaires à la rivière (en m) pour que l’aire soit maximale?`,
    a => `Dans une plaque carrée de ${a} cm de côté, on découpe quatre carrés égaux dans les coins, puis on relève les bords pour fabriquer une boîte sans couvercle. Quelle doit être la longueur du côté des carrés découpés (en cm) pour que le volume soit maximal?`,
    p => `Le produit de deux nombres positifs est ${p}. Quelle est la plus petite valeur possible de leur somme?`,
    b => `Le bénéfice d’une entreprise qui fabrique x unités est B(x) = ${b} euros. Combien d’unités doit-elle fabriquer pour que le bénéfice soit maximal?`,
  ],
  ap_op_s: [
    (s, x) => `Si les nombres sont x et ${s} − x, leur produit est P(x) = x(${s} − x) = ${s}x − x². P′(x) = ${s} − 2x = 0 → x = ${x}. Comme P″ = −2 &lt; 0, c’est un maximum: les deux nombres valent <b>${x}</b>.`,
    (p, l, a) => `Côtés x et ${p / 2} − x: A(x) = x(${p / 2} − x). A′(x) = ${p / 2} − 2x = 0 → x = ${l}. C’est un carré de côté ${l} m et d’aire <b>${a} m²</b>.`,
    (l, x, y, a) => `Côtés perpendiculaires x, côté parallèle ${l} − 2x: A(x) = x(${l} − 2x) = ${l}x − 2x². A′(x) = ${l} − 4x = 0 → x = <b>${x} m</b> (l’autre côté mesure ${y} m et l’aire vaut ${a} m²).`,
    (a, x, v) => `Si on découpe des carrés de côté x, la boîte mesure (${a} − 2x) × (${a} − 2x) × x: V(x) = x(${a} − 2x)². V′(x) = (${a} − 2x)(${a} − 6x) = 0 → x = ${x} (l’autre solution donne un volume nul). Côté des carrés: <b>${x} cm</b> (volume ${v} cm³).`,
    (p, r, s) => `Si les nombres sont x et ${p}/x, leur somme est S(x) = x + ${p}/x. S′(x) = 1 − ${p}/x² = 0 → x = ${r}. Les deux nombres valent ${r} et la somme minimale est <b>${s}</b>.`,
    (d, x, b) => `B′(x) = ${d} = 0 → x = ${x}. Comme B″ &lt; 0, c’est un maximum: <b>${x} ${x < 2 ? "unité" : "unités"}</b> (bénéfice de ${b} ${String(b) === "1" || String(b) === "0" ? "euro" : "euros"}).`,
  ],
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
