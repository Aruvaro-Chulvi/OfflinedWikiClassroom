/* WikiAula — textes de gen/mat11u7.js (Mathématiques, 1re · unité 7 : coniques), en français de France.
   Créé par le G de 1re (2026-12-10). Consignes à l’infinitif (lycée), solutions avec « on ». Cercle (la ligne),
   foyers, demi-grand axe, demi-distance focale, excentricité, asymptotes, directrice ; points (x ; y) par
   S.m11.nota.pt (fr/mat11u1.js). Typographie : même enveloppement que i18n/fr/mat10.js. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  co_cr_q: e => `Déterminer le centre et le rayon du cercle d’équation <b>${e}</b>.`,
  co_cr_f: ["Centre: x", "Centre: y", "Rayon"],
  co_cr_s: (g, c, red, a, b, r2, r) => `On regroupe: ${g}. On fait apparaître des carrés (on prend la moitié du coefficient, on l’élève au carré et on la retranche): ${c}. On passe les nombres à droite: ${red}. Centre <b>(${a}; ${b})</b> et r = √${r2} = <b>${r}</b>.`,
  co_es_q: e => `Que représente l’équation <b>${e}</b>?`,
  co_es_opts: ["Un cercle", "Un seul point", "Aucun point"],
  co_es_s: (g, c, red, t, C) => `On regroupe et on fait apparaître des carrés: ${g} → ${c} → ${red}. ${t === 0 ? "Le second membre est positif: c’est un <b>cercle</b>." : t === 1 ? `Une somme de carrés n’est nulle que si les deux carrés sont nuls: c’est <b>un seul point</b>, ${C}.` : "Une somme de carrés ne peut pas être négative: <b>aucun point</b> ne vérifie l’équation."}`,
  co_ce_q: (C, r) => `Quelle est l’équation du cercle de centre C${C} et de rayon ${r}?`,
  co_ce_s: (red, dev, e) => `Équation réduite (x − a)² + (y − b)² = r²: ${red}. On développe les carrés: ${dev}. On passe tout dans un membre: <b>${e}</b>.`,
  cp_t: {
    q0: (l, C, r) => `Quelle est la position de la droite <b>${l}</b> par rapport au cercle de centre ${C} et de rayon ${r}?`,
    opts: ["Sécante", "Tangente", "Extérieure"],
    s0: (num, d, r, t) => `On compare la distance du centre à la droite avec le rayon: d = ${num}. ${t === 0 ? `d = ${d} &lt; r = ${r}: la droite coupe le cercle en deux points, elle est <b>sécante</b>.` : t === 1 ? `d = r = ${r}: elle touche le cercle en un seul point, elle est <b>tangente</b>.` : `d = ${d} &gt; r = ${r}: elle ne touche pas le cercle, elle lui est <b>extérieure</b>.`}`,
    q1: (C, l) => `Déterminer le rayon du cercle de centre ${C} tangent à la droite <b>${l}</b>.`,
    sep: " ; ",
    f1: "Rayon",
    s1: (num, eq, r) => `Si le cercle est tangent à la droite, son rayon est la distance du centre à la droite: r = ${num}. Le cercle a pour équation ${eq}. Rayon: <b>${r}</b>.`,
    q2: (P, r2) => `Quelles sont les tangentes au cercle <b>x² + y² = ${r2}</b> qui passent par le point extérieur P${P}?`,
    s2: (l, eq, quad, m1, m2, ok) => `Les droites passant par P ont pour équation ${l}. Elles sont tangentes si leur distance au centre (0; 0) est égale au rayon: ${eq}. En élevant au carré et en regroupant: ${quad}, ce qui donne m = ${m1} ou m = ${m2}. Tangentes: <b>${ok}</b>.`,
  },
  co_fo_q: e => `Quels sont les foyers de l’ellipse <b>${e}</b>?`,
  co_fo_s: (a2, v, a, b, c, ok) => `Le plus grand dénominateur, ${a2}, est sous ${v}: le grand axe est ${v === "y²" ? "vertical (axe des ordonnées)" : "horizontal (axe des abscisses)"}. a = ${a}, b = ${b} et c = √(a² − b²) = √(${a * a} − ${b * b}) = ${c}. Foyers: <b>${ok}</b>.`,
  co_ee_q: (F, a) => `Déterminer l’équation de l’ellipse de centre O, de foyers ${F} et de demi-grand axe ${a}.`,
  co_ee_s: (a, c, b2, vert, ok) => `Pour une ellipse, b² = a² − c² = ${a * a} − ${c * c} = ${b2}. Les foyers sont sur l’axe ${vert ? "des ordonnées: le plus grand dénominateur est sous y²" : "des abscisses: le plus grand dénominateur est sous x²"}: <b>${ok}</b>.`,
  co_he_q: (a, c) => `Déterminer l’équation de l’hyperbole de centre O, de sommets (±${a}; 0) et de foyers (±${c}; 0).`,
  co_he_s: (a, c, b2, ok) => `Pour une hyperbole, c² = a² + b², donc b² = c² − a² = ${c * c} − ${a * a} = ${b2}. Les sommets et les foyers sont sur l’axe des abscisses: le terme positif est celui en x². <b>${ok}</b>.`,
  co_el_q: e => `Pour l’ellipse <b>${e}</b>, calculer le demi-grand axe a, le demi-petit axe b et la demi-distance focale c.`,
  co_el_f: ["a", "b", "c"],
  co_el_s: (a, b, c) => `a² et b² sont les dénominateurs (a est le plus grand): a = ${a}, b = ${b}. Pour une ellipse, a² = b² + c², donc c = √(a² − b²) = <b>${c}</b>.`,
  co_ex_q: e => `Calculer l’excentricité de l’ellipse <b>${e}</b> (arrondir au centième).`,
  co_ex_s: (c, a, r, ex) => `e = c/a = ${c}/${a} ${ex ? "=" : "≈"} <b>${r}</b> (pour une ellipse, elle est toujours comprise entre 0 et 1).`,
  co_hi_q: e => `Pour l’hyperbole <b>${e}</b>, calculer c (la demi-distance focale) et le coefficient directeur positif de ses asymptotes.`,
  co_hi_f: ["c", "Coefficient directeur de l’asymptote"],
  co_hi_s: (a, b, c, m, vert) => `${vert ? "Le terme positif est celui en y²: l’axe est vertical (ce n’est pas le plus grand dénominateur qui compte, mais le signe). " : ""}Pour une hyperbole, c² = a² + b²: c = √(${a * a} + ${b * b}) = <b>${c}</b>. Pour les asymptotes, on remplace le second membre par 0 et on isole y: y = ±${vert ? "(a/b)" : "(b/a)"}x, de coefficient directeur positif <b>${m}</b>.`,
  co_pa_q: e => `Calculer les coordonnées du foyer de la parabole <b>${e}</b>.`,
  co_pa_f: ["Foyer: x", "Foyer: y"],
  co_pa_s: (eq, p, V, v, F, d, open, disp) => `On compare avec ${v === "x" ? "y² = 2px" : "x² = 2py"}: ${eq}, donc p = ${p}. ${disp ? `Le sommet est décalé en ${V}; ` : "Le sommet est l’origine; "}le foyer est à p/2 du sommet, ${open}: <b>${F}</b>. La directrice a pour équation ${d}.`,
  co_pa_dir: ["vers la droite", "vers la gauche", "vers le haut", "vers le bas"],
  co_tipo_q: e => `Quelle conique l’équation <b>${e}</b> représente-t-elle?`,
  co_tipos: ["Cercle", "Ellipse", "Hyperbole", "Parabole"],
  co_tipo_g: "Pour reconnaître la conique, il suffit de regarder les termes en x² et en y² (les autres ne font que la translater). ",
  co_tipo_s: ["x² et y² ont le même coefficient (même signe): <b>cercle</b>.", "x² et y² ont des coefficients différents mais de même signe: <b>ellipse</b>.", "x² et y² ont des coefficients de signes contraires: <b>hyperbole</b>.", "Une seule des deux variables est au carré: <b>parabole</b>."],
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
