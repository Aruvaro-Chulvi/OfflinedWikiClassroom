/* WikiAula — textes de gen/mat7u10.js (5e · Unité 10 : périmètres et aires), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier. Cercle (la ligne) et disque (la
   surface) ; périmètre du cercle L = π × d = 2 × π × r (lettre L, comme les leçons de 6e et de 5e).
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const T = {
  ar_per_q: f => `Calcule le périmètre de ${f} (en cm).`,
  ar_area_q: f => `Calcule l’aire de ${f} (en cm²).`,
  ar_fig: { rect: "ce rectangle", cuad: "ce carré", tri: "ce triangle", para: "ce parallélogramme", rombo: "ce losange", trap: "ce trapèze", hex: "cet hexagone régulier", pent: "ce pentagone régulier", comp: "cette figure" },
  ar_per_s: (sum, r) => `Le périmètre est la somme des longueurs des côtés : ${sum} = <b>${r}</b> cm.`,
  ar_rect_s: (b, h, r) => `Aire du rectangle = base × hauteur = ${b} × ${h} = <b>${r}</b> cm².`,
  ar_cuad_s: (l, r) => `Aire du carré = côté² = ${l}² = <b>${r}</b> cm².`,
  ar_tri_s: (b, h, r) => `Aire du triangle = base × hauteur : 2 = ${b} × ${h} : 2 = <b>${r}</b> cm².`,
  ar_para_s: (b, h, r) => `Aire du parallélogramme = base × hauteur = ${b} × ${h} = <b>${r}</b> cm². (Attention : la hauteur, pas le côté oblique !)`,
  ar_rombo_s: (D, d, r) => `Aire du losange = grande diagonale × petite diagonale : 2 = ${D} × ${d} : 2 = <b>${r}</b> cm².`,
  ar_trap_s: (B, b, h, r) => `Aire du trapèze = (grande base + petite base) × hauteur : 2 = (${B} + ${b}) × ${h} : 2 = <b>${r}</b> cm².`,
  ar_reg_s: (n, l, a, p, r) => `Périmètre = ${n} × ${l} = ${p}. Aire du polygone régulier = périmètre × apothème : 2 = ${p} × ${a} : 2 = <b>${r}</b> cm².`,
  // Figure en L : rectangle de gauche (largeur du haut × hauteur totale) et de droite (sa largeur s’obtient par soustraction)
  ar_comp_s: (W, Hh, top, right, w, h, A1, A2, r) => `Je partage la figure en deux rectangles par un trait vertical.<br>`
    + `À gauche : ${top} cm de largeur et ${Hh} cm de hauteur, donc ${top} × ${Hh} = ${A1} cm².<br>`
    + `À droite : ${right} cm de hauteur ; sa largeur n’est pas indiquée sur le dessin, je la trouve par une soustraction, ${W} − ${top} = ${w} cm. Aire : ${w} × ${right} = ${A2} cm².<br>`
    + `Total : ${A1} + ${A2} = <b>${r}</b> cm². (Vérification : ${W} × ${Hh} − ${w} × ${h} = ${W * Hh} − ${w * h} = ${r} ✓)`,
  ar_lado_q: (A) => `Un carré a une aire de ${A} cm². Combien mesure son côté, en cm ?`,
  ar_lado_s: (A, l) => `Le côté est la racine carrée de l’aire : √${A} = <b>${l}</b> cm, car ${l} × ${l} = ${A}.`,
  ar_lado_t: (A, l, d) => `Le côté est la racine carrée de l’aire, √${A}. Je cherche avec les dizaines : `
    + (l === d ? `${d}² = ${A} ✓.` : `${d}² = ${d * d} est trop petit et ${d + 10}² = ${(d + 10) * (d + 10)} est trop grand, donc le côté est compris entre ${d} et ${d + 10}. J’essaie : ${l} × ${l} = ${A} ✓.`)
    + ` Le côté mesure <b>${l}</b> cm.`,
  ar_alt_q: (A, b) => `Un triangle a une aire de ${A} cm² et une base de ${b} cm. Combien mesure sa hauteur, en cm ?`,
  ar_alt_s: (A, b, r) => `Aire = b × h : 2 → h = 2 × aire : base = 2 × ${A} : ${b} = <b>${r}</b> cm.`,
  ci_hint: "Utilise π ≈ 3,14 ou la touche π. Avec la touche π, arrondis au centième.",
  ci_long_q: (v, isD) => `Calcule le périmètre d’un cercle de ${v} cm de ${isD ? "diamètre" : "rayon"} (en cm).`,
  ci_ans: (a314, api) => a314 === api ? a314 : `${a314} (avec π ≈ 3,14) ou ${api} (avec la touche π)`,
  ci_long_s: (v, isD, res, r314) => (isD ? `Avec le diamètre : L = π × d. Avec π ≈ 3,14 : L = 3,14 × ${v} = <b>${r314}</b> cm.` : `Avec le rayon : L = 2 × π × r. Avec π ≈ 3,14 : L = 2 × 3,14 × ${v} = <b>${r314}</b> cm.`)
    + ` (Avec la touche π de la calculatrice, on obtient ${res} cm ; les deux réponses sont acceptées.)`,
  ci_area_q: (v, isD) => `Calcule l’aire d’un disque de ${v} cm de ${isD ? "diamètre" : "rayon"} (en cm²).`,
  ci_area_s: (r, res, r314) => `A = π × r². Avec π ≈ 3,14 : A = 3,14 × ${r}² = <b>${r314}</b> cm². (Avec la touche π de la calculatrice, on obtient ${res} cm² ; les deux réponses sont acceptées.)`,
  ci_rdesde_q: L => `Un cercle a un périmètre de ${L} cm. Combien mesure son rayon (en cm) ?`,
  ci_rdesde_s: (L, r) => `L = 2 × π × r, donc le rayon est égal au périmètre divisé par 2 × π. Avec π ≈ 3,14, 2 × 3,14 = 6,28 et r = ${L} : 6,28 = <b>${r}</b> cm. Vérification : 6,28 × ${r} = ${L} ✓`,
  ci_corona_q: (R, r) => `Calcule l’aire d’une couronne de rayons ${R} cm et ${r} cm (en cm²).`,
  ci_corona_s: (R, r, g, p, c, res) => `La couronne, c’est le grand disque moins le petit. Avec π ≈ 3,14 : grand disque, 3,14 × ${R}² = 3,14 × ${R * R} = ${g} cm² ; petit disque, 3,14 × ${r}² = 3,14 × ${r * r} = ${p} cm². Couronne : ${g} − ${p} = <b>${c}</b> cm². (Avec la touche π, on obtient ${res} ; les deux réponses sont acceptées.)`,
  ci_sector_q: (r, a) => `Calcule l’aire d’un secteur circulaire de ${r} cm de rayon et de ${a}° d’angle (en cm²).`,
  ci_sector_s: (r, a, C0, p, q, s, aprox, res) => `Disque entier, avec π ≈ 3,14 : 3,14 × ${r}² = 3,14 × ${r * r} = ${C0} cm². `
    + `Le secteur représente ${a}/360 du disque, soit ${p === 1 ? `1/${q}` : `${p}/${q}`} en simplifiant. Donc `
    + (p === 1 ? `${C0} : ${q}` : `${C0} × ${p} : ${q}`) + ` ${aprox ? "≈" : "="} <b>${s}</b> cm². (Avec la touche π, on obtient ${res} ; les deux réponses sont acceptées.)`,
  // Unités agraires : 1 ha = 1 hm² = 10 000 m² ; 1 a = 1 dam² = 100 m² ; 1 ha = 100 a
  un_agr_s: (a, b, k, mult, v, r) => ({ "ha|m²": "1 ha = 1 hm² = 10 000 m²", "a|m²": "1 a = 1 dam² = 100 m²", "ha|a": "1 ha = 100 a", "m²|ha": "1 ha = 1 hm² = 10 000 m²" })[a + "|" + b]
    + `. ` + (mult ? `Je multiplie, ${v} × ${k}` : `Je divise, ${v} : ${k}`) + ` = <b>${r} ${b}</b>.`,
  un_q: (v, a, b) => `Exprime <b>${v} ${a}</b> en ${b === "a" ? "ares (a)" : b === "ha" ? "hectares (ha)" : b}.`,
  // Escalier des unités d’aire : à chaque marche, × 100 ou : 100 (la virgule saute de deux rangs)
  un_s: (a, b, p, baja, k, v, r) => `Des ${a} aux ${b}, je ${baja ? "descends" : "monte"} ${p === 1 ? "1 marche" : `${p} marches`} : `
    + (baja ? `je multiplie par ${p === 1 ? "100" : "100 × 100 = " + k}, et la virgule saute de ${2 * p} rangs vers la droite` : `je divise par ${p === 1 ? "100" : "100 × 100 = " + k}, et la virgule saute de ${2 * p} rangs vers la gauche`)
    + ` : ${v} → <b>${r} ${b}</b>.`,
};
// ── Mise en forme (comme i18n/fr/mat6.js), seulement sur les clés de ce fichier ──
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /(\d(?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const fx = s => typeof s === "string" ? s.split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : g4(p).replace(UNIT, "$1 ")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => fx(v(...a)); else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
