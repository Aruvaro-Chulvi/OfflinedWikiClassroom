/* WikiAula — textes de gen/mat12u7.js (Mathématiques, Terminale · analyse et probabilités), en français de France.
   Créé par le G de Terminale (2026-12-11). Consignes à l’infinitif (lycée), solutions avec « on ».
   Intervalles ]a ; b[ et [a ; b] ; asymptote oblique y = mx + p ; théorème de Bolzano (TVI), théorème de Rolle,
   théorème des accroissements finis, règle de L’Hôpital, tableau de Horner ; primitives usuelles, intégration par
   parties, changement de variable, éléments simples, théorème fondamental de l’analyse, relation de Chasles ;
   P_B(A), 𝓑(n ; p), 𝓝(μ ; σ), correction de continuité, « centrer et réduire ».
   Adaptations (incidencias_mat12_G.md) : jeu de 52 cartes au lieu du jeu espagnol de 40 cartes (4 as, 13 cœurs,
   12 figures) ; note d’examen sur 20 (𝓝(12,4 ; 3) au lieu de N(6,2 ; 1,5) sur 10) ; instituto → lycée.
   Typographie : même enveloppement que i18n/fr/mat12u1.js. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const ecT = z => parseFloat(String(z).replace(",", ".")) < 2 ? "écart type" : "écarts types";   // 1,645 écart type, 2,33 écarts types
const S = G.m12 = G.m12 || {};
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const pn = n => n < 0 ? `(${neg(n)})` : String(n);
const ps = s => String(s).startsWith("−") ? `(${s})` : String(s);                 // « −3 » → « (−3) »
const tn = s => String(s).replace("−", "-").replace(",", "{,}").replace(/^(\d)(\d{3})(?!\d)/, "$1\\,$2");   // nombre dans le LaTeX
const BIN = (n, p) => `$\\mathcal{B}(${n}\\,;${tn(p)})$`;
const NOR = (m, s) => `$\\mathcal{N}(${tn(m)}\\,;${tn(s)})$`;
const PB = (a, b) => `P<sub>${b}</sub>(${a})`;                                        // P_B(A)
const T = {
  ord_l: "p",   // ordonnée à l’origine de y = mx + p : case et LaTeX du code
  lc_bz_q: f => `Soit ${f}. Sur lequel de ces intervalles le théorème de Bolzano garantit-il l’existence d’une racine?`,
  lc_bz_qe: (eq, f) => `Pour savoir où l’équation ${eq} a une solution, on fait tout passer dans un membre: ${f} = 0. Sur lequel de ces intervalles le théorème de Bolzano garantit-il l’existence d’une solution?`,
  lc_bz_why: ["La fonction f est une somme de fonctions continues sur ℝ, donc elle est continue sur tout intervalle fermé", "La fonction f est une somme de fonctions continues pour x &gt; 0 (ln x n’est défini que là), donc elle est continue sur tout intervalle [a; b] avec a &gt; 0", "La fonction f est une différence de fonctions continues sur ℝ, donc elle est continue sur tout intervalle fermé", "La fonction f est polynomiale, donc elle est continue sur tout intervalle fermé"],
  lc_bz_s: (why, a, b, vals) => `${why}. Valeurs aux bornes des intervalles proposés: ${vals.replace(/, (?=f\()/g, "; ")}. Ce n’est que sur [${a}; ${b}] que f(${a}) et f(${b}) sont de signes contraires: d’après le théorème de Bolzano, il existe au moins une racine dans <b>]${a}; ${b}[</b>. Sur les autres intervalles, f ne change pas de signe (et le théorème ne garantit rien).`,
  lc_bz2_q: (eq, a, b) => `Pour démontrer avec le théorème de Bolzano que l’équation ${eq} a une solution dans ]${a}; ${b}[, on l’écrit sous la forme f(x) = 0. Que valent f(${a}) et f(${b})? (Arrondir au centième.)`,
  lc_bz2_s: (eq, f, why, a, fa, b, fb) => `1. On fait tout passer dans un membre: ${eq} équivaut à ${f} = 0. 2. ${why}. 3. f(${a}) = <b>${fa}</b> et f(${b}) ≈ <b>${fb}</b>: ils sont de signes contraires. 4. D’après le théorème de Bolzano, il existe c ∈ ]${a}; ${b}[ tel que f(c) = 0, c’est-à-dire une solution de l’équation.`,
  lc_lim_q: e => `Calculer ${e}.`,
  lc_rf0: " (avec des zéros pour les termes manquants)",
  lc_rf: (a, cs, s1, s2, s3) => `Tableau de Horner avec ${a} sur les coefficients ${cs}: on abaisse le 1; ${s1}; ${s2}; ${s3} (reste 0)`,
  lc_ru_s: (a, rf, cq, den, lim, v) => `En remplaçant x par ${a}, on obtient 0/0, donc le numérateur et le dénominateur sont divisibles par (x − ${ps(a)}). ${rf}: le quotient est ${cq}. Le dénominateur: ${den}. Après simplification par le facteur commun: ${lim} = <b>${v}</b>.`,
  lc_lat_q: (f, a) => `Soit ${f}. Que valent la limite à gauche et la limite à droite en x = ${a}, dans cet ordre?`,
  lc_lat_o: ["+∞ et +∞", "+∞ et −∞", "−∞ et +∞", "−∞ et −∞"],
  lc_lat_s: (xa, a, k, sq) => `En remplaçant, on obtient ${k}/0: la limite est infinie et son signe dépend de celui de chaque facteur. Le numérateur tend vers ${k}. ` + (sq ? `Le dénominateur est un carré: il tend vers 0 par valeurs positives des deux côtés. ` : `Le dénominateur, ${xa}, tend vers 0 par valeurs négatives à gauche (x &lt; ${a}) et par valeurs positives à droite (x &gt; ${a}). `) + `À gauche et à droite: `,
  lc_rt_s: (minus, k2, b, c, den, v) => (minus ? `Si x &lt; 0, x = −√(x²): en divisant le numérateur et le dénominateur par x, on divise par x² sous la racine et le signe change: ` : `Si x &gt; 0, x = √(x²): en divisant le numérateur et le dénominateur par x, on divise par x² sous la racine: `) + `le quotient est ${minus ? "−" : ""}√(${k2} + ${b}/x²)/(${den}), qui tend vers ${minus ? "−" : ""}√${k2}/${ps(c)} = <b>${v}</b>.`,
  lc_cj_s: (bx, b, v, bt, bf) => `C’est une forme indéterminée ∞ − ∞ avec une racine: on multiplie et on divise par l’expression conjuguée. (√(x² ${bx}) − x)(√(x² ${bx}) + x) = x² ${bx} − x² = ${bt}, donc il reste ${bt}/(√(x² ${bx}) + x). En divisant par x: ${b}/(√(1 ${bf}) + 1) → ${b}/2 = <b>${v}</b>.`,
  lc_e_q: e => `${e} est une forme indéterminée du type 1<sup>∞</sup>, égale à e<sup>L</sup>. Que vaut L?`,
  lc_e_s: (g, L) => `Avec le nombre e: la limite vaut e<sup>L</sup>, où L = lim g × (f − 1), f étant la base et g l’exposant. g × (f − 1) = ${g}. Donc <b>L = ${L}</b>.`,
  lc_as_eq: f => `Soit ${f}. Quelles sont les asymptotes horizontales de sa courbe? Écrire la valeur de y quand x → +∞ et quand x → −∞.`,
  lc_as_es: (a, b, c, bc) => `Quand x → +∞, eˣ devient aussi grand qu’on veut: en divisant le numérateur et le dénominateur par eˣ, ${b === "0" ? a : `(${a} + ${ps(b)} × e<sup>−x</sup>)`}/(1 + ${c === 1 ? "" : c + " × "}e<sup>−x</sup>) → ${a}: asymptote <b>y = ${a}</b>. Quand x → −∞, eˣ → 0: (0 + ${ps(b)})/(0 + ${c}) = ${bc}: asymptote <b>y = ${bc}</b>. On étudie chaque côté séparément.`,
  lc_as_oq: f => `Soit ${f}. Sa courbe admet une asymptote oblique y = mx + p. Calculer m et p.`,
  lc_as_os: (m, n, y, div, den) => `${m}; ${n}. L’asymptote a pour équation <b>${y}</b>. (Raccourci: par division euclidienne, ${div}, et le reste divisé par ${den} tend vers 0.)`,
  lc_as_rq: (f, s) => `Soit ${f}. Sa courbe admet une asymptote oblique y = mx + p quand x → ${s}. Calculer m et p.`,
  lc_as_rs: (minus, bx, b, m, n) => (minus ? `Quand x → −∞, x est négatif: √(x²) = −x. m = lim f(x)/x = lim −√(1 ${bx.replace("x", "")}/x) = <b>−1</b>. p = lim (f(x) − mx) = lim (√(x² ${bx}) + x), de la forme ∞ − ∞: avec l’expression conjuguée, on obtient ${b}x/(√(x² ${bx}) − x), et comme √(x² ${bx}) − x ≈ −2x, p = ${b}x/(−2x) = <b>${n}</b>.` : `Quand x → +∞: m = lim f(x)/x = lim √(1 ${bx.replace("x", "")}/x) = <b>1</b>. p = lim (√(x² ${bx}) − x): avec l’expression conjuguée, on obtient ${b}x/(√(x² ${bx}) + x) → ${b}/2 = <b>${n}</b>.`) + ` Asymptote: y = ${m === 1 ? "" : "−"}x ${n.startsWith("−") ? "− " + n.slice(1) : "+ " + n}.`,
  lc_ct1_q: f => `Déterminer a pour que la fonction définie par ${f} soit continue sur ℝ.`,
  lc_ct1_s: (p, mult, k, a, arg) => `Chaque morceau est continu sur son intervalle (le logarithme l’est car ${arg} &gt; 0 quand x &gt; ${p}). Reste le point de raccordement, x = ${p}: à gauche et au point, ${mult ? `ae<sup>0</sup> = a` : `e<sup>0</sup> + a = 1 + a`}; à droite, ${k === "0" ? "ln 1 = 0" : `ln 1 ${k.startsWith("−") ? "− " + k.slice(1) : "+ " + k} = ${k}`}. En égalant, ${mult ? `<b>a = ${a}</b>` : `1 + a = ${k} → <b>a = ${a}</b>`}.`,
  lc_ct_q: f => `Déterminer a et b pour que la fonction définie par ${f} soit continue sur ℝ.`,
  lc_ct_s: (q, pq, q2b, one, K, b, p, pp, pb, p2, bp2, a) => `Chaque morceau est continu; il reste à étudier les points de raccordement, où la limite à gauche, la limite à droite et la valeur de f doivent être égales. En x = ${q}: à gauche (morceau bx²), b × ${pq}² = ${q2b}; à droite et au point, ${K}. En égalant, ${one ? `<b>b = ${b}</b>` : `${q2b} = ${K} → <b>b = ${b}</b>`}. En x = ${p}: à gauche (morceau x + a), ${p} + a; à droite et au point, b × ${pp}² = ${pb} × ${p2} = ${bp2}. En égalant, ${p} + a = ${bp2} → <b>a = ${a}</b>.`,
  dv_der_q: f => `Déterminer a et b pour que la fonction définie par ${f} soit dérivable sur ℝ.`,
  dv_der_s: (c, pc, c2, k, b, bck, v, a) => `D’abord, la continuité en x = ${c} (dérivable implique continue): à gauche, ${pc}² + a = ${c2} + a; à droite, b × ${pc}${k}. Ensuite, la dérivabilité: f′(x) = 2x à gauche et b à droite, donc 2 × ${pc} = b → <b>b = ${b}</b>. En remplaçant b dans la condition de continuité: ${c2} + a = ${bck} = ${v} → <b>a = ${a}</b>.`,
  dv_derexp_s: (c0, ek, k, ka, eqb, b) => `D’abord, la continuité en x = 0: à gauche, ae<sup>0</sup> = a; à droite, 0 + 0 + ${ps(c0)} = ${c0}. Donc <b>a = ${c0}</b>. Ensuite, la dérivabilité: f′(x) = ${k}ae<sup>${ek}</sup> à gauche (dérivée d’une fonction composée) et 2x + b à droite; en x = 0, ${ka} = 0 + b, donc ${eqb} → <b>b = ${b}</b>.`,
  dv_dep_f: ["Côté de la base (m)", "Hauteur (m)"],
  dv_abs_q: (f, x0) => `La fonction définie par ${f} est-elle dérivable en x = ${x0}?`,
  dv_abs_s: [
    (k, k2, k2x) => `On supprime la valeur absolue en étudiant le signe de l’expression à l’intérieur près de x = ${k}: x² − ${k2} est négatif à gauche et positif à droite. À gauche, f(x) = ${k2} − x² et le nombre dérivé à gauche vaut −2 × ${k} = −${k2x}; à droite, f(x) = x² − ${k2} et le nombre dérivé à droite vaut ${k2x}. Ils sont différents (point anguleux): f <b>n’est pas</b> dérivable en ${k}.`,
    (k, k2, k2x) => `À gauche de ${k}, |x − ${k}| = −(x − ${k}) et f(x) = −(x − ${k})², avec f′(x) = −2(x − ${k}) → 0; à droite, f(x) = (x − ${k})², avec f′(x) = 2(x − ${k}) → 0. Les nombres dérivés à gauche et à droite valent tous deux 0: f <b>est</b> dérivable en ${k} (elle est continue et sa courbe n’a pas de point anguleux).`,
    (k, k2, k2x) => `Près de x = 0, x² − ${k2} est négatif (il vaut −${k2} en 0), donc f(x) = ${k2} − x² sur tout un voisinage de 0: c’est une fonction polynôme, f <b>est</b> dérivable en 0, avec f′(0) = 0. (Les seuls points douteux sont x = ±${k}, où l’expression à l’intérieur s’annule.)`],
  dv_rp_q: (f, p, L) => `Déterminer a, b et c pour que la fonction définie par ${f} vérifie les hypothèses du théorème de Rolle sur [0; ${L}].`,
  dv_rp_s: (p, L, p2, p2x, a, b, c, x0) => `Il faut imposer trois conditions. Continuité en x = ${p}: ${p2} + ${p === 1 ? "" : p}a = ${p === 1 ? "" : p}b + c. Dérivabilité en x = ${p}: f′ vaut 2x + a à gauche et b à droite, donc ${p2x} + a = b. Et f(0) = f(${L}): 0 = ${L}b + c. En remplaçant b et c = −${L}b dans la première et en isolant a: <b>a = ${a}</b>, <b>b = ${b}</b> et <b>c = ${c}</b>. Alors, pour x &lt; ${p}, f′(x) = 2x + a s’annule en ${x0}, qui est dans ]0; ${L}[: c’est le réel que garantit le théorème de Rolle.`,
  dv_hip_q: (f, a, b) => `Quelle hypothèse du théorème de Rolle n’est pas vérifiée par la fonction définie par ${f} sur [${a}; ${b}]?`,
  dv_hip_o: ["f n’est pas continue sur l’intervalle", "f n’est pas dérivable sur l’intervalle", "f(a) ≠ f(b)", "Aucune: elles sont toutes vérifiées"],
  dv_hip_s: [
    (k, a, b) => `f(${a}) = f(${b}) et f est continue (la valeur absolue l’est), mais en x = ${k} la courbe a un point anguleux: les nombres dérivés à gauche et à droite valent −1 et 1. C’est la <b>dérivabilité</b> qui n’est pas vérifiée.`,
    (k, a, b) => `En x = ${k}, qui est dans [${a}; ${b}], le dénominateur s’annule: f n’est pas définie et tend vers +∞. C’est la <b>continuité</b> qui n’est pas vérifiée (et le théorème de Rolle ne garantit rien, bien que f(${a}) = f(${b})).`,
    (k, a, b, fa, fb) => `C’est une fonction polynôme, donc continue et dérivable; mais f(${a}) = ${fa} et f(${b}) = ${fb} sont différents: c’est <b>f(a) = f(b)</b> qui n’est pas vérifiée.`,
    (k, a, b, fa, fb, v, fd) => `C’est une fonction polynôme (continue et dérivable) et f(${a}) = f(${b}) = ${v}: <b>toutes</b> les hypothèses sont vérifiées. D’après le théorème de Rolle, il existe un réel c tel que f′(c) = 0: ${fd} s’annule au sommet de la parabole, qui est dans l’intervalle.`],
  dv_nsol_q: e => `Combien de solutions réelles l’équation ${e} admet-elle?`,
  dv_nsol_s: (m3, m, mm, fa, mp, fb, three, q) => `Avec f(x) = x³ − ${m3}x ${q}: f′(x) = 3x² − ${m3} ne s’annule qu’en x = ${mm} et x = ${mp}. D’après le théorème de Rolle, entre deux racines de f il y aurait une racine de f′, donc f a <b>au plus 3</b> racines, une sur chacun des intervalles ]−∞; ${mm}[, ]${mm}; ${mp}[ et ]${mp}; +∞[. f(${mm}) = ${fa} et f(${mp}) = ${fb}. ` + (three ? `f(${mm}) &gt; 0 &gt; f(${mp}), et f va de −∞ à +∞: d’après le théorème de Bolzano, il y a une racine sur chaque intervalle. <b>3 solutions</b>.` : `Ces deux valeurs sont de même signe, donc f ne change de signe que sur un des intervalles (Bolzano) et ne s’annule pas sur les autres (elle y est strictement monotone): <b>1 solution</b>.`),
  dv_tvm_q: (f, a, b) => `Soit ${f} sur [${a}; ${b}]. Déterminer le réel c que garantit le théorème des accroissements finis.`,
  dv_tvm_s: (a, b, chord, m, fd, eq, c, extra, e = "=") => `Hypothèses: f est une fonction polynôme, donc continue sur [${a}; ${b}] et dérivable sur ]${a}; ${b}[. Taux d’accroissement (pente de la corde): (f(${b}) − f(${a}))/(${b} − ${ps(a)}) = ${chord} = ${m}. Comme ${fd}, on cherche c tel que f′(c) = ${m}: ${eq} → <b>c ${e} ${c}</b>, qui est dans ]${a}; ${b}[.${extra ? " " + extra : ""}`,
  dv_tvm_par: "(Pour une parabole, c est toujours le milieu de l’intervalle.)",
  dv_tvm_cub: (b, c) => `(La racine négative, c ≈ −${c}, est en dehors de l’intervalle.)`,
  dv_dec: " (Arrondir au centième si le résultat n’est pas exact.)",
  dv_tvm_raiz: (a, b, chord, m, sc, c) => `Hypothèses: √x est continue sur [${a}; ${b}] et dérivable sur ]${a}; ${b}[ (elle n’est pas dérivable en x = 0, qui n’est pas à l’intérieur). Taux d’accroissement (pente de la corde): (√${b} − √${a})/(${b} − ${a}) = ${chord} = ${m}. Comme f′(x) = 1/(2√x), on cherche c tel que 1/(2√c) = ${m}: 2√c = ${m.replace("1/", "")}, √c = ${sc} → <b>c = ${c}</b>, qui est dans ]${a}; ${b}[.`,
  dv_rolle_q: (f, a, b) => `La fonction définie par ${f} vérifie f(${a}) = f(${b}). Déterminer le réel c de ]${a}; ${b}[ que garantit le théorème de Rolle.`,
  dv_rolle_s: (a, b, fd, eq, c) => `Hypothèses: f est une fonction polynôme (continue sur [${a}; ${b}] et dérivable sur ]${a}; ${b}[) et f(${a}) = f(${b}). D’après le théorème de Rolle, il existe c tel que f′(c) = 0: ${fd}, et ${eq} → <b>c = ${c}</b>, qui est dans ]${a}; ${b}[.`,
  dv_lh_q: e => `Calculer ${e}.`,
  dv_lhe_q: e => `${e} est une forme indéterminée du type 1<sup>∞</sup>, égale à e<sup>L</sup>. Calculer L en passant au logarithme.`,
  dv_lh2_s: [
    k => k === 1 ? `C’est une forme indéterminée 0 × ∞. On fait passer x au dénominateur et on garde le logarithme au numérateur (il se dérive facilement): x ln x = ln x / (1/x), de la forme ∞/∞. Par la règle de L’Hôpital: (1/x)/(−1/x²) = −x → <b>0</b>.` : `C’est une forme indéterminée 0 × ∞. On fait passer la puissance au dénominateur et on garde le logarithme au numérateur (il se dérive facilement): x<sup>${k}</sup> ln x = ln x / x<sup>−${k}</sup>, de la forme ∞/∞. Par la règle de L’Hôpital: (1/x)/(−${k}x<sup>−${k + 1}</sup>) = −x<sup>${k}</sup>/${k} → <b>0</b>.`,
    () => `C’est une forme indéterminée ∞ − ∞: on réduit au même dénominateur, (eˣ − 1 − x)/(x(eˣ − 1)), de la forme 0/0. Par la règle de L’Hôpital: (eˣ − 1)/(eˣ − 1 + xeˣ), encore de la forme 0/0. On recommence: eˣ/(2eˣ + xeˣ) → <b>1/2</b>.`,
    (a, ax, a2, L) => `Si la limite vaut e<sup>L</sup>, L est la limite du logarithme: ln((cos ${ax})<sup>1/x²</sup>) = ln(cos ${ax})/x², de la forme 0/0. Par la règle de L’Hôpital: (−${a === 1 ? "" : a}sin ${ax}/cos ${ax})/(2x) = −${a === 1 ? "" : a}tan ${ax}/(2x), encore de la forme 0/0. On recommence: −${a2}/(2cos² ${ax}) → −${a2}/2. <b>L = ${L}</b>.`],
  dv_lhp_qa: e => `Pour quelle valeur de a la limite ${e} est-elle finie?`,
  dv_lhp_qv: e => `Sachant que a est la valeur pour laquelle ${e} est finie, calculer cette limite.`,
  dv_lhp_s: (ex, k, kc, v) => `En remplaçant x par 0, le numérateur vaut ${ex ? "1 + 0 − 1" : "ln 1 + 0"} = 0 pour tout a: c’est une forme 0/0. Par la règle de L’Hôpital: (${ex ? `${kc === "1" ? "" : kc}e<sup>${kc === "1" ? "" : kc}x</sup>` : `${kc}/(1 + ${kc === "1" ? "" : kc}x)`} + a)/(2x). Le dénominateur tend vers 0 et le numérateur vers ${kc} + a: s’il n’est pas nul, la limite est infinie. Pour qu’elle soit finie, il faut de nouveau une forme 0/0: <b>a = −${k}</b>. Avec a = −${k}, par la règle de L’Hôpital une deuxième fois: ${ex ? `${k * k === 1 ? "" : k * k}e<sup>${kc === "1" ? "" : kc}x</sup>/2 → ${k * k}/2` : `(−${k * k}/(1 + ${kc === "1" ? "" : kc}x)²)/2 → −${k * k}/2`}: la limite vaut <b>${v}</b>.`,
  dv_lh_s: [
    (num, b, end) => `Forme indéterminée 0/0. Par la règle de L’Hôpital, on dérive le numérateur et le dénominateur: ${b === "1" ? num : `(${num})/${b}`} → ${end}.`,
    (num, b, end) => `Forme indéterminée 0/0. Par la règle de L’Hôpital, on dérive le numérateur et le dénominateur: ${b === "1" ? num : `(${num})/${b}`} → ${end}.`,
    (num, b, end) => `Forme indéterminée 0/0 (ln 1 = 0). Par la règle de L’Hôpital: la dérivée du numérateur est ${num} et celle du dénominateur, ${b}: ${b === "1" ? num : `(${num})/${b}`} → ${end}.`,
    (s1, c2, end) => `Forme indéterminée 0/0. Par la règle de L’Hôpital: ${s1}/(2x), qui est encore de la forme 0/0; on recommence: ${c2}/2 → ${end}.`,
    (end) => `Forme indéterminée 0/0. On applique trois fois la règle de L’Hôpital: (1 − cos x)/(3x²) → sin x/(6x) → cos x/6 → ${end}.`,
    (chain, n, end) => `Forme indéterminée ∞/∞. En appliquant la règle de L’Hôpital ${n === 1 ? "une fois" : `${n} fois`}: ${chain}. Le numérateur devient constant et le dénominateur eˣ devient aussi grand qu’on veut: → ${end}.`,
    (b, a, end) => `Forme indéterminée 0/0 (ln 1 = 0). Par la règle de L’Hôpital: 2x / (1/(x − ${b})) = 2x(x − ${b}) → 2 × ${a} × 1 = ${end}.`],
  dv_caja_min: v8 => ` Vérification: S″(x) = 2 + ${v8}/x³ &gt; 0 pour x &gt; 0: c’est bien un <b>minimum</b>.`,
  dv_cajat_q: V => `On veut fabriquer une boîte <b>avec couvercle</b>, à base carrée et de volume ${V} cm³, en utilisant le moins de matériau possible. Quelles doivent être ses dimensions?`,
  dv_cajat_s: (V, V4, x, V8) => `Avec un côté x et une hauteur h: x²h = ${V}, donc h = ${V}/x². Surface avec couvercle: S(x) = 2x² + 4xh = 2x² + ${V4}/x. S′(x) = 4x − ${V4}/x² = 0 → x³ = ${V} → <b>x = ${x} cm</b> et <b>h = ${V}/${x * x} = ${x} cm</b>: c’est un cube. Vérification: S″(x) = 4 + ${V8}/x³ &gt; 0: minimum.`,
  dv_dep_q: (V, pb, pp) => `Un réservoir sans couvercle, à base carrée, doit avoir un volume de ${V} m³. Le matériau de la base coûte ${pb} €/m² et celui des parois ${pp} €/m². Quelles dimensions rendent le coût minimal?`,
  dv_dep_s: (V, pb, pp, c4, pb2, x3, x, h, c8) => `Avec un côté x et une hauteur h: x²h = ${V}, h = ${V}/x². Coût: C(x) = ${pb}x² + ${pp === 1 ? "" : `${pp} × `}4xh = ${pb}x² + ${c4}/x. C′(x) = ${pb2}x − ${c4}/x² = 0 → x³ = ${c4}/${pb2} = ${x3} → <b>x = ${x} m</b> et <b>h = ${V}/${x * x} = ${h} m</b>. Vérification: C″(x) = ${pb2} + ${c8}/x³ &gt; 0: minimum.`,
  dv_min: "minimum", dv_max: "maximum",
  dv_es1_q: f => `Soit ${f}. Déterminer l’abscisse de son extremum local et celle de son point d’inflexion.`,
  dv_es1_f: ["Extremum (x)", "Inflexion (x)"],
  dv_es1_s: (kx, pk, t1, t2, kc, e1, e2, tipo) => `Dérivée d’un produit et d’une fonction composée: f′(x) = e<sup>${kx}</sup> + x × ${pk}e<sup>${kx}</sup> = (${t1})e<sup>${kx}</sup>. Comme l’exponentielle ne s’annule jamais, f′(x) = 0 seulement si ${t1} = 0: extremum en <b>x = ${e1}</b>. En dérivant encore: f″(x) = ${pk}e<sup>${kx}</sup> + (${t1}) × ${pk}e<sup>${kx}</sup> = ${kc}(${t2})e<sup>${kx}</sup>, qui change de signe en ${t2} = 0: inflexion en <b>x = ${e2}</b>. (À l’extremum, f″ a le signe de ${kc ? (kc === "−" ? "−1" : kc) : "1"}: c’est un ${tipo}.)`,
  dv_es2_q: f => `Soit ${f}. Déterminer les abscisses du maximum local et du minimum local de f.`,
  dv_es2_f: ["Maximum (x)", "Minimum (x)"],
  dv_es2_s: (d, fd, xmax, xmin, as) => `Ensemble de définition: ℝ \\ {${d}} (asymptote verticale x = ${d}). Dérivée d’un quotient: ${fd}. f′(x) = 0 quand le numérateur s’annule: x = ${xmax} et x = ${xmin}. Signe de f′ (le dénominateur est positif): + à gauche de ${xmax}, − entre ${xmax} et ${xmin} (sauf en x = ${d}) et + à droite de ${xmin}. Maximum en <b>x = ${xmax}</b> et minimum en <b>x = ${xmin}</b>. (La courbe admet aussi l’asymptote oblique ${as}.)`,
  dv_es3_q: (p, P) => `Déterminer a, b et c pour que la fonction f(x) = x³ + ax² + bx + c admette un point d’inflexion en x = ${p} et un extremum local au point de coordonnées ${P.replace(", ", "; ")}.`,
  dv_es3_s: (p, pp, a, q, pq, e2, b, e3, c, f2, min) => `f′(x) = 3x² + 2ax + b et f″(x) = 6x + 2a. Inflexion en ${p}: f″(${p}) = 6 × ${pp} + 2a = 0 → <b>a = ${a}</b>. Extremum en x = ${q}: f′(${q}) = 0, c’est-à-dire ${e2} → <b>b = ${b}</b>. Le point est sur la courbe: f(${q}) = ${e3} → <b>c = ${c}</b>. Vérification: f″(${q}) = ${f2} ${min ? "&gt; 0, c’est un minimum" : "&lt; 0, c’est un maximum"}.`,
  dv_tg_q: (f, x0) => `Soit ${f}. Déterminer l’équation réduite de la tangente à sa courbe au point d’abscisse ${x0}, sous la forme y = mx + p.`,
  dv_tg_s: (x0, y0, fd, m, pt, y) => `Point: f(${x0}) = ${y0}. Coefficient directeur: ${fd}, donc m = f′(${x0}) = ${m}. Tangente: ${pt}, c’est-à-dire <b>${y}</b>.`,
  dv_op1_q: k => `Quel point de la parabole d’équation y = x² est le plus proche du point A(0; ${k})? Donner son abscisse positive.`,
  dv_op1_s: (k, s2, s, ds, d0) => `Un point quelconque de la parabole est P(x; x²). Sa distance à A est √(x² + (x² − ${k})²); on minimise son carré, qui a les mêmes minimums et évite la racine: D(x) = x² + (x² − ${k})². D′(x) = 2x + 4x(x² − ${k}) = 2x(2x² − 2 × ${k} + 1) = 0 → x = 0 ou x² = ${s2}, x = ±${s}. D(±${s}) = ${s2} + 0,25 = ${ds} et D(0) = ${d0}. Comme D(x) → +∞ quand x → ±∞, la plus petite de ces valeurs est le minimum global: <b>x = ${s}</b> (et son symétrique, −${s}).`,
  dv_op2_q: f => `Un rectangle a deux sommets sur l’axe des abscisses et les deux autres sur la parabole d’équation ${f}. Quelle est son aire maximale?`,
  dv_op2_s: (c, s2, s, h, A) => `Par symétrie, les sommets sont (±x; 0) et (±x; ${c} − x²), avec 0 &lt; x &lt; √${c}. Aire: A(x) = 2x(${c} − x²) = ${2 * c}x − 2x³. A′(x) = ${2 * c} − 6x² = 0 → x² = ${s2}, x = ${s}. A″(x) = −12x &lt; 0: maximum. Base 2 × ${s} = ${2 * s}, hauteur ${c} − ${s2} = ${h}: <b>A = ${A}</b> u.a.`,
  dv_op3_q: (h, L, p1, p2) => `Une maison A est à ${h} km d’une rive rectiligne; le réservoir B est sur la rive, à ${L} km du point P de la rive le plus proche de A. La canalisation va sous l’eau de A jusqu’à un point Q de la rive (${p1} milliers d’euros par km), puis par voie de terre de Q à B (${p2} milliers d’euros par km). À quelle distance de P doit se trouver Q pour que le coût soit minimal, et quel est ce coût (en milliers d’euros)?`,
  dv_op3_f: ["Distance PQ (km)", "Coût (milliers d’euros)"],
  dv_op3_s: (p1, p2, h, L, eq, x, C0, Cm, CL) => `Avec x = PQ, 0 ≤ x ≤ ${L}: tronçon sous l’eau √(x² + ${h * h}) (théorème de Pythagore) et tronçon à terre ${L} − x. C(x) = ${p1}√(x² + ${h * h}) + ${p2}(${L} − x). C′(x) = ${p1}x/√(x² + ${h * h}) − ${p2} = 0 → ${p1}x = ${p2}√(x² + ${h * h}) → en élevant au carré, ${eq} → x = ${x}. On compare avec les valeurs aux bornes de l’intervalle: C(0) = ${C0}, C(${x}) = ${Cm}, C(${L}) ≈ ${CL}. Minimum: <b>x = ${x} km</b>, pour un coût de <b>${Cm}</b> milliers d’euros.`,
  dv_caja_q: V => `On veut fabriquer une boîte sans couvercle, à base carrée et de volume ${V} cm³, en utilisant le moins de matériau possible. Quelles doivent être ses dimensions?`,
  dv_caja_f: ["Côté de la base (cm)", "Hauteur (cm)"],
  dv_caja_s: (V, V4, x, h) => `Avec un côté x et une hauteur h: x²h = ${V}, donc h = ${V}/x². Surface: S(x) = x² + 4xh = x² + ${V4}/x. S′(x) = 2x − ${V4}/x² = 0 → x³ = ${V4 / 2} → <b>x = ${x} cm</b> et <b>h = ${String(h).replace(".", ",")} cm</b>.`,
  in_q: e => `Calculer ${e}.`,
  in_hint: "Écrire une primitive (on peut ajouter + C): x^3/3, ln|x − 2|, e^(2x)/2, −cos(3x)/3, arctan(x)…",
  in_inm_pot: (a, n, n1, r) => `Primitive usuelle d’une puissance, ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, en gardant la constante ${a} en facteur: ${a === "1" ? "" : a === "−1" ? "−" : a + " × "}x<sup>${n1}</sup>/${n1} = ${r}.`,
  in_inm_poli: "Primitive usuelle d’un polynôme: on intègre terme à terme avec ∫xⁿ dx = xⁿ⁺¹/(n + 1) (on augmente l’exposant de 1 et on divise par le nouvel exposant).",
  in_inm_log: a => `∫(1/x) dx = ln|x| + C, en gardant la constante ${a} en facteur.`,
  in_inm_exp: (a, k, c) => `∫e<sup>kx</sup> dx = e<sup>kx</sup>/k + C: en dérivant e<sup>kx</sup>, on obtient un facteur k en trop, qu’il faut compenser en divisant. Avec la constante: ${a}/${ps(k)} = ${c}.`,
  in_inm_lin: (k, f, g) => f === "exp" ? `Argument affine: ∫e<sup>ax + b</sup> dx = e<sup>ax + b</sup>/a + C (en dérivant, on obtient un facteur ${k} en trop, que l’on compense en divisant par ${k}).` : `Argument affine: ∫${f}(ax + b) dx = ${g}(ax + b)/a + C. En dérivant ${g.replace("−", "")}(${k}x + b), on obtient un facteur ${k} en trop (dérivée d’une fonction composée), donc on divise par ${k}.`,
  in_inm_raiz: (a, c) => `√x = x<sup>1/2</sup>: ∫x<sup>1/2</sup> dx = x<sup>3/2</sup>/(3/2) = (2/3)x<sup>3/2</sup>. Avec la constante: ${a} × (2/3) = ${c}.`,
  in_inm_atg: a => `Dans la table des primitives usuelles, ligne de l’arc tangente: ∫1/(1 + x²) dx = arctan x + C${a === 1 ? "" : `, en gardant la constante ${a} en facteur`}.`,
  in_inm_ax: b => `Primitive de aˣ: ∫aˣ dx = aˣ/ln a + C, car (aˣ)′ = aˣ ln a. Ici, a = ${b}.`,
  in_cv_s: (u, du, sub, I, pos) => `Changement de variable: ${u}, donc ${du} et ${sub}. L’intégrale s’écrit en u: ${I} + C${pos || ""}. On revient à la variable x:`,
  in_cv_pos: " (ici, l’expression à l’intérieur est toujours positive, donc la valeur absolue est inutile)",
  in_pp_s: (u, du, dv, v, rest) => `Par intégration par parties, ∫u dv = uv − ∫v du. En deux colonnes: ${u} → on dérive → ${du}; ${dv} → on intègre → ${v} (une primitive, sans + C). On obtient ${rest}, et cette dernière primitive est usuelle.`,
  in_pp_dos: "Par intégration par parties <b>deux fois</b>. D’abord avec u = x² (du = 2x dx) et dv = eˣ dx (v = eˣ): ∫x²eˣ dx = x²eˣ − ∫2xeˣ dx. Ensuite avec u = 2x (du = 2 dx) et dv = eˣ dx: ∫2xeˣ dx = 2xeˣ − ∫2eˣ dx = 2xeˣ − 2eˣ. Au total, x²eˣ − 2xeˣ + 2eˣ:",
  in_pp_cic: "Par intégration par parties, <b>deux fois de suite</b> (on retrouve l’intégrale de départ). On note I cette intégrale. Avec u = sin x (du = cos x dx) et dv = eˣ dx (v = eˣ): I = eˣ sin x − ∫eˣ cos x dx. De nouveau, avec u = cos x (du = −sin x dx) et dv = eˣ dx: ∫eˣ cos x dx = eˣ cos x − ∫eˣ(−sin x) dx = eˣ cos x + I. Ainsi, I = eˣ sin x − eˣ cos x − I, et en isolant I: 2I = eˣ(sin x − cos x):",
  in_ra_log: (a, d) => `Primitive usuelle du type logarithme: ∫a/(x − b) dx = a ln|x − b| + C, avec a = ${a} et le dénominateur ${d}.`,
  in_ra_fac: (a, b, f) => `Le dénominateur s’annule en x = ${a} et x = ${b} (équation du second degré), donc ${f}. `,
  in_ra_ab: (dec, eq, a, A, b, B) => `Décomposition en éléments simples: ${dec}. Après multiplication par le dénominateur commun, ${eq}. Avec x = ${a}: <b>A = ${A}</b>; avec x = ${b}: <b>B = ${B}</b>. Chaque fraction donne un logarithme:`,
  in_ra_div: d => `Le degré du numérateur n’est pas inférieur à celui du dénominateur: on commence par la division, ${d}, puis on intègre chaque terme.`,
  in_ra_dob: (dec, eq, k, I) => `Racine double: ${dec}. Après multiplication par le dénominateur, ${eq}; par identification des coefficients, A = 1 et B = ${k}. La première fraction donne un logarithme et la seconde est une puissance: ${I}.`,
  in_ra_atg: (k, k2) => k === 1 ? "Dénominateur sans racine réelle: on reconnaît la ligne de l’arc tangente dans la table des primitives usuelles, ∫1/(x² + 1) dx = arctan x + C." : `Dénominateur sans racine réelle: on met ${k2} en facteur pour obtenir « quelque chose au carré plus 1 », x² + ${k2} = ${k2}[(x/${k})² + 1]. Avec u = x/${k} (dx = ${k} du): (1/${k2}) × ∫${k} du/(u² + 1) = (1/${k}) arctan u + C.`,
  in_met_q: e => `Quelle méthode utiliser pour calculer ${e}?`,
  in_met_o: ["Primitive usuelle (éventuellement en séparant ou en ajustant une constante)", "Changement de variable", "Intégration par parties", "Fraction rationnelle: décomposer en éléments simples (ou diviser)"],
  in_met_s: [
    "C’est une fonction de la table, ou une somme de telles fonctions, avec au plus un argument affine: c’est une <b>primitive usuelle</b>.",
    "On y voit une fonction et sa dérivée (à une constante près): on pose u = la fonction « intérieure » et on fait un <b>changement de variable</b>.",
    "C’est un produit de deux types différents (polynôme par exponentielle, par sinus ou par logarithme; exponentielle par sinus) ou un logarithme ou une arc tangente seuls: <b>intégration par parties</b>.",
    "C’est un quotient de polynômes: si le degré du numérateur est supérieur ou égal à celui du dénominateur, on divise; sinon, on factorise le dénominateur et on décompose en <b>éléments simples</b>."],
  id_br_q: e => `Calculer ${e}.`,
  id_dec: " (Arrondir au centième.)",
  id_br_s: (F, b, a, Fb, Fa, d, v, ng) => `Une primitive est ${F}. F(${b}) = ${Fb} et F(${a}) = ${Fa}${ng ? ` (attention aux signes quand on remplace x par un nombre négatif!)` : ""}. L’intégrale vaut F(${b}) − F(${a}) = ${d} = <b>${v}</b>.`,
  id_abs_s: (c, I, v1, v2, v) => `On supprime la valeur absolue en coupant en x = ${c}, où l’expression à l’intérieur s’annule: à gauche, elle est négative (on change son signe) et à droite, positive. ${I}. La première intégrale vaut ${v1} et la seconde ${v2} (ce sont des aires de triangles). Total: <b>${v}</b>.`,
  id_trs: [
    (a, m, r) => `Une primitive de ${a}/x est ${a === "1" ? "" : a === "−1" ? "−" : a + " "}ln x (sur [1; ${m === 1 ? "e" : `e<sup>${m}</sup>`}], x est positif). F(${m === 1 ? "e" : `e<sup>${m}</sup>`}) − F(1) = ${ps(a)} × ${m} − ${ps(a)} × 0 = <b>${r}</b>, car ln ${m === 1 ? "e" : `e<sup>${m}</sup>`} = ${m} et ln 1 = 0.`,
    (a, k, r) => `Une primitive est ${a === 1 ? "" : a}e<sup>${k === 1 ? "" : k}x</sup>${k === 1 ? "" : `/${k}`}. F(1) − F(0) = ${a === 1 ? "" : a}${k === 1 ? "(e − 1)" : `(e<sup>${k}</sup> − 1)/${k}`} ≈ <b>${r}</b>.`,
    (a, half) => `Une primitive est −${a === 1 ? "" : a}cos x. ${half ? `F(π/2) − F(0) = −${a} × 0 − (−${a} × 1) = <b>${a}</b>` : `F(π) − F(0) = −${a} × (−1) − (−${a} × 1) = ${a} + ${a} = <b>${2 * a}</b>`}.`,
    () => `Par intégration par parties (u = x, dv = eˣ dx): une primitive est xeˣ − eˣ = eˣ(x − 1). F(1) − F(0) = e × 0 − (1 × (−1)) = <b>1</b>.`,
    (b, b2, r) => `Changement de variable u = x² + 1 (du = 2x dx): une primitive est ln(x² + 1). F(${b}) − F(0) = ln ${b2} − ln 1 = ln ${b2} ≈ <b>${r}</b>.`],
  id_fu_q: f => `Soit ${f}. Déterminer les abscisses du maximum local et du minimum local de F.`,
  id_fu_s: (Fp, h, a, b) => `D’après le théorème fondamental de l’analyse, ${Fp} (on remplace t par x; il n’est pas nécessaire de calculer l’intégrale). F′ s’annule en x = ${a} et x = ${b}${h ? `, car ${h} est toujours strictement positif` : ""}. Signe de F′: + avant ${a}, − entre ${a} et ${b}, + après. F passe de croissante à décroissante en x = ${a}: <b>maximum en x = ${a}</b>; et de décroissante à croissante en x = ${b}: <b>minimum en x = ${b}</b>.`,
  id_fc_q: (G, x0) => `Soit ${G}. Calculer G′(${x0}).`,
  id_fc_s: (A, Ap, Gp, x0, cnt, v) => `G est une fonction composée: G(x) = A(x²), avec ${A}. D’après le théorème fondamental de l’analyse, ${Ap}. Par la dérivée d’une fonction composée, ${Gp}. En x = ${x0}: ${cnt} = <b>${v}</b>.`,
  id_ar_q: f => `Calculer l’aire du domaine délimité par la courbe d’équation ${f} et l’axe des abscisses.`,
  id_ar_s: (a, b, I, above, v) => `La courbe coupe l’axe des abscisses en x = ${a} et x = ${b}, et entre ces deux valeurs elle est ${above ? "au-dessus" : "au-dessous"} de l’axe. Avec une primitive: ${I}. L’aire est sa valeur absolue: <b>${v}</b> u.a.`,
  id_ar2_q: (f, g) => `Calculer l’aire du domaine délimité par les courbes d’équations ${f} et ${g}.`,
  id_ar2_s: (a, b, I, v) => `Elles se coupent là où x² est égal à l’expression de la droite: en x = ${a} et x = ${b}. Entre ces deux valeurs, la droite est au-dessus, donc on intègre « droite moins parabole »: ${I} = <b>${v}</b> u.a.`,
  id_cub_s: (k, k2, P, h, v, mh) => `x³ − ${k2 === 1 ? "" : k2}x = x(x − ${k})(x + ${k}) s’annule en x = −${k}, 0 et ${k}: il y a <b>deux domaines</b>, l’un au-dessus de l’axe et l’autre au-dessous. Une primitive est ${P}. Entre −${k} et 0, l’intégrale vaut ${h}, et entre 0 et ${k}, ${mh}: si l’on intégrait de −${k} à ${k} d’un seul coup, on obtiendrait 0. On additionne les valeurs absolues: <b>${v}</b> u.a.`,
  id_sen_q: (f, b) => `Calculer l’aire du domaine délimité par la courbe d’équation ${f} et l’axe des abscisses entre x = 0 et x = ${b}.`,
  id_sen_s: b => `sin x change de signe à chaque multiple de π: ${b === 1 ? "entre 0 et π, il y a un seul domaine, au-dessus de l’axe" : `il y a ${b} domaines, alternativement au-dessus et au-dessous de l’axe`}. Sur chacun, |∫sin x dx| = |[−cos x]| entre ses bornes = 2. Aire totale: ${b} × 2 = <b>${2 * b}</b> u.a.${b > 1 ? ` (L’intégrale de 0 à ${b}π, sans découper, vaudrait ${b % 2 ? 2 : 0}.)` : ""}`,
  id_ln_q: (f, x) => `Calculer l’aire du domaine délimité par la courbe d’équation ${f}, l’axe des abscisses et la droite d’équation ${x}.`,
  id_ln_s: (k, m, r) => `${k === 1 ? "ln x" : `${k} ln x`} s’annule en x = 1 et est positive à droite: le domaine va de 1 à e${m === 1 ? "" : `<sup>${m}</sup>`}. Une primitive de ln x, obtenue par intégration par parties, est x ln x − x. Aire = ${k === 1 ? "" : `${k} × `}[x ln x − x] entre 1 et e${m === 1 ? "" : `<sup>${m}</sup>`} = ${k === 1 ? "" : `${k} × `}(${m === 1 ? "(e − e)" : "(2e² − e²)"} − (0 − 1)) ${m === 1 ? "=" : "≈"} <b>${r}</b> u.a.`,
  id_tg_q: p => `Calculer l’aire du domaine délimité par la parabole d’équation y = x², sa tangente au point d’abscisse ${p} et l’axe des abscisses.`,
  id_tg_s: (p, tg, half, a1, a2, v) => `Tangente en x = ${p}: f(${p}) = ${p * p} et f′(${p}) = ${2 * p}, donc ${tg}, qui coupe l’axe des abscisses en x = ${half}. Le domaine va de 0 à ${p}: c’est l’aire sous la parabole, ∫₀<sup>${p}</sup> x² dx = ${a1}, moins le triangle situé sous la tangente entre ${half} et ${p}, d’aire ${a2}. Aire: ${a1} − ${a2} = <b>${v}</b> u.a.`,
  id_par_q: A => `Pour quelle valeur de a &gt; 0 l’aire du domaine délimité par les courbes d’équations y = x² et y = ax vaut-elle ${A}?`,
  id_par_s: (A, a3, a) => `x² = ax pour x = 0 et x = a, et entre ces deux valeurs la droite est au-dessus: aire = ∫₀<sup>a</sup> (ax − x²) dx = a³/2 − a³/3 = a³/6. En égalant, a³/6 = ${A}, a³ = ${a3} et <b>a = ${a}</b>.`,
  id_vol_q: (f, a, b) => `Calculer le volume du solide engendré par la rotation de la courbe d’équation ${f} autour de l’axe des abscisses, entre x = ${a} et x = ${b}. Écrire le résultat sous la forme kπ: que vaut k?`,
  id_vol_s: (I, v) => `V = π∫f(x)² dx: ${I} = <b>${v}</b>.`,
  id_pr_q: (data, e) => `Sachant que ${data.replace(",\\; ", "\\quad\\text{et}\\quad ")}, calculer ${e}.`,
  id_pr_s: [
    (p, q, r) => `Relation de Chasles: ${neg(p)} + ${pn(q)} = <b>${neg(r)}</b>.`,
    (p, q, r, e) => `Quand on échange les bornes, l’intégrale change de signe, et d’après la relation de Chasles: ${e} = −(${neg(p)} + ${pn(q)}) = <b>${neg(r)}</b>.`,
    () => "Si les deux bornes sont égales, l’intégrale est <b>0</b>.",
    (p, q, r) => `Par linéarité, les constantes sortent de l’intégrale: 3 × ${pn(p)} = <b>${neg(r)}</b>.`],
  pr_maq: ["la machine A", "la machine B", "la machine C"],
  pr_desc: (m, p, d) => `${m} fabrique ${p} % des pièces, et ${d} % d’entre elles sont défectueuses`,
  pr_tot_q: d => `Dans une usine, ${d}. On choisit une pièce au hasard: quelle est la probabilité qu’elle soit défectueuse? (Arrondir au millième si nécessaire.)`,
  pr_tot_s: (steps, pre, t, v, exact) => `Arbre: branches qui mènent à une pièce défectueuse (D): ${steps}. Formule des probabilités totales (on additionne les branches): ${pre} = ${exact ? `<b>${t}</b>` : `${t} ≈ <b>${v}</b>`}.`,
  pr_bay_q: (d, m) => `Dans une usine, ${d}. On choisit une pièce au hasard et elle est défectueuse: quelle est la probabilité qu’elle ait été fabriquée par ${m}? (Arrondir au dix-millième si nécessaire.)`,
  pr_bay_s: (steps, sum, L, pm, pd, path, t, v, exact) => `Arbre: branches qui mènent à une pièce défectueuse (D): ${steps}. ${sum}. Formule de Bayes (la branche de ${L} divisée par la somme de toutes les branches): ${PB(L, "D")} = P(${L}) × ${PB("D", L)}/P(D) = ${pm} × ${pd}/${t} = ${path}/${t} ${exact ? "=" : "≈"} <b>${v}</b>.`,
  pr_ms_q: (n, p) => `Une variable aléatoire X suit la loi binomiale ${BIN(n, p)}. Quelles sont l’espérance et l’écart type de la loi normale qui l’approche?`,
  pr_ms_s: (n, p, mu, sd, q, npq) => `μ = np = ${n} × ${p} = <b>${mu}</b> et σ = √(np(1 − p)) = √(${n} × ${p} × ${q}) = √${String(npq).replace(".", ",")} = <b>${sd}</b>.`,
  pr_ok_q: (n, p) => `Peut-on approcher la loi binomiale ${BIN(n, p)} par une loi normale?`,
  pr_ok_s: (n, p, np, nq, ok) => `La condition est np ≥ 5 et n(1 − p) ≥ 5. np = ${n} × ${p} = ${np} et n(1 − p) = ${nq}: ` + (ok ? "les deux conditions sont vérifiées, <b>oui</b>." : "l’une des deux valeurs est inférieure à 5, <b>non</b> (la loi binomiale est trop concentrée près d’une extrémité pour ressembler à une courbe en cloche)."),
  pr_ap_q: (n, p, ask, datos) => `X suit la loi binomiale ${BIN(n, p)}. En l’approchant par une loi normale (avec la correction de continuité), calculer P(${ask}). (Valeurs de la table: ${datos}.)`,
  pr_ap_tip2: (z1, z2) => `z₁ = ${z1} et z₂ = ${z2}`,
  pr_ap_s: (n, p, np, nq, mu, sd, ask, corr, tip, last, r) => `np = ${String(np).replace(".", ",")} ≥ 5 et n(1 − p) = ${String(nq).replace(".", ",")} ≥ 5: on peut approcher X par une variable X′ qui suit la loi ${NOR(String(mu), String(sd))}, avec μ = np et σ = √(np(1 − p)). Correction de continuité: P(${ask}) ≈ P(${corr}). En centrant et en réduisant: ${tip}. ${last.endsWith(`= ${r}`) ? last.slice(0, -r.length) + `<b>${r}</b>` : last}.`,
};
// ═════ Probabilités conditionnelles et indépendance (textes du générateur ajouté) ═════
T.CD = {
  sino: ["Oui", "Non"],
  def_q: (pi, pb) => `Si P(A ∩ B) = ${pi} et P(B) = ${pb}, que vaut ${PB("A", "B")}?`,
  def_s: (pi, pb, r) => `${PB("A", "B")} = P(A ∩ B) / P(B) = ${pi} / ${pb} = <b>${r}</b>. On divise par la probabilité de ce que l’on <b>sait</b>, B.`,
  prod_q: (pb, pab) => `Si P(B) = ${pb} et ${PB("A", "B")} = ${pab}, que vaut P(A ∩ B)? (Arrondir à quatre décimales si nécessaire.)`,
  prod_s: (pb, pab, r) => `Règle du produit: P(A ∩ B) = P(B) × ${PB("A", "B")} = ${pb} × ${pab} = <b>${r}</b>.`,
  // [ce que l’on sait, condition] et [ce que l’on demande, condition]
  dadoB: [["un nombre supérieur à 2", x => x > 2], ["un nombre supérieur à 3", x => x > 3], ["un nombre pair", x => x % 2 === 0], ["un nombre impair", x => x % 2 === 1], ["un nombre inférieur à 5", x => x < 5], ["un nombre premier", x => [2, 3, 5].includes(x)]],
  dadoA: [["pair", x => x % 2 === 0], ["un multiple de 3", x => x % 3 === 0], ["6", x => x === 6], ["premier", x => [2, 3, 5].includes(x)], ["supérieur à 4", x => x > 4], ["impair", x => x % 2 === 1]],
  dado_q: (b, a) => `On lance un dé et on obtient ${b}. Quelle est la probabilité que ce nombre soit ${a}? (Sous forme de fraction a/b.)`,
  dado_s: (B, AB, n, m, r) => `Sachant ce qui est sorti, les issues possibles se réduisent à {${B.replace(/, /g, "; ")}}: ${m}, équiprobables. Parmi elles, celles qui conviennent sont {${AB.replace(/, /g, "; ")}}: ${n}. P = ${`${n}/${m}` === r ? `<b>${r}</b>` : `${n}/${m} = <b>${r}</b>`}.`,
  ind_q: (pa, pb, pu) => `P(A) = ${pa}, P(B) = ${pb} et P(A ∪ B) = ${pu}. Les événements A et B sont-ils indépendants?`,
  ind_s: (pa, pb, pu, pi, pp, ind) => `P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${pa} + ${pb} − ${pu} = ${pi}, et P(A) × P(B) = ${pa} × ${pb} = ${pp}. ${ind ? "Ces deux nombres sont égaux: A et B <b>sont</b> indépendants." : "Ces deux nombres sont différents: A et B <b>ne sont pas</b> indépendants."}`,
  // [événement des lignes, événement des colonnes, noms des lignes, noms des colonnes]
  tablas: [["S", "L", ["Fait du sport (S)", "Ne fait pas de sport"], ["Porte des lunettes (L)", "Ne porte pas de lunettes"]], ["M", "P", ["A la moyenne en maths (M)", "N’a pas la moyenne en maths"], ["A la moyenne en physique (P)", "N’a pas la moyenne en physique"]],
    ["D", "H", ["Prend son petit-déjeuner chez lui (D)", "Ne le prend pas chez lui"], ["Arrive à l’heure (H)", "N’arrive pas à l’heure"]], ["V", "L", ["Vient à vélo (V)", "Ne vient pas à vélo"], ["Habite loin (L)", "Habite près"]]],
  total: "Total",
  p: (x, y) => `$P_{${y}}(${x})$`,
  p1: x => `$P(${x})$`,
  leyenda: (n1, f, n2, c) => `${n1} = « ${f.replace(/ \(.*\)$/, "").toLowerCase()} » et ${n2} = « ${c.replace(/ \(.*\)$/, "").toLowerCase()} »`,
  tabla_q: (tot, ley, txt) => `Le tableau croisé répartit ${tot} élèves (${ley}). On choisit un élève au hasard. Calculer <b>${txt}</b> (sous forme de fraction a/b).`,
  tabla_s: (k, txt, n, d, r) => `${k === 3 ? "On regarde le total de sa ligne" : "On ne regarde que la ligne ou la colonne de ce que l’on <b>sait</b> (la condition)"}: ${txt} = ${`${n}/${d}` === r ? `<b>${r}</b>` : `${n}/${d} = <b>${r}</b>`}.`,
  aparatos: [["alarmes", 1], ["détecteurs de fumée", 0], ["pompes à eau", 1], ["groupes électrogènes de secours", 0]],
  alarma_q: (w, f, ps) => `Un immeuble est équipé de ${ps.length} ${w} indépendant${f ? "e" : ""}s, qui tombent en panne avec les probabilités ${ps.slice(0, -1).join("; ")} et ${ps[ps.length - 1]}. Quelle est la probabilité qu’au moins ${f ? "une" : "un"} fonctionne? (Arrondir à quatre décimales si nécessaire.)`,
  alarma_s: (f, prod, all, r, e) => `Le contraire de « au moins ${f ? "une" : "un"} fonctionne » est « ${f ? "toutes" : "tous"} tombent en panne ». Par indépendance: P(${f ? "toutes" : "tous"} en panne) = ${prod} = ${all}. P = 1 − ${all} ${e} <b>${r}</b>.`,
  // [ce que l’on tire, favorables, total, féminin]
  extrac: [["deux as d’un jeu de 52 cartes (4 as)", 4, 52, 0], ["deux cœurs d’un jeu de 52 cartes (13 cœurs)", 13, 52, 0], ["deux boules rouges d’une urne contenant 5 boules rouges et 7 noires", 5, 12, 1], ["deux bonbons à la fraise d’un sachet contenant 6 bonbons à la fraise et 4 au citron", 6, 10, 0], ["deux figures d’un jeu de 52 cartes (12 figures)", 12, 52, 1]],
  extr_q: (w, repl, f) => `On tire ${w}, ${f ? "l’une après l’autre" : "l’un après l’autre"}, ${repl ? `avec remise (on remet ${f ? "la première" : "le premier"} avant de tirer ${f ? "la seconde" : "le second"})` : "sans remise"}. Quelle est la probabilité de cet événement? (Sous forme de fraction a/b.)`,
  extr_s: (g, t, repl, r, f) => repl ? `Avec remise, le second tirage ne dépend pas du premier: (${g}/${t}) × (${g}/${t}) = <b>${r}</b>.` : `Règle du produit: la probabilité que ${f ? "la première" : "le premier"} convienne est ${g}/${t}; sachant que c’est le cas, il en reste ${g - 1} qui conviennent parmi ${t - 1}, d’où ${g - 1}/${t - 1}. P = (${g}/${t}) × (${g - 1}/${t - 1}) = <b>${r}</b>.`,
  dados_q: (s, six) => `On lance deux dés. Sachant que la somme vaut ${s}, quelle est la probabilité ${six ? "d’avoir obtenu au moins un 6" : "que les deux nombres soient égaux"}? (Sous forme de fraction a/b.)`,
  dados_s: (s, list, n, m, r) => `Les issues de somme ${s} sont ${list.replace(/\((\d),(\d)\)/g, "($1; $2)")}: ${m}, équiprobables. ${n} d’entre elles vérifient la condition. P = ${n}/${m}${`${n}/${m}` === r ? "" : ` = ${r}`}.`.replace(/P = ([^.]*)\.$/, "P = <b>$1</b>."),
  dm_u: "$P(A\\cup B)$", dm_n: "$P(\\overline{A}\\cap\\overline{B})$", dm_c: "$P_{\\overline{B}}(\\overline{A})$",
  dm_q: (pa, pb, pab, what) => `P(A) = ${pa}, P(B) = ${pb} et ${PB("A", "B")} = ${pab}. Calculer ${what}. (Arrondir à quatre décimales si nécessaire.)`,
  dm_s: (w, pa, pb, pab, pi, pu, nn, nb, c, e) => `D’abord, P(A ∩ B) = P(B) × ${PB("A", "B")} = ${pb} × ${pab} = ${pi}. Ensuite, P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${pa} + ${pb} − ${pi} = ${w === 0 ? `<b>${pu}</b>` : pu}.` + (w >= 1 ? ` « Ni A ni B » est le contraire de « A ou B » (loi de De Morgan): $P(\\overline{A}\\cap\\overline{B})$ = 1 − P(A ∪ B) = 1 − ${pu} = ${w === 1 ? `<b>${nn}</b>` : nn}.` : "") + (w === 2 ? ` Et $P_{\\overline{B}}(\\overline{A}) = \\frac{P(\\overline{A}\\cap\\overline{B})}{P(\\overline{B})}$ = ${nn}/${nb} ${e} <b>${c}</b>.` : ""),
  incomp_q: (pa, pb) => `A et B sont deux événements incompatibles, avec P(A) = ${pa} et P(B) = ${pb}. Sont-ils indépendants?`,
  incomp_s: (pa, pb, pp) => `Comme ils sont incompatibles, P(A ∩ B) = 0, mais P(A) × P(B) = ${pa} × ${pb} = ${pp} ≠ 0: ils <b>ne sont pas</b> indépendants. Si l’un se réalise, on est sûr que l’autre ne s’est pas réalisé.`,
};
// ═════ Probabilités de Terminale (textes de pr.binomial, pr.normal et pr.densidad) ═════
T.BI = {
  // [contexte (sujet + succès), p]
  ctx: [["Un joueur de basket réussit 70 % de ses lancers francs", 0.7], ["5 % des pièces fabriquées par une usine sont défectueuses", 0.05], ["Un médicament guérit 80 % des patients", 0.8],
    ["10 % des passagers munis d’un billet ne se présentent pas à l’embarquement", 0.1], ["Une graine germe avec une probabilité de 0,6", 0.6], ["20 % des élèves d’un lycée viennent à vélo", 0.2],
    ["Un archer touche le centre de la cible dans 40 % des cas", 0.4], ["15 % des courriels reçus dans une boîte de messagerie sont des publicités", 0.15]],
  n_q: (txt, c) => `${txt} (on appelle « succès » cet événement). Combien d’épreuves faut-il au minimum pour que la probabilité d’obtenir au moins un succès soit supérieure ou égale à ${c}?`,
  n_s: (p, q, c, r, l, n, a, b) => `Avec n épreuves, P(au moins un succès) = 1 − P(aucun succès) = 1 − ${q}ⁿ. On veut 1 − ${q}ⁿ ≥ ${c}, c’est-à-dire ${q}ⁿ ≤ ${r}. En passant au logarithme (et comme ln ${q} est négatif, l’inégalité change de sens): n ≥ ln ${r} / ln ${q} ≈ ${l}. Le plus petit entier qui convient est <b>n = ${n}</b>. (Vérification: ${q}<sup>${n - 1}</sup> ≈ ${a} est encore supérieur à ${r}, et ${q}<sup>${n}</sup> ≈ ${b} ne l’est plus.)`,
  ms_q: (txt, n) => `${txt}. On observe ${n} cas au hasard et X compte les succès. Que valent l’espérance et l’écart type de X? (Arrondir au centième.)`,
  ms_s: (n, p, q, mu, npq, sd, ex) => `X suit la loi binomiale ${BIN(n, p)}: n épreuves indépendantes avec la même probabilité de succès. μ = E(X) = np = ${n} × ${p} = <b>${mu}</b> et σ = √(np(1 − p)) = √(${n} × ${p} × ${q}) = √${npq} ${ex ? "=" : "≈"} <b>${sd}</b>.`,
  eq_q: (txt, n, k) => `${txt}. Si l’on observe ${n} cas au hasard, quelle est la probabilité d’obtenir exactement ${k} succès? (Arrondir à quatre décimales.)`,
  eq_s: (n, p, k, c, q, nk, v) => `X suit la loi binomiale ${BIN(n, p)}. P(X = ${k}) = $\\binom{${n}}{${k}}$ × ${p}<sup>${k}</sup> × ${q}<sup>${nk}</sup> = ${c} × ${p}<sup>${k}</sup> × ${q}<sup>${nk}</sup> ≈ <b>${v}</b>. ($\\binom{${n}}{${k}}$ compte les façons de placer ${k === 1 ? "le succès" : `les ${k} succès`} parmi les ${n} épreuves.)`,
  w: ["au moins", "plus de", "au plus", "moins de"],
  rel: [k => `X ≥ ${k}`, k => `X &gt; ${k}, c’est-à-dire X ≥ ${k + 1}`, k => `X ≤ ${k}`, k => `X &lt; ${k}, c’est-à-dire X ≤ ${k - 1}`],
  tr_q: (txt, n, w, k) => `${txt}. Si l’on observe ${n} cas au hasard, quelle est la probabilité d’obtenir ${w} ${k} succès? (Arrondir à quatre décimales.)`,
  tr_s: (n, p, w, k, rel, xs, terms, v, one) => `X suit la loi binomiale ${BIN(n, p)}. Traduction: « ${w} ${k} » correspond à ${rel} (pour une loi binomiale, &gt; et ≥ ne sont pas la même chose). ${one ? `Seule compte la valeur ${xs}: P(${xs}) = <b>${v}</b>.` : `On compte ${xs}: ${terms}. En additionnant: <b>${v}</b>.`}`,
};
T.NO = {
  // [contexte, μ, σ, unité]
  ctx: [["La taille des élèves d’un lycée", 170, 8, "cm"], ["La masse des paquets de riz d’une machine d’emballage", 1000, 12, "g"], ["La note sur 20 obtenue à une épreuve d’examen", 12.4, 3, "points"],
    ["L’autonomie des batteries d’un modèle de téléphone portable", 30, 4, "h"], ["La durée du trajet d’un bus sur sa ligne", 45, 5, "min"], ["La température maximale de juillet dans une ville", 32, 3, "°C"]],
  d_q: (txt, mu, sd, rel, datos) => `${txt} suit la loi normale ${NOR(mu, sd)}. Calculer P(${rel}). (Valeurs de la table: ${datos}.)`,
  d_s: (mu, sd, w, x1, z1, x2, z2, P1, P2, v) => `On centre et on réduit, Z = (X − μ)/σ: z = (${x1} − ${mu})/${sd} = ${z1}${w === 2 ? ` et z = (${x2} − ${mu})/${sd} = ${z2}` : ""}. ` + [
    `P(X ≤ ${x1}) = P(Z ≤ ${z1}) = ${String(P1) === String(v) ? "" : `${P1} = `}<b>${v}</b>${z1.startsWith("−") ? " (par symétrie, 1 moins la valeur de la table)" : ""}.`,
    `P(X ≥ ${x1}) = 1 − P(Z ≤ ${z1}) = 1 − ${P1} = <b>${v}</b>.`,
    `P = P(Z ≤ ${z2}) − P(Z ≤ ${z1}) = ${P2} − ${P1} = <b>${v}</b>.`][w] + (z1.startsWith("−") && w !== 0 ? ` (Avec z négatif, P(Z ≤ ${z1}) = 1 − P(Z ≤ ${z1.slice(1)}), par symétrie de la courbe en cloche.)` : ""),
  i_q: (txt, mu, sd, pct, dato) => `${txt} suit la loi normale ${NOR(mu, sd)}. Quelle valeur n’est dépassée que dans ${pct} % des cas? (Valeur de la table: ${dato}.)`,
  i_s: (pct, c, z, mu, sd, x, u) => `C’est un problème inverse: on connaît la probabilité et on cherche la valeur. Être dépassé dans ${pct} % des cas signifie P(X ≤ x) = ${c}. Dans la table, on cherche ${c} <b>à l’intérieur</b> et on lit le z correspondant: z ≈ ${z}. En revenant à X, x = μ + zσ = ${mu} + ${z} × ${sd} ≈ <b>${x}</b> ${u}.`,
  c_q: (txt, mu, sd, pc, dato) => `${txt} suit la loi normale ${NOR(mu, sd)}. Déterminer l’intervalle centré sur l’espérance qui contient ${pc} % des cas. (Valeur de la table: ${dato}.)`,
  c_f: ["Borne inférieure", "Borne supérieure"],
  c_s: (pc, cola, tail, z, mu, sd, zs, a, b) => `Si ${pc} % des cas sont au centre, il en reste ${cola} % dans chaque queue: la borne supérieure laisse au-dessous d’elle une proportion de ${tail}, donc z = ${z}. L’intervalle est μ ± zσ = ${mu} ± ${z} × ${sd} = ${mu} ± ${zs}: <b>[${a}; ${b}]</b>.`,
  p_q: (txt, p1, x1, p2, x2, datos) => `${txt} suit une loi normale. ${p1} % des cas sont au-dessous de ${x1} et ${p2} % au-dessus de ${x2}. Déterminer μ et σ (arrondir au dixième). (Valeurs de la table: ${datos}.)`,
  p_s: (x1, z1, x2, z2, d, zs, s, m) => `On centre et on réduit chaque donnée avec le z de la table: ${x1} est à ${z1} ${ecT(z1)} au-dessous de l’espérance et ${x2}, à ${z2} ${ecT(z2)} au-dessus. Ainsi, μ − ${z1}σ = ${x1} et μ + ${z2}σ = ${x2}. En soustrayant: ${zs}σ = ${d}, σ ≈ <b>${s}</b>, et μ = ${x1} + ${z1}σ ≈ <b>${m}</b>.`,
};
T.DE = {
  k_q: (f, I) => `La variable aléatoire X a pour densité ${f} sur ${I.replace(", ", "\\,;")} (et 0 en dehors). Que vaut k?`,
  k_s: (n, a, n1, an, k) => `L’aire totale sous une densité vaut 1: ∫₀<sup>${a}</sup> kx${n === 1 ? "" : "²"} dx = k[x<sup>${n1}</sup>/${n1}]₀<sup>${a}</sup> = k × ${an}/${n1} = 1, donc <b>k = ${k}</b>.`,
  p_q: (f, I, b) => `La variable aléatoire X a pour densité ${f} sur ${I.replace(", ", "\\,;")} (et 0 en dehors). Calculer P(X ≤ ${b}).`,
  p_s: (I, v) => `La probabilité est l’aire sous la courbe de la densité: ${I} = <b>${v}</b>.`,
  m_q: (f, I) => `La variable aléatoire X a pour densité ${f} sur ${I.replace(", ", "\\,;")} (et 0 en dehors). Calculer son espérance μ.`,
  m_s: (I, m) => `μ = ∫ xf(x) dx: ${I} = <b>${m}</b>.`,
};
const DR = t => t.replace(/(?<![A-Za-z\\])d([xtuv])(?![A-Za-z])/g, "\\mathrm{d}$1");   // d romaine dans les intégrales (C)
const FF = t => DR(t).replace(/(?<![A-Za-z\\]|\\mathrm\{)e(?=\^)/g, "\\mathrm{e}");   // e romain (glossaire §1, comme les leçons)
// ── Mise en forme (comme i18n/fr/mat10.js ; « · » laissé par le code → « × » ; espace fine après $…$) ──
const FORMULA = /(\$(?!\d[\d.,{}]*[,;:.]?\s+[A-Za-zÀ-ÿ]{2,})[^$\n]+?\$)/;
const g4 = s => s.replace(/(?<![\d√∛∜]|\d[.,]|overline">)\d{4,}(?!\d|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /([\dπ](?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const dots = s => s.replace(/ · /g, " × ").replace(/(?<=[\d)²³⁴])·(?=[\d(−√])/g, " × ").replace(/(?<=\d)·(?=[A-Za-z])/g, "").replace(/·/g, " × ");
const typo = s => dots(g4(s).replace(UNIT, "$1 "))
  .replace(/(?<=[^\s  ])(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, " ;")
  .replace(/(?<=[^\s  ])([:?])(?=[\s<)]|$)/g, " $1")
  .replace(/(?<=[^\s  \d)])!(?=[\s<)]|$)/g, " !")
  .replace(/(\d)[  ]?%/g, "$1 %")
  .replace(/«[   ]?/g, "« ").replace(/[   ]?»/g, " »");
const fx = s => typeof s === "string" ? s.replace(/\$([;:?!])(?=[\s<]|$)/g, (m, c) => "$ " + c).split(FORMULA).map((t, j) => j % 2 ? FF(t)
    : t.replace(/(<\/(?:sup|sub|span)>)([;:?])(?=[\s<]|$)/g, "$1 $2")
      .split(/(<(?!\/?b>)[\s\S]*?>)/).map((q, i) => i % 2 ? q : typo(q)).join("")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object" && !(v instanceof RegExp)) wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
