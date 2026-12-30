/* WikiAula — textes de gen/mat11u6.js (Mathématiques, 1re · unité 6 : géométrie repérée), en français de France.
   Créé par le G de 2de (2026-11-25) avec les seules clés de m11.ga.general et m11.ga.posicion, que citent les leçons de 2de.
   Complété par le G de 1re (2026-12-10) : toutes les clés de es/mat11u6.js (consignes à l’infinitif, comme au lycée).
   Typographie : même enveloppement que i18n/fr/mat10.js (espaces fines, insécables, 1 000, « × »). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  // ── Ajouté par le G de 1re (2026-12-10) : équation réduite y = mx + p, coefficient directeur, équation cartésienne
  // ax + by + c = 0, représentation paramétrique ; points (x ; y) par S.m11.nota.pt (fr/mat11u1.js).
  ga_hint_eq: "Écrire l’équation réduite. Exemple: y = 2x − 3 (ou y = −x/2 + 1)",
  ga_pend_q: (A, B) => `Calculer le coefficient directeur de la droite (AB), avec A${A} et B${B}.`,
  ga_pend_s: (e, r) => `m = (y<sub>B</sub> − y<sub>A</sub>)/(x<sub>B</sub> − x<sub>A</sub>) = ${e} = <b>${r}</b>.`,
  ga_dos_q: (A, B) => `Déterminer l’équation réduite de la droite (AB), avec A${A} et B${B}.`,
  ga_dos_s: (e, m, A, pp, r) => `Coefficient directeur: m = (y<sub>B</sub> − y<sub>A</sub>)/(x<sub>B</sub> − x<sub>A</sub>) = ${e} = ${m}. La droite passe par A${A}: ${pp === r ? `<b>${r}</b>` : `${pp}. On isole y: <b>${r}</b>`}.`,
  ga_pp_q: (P, m) => `Déterminer l’équation réduite de la droite passant par P${P} et de coefficient directeur ${m}.`,
  ga_pp_s: (e, r) => `La droite passe par P et a ce coefficient directeur: ${e === r ? `<b>${r}</b>` : `${e}. On isole y: <b>${r}</b>`}.`,
  ga_corte_q: (r, s) => `Déterminer les coordonnées du point d’intersection des droites <b>${r}</b> et <b>${s}</b>.`,
  ga_corte_mul: (a, b) => `On résout le système par combinaison. Pour éliminer y, on multiplie ${a} et ${b}, puis on soustrait`,
  ga_corte_e: (i, k, nk) => { const e = i === 1 ? "la première équation" : "la seconde équation"; return k === 1 ? `${e} par 1 (sans la changer)` :k === -1 ? `${e} par −1` : `${e} par ${nk}`; },
  ga_corte_s: (st1, st2, x, y) => `${st1}. On remplace dans la première équation: ${st2}. Point d’intersection: <b>(${x}; ${y})</b>.`,
  ga_dpar_q: (r, s) => `Calculer la distance entre les droites parallèles <b>${r}</b> et <b>${s}</b> (arrondir au centième).`,
  ga_dpar_s: (P, sub, r, short, e) => `On prend un point de la première droite (on choisit x et on calcule y): ${P}. Sa distance à la seconde: d = ${sub} ${e} <b>${r}</b>. (Raccourci, car les deux équations ont les mêmes coefficients a et b: ${short}.)`,
  ga_ang_m: (m1, m2, e, r, ex) => `Avec les coefficients directeurs, m₁ = ${m1} et m₂ = ${m2}: tan α = |(m₂ − m₁)/(1 + m₁ · m₂)| = ${e} → α ${ex ? "=" : "≈"} <b>${r}°</b>.`,
  ga_par_q: (r, P) => `Déterminer l’équation réduite de la droite parallèle à <b>${r}</b> passant par P${P}.`,
  ga_perp_q: (r, P) => `Déterminer l’équation réduite de la droite perpendiculaire à <b>${r}</b> passant par P${P}.`,
  ga_par_s: (m, e, r) => `Des droites parallèles ont le même coefficient directeur, m = ${m}. ${e} → <b>${r}</b>.`,
  ga_perp_s: (m, mp, e, r) => `Si une droite a pour coefficient directeur ${m}, les droites perpendiculaires ont pour coefficient directeur −1/m = ${mp}. ${e} → <b>${r}</b>.`,
  ga_dpp_q: (A, B) => `Calculer la distance AB, avec A${A} et B${B} (arrondir au centième).`,
  ga_dpp_s: (e, r, ex) => `AB = √((x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²) = ${e} ${ex ? "=" : "≈"} <b>${r}</b>.`,
  ga_dpr_q: (P, r) => `Calculer la distance du point P${P} à la droite <b>${r}</b> (arrondir au centième).`,
  ga_dpr_s: (e, r, ex) => `d = |ax₀ + by₀ + c| / √(a² + b²) = ${e} ${ex ? "=" : "≈"} <b>${r}</b>.`,
  ga_ang_q: (r, s) => `Calculer l’angle formé par les droites <b>${r}</b> et <b>${s}</b>, en degrés (arrondir au centième).`,
  ga_ang_s: (n, e, r, ex) => `Avec des vecteurs normaux (a; b), ici ${n} (l’angle est le même qu’avec des vecteurs directeurs): ${e} → α ${ex ? "=" : "≈"} <b>${r}°</b>.`,
  ga_ang_n: (u, v) => `${u} et ${v}`,
  ga_med_q: (A, B) => `Déterminer l’équation réduite de la médiatrice du segment [AB], avec A${A} et B${B}.`,
  ga_med_s: (eq, gen, r, M, m, mp) => `Un point P(x; y) de la médiatrice est à égale distance de A et de B: ${eq}. En développant, x² et y² disparaissent et il reste ${gen}. On isole y: <b>${r}</b>. Vérification: la droite passe par le milieu M${M} de [AB] et son coefficient directeur, ${mp}, est celui des perpendiculaires à (AB) (de coefficient directeur ${m}).`,
  gf_t: {
    q0: (P, v) => `Quelle est une équation cartésienne de la droite passant par P${P} et de vecteur directeur $\\vec{u}$${v}?`,
    s0c: (cont, cruz) => `Équation sous forme de rapports: ${cont}. On fait le produit en croix: ${cruz}.`,
    s0v: x => `Le vecteur directeur (0; ±1) est vertical: la droite a pour équation x = ${x}.`,
    s0e: r => `On passe tout dans un membre (et on simplifie, avec un coefficient de x positif): <b>${r}</b>.`,
    q1: (Q, e) => `Le point Q${Q} appartient-il à la droite de représentation paramétrique <b>${e}</b> (t ∈ ℝ)?`,
    yn: ["Oui", "Non"],
    s1: (ex, t1, ey, t2, yes) => `On cherche un t qui convienne pour les deux coordonnées. Pour x: ${ex} → t = ${t1}. Pour y: ${ey} → t = ${t2}. ${yes ? "C’est le même t: <b>oui</b>, Q appartient à la droite." : "On obtient deux valeurs différentes: <b>non</b>, Q n’appartient pas à la droite."}`,
    q2: (A, B) => `Quelle est une équation de la droite (AB), avec A${A} et B${B}?`,
    nope: "Elle n’a pas d’équation",
    s2: (a, r) => `Les deux points ont la même abscisse: la droite est <b>parallèle à l’axe des ordonnées</b> et n’a pas de coefficient directeur (elle ne peut pas s’écrire y = mx + p). Tous ses points ont pour abscisse ${a}: <b>${r}</b>.`,
    q3: (A, B) => `Quelle est une représentation paramétrique de la droite (AB), avec A${A} et B${B}?`,
    s3: (v, A, r) => `Un vecteur directeur est $\\overrightarrow{AB}$${v} et un point est A${A}: <b>${r}</b>. (Avec B, ou avec un autre vecteur colinéaire à $\\overrightarrow{AB}$, on obtiendrait une autre représentation paramétrique de la même droite.)`,
  },
  gl_t: {
    q0: (r, s) => `Quelles sont les bissectrices des angles formés par les droites <b>${r}</b> et <b>${s}</b>?`,
    s0: (eq, e1, e2, r1, r2) => `Les points des bissectrices sont à égale distance des deux droites: ${eq}. Deux valeurs absolues sont égales si les nombres sont égaux ou opposés: ${e1}, ou bien ${e2}. En simplifiant: <b>${r1}</b> et <b>${r2}</b> (perpendiculaires entre elles).`,
    q1: e => `Déterminer le centre C(a; b) et le rayon r du cercle <b>${e}</b>.`,
    pair: (a, b) => `${a} et ${b}`,
    f: ["a (centre)", "b (centre)", "r (rayon)"],
    s1: (cs, red, C, r) => `On fait apparaître des carrés (on prend la moitié du coefficient, on l’élève au carré et on la retranche): ${cs}. On passe les nombres à droite: ${red}. Centre <b>${C}</b> et rayon <b>${r}</b>.`,
  },
  ga_hint_frac: "Si ce n’est pas un entier, l’écrire sous forme de fraction. Exemple: −3/4",
  ga_gen_q: e => `Pour la droite d’équation <b>${e}</b>, calculer son coefficient directeur et son ordonnée à l’origine.`,
  ga_gen_f: ["Coefficient directeur m", "Ordonnée à l’origine p"],
  ga_gen_s: (e, m, n) => `On isole y: ${e}. Coefficient directeur <b>${m}</b> et ordonnée à l’origine <b>${n}</b>.`,
  ga_pos_q: (r, s) => `Quelle est la position relative des droites <b>${r}</b> et <b>${s}</b>?`,
  ga_pos_opts: ["Sécantes", "Strictement parallèles", "Confondues"],
  ga_pos_s: ["Les coefficients de x et de y ne sont pas proportionnels: les droites se coupent en un point, elles sont <b>sécantes</b>.", "Les coefficients de x et de y sont proportionnels, mais pas les termes constants: les droites sont <b>strictement parallèles</b>.", "Tous les coefficients sont proportionnels: c’est la même droite, les droites sont <b>confondues</b>."],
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
