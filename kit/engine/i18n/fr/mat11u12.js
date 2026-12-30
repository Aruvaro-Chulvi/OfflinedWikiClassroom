/* WikiAula — textes de gen/mat11u12.js (Mathématiques, 1re · unité 12 : statistiques et probabilités), en français de France.
   Créé par le G de 2de (2026-11-25) avec les seules clés de m11.es.correl, que citent les leçons de 2de.
   Complété par le G de 1re (2026-12-10) : toutes les clés de es/mat11u12.js (consignes à l’infinitif, comme au lycée).
   Typographie : même enveloppement que i18n/fr/mat10.js (espaces fines, insécables, 1 000, « × »). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
// ── Ajouté par le G de 1re (2026-12-10) : droite de régression de y en x (y = mx + p, point moyen G), covariance
// s_xy, espérance, variance, écart type, loi binomiale 𝓑(n ; p), loi normale 𝒩(μ ; σ), dénombrement (arrangements
// A_m^n, n-uplets, permutations, combinaisons binom(m, n)), probabilités. Listes de nombres avec « ; ».
const LS = s => String(s).replace(/, /g, "; ");
const BIN = (n, p) => `$\\mathcal{B}(${n}\\,;${String(p).replace(",", "{,}")})$`, NOR = (m, s) => `$\\mathcal{N}(${m}\\,;${s})$`;
const CB = (m, n) => `$\\binom{${m}}{${n}}$`, PW = (v, e) => e === 1 ? v : `${v}^{${e}}`;
const PR = (m, n) => Array.from({ length: n }, (_, i) => m - i).join(" · ");
const T = {
  es_rg_q: (xb, yb, sx2, sxy) => `Pour une série statistique à deux variables, on connaît les moyennes x̄ = ${xb} et ȳ = ${yb}, la variance de x, s<sub>x</sub>² = ${sx2}, et la covariance, s<sub>xy</sub> = ${sxy}. Déterminer la droite de régression de y en x, d’équation y = mx + p.`,
  es_rg_f: ["m", "p"],
  es_rg_s: (sxy, sx2, m, sub, n) => `Coefficient directeur: m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = <b>${m}</b>. La droite passe par le point moyen G(x̄; ȳ): p = ȳ − mx̄ = ${sub} = <b>${n}</b>.`,
  es_est_q: (xb, yb, sx2, sxy, x0) => `Pour une série statistique à deux variables, on connaît: x̄ = ${xb}; ȳ = ${yb}; s<sub>x</sub>² = ${sx2}; s<sub>xy</sub> = ${sxy}. Utiliser la droite de régression de y en x pour estimer la valeur de y quand x = ${x0}.`,
  es_est_s: (m, yb, xb, x0, y0, sub) => `m = s<sub>xy</sub>/s<sub>x</sub>² = ${m}. La droite a pour équation y − ${yb} = ${m}(x − ${xb}); pour x = ${x0}: y = ${sub} = <b>${y0}</b>.`,
  es_cov_q: (xs, ys) => `Calculer la covariance de la série x: ${LS(xs)}; y: ${LS(ys)} (chaque x est associé au y de même rang). Arrondir au centième.`,
  es_cov_s: (mx, my, mxy, c, sg, sub, ex, exc) => `x̄ ${ex ? "=" : "≈"} ${mx}; ȳ ${ex ? "=" : "≈"} ${my}; la moyenne des produits xy ${ex ? "est" : "vaut environ"} ${mxy}. s<sub>xy</sub> = (moyenne des xy) − x̄ȳ ${ex ? "=" : "≈"} ${sub} ${exc ? "=" : "≈"} <b>${c}</b>. ${sg > 0 ? "Elle est positive: quand x augmente, y a tendance à augmenter." : sg < 0 ? "Elle est négative: quand x augmente, y a tendance à diminuer." : "Elle est nulle: il n’y a pas de tendance linéaire."}`,
  es_di_q: (xs, ps) => `Une variable aléatoire X prend les valeurs x<sub>i</sub> = ${xs} avec les probabilités p<sub>i</sub> = ${ps}. Calculer p et l’espérance μ = E(X).`,
  es_di_s: (p, terms, mu) => `La somme des probabilités vaut 1, donc <b>p = ${p}</b>. L’espérance est μ = E(X) = Σ x<sub>i</sub>p<sub>i</sub> = ${terms} = <b>${mu}</b>.`,
  es_bi_q: (n, p, k) => `X suit la loi binomiale ${BIN(n, p)}. Calculer P(X = ${k}) (arrondir au dix-millième).`,
  es_bi_s: (n, k, c, p, q, nk, r, e) => `P(X = k) = $\\binom{n}{k}\\,p^k(1-p)^{n-k}$, avec 1 − p = ${q}: P(X = ${k}) = ${c} · ${p}<sup>${k}</sup> · ${q}<sup>${nk}</sup> ${e} <b>${r}</b>.`,
  es_bi1_q: (n, p) => `On répète ${n} fois, de façon indépendante, une expérience dont la probabilité de succès est ${p}. Quelle est la probabilité d’obtenir au moins un succès? (Arrondir au dix-millième.)`,
  es_bi1_s: (q, n, r, e) => `Il est plus simple de passer par l’événement contraire (« aucun succès »): P(X ≥ 1) = 1 − P(X = 0) = 1 − ${q}<sup>${n}</sup> ${e} <b>${r}</b>.`,
  es_bi2_q: (n, p, ge) => `X suit la loi binomiale ${BIN(n, p)}. Calculer ${ge ? "P(X ≥ 2), la probabilité d’obtenir au moins deux succès" : "P(X ≤ 1), la probabilité d’obtenir au plus un succès"} (arrondir au dix-millième).`,
  es_bi2_s: (n, p, q, n1, p0, p1, le, ge, r, e) => `« Au plus un » signifie 0 ou 1 succès: P(X ≤ 1) = P(X = 0) + P(X = 1) = ${q}<sup>${n}</sup> + ${n} · ${p} · ${q}<sup>${n1}</sup> ${e} ${p0} + ${p1} ${e} ${ge ? le : `<b>${le}</b>`}` + (ge ? `. « Au moins deux » est l’événement contraire: P(X ≥ 2) = 1 − P(X ≤ 1) ${e} 1 − ${le} = <b>${r}</b>.` : "."),
  VA: {
    q: (xs, ps) => `Une variable aléatoire X prend les valeurs x<sub>i</sub> = ${xs} avec les probabilités p<sub>i</sub> = ${ps}. Calculer son espérance μ, sa variance σ² et son écart type σ (arrondir σ² et σ au centième).`,
    s: (t1, mu, t2, m2, v, sd, v2, e) => `μ = Σ x<sub>i</sub>p<sub>i</sub> = ${t1} = <b>${mu}</b>. Pour la variance, on calcule d’abord Σ x<sub>i</sub>²p<sub>i</sub> = ${t2} = ${m2}, puis on soustrait μ² (c’est l’étape que l’on oublie le plus souvent): σ² = ${m2} − ${mu}² = ${v2 ? `${v} ≈ <b>${v2}</b>` : `<b>${v}</b>`}. Enfin, σ = √σ² ${e} <b>${sd}</b>.`,
    ev: [["un 6", 1], ["un 5 ou un 6", 2], ["un nombre pair", 3], ["un nombre premier", 3], ["un 1 ou un 2", 2], ["un multiple de 3", 2], ["un 1", 1]],
    jq: (c, g, ev) => `Une partie coûte ${c} €: on lance un dé et, si l’on obtient ${ev}, on gagne ${g} €. Quel est le gain moyen du joueur par partie, en euros? (S’il perd, l’écrire avec un signe moins; arrondir au centime.)`,
    js: (g, P, c, gp, m, sg, ex) => `Gain moyen = gain · P(gagner) − mise = ${g} · ${P} − ${c} ${ex ? "=" : "≈"} ${gp} − ${c} ${ex ? "=" : "≈"} <b>${m} €</b>. ` + (sg > 0 ? "Il est positif: le jeu est favorable au joueur." : sg < 0 ? "Il est négatif: à long terme, le joueur perd; le jeu n’est pas équitable." : "Il est nul: le jeu est <b>équitable</b>."),
    jq2: (c, ev) => `Une partie coûte ${c} €: on lance un dé et, si l’on obtient ${ev}, on gagne un prix. Quel doit être le montant du prix, en euros, pour que le jeu soit équitable?`,
    js2: (P, c, g) => `Équitable signifie gain moyen nul: prix · ${P} − ${c} = 0, donc prix = ${c} ÷ (${P}) = <b>${g} €</b>.`,
  },
  CR2: {
    f: ["forte", "faible", "pratiquement nulle"],
    q0: (sxy, sx, sy) => `Pour une série statistique à deux variables, la covariance est s<sub>xy</sub> = ${sxy} et les écarts types sont s<sub>x</sub> = ${sx} et s<sub>y</sub> = ${sy}. Calculer le coefficient de corrélation r et le coefficient de détermination R² (arrondir au centième).`,
    s0: (sxy, sx, sy, pr, r, f, pos, r2, pc, exr, exr2) => `r = s<sub>xy</sub>/(s<sub>x</sub>s<sub>y</sub>) = ${sxy}/(${sx} · ${sy}) = ${sxy}/${pr} ${exr ? "=" : "≈"} <b>${r}</b>: corrélation ${f}${f === "pratiquement nulle" ? "" : pos ? " et positive" : " et négative"}. R² = r² ${exr2 ? "=" : "≈"} <b>${r2}</b>: la droite explique environ ${pc} % de la variation de y.`,
    q1: (xs, ys) => `Calculer le coefficient de corrélation r de la série x: ${LS(xs)}; y: ${LS(ys)} (chaque x est associé au y de même rang). Arrondir au centième.`,
    s1: (mx, my, mx2, vx, my2, vy, mxy, c, pmx, pmy, r, f, pos, e) => `Moyennes: x̄ = ${mx} et ȳ = ${my}. Variances: s<sub>x</sub>² = (moyenne des x²) − x̄² = ${mx2} − ${pmx}² = ${vx}; s<sub>y</sub>² = ${my2} − ${pmy}² = ${vy}. Covariance: s<sub>xy</sub> = (moyenne des xy) − x̄ȳ = ${mxy} − ${pmx} · ${pmy} = ${c}. r = s<sub>xy</sub>/(s<sub>x</sub>s<sub>y</sub>) = ${c}/√(${vx} · ${vy}) ${e} <b>${r}</b>: corrélation ${f}${f === "pratiquement nulle" ? "" : pos ? " et positive" : " et négative"}.`,
  },
  MU: {
    estratos: [["Dans un lycée, il y a", ["élèves de 2de", "de 1re", "de Terminale"]], ["Dans une usine travaillent", ["personnes dans l’équipe du matin", "dans celle de l’après-midi", "dans celle de nuit"]], ["Un club compte", ["adhérents enfants", "adolescents", "adultes"]]],
    q0: (ctx, parts, n) => `${ctx} ${parts.join(parts.length === 3 ? ", " : " et ").replace(/, ([^,]*)$/, " et $1")}. On veut prélever un échantillon stratifié proportionnel de ${n} personnes. Combien faut-il en prendre dans chaque groupe?`,
    s0: (n, N, f, list) => `Au total, il y a ${N} personnes, et l’échantillon de ${n} personnes en représente ${n}/${N} = 1/${f}. Chaque groupe y contribue proportionnellement, avec 1/${f} de son effectif: <b>${list}</b>.`,
    props: ["vont au travail à vélo", "écrivent de la main gauche", "ont un animal de compagnie", "ont lu un livre le mois dernier", "font du sport chaque semaine"],
    pers: "personnes",
    q1: (n, N, what, x) => `Dans une ville de ${N} habitants, on interroge ${n} personnes choisies au hasard, et ${x} d’entre elles ${what}. Estimer le pourcentage d’habitants qui ${what} et le nombre de personnes concernées dans toute la ville.`,
    s1: (x, n, fr, pc, N, t) => `La proportion observée dans l’échantillon est une estimation ponctuelle de celle de la population: ${x}/${n} = ${fr}, soit <b>${pc} %</b>. Dans la ville: ${fr} · ${N} ≈ <b>${t}</b> personnes (avec un autre échantillon, on obtiendrait un résultat un peu différent).`,
    medias: [["le temps, en minutes, que mettent les élèves pour venir au lycée", 5, 40, "min"], ["le nombre d’heures de sommeil par nuit", 6, 10, "h"], ["le nombre de livres lus l’an dernier", 0, 12, "livres"], ["la taille, en centimètres", 150, 185, "cm"]],
    q2: (what, vals, u) => `Dans un lycée, on veut connaître la moyenne d’une variable: ${what}. On interroge cinq élèves choisis au hasard, qui répondent ${LS(vals)}. Quelle estimation de la moyenne de tout le lycée peut-on donner?`,
    s2: (sum, s, m, u) => `La moyenne de l’échantillon est une estimation ponctuelle de la moyenne de la population: x̄ = (${sum})/5 = ${s}/5 = <b>${m} ${parseFloat(String(m).replace(",", ".")) < 2 ? u.replace(/^livres$/, "livre") : u}</b>.`,
  },
  es_bims_q: (n, p) => `Calculer l’espérance μ et l’écart type σ de la loi binomiale ${BIN(n, p)} (arrondir σ au centième).`,
  es_bims_s: (n, p, q, mu, v, sd, e) => `Pour une loi binomiale, μ = np = ${n} · ${p} = <b>${mu}</b> et σ = √(np(1 − p)) = √${v} ${e} <b>${sd}</b>.`,
  es_no_z_q: (mu, sd, a) => `X suit la loi normale ${NOR(mu, sd)}. Calculer la valeur centrée réduite z associée à x = ${a}.`,
  es_no_z_s: (a, mu, sd, z) => `z = (x − μ)/σ = (${a} − ${mu})/${sd} = <b>${z}</b>: la valeur est située à ${z} ${parseFloat(z) < 2 ? "écart type" : "écarts types"} au-dessus de la moyenne.`,
  es_no_q: [
    (mu, sd, a, b, z, ph) => `X suit la loi normale ${NOR(mu, sd)}. Calculer P(X ≤ ${a}). (Donnée: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X suit la loi normale ${NOR(mu, sd)}. Calculer P(X ≥ ${a}). (Donnée: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X suit la loi normale ${NOR(mu, sd)}. Calculer P(X ≤ ${b}). (Donnée: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X suit la loi normale ${NOR(mu, sd)}. Calculer P(${b} ≤ X ≤ ${a}). (Donnée: P(Z ≤ ${z}) = ${ph}.)`,
  ],
  es_no_s: [
    (a, b, mu, sd, z, ph, r) => `On centre et on réduit: z = (${a} − ${mu})/${sd} = ${z}. P(X ≤ ${a}) = P(Z ≤ ${z}) = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `On centre et on réduit: z = (${a} − ${mu})/${sd} = ${z}. P(X ≥ ${a}) = 1 − P(Z ≤ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `On centre et on réduit: z = (${b} − ${mu})/${sd} = −${z}. Par symétrie de la courbe en cloche, P(Z ≤ −${z}) = P(Z ≥ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Après centrage et réduction, l’intervalle devient −${z} ≤ Z ≤ ${z}. Par symétrie, P = P(Z ≤ ${z}) − (1 − P(Z ≤ ${z})) = 2 · ${ph} − 1 = <b>${r}</b>.`,
  ],
  // m11.es.recuento
  RC: {
    sit: [
      m => `Lors d’une finale, ${m} athlètes sont en course. On veut compter de combien de façons on peut attribuer les médailles d’or, d’argent et de bronze.`,
      (m, n) => `Un code secret a ${n} chiffres, qui peuvent se répéter. On veut compter combien de codes différents existent.`,
      m => `On veut compter de combien de façons on peut ranger ${m} livres différents sur une étagère.`,
      (m, n) => `Dans une classe de ${m} élèves, on doit choisir ${n} représentants, tous avec la même fonction. On veut compter combien de groupes différents on peut choisir.`,
      m => `Dans un groupe de ${m} amis, chacun serre la main de chacun des autres, une seule fois par paire. On veut compter le nombre de poignées de main.`,
      (m, n) => `On veut compter combien de « mots » de ${n} lettres distinctes (ayant un sens ou non) on peut former avec ${m} lettres.`,
      m => `On veut compter combien de drapeaux à trois bandes horizontales, de couleurs différentes, on peut faire avec ${m} couleurs.`,
      (m, n) => `Au Loto Foot, on coche 1, N ou 2 pour chacun des ${n} matchs. On veut compter combien de grilles différentes on peut remplir.`,
      m => `Dans une classe de ${m} élèves, on élit un délégué et un suppléant. On veut compter de combien de façons on peut le faire.`,
      m => `Un glacier propose ${m} parfums, et on commande une coupe de 2 boules de parfums différents. On veut compter combien de coupes différentes on peut commander.`,
    ],
    tipo_q: s => `${s} Quel outil de dénombrement faut-il utiliser?`,
    tipos: ["Arrangements", "n-uplets (arrangements avec répétition)", "Permutations", "Combinaisons"],
    cuantos: "Combien y en a-t-il?",
    tipo_s: ["On ne prend pas tous les éléments, <b>l’ordre compte</b> et il n’y a pas de répétition: <b>arrangements</b>.", "L’ordre compte et les éléments <b>peuvent se répéter</b>: <b>n-uplets</b>.",
      "On prend <b>tous</b> les éléments et seul leur ordre change: <b>permutations</b>.", "On ne prend pas tous les éléments et <b>l’ordre ne compte pas</b> (c’est un groupe): <b>combinaisons</b>."],
    cuenta: (k, m, n, r) => [`$A_{${m}}^{${n}}$ = ${PR(m, n)} = <b>${r}</b>.`, `${m}<sup>${n}</sup> = <b>${r}</b>.`,
      `${m}! = <b>${r}</b>.`, `${CB(m, n)} = (${PR(m, n)}) / ${n}! = <b>${r}</b>.`][k],
    comb_q: (m, n) => `Que vaut le coefficient binomial ${CB(m, n)} ?`,
    comb_s: (m, n, n2, r, sym) => `${sym ? `Par symétrie, ${CB(m, n)} = ${CB(m, m - n)}. ` : ""}${CB(m, n2)} = (${PR(m, n2)}) / ${n2}! = <b>${r}</b>.`,
    bin1_q: (n, k) => `Quel est le coefficient de x<sup>${k}</sup> dans le développement de (1 + x)<sup>${n}</sup>?`,
    bin1_s: (n, k, row, r) => `D’après la formule du binôme de Newton, le terme en x<sup>${k}</sup> est $\\binom{${n}}{${k}}x^{${k}}$. Ligne ${n} du triangle de Pascal: ${LS(row)}. Le coefficient est <b>${r}</b>.`,
    binab_q: (n, p, k) => `Quel est le coefficient du terme a${p === 1 ? "" : `<sup>${p}</sup>`}b${k === 1 ? "" : `<sup>${k}</sup>`} dans le développement de (a + b)<sup>${n}</sup>?`,
    binab_s: (n, k, r) => `Dans (a + b)<sup>${n}</sup>, le terme en b${k === 1 ? "" : `<sup>${k}</sup>`} est $\\binom{${n}}{${k}}${PW("a", n - k)}${PW("b", k)}$ : le coefficient est ${CB(n, k)} = <b>${r}</b>.`,
    // [situation, étapes, ce que l’on compte]
    etapas: [["Un menu du jour se compose d’une entrée, d’un plat et d’un dessert", ["entrées", "plats", "desserts"], "Combien de menus différents y a-t-il?"], ["Pour s’habiller, on choisit un tee-shirt, un pantalon et une paire de baskets", ["tee-shirts", "pantalons", "paires de baskets"], "De combien de façons différentes peut-on s’habiller?"],
      ["On commande une pizza en choisissant une pâte, une sauce et un ingrédient principal", ["pâtes", "sauces", "ingrédients"], "Combien de pizzas différentes peut-on commander?"], ["Un voyage consiste à choisir un moyen de transport, un hôtel et une excursion", ["moyens de transport", "hôtels", "excursions"], "Combien de voyages différents y a-t-il?"]],
    mult_q: (w, list, que) => `${w}. Il y a ${list.slice(0, -1).join(", ")} et ${list[list.length - 1]}. ${que}`,
    mult_s: (p, r) => `Principe multiplicatif: chaque choix d’une étape se combine avec tous ceux des étapes suivantes (c’est un arbre de choix). ${p} = <b>${r}</b>.`,
  },
  // m11.es.laplace
  PL: {
    ev: { mayor: k => `un nombre supérieur à ${k}`, menor: k => `un nombre inférieur à ${k}`, par: "un nombre pair", impar: "un nombre impair", mult3: "un multiple de 3", primo: "un nombre premier", div6: "un diviseur de 6" },
    dado_q: t => `On lance un dé. Quelle est la probabilité d’obtenir ${t}? (L’écrire sous la forme d’une fraction a/b.)`,
    dado_s: (fav, n, r, raw) => `Les 6 issues sont équiprobables: P = nombre d’issues favorables / nombre d’issues possibles. Issues favorables: ${LS(fav)} (${n}). P = ${raw === r ? "" : raw + " = "}<b>${r}</b>.`,
    union_q: (a, b, i) => `On donne P(A) = ${a}, P(B) = ${b} et P(A ∩ B) = ${i}. Que vaut P(A ∪ B)?`,
    union_s: (a, b, i, u) => `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${a} + ${b} − ${i} = <b>${u}</b>. On soustrait l’intersection, car elle est comptée deux fois dans la somme.`,
    inter_q: (a, b, u) => `On donne P(A) = ${a}, P(B) = ${b} et P(A ∪ B) = ${u}. Que vaut P(A ∩ B)?`,
    inter_s: (a, b, u, i) => `D’après P(A ∪ B) = P(A) + P(B) − P(A ∩ B): P(A ∩ B) = ${a} + ${b} − ${u} = <b>${i}</b>.`,
    almenos_q: n => `On lance un dé ${n} fois. Quelle est la probabilité d’obtenir au moins un 6? (Arrondir au dix-millième.)`,
    almenos_s: (n, q, r) => `Il est plus simple de passer par l’événement contraire, « aucun 6 »: (5/6)<sup>${n}</sup> ≈ ${q}. Donc P(au moins un 6) = 1 − ${q} ≈ <b>${r}</b>.`,
    suma_q: s => `On lance deux dés. Quelle est la probabilité que la somme soit égale à ${s}? (Fraction a/b.)`,
    suma_s: (s, cases, f, r, raw) => `Il y a 6 · 6 = 36 issues équiprobables. La somme ${s} est obtenue dans ${f} cas: ${LS(cases)}. P = ${raw === r ? "" : raw + " = "}<b>${r}</b>.`,
    bolsa_q: (r, b) => `Un sac contient ${r} boules rouges et ${b} boules bleues. On tire 2 boules simultanément. Quelle est la probabilité que les deux soient rouges? (Fraction a/b.)`,
    bolsa_s: (r, b, f, p, x) => `Nombre de tirages possibles: ${CB(r + b, 2)} = ${p}; tirages favorables: ${CB(r, 2)} = ${f}. P = ${`${f}/${p}` === x ? "" : `${f}/${p} = `}<b>${x}</b>.`,
    comite_q: (a, b) => `Dans un groupe de ${a} filles et ${b} garçons, on choisit 3 personnes au hasard. Quelle est la probabilité de choisir trois filles? (Fraction a/b.)`,
    comite_s: (a, b, f, p, x) => `Nombre de choix possibles: ${CB(a + b, 3)} = ${p}; choix favorables: ${CB(a, 3)} = ${f}. P = ${`${f}/${p}` === x ? "" : `${f}/${p} = `}<b>${x}</b>.`,
    op_q: (a, b) => `On lance un dé. A = « obtenir ${a} » et B = « obtenir ${b} ». Que vaut P(A ∪ B)? (Fraction a/b.)`,
    op_s: (A, B, U, n, r, I) => `A = {${LS(A)}}, B = {${LS(B)}}. A ∪ B = {${LS(U)}} (A ∩ B = {${LS(I)}}). P(A ∪ B) = ${`${n}/6` === r ? "" : `${n}/6 = `}<b>${r}</b>.`.replace("{∅}", "∅"),
    incomp_q: (a, b) => `On lance un dé. A = « obtenir ${a} » et B = « obtenir ${b} ». Les événements A et B sont-ils incompatibles?`,
    sino: ["Oui", "Non"],
    incomp_s: (A, B, I) => I ? `A = {${LS(A)}} et B = {${LS(B)}} ont des issues communes: A ∩ B = {${LS(I)}}. Ils peuvent se réaliser en même temps: ils <b>ne sont pas</b> incompatibles.` : `A = {${LS(A)}} et B = {${LS(B)}} n’ont aucune issue commune: A ∩ B = ∅. Ils <b>sont</b> incompatibles.`,
    objs: [["une punaise", "pointe vers le haut"], ["un bouchon de bouteille", "à l’envers"], ["un gobelet en plastique", "sur le côté"]],
    frec_q: (o, N, ev, f) => `On lance ${o} ${N} fois et on observe ${f} fois l’issue « ${ev} ». Estimer la probabilité de cette issue (arrondir au millième).`,
    frec_s: (f, N, h) => `L’objet n’est pas symétrique: on ne peut pas supposer que les issues sont équiprobables, donc on estime la probabilité par la fréquence observée, qui se stabilise quand on répète l’expérience un grand nombre de fois. P ≈ ${f}/${N} = <b>${h}</b>.`,
  },
  es_co_q: r => `Le coefficient de corrélation linéaire entre deux variables vaut r = ${r}. Que peut-on dire de la corrélation entre elles?`,
  es_co_o: ["Forte et positive", "Faible et positive", "Pratiquement pas de liaison linéaire", "Faible et négative", "Forte et négative"],
  es_co_s: [
    r => `r = ${r} est compris entre 0,7 et 1: les points sont presque alignés sur une droite croissante. Corrélation <b>forte et positive</b>.`,
    r => `r = ${r} est compris entre 0,3 et 0,7: tendance croissante avec une dispersion importante. Corrélation <b>faible et positive</b>.`,
    r => `r = ${r} est compris entre −0,3 et 0,3: il n’y a <b>pratiquement pas de liaison linéaire</b> (il pourrait y avoir une liaison d’un autre type).`,
    r => `r = ${r} est compris entre −0,7 et −0,3: tendance décroissante avec une dispersion importante. Corrélation <b>faible et négative</b>.`,
    r => `r = ${r} est compris entre −1 et −0,7: les points sont presque alignés sur une droite décroissante. Corrélation <b>forte et négative</b>.`,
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
