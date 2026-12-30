/* WikiAula — textes de gen/mat9.js (Mathématiques, 3e), en français de France.
   Traduit en entier par le G de 4e (2026-11-25), car la 4e cite m9.mov.traslacion, m9.mov.giro et m9.mov.simetria
   (`u8-semejanza/movimientos`) ; le reste sert à la 3e, dont l’équipe pourra revoir les choix (notés dans
   traduccion/fr/incidencias_mat8_G.md) : suites u<sub>n</sub> de raison r (arithmétique) ou q (géométrique), méthode
   de Horner (pas Ruffini), y = ax + b, ensemble de définition / ensemble des images, effectifs n<sub>i</sub>, jeu de
   52 cartes, pile/face. Coordonnées, couples, intervalles, classes et listes de décimaux avec « ; ».
   Typographie : l’enveloppement final (comme i18n/fr/mat8.js) met l’espace fine insécable avant ; : ! ? et %,
   l’espace insécable dans « » et avant les unités, groupe les entiers de 4 chiffres et plus (1 000) et remplace par
   « × » le « · » que le code des générateurs écrit. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m9 = G.m9 || {};
const zf = (x, k) => { const [e, d = ""] = String(x).split(","); return `${e},${d.padEnd(k, "0")}`; };   // 1,3 → 1,30 (k decimales)
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const PL = ["au dixième", "au centième"];
// Consignes des m9.* que citent aussi les leçons du lycée (glossaire §0) : impératif en 3e, infinitif quand la page
// appartient à un cours du lycée (body data-course = mat10, mat11, mat12). Ailleurs (tests, pages sans cours) : impératif.
const LYC = () => { try { return /^mat1[0-2]$/.test((document.body && document.body.dataset && document.body.dataset.course) || ""); } catch (e) { return false; } };
const V = (imp, inf) => LYC() ? inf : imp;
const P_ = s => String(s).startsWith("−") ? `(${s})` : String(s);   // négatifs entre parenthèses
const BY = b => b === "1" ? "y" : b === "−1" ? "−y" : b + "y";   // 3y, −y, y
const TY = b => b.startsWith("−") ? " − " + BY(b.slice(1)) : " + " + BY(b);   // + 3y, − y
const WA_LIN = (p, q) => window.WA.MATH.lin(p, q, "n");   // 3n + 1, −2n, n − 4
const cp = s => String(s).replace(/\(([^()]*)\)/g, (m, a) => "(" + a.split(", ").join("; ") + ")");   // (2, −3) → (2 ; −3)
const sl = s => String(s).split(", ").join("; ");   // liste de décimaux ou de solutions : 4,5 ; 6 ; 7,5
const lc = s => s[0].toLowerCase() + s.slice(1);
const art = s => s.replace(/^(un|une) /, "");   // « un cœur » → « cœur » (dans P(…))
const sTxt = (n, w) => `${n} ${w}${n > 1 ? "s" : ""}`;
const plF = f => f.replace(/^(\S+)/, "$1s").replace(/ régulier$/, " réguliers").replace(/ équilatéral$/, " équilatéraux");   // triangles équilatéraux
const du_ = f => (/^[aeiouéèh]/.test(f) ? "de l’" : "du ") + f;   // du carré, de l’hexagone
// fraction finale : « a/b = simplifiée », ou seulement « a/b » si elle est déjà irréductible
const fin = (raw, v) => String(v).replace(/<[^>]+>/g, "") === raw ? `<b>${raw}</b>` : `${raw} = <b>${v}</b>`;
const T = {
  and: " et ",
  next: "Terme suivant",
  O: "O",
  set_hint: "Écris les solutions séparées par des points-virgules, par exemple: 2; −3",
  pol_hint: "Écris les polynômes avec x et ^, par exemple: 2x^2 − 3x + 1",
  // champs des suites (gen/mat9.js : S.m9.lb_*), notation française u<sub>n</sub>, raison r ou q
  lb_d: "r",
  lb_a1: "u₁",
  lb_r: "q",
  // intervalles (m9.fn.estudio) et classes (m9.es.agrupados) à la française
  iv: (a, b, o) => o ? `]${a}; ${b}[` : `[${a}; ${b}]`,
  cls: (a, b, last) => `[${a}; ${b}${last ? "]" : "["}`,

  // ── Approximations, erreurs ──
  er_q: (x, k) => `${V("Arrondis", "Arrondir")} <b>${x}</b> ${PL[k - 1]} et ${V("calcule", "calculer")} l’erreur absolue commise.`,
  er_f: ["Valeur arrondie", "Erreur absolue"],
  er_s: (x, a, e) => `En arrondissant, ${x} ≈ <b>${a}</b>. Erreur absolue = |valeur exacte − valeur approchée| = |${x} − ${a}| = <b>${e}</b>.`,
  err_q: (r, m) => `Une pièce mesure en réalité ${r} mm, mais une mesure donne ${m} mm. Quelle est l’erreur relative, en pourcentage? (Deux décimales.)`,
  err_s: (r, m, e, p, q, ex) => `Erreur absolue: |${r} − ${m}| = ${e} mm. Erreur relative: ${e}/${r} ${ex ? "=" : "≈"} ${q}; en pourcentage, ${q} × 100 = <b>${p} %</b>.`,
  ct_q: (x, k, u) => `Une mesure a été arrondie ${PL[k - 1]}: <b>${zf(x, k)} ${u}</b>. Quel est le majorant de l’erreur absolue? Et celui de l’erreur relative, en pourcentage? (Une décimale.)`,
  ct_u: ["m", "kg", "L", "s", "cm"],
  ct_f: ["Majorant de l’erreur absolue", "Majorant de l’erreur relative (%)"],
  ct_s: (k, c, x, q, p, u, e1, e2) => `En arrondissant ${PL[k - 1]}, l’erreur est au plus la moitié d’un ${["dixième", "centième"][k - 1]}: <b>${c} ${u}</b>. Majorant de l’erreur relative: ${c}/${zf(x, k)} ${e1} ${q}; en pourcentage, ${q} × 100 ${e2} <b>${p} %</b>.`,
  tr0_q: (x, k) => `${V("Donne", "Donner")} une valeur approchée de <b>${x}</b> ${PL[k - 1]}, par troncature et par arrondi.`,
  tr0_f: ["Troncature", "Arrondi"],
  tr0_s: (x, k, t, dig, up, r) => `Troncature: on supprime les chiffres en trop et on obtient <b>${t}</b>, valeur approchée par défaut (elle est inférieure à ${x}). Arrondi: le premier chiffre supprimé est un ${dig} (${dig >= 5 ? `5 ou plus), donc on ajoute une unité au dernier chiffre gardé et on obtient <b>${r}</b>, valeur approchée par excès (elle est supérieure à ${x})` : `moins de 5), donc on ne change rien et on obtient <b>${r}</b>, valeur approchée par défaut, comme la troncature`}.`,
  cs_q: s => `Combien de chiffres significatifs a le nombre <b>${s}</b>?`,
  cs_s: (s, z, list, n, mid) => `${z ? `Dans ${s}, ${z === 1 ? "le 0 du début ne compte pas: il sert seulement" : `les ${z} zéros du début ne comptent pas: ils servent seulement`} à placer la virgule. ` : ""}Tous ${z ? "les autres chiffres" : "ses chiffres"} comptent${mid ? ", y compris les zéros placés entre eux ou à la fin de la partie décimale" : ""}: ${list}. Il y a <b>${n}</b> chiffres significatifs.`,

  dt_q: f => `Sans effectuer la division, quel type d’écriture décimale donne la fraction <b>${f}</b>?`,
  dt_o: ["Écriture décimale finie", "Périodique pure", "Périodique mixte"],
  dt_s: (f, fi, k, fac, c) => `${fi ? `On simplifie d’abord: ${f} = ${fi} (en divisant par ${k}). ` : `${f} est déjà irréductible. `}Son dénominateur est ${fac}: ${["il n’a pas d’autres facteurs premiers que 2 et 5, donc l’écriture décimale est <b>finie</b>", "il n’a ni 2 ni 5, donc l’écriture est <b>périodique pure</b>", "il a un 2 ou un 5 et aussi d’autres facteurs premiers, donc l’écriture est <b>périodique mixte</b>"][c]}.${fi ? " Si tu regardes le dénominateur sans simplifier, tu te trompes." : ""}`,
  dg_q: x => `Écris le nombre <b>${x}</b> sous forme de fraction irréductible.`,
  dg_s: (x, m1, bigS, m0, smallS, den, num, big, small, k, a, f0, r) => {
    const sous = m0 === 1
      ? `La période a ${k === 1 ? "un chiffre" : "deux chiffres"}: on multiplie par ${m1}, ${m1}x = ${bigS}, et on soustrait x: ${m1}x − x = ${bigS} − ${x} = ${num}, c’est-à-dire ${den}x = ${num}.`
      : `On multiplie par ${m1} (la virgule après la première période) et par ${m0} (la virgule juste avant la période): ${m1}x = ${bigS} et ${m0}x = ${smallS}, avec la même queue infinie. On soustrait: ${m1}x − ${m0}x = ${bigS} − ${smallS} = ${num}, c’est-à-dire ${den}x = ${num}.`;
    const regle = `${k === 1 ? "un 9" : "deux 9"}${a ? ` ${k === 1 ? "suivi" : "suivis"} ${a === 1 ? "d’un 0" : "de deux 0"}` : ""}`;
    return `Par soustraction: on pose x = ${x} ${sous} Par la règle: numérateur ${big} − ${small} = ${num}; dénominateur, ${regle}: ${den}. Dans les deux cas, x = ${f0 === r ? `<b>${r}</b>, déjà irréductible` : `${f0} = <b>${r}</b>`}.`;
  },
  ir_q: x => `Le nombre <b>${x}</b> est-il rationnel ou irrationnel?`,
  ir_o: ["Rationnel", "Irrationnel"],
  ir_r: {
    cuad: (n, r) => `√${n} = ${r}, un nombre entier: il est <b>rationnel</b>.`,
    nocuad: n => `${n} n’est pas un carré parfait, donc √${n} n’est pas un nombre entier: il a une infinité de décimales sans période. Il est <b>irrationnel</b>.`,
    pi: "π = 3,14159… a une infinité de décimales sans période: il est <b>irrationnel</b>.",
    frac: "C’est un quotient de deux entiers: il est <b>rationnel</b>.",
    per: "C’est un nombre à écriture décimale périodique (0,333… = 1/3): il est <b>rationnel</b>.",
    sinper: "Il a une infinité de décimales et aucun bloc ne se répète toujours à l’identique (il y a chaque fois un zéro de plus): il est <b>irrationnel</b>.",
    cfrac: (n, d, a, b, a1, b1) => `√(${n}/${d}) = ${a}/${b}${a1 === a ? "" : ` = ${a1}/${b1}`}, une fraction: il est <b>rationnel</b>.`,
    suma: (k, t) => `√${t} est irrationnel, et la somme d’un rationnel et d’un irrationnel n’est jamais rationnelle: ${k} + √${t} est <b>irrationnel</b>.`,
    exacto: "Son écriture décimale est finie: il est <b>rationnel</b>.",
    e: "e = 2,718281… a une infinité de décimales sans période: il est <b>irrationnel</b>.",
    kpi: k => `π est irrationnel et, multiplié par un rationnel non nul, il le reste: ${k}π est <b>irrationnel</b>.`,
    cubo: (n, r) => `∛${n} = ${r}, car ${r}³ = ${n}: il est <b>rationnel</b>.`,
    nocubo: n => `${n} n’est pas un cube parfait, donc ∛${n} n’est pas un nombre entier: il est <b>irrationnel</b>.`,
    prod: (a, b, p, r) => `Attention! √${a} · √${b} = √${p} = ${r}: le produit de deux irrationnels peut être rationnel. Il est <b>rationnel</b>.`,
  },

  // ── Puissances d’exposant fractionnaire, radicaux ──
  pf_q: e => `Calcule <b>${e}</b>.`,
  pf_s: (a, m, n, b, r) => `a<sup>m/n</sup> = (<sup>n</sup>√a)<sup>m</sup>: la racine ${n === 2 ? "carrée" : "cubique"} de ${a} est ${m === 1 ? `<b>${b}</b>` : `${b}, et ${b}<sup>${m}</sup> = <b>${r}</b>`}.`,
  pf2_q: r => `Quelle puissance est égale au radical <b>${r}</b>?`,
  pf2_s: ok => `L’indice de la racine devient le dénominateur de l’exposant: <sup>n</sup>√a<sup>m</sup> = a<sup>m/n</sup>. En simplifiant: <b>${ok}</b>.`,
  po_q: e => `Écris sous la forme d’un seul radical: <b>${e}</b>`,
  po_s: (pw, base, s, s2, raw, f, ok) => `Sous forme de puissances: ${pw} = ${base}<sup>${s}</sup>. Même dénominateur: ${s2} = ${raw ? `${raw} = ` : ""}${f}. On revient au radical: ${base}<sup>${f}</sup> = <b>${ok}</b>.`,
  pn_s: (a, m, n, b, r) => `D’abord la racine: la racine ${n === 2 ? "carrée" : "cubique"} de ${a} est ${b}${m > 1 ? `; ensuite la puissance, ${b}<sup>${m}</sup> = ${r}` : ""}. L’exposant négatif donne l’inverse: <b>1/${r}</b>.`,
  ps_q: e => `Calcule <b>${e}</b> (le résultat est un nombre entier).`,
  ps_s: (div, p, r, q, k, base, v) => `Même base: on ${div ? "soustrait" : "additionne"} les exposants. ${p}/${q} ${div ? "−" : "+"} ${r}/${q} = ${div ? p - r : p + r}/${q} = ${k}, il reste donc ${base}<sup>${k}</sup> = <b>${v}</b>.`,
  re0_q: (n, a) => `Combien de solutions réelles l’équation <b>x<sup>${n}</sup> = ${a}</b> a-t-elle?`,
  re0_o: ["Aucune", "Une", "Deux"],
  re0_s: [
    (n, a) => `Indice pair et nombre négatif: aucune puissance d’exposant pair n’est négative, donc <b>il n’y a pas de solution réelle</b>.`,
    (n, a, b) => `Indice impair: il y a <b>une</b> solution, du signe du nombre: x = ${a.startsWith("−") ? "−" + b : b}, car ${a.startsWith("−") ? "(−" + b + ")" : b}<sup>${n}</sup> = ${a}.`,
    (n, a, b) => `Indice pair et nombre positif: <b>deux</b> solutions opposées, x = ${b} et x = −${b}, car ${b}<sup>${n}</sup> = ${a} et (−${b})<sup>${n}</sup> = ${a}.`,
  ],
  re1_q: r => `Simplifie le radical <b>${r}</b> et écris-le avec le plus petit indice possible. Quels sont l’indice et l’exposant sous le radical?`,
  re1_f: ["Indice", "Exposant"],
  re1_s: (r, k, r2, n, m) => `On divise l’indice et l’exposant par le même nombre, ${k}: ${r} = <b>${r2}</b>. Indice <b>${n}</b> et exposant <b>${m}</b>.`,
  re2_q: (a, b) => `Quel est le plus grand nombre, <b>${a}</b> ou <b>${b}</b>?`,
  re2_o: (a, b) => [`${a} est le plus grand`, `${b} est le plus grand`, "Ils sont égaux"],
  re2_s: (L, p, q, r1, r2, s1, s2, t1, t2, A, B, c) => `On les écrit avec le même indice, ${L} (le PPCM de ${p} et ${q}): ${[...new Set([r1, s1, t1])].join(" = ")}${p === L ? " (il a déjà cet indice)" : ""} et ${[...new Set([r2, s2, t2])].join(" = ")}${q === L ? " (il a déjà cet indice)" : ""}. ${c === 2 ? `Comme ${A} = ${B}, <b>ils sont égaux</b>.` : `Comme ${Math.max(A, B)} &gt; ${Math.min(A, B)}, le plus grand est <b>${c === 0 ? r1 : r2}</b>.`}`,
  sc_q: e => `Calcule et écris le résultat en écriture scientifique (a × 10<sup>n</sup>, avec 1 ≤ a &lt; 10): <b>${e}</b>`,
  sc_f: ["Mantisse a", "Exposant n"],
  sc_sum: (t2, t2b, m1, resta, m2b, p, s, fix) => `Pour additionner ou soustraire, il faut la même puissance de 10: on écrit tout avec ${p}: ${t2} = ${t2b}. On ${resta ? "soustrait" : "additionne"} les mantisses: (${m1} ${resta ? "−" : "+"} ${m2b}) · ${p} = ${fix ? `${s} · ${p}. On ajuste la mantisse: <b>${fix}</b>` : `<b>${s} · ${p}</b>`}.`,
  sc_pow: (m, k, mk, e, ek, fix, raw) => `On élève la mantisse à la puissance et on multiplie l’exposant: ${m}<sup>${k}</sup> = ${mk} et 10<sup>${e} · ${k}</sup> = 10<sup>${ek}</sup>. ${fix ? `On obtient ${raw}; on ajuste la mantisse: <b>${fix}</b>` : `Résultat: <b>${raw}</b>`}.`,
  sc_root: (odd, x, r2, e2, e0, r, f) => `${odd ? `L’exposant ${neg(e0)} est impair: on réécrit d’abord ${x} = ${r2} · 10<sup>${e2}</sup>. ` : ""}La racine de la mantisse, √${r2} = ${r}, et celle de la puissance, √10<sup>${e2}</sup> = 10<sup>${f}</sup> (on divise l’exposant par 2). Résultat: <b>${r} · 10<sup>${f}</sup></b>.`,
  ra_q: r => `Calcule <b>${r}</b>.`,
  ra_s: (b, n, x) => `Comme ${b.startsWith("−") ? "(" + b + ")" : b}<sup>${n}</sup> = ${x}, la racine est <b>${b}</b>.`,
  rm_q: e => `Calcule <b>${e}</b> (le résultat est un nombre entier).`,
  rm_s: (a, b, p, m, n, r) => {
    const f = [`${p}²`, ...[m, n].filter(k => k > 1).map(k => `${k}²`)];
    const ds = [...new Set([[a, m], [b, n]].filter(([, k]) => k > 1).map(([x, k]) => `${x} = ${p} · ${k}²`))].join(" et ");
    return `√a · √b = √(a · b). Inutile de multiplier: ${ds}, donc √(${a} · ${b}) = √(${f.join(" · ")}) = ${f.map(x => x.slice(0, -1)).join(" · ")} = <b>${r}</b>.`;
  },
  rd_s: (a, b, p, r) => `√a : √b = √(a : b): √(${a} : ${b}) = √${p} = <b>${r}</b>.`,
  ri_q: e => `Fais entrer le facteur sous le radical: <b>${e}</b> = √x. Combien vaut x?`,
  rx_q: (e, cube) => `Sors les facteurs du radical et écris-le sous la forme a${cube ? "<sup>3</sup>" : ""}√b, avec b le plus petit possible: <b>${e}</b>`,
  rx_f: ["a (devant)", "b (sous le radical)"],
  rx_s: (r, n, fs, grp, cube, out, a, ins, b) => `On décompose ${n} = ${fs}${grp ? " = " + grp : ""}. Pour chaque groupe de ${cube ? "trois" : "deux"} facteurs égaux, un facteur sort du radical: devant, il reste ${out}${out === String(a) ? "" : " = " + a} et dessous, ${ins}${ins === String(b) ? "" : " = " + b}. Ainsi, ${r}${n} = <b>${a}${r}${b}</b>.`,
  rs_q: e => `Calcule et écris le résultat comme un multiple d’un radical: <b>${e}</b>`,
  rs_f: b => `Coefficient de √${b}`,
  rs_s: (ext, sub, sum, k, res) => `On sort les facteurs: ${ext}. On remplace: ${sub}. Ce sont des radicaux semblables, donc on additionne les coefficients: ${sum} = ${k}. Résultat: <b>${res}</b>.`,
  ri_s: (a, b, r) => `Pour faire entrer un facteur sous le radical, on l’élève au carré: ${a}√${b} = √(${a}² · ${b}) = √<b>${r}</b>.`,

  // ── Suites (notation française : u<sub>n</sub>, raison r ou q) ──
  st_q: (f, n) => `Le terme général d’une suite est u<sub>n</sub> = ${f}. Calcule u<sub>${n}</sub>.`,
  st_s: (e, r) => `On remplace n: ${e} = <b>${r}</b>.`,
  tg_q: s => `Quel est le terme général de la suite ${s}, …?`,
  tg_s: (d, a, c, ok) => `Chaque terme vaut ${Math.abs(d)} de ${d > 0 ? "plus" : "moins"} que le précédent: la formule commence par ${WA_LIN(d, 0)}. Pour n = 1, ${WA_LIN(d, 0)} donne ${neg(d)} et on veut ${neg(a)}: ${c === 0 ? "il n’y a rien à ajouter" : c > 0 ? `il faut ajouter ${c}` : `il faut soustraire ${-c}`}. Ainsi, u<sub>n</sub> = <b>${ok}</b>.`,
  lu_q: (v, f) => `Quel rang occupe le nombre <b>${v}</b> dans la suite u<sub>n</sub> = ${f}? (S’il n’appartient pas à la suite, écris 0.)`,
  lu_s: (p, q, v, inS, n0) => `On écrit que le terme général vaut ${v}: ${WA_LIN(p, q)} = ${v}${q ? ` → ${p}n = ${v - q}` : ""} → n = ${v - q}/${p}${inS ? ` = ${n0}: c’est le terme u<sub>${n0}</sub>. Il occupe le rang <b>${n0}</b>.` : `, qui n’est pas un entier naturel: ${v} <b>n’appartient pas</b> à la suite (réponse: 0).`}`,
  sn_q: s => `Quel est le terme suivant de la suite ${s}, …?`,
  sn_s: (d, r) => `On obtient chaque terme en ${d < 0 ? "soustrayant " + Math.abs(d) : "ajoutant " + d} au précédent: le terme suivant est <b>${r}</b>.`,
  pa_q: (a1, d, n) => `Une suite arithmétique a pour premier terme u<sub>1</sub> = ${a1} et pour raison r = ${d}. Calcule u<sub>${n}</sub>.`,
  pa_s: (n, a1, n1, d, r) => `u<sub>n</sub> = u<sub>1</sub> + (n − 1) · r → u<sub>${n}</sub> = ${a1} + ${n1} · ${d.startsWith("−") ? "(" + d + ")" : d} = <b>${r}</b>.`,
  pa2_q: (i, ai, j, aj) => `Dans une suite arithmétique, u<sub>${i}</sub> = ${ai} et u<sub>${j}</sub> = ${aj}. Calcule la raison r et le premier terme u<sub>1</sub>.`,
  pa2_s: (aj, ai, k, d, a1, i, id) => `Entre les deux termes, il y a ${k} sauts: r = (${aj} − ${ai.startsWith("−") ? "(" + ai + ")" : ai}) / ${k} = <b>${d}</b>. On revient au premier terme: de u<sub>${i}</sub> à u<sub>1</sub>, il y a ${sTxt(i - 1, "saut")}, donc u<sub>1</sub> = ${ai} − ${i - 1} · ${d.startsWith("−") ? "(" + d + ")" : d} = ${ai} ${id < 0 ? "+" : "−"} ${Math.abs(id)} = <b>${a1}</b>.`,
  pg_q: (a1, r, n) => `Une suite géométrique a pour premier terme u<sub>1</sub> = ${a1} et pour raison q = ${r}. Calcule u<sub>${n}</sub>.`,
  pg_s: (n, a1, r, e, v) => `u<sub>n</sub> = u<sub>1</sub> · q<sup>n−1</sup> → u<sub>${n}</sub> = ${a1} · ${/^\d+$/.test(r) ? r : "(" + r + ")"}<sup>${e}</sup> = <b>${v}</b>.`,
  pg2_q: s => `La suite ${s}, … est une suite géométrique. Calcule sa raison q et le terme suivant.`,
  pg2_s: (b, a, r, n) => `q = ${b} : ${a.startsWith("−") ? "(" + a + ")" : a} = <b>${r}</b>. Le terme suivant est <b>${n}</b>.`,
  sa_q: (a1, d, n) => `Calcule la somme des ${n} premiers termes de la suite arithmétique de premier terme u<sub>1</sub> = ${a1} et de raison r = ${d}.`,
  sa_s: (n, an, a1, s, n1, d) => { const P = x => x.startsWith("−") ? "(" + x + ")" : x; return `D’abord, le dernier terme: u<sub>${n}</sub> = u<sub>1</sub> + (${n} − 1) · r = ${a1} + ${n1} · ${P(d)} = ${an}. Ensuite, S<sub>${n}</sub> = (u<sub>1</sub> + u<sub>${n}</sub>) · ${n} / 2 = (${a1} + ${P(an)}) · ${n} / 2 = <b>${s}</b>.`; },
  pg3_q: (i, ai, j, aj) => `Dans une suite géométrique, u<sub>${i}</sub> = ${ai} et u<sub>${j}</sub> = ${aj}. Calcule la raison q.`,
  pg3_s: (aj, ai, r3, r) => `De l’un à l’autre, il y a 3 sauts, donc on a multiplié trois fois par q: q³ = ${aj} : ${ai.startsWith("−") ? "(" + ai + ")" : ai} = ${r3}, et q = ∛${r3.startsWith("−") ? "(" + r3 + ")" : r3} = <b>${r}</b>.`,
  pp_q: [
    (V, p, n) => `On place ${V} € à ${p} % d’intérêts composés par an. Quelle somme aura-t-on au bout de ${n} ans? (À la calculatrice; arrondis au centime.)`,
    (V, p, n) => `Un téléphone de ${V} € perd chaque année ${p} % de sa valeur. Combien vaudra-t-il au bout de ${n} ans? (À la calculatrice; arrondis au centime.)`,
  ],
  pp_s: (up, p, f, V, n, fn, res, e1, e2) => `${up ? "Gagner" : "Perdre"} ${p} % chaque année, c’est multiplier par ${f}: c’est une suite géométrique de raison ${f}. Au bout de ${n} ans: ${V} · ${f}<sup>${n}</sup> ${e1} ${V} · ${fn} ${e2} <b>${res} €</b>.`,
  sp3_q: [
    (a, d, n) => `Manon économise ${a} € la première semaine, puis chaque semaine ${d} € de plus que la précédente. Combien aura-t-elle économisé en tout en ${n} semaines?`,
    (a, d, n) => `Un théâtre a ${a} fauteuils au premier rang, et chaque rang en a ${d} de plus que le précédent. S’il y a ${n} rangs, combien de fauteuils y a-t-il en tout?`,
  ],
  sp3_i: [
    (a, d) => `C’est une suite arithmétique de premier terme u<sub>1</sub> = ${a} et de raison r = ${d}: il faut additionner ses termes.`,
    (a, d) => `C’est une suite arithmétique de premier terme u<sub>1</sub> = ${a} et de raison r = ${d}: il faut additionner ses termes.`,
  ],
  si2_q: t => `Calcule la somme infinie <b>${t} + …</b> (c’est une suite géométrique).`,
  si2_s: (t1, t0, m, a1, omr, s) => `La raison est q = ${t1} : ${t0} = 1/${m}; comme |q| &lt; 1, la somme infinie existe: S = u<sub>1</sub> / (1 − q) = ${a1} / (1 − 1/${m}) = ${a1} : (${omr}) = <b>${s}</b>.`,
  sg_q: (a1, r, n) => `Calcule la somme des ${n} premiers termes de la suite géométrique de premier terme u<sub>1</sub> = ${a1} et de raison q = ${r}.`,
  sg_s: (a1, r, n, s) => `S<sub>n</sub> = u<sub>1</sub> · (q<sup>n</sup> − 1) / (q − 1) = ${a1} · (${r}<sup>${n}</sup> − 1) / ${r - 1} = <b>${s}</b>.`,

  // ── Polynômes (division euclidienne, méthode de Horner, théorème du reste, factorisation) ──
  dv_q: (p, d) => `Effectue la division euclidienne de <b>${p}</b> par <b>${d}</b>. Écris le quotient et le reste.`,
  dv_f: ["Quotient", "Reste"],
  dv_s: (p, d, q, r, steps) => `${steps} Quotient: <b>${q}</b>; reste: <b>${r}</b>. Vérification: (${d}) · (${q})${r === "0" ? "" : / /.test(r) ? ` + (${r})` : r.startsWith("−") ? ` − ${r.slice(1)}` : ` + ${r}`} = ${p}.`,
  dv_step: (lead, dl, m, d, prod, next) => `${lead} : ${dl} = ${m}. On multiplie: ${m} · (${d}) = ${prod}. On soustrait: il reste ${next}.`,
  ru_q: (p, d) => `Divise <b>${p}</b> par <b>${d}</b> avec la méthode de Horner (tableau de Horner).`,
  ru_s: (a, cs, q, r, first, cols) => `Coefficients: ${cs}; à gauche, ${a}. On abaisse le ${first}. ${cols}. La ligne du bas donne le quotient, <b>${q}</b>, et le dernier nombre est le reste, <b>${r}</b>.`,
  re_q: (p, d) => `Sans effectuer la division, ${V("calcule", "calculer")} le reste de la division de <b>${p}</b> par <b>${d}</b>.`,
  re_s: (a, p, r, s, v) => `D’après le théorème du reste, le reste est P(${a}). On remplace x par ${a} (entre parenthèses): P(${a}) = ${s} = ${v} = <b>${r}</b>.`,
  rk_q: (p, d) => `Combien doit valoir k pour que <b>${p}</b> soit divisible par <b>${d}</b>?`,
  rk_s: (a, k, s, v, mk) => `Il est divisible si le reste P(${a}) vaut 0. P(${a}) = ${s} + k = ${v} + k = ${mk} + k. Pour qu’il soit nul: k = <b>${k}</b>.`,
  f2_q: p => `Factorise le polynôme <b>${p}</b>.`,
  f2_s: (p, cs, q, ok, steps) => `On met d’abord en facteur le coefficient dominant: ${p} = ${cs}(${q}). On factorise maintenant ${q}. ${steps} Résultat, avec le coefficient dominant devant: <b>${ok}</b>.`,
  f3_q: p => `Combien de racines réelles le polynôme <b>${p}</b> a-t-il?`,
  f3_s: (a, p, row, q, f1, k) => `On essaie les diviseurs du terme constant: x = ${a} donne 0, c’est une racine! Tableau de Horner avec a = ${a}: ${row}. On obtient ${p} = (${f1})(${q}). Le facteur ${q} n’a pas de racine réelle (x² = −${k} est impossible): il est <b>irréductible</b> et ne se factorise pas davantage. Il y a <b>une</b> seule racine réelle, x = ${a}.`,
  fa_q: (p, comun) => `Trouve les racines entières du polynôme <b>${p}</b> (${comun ? "mets d’abord en facteur ce qui est commun" : "essaie les diviseurs du terme constant"}).`,
  fa_s: (p, f, steps, rs) => `${steps} Résultat: ${p} = <b>${f}</b>. Les racines sont les valeurs qui annulent chaque facteur: <b>${rs}</b>.`,
  fa_doble: " (double)",
  fa_comun: (z, q) => `Le terme constant est 0: on met ${z === 1 ? "x" : "x²"} en facteur, et il reste ${z === 1 ? "x" : "x²"}(${q}).`,
  fa_ruf: (c, dv, r, row, f1, q) => `Diviseurs de ${c}: ${dv}. On essaie x = ${r}: on obtient 0, c’est une racine! Tableau de Horner avec a = ${r}: ${row}. On obtient (${f1})(${q}).`,
  fa_quad: (q, s, p, u, v) => `Pour ${q}: deux nombres de somme ${neg(s)} et de produit ${neg(p)}: ${u} et ${v}.`,

  // ── Équations ──
  bq_q: e => `${V("Résous", "Résoudre")}: <b>${e} = 0</b>`,
  bq_fac: (q, b, c, u, v, sols) => `On met x en facteur: x(${q}) = 0. Un produit est nul si l’un de ses facteurs est nul: x = 0, ou bien ${q} = 0, ce qui donne x = ${u} et x = ${v}. Solutions: <b>${sl(sols)}</b>.`,
  bq_zc: (eq, s) => `${eq} = 0 → z(z − ${s}) = 0: z = 0 ou z = ${s}`,
  bq_zf: (eq, s, D, r, z1, z2) => `${eq} = 0 → z = (${s} ± √${D}) / 2 = (${s} ± ${r}) / 2: z = ${z1} ou z = ${z2}`,
  bq_s: (eq, how, z1, z2, a, sols) => {
    const back = z => z < 0 ? `z = ${neg(z)} ne donne pas de solution (x² ne peut pas être négatif)` : z === 0 ? "z = 0 donne x = 0" : `z = ${z} donne x = ±${Math.sqrt(z)}`;
    return `Équation bicarrée: on pose z = x² (et x⁴ = z²): ${how}. On revient à x: ${back(z1)}; ${back(z2)}. Solutions: <b>${sl(sols)}</b>.`;
  },
  di_q: p => `Sans la résoudre, combien de solutions l’équation <b>${p} = 0</b> a-t-elle?`,
  di_o: ["Deux solutions", "Une solution (double)", "Aucune solution réelle"],
  di_s: (b, a, c, D, n) => `Δ = b² − 4ac = ${b.startsWith("−") ? "(" + b + ")" : b}² − 4 · ${a < 0 ? "(" + neg(a) + ")" : a} · ${c.startsWith("−") ? "(" + c + ")" : c} = ${neg(D)}. ${["Comme Δ &gt; 0, il y a <b>deux solutions</b>.", "Comme Δ = 0, il y a <b>une solution double</b>.", "Comme Δ &lt; 0, <b>il n’y a pas de solution réelle</b>."][n]}`,
  sg2_q: e => `Résous l’équation <b>${e}</b>.`,
  sg2_o: std => `On supprime les parenthèses et on fait tout passer dans un membre: <b>${std} = 0</b>.`,
  sg2_p: (sq, rhs, std) => `On développe le carré: ${sq} = ${rhs}. On fait tout passer dans un membre et on réduit: <b>${std} = 0</b>.`,
  sg2_d: (m6, ex, big, std) => `On multiplie les deux membres par 6 (le PPCM de 2 et 3): ${m6}, c’est-à-dire ${ex}. On fait tout passer dans un membre: ${big} = 0, puis on divise par 3: <b>${std} = 0</b>.`,
  sg2_k: (k, std) => k === "−1" ? `Le coefficient de x² est négatif: on multiplie tout par −1 (tous les signes changent) et on obtient <b>${std} = 0</b>.` : `Tous les coefficients sont des multiples de ${k}: on divise par ${k} et on obtient <b>${std} = 0</b>, avec des nombres plus petits.`,
  sg2_f: (s, s2, m4p, D, r, sols) => `Formule avec a = 1: x = (${s} ± √(${s2} ${m4p < 0 ? "−" : "+"} ${Math.abs(m4p)})) / 2 = (${s} ± √${D}) / 2 = (${s} ± ${r}) / 2: x = <b>${sols[0]}</b> ou x = <b>${sols[1]}</b>.`,
  er2_q: e => `${V("Résous", "Résoudre")} l’équation <b>${e}</b>.`,
  er2_s: (k, sx, std) => `Valeur interdite: x = 0 (elle annule le dénominateur). On multiplie tout par x: x² ${k.startsWith("−") ? "− " + k.slice(1) : "+ " + k} = ${sx}, c’est-à-dire ${std} = 0.`,
  er2_ok: "Aucune ne vaut 0, la valeur interdite: les deux conviennent.",
  er3_q: e => `${V("Résous", "Résoudre")} l’équation <b>${e}</b>.`,
  er3_no: "Pas de solution",
  er3_s: (a, d, b, c, b1, ab1) => `Valeur interdite: x = ${a} (elle annule le dénominateur). On multiplie tout par (${d}): x + ${b === 1 ? "" : b}(${d}) = ${a}, c’est-à-dire ${b1}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${a}, et ${b1}x = ${ab1}: x = ${a}. Mais x = ${a} est la valeur interdite! C’est une solution parasite: l’équation <b>n’a pas de solution</b>.`,
  er4_q: e => `${V("Résous", "Résoudre")} l’équation <b>${e}</b>.`,
  er4_s: (a, b, m, d2, n, d1, l, r, mn, rhs, x) => `Valeurs interdites: x = ${a} et x = ${b}. On multiplie les deux membres par (${d1})(${d2}): ${m === "1" ? "" : m === "−1" ? "−" : m}(${d2}) = ${n === "1" ? "" : n === "−1" ? "−" : n}(${d1}), c’est-à-dire ${l} = ${r}. On regroupe: ${mn === "x" ? "" : `${mn} = ${rhs}, donc `}x = <b>${x}</b>, qui n’est pas une valeur interdite: elle convient.`,
  ep3_q: (c, d) => `Dans un triangle rectangle dont l’hypoténuse mesure ${c} cm, un côté de l’angle droit mesure ${d} cm de plus que l’autre. Combien mesure le plus petit côté de l’angle droit?`,
  ep3_s: (c, d, k2, K, D, r, a, b, e2, e1) => `Si le plus petit mesure x, l’autre mesure x + ${d}. Pythagore: x² + (x + ${d})² = ${c}², c’est-à-dire ${e2} = 0; en divisant par 2, ${e1} = 0. Formule: x = (−${d} ± √${D}) / 2 = (−${d} ± ${r}) / 2: x = <b>${a}</b> (l’autre solution est négative et ne convient pas pour une longueur). Les côtés de l’angle droit mesurent ${a} et ${b} cm.`,
  ep4_q: (v, H) => `On lance une balle vers le haut; sa hauteur est h = ${v}t − 5t² (h en mètres, t en secondes). À quels instants est-elle à ${H} m de hauteur?`,
  ep4_s: (v, H, s, p, t1, t2) => `${v}t − 5t² = ${H} → 5t² − ${v}t + ${H} = 0 → en divisant par 5: t² − ${s}t + ${p} = 0. Formule: t = (${s} ± √(${s * s} − ${4 * p})) / 2 = (${s} ± ${t2 - t1}) / 2: t = <b>${t1}</b> s (en montant) et t = <b>${t2}</b> s (en descendant). Les deux conviennent.`,
  ep_q: [
    p => `Le produit de deux entiers naturels consécutifs est ${p}. Quel est le plus petit?`,
    (P, A) => `Un rectangle a un périmètre de ${P} m et une aire de ${A} m². Combien mesurent ses côtés?`,
    (d, A) => `Si on ajoute ${d} cm au côté d’un carré, l’aire du nouveau carré est ${A} cm². Combien mesure le côté du carré de départ?`,
  ],
  ep_s: [
    (p, x, y) => `Si le plus petit est x, le suivant est x + 1: x(x + 1) = ${p}, c’est-à-dire x² + x − ${p} = 0. Formule: x = (−1 ± √(1 + ${4 * p})) / 2 = (−1 ± √${1 + 4 * p}) / 2 = (−1 ± ${2 * x + 1}) / 2 (la racine, à la calculatrice). x = <b>${x}</b>; l’autre, −${y}, n’est pas un entier naturel. Vérification: ${x} · ${y} = ${p} ✓.`,
    (s, p, a, b) => `La longueur et la largeur ont pour somme la moitié du périmètre, ${s} m. Si un côté mesure x, l’autre mesure ${s} − x. Aire: x(${s} − x) = ${p}, c’est-à-dire x² − ${s}x + ${p} = 0. Formule: x = (${s} ± √(${s * s} − ${4 * p})) / 2 = (${s} ± √${(b - a) ** 2}) / 2 = (${s} ± ${b - a}) / 2: x = ${b} ou x = ${a}. Les côtés mesurent <b>${a}</b> m et <b>${b}</b> m.`,
    (d, A, l, x) => `Le nouveau côté mesure x + ${d}: (x + ${d})² = ${A} → x + ${d} = √${A} = ${l} (la solution négative, −${l}, ne convient pas pour une longueur) → x = <b>${x}</b> cm.`,
  ],

  // ── Systèmes ──
  ti_q: (e1, e2) => `Combien de solutions a le système <b>${e1}</b>; <b>${e2}</b>?`,
  ti_o: ["Une unique solution (droites sécantes)", "Une infinité de solutions (droites confondues)", "Aucune solution (droites parallèles)"],
  ti_s: [
    (m, ra, rb) => `On compare les coefficients: pour passer du coefficient de x de la première à celui de la seconde, il faut multiplier par ${ra}, et pour celui de y, par ${rb}. Ce n’est pas le même nombre: les coefficients ne sont pas proportionnels et les droites se coupent en un point. Le système a <b>une unique solution</b>.`,
    (m, ra, rb, a, b, c, a2, b2, c2) => `La seconde équation est la première multipliée par ${neg(m)}: ${a} · ${P_(neg(m))} = ${a2}, ${b} · ${P_(neg(m))} = ${b2} et ${c} · ${P_(neg(m))} = ${c2}. C’est la même droite. Le système a <b>une infinité de solutions</b>.`,
    (m, ra, rb, a, b, c, a2, b2, c2, mc) => `Les coefficients de x et de y sont multipliés par ${neg(m)} (${a} · ${P_(neg(m))} = ${a2} et ${b} · ${P_(neg(m))} = ${b2}), mais pas le second membre: ${c} · ${P_(neg(m))} = ${mc}, qui n’est pas ${c2}. Les droites sont parallèles. Le système <b>n’a pas de solution</b>.`,
  ],
  sm_q: (e1, e2) => `Résous le système: <b>${e1}</b>; <b>${e2}</b>.`,
  sm_s: (m1, m2, e1, e2, A, E, x, a, b, e, ax, rest, y) => `Par combinaison, pour éliminer y: ${m1 === "1" && m2 === "1" ? "les coefficients de y sont déjà opposés" : `${m1 === "1" ? "on garde la première" : `on multiplie la première par ${m1}`} et ${m2 === "1" ? "on garde la seconde" : `on multiplie la seconde par ${m2}`}: ${e1} et ${e2}`}. On additionne: ${A}x = ${E}, donc x = <b>${x}</b>. On remplace dans la première: ${a} · ${P_(x)}${TY(b)} = ${e}, c’est-à-dire ${ax}${TY(b)} = ${e}, donc ${b === "1" ? "" : `${BY(b)} = ${rest} et `}y = <b>${y}</b>. Solution: le couple (${x}; ${y}).`,
  sm2_s: (k6, m, ms, r, rr, A, E, x, mx, y) => `On commence par simplifier les équations. La première, multipliée par 6 (le PPCM de 2 et 3): 3x + 2y = ${k6}. Dans la seconde, on supprime les parenthèses: ${m}x ${ms.startsWith("−") ? "− " + ms.slice(1) : "+ " + ms} − y = ${r}, c’est-à-dire ${m}x − y = ${rr}. Combinaison: on ajoute à la première le double de la seconde: ${A}x = ${E}, donc x = <b>${x}</b>. Dans la seconde: ${mx} − y = ${rr}, donc y = <b>${y}</b>.`,
  sp_q: [
    (t, j, f) => `L’âge d’une mère est ${["", "", "le double", "le triple", "le quadruple", "le quintuple"][t]} de celui de son fils, et dans ${j} ${j === 1 ? "an" : "ans"} il sera ${["", "", "le double", "le triple", "le quadruple"][f]}. Quel est l’âge de chacun?`,
    (n, T) => `Dans une tirelire, il y a ${n} billets, les uns de 5 €, les autres de 10 €, pour un total de ${T} €. Combien y en a-t-il de chaque sorte?`,
    (p, q, A, u, v, B) => `${p} cafés et ${q} croissant${q > 1 ? "s" : ""} coûtent ${A} €; ${u} café${u > 1 ? "s" : ""} et ${v} croissants coûtent ${B} €. Quel est le prix d’un café et celui d’un croissant?`,
  ],
  sp_f: [["Mère", "Fils"], ["Billets de 5 €", "Billets de 10 €"], ["Café (€)", "Croissant (€)"]],
  sp_s: [
    (x, y, t, j, f) => `Avec x = âge de la mère et y = âge du fils: aujourd’hui, x = ${t}y. Dans ${j} ans: x + ${j} = ${f}(y + ${j}). On remplace x dans la seconde: ${t}y + ${j} = ${f}y + ${f * j}, donc ${t - f === 1 ? "" : `${t - f}y = ${f * j - j} et `}y = ${y}. Alors x = ${t} · ${y} = ${x}. La mère a <b>${x}</b> ans et le fils <b>${y}</b> ans. Vérification: dans ${j} ans, ${x + j} = ${f} · ${y + j} ✓.`,
    (a, b, n, T) => `Avec x = nombre de billets de 5 € et y = nombre de billets de 10 €: x + y = ${n}; 5x + 10y = ${T}. On soustrait à la seconde 5 fois la première: 5y = ${T} − ${5 * n} = ${T - 5 * n}, donc y = ${b}; x = ${n} − ${b} = ${a}. Il y a <b>${a}</b> billets de 5 € et <b>${b}</b> de 10 €.`,
    (c, t, p, q, A, u, v, B, uA, pB, uq, pv, dv, dE, qt, pc, may, k, kE) => `Avec x = prix du café et y = prix du croissant: ${p}x + ${q === 1 ? "" : q}y = ${A}; ${u === 1 ? "" : u}x + ${v}y = ${B}. Combinaison: ${u === p ? `x a déjà le même coefficient dans les deux équations, on soustrait donc ${may ? "la première de la seconde" : "la seconde de la première"}: ${k === 1 ? "" : `${k}y = ${kE}, donc `}y = ${t}` : `${u === 1 ? "on garde la première" : `on multiplie la première par ${u}`} et on multiplie la seconde par ${p}, pour que x ait le même coefficient: ${u * p}x + ${BY(String(uq))} = ${uA}; ${u * p}x + ${BY(String(pv))} = ${pB}. On soustrait: ${BY(neg(dv))} = ${String(dE).replace("-", "−")}, donc y = ${t}`}. Dans la première: ${p}x = ${A} − ${qt} = ${pc}, donc x = ${c}. Café <b>${c} €</b>, croissant <b>${t} €</b>.`,
  ],

  // ── Fonctions ──
  pb_q: [
    p => `${V("Calcule", "Calculer")} les coordonnées du sommet de la parabole <b>y = ${p}</b>.`,
    p => `En quel point la parabole <b>y = ${p}</b> coupe-t-elle l’axe des ordonnées? ${V("Écris", "Donner")} l’ordonnée.`,
    p => `En quels points la parabole <b>y = ${p}</b> coupe-t-elle l’axe des abscisses? ${V("Écris", "Donner")} les abscisses.`,
    p => `Vers où s’ouvrent les branches de la parabole <b>y = ${p}</b>?`,
  ],
  pb_f: ["x du sommet", "y du sommet"],
  pb_o: ["Vers le haut (elle a un minimum)", "Vers le bas (elle a un maximum)"],
  pb_s: [
    (nb, a2, h, k, s, v) => `${nb === 0 ? "Comme b = 0, x<sub>S</sub> = −b/(2a) = <b>0</b>" : `x<sub>S</sub> = −b/(2a) = ${neg(nb)}/${a2 < 0 ? "(" + neg(a2) + ")" : a2} = <b>${h}</b>`}; on remplace x par ${h} (entre parenthèses s’il est négatif): y<sub>S</sub> = ${s} = ${v} = <b>${k}</b>.`,
    c => `Pour x = 0, il reste y = c = <b>${c}</b>.`,
    (p, r, mb, D, sq, a2, dbl) => `On résout ${p} = 0 avec la formule: x = (${mb} ± √${D}) / ${a2.startsWith("−") ? "(" + a2 + ")" : a2} = (${mb} ± ${sq}) / ${a2.startsWith("−") ? "(" + a2 + ")" : a2}: x = <b>${r.split(" et ").join(" et x = ")}</b>${dbl ? " (solution double: la parabole touche l’axe en son sommet)" : ""}.`,
    a => `Le coefficient de x² est ${neg(a)}, ${a > 0 ? "positif: les branches vont <b>vers le haut</b>" : "négatif: les branches vont <b>vers le bas</b>"}.`,
  ],
  pm_q: [
    P => `Avec ${P} m de clôture, on veut entourer un terrain rectangulaire d’aire la plus grande possible. Quelle est cette aire maximale, en m²?`,
    P => `Le long d’un mur, on veut entourer un terrain rectangulaire avec ${P} m de clôture (le mur sert de quatrième côté). Quelle est l’aire maximale, en m²?`,
    p => `En combien de points la parabole <b>y = ${p}</b> coupe-t-elle l’axe des abscisses?`,
    p => `Quel est le sommet de la parabole <b>y = ${p}</b>?`,
  ],
  pm_o: ["En deux points", "En un seul (le sommet)", "En aucun"],
  pm_s: [
    (P, h, L, A) => `Si un côté mesure x, l’autre mesure ${h} − x (la moitié de la clôture). Aire: A = x(${h} − x) = −x² + ${h}x, une parabole tournée vers le bas: son sommet est le maximum. x<sub>S</sub> = −b/(2a) = −${h}/(2 · (−1)) = ${L}. Les côtés mesurent ${L} et ${h} − ${L} = ${L} (un carré!) et l’aire vaut ${L} · ${L} = <b>${A}</b> m².`,
    (P, L, h, A) => `Si les deux côtés perpendiculaires au mur mesurent x, l’autre mesure ${P} − 2x. Aire: A = x(${P} − 2x) = −2x² + ${P}x, une parabole tournée vers le bas: son sommet est le maximum. x<sub>S</sub> = −${P}/(2 · (−2)) = ${L}. Côtés ${L} et ${P} − 2 · ${L} = ${h}; aire ${L} · ${h} = <b>${A}</b> m².`,
    (b, a, c, D, n) => `Δ = b² − 4ac = ${b.startsWith("−") ? "(" + b + ")" : b}² − 4 · ${a} · ${c} = ${D}. ${["Comme Δ &gt; 0, elle coupe l’axe des abscisses en <b>deux points</b>.", "Comme Δ = 0, elle le touche en <b>un seul point</b>, son sommet.", "Comme Δ &lt; 0, elle <b>ne coupe pas</b> l’axe des abscisses."][n]}`,
    (f, h, q, a) => `Pour y = a(x − p)² + q, le sommet est (p; q). Ici, la parenthèse est ${f}, qui s’annule pour x = ${h}: le sommet est (<b>${h}</b>; <b>${q}</b>). ${a > 0 ? "Comme a &gt; 0, c’est un minimum." : "Comme a &lt; 0, c’est un maximum."}`,
  ],
  rc_q: [
    (m, P) => `Écris l’équation de la droite de coefficient directeur ${m} qui passe par le point P${cp(P)}, sous la forme y = ax + b.`,
    (e, P) => `Écris l’équation de la droite parallèle à la droite d’équation y = ${e} qui passe par le point P${cp(P)}, sous la forme y = ax + b.`,
    (r, q, T) => `Un plombier facture un forfait de déplacement et ${r} € par heure de travail. Pour ${q} heures, il a facturé ${T} €. Combien coûte le déplacement?`,
    (r, q, T) => `Un atelier de vélos facture un forfait pour la révision et ${r} € par pièce changée. Pour ${q} pièces, il a facturé ${T} €. Combien coûte la révision?`,
  ],
  rc_hint: "Écris seulement ce qui vient après « y = », par exemple: −3x + 11",
  rc_par: m => `Droites parallèles: même coefficient directeur, a = ${m}. `,
  rc_s: (y0, m, xx, mx, res, m2, x0, n, y02) => `La droite de coefficient directeur a passant par (x₀; y₀) a pour équation y − y₀ = a(x − x₀): y − ${P_(y0)} = ${m === "1" ? "" : m === "−1" ? "−" : m}(${xx}), c’est-à-dire y = ${mx} ${y0.startsWith("−") ? "− " + y0.slice(1) : "+ " + y0}, soit y = <b>${res}</b>. Vérification: pour x = ${x0}, ${!n && (m2 === "1" || m2 === "−1") ? `on obtient y = ${y02}` : `y = ${m2 === "1" ? "" : m2 === "−1" ? "−" : m2 + " · "}${P_(x0)}${n ? (n < 0 ? " − " : " + ") + Math.abs(n) : ""} = ${y02}`}, l’ordonnée du point ✓.`,
  rc_s2: (r, q, T, rq, F) => `C’est une fonction affine: coefficient directeur ${r} (€ par unité), et sa droite passe par le point (${q}; ${T}). y − ${T} = ${r}(x − ${q}), c’est-à-dire y = ${r}x − ${rq} + ${T} = ${r}x + ${F}. La partie fixe (x = 0) est <b>${F} €</b>.`,
  fe_q: [
    "Observe la courbe de la fonction. Quel est son ensemble de définition?",
    "Observe la courbe de la fonction. Quel est l’ensemble des images?",
    up => `Observe la courbe de la fonction. Sur quel intervalle est-elle ${up ? "décroissante" : "croissante"}?`,
    up => `Observe la courbe de la fonction. Quel est son ${up ? "minimum" : "maximum"} (la valeur de y)?`,
  ],
  fe_s: [
    (a, b, ok) => `L’ensemble de définition, ce sont les valeurs de x pour lesquelles la courbe existe: de ${a} à ${b}, bornes comprises (les points sont pleins): <b>${ok}</b>. Attention: il se lit sur l’axe des abscisses, pas sur celui des ordonnées.`,
    (a, b, ok) => `L’ensemble des images, ce sont les valeurs que prend y: de la plus basse, ${a}, à la plus haute, ${b}: <b>${ok}</b>. Il se lit sur l’axe des ordonnées.`,
    (up, a, b, ok) => `En lisant de gauche à droite, la courbe ${up ? "descend" : "monte"} entre x = ${a} et x = ${b}: elle est ${up ? "décroissante" : "croissante"} sur <b>${ok}</b>. Les intervalles s’écrivent avec les valeurs de x, pas de y.`,
    (up, v, at, rel, xr, dif) => `Le ${up ? "minimum" : "maximum"} est la valeur de y ${up ? "la plus basse" : "la plus haute"} de toute la courbe: y = <b>${v}</b> (pour x = ${at}).${dif ? ` Attention: le ${up ? "minimum" : "maximum"} local, pour x = ${xr}, vaut ${rel}, mais ce n’est pas le ${up ? "plus bas" : "plus haut"}: le ${up ? "minimum" : "maximum"} de la fonction est atteint à une extrémité de la courbe.` : ""}`,
  ],
  ip_q: [
    (a, b, c) => `${a} robinets identiques remplissent une cuve en ${b} heures. Combien d’heures faudrait-il à ${c} robinets?`,
    (a, b, c) => `Un train qui roule à ${a} km/h met ${b} heures pour faire un trajet. Combien d’heures mettrait-il à ${c} km/h?`,
    (a, b, c) => `Un paquet d’autocollants est partagé à parts égales: quand on est ${a} amis, chacun a ${b} autocollants. Combien d’autocollants chacun a-t-il si on est ${c} amis?`,
  ],
  ip_s: [
    (a, b, k, c, r) => `Le nombre de robinets et la durée sont inversement proportionnels (deux fois plus de robinets, deux fois moins de temps): leur produit est constant, k = ${a} · ${b} = ${k}. Avec ${c} robinets: t = ${k} : ${c} = <b>${r}</b> ${r < 2 ? "heure" : "heures"}.`,
    (a, b, k, c, r) => `La vitesse et la durée sont inversement proportionnelles: k = ${a} · ${b} = ${k} km (la distance). À ${c} km/h: t = ${k} : ${c} = <b>${r}</b> ${r < 2 ? "heure" : "heures"}.`,
    (a, b, k, c, r) => `Le nombre d’amis et le nombre d’autocollants par personne sont inversement proportionnels: k = ${a} · ${b} = ${k} autocollants en tout. À ${c}: ${k} : ${c} = <b>${r}</b> autocollants chacun.`,
  ],
  iq_q: k => `La fonction <b>y = ${k}/x</b>: dans quels quadrants sont ses branches et quel est son sens de variation sur chaque branche?`,
  iq_o: ["1er et 3e, décroissante sur chaque branche", "2e et 4e, croissante sur chaque branche", "1er et 3e, croissante sur chaque branche", "2e et 4e, décroissante sur chaque branche"],
  iq_s: [
    k => `k = ${k} &gt; 0: x et y ont le même signe, donc les branches sont dans les quadrants <b>1er et 3e</b>, et sur chaque branche, quand x augmente, y diminue: <b>décroissante</b>.`,
    k => `k = ${k} &lt; 0: x et y sont de signes contraires, donc les branches sont dans les quadrants <b>2e et 4e</b>, et sur chaque branche la fonction est <b>croissante</b>.`,
  ],
  iv_q: P => `La courbe d’une fonction de proportionnalité inverse y = k/x passe par le point ${cp(P)}. Combien vaut k?`,
  iv_s: (x, y, k) => `k = x · y = ${x} · ${y.startsWith("−") ? "(" + y + ")" : y} = <b>${k}</b>.`,
  iv2_q: (k, x) => `Pour la fonction y = ${k}/x, calcule l’image de x = ${x}.`,
  iv2_s: (k, x, v) => `y = ${fin(`${k}/${x.startsWith("−") ? "(" + x + ")" : x}`, v)}.`,

  // ── Géométrie ── [question, indice de la réponse dans lg_n, pourquoi]
  lg_n: () => ["La médiatrice d’un segment", "La bissectrice d’un angle", "Un cercle", "Deux droites parallèles", "La parallèle à égale distance des deux"],
  lg: (r, d) => [
    ["Quelle figure forment les points du plan situés à la même distance de deux points A et B?", 0, "Chaque point de la <b>médiatrice</b> de [AB] (la perpendiculaire à [AB] passant par son milieu) est à la même distance de A et de B, et il n’y en a pas d’autres."],
    ["Quelle figure forment les points situés à l’intérieur d’un angle et à la même distance de ses deux côtés?", 1, "Les points à égale distance des deux côtés forment la <b>bissectrice</b>, la demi-droite qui partage l’angle en deux angles égaux."],
    [`Quelle figure forment les points du plan situés à ${r} cm d’un point O?`, 2, `Tous les points situés à ${r} cm de O forment le <b>cercle</b> de centre O et de rayon ${r} cm (la ligne, pas le disque).`],
    [`Quelle figure forment les points du plan situés à ${d} cm d’une droite?`, 3, `À ${d} cm de la droite, il y a des points des deux côtés: ils forment <b>deux droites parallèles</b> à celle-ci, une de chaque côté.`],
    ["Quelle figure forment les points du plan situés à la même distance de deux droites parallèles?", 4, "Les points à égale distance de deux parallèles forment une autre parallèle, juste au milieu: la <b>parallèle à égale distance des deux</b>."],
    ["Où se trouvent les centres de tous les cercles qui passent par deux points A et B?", 0, "Le centre est à la même distance (le rayon) de A et de B, donc il est sur la <b>médiatrice</b> de [AB]."],
  ],
  lga: (r, d) => [
    ["Un maître-nageur veut se placer à la même distance de deux bouées A et B. Sur quelle ligne doit-il être?", 0, "Il doit être à égale distance de A et de B: sur la <b>médiatrice</b> du segment [AB]."],
    ["Un bateau veut traverser une baie en forme d’angle en restant toujours à la même distance des deux côtes. Quelle ligne suit-il?", 1, "Être à égale distance des deux côtés d’un angle, c’est être sur sa <b>bissectrice</b>."],
    [`Une chèvre est attachée à un piquet par une corde de ${r} m. Quelle ligne marque le bord de la zone qu’elle peut atteindre?`, 2, `Les points les plus éloignés qu’elle atteint sont à ${r} m du piquet: un <b>cercle</b> de rayon ${r} m.`],
    ["Au milieu d’une route droite, on peint une ligne à la même distance des deux bords. Qu’est-ce que cette ligne?", 4, "Les bords sont deux droites parallèles; les points à égale distance des deux forment une troisième droite parallèle, juste au milieu: la <b>parallèle à égale distance des deux</b>."],
    [`On veut planter des arbres à ${d} m d’une voie ferrée rectiligne. Où peuvent-ils être?`, 3, `À ${d} m de la voie, d’un côté ou de l’autre: sur <b>deux droites parallèles</b> à la voie.`],
  ],
  lgp_n: ["Le centre du cercle circonscrit", "Le centre du cercle inscrit", "Le centre de gravité", "L’orthocentre"],
  lgp: [
    ["Quel point d’un triangle est à la même distance des trois sommets?", 0, "Il est sur les trois médiatrices, donc à égale distance des trois sommets: c’est le <b>centre du cercle circonscrit</b>."],
    ["Quel point d’un triangle est à la même distance des trois côtés?", 1, "Il est sur les trois bissectrices, donc à égale distance des trois côtés: c’est le <b>centre du cercle inscrit</b>."],
    ["En quel point se coupent les médianes d’un triangle (de chaque sommet au milieu du côté opposé)?", 2, "Les médianes se coupent au <b>centre de gravité</b> du triangle."],
    ["En quel point se coupent les hauteurs d’un triangle?", 3, "Les hauteurs se coupent en l’<b>orthocentre</b>."],
    ["Quel est le centre du cercle qui passe par les trois sommets d’un triangle?", 0, "Ce centre est à la même distance des trois sommets: c’est le <b>centre du cercle circonscrit</b>, point de concours des médiatrices."],
    ["Quel est le centre du cercle qui touche les trois côtés d’un triangle, à l’intérieur de celui-ci?", 1, "Ce centre est à la même distance des trois côtés: c’est le <b>centre du cercle inscrit</b>, point de concours des bissectrices."],
  ],
  in_q: [
    c => `Un angle au centre d’un cercle mesure ${c}°. Combien mesure un angle inscrit qui intercepte le même arc?`,
    i => `Un angle inscrit dans un cercle mesure ${i}°. Combien mesure l’angle au centre qui intercepte le même arc?`,
    a => `[AB] est un diamètre d’un cercle et C un autre point de ce cercle. Si l’angle CAB mesure ${a}°, combien mesure l’angle CBA?`,
    a => `Un quadrilatère est inscrit dans un cercle. L’un de ses angles mesure ${a}°. Combien mesure l’angle opposé?`,
  ],
  in_s: [
    (c, r) => `L’angle inscrit mesure la moitié de l’angle au centre: ${c}° : 2 = <b>${r}°</b>.`,
    (i, r) => `L’angle au centre mesure le double de l’angle inscrit: 2 · ${i}° = <b>${r}°</b>.`,
    (a, r) => `L’angle en C est inscrit dans un demi-cercle: il est droit (90°). La somme des angles du triangle vaut 180°, donc l’angle CBA mesure 180° − 90° − ${a}° = <b>${r}°</b>.`,
    (a, r) => `Les angles opposés d’un quadrilatère inscrit dans un cercle ont pour somme 180°: 180° − ${a}° = <b>${r}°</b>.`,
  ],

  af_q: [
    L => `Un hexagone régulier a des côtés de ${L} cm. Calcule son apothème et son aire (avec une décimale).`,
    (b, h) => `Une fenêtre a la forme d’un rectangle de ${b} dm de large et ${h} dm de haut, surmonté d’un demi-disque (dont le diamètre est le côté du haut). Quelle est son aire, en dm²? (Une décimale.)`,
  ],
  af_f: ["Apothème (cm)", "Aire (cm²)"],
  af_s: [
    (L, m, L2, m2, a2, a, P, A) => `Dans l’hexagone régulier, le rayon est égal au côté, ${L} cm. L’apothème est un côté de l’angle droit du triangle rectangle dont l’hypoténuse est le rayon (${L}) et l’autre côté la moitié du côté (${m}): a = √(${L}² − ${m}²) = √(${L2} − ${m2}) = √${a2} ≈ <b>${a}</b> cm. Périmètre: 6 · ${L} = ${P} cm. Aire: P · a / 2 ≈ ${P} · ${a} / 2 ≈ <b>${A}</b> cm².`,
    (b, h, bh, r, s, A) => `Rectangle: ${b} · ${h} = ${bh} dm². Demi-disque: son diamètre est la largeur, ${b}, donc son rayon est ${r}: π · ${r}² / 2 ≈ ${s} dm². Total: ${bh} + ${s} ≈ <b>${A}</b> dm².`,
  ],
  tp_q: [
    (c, b, x) => `Une rampe rectiligne de ${c} m monte de ${b} m. Quelle distance parcourt-elle à l’horizontale? À quelle hauteur se trouve un point de la rampe situé à ${x} m du pied, à l’horizontale?`,
    (c, b, x) => `Un câble tendu de ${c} m va du sommet d’un poteau de ${b} m jusqu’au sol. À quelle distance du pied du poteau est-il ancré? À ${x} m du point d’ancrage, en direction du poteau, à quelle hauteur passe le câble?`,
  ],
  tp_f: ["Horizontale (m)", "Hauteur (m)"],
  tp_s: (c, b, d, a, x, h) => `Pythagore: l’horizontale mesure √(${c}² − ${b}²) = √${d} = <b>${a}</b> m. Thalès: le petit triangle (horizontale ${x}, hauteur h) et le grand (horizontale ${a}, hauteur ${b}) sont en configuration de Thalès, donc h/${x} = ${b}/${a} et h = ${b} · ${x} / ${a} = <b>${h}</b> m.`,

  // ── Transformations du plan (m9.mov.traslacion, m9.mov.giro, m9.mov.simetria : cités par la 4e) ──
  tr_q: (P, v) => `On applique au point P${cp(P)} la translation de vecteur v${cp(v)}. Quelles sont les coordonnées du point image P′?`,
  tr_s: (P, v, r, x, y, u, w) => `On ajoute les coordonnées du vecteur à celles du point: P′ = (${x} + ${P_(u)}; ${y} + ${P_(w)}) = <b>${cp(r)}</b>.`,
  tr2_q: (P, Q) => `Une translation transforme le point P${cp(P)} en P′${cp(Q)}. Quelles sont les coordonnées du vecteur de cette translation?`,
  tr2_s: (v, x, y, x2, y2) => `Les coordonnées du vecteur sont celles de P′ moins celles de P: v = (${x2} − ${P_(x)}; ${y2} − ${P_(y)}) = <b>${cp(v)}</b>.`,
  ve_q: (A, B) => `Trouve les coordonnées et la norme du vecteur qui va de A${cp(A)} à B${cp(B)}.`,
  ve_f: "Norme",
  ve_s: (bx, ax, by, ay, v, v1, v2, s, m) => `Coordonnées: arrivée moins départ, AB = (${bx} − ${ax}; ${by} − ${ay}) = <b>${cp(v)}</b>. Norme (Pythagore): √(${v1}² + ${v2}²) = √${s} = <b>${m}</b>.`,
  ve2_q: (u, v) => `On applique la translation de vecteur u${cp(u)}, puis celle de vecteur v${cp(v)}. Quel est le vecteur de la translation qui équivaut aux deux?`,
  ve2_s: (u1, v1, u2, v2, r) => `Appliquer la translation de vecteur u puis celle de vecteur v revient à appliquer la translation de vecteur u + v = (${u1} + ${v1}; ${u2} + ${v2}) = <b>${cp(r)}</b>.`,
  s2_q: [
    P => `Détermine le symétrique du point P${cp(P)} par rapport à la droite d’équation y = x.`,
    (P, O) => `Détermine le symétrique du point P${cp(P)} par rapport au point O${cp(O)}.`,
  ],
  s2_s: [
    r => `La symétrie par rapport à la droite y = x échange les deux coordonnées: P′ = <b>${cp(r)}</b>.`,
    (O, a, x, b, y, r, a2, b2) => `O${cp(O)} est le milieu de [PP′], donc P′ = (2 · ${a} − ${x}; 2 · ${b} − ${y}) = (${a2} − ${x}; ${b2} − ${y}) = <b>${cp(r)}</b>.`,
  ],
  or_fig: [["un triangle équilatéral", 3], ["un carré", 4], ["un pentagone régulier", 5], ["un hexagone régulier", 6], ["un octogone régulier", 8], ["un décagone régulier", 10], ["un dodécagone régulier", 12], ["un rectangle (qui n’est pas un carré)", 2], ["un losange (qui n’est pas un carré)", 2], ["une étoile régulière à cinq branches", 5], ["une étoile régulière à six branches", 6], ["un ennéagone régulier (9 côtés)", 9]],
  or_q: f => `On fait tourner ${f} autour de son centre. Combien de fois, en un tour complet, la figure reprend-elle sa position de départ (ordre de la symétrie de rotation)? Et quel est le plus petit angle de rotation qui la laisse inchangée?`,
  or_f: ["Ordre", "Angle (°)"],
  or_s: (f, n, a) => `En un tour complet autour de son centre, ${f} reprend ${n} fois sa position de départ: l’ordre est <b>${n}</b>, et le plus petit angle est 360° : ${n} = <b>${a}°</b>.`,
  oc_q: (a, b, same) => `On applique une rotation de ${a}° dans le sens inverse des aiguilles d’une montre, puis une autre de ${b}° dans le sens ${same ? "inverse des aiguilles d’une montre" : "des aiguilles d’une montre"}, de même centre. Quel est l’angle, en degrés, de la rotation qui équivaut aux deux?`,
  oc_s: (a, b, same, t) => same ? `Deux rotations de même centre équivalent à une rotation dont l’angle est la somme des angles: ${a + b > 360 ? `${a}° + ${b}° = ${a + b}°, soit un tour complet plus ${a + b - 360}°: <b>${a + b - 360}°</b>` : `${a}° + ${b}° = <b>${a + b}°</b>`}.` : `La seconde rotation tourne dans l’autre sens: on soustrait, ${a}° − ${b}° = ${neg(t)}°. Cela équivaut à une rotation de <b>${Math.abs(t)}°</b> dans le sens ${t > 0 ? "inverse des aiguilles d’une montre" : "des aiguilles d’une montre"}.`,
  mo_n: ["", "", "", "triangle équilatéral", "carré", "pentagone régulier", "hexagone régulier", "heptagone régulier", "octogone régulier", "ennéagone régulier", "décagone régulier", "hendécagone régulier", "dodécagone régulier"],
  mo_o: ["Oui", "Non"],
  mo_q: [
    (n, f) => `Peut-on paver le plan, sans trous ni chevauchements, uniquement avec des ${plF(f)} identiques (${n} côtés)?`,
    f => `Dans le pavage régulier par des ${plF(f)}, combien de polygones se rejoignent en chaque sommet?`,
    g => `En un sommet d’un pavage se rejoignent ces polygones réguliers: ${g}. Combien de côtés a le polygone régulier qui complète le sommet?`,
  ],
  mo_s: [
    (n, a, ok, k, e1, e2) => `Angle intérieur: (${n} − 2) · 180° / ${n} ${e1} ${a}°. Pour paver le plan, plusieurs polygones doivent faire 360° en chaque sommet: 360° : ${a}° ${e2} ${k}${ok ? `, un nombre entier: <b>oui</b> (il y en a ${k} en chaque sommet).` : `, qui n’est pas un nombre entier: <b>non</b>.`}`,
    (n, a, k) => `Chaque angle intérieur mesure ${a}°, et en un sommet leur somme doit faire 360°: 360° : ${a}° = <b>${k}</b>.`,
    (s, sum, f, name, m) => `Angles: ${s} = ${sum}°. Il manque 360° − ${sum}° = ${f}°, qui est l’angle intérieur ${du_(name)}: <b>${m}</b> côtés.`,
  ],
  gi_q: (P, g) => `On fait tourner le point P${cp(P)} d’un angle de ${neg(g)}° autour de l’origine (${g > 0 ? "dans le sens inverse des aiguilles d’une montre" : "dans le sens des aiguilles d’une montre"}). Quelles sont les coordonnées de son image P′?`,
  gi_s: (g, r, x, y) => {
    const m = v => v.startsWith("−") ? `−(${v})` : `−${v}`;   // opposé, écrit avec la substitution : −(−4)
    const sub = g === 90 ? `(${m(y)}, ${x})` : g === 180 ? `(${m(x)}, ${m(y)})` : `(${y}, ${m(x)})`;   // comme le code (pour comparer à r)
    const subF = sub.slice(1, -1).split(", ").join("; ");   // (−(−2); 4) : cp() ne gère pas les parenthèses imbriquées
    return `${g === 90 ? "Une rotation de 90°: (x; y) → (−y; x)" : g === 180 ? "Une rotation de 180°: (x; y) → (−x; −y)" : "Une rotation de −90° (ou de 270°): (x; y) → (y; −x)"}. Avec x = ${x} et y = ${y}: P′ = ${sub === r ? "" : `(${subF}) = `}<b>${cp(r)}</b>.`;
  },
  si_q: (P, t) => `Détermine le symétrique du point P${cp(P)} par rapport ${t}. Quelles sont ses coordonnées?`,
  si_t: ["à l’axe des abscisses", "à l’axe des ordonnées", "à l’origine du repère"],
  si_s: [
    r => `Par rapport à l’axe des abscisses, y change de signe: P′ = <b>${cp(r)}</b>.`,
    r => `Par rapport à l’axe des ordonnées, x change de signe: P′ = <b>${cp(r)}</b>.`,
    r => `Par rapport à l’origine, les deux coordonnées changent de signe: P′ = <b>${cp(r)}</b>.`,
  ],

  // ── Repérage sur la Terre ──
  ge_q: [
    (a, b) => `Deux villes sont situées aux longitudes ${a} et ${b}. Combien d’heures de décalage horaire solaire y a-t-il entre elles?`,
    (a, b) => `Deux lieux sont sur le même méridien, aux latitudes ${a} et ${b}. À quelle distance sont-ils, environ, en km? (Utilise 1° ≈ 111 km.)`,
    c => `Un lieu a pour coordonnées ${c}. Dans quels hémisphères se trouve-t-il?`,
    (h0, L) => `Quand il est ${h0} h à Greenwich (heure solaire), quelle heure solaire est-il en un lieu de longitude ${L}? (Écris l’heure, de 0 à 23.)`,
  ],
  ge_h: [
    (d, nm) => `L’un des deux est ${nm ? "sur l’équateur" : "sur le méridien de Greenwich"}: l’écart est de ${d}°. `,
    (a, b, nm) => `Les deux sont de part et d’autre ${nm ? "de l’équateur" : "du méridien de Greenwich"}: on additionne, ${a}° + ${b}° = ${a + b}°. `,
    (a, b, nm) => `Les deux sont du même côté ${nm ? "de l’équateur" : "du méridien de Greenwich"}: on soustrait, ${a}° − ${b}° = ${a - b}°. `,
  ],
  ge_o: ["Nord et ouest", "Nord et est", "Sud et ouest", "Sud et est"],
  ge_s: [
    (d, h) => `La Terre tourne de 360° en 24 heures, soit 15° par heure. ${d}° : 15 = <b>${h} h</b>.`,
    (d, k) => `Écart de latitude: ${d}°. Distance ≈ ${d} · 111 = <b>${k} km</b>.`,
    ok => `La latitude indique nord ou sud de l’équateur; la longitude, est ou ouest du méridien de Greenwich: <b>${ok.toLowerCase()}</b>.`,
    (L, n, e, h0, h) => `${L}° : 15° = ${n} fuseau${n > 1 ? "x" : ""} ${e ? "à l’est" : "à l’ouest"} de Greenwich. Vers l’est, le Soleil se lève plus tôt, donc l’heure est en avance; vers l’ouest, en retard: ${h0} ${e ? "+" : "−"} ${n} = ${neg(h0 + (e ? n : -n))}${h0 + (e ? n : -n) !== h ? ` (c’est-à-dire ${h} h ${h0 + (e ? n : -n) > 23 ? "le lendemain" : "la veille"})` : ""}. Il est <b>${h} h</b>.`,
  ],

  // ── Solides ──
  ph_sol: [
    [[[4, 3]], 3, "un tétraèdre"], [[[6, 4]], 3, "un cube"], [[[8, 3]], 4, "un octaèdre"], [[[12, 5]], 3, "un dodécaèdre"], [[[20, 3]], 5, "un icosaèdre"],
    [[[12, 5], [20, 6]], 3, "l’icosaèdre tronqué, la forme d’un ballon de football"], [[[8, 3], [6, 4]], 4, "un cuboctaèdre"], [[[2, 6], [6, 4]], 3, "un prisme à base hexagonale"],
    [[[2, 5], [5, 4]], 3, "un prisme à base pentagonale"], [[[8, 6], [6, 4]], 3, "un octaèdre tronqué"],
  ],
  ph_c: (c, n) => `${c} faces ${["", "", "", "triangulaires", "carrées", "pentagonales", "hexagonales"][n]}`,
  ph_and: l => l.join(" et "),
  pe_n: ["un tétraèdre", "un octaèdre", "un dodécaèdre", "un icosaèdre"],
  ph_q: (f, k) => `Un polyèdre a ${f}, et en chaque sommet se rejoignent ${k} faces. Combien a-t-il d’arêtes et de sommets?`,
  ph_f: ["Arêtes", "Sommets"],
  ph_s: (l, L, A, k, V, C, name) => `Côtés de toutes les faces: ${l} = ${L}. Chaque arête est le côté de 2 faces: A = ${L} : 2 = <b>${A}</b>. Chaque sommet appartient à ${k} faces: S = ${L} : ${k} = <b>${V}</b>. Vérification avec la relation d’Euler: F + S = ${C} + ${V} = ${C + V} = A + 2 ✓. (C’est ${name}.)`,
  ph_pr: n => `un prisme dont la base a ${n} côtés`,
  ph_py: n => `une pyramide dont la base a ${n} côtés`,
  pe_q: [
    (C, V, A) => `Un polyèdre a ${V} sommets et ${A} arêtes. Combien a-t-il de faces?`,
    (C, V, A) => `Un polyèdre a ${C} faces et ${A} arêtes. Combien a-t-il de sommets?`,
    (C, V, A) => `Un polyèdre a ${C} faces et ${V} sommets. Combien a-t-il d’arêtes?`,
  ],
  pe_s: [
    (C, V, A, n) => `Relation d’Euler: F + S = A + 2 → F + ${V} = ${A} + 2 → F = ${A + 2} − ${V} = <b>${C}</b> faces. (Il peut s’agir d’${n}.)`,
    (C, V, A, n) => `Relation d’Euler: F + S = A + 2 → ${C} + S = ${A} + 2 → S = ${A + 2} − ${C} = <b>${V}</b> sommets. (Il peut s’agir d’${n}.)`,
    (C, V, A, n) => `Relation d’Euler: F + S = A + 2 → ${C} + ${V} = A + 2 → A = ${C + V} − 2 = <b>${A}</b> arêtes. (Il peut s’agir d’${n}.)`,
  ],
  pa_n: ["tétraèdre", "octaèdre", "icosaèdre"],
  pa_q3: (n, L) => `Quelle est l’aire totale d’un ${n} régulier de ${L} cm d’arête? (Une décimale.)`,
  pa_s3: (L, m, h, a1, n, A) => `Chaque face est un triangle équilatéral de côté ${L}. Sa hauteur, par Pythagore: √(${L}² − ${m}²) ≈ ${h} cm. Aire d’une face: ${L} · ${h} / 2 ≈ ${a1} cm². Il y a ${n} faces: ${n} · ${a1} ≈ <b>${A}</b> cm².`,
  cp_q: [
    (L, h) => `Une pyramide à base carrée a une base de ${L} cm de côté et ${h} cm de hauteur. Calcule l’apothème de la pyramide (la hauteur de chaque face latérale) et son aire totale.`,
    (L, h) => `Une pyramide à base carrée a une base de ${L} cm de côté et ${h} cm de hauteur. On la coupe à mi-hauteur par un plan parallèle à la base. Quel est le volume du tronc de pyramide qui reste en bas, en cm³?`,
    (r, h) => `Un cône a un rayon de ${r} cm et une hauteur de ${h} cm. Calcule sa génératrice et son aire latérale (avec une décimale).`,
    (r, g) => `Combien de degrés mesure le secteur circulaire du patron d’un cône de rayon ${r} cm et de génératrice ${g} cm?`,
  ],
  cp_f: ["Apothème (cm)", "Aire totale (cm²)", "Génératrice (cm)", "Aire latérale (cm²)"],
  cp_s: [
    (h, k, s, a, P, AL, AB, AT) => `L’apothème est l’hypoténuse d’un triangle rectangle dont les côtés de l’angle droit sont la hauteur (${h}) et la moitié du côté (${k}): a′ = √(${h}² + ${k}²) = √${s} = <b>${a}</b> cm. Aire latérale: périmètre · a′ / 2 = ${P} · ${a} / 2 = ${AL} cm². Base: ${AB} cm². Total: ${AL} + ${AB} = <b>${AT}</b> cm².`,
    (L, h, Vg, l, hh, Vp, Vt) => `Le tronc, c’est la grande pyramide moins la petite. D’après Thalès, la petite a une hauteur et un côté deux fois plus petits. Grande: ${L}² · ${h} / 3 = ${Vg} cm³. Petite: ${l}² · ${hh} / 3 = ${Vp} cm³. Tronc: ${Vg} − ${Vp} = <b>${Vt}</b> cm³.`,
    (h, r, s, g, rg, AL) => `Génératrice (Pythagore, avec la hauteur et le rayon): g = √(${h}² + ${r}²) = √${s} = <b>${g}</b> cm. Aire latérale: π · r · g = π · ${r} · ${g} = ${rg}π ≈ <b>${AL}</b> cm².`,
    (r, g, r2, g2, f, a) => `L’arc du secteur a la même longueur que le cercle de base: 2π · ${r} = ${r2}π. Le cercle complet de rayon ${g} mesure ${g2}π. Le secteur représente ${r2}π : ${g2}π = ${f} du tour: 360° · ${f} = <b>${a}°</b>.`,
  ],

  // ── Statistiques (effectifs n<sub>i</sub>) ──
  ds_q: d => `Calcule la moyenne, la variance et l’écart type de la série: ${d}. (Variance et écart type avec deux décimales.)`,
  ds_f: ["Moyenne", "Variance", "Écart type"],
  ds_s: (m, sq, n, v, s, sum, tot, sqs, ssq, exact) => `Moyenne = (${sum}) / ${n} = ${tot} / ${n} = ${m}. Carrés des écarts à la moyenne: ${sq}; leur somme est ${ssq}. Variance = ${ssq} / ${n} ${exact ? "=" : "≈"} <b>${v}</b>. Écart type = √(${ssq} / ${n}) ${window.WA.H.eq(Math.sqrt(ssq / n), 2)} <b>${s}</b>.`,
  cv_q: (d, s) => `La série ${d} a un écart type de ${s}. Calcule le coefficient de variation, en pourcentage. (Une décimale.)`,
  cv_s: (s, m, cv) => `CV = (écart type / moyenne) × 100 = (${s} / ${m}) × 100 ≈ <b>${cv} %</b>.`,
  dt2_q: t => `Calcule la moyenne, la variance et l’écart type de la série de ce tableau, avec la formule simplifiée (deux décimales):${t}`,
  dt2_s: (xf, sx, N, m, x2f, sx2, a, b, v, s) => `N = ${N}. Moyenne: (${xf}) / ${N} = ${sx} / ${N} = <b>${m}</b>. Formule simplifiée: variance = Σn<sub>i</sub>x<sub>i</sub>² / N − x̄². Σn<sub>i</sub>x<sub>i</sub>² = ${x2f} = ${sx2}; ${sx2} / ${N} ${window.WA.H.eq(sx2 / N, 4)} ${a} et x̄² = ${b}: variance ${window.WA.H.eq(sx2 / N - (sx / N) ** 2, 2)} <b>${v}</b>. Écart type ${window.WA.H.eq(Math.sqrt(sx2 / N - (sx / N) ** 2), 2)} <b>${s}</b>.`,
  ft_table: (vals, fs) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:8px 0"><tr><th ${B}>Valeur x<sub>i</sub></th>${vals.map(v => `<td ${B}>${v}</td>`).join("")}</tr><tr><th ${B}>Effectif n<sub>i</sub></th>${fs.map(f => `<td ${B}>${f}</td>`).join("")}</tr></table>`;
  },
  ag_table: (cls, fs) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:8px 0"><tr><th ${B}>Classe</th>${cls.map(c => `<td ${B}>${c}</td>`).join("")}</tr><tr><th ${B}>Effectif n<sub>i</sub></th>${fs.map(f => `<td ${B}>${f}</td>`).join("")}</tr></table>`;
  },
  ag_q: [
    t => `Calcule la moyenne de cette série regroupée en classes (avec deux décimales):${t}`,
    t => `Quelle est la classe modale de cette série regroupée en classes?${t}`,
    t => `Quelle est la classe qui contient la médiane de cette série?${t}`,
    t => `Quelle est la médiane de la série de ce tableau?${t}`,
  ],
  ag_s: [
    (mk, xf, sx, N, m, e) => `Chaque classe est représentée par son centre (le milieu de la classe): ${sl(mk)}. Σn<sub>i</sub>x<sub>i</sub> = ${xf} = ${sx}, et N = ${N}. Moyenne ≈ ${sx} / ${N} ${e} <b>${m}</b>.`,
    (c, f) => `La classe modale est celle qui a le plus grand effectif: <b>${c}</b>, avec ${f} données.`,
    (N, h, acc, c) => `La moitié de ${N} est ${h}. Effectifs cumulés: ${acc}. Le premier qui atteint ${h} est celui de <b>${c}</b>: c’est la classe qui contient la médiane.`,
    (N, h, acc, ent, pos, me) => `N = ${N}; la moitié est ${h}. Effectifs cumulés: ${acc}. ${ent ? `Comme ${h} est entier, la médiane est la moyenne des données de rang ${pos} et ${pos + 1}` : `La donnée du milieu est celle de rang ${Math.ceil(pos)}`}: médiane = <b>${me}</b>.`,
  ],
  mu_ctx: [
    ["Une cité scolaire compte", ["Collégiens", "Lycéens", "Élèves de lycée professionnel"], "élèves"],
    ["Un club sportif compte", ["Enfants", "Adolescents", "Adultes"], "adhérents"],
    ["Une entreprise compte", ["Employés de production", "Employés de bureau", "Vendeurs"], "salariés"],
  ],
  mu_q: (g, N, names, n, u) => `${g} ${N[0]} ${lc(names[0])}, ${N[1]} ${lc(names[1])} et ${N[2]} ${lc(names[2])}. On veut un échantillon stratifié proportionnel de ${n} ${u}. Combien faut-il en choisir dans chaque groupe?`,
  mu_s: (sum, T, names, N, ps, m, n) => `Total: ${sum} = ${T}. Chaque groupe a dans l’échantillon la même proportion que dans la population: ${names.map((nm, i) => `${nm}: ${N[i]}/${T} = ${ps[i]} → ${ps[i]} · ${n} = <b>${m[i]}</b>`).join("; ")}. Vérification: ${m.join(" + ")} = ${n}.`,
  sesgo_q: q => `${q} L’échantillon est-il biaisé?`,
  sesgo_o: ["Oui, il est biaisé", "Non, c’est un bon échantillon"],
  sesgo: [
    ["Pour savoir si les repas de la cantine plaisent, on interroge seulement les élèves qui se resservent.", 1, "<b>Oui</b>: ceux qui se resservent sont justement ceux qui aiment le plus; l’échantillon ne représente pas tout le monde."],
    ["Pour estimer la taille moyenne des élèves d’un collège, on mesure seulement les élèves de 6e.", 1, "<b>Oui</b>: les élèves de 6e sont les plus jeunes et les plus petits; ils ne représentent pas tout le collège."],
    ["Pour savoir si les gens utilisent les transports en commun, on interroge les personnes qui sortent d’un parking de voitures.", 1, "<b>Oui</b>: les personnes qui sortent d’un parking sont venues en voiture; les usagers des transports en commun n’apparaissent presque pas."],
    ["Une influenceuse demande dans ses stories « Tu aimes mon nouveau parfum? » et 92 % répondent oui.", 1, "<b>Oui</b>: seuls ses abonnés répondent, et en plus seulement ceux qui prennent la peine de voter."],
    ["Pour connaître le temps de sommeil des élèves d’un collège, on tire au sort 60 élèves parmi tous ceux de la liste de l’établissement.", 0, "<b>Non</b>: c’est un tirage au hasard; tous les élèves ont la même probabilité d’être choisis."],
    ["Pour savoir quel sport préfèrent les habitants d’un quartier, on les interroge à la sortie du stade de football après un match.", 1, "<b>Oui</b>: à la sortie d’un match, presque tout le monde est supporter de football."],
    ["Pour connaître l’avis sur un parc, on choisit un logement sur 20 dans la liste de tous les logements du quartier, en commençant par un logement tiré au hasard.", 0, "<b>Non</b>: c’est un échantillonnage systématique sur une liste de tous les habitants; il ne favorise aucun groupe."],
    ["Pour estimer le temps que les élèves d’un collège passent à faire leurs devoirs, on interroge la moitié d’une classe de 3e.", 1, "<b>Oui</b>: une seule classe d’un seul niveau ne représente pas tous les niveaux du collège."],
    ["Dans une cité scolaire qui compte 60 % de collégiens et 40 % de lycéens, on choisit au hasard 30 collégiens et 20 lycéens.", 0, "<b>Non</b>: c’est un échantillon stratifié proportionnel; chaque groupe est représenté selon sa taille."],
  ],
  cu_me: "Médiane",
  cu_q: d => `Calcule les quartiles et la médiane de la série: ${d}.`,
  cq_pos: (name, frac, n, pos, ip, ent, v) => `${name}: rang ${n} · ${frac} = ${pos}, ${ent ? `entier: moyenne des données de rang ${ip} et ${ip + 1}, <b>${v}</b>` : `non entier: la donnée de rang ${ip}, <b>${v}</b>`}.`,
  at_q: d => `Dans la série ${d}, y a-t-il une valeur aberrante? S’il y en a une, écris-la; sinon, écris 0.`,
  at_s: (d, n, steps, q1, q3, ric, k, lo, hi, out) => `Série rangée dans l’ordre croissant (N = ${n}): ${d}. Règle utilisée (celle de la leçon): on calcule le rang N × 1/4 pour Q<sub>1</sub>, N × 1/2 pour la médiane et N × 3/4 pour Q<sub>3</sub>; s’il n’est pas entier, on prend la donnée du rang entier suivant; s’il est entier, la moyenne de cette donnée et de la suivante. ${steps} Écart interquartile: Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = ${ric}; 1,5 · ${ric} = ${k}. Bornes: ${q1} − ${k} = ${lo} et ${q3} + ${k} = ${hi}. ${out !== undefined ? `${out} est en dehors de ces bornes: <b>c’est une valeur aberrante</b>.` : "Aucune donnée ne sort de ces bornes: <b>il n’y a pas de valeur aberrante</b> (réponse: 0)."}`,
  cu_s: (d, n, steps) => `Série rangée dans l’ordre croissant (N = ${n}): ${d}. Règle utilisée (celle de la leçon): on calcule le rang N × 1/4 pour Q<sub>1</sub>, N × 1/2 pour la médiane et N × 3/4 pour Q<sub>3</sub>; s’il n’est pas entier, on prend la donnée du rang entier suivant; s’il est entier, la moyenne de cette donnée et de la suivante. ${steps}`,
  ri_q2: d => `Calcule l’écart interquartile (Q<sub>3</sub> − Q<sub>1</sub>) de la série: ${d}.`,
  ri_s2: (d, n, steps, q1, q3, r) => `Série rangée dans l’ordre croissant (N = ${n}): ${d}. Règle utilisée (celle de la leçon): on calcule le rang N × 1/4 pour Q<sub>1</sub>, N × 1/2 pour la médiane et N × 3/4 pour Q<sub>3</sub>; s’il n’est pas entier, on prend la donnée du rang entier suivant; s’il est entier, la moyenne de cette donnée et de la suivante. ${steps} Écart interquartile = Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = <b>${r}</b>. C’est la largeur de la boîte dans le diagramme en boîte.`,

  // ── Probabilités ──
  pc_q: [
    s => `On lance deux dés et on additionne les points. Quelle est la probabilité que la somme soit ${s}?`,
    (dado, n) => dado ? `On lance un dé ${n} fois. Quelle est la probabilité d’obtenir au moins un 6?` : `On lance ${n} pièces. Quelle est la probabilité d’obtenir au moins une fois face?`,
    j => `On lance trois pièces. Quelle est la probabilité d’obtenir face exactement ${j} fois?`,
    (ev, cara) => `On lance un dé et une pièce. Quelle est la probabilité d’obtenir ${ev} et ${cara ? "face" : "pile"}?`,
  ],
  pc_ev: [["un 4", 1], ["un 6", 1], ["un nombre pair", 3], ["un multiple de 3", 2], ["un nombre supérieur à 4", 2], ["un nombre inférieur à 5", 4], ["un nombre impair", 3], ["un 1 ou un 2", 2]],
  pc_s: [
    (s, f, v, cs) => { const c = cs.map(cp); return `Il y a 6 · 6 = 36 issues équiprobables. ${f === 1 ? `Une seule donne une somme de ${s}: ${c[0]}` : `${f} donnent une somme de ${s}: ${c.slice(0, -1).join(", ")} et ${c[c.length - 1]}`}. P = ${fin(`${f}/36`, v)}.`; },
    (dado, n, num, den, v) => dado ? `Il est plus simple de passer par l’événement contraire: n’obtenir aucun 6. À chaque lancer, la probabilité de ne pas obtenir 6 est 5/6, et les lancers sont indépendants: (5/6)<sup>${n}</sup> = ${num}/${den}. Ainsi, P(au moins un 6) = 1 − ${num}/${den} = ${fin(`${den - num}/${den}`, v)}.` : `Il est plus simple de passer par l’événement contraire: aucune fois face (que des pile), (1/2)<sup>${n}</sup> = 1/${den}. Ainsi, P(au moins une fois face) = 1 − 1/${den} = ${fin(`${den - 1}/${den}`, v)}.`,
    (j, c, v) => `Il y a 2 · 2 · 2 = 8 issues, et ${c} ${c === 1 ? "donne" : "donnent"} face exactement ${j} fois: P = ${fin(`${c}/8`, v)}.`,
    (ev, cara, c, v) => `Les deux expériences sont indépendantes: on multiplie. P(${ev}) = ${c}/6 et P(${cara ? "face" : "pile"}) = 1/2: P = ${c}/6 · 1/2 = ${fin(`${c}/12`, v)}.`,
  ],
  ar_q: (r, b, rep, k) => `Un sac contient ${r} boules rouges et ${b} boules bleues. On tire deux boules ${rep ? "avec remise (on remet la première avant de tirer la seconde)" : "sans remise"}. Quelle est la probabilité ${["que les deux soient rouges", "d’obtenir une boule de chaque couleur", "d’obtenir au moins une boule rouge"][k]}?`,
  ar_s0r: (r, t, v, raw) => `Avec remise, le contenu du sac ne change pas: P = ${r}/${t} · ${r}/${t} = ${fin(raw, v)}.`,
  ar_s0: (r, t, v, raw) => `Sans remise, au second tirage il reste une boule rouge de moins: P = ${r}/${t} · ${r - 1}/${t - 1} = ${fin(raw, v)}.`,
  ar_s1r: (r, b, t, v, one, raw) => `Deux chemins de l’arbre: rouge-bleue et bleue-rouge. On multiplie le long de chaque chemin et on additionne les chemins: P = ${r}/${t} · ${b}/${t} + ${b}/${t} · ${r}/${t} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s1: (r, b, t, v, one, raw) => `Deux chemins de l’arbre: rouge-bleue et bleue-rouge. On multiplie le long de chaque chemin et on additionne les chemins: P = ${r}/${t} · ${b}/${t - 1} + ${b}/${t} · ${r}/${t - 1} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s2: (b, t, rep, aa, raw, v) => `Il est plus simple de passer par l’événement contraire: les deux boules sont bleues. P(BB) = ${b}/${t} · ${rep ? b : b - 1}/${rep ? t : t - 1} = ${aa}. Ainsi, P(au moins une rouge) = 1 − ${aa} = ${fin(raw, v)}.`,
  ad_ctx: [["Une basketteuse", "ses lancers francs"], ["Un footballeur", "ses penalties"], ["Une joueuse de tennis", "ses premiers services"]],
  ad_q: (who, what, p, k) => `${who} réussit ${p} % de ${what}. ${who.startsWith("Un ") ? "S’il" : "Si elle"} en tente deux, quelle est la probabilité ${["d’en réussir exactement un", "d’en réussir au moins un", "de n’en réussir aucun", "de réussir les deux"][k]}? (En écriture décimale.)`,
  ad_s: [
    (p, q, pp, pq, qq, a) => `Arbre à deux niveaux: réussite (${p}) ou échec (${q}). Exactement une réussite: réussite-échec ou échec-réussite. P = ${p} · ${q} + ${q} · ${p} = ${pq} + ${pq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Il est plus simple de passer par l’événement contraire: deux échecs, ${q} · ${q} = ${qq}. P(au moins une réussite) = 1 − ${qq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Deux échecs: on multiplie le long du chemin échec-échec, ${q} · ${q} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Deux réussites: on multiplie le long du chemin réussite-réussite, ${p} · ${p} = <b>${a}</b>.`,
  ],
  pt_ctx: [
    [(a, y, z) => `Il pleut ${a} % des jours. S’il pleut, le bus est en retard ${y} % du temps; s’il ne pleut pas, ${z} % du temps. Quelle est la probabilité que le bus soit en retard un jour quelconque?`, ["il pleut", "il ne pleut pas", "en retard"]],
    [(a, y, z) => `${a} % des élèves d’un collège viennent à vélo. Parmi ceux qui viennent à vélo, ${y} % arrivent avant 8 h 15; parmi les autres, ${z} %. Quelle est la probabilité qu’un élève choisi au hasard arrive avant 8 h 15?`, ["il vient à vélo", "il ne vient pas à vélo", "avant 8 h 15"]],
    [(a, y, z) => `Dans une usine, la machine A fabrique ${a} % des pièces et la machine B le reste. ${y} % des pièces de A sont défectueuses, et ${z} % de celles de B. Quelle est la probabilité qu’une pièce prise au hasard soit défectueuse?`, ["elle vient de A", "elle vient de B", "défectueuse"], 10],
  ],
  pt_q: (f, a, y, z) => f(a, y, z),
  pt_s: (ev, a, y, pa, a2, z, pb, t) => `Arbre: d’abord, ${ev[0]} (${a}) ou ${ev[1]} (${a2}); ensuite, « ${ev[2]} » ou non. Deux chemins mènent à « ${ev[2]} »: ${a} · ${y} = ${pa} et ${a2} · ${z} = ${pb}. On additionne: P = ${pa} + ${pb} = <b>${t}</b>.`,
  un_q: (N, a, b) => `On choisit au hasard un nombre entier de 1 à ${N}. Soit A = « multiple de ${a} » et B = « multiple de ${b} ». Calcule P(A ∪ B), la probabilité que ce soit un multiple de ${a} ou de ${b}.`,
  un_s: (N, a, b, nA, nB, both, l, raw, v) => `P(A) = ${nA}/${N} et P(B) = ${nB}/${N}. Les multiples des deux (multiples de ${l}) seraient comptés deux fois: A ∩ B = {${both.join("; ")}}, P(A ∩ B) = ${both.length}/${N}. P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = (${nA} + ${nB} − ${both.length})/${N} = ${fin(raw, v)}.`,
  un_deck: 52,   // jeu de 52 cartes (comme la 4e)
  un_bar: [["un cœur", 13, "une figure", 12, 3], ["un carreau", 13, "un as", 4, 1], ["un pique", 13, "un 7", 4, 1], ["une figure", 12, "un as", 4, 0], ["un trèfle", 13, "un roi", 4, 1], ["un as", 4, "un 7", 4, 0], ["un cœur", 13, "un valet", 4, 1]],
  ub_q: (x, y) => `On tire une carte d’un jeu de 52 cartes (les figures sont le valet, la dame et le roi). Quelle est la probabilité que ce soit ${x} ou ${y}?`,
  ub_s: (x, nx, y, ny, nxy, raw, v) => `P(${art(x)}) = ${nx}/52 et P(${art(y)}) = ${ny}/52. ${nxy ? `${nxy === 1 ? "Une carte est" : `${nxy} cartes sont`} les deux à la fois: il ne faut pas ${nxy === 1 ? "la" : "les"} compter deux fois. P = ${nx}/52 + ${ny}/52 − ${nxy}/52 = ${fin(raw, v)}.` : `Les deux événements sont incompatibles (aucune carte n’est les deux à la fois): P = ${nx}/52 + ${ny}/52 = ${fin(raw, v)}.`}`,
  co_table: (a, b, c, d) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    const row = (h, xs) => `<tr><th ${B}>${h}</th>${xs.map(x => `<td ${B}>${x}</td>`).join("")}</tr>`;
    return `<table style="border-collapse:collapse;margin:8px 0">${row("", ["Fait du sport", "Ne fait pas de sport", "Total"]).replace(/<td /g, "<th ").replace(/<\/td>/g, "</th>")}${row("Garçons", [a, b, a + b])}${row("Filles", [c, d, c + d])}${row("Total", [a + c, b + d, a + b + c + d])}</table>`;
  },
  co_q: [
    t => `Dans un collège, on a demandé aux élèves s’ils font du sport:${t}On choisit au hasard un élève qui fait du sport. Quelle est la probabilité que ce soit un garçon?`,
    t => `Dans un collège, on a demandé aux élèves s’ils font du sport:${t}On choisit un garçon au hasard. Quelle est la probabilité qu’il fasse du sport?`,
    t => `Dans un collège, on a demandé aux élèves s’ils font du sport:${t}On choisit au hasard un élève qui ne fait pas de sport. Quelle est la probabilité que ce soit une fille?`,
  ],
  co_s: [
    (a, n, v) => `On ne compte que les élèves qui font du sport (${n}), et parmi eux ${a} sont des garçons: P<sub>sport</sub>(garçon) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `On ne compte que les garçons (${n}), et parmi eux ${a} font du sport: P<sub>garçon</sub>(sport) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `On ne compte que les élèves qui ne font pas de sport (${n}), et parmi eux ${a} sont des filles: P<sub>pas de sport</sub>(fille) = ${fin(`${a}/${n}`, v)}.`,
  ],
};
// ── Mise en forme de tout ce qui sort de ces textes, hors balises HTML (sauf <b>) — comme i18n/fr/mat8.js ──
// Entiers de 4 chiffres et plus arrivés sans format → 1 000 ; espace insécable entre un nombre et son unité ; « × »
// à la place du « · » du code ; espace fine avant ; : ! ? et % collés ; insécable dans « ».
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /([\dπ](?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const typo = s => g4(s).replace(UNIT, "$1 ").replace(/·/g, "×")
  .replace(/(?<=[^\s  ])(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, " ;")
  .replace(/(?<=[^\s  ])([:!?])(?=[\s<)]|$)/g, " $1")
  .replace(/(\d)[  ]?%/g, "$1 %")
  .replace(/«[   ]?/g, "« ").replace(/[   ]?»/g, " »");
const fx = s => typeof s === "string" ? s.replace(/(<\/(?:sup|sub|span)>)([;:!?])(?=[\s<]|$)/g, "$1 $2")   // 7<sup>6</sup>; → espace fine
  .split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : typo(p)).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
