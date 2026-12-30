/* WikiAula — textes de gen/mat11u4.js (Mathématiques, 1re · unité 4 : trigonométrie), en français de France.
   Créé par le G de 2de (2026-11-25) avec les seules clés de m11.tr.radianes et m11.tr.area, que citent les leçons de 2de.
   Complété par le G de 1re (2026-12-10) : toutes les clés de es/mat11u4.js (consignes à l’infinitif, comme au lycée).
   Typographie : même enveloppement que i18n/fr/mat10.js (espaces fines, insécables, 1 000, « × »). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
// ── Ajouté par le G de 1re (2026-12-10) ──
// Les fonctions s’écrivent sin, cos, tan (le moteur change aussi « sen », « tg » du code : genText de i18n/fr.js).
const L = s => String(s).replace(/°, /g, "°; ");   // listes d’angles : 30°; 150°
const NM = { sin: "le sinus", cos: "le cosinus", tan: "la tangente" }, ADJ = (f, neg) => neg ? (f === "tan" ? "négative" : "négatif") : (f === "tan" ? "positive" : "positif");
const T = {
  tr_fn: { sin: "sin", cos: "cos", tan: "tan" },
  tr_ex_q: (f, a) => `Quelle est la valeur exacte de <b>${f} ${a}°</b>?`,
  tr_ex_s: (f, a, ref, q, r) => `L’angle ${a}° est dans ${q}; son angle de référence mesure ${ref}°. Avec le signe qui correspond à ce quadrant: ${f} ${a}° = <b>${r}</b>.`,
  tr_ex_eje: (fn, a, eje, pt, f, r) => `L’angle ${a}° est sur ${eje}: le point du cercle trigonométrique est ${pt}, donc ${f === "sin" ? `${fn} ${a}° est son ordonnée` : f === "cos" ? `${fn} ${a}° est son abscisse` : `${fn} ${a}° = sin ${a}° / cos ${a}°${r === "0" ? "" : ", et cos " + a + "° = 0"}`}: <b>${r}</b>.`,
  tr_ax: ["le demi-axe des ordonnées positives", "le demi-axe des abscisses négatives", "le demi-axe des ordonnées négatives"],
  tr_y: " et ", tr_yel: " et le ",
  tr_cuad: ["le premier quadrant", "le deuxième quadrant", "le troisième quadrant", "le quatrième quadrant", "un axe"],
  tr_noex: "Non définie",
  tr_sig_q: (f, a) => `Quel est le signe de <b>${f} ${a}°</b>?`,
  tr_sig_opts: ["Positif", "Négatif"],
  tr_sig_s: (q, f, pos) => `L’angle est dans ${q}, où ${NM[f]} est <b>${ADJ(f, !pos)}</b>. (Rappel: le sinus est positif en haut, dans les premier et deuxième quadrants; le cosinus, à droite, dans les premier et quatrième; et la tangente, quand les deux ont le même signe, dans les premier et troisième.)`,
  tr_pit_q: (f, v, q, g) => `Sachant que <b>${f} α = ${v}</b> et que α est dans ${q}, calculer <b>${g} α</b>.`,
  tr_pit_s: (rel, q, fn, pos, r) => `On utilise cos²α + sin²α = 1: ${rel}. Dans ${q}, ${fn} est ${pos ? "positif" : "négatif"}: <b>${r}</b>.`,
  tr_pit_fn: { sen: "le sinus", cos: "le cosinus" },
  tr_dob_q: (v, g, quad) => `Sachant que <b>sin α = ${v}</b> et que α est dans ${quad}, calculer <b>${g}</b>.`,
  tr_dob_cos: (s, q, h, quad, neg) => `cos α = ±√(1 − (${s})²) = ±${q}/${h}; dans ${quad}, le cosinus est ${neg ? "négatif" : "positif"}: cos α = ${neg ? "−" : ""}${q}/${h}`,
  tr_dob_s: (c, f, r) => `${c}. ${f} = <b>${r}</b>.`,
  su_t: {
    s0: (fn, th, al, sg, formula, subs, terms, ok) => `${th}° = ${al}° ${sg} 45°, deux angles dont on connaît les valeurs exactes. ${fn} ${th}° = ${fn}(${al}° ${sg} 45°) = ${formula} = ${subs} = ${terms} = <b>${ok}</b>.`,
    q1: (sa, qa, cb, qb, g) => `Sachant que sin α = ${sa} (α dans ${qa}) et cos β = ${cb} (β dans ${qb}), calculer <b>${g}</b>.`,
    s1: (ca, qa, sb, qb, chain, r) => `On calcule d’abord les valeurs qui manquent, avec cos²x + sin²x = 1 et le signe de chaque quadrant: ${ca} (dans ${qa}) et ${sb} (dans ${qb}). Ensuite, ${chain} = <b>${r}</b>.`,
    q2: (ca, qa, g) => `Sachant que cos α = ${ca} et que α est dans ${qa}, calculer <b>${g}</b>.`,
    s2: (qa, half, fn, inside, root, r) => `α est dans ${qa}, donc α/2 est dans le ${half ? "deuxième" : "premier"} quadrant, où ${fn === "sen" ? "le sinus est positif" : half ? "le cosinus est négatif" : "le cosinus est positif"}. Formule de l’angle moitié: ${fn}(α/2) = ±√(${inside}) = ±${root}. Avec son signe: <b>${r}</b>.`,
  },
  tr_ec_q: e => `Résoudre dans [0°; 360°[: <b>${e}</b>`,
  tr_ec_hint: "Écrire les angles en degrés, séparés par des points-virgules. Exemple: 30; 150",
  tr_ec_hint2: "Écrire les angles en degrés, séparés par des points-virgules. Exemple: 17,46; 162,54",
  tr_ec_s: (e, sols) => `${e} Solution: <b>${L(sols)}</b>.`,
  tr_ec_axis: (fn, v, sols) => fn === "tan" && v !== "0" ? `tan 45° = 1, et la tangente est ${v === "1" ? "positive dans le premier et le troisième quadrant" : "négative dans le deuxième et le quatrième quadrant"}: tan x = ${v} pour ${sols}.` : `${fn} x = ${v} pour ${sols}: ce sont des points situés sur les axes du cercle trigonométrique.`,
  tr_ec_ref: (fn, pos, al, neg, q, list) => `Angle de référence (avec la valeur positive): ${fn} ${al}° = ${pos}. ${NM[fn][0].toUpperCase() + NM[fn].slice(1)} est ${ADJ(fn, neg)} dans le ${q} quadrant: x = ${list}.`,
  tr_ec_n: ["Aucune solution", "Une solution", "Deux solutions"],
  tr_ec_nq: e => `Combien de solutions l’équation <b>${e}</b> admet-elle dans [0°; 360°[?`,
  tr_ord: ["premier", "deuxième", "troisième", "quatrième"],
  tr_ec_none: (fn, m) => `${fn === "sin" ? "Le sinus" : "Le cosinus"} est toujours compris entre −1 et 1, donc il ne vaut jamais ${m}: l’équation <b>n’a pas de solution</b>.`,
  tr_ec_dec: ". Arrondir au centième.",
  tr_ec_calc: (fn, mm, key, al, neg, q, list, sols) => `Angle de référence à la calculatrice (avec la valeur positive): ${key}(${mm}) ≈ ${al}°. ${NM[fn][0].toUpperCase() + NM[fn].slice(1)} est ${ADJ(fn, neg)} dans le ${q} quadrant: x ≈ ${list}. Solution: <b>${L(sols)}</b>.`,
  e2_t: {
    out: (fn, v) => `${fn} x = ${v} n’a pas de solution (${fn === "sin" ? "le sinus" : "le cosinus"} est compris entre −1 et 1).`,
    fc: t => `On factorise par ${t} (sans diviser par ${t}, sinon on perdrait des solutions)`,
    t2: t => `C’est une équation du second degré en ${t}; avec les formules du second degré`,
    s: (how, roots, txt, sols) => `${how}: ${roots}. ${txt} Solution: <b>${L(sols)}</b>.`,
    d: (e1, e2, a, b, txt, sols) => `Avec sin 2x = 2 sin x cos x: ${e1}. On passe tout dans un membre et on factorise (sans diviser, sinon on perdrait des solutions): ${e2}. Donc ${a} ou ${b}. ${txt} Solution: <b>${L(sols)}</b>.`,
    or: (a, b) => `${a} ou ${b}`,
    hc: "cos 2x = 2 cos²x − 1", hs: "cos 2x = 1 − 2 sin²x", hp: "sin²x = 1 − cos²x",
    c2: (how, eq, roots, txt, sols) => `On écrit tout avec une seule fonction trigonométrique (${how}): ${eq}. C’est une équation du second degré: ${roots}. ${txt} Solution: <b>${L(sols)}</b>.`,
  },
  tr_ec2_s: (t, sols) => `C’est une équation du second degré en ${t}. ${sols}.`,
  amb_t: {
    q: data => `Dans un triangle ABC, ${data}. Combien de triangles différents vérifient ces données?`,
    opts: ["Aucun", "Un", "Deux"],
    none: eq => `Loi des sinus: ${eq}. Un sinus ne dépasse jamais 1: le côté a est trop court pour atteindre la base. <b>Il n’existe aucun triangle</b>.`,
    sol: (eq, B1, B2, A, s1, s2, two) => `Loi des sinus: ${eq}. Deux angles ont ce sinus: B ≈ ${B1}° et B ≈ ${B2}° (180° − ${B1}°). Avec le premier, A + B ≈ ${s1}° &lt; 180°: il convient. Avec le second, A + B ≈ ${s2}°${two ? " &lt; 180°: il convient aussi. Il y a <b>deux triangles</b> (le cas ambigu)." : ", ce qui ne laisse pas de place pour l’angle C. Il y a <b>un seul triangle</b>."}`,
    ang: (eq, B1, B2, A, s2) => `Loi des sinus: ${eq} → B ≈ ${B1}°. L’autre angle qui a ce sinus, ${B2}°, ne convient pas: ${A}° + ${B2}° = ${s2}°, ce qui ne laisse pas de place pour C. Donc <b>B ≈ ${B1}°</b>.`,
  },
  fn_t: {
    q0: e => `Quelle est la période de <b>${e}</b>?`,
    s0: (fn, base, kx, ok, k1) => k1 ? `${fn} x se répète tous les ${base}: sa période est <b>${ok}</b>.` : `${fn} se répète tous les ${base}. Quand x augmente de ${ok}, ${kx} augmente de ${base} (exactement une période de ${fn}): la période est <b>${ok}</b>.`,
    q1: e => `Déterminer l’ensemble des valeurs prises par <b>${e}</b>.`,
    s1: (fn, a, b, lo, hi, ok) => `${fn} x prend toutes les valeurs comprises entre −1 et 1.${a === 1 ? "" : ` En multipliant par ${a < 0 ? "−" + -a : a}, on obtient les valeurs de −${Math.abs(a)} à ${Math.abs(a)}${a < 0 ? " (le signe ne fait que les inverser)" : ""}`}${b ? `${a === 1 ? " En" : ", et en"} ajoutant ${b < 0 ? "−" + -b : b}, on les décale: de ${lo < 0 ? "−" + -lo : lo} à ${hi < 0 ? "−" + -hi : hi}` : ""}. Ensemble des valeurs: <b>${ok}</b>.`,
  },
  tr_d3: (p, q, r) => `${p}, ${q} et ${r}`,
  tr_ask: { b: "le côté b", c: "le côté c", B: "l’angle B, en degrés", C: "l’angle C, en degrés" },
  tr_cos_c: (v, e) => `. Donc c ${e} √${v}`,
  tr_seno_s: (eq, r, e) => `Loi des sinus: a/sin A = b/sin B = c/sin C. ${eq} ${e} <b>${r}</b>.`,
  tr_cos_s: (eq, r, e) => `Théorème d’Al-Kashi: ${eq} ${e} <b>${r}</b>.`,
  tr_prob: [
    { q: (d, a) => `D’un point situé à ${d} m du pied d’une tour, on voit son sommet sous un angle d’élévation de ${a}°. Quelle est la hauteur de la tour, en mètres? (Arrondir au centième.)`,
      s: (d, a, r, e) => `tan ${a}° = hauteur / ${d} → hauteur = ${d} · tan ${a}° ${e} <b>${r}</b> m.` },
    { q: (d, a) => `Une échelle de ${d} m appuyée contre un mur forme avec le sol un angle de ${a}°. À quelle hauteur arrive-t-elle, en mètres? (Arrondir au centième.)`,
      s: (d, a, r, e) => `sin ${a}° = hauteur / ${d} → hauteur = ${d} · sin ${a}° ${e} <b>${r}</b> m.` },
    { q: (d, a) => `Un cerf-volant est retenu par un fil de ${d} m qui forme un angle de ${a}° avec le sol. À quelle hauteur se trouve le cerf-volant, en mètres? (Arrondir au centième.)`,
      s: (d, a, r, e) => `sin ${a}° = hauteur / ${d} → hauteur = ${d} · sin ${a}° ${e} <b>${r}</b> m.` },
    { q: (d, al, be) => `D’un point, on voit le sommet d’une tour sous un angle d’élévation de ${al}°. Après s’être rapproché de ${d} m, on le voit sous un angle de ${be}°. Quelle est la hauteur de la tour, en mètres? (Arrondir au centième.)`,
      s: (d, al, be, ta, tb, x, h) => `Soit x la distance du second point au pied de la tour. De près, h = x · tan ${be}°; de loin, h = (x + ${d}) · tan ${al}°. Ces deux expressions sont égales: x · tan ${be}° = (x + ${d}) · tan ${al}°, donc x(tan ${be}° − tan ${al}°) = ${d} · tan ${al}° et x ≈ ${d} · ${ta} / (${tb} − ${ta}) ≈ ${x} m. Donc h = x · tan ${be}° ≈ <b>${h}</b> m.` },
    { q: (d, al, be) => `Deux observateurs, A et B, situés à ${d} m l’un de l’autre sur la côte, voient un bateau C sous les angles $\\widehat{CAB}$ = ${al}° et $\\widehat{CBA}$ = ${be}°. À quelle distance de l’observateur A se trouve le bateau, en mètres? (Arrondir au centième.)`,
      s: (d, al, be, C, r, e) => `L’angle au sommet C mesure 180° − ${al}° − ${be}° = ${C}°. Loi des sinus: AC / sin B = AB / sin C, donc AC = ${d} · sin ${be}° / sin ${C}° ${e} <b>${r}</b> m.` },
  ],
  tr_rad_q: d => `Exprimer <b>${d}°</b> en radians (en fonction de π).`,
  tr_rad_s: (d, r) => `180° = π rad, donc ${d}° = ${d} · π/180 = <b>${r}</b> rad.`,
  tr_deg_q: r => `Exprimer <b>${r} rad</b> en degrés.`,
  tr_deg_s: (r, d) => `π rad = 180°: ${r} · 180°/π = <b>${d}°</b>.`,
  tr_hint_pi: "Écrire avec pi. Exemple: 2pi/3",
  tr_round: " Arrondir au centième.",
  tr_deg_s2: (r, d) => `π rad = 180°, donc 1 rad = 180°/π ≈ 57,3°. Ainsi ${r} rad = ${r} · 180°/π ≈ <b>${d}°</b>.`,
  tr_rad_q2: g => `Exprimer <b>${g}°</b> en radians, en écriture décimale (arrondir au centième).`,
  tr_rad_s2: (g, r) => `180° = π rad, donc ${g}° = ${g} · π/180 ≈ <b>${r}</b> rad.`,
  tr_tri_q: (data, ask) => `Dans un triangle ABC, ${data}. Calculer ${ask} (arrondir au centième).`,
  tr_area_d: (a, b, C) => `a = ${a}, b = ${b} et l’angle qu’ils forment mesure Ĉ = ${C}°`,
  tr_area_w: "son aire",
  tr_area_s: (eq, r, e) => `Aire = ½ · a · b · sin Ĉ = ${eq} ${e} <b>${r}</b>.`,
  tr_area_obt: (C, E) => `L’angle est obtus: on utilise le sinus de son supplémentaire, qui a la même valeur, sin ${C}° = sin(180° − ${C}°) = sin ${E}°. `,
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
