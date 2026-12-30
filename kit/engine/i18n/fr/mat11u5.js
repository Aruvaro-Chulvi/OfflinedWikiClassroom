/* WikiAula — textes de gen/mat11u5.js (Mathématiques, 1re · unité 5 : vecteurs du plan), en français de France.
   Créé par le G de 1re (2026-12-10). Consignes à l’infinitif (lycée), solutions avec « on ». Vecteurs en LaTeX
   ($\vec{u}$, $\overrightarrow{AB}$), coordonnées u⃗(x ; y) (S.m11.nota.pt), norme ‖u⃗‖, produit scalaire u⃗·v⃗,
   vecteurs orthogonaux / colinéaires, projeté orthogonal.
   Typographie : même enveloppement que i18n/fr/mat10.js, sauf « · » → « × » seulement entre deux nombres
   (le point du produit scalaire reste un point). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const V = c => `$\\vec{${c}}$`, AB = (p, q) => `$\\overrightarrow{${p}${q}}$`, N = c => `$\\|\\vec{${c}}\\|$`;
const UV = "$\\vec{u}\\cdot\\vec{v}$";
const vv = s => String(s).replace(/[uv]/g, c => V(c));             // 2u − 3v → 2u⃗ − 3v⃗
const vm = s => String(s).replace(/([uv])(?= =)/g, c => V(c));      // « −3u = … » dans les étapes
const T = {
  ve_f: ["Abscisse", "Ordonnée"],
  ve_comp_q: (A, B) => `Calculer les coordonnées du vecteur <b>${AB("A", "B")}</b>, avec A${A} et B${B}.`,
  ve_comp_s: (r) => `On soustrait les coordonnées, extrémité moins origine: ${AB("A", "B")} = (x<sub>B</sub> − x<sub>A</sub>; y<sub>B</sub> − y<sub>A</sub>) = ${r.replace(/= (\([^()]*\))$/, "= <b>$1</b>")}.`,
  ve_mod_q: v => `Calculer la norme du vecteur <b>${V("v")}${v}</b> (arrondir au centième si nécessaire).`,
  ve_mod_s: (a, b, r) => `${N("v")} = √(${a}² + ${b}²) = <b>${r}</b>.`,
  ve_comb_q: e => `Calculer les coordonnées du vecteur <b>${e}</b>.`,
  ve_comb_d: (e, u, v) => `${vv(e)}, avec ${V("u")}${u} et ${V("v")}${v}`,
  ve_comb_s: (mul, sum) => `${mul ? `On multiplie chaque vecteur par son coefficient: ${vm(mul)}. ` : ""}On additionne coordonnée par coordonnée: ${sum}.`,
  ve_pm_q: (A, B) => `Calculer les coordonnées du milieu M du segment [AB], avec A${A} et B${B}.`,
  ve_pm_s: (e, r) => `On fait la moyenne des coordonnées des extrémités: M = ${e} = <b>${r}</b>.`,
  ve_esc_q: (u, v) => `Calculer le produit scalaire de <b>${V("u")}${u}</b> et <b>${V("v")}${v}</b>.`,
  ve_esc_s: (e, r) => `${UV} = u₁v₁ + u₂v₂ = ${e} = <b>${r}</b>.`,
  ve_ang_q: (u, v) => `Calculer l’angle formé par les vecteurs <b>${V("u")}${u}</b> et <b>${V("v")}${v}</b>, en degrés (arrondir au centième).`,
  ve_ang_s: (dot, m1, m2, c, r, ex) => `cos α = ${UV}/(${N("u")} × ${N("v")}) = ${dot}/(${m1} · ${m2}) ${ex ? "=" : "≈"} ${c} → α ${/,/.test(r) ? "≈" : "="} <b>${r}°</b>.`,
  ve_perp_q: (u, v) => `Déterminer k pour que les vecteurs <b>${V("u")}${u}</b> et <b>${V("v")}${v}</b> soient orthogonaux.`,
  ve_perp_s: (eq, r) => `Deux vecteurs sont orthogonaux si leur produit scalaire est nul: ${eq} → <b>k = ${r}</b>.`,
  ve_par_q: (u, v) => `Déterminer k pour que les vecteurs <b>${V("u")}${u}</b> et <b>${V("v")}${v}</b> soient colinéaires.`,
  ve_par_s: (eq, r) => `Deux vecteurs sont colinéaires si leurs coordonnées sont proportionnelles: ${eq} → <b>k = ${r}</b>.`,
  ve_proy_q: (u, v) => `Calculer la projection (scalaire, avec son signe) de <b>${V("u")}${u}</b> sur <b>${V("v")}${v}</b> (arrondir au centième).`,
  ve_proy_s: (dot, m, r, ex) => `$\\mathrm{proj}_{\\vec{v}}\\,\\vec{u}$ = ${UV}/${N("v")} = ${dot}/${m} ${ex ? "=" : "≈"} <b>${r}</b>.`,
  ve_hint: "Exemple: si k = −3/2, écrire −3/2",
  ve_pf: ["Abscisse (x)", "Ordonnée (y)"],
  ve_un_q: v => `Calculer les coordonnées du vecteur unitaire de même direction et de même sens que <b>${V("v")}${v}</b> (arrondir au centième).`,
  ve_un_s: (a, b, h, fr, r, e) => `On divise le vecteur par sa norme: ${N("v")} = √(${a}² + ${b}²) = ${h}, donc le vecteur cherché a pour coordonnées ${fr} ${e} <b>${r}</b> (sa norme vaut 1).`,
  ve_tri_q: (A, B, two) => `Partager le segment [AB], avec A${A} et B${B}, en trois parties égales. Donner les coordonnées du point de partage le plus proche de <b>${two ? "B" : "A"}</b>.`,
  ve_tri_s: (v, fr, part, sum) => `${AB("A", "B")}${v}. Les points de partage s’obtiennent en ajoutant à A un tiers et deux tiers de ${AB("A", "B")} ; celui que l’on cherche est A + ${fr} ${AB("A", "B")}, avec ${fr} ${AB("A", "B")}${part}: ${sum}.`,
  ve_angt_q: (A, B, C) => `Calculer l’angle au sommet A du triangle ABC, avec A${A}, B${B} et C${C}, en degrés (arrondir au centième).`,
  ve_angt_s: (u, v, dot) => `L’angle en A est formé par les vecteurs issus de A: ${AB("A", "B")}${u} et ${AB("A", "C")}${v}. On les note $\\vec{u}$ et $\\vec{v}$ : ${UV} = ${dot}.`,
  ve_al_q: (A, B, C) => `Les points A${A}, B${B} et C${C} sont-ils alignés?`,
  ve_al_opts: ["Oui", "Non"],
  ve_al_s: (u, w, det, ok) => `Ils sont alignés si ${AB("A", "B")}${u} et ${AB("A", "C")}${w} sont colinéaires, c’est-à-dire si u₁v₂ − u₂v₁ = 0: ${det}. ${ok ? "Les points <b>sont</b> alignés." : "Ce n’est pas 0: les points <b>ne sont pas</b> alignés."}`,
  ve_pv_q: (u, v) => `Calculer les coordonnées du vecteur projeté de <b>${V("u")}${u}</b> sur <b>${V("v")}${v}</b> (projeté orthogonal; arrondir au centième).`,
  ve_pv_s: (dot, m2, v, r, e) => `Le vecteur projeté de $\\vec{u}$ sur $\\vec{v}$ est $\\frac{\\vec{u}\\cdot\\vec{v}}{\\|\\vec{v}\\|^2}\\,\\vec{v}$. Ici ${UV} = ${dot} et $\\|\\vec{v}\\|^2$ = ${m2}: (${dot}/${m2}) × ${v} ${e} <b>${r}</b>.`,
  vb_t: {
    ctx: ["Un ballon est lancé à {r} m/s", "Une force de {r} N tire un objet", "Un bateau navigue à {r} km/h"],
    q0: (ctx, r, th) => `${ctx.replace("{r}", r)} dans une direction qui forme un angle de ${th}° avec le demi-axe des abscisses positives. Calculer les coordonnées du vecteur (arrondir au centième).`,
    s0: (r, th, vx, vy, v) => `Un vecteur de norme r qui forme un angle θ avec le demi-axe des abscisses positives a pour coordonnées (r cos θ; r sin θ): ${r} × cos ${th}° ${vx} et ${r} × sin ${th}° ${vy}. Vecteur: <b>${v}</b>.`,
    q1: v => `Quel angle le vecteur <b>${V("v")}${v}</b> forme-t-il avec le demi-axe des abscisses positives? (En degrés, entre 0° et 360°; arrondir au centième.)`,
    s1: (b, a, calc, add, r) => `tan θ = y/x = ${b}/${a}; la calculatrice donne ${calc}°. ${add ? `D’après les signes des coordonnées, le vecteur est dans un autre quadrant: ${calc}° + ${add}° = ` : "Les deux coordonnées sont positives (premier quadrant): "}<b>${r}°</b>.`,
    q2: (w, u, v) => `Les vecteurs ${V("u")}${u} et ${V("v")}${v} forment une base. Écrire <b>${V("w")}${w}</b> sous la forme ${V("w")} = a${V("u")} + b${V("v")}.`,
    s2: (u, v, e1, e2, a, b) => `a${u} + b${v} = ${V("w")}. En identifiant les coordonnées, on obtient un système: ${e1} et ${e2}. On le résout: <b>a = ${a} et b = ${b}</b>.`,
  },
};
// ── Mise en forme (comme i18n/fr/mat10.js) ──
const FORMULA = /(\$(?!\d[\d.,{}]*[,;:.]?\s+[A-Za-zÀ-ÿ]{2,})[^$\n]+?\$)/;
const g4 = s => s.replace(/(?<![\d√∛∜]|\d[.,]|overline">)\d{4,}(?!\d|<\/sup>)/g, n => window.WA.H.n(+n));   // aussi dans les fractions (1 200/x), jamais sous un radical (∛1296)
const UNIT = /([\dπ](?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const typo = s => g4(s).replace(UNIT, "$1 ").replace(/(?<=[\d)²]) · (?=[\d(−√])/g, " × ")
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
