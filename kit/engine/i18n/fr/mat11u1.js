/* WikiAula — textes de gen/mat11u1.js (Mathématiques, 1re · unité 1 : nombres réels), en français de France.
   Créé par le G de 2de (2026-11-25) avec les seules clés de m11.re.absoluto, m11.re.log,
   m11.re.logprop et m11.re.logecuacion, que citent les leçons de 2de. Complété par le G de 1re (2026-12-10) : toutes les clés de es/mat11u1.js
   (consignes à l’infinitif, comme au lycée).
   S.m11.nota (ci-dessous) est commun à tous les fichiers m11 : notation que le code des générateurs écrit lui-même
   (gen/mat11u1.js et gen/mat11u3.js : ivl ; gen/mat11u8.js : m11.fu.dominio) → ]a ; b], ℝ \ {a ; b}.
   Typographie : même enveloppement que i18n/fr/mat10.js (espaces fines, insécables, 1 000, « × »). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  nota: {
    iv: (l, lc, r, rc) => `${lc ? "[" : "]"}${l}; ${r}${rc ? "]" : "["}`,
    rm: (...v) => `ℝ \\ {${v.join("; ")}}`,
    // Ajouté par le G de 1re (2026-12-10) : couples et points (x ; y), listes de nombres, intervalles « ouverts »
    // (distracteur de gen/mat11u3.js).
    pt: (x, y) => `(${x}; ${y})`,
    sep: " ; ",   // espace fine insécable avant « ; »
    open: s => s.replace(/[\[\]]([^\[\]]+?)[\[\]]/g, "]$1["),
  },
  // ── Ajouté par le G de 1re (2026-12-10) ──
  int_q: d => `Quel intervalle correspond à <b>${d}</b>?`,
  int_s: (r, why) => `${why} C’est l’intervalle <b>${r}</b>.`,
  iv_t: {
    ext: (v, inc) => `${v} ${inc ? "est inclus: crochet fermé." : "est exclu: crochet ouvert."}`,
    inf: "De l’autre côté, il n’y a pas de borne: en l’infini, le crochet est toujours ouvert.",
    q1: (a, b, op) => `On donne A = ${a} et B = ${b}. Déterminer <b>A ${op} B</b>.`,
    s1: (lo, loI, hi, hiI, ok) => `La partie commune commence à la plus grande des bornes de gauche, ${lo}, ${loI ? "qui appartient aux deux intervalles (crochet fermé)" : "qui n’appartient pas à l’un des deux (crochet ouvert)"}, et finit à la plus petite des bornes de droite, ${hi}, ${hiI ? "qui appartient aux deux intervalles (crochet fermé)" : "qui n’appartient pas à l’un des deux (crochet ouvert)"}. On peut les représenter l’un au-dessus de l’autre pour vérifier: <b>${ok}</b>.`,
    s1v: (X, e, s) => `${X} se termine en ${e} et l’autre commence en ${s}: ils n’ont aucun nombre en commun. L’intersection est l’<b>ensemble vide, ∅</b>.`,
    s2: (L, LI, U, UI, ok) => `Les deux intervalles se chevauchent, donc la réunion est un seul intervalle, sans trou. Elle commence à la plus petite des bornes de gauche, ${L}, ${LI ? "qui est incluse (crochet fermé)" : "qui est exclue (crochet ouvert)"}, et finit à la plus grande des bornes de droite, ${U}, ${UI ? "qui est incluse (crochet fermé)" : "qui est exclue (crochet ouvert)"}: <b>${ok}</b>.`,
    E: "E",
    q3: e => `Écrire sous la forme d’un intervalle (ou d’une réunion d’intervalles) le voisinage <b>${e}</b>.`,
    s3: (c, r, lo, hi, ok) => `Ce sont les nombres situés à moins de ${r} de ${c}, bornes exclues: de ${c} − ${r} = ${lo} à ${c} + ${r} = ${hi}. Résultat: <b>${ok}</b>.`,
    s3r: (c, r, lo, hi, ok) => `Le voisinage épointé, c’est le voisinage E(${c}; ${r}) = ]${lo}; ${hi}[ privé de son centre: on enlève ${c}, ce qui coupe l’intervalle en deux morceaux. Résultat: <b>${ok}</b>.`,
  },
  ia_t: {
    q: e => `Résoudre: <b>${e}</b>`,
    none: r => `Une valeur absolue n’est jamais négative, donc elle ne peut pas être inférieure à ${r}: il n’y a aucune solution. Résultat: <b>∅</b>.`,
    all: r => `Une valeur absolue n’est jamais négative, donc elle est toujours supérieure à ${r}: tous les nombres réels conviennent. Résultat: <b>]−∞; +∞[</b>.`,
    minus: b => `On soustrait ${b}`, plus: b => `On ajoute ${b}`, es: "c’est-à-dire",
    slt: (A, op, r, mid, sub, m, negm, after, ok) => `|${A}| ${op} ${r} équivaut à −${r} ${op} ${A} ${op} ${r}. ${sub} aux trois membres: ${mid}. On divise par ${m}${negm ? ", qui est négatif, donc les inégalités changent de sens" : ""}: ${after}. Résultat: <b>${ok}</b>.`,
    sgt: (A, op, oL, r, p1, p2, negm, ok) => `|${A}| ${op} ${r} se sépare en deux: ${A} ${oL} −${r} ou ${A} ${op} ${r}. Première inéquation: ${p1}. Seconde: ${p2}${negm ? " (en divisant par un nombre négatif, on change le sens de l’inégalité)" : ""}. Résultat: <b>${ok}</b>.`,
  },
  rad_q: (e, cube) => `Sortir du radical tous les facteurs possibles et écrire le nombre sous la forme ${cube ? "a∛b" : "a√b"}, avec b le plus petit possible: <b>${e}</b>`,
  rad_f: ["a (devant le radical)", "b (sous le radical)"],
  rad_s: (r, n, fs, grp, cube, out, a, ins, b) => `On décompose ${n} = ${fs}${grp ? " = " + grp : ""}. Pour chaque groupe de ${cube ? "trois" : "deux"} facteurs égaux, un facteur sort du radical: devant, il reste ${out}${out === String(a) ? "" : " = " + a} et dessous, ${ins}${ins === String(b) ? "" : " = " + b}. Donc ${r}${n} = <b>${a}${r}${b}</b>.`,
  radsum_q: e => `Calculer et écrire le résultat comme un multiple d’un radical: <b>${e}</b>`,
  radsum_f: (r) => [`Coefficient de √${r}`],
  radsum_s: (ext, sub, sum, k, res) => `On sort les facteurs des radicaux: ${ext}. On remplace: ${sub}. Ce sont des radicaux semblables, donc on additionne les coefficients: ${sum} = ${k}. Résultat: <b>${res}</b>.`,
  racio_q: e => `Écrire sans radical au dénominateur: <b>${e}</b>`,
  racio_s: [
    (b, st, g, r) => `On multiplie le numérateur et le dénominateur par √${b}: ${st}${g ? ` = <b>${r}</b> (en simplifiant par ${g})` : ""}.${g ? "" : ` Résultat: <b>${r}</b>.`}`,
    (conj, st, d, r) => `Le dénominateur est une somme de deux termes: on multiplie le numérateur et le dénominateur par l’expression conjuguée, ${conj}. Ainsi, ${st}${d === 1 ? ` = <b>${r}</b>.` : d === -1 ? `. Diviser par −1 revient à changer le signe: <b>${r}</b>.` : d < 0 ? `. Comme le dénominateur est négatif, on fait passer le signe au numérateur: <b>${r}</b>.` : `. Résultat: <b>${r}</b>.`}`,
  ],
  lf_t: {
    s0: (b, p, m, a, n, r) => `${b} = ${p}${m === 1 ? "" : "<sup>" + m + "</sup>"} et ${a} = ${p}${n}. On cherche l’exposant y tel que (${p}<sup>${m}</sup>)<sup>y</sup> = ${p}${n}: ${m}y = ${n.replace("⁻", "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))}, donc y = <b>${r}</b>.`,
    s1: (p, a, n, nn, r) => `1/${p} = ${p}⁻¹ et ${a} = ${p}${n}. On cherche y tel que (${p}⁻¹)<sup>y</sup> = ${p}<sup>−y</sup> = ${p}${n}: −y = ${nn < 0 ? "−" + -nn : nn}, donc y = <b>${r}</b>.`,
    s2: (rad, x, n, p, e, inv, r, nm) => `On écrit la racine sous forme de puissance: ${rad} = ${x === String(p) ? "" : `${x}<sup>1/${n}</sup> = `}${p}<sup>${e}</sup>${inv ? `, et comme elle est au dénominateur, 1/${rad} = ${p}<sup>−${e}</sup>` : ""}. Le logarithme est l’exposant: ${nm} = <b>${r}</b>.`,
    s3: (a, pw, r) => `ln est le logarithme népérien, de base e. ${a === pw ? `${a} est déjà une puissance de e.` : `On écrit ${a} comme une puissance de e: ${a} = ${pw}.`} Le logarithme est l’exposant: <b>${r}</b>.`,
  },
  xl_t: {
    q0: e => `Résoudre l’équation <b>${e}</b> (arrondir au centième).`,
    s0: (a, b, lhs, xe, lb, la, v, end) => `${b} n’est pas une puissance exacte de ${a}: on prend le logarithme des deux membres et on fait « descendre » l’exposant. ${lhs} · log ${a} = log ${b}, donc ${xe} = log ${b} / log ${a} ≈ ${lb} / ${la} ≈ ${v}.${end ? " On isole x: " + end + "." : ""} Solution: <b>x ≈ ${end ? end.split(" = ").pop() : v}</b>.`,
    s1: (n, nm, N, st, o, x) => `Il y a un nombre seul: on l’écrit comme un logarithme, ${n} = ${nm} ${N}. On regroupe les logarithmes avec la propriété du produit: ${st}. Avec x = −${o}, on aurait ${nm}(−${o}), qui n’existe pas: on l’élimine. Solution: <b>x = ${x}</b>.`,
    s2: (a, b, ab, x, p1, p2) => `On écrit 1 = log 10 et on regroupe avec la propriété du quotient: log[(x + ${a})/(x − ${b})] = log 10 → (x + ${a})/(x − ${b}) = 10 → x + ${a} = 10x − ${10 * b} → 9x = ${ab} → x = ${x}. On vérifie: x + ${a} = ${p1} et x − ${b} = ${p2} sont positifs, donc la valeur convient. Solution: <b>x = ${x}</b>.`,
    q3: (e1, e2) => `Résoudre le système: <b>${e1}</b>; <b>${e2}</b>`,
    s3: (n, N, d, y, x) => `La première équation s’écrit log(xy) = ${n} = log ${N}, donc xy = ${N}. D’après la seconde, x = y + ${d}. On remplace: (y + ${d}) · y = ${N} → y² + ${d}y − ${N} = 0 → y = ${y} ou y = −${x}. Pour y négatif, log y n’existe pas, donc y = ${y} et x = ${y} + ${d} = ${x}. Solution: <b>x = ${x} et y = ${y}</b>.`,
    s3b: (s, y, x) => `La première équation s’écrit log(x/y) = 1 = log 10, donc x/y = 10 et x = 10y. On remplace dans la seconde: 10y + y = ${s} → 11y = ${s} → y = ${y}, et x = 10 · ${y} = ${x}. Les deux sont positifs: la solution convient. Solution: <b>x = ${x} et y = ${y}</b>.`,
  },
  ix_t: {
    q0: e => `Écrire sous la forme d’un seul radical: <b>${e}</b>`,
    s0: (n1, n2, L, r1, r2, res) => `Les radicandes sont différents: il faut d’abord réduire au même indice, le PPCM de ${n1} et ${n2}, qui est ${L}. On multiplie l’indice et l’exposant par le même nombre: ${[r1, r2].filter(r => { const [u, v] = r.split(" = "); return u !== v; }).join(" et ")}. Avec le même indice, on multiplie les radicandes: ${res}.`,
    q1: e => `Simplifier l’indice du radical <b>${e}</b>.`,
    s1: (rad, x, pw, e, e2, r) => `On écrit sous forme de puissance: ${x} = ${pw}, donc ${rad} = ${pw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/, "")}<sup>${e}</sup>. On simplifie la fraction de l’exposant: ${e} = ${e2}. On revient à un radical: <b>${r}</b>.`,
    q2: (p, e) => `Écrire comme une puissance de ${p} et donner l’exposant: <b>${e}</b>`,
    s2: (each, sum, com, raw, r, p) => `On écrit chaque radical sous forme de puissance: ${each}. Pour un produit, on additionne les exposants; pour un quotient, on les soustrait: ${sum} = ${com}${raw ? " = " + raw : ""} = ${r}. Résultat: <b>${p}<sup>${r}</sup></b>, donc l’exposant est <b>${r}</b>.`,
  },
  abs_q: e => `Résoudre: <b>${e}</b>`,
  abs_hint: "Écrire les deux solutions séparées par un point-virgule, de la plus petite à la plus grande.",
  abs_sols: (a, b) => ` Solutions: <b>${a}; ${b}</b>.`,
  abs_eq_s: (sa, a, r, x1, x2) => `|${sa}| = ${r} signifie que x est à la distance ${r} de ${a}: x = ${x1} ou x = ${x2}.`,
  abs_in_s: (sa, a, r, lo, hi, res, lt, eq) => lt
    ? `|${sa}| ${eq ? "≤" : "&lt;"} ${r}: ce sont les points situés à ${eq ? `${r} ou moins` : `moins de ${r}`} de ${a}, c’est-à-dire ${lo} ${eq ? "≤" : "&lt;"} x ${eq ? "≤" : "&lt;"} ${hi}${eq ? " (bornes incluses: crochets fermés)" : ""}: <b>${res}</b>.`
    : `|${sa}| ${eq ? "≥" : "&gt;"} ${r}: ce sont les points situés à ${eq ? `${r} ou plus` : `plus de ${r}`} de ${a}, c’est-à-dire x ${eq ? "≤" : "&lt;"} ${lo} ou x ${eq ? "≥" : "&gt;"} ${hi}${eq ? " (bornes incluses: crochets fermés)" : ""}: <b>${res}</b>.`,
  log_q: e => `Calculer: <b>${e}</b>`,
  log_s: (b, x, r) => `Le logarithme est l’exposant: ${b}<sup>${r}</sup> = ${x}, donc le résultat est <b>${r}</b>.`,
  logp_d: "log 2 ≈ 0,301 et log 3 ≈ 0,477",
  logp_q: (e, vals) => `Sachant que ${vals}, calculer <b>${e}</b> (arrondir au millième).`,
  logp_s: (dec, sub, r) => `On décompose avec les propriétés des logarithmes et on remplace: ${dec} ≈ ${String(sub).replace(/(\d) : (\d)/g, "$1 ÷ $2")}${/=/.test(sub) ? " ≈ " : " = "}<b>${r}</b>.`,
  logeq_q: e => `Résoudre l’équation: <b>${e}</b>`,
  logeq_s: s => `${s}`,
  logeq_def: (p, x) => `Par définition du logarithme, x = ${p} = <b>${x}</b>.`,
  logeq_exp: (e, r) => `${e}. Les exposants sont donc égaux: ${r}.`,
  logeq_or: (a, b) => `${a} ou ${b}`,
  logeq_disc: (st, o, x) => `${st}. Avec x = −${o}, on aurait log(−${o}), qui n’existe pas (le logarithme n’est défini que pour les nombres strictement positifs): on l’élimine. Solution: <b>x = ${x}</b>.`,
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
