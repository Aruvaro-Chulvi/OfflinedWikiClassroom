/* WikiAula — textes de gen/mat11u3.js (Mathématiques, 1re · unité 3 : algèbre), en français de France.
   Créé par le G de 3e (2026-11-25) avec les seules clés de m11.al.racional, que cite la leçon de 3e
   u5-ecuaciones/fracciones-algebraicas. Complété par le G de 1re (2026-12-10) : toutes les clés de es/mat11u3.js (consignes à l’infinitif, comme au lycée). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  ec_q: e => `Résoudre : <b>${String(e).replace(/ · /g, " × ")}</b>`,   // G de 1re : « 3 · 2ˣ » (m11.al.exponencial) → « 3 × 2ˣ »
  rac_s: (steps, x) => `On multiplie les deux membres par le dénominateur (qui ne peut pas être nul) : ${steps} → <b>x = ${x}</b>, qui n’annule pas le dénominateur.`,
});
// Ajouté par le G de 2de (2026-11-25) : clés de m11.al.irracional, m11.al.inec1 et m11.al.inecracional, que citent
// les leçons de 2de. Sans enveloppement typographique : espaces fines ( ) écrites à la main ; les intervalles
// arrivent déjà à la française (S.m11.nota, dans fr/mat11u1.js).
const sl11 = s => String(s).replace(/(\d), (?=[−\d])/g, "$1 ; ");   // 2, 5 → 2 ; 5
Object.assign(S, {
  ec_hint_set: "Écrire toutes les solutions séparées par des points-virgules. Exemple : −2 ; 3",
  irr_s: (steps, checks, ok) => `Le radical est déjà isolé : on élève les deux membres au carré : ${ouX(sl11(steps))}. On vérifie en remplaçant dans l’équation de départ (en élevant au carré, des solutions parasites peuvent apparaître) : ${checks.replace(/ ?; /g, " ; ")}. Solution : ${sl11(ok)}.`,
  irr_chk: (x, lhs, rhs, ok) => `x = ${x} : ${lhs === null ? "on obtient la racine d’un nombre négatif ✗" : `${lhs} et l’autre membre vaut ${rhs} ${ok ? "✓" : "✗"}`}`,
  in_q: e => `Résoudre l’inéquation : <b>${e}</b>`,
  in1_s: (steps, r) => `${steps} : <b>${r}</b>.`,
  in1_flip: " (en divisant par un nombre négatif, on change le sens de l’inégalité)",
  inr_s: (a, b, r, closedA, lo, hi, pos, rel) => `Le numérateur et le dénominateur s’annulent en ${a} et en ${b}. Tableau de signes : sur ]−∞ ; ${lo}[, les deux facteurs sont négatifs (quotient +) ; entre ${lo} et ${hi}, l’un est positif et l’autre négatif (quotient −) ; sur ]${hi} ; +∞[, les deux sont positifs (quotient +). On cherche ${rel} 0 : ${pos ? "à l’extérieur" : "entre les deux"}. ${b} n’est jamais inclus (c’est une valeur interdite)${closedA ? `, mais ${a} l’est, car la fraction y vaut 0` : ""}. Solution : <b>${r}</b>.`,
});
// Ajouté par le G de 1re (2026-12-10) : le reste du fichier (consignes à l’infinitif, solutions avec « on »).
// Les listes de nombres, couples (x ; y) et intervalles viennent de S.m11.nota ; Gauss avec E₁, E₂, E₃ (comme A)
// (fr/mat11u1.js). Ce bloc-ci a l’enveloppement typographique de i18n/fr/mat10.js.
const ouX = s => String(s).replace(/x = (−?\d+(?: ; −?\d+)+)/g, (m, l) => l.split(" ; ").map(v => "x = " + v).join(" ou "));   // x = 3 ; 6 → x = 3 ou x = 6
const T = {
  bic_s: (eq, t1, t2, neg, a, sols) => `On pose t = x²: ${eq} → t = ${t1 < 0 ? "−" + -t1 : t1} ou t = ${t2}. On revient à x, avec x = ±√t: ${neg < 0 ? `t = −${-neg} ne donne pas de solution (x² ne peut pas être négatif); t = ${a * a} donne x = ±${a}` : `t = ${t2} donne x = ±${Math.sqrt(t2)}; t = ${t1} donne ${t1 ? `x = ±${Math.sqrt(t1)}` : "x = 0"}`}. Solutions: <b>${sols}</b>.`,
  ef_t: {
    s0: (den, a, st, xs, bad, good) => `On multiplie les deux membres par ${den} (qui ne peut pas être nul, donc x ≠ ${a}): ${st} → x ∈ {${xs}}. Mais x = ${bad} annule le dénominateur (on diviserait par 0): c’est une valeur interdite, on l’élimine. Solution: <b>x = ${good}</b>.`,
    q1: " Quelle est sa solution?",
    none: "Elle n’a pas de solution",
    s1: (den, st, a) => `On multiplie par ${den} (avec x ≠ ${a}): ${st}. Mais x = ${a} annule le dénominateur: c’est une valeur interdite. L’équation <b>n’a pas de solution</b>.`,
    s2: (iso, st, chk, ok) => `On isole d’abord le radical: ${iso}. On élève au carré: ${ouX(st)}. On vérifie en remplaçant (l’élévation au carré peut faire apparaître des solutions parasites): ${chk}. Solution: <b>${ouX("x = " + ok)}</b>.`,
    s3: (iso, sq1, iso2, sq2, chk, ok) => `Il y a deux radicaux: on en isole un, ${iso}, et on élève au carré (le second membre est le carré d’une somme): ${sq1}. On isole le radical restant: ${iso2}. On élève encore au carré: ${ouX(sq2)}. On vérifie en remplaçant dans l’équation de départ (pour éliminer les solutions parasites): ${chk}. Solution: <b>${ouX("x = " + ok)}</b>.`,
  },
  exp_s: (k, eq, t1, t2, te, sols) => `Comme ${k}<sup>2x</sup> = (${k}<sup>x</sup>)², on pose t = ${k}<sup>x</sup>: ${eq} → t = ${t1 < 0 ? "−" + -t1 : t1} ou t = ${t2}. Donc ${te.map(([t, e]) => e === null ? `${k}<sup>x</sup> = −${-t} n’a pas de solution (une puissance de base positive n’est jamais négative)` : `${k}<sup>x</sup> = ${t} (x = ${e})`).join(" ou ")}: <b>${sols}</b>.`,
  sis_q: e => `Résoudre le système. Il a deux couples solutions (x₁; y₁) et (x₂; y₂): écrire d’abord celui dont l’abscisse x est la plus petite. ${e}`,
  sis_f: ["x₁", "y₁", "x₂", "y₂"],
  sis_and: " et ",
  sis_s: (y, sub, quad, xs, ys, pairs) => `D’après la première équation, y = ${y}. On remplace dans la seconde: ${sub} → ${quad} → x ∈ {${xs}}. Chaque x a son y: ${ys}. Les couples solutions sont <b>${pairs}</b>.`,
  sis_cr: (y, r2, q2, q1, ys, pairs) => `On isole y dans l’équation de la droite: y = ${y}. On remplace dans celle du cercle: x² + (${y})² = ${r2} → ${q2} → (en divisant par 2) ${q1}. Chaque x a son y: ${ys}. Ce sont les deux points d’intersection de la droite et du cercle: <b>${pairs}</b>.`,
  in2_t: {
    s: (poly, fac, r1, r2, a, inside, rel, strict, ok) => `On factorise: ${poly} = ${fac}, de racines ${r1} et ${r2}. Comme a = ${a < 0 ? "−" + -a : a} ${a > 0 ? "&gt; 0, la parabole est tournée vers le haut: le trinôme est négatif entre les racines et positif à l’extérieur" : "&lt; 0, la parabole est tournée vers le bas: le trinôme est positif entre les racines et négatif à l’extérieur"}. On cherche ${rel} 0: ${inside ? "entre les racines" : "à l’extérieur des racines"}${strict ? "" : ", racines comprises (crochets fermés)"}. Solution: <b>${ok}</b>.`,
    sa: (c, less, ok) => `x² n’est jamais négatif, donc x² + ${c} ≥ ${c} &gt; 0 pour tout x (la parabole ne coupe pas l’axe des abscisses et reste au-dessus). ${less ? "L’inégalité n’est jamais vérifiée" : "L’inégalité est toujours vérifiée"}: <b>${ok}</b>.`,
    sb: (poly, sq, r, rel, ok) => `${poly} = ${sq}, un carré: il n’est jamais négatif et ne s’annule qu’en x = ${r} (racine double). On cherche ${rel} 0: <b>${ok}</b>.`,
  },
  ip_t: {
    fz: (e, f1, f2) => `On factorise par x, puis on factorise le trinôme: ${e} = ${f1} = ${f2}. `,
    s0: (how, pts, tram, rel, ok) => `${how}Les facteurs s’annulent en ${pts}. Tableau de signes (avec une valeur test dans chaque intervalle): ${tram}. On cherche ${rel} 0: <b>${ok}</b>.`,
    s1: (m, den, red, z, b, tram, rel, ok) => `On ne peut pas multiplier par ${den}, car on ne connaît pas son signe. On fait passer ${m} dans l’autre membre et on réduit au même dénominateur: ${red} ${rel} 0. Valeurs remarquables: ${z} (annule le numérateur) et ${b} (annule le dénominateur: valeur interdite, jamais incluse). Tableau de signes: ${tram}. Solution: <b>${ok}</b>.`,
    q2: e => `Une entreprise réalise un bénéfice B(x) = ${e} milliers d’euros quand elle fabrique x milliers de pièces. Pour quelles valeurs de x réalise-t-elle un bénéfice (B(x) &gt; 0)?`,
    s2: (e, r1, r2, ok, n1, n2) => `Racines de ${e} = 0: x = ${r1} et x = ${r2}. Comme a = −1 &lt; 0, la parabole est tournée vers le bas: le trinôme est positif <b>entre</b> les racines. L’entreprise réalise un bénéfice si elle fabrique entre ${n1} et ${n2} pièces: <b>${ok}</b>.`,
    q3: (e1, e2) => `Résoudre le système d’inéquations: <b>${e1}</b>; <b>${e2}</b>`,
    s3: (e1, s1, e2, s2, frac, ok) => `On résout chaque inéquation séparément. ${e1}: la parabole est négative entre ses racines, ${s1}. ${e2}: ${frac ? "une fraction de numérateur positif est positive si son dénominateur l’est, donc " : ""}${s2}. La solution du système est l’intersection (les x qui vérifient les deux inéquations): <b>${ok}</b>.`,
  },
  ga_q: e => `Résoudre le système par la méthode du pivot de Gauss:${e}`,
  ga_f: ["x", "y", "z"],
  ga_s: (ops, tri, back, x, y, z) => `On fait apparaître des zéros sous la diagonale. ${ops}. Le système est maintenant échelonné:${tri} On remonte de bas en haut. Dans E<sub>3</sub>: ${back[0]}. Dans E<sub>2</sub>, avec cette valeur de z: ${back[1]}. Dans E<sub>1</sub>: ${back[2]}. Solution: <b>(x; y; z) = (${x}; ${y}; ${z})</b>.`,
  ga_tipo_q2: e => `Échelonner le système, puis donner sa nature (observer la troisième équation):${e}`,
  ga_tipo_s2: (last, k) => `Pour x, y et z, les coefficients de la troisième équation sont la somme de ceux des deux autres. L’opération E₃ − E₁ − E₂ donne ${last}: ${k === 1 ? "une équation toujours vraie, qui n’apporte rien; il reste deux équations pour trois inconnues: le système admet <b>une infinité de solutions</b>" : "une égalité impossible: le système n’a <b>aucune solution</b> (il est incompatible)"}.`,
  ga_tipo_q: e => `Après application de la méthode de Gauss, un système s’écrit ainsi. Quelle est sa nature?${e}`,
  ga_tipos: ["Une unique solution", "Une infinité de solutions", "Aucune solution (système incompatible)"],
  ga_tipo_s: [
    "La dernière équation donne une valeur précise de z, puis on en déduit les autres inconnues: <b>une seule solution</b>.",
    "La dernière équation est 0 = 0: il reste une inconnue libre, il y a <b>une infinité de solutions</b>.",
    "La dernière équation est 0 = k avec k ≠ 0, ce qui est impossible: le système n’a <b>aucune solution</b>.",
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
