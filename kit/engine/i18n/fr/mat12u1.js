/* WikiAula — textes de gen/mat12u1.js (Mathématiques, Terminale · matrices, déterminants et systèmes), en français de France.
   Créé par le G de Terminale (2026-12-11). Consignes à l’infinitif (lycée), solutions avec « on ».
   Lignes L₁, L₂ et opérations L₂ ← L₂ − 2L₁ ; transposée ᵗA ; produit A × B ; comatrice, cofacteur, mineur bordant ;
   systèmes : « une unique solution / une infinité de solutions / aucune solution » (décision de l’auteur, 2026-12-11),
   théorème de Rouché-Fontené.
   S.m12.nota (ci-dessous, commun aux trois fichiers m12) : notation que le code des générateurs écrit lui-même
   (gen/mat12u1.js : flèche, produit, transposée, triplet solution ; gen/mat12u4.js : (x ; y ; z) ;
   gen/mat12u7.js : « × », intervalles ]a ; b[).
   Typographie : même enveloppement que i18n/fr/mat10.js (espaces fines, insécables, 1 000, « · » → « × »), plus l’espace
   fine avant « ; : ? ! » qui suivent une formule $…$. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m12 = G.m12 || {};
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const p = n => n < 0 ? `(−${-n})` : String(n);
const SAR = s => { const [a, b] = s.split("; "); return b ? `termes ajoutés ${a}; termes retranchés ${b}` : s; };   // « a·b·c + … = P; … = M » du code
const T = {
  ma_tipo_q: A => `Quel est le nom le plus précis de la matrice ${A}?`,
  ma_tipo_o: ["Ligne", "Colonne", "Nulle", "Identité", "Diagonale", "Triangulaire supérieure", "Symétrique", "Carrée (sans autre propriété)", "Scalaire", "Antisymétrique", "Triangulaire inférieure"],
  ma_tipo_s: [
    "Elle n’a qu’une ligne: matrice <b>ligne</b>.", "Elle n’a qu’une colonne: matrice <b>colonne</b>.", "Tous ses coefficients sont nuls: matrice <b>nulle</b>.",
    "Elle est diagonale, avec des 1 sur la diagonale: matrice <b>identité</b>.", "Ses seuls coefficients non nuls sont sur la diagonale principale: matrice <b>diagonale</b>.",
    "Sous la diagonale principale, tous les coefficients sont nuls: matrice <b>triangulaire supérieure</b>.", "Elle est égale à sa transposée (a<sub>ij</sub> = a<sub>ji</sub>): matrice <b>symétrique</b>.",
    "Elle a autant de lignes que de colonnes, mais elle n’est d’aucun type particulier: matrice <b>carrée</b>.",
    "Elle est diagonale et tous ses coefficients diagonaux sont égaux: matrice <b>scalaire</b>. (Elle est aussi diagonale, mais « scalaire » est plus précis.)",
    "Sa transposée est son opposée (a<sub>ji</sub> = −a<sub>ij</sub>, avec des zéros sur la diagonale): matrice <b>antisymétrique</b>.",
    "Au-dessus de la diagonale principale, tous les coefficients sont nuls: matrice <b>triangulaire inférieure</b>."],
  ma_dim_q: A => `Quelle est la taille de la matrice ${A}?`,
  ma_dim_f: ["Lignes", "Colonnes"],
  ma_dim_s: (m, n) => `Elle a ${m} lignes et ${n} colonnes: elle est de taille <b>${m} × ${n}</b>.`,
  ma_el_q: (A, e) => `Dans la matrice ${A}, que vaut le coefficient ${e}?`,
  ma_el_s: (i, j, v) => `a<sub>${i}${j}</sub> est sur la ligne ${i} et dans la colonne ${j}: <b>${neg(v)}</b>.`,
  ma_op_q: (data, op, one) => `${one ? "Soit" : "Soient"} ${data}. Calculer ${op}. (Écrire les coefficients: x₁₂ est celui de la ligne 1 et de la colonne 2.)`,
  ma_suma_s: r => `On multiplie chaque matrice par son coefficient, puis on additionne coefficient par coefficient: ${r}.`,
  ma_dimp_q: (a, b) => `A est une matrice de taille ${a.replace("×", " × ")} et B une matrice de taille ${b.replace("×", " × ")}. Quelle est la taille de A × B?`,
  ma_dimp_o: (m, q) => `${m} × ${q}`,
  ma_dimp_no: "Le produit n’est pas défini",
  ma_dimp_s: (n, p, ok, m, q) => ok ? `Le nombre de colonnes de A (${n}) est égal au nombre de lignes de B (${p}): le produit est défini et il est de taille <b>${m} × ${q}</b>.` : `Le nombre de colonnes de A (${n}) n’est pas égal au nombre de lignes de B (${p}): <b>le produit n’est pas défini</b>.`,
  ma_prod_s: (r, ej) => `Chaque coefficient c<sub>ij</sub> s’obtient en multipliant la ligne i de A par la colonne j de B. Par exemple, c<sub>11</sub> = ${ej}. Résultat: ${r}.`,
  ma_tr_s: r => `La transposée échange les lignes et les colonnes: ${r}.`,
  ma_inv_s: (start, steps, r) => `Par la méthode de Gauss-Jordan: on part de (A | I) = ${start}. D’abord des zéros sous la diagonale, ensuite au-dessus, et enfin des 1 sur la diagonale. ${steps}. À gauche, on a obtenu I, donc à droite on lit ${r}. Vérification: A × A<sup>−1</sup> = I.`,
  ma_rg_q: A => `Quel est le rang de la matrice ${A}?`,
  ma_rg_s: (r, steps) => `${steps ? `On échelonne par la méthode du pivot de Gauss. ${steps}. ` : "La matrice est déjà échelonnée. "}${r === 1 ? "Il reste <b>1</b> ligne non nulle" : `Il reste <b>${r}</b> lignes non nulles`}: le rang est ${r}.`,
  ma_ec_q: (e, data) => `Résoudre l’équation matricielle ${e}, avec ${data}.`,
  ma_ec_fc: (fc, m) => `On commence par factoriser X du côté où il se trouve (X = IX): ${fc}, avec ${m}. `,
  ma_ec_resta: r => `On commence par faire passer B dans l’autre membre: ${r}. `,
  ma_ec_s: (prep, name, start, steps, inv, chk1, left, f, r, chk) => `${prep}Inverse de ${name} par la méthode de Gauss-Jordan: ${start}${steps ? ` → ${steps}` : ""}. À gauche, on a obtenu I, donc ${inv} (vérification: ${chk1}). Comme la matrice est à <b>${left ? "gauche" : "droite"}</b> de X, on multiplie par son inverse à ${left ? "gauche" : "droite"}: ${f}, et on obtient <b>${r}</b>. Vérification: ${chk}, c’est bien le second membre.`,
  ma_cm_q: (A, X) => `Quelles valeurs doivent prendre z et t pour que la matrice ${X} commute avec ${A} (c’est-à-dire AX = XA)?`,
  ma_cm_s: (ax, xa, e1, z, e2, t, X) => `On calcule les deux produits (la première ligne suffit): ${ax} et ${xa}. En égalant les coefficients de la ligne 1 et de la colonne 1: ${e1} → <b>z = ${z}</b>. En égalant ceux de la ligne 1 et de la colonne 2: ${e2} → <b>t = ${t}</b>. Avec ${X}, les deuxièmes lignes de AX et de XA sont aussi égales (le vérifier).`,
  ma_pot_q: (A, i, j, An) => `Soit ${A}. Que vaut le coefficient de la ligne ${i} et de la colonne ${j} de ${An}?`,
  ma_pot_s: (pw, pat, An, i, j, v) => `On calcule les premières puissances: ${pw}. ${pat} Donc ${An}, et le coefficient de la ligne ${i} et de la colonne ${j} vaut <b>${v}</b>.`,
  ma_pot_lin: (k, An) => { const kk = k.startsWith("−") ? `(${k})` : k; return `À chaque puissance, on ajoute ${k} une fois de plus (A² contient 2 × ${kk}, A³ contient 3 × ${kk}): on conjecture que $A^{n} = ${An}$ (et on passe de n à n + 1 en multipliant par A).`; },
  ma_pot_dos: n => `A² = 2A, donc A³ = 2A × A = 2A² = 4A, et chaque puissance est le double de la précédente: Aⁿ = 2ⁿ⁻¹A. Avec n = ${n}, tous les coefficients valent 2<sup>${n - 1}</sup> = ${2 ** (n - 1)}.`,
  ma_pot_inv: (n, odd) => `Comme A² = I, les puissances se répètent de 2 en 2: les puissances paires valent I et les impaires valent A. ${n} est ${odd ? `impair: A<sup>${n}</sup> = (A²)<sup>${(n - 1) / 2}</sup> × A = I × A = A` : `pair: A<sup>${n}</sup> = (A²)<sup>${n / 2}</sup> = I`}.`,
  ma_pot_giro: (n, q, r) => `Comme A⁴ = I, les puissances se répètent de 4 en 4. ${n} = 4 × ${q}${r ? ` + ${r}` : ""}, donc A<sup>${n}</sup> = (A⁴)<sup>${q}</sup>${r ? ` × A${r > 1 ? `<sup>${r}</sup>` : ""} = I × A${r > 1 ? `<sup>${r}</sup>` : ""} = A${r > 1 ? `<sup>${r}</sup>` : ""}` : " = I"}.`,
  ma_pot_diag: (a, b, n) => `Pour une matrice diagonale, chaque puissance élève les coefficients diagonaux à cette puissance: $A^{n} = \\begin{pmatrix} ${a.replace("−", "-")}^{n} & 0 \\\\ 0 & ${b.replace("−", "-")}^{n} \\end{pmatrix}$, et il suffit d’élever chaque nombre à la puissance ${n}.`,
  ma_rp_q: A => `Pour quelle valeur de a la matrice ${A} est-elle de rang 2? (Pour les autres valeurs, elle est de rang 3.)`,
  ma_rp2_q: (A, v) => `Quel est le rang de la matrice ${A} pour a = ${v}?`,
  ma_rp_s: (st1, op2, st2, last, a0) => `On échelonne par la méthode du pivot de Gauss, en gardant le paramètre pour la fin. ${st1}${op2}: ${st2}. Les deux premières lignes ont un pivot; la troisième ne contient plus que ${last}. Si a = ${a0}, la troisième ligne est nulle: rang 2; si a ≠ ${a0}, il y a trois pivots: rang 3.`,
  ma_rp_end: a0 => ` Le rang vaut donc 2 pour <b>a = ${a0}</b>.`,
  ma_rp2_end: (v, rk) => ` Pour a = ${v}: <b>rang ${rk}</b>.`,
  de_q: M => `Calculer le déterminant ${M}.`,
  de2_s: (a, d, b, c, r) => `|A| = a<sub>11</sub>a<sub>22</sub> − a<sub>12</sub>a<sub>21</sub> = ${p(a)} × ${p(d)} − ${p(b)} × ${p(c)} = <b>${neg(r)}</b>.`,
  de3_s: (tp, tm, pp, m, r) => `Règle de Sarrus. Termes ajoutés (la diagonale principale et ses deux « triangles »): ${tp}. Termes retranchés (la diagonale secondaire et les siens): ${tm}. |A| = ${neg(pp)} − ${p(m)} = <b>${neg(r)}</b>.`,
  de4_tri: (low, dg, r) => `Elle est triangulaire ${low ? "inférieure (zéros au-dessus de la diagonale)" : "supérieure (zéros sous la diagonale)"}: le déterminant est le produit des coefficients diagonaux, ${dg} = <b>${r}</b>.`,
  de_fila: i => `la ligne ${i}`,
  de_col: j => `la colonne ${j}`,
  de4_s: (line, i, j, v, sg, ij, Mn, tp, tm, mm, prod, r) => `On développe suivant ${line}, où seul a<sub>${i}${j}</sub> = ${v} est non nul. Son signe est (−1)<sup>${i}+${j}</sup> = ${sg} (${ij} est ${sg === "+" ? "pair" : "impair"}), et son mineur, obtenu en barrant la ligne ${i} et la colonne ${j}, est ${Mn}. Sarrus: termes ajoutés ${tp}; termes retranchés ${tm}; le mineur vaut ${mm}. |A| = ${prod} = <b>${r}</b>.`,
  de_pr_swap: "le déterminant obtenu en échangeant deux lignes de A",
  de_pr_row: c => `le déterminant obtenu en multipliant une ligne de A par ${c}`,
  de_pr_q: (k, what) => `A est une matrice carrée d’ordre 3 telle que |A| = ${neg(k)}. Calculer ${what}.`,
  de_pr_s: [
    (k) => `Une matrice et sa transposée ont le même déterminant: <b>${neg(k)}</b>.`,
    (k, c, r) => `Multiplier la matrice par ${c} multiplie chacune de ses 3 lignes par ${c}: |${c}A| = ${c}³ × |A| = <b>${neg(r)}</b>.`,
    (k) => `|A × A<sup>−1</sup>| = |I| = 1, donc |A<sup>−1</sup>| = 1/|A| = ${Math.abs(k) === 1 ? `1/${p(k)} = <b>${neg(k)}</b>` : k < 0 ? `1/${p(k)} = <b>−1/${-k}</b>` : `<b>1/${k}</b>`}.`,
    (k, c, r) => `|A²| = |A| × |A| = <b>${neg(r)}</b>.`,
    (k, c, r) => `Échanger deux lignes change le signe du déterminant: <b>${neg(r)}</b>.`,
    (k, c, r) => `Multiplier une ligne par ${c} multiplie le déterminant par ${c}: <b>${neg(r)}</b>.`],
  de_inv_q: (A, e) => `Soit ${A}. Calculer le coefficient ${e} de son inverse.`,
  de_inv_s: (d, j, i, sar, dd, Mn, mm, sg, ij, adj, frac, r, all) => `A<sup>−1</sup> = (1/|A|) × <sup>t</sup>(com A), donc le coefficient de la ligne ${i} et de la colonne ${j} de l’inverse est le cofacteur A<sub>${j}${i}</sub> divisé par |A| (attention: ligne et colonne s’échangent à cause de la transposée!). |A| par Sarrus: ${SAR(sar)}; |A| = ${dd} = ${d}. Pour A<sub>${j}${i}</sub>, on barre la ligne ${j} et la colonne ${i}: le mineur est ${Mn} = ${mm}, et son signe est (−1)<sup>${j}+${i}</sup> = ${sg}: A<sub>${j}${i}</sub> = ${adj}. Le coefficient cherché vaut ${frac} = <b>${r}</b>. (L’inverse complète est ${all}.)`,
  de_pl_q: (base, what, noLet) => `Sachant que ${base}, calculer ${noLet ? `${what}, où A est la matrice de ce déterminant` : what}.`,
  de_pl_s: [
    (k, c, r) => `On a échangé la deuxième et la troisième ligne: le déterminant change de signe, <b>${neg(r)}</b>.`,
    (k, c, r, m) => `On a ajouté à la deuxième ligne ${m} fois la première (propriété 6): le déterminant ne change pas, <b>${neg(r)}</b>. (Par la propriété 5, il se décompose en le déterminant de départ plus un déterminant à deux lignes proportionnelles, qui est nul.)`,
    (k, c, r) => `On a mis en facteur ${c} dans la première ligne et −1 dans la troisième (propriété 4): ${c} × (−1) × ${p(k)} = <b>${neg(r)}</b>.`,
    (k, c, r) => `C’est le déterminant de la transposée (les lignes deviennent des colonnes): il a la même valeur, <b>${neg(r)}</b>.`,
    (k, c, r) => `Multiplier A par −${c} multiplie chacune de ses 3 lignes par −${c}: |−${c}A| = (−${c})³ × |A| = −${c ** 3} × ${p(k)} = <b>${neg(r)}</b>.`],
  de_rp_s: (minor, orl, a0) => `On cherche un mineur d’ordre 2 non nul: ${minor} ≠ 0 (lignes 1 et 2, colonnes 1 et 2), donc le rang est au moins 2. On le borde avec la ligne 3. ${orl} Si a = ${a0}, tous les mineurs bordants sont nuls: rang 2; si a ≠ ${a0}, il existe un mineur d’ordre 3 non nul: rang 3.`,
  de_rp3: (comb, am, c) => `Le seul mineur bordant est |A|. En retranchant ${comb} à la troisième ligne (ce qui ne change pas le déterminant), elle devient (0 0 ${am}); en développant suivant cette ligne, |A| = ${c} × (${am}).`,
  de_rp4: (m3, comb, am, c) => `Mineur bordant avec la colonne 3: ${m3}, qui est nul pour tout a (dans ces colonnes, la troisième ligne est ${comb}). Mineur bordant avec la colonne 4: en retranchant la même combinaison à la troisième ligne, elle devient (0 0 ${am}), et il vaut ${c} × (${am}).`,
  si_amp_q: s => `Quelle est la matrice augmentée du système ${s}?`,
  si_amp_s: n => `Chaque ligne correspond à une équation: d’abord les coefficients des inconnues, dans l’ordre ${n === 2 ? "x, y" : "x, y, z"}; après le trait, le second membre.`,
  si_rf_q: s => `Combien de solutions le système ${s} admet-il?`,
  si_rf_o: ["Une unique solution", "Une infinité de solutions", "Aucune solution (système incompatible)"],
  si_rf_s: (ra, rb, n, k) => `Rang de A = ${ra}, rang de la matrice augmentée A* = ${rb}, ${n} inconnues. ` + [
    "Théorème de Rouché-Fontené: les rangs sont égaux, et égaux au nombre d’inconnues: le système admet <b>une unique solution</b>.",
    "Les rangs sont égaux mais inférieurs au nombre d’inconnues: le système admet <b>une infinité de solutions</b>.",
    "Les rangs sont différents: le système n’admet <b>aucune solution</b> (il est incompatible)."][k],
  si_cr_q: s => `Résoudre le système ${s} par la règle de Cramer.`,
  si_cr_s: (d, dets, r) => `${d} ≠ 0: c’est un système de Cramer. Chaque Δ s’obtient en remplaçant la colonne de son inconnue par celle des seconds membres: ${dets}. Donc ${r}.`,
  si_rf_d: (sar, r) => `|A| par Sarrus: ${SAR(sar)}; |A| = ${r} ≠ 0. `,
  si_rf_0: (mn, c, orl, r, v1, v2) => `|A| = 0 (la troisième ligne est une combinaison linéaire des deux autres). Le mineur ${mn} = ${c} ≠ 0 (lignes 1 et 2, colonnes de ${v1} et de ${v2}), donc rg A = 2. On le borde avec la troisième ligne et la colonne des seconds membres: ${orl}; Sarrus: ${r}. `,
  si_dis_q: s => `Discuter le système ${s} suivant les valeurs de a. Pour quelles valeurs de a le système <b>n’admet-il pas</b> une unique solution? (Les écrire séparées par un point-virgule.)`,
  si_dis_det: (r, r2, K, a1, a2) => `|A| par Sarrus: termes ajoutés 1 × a × a + 1 × ${r} × 1 + 1 × 1 × ${r}; termes retranchés 1 × a × 1 + 1 × 1 × a + 1 × ${r} × ${r}. |A| = a² + 2 × ${r} − 2a − ${r2} = a² − 2a${K ? ` ${K < 0 ? "−" : "+"} ${Math.abs(K)}` : ""}, qui s’annule pour <b>a = ${a1}</b> et <b>a = ${a2}</b> (équation du second degré).`,
  si_dis_ca: (r, sci, b2, b3) => `Si a = ${r}: dans A, les lignes 2 et 3 sont égales, (1 ${r} ${r}), et elles ne sont pas proportionnelles à la ligne 1: rg A = 2. Dans A*, ces lignes se terminent par ${neg(b2)} et ${neg(b3)}: ${sci ? "elles sont égales, rg A* = 2 &lt; 3 inconnues: <b>une infinité de solutions</b>." : "elles sont différentes, rg A* = 3 ≠ rg A: <b>aucune solution</b>."}`,
  si_dis_cb: (r2, sci, b1, b2, b3) => `Si a = ${r2}: dans A, E₂ + E₃ = (2 2 2) = 2E₁, donc rg A = 2. Dans A*, la somme des seconds membres de E₂ et de E₃ est ${neg(b2)} + ${p(b3)} = ${neg(b2 + b3)} et le double de celui de E₁ est ${neg(2 * b1)}: ${sci ? "ils sont égaux, rg A* = 2: <b>une infinité de solutions</b>." : "ils sont différents, rg A* = 3: <b>aucune solution</b>."}`,
  si_dis_other: (a1, a2) => `Pour a ≠ ${a1} et a ≠ ${a2}, |A| ≠ 0 et rg A = rg A* = 3: une unique solution.`,
  si_dis_v: v => `Pour a = ${v}, |A| ≠ 0: rg A = rg A* = 3, égal au nombre d’inconnues: <b>une unique solution</b>.`,
  si_dis_sq: (s, a) => `Le système ${s} admet une infinité de solutions pour a = ${a}. Le résoudre en prenant z = t comme paramètre: exprimer x et y en fonction de t (par exemple 3 − 2t).`,
  si_dis_ss: (a, eq, e2, b1, dif, cy, red, y, x, fin) => `Pour a = ${a}, la troisième équation ${eq ? "est identique à la deuxième" : "est le double de la première moins la deuxième"}: elle est superflue. Il reste x + y + z = ${b1} et ${e2}. En soustrayant la première de la deuxième: ${dif}; en divisant par ${cy}: ${red}. Avec z = t: <b>y = ${y}</b>, et la première donne x = ${b1} − y − z: <b>x = ${x}</b>. Solutions: ${fin}, une droite de solutions.`,
  si_gs_q: s => `Résoudre le système ${s} par la méthode du pivot de Gauss (avec la matrice augmentée).`,
  si_gs_s: (start, steps, z, y, x) => `Matrice augmentée: ${start}. On échelonne: ${steps}. On remonte de bas en haut: ${z}; ${y}; ${x}.`,
  si_gs_cq: s => `Échelonner la matrice augmentée du système ${s} et en déduire son nombre de solutions.`,
  si_gs_cs: (start, steps, last, k) => `Matrice augmentée: ${start}. On échelonne: ${steps}. La dernière ligne devient (0 0 0 | ${last}): ` + (k === 2 ? `c’est l’équation 0 = ${last}, impossible: <b>aucune solution</b>.` : `c’est 0 = 0, elle est superflue. Il reste deux équations avec pivot pour trois inconnues: <b>une infinité de solutions</b>.`),
  si_par_q: s => `Pour presque toutes les valeurs de a, le système ${s} admet une unique solution. Pour quelle valeur de a n’est-ce plus le cas?`,
  si_par_s: (comb, am, d, a0) => `On retranche à la troisième ligne de A la combinaison ${comb} (ce qui ne change pas le déterminant): elle devient (0 0 ${am}), donc |A| = ${d}. Si a ≠ ${a0}, |A| ≠ 0 et rg A = rg A* = 3, égal au nombre d’inconnues: une unique solution. Ce n’est plus le cas que pour <b>a = ${a0}</b>.`,
  si_par2_q: (s, a) => `Combien de solutions le système ${s} admet-il pour a = ${a}?`,
  si_par2_s: (comb, am, d, a0, minor, c, cd, delta) => `On retranche à la troisième ligne de A la combinaison ${comb} (ce qui ne change pas le déterminant): elle devient (0 0 ${am}), donc |A| = ${d}, qui est nul pour a = ${a0}. Alors rg A &lt; 3, et le mineur ${minor} = ${c} ≠ 0 donne rg A = 2. On borde ce mineur avec la troisième ligne et la colonne des seconds membres (le mineur bordant avec la colonne de z est |A|, déjà nul): avec la même soustraction, sa troisième ligne devient (0 0 ${neg(delta)}), et ce mineur bordant vaut ${c} × ${delta < 0 ? `(${neg(delta)})` : delta} = ${cd}. ` + (delta ? `Comme il n’est pas nul, rg A* = 3 ≠ rg A = 2: <b>aucune solution</b>.` : `Comme il est nul, rg A* = 2 = rg A &lt; 3 inconnues: <b>une infinité de solutions</b>.`),
  si_par3_s: (comb, am, d, a0, v, k, ck) => `On retranche à la troisième ligne de A la combinaison ${comb} (ce qui ne change pas le déterminant): elle devient (0 0 ${am}), donc |A| = ${d}, qui ne s’annule que pour a = ${a0}. Pour a = ${v}, |A| = ${ck} ≠ 0: rg A = rg A* = 3, égal au nombre d’inconnues: <b>une unique solution</b>.`,
};
const FF = t => t;   // formules : sans changement
const DR = t => t.replace(/(?<![A-Za-z\\])d([xtuv])(?![A-Za-z])/g, "\\mathrm{d}$1");   // d romaine dans les intégrales (C)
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
Object.assign(S, T, {
  row_l: "L",   // lignes L₁, L₂ (gen : RW)
  tex_k: "\\,",   // milliers dans le LaTeX des matrices : 2\,187 (gen/mat12u1.js, tk)
  tr_l: "t",
  // Notation écrite par le code des générateurs (hors enveloppement : elle va dans le LaTeX ou dans les options)
  nota: {
    arr: "\\leftarrow",
    row_si: "E",                                           // systèmes (m12.si.*) : lignes = équations E₁, E₂, E₃, comme en 1re (A)                                    // L_2 \leftarrow L_2 - 2L_1
    cdot: "\\times",                                       // produit de matrices et de nombres : A \times B
    tr: M => `{}^{t}\\!${M}`,                              // transposée ᵗA
    sol3: (x, y) => `(x\\,;y\\,;z) = (${x}\\,;\\ ${y}\\,;\\ t)`,   // solutions d’un système à une infinité de solutions
    pt: xs => `(${xs.join(" ; ")})`,                       // coordonnées (x ; y ; z) (gen/mat12u4.js)
    tex: t => DR(t).replace(/(?<![A-Za-z\\]|\\mathrm\{)e(?=\^)/g, "\\mathrm{e}"),   // formule écrite hors des textes (gen/mat12u7.js, integral)
    ivo: (a, b) => `]${a} ; ${b}[`,                        // intervalle ouvert (gen/mat12u7.js, Bolzano)
  },
});
})();
