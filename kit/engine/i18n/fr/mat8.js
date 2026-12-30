/* WikiAula — textes de gen/mat8.js (Mathématiques, 4e), en français de France.
   Typographie : l’enveloppement final met l’espace fine insécable (U+202F) avant ; : ! ? et % quand le signe est collé
   au mot précédent (le « : » de la division, entouré d’espaces, n’est pas touché), l’espace insécable dans les
   guillemets et avant les unités, groupe les entiers de 4 chiffres et plus arrivés sans format (1 000) et remplace par
   « × » le « · » que le code des générateurs écrit (jamais « · » pour multiplier). Coordonnées, couples, ensembles,
   classes et listes de la réponse avec « ; » : (2 ; −3), {2 ; 4 ; 6}, [150 ; 155[. Fonctions (4e) : y = ax et
   y = ax + b (a coefficient directeur, b ordonnée à l’origine). Notes sur 20. Jeu de 52 cartes. Pile ou face (P/F). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m8 = G.m8 || {};
const ig = (a, b) => a * 1000 % b ? "≈" : "=";   // ¿a/b sale exacto con tres decimales?
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const dj = x => window.WA.H.jsn(String(x));   // décimal d’un nombre JS (virgule, sans groupement)
const nn = x => window.WA.H.n(x);   // 1 000 · 10 500
const etl = l => l.length < 2 ? String(l[0]) : l.slice(0, -1).join(", ") + " et " + l[l.length - 1];   // « 2, 4 et 6 »
const cp = s => String(s).replace(/\(([^()]*)\)/g, (m, a) => "(" + a.split(", ").join("; ") + ")");   // (2, −3) → (2 ; −3)
const sl = s => String(s).split(", ").join("; ");   // liste de décimaux : 4,5 ; 6 ; 7,5
const tab = s => String(s).replace(/(\S+): /g, "$1 → ");   // « 0: 3; 1: 5 » → « 0 → 3 ; 1 → 5 »
const cap = s => s[0].toUpperCase() + s.slice(1);
const deN = nm => (/^[AEIOUYÉH]/.test(nm) ? "d’" : "de ") + nm;   // d’Ilona, d’Hugo, de Lucie
const an = t => t === 1 ? "an" : "ans";
const grF = g => g.replace(/(^|; )([^;:]+?): /g, (m, p, l) => `${p}${l === "nombres" ? "termes constants" : "termes en " + l}, `);   // « x²: … ; nombres: … » du code
const M8 = {
  NAMES: ["Lucie", "Hugo", "Sarah", "Léo", "Nora", "Mathis", "Alice", "Omar", "Ilona", "Baptiste", "Aya", "Isaac"],
  lista: l => etl(l),
  pn_q: e => `Calcule <b>${e}</b> (écris le résultat sous forme de fraction).`,
  pn_s: (b, e, r) => `Un exposant négatif signifie « l’inverse de la puissance »: ${b}<sup>−${e}</sup> = 1/${b}<sup>${e}</sup> = <b>1/${r}</b>.`,
  pn2_q: (f, e) => `Calcule <b>(${f})<sup>−${e}</sup></b>.`,
  pn2_s: (p, q, e, a, b) => { const r = b === 1 ? `<b>${a}</b>` : `<b>${a}/${b}</b>`, inv = p === 1 ? `${q}` : `(${q}/${p})`;
    return `Exposant négatif: on prend l’inverse de la fraction et l’exposant devient positif. (${p}/${q})<sup>−${e}</sup> = ${e === 1 ? r : `${inv}<sup>${e}</sup> = ${p === 1 ? "" : `${q}<sup>${e}</sup>/${p}<sup>${e}</sup> = `}${r}`}.`; },
  pnn_s: (c, f, r, par) => par
    ? `Avec les parenthèses, la base est −${c}: (−${c})<sup>−${f}</sup> = 1/(−${c})<sup>${f}</sup> = ${f % 2 ? `1/(−${r}) = ` : ""}<b>${f % 2 ? "−" : ""}1/${r}</b> (exposant ${f % 2 ? "impair, donc négatif" : "pair, donc positif"}).`
    : `Sans parenthèses, l’exposant ne porte que sur le ${c} et le signe moins reste devant: −${c}<sup>−${f}</sup> = −(1/${c}<sup>${f}</sup>) = <b>−1/${r}</b>.`,
  nc_q: n => `Écris <b>${n}</b> en écriture scientifique, a × 10<sup>n</sup> (avec 1 ≤ a &lt; 10).`,
  nc_f: ["a (mantisse)", "n (exposant)"],
  nc_s: (n, m, e) => `On place la virgule juste après le premier chiffre différent de 0: la mantisse vaut ${m}. Pour arriver là, la virgule se déplace de <b>${Math.abs(e)}</b> ${Math.abs(e) === 1 ? "rang" : "rangs"} vers la ${e > 0 ? "gauche (grand nombre, donc exposant positif)" : "droite (petit nombre, donc exposant négatif)"}: <b>${m} × 10<sup>${neg(e)}</sup></b>.`,
  nc2_q: e => `Quel nombre est égal à <b>${e}</b>?`,
  nc2_s: (e, n) => `On déplace la virgule de ${Math.abs(e)} ${Math.abs(e) === 1 ? "rang" : "rangs"} vers la ${e > 0 ? "droite" : "gauche"}: <b>${n}</b>.`,
  nco_q: e => `Calcule et écris le résultat en écriture scientifique (la mantisse tombe juste, inutile d’arrondir): <b>${e}</b>`,
  nco_s: (mul, a, b, raw, e1, e2, s, adj, m, e) => {
    const op = mul ? "×" : ":", p2 = e2 < 0 ? `(${neg(e2)})` : String(e2);
    const t = `D’abord les mantisses, ${a} ${op} ${b} = ${raw}; puis les puissances de 10, 10<sup>${neg(e1)}</sup> ${op} 10<sup>${neg(e2)}</sup> = 10<sup>${neg(e1)} ${mul ? "+" : "−"} ${p2}</sup> = 10<sup>${neg(s)}</sup>. `;
    if (adj > 0) return t + `Il faut ajuster, car ${raw} dépasse 10: ${raw} = ${m} × 10, donc la mantisse devient 10 fois plus petite et l’exposant augmente de 1, d’où <b>${m} × 10<sup>${neg(e)}</sup></b>.`;
    if (adj < 0) return t + `Il faut ajuster, car ${raw} est inférieur à 1: la mantisse devient 10 fois plus grande (${m}) et l’exposant diminue de 1, d’où <b>${m} × 10<sup>${neg(e)}</sup></b>.`;
    return t + `La mantisse est déjà comprise entre 1 et 10: <b>${m} × 10<sup>${neg(e)}</sup></b>.`;
  },
  // m8.compuesta : [robinets et litres, machines et pièces, auberge et euros, chevaux et aliments]
  CP: {
    dd_q: [(a, d, m, a2, d2) => `${a} robinets identiques remplissent une cuve de ${nn(m)} litres en ${d} heures. Combien de litres rempliront ${a2} robinets en ${d2} heures?`,
      (a, d, m, a2, d2) => `${a} machines identiques fabriquent ${nn(m)} pièces en ${d} heures. Combien de pièces fabriqueront ${a2} machines en ${d2} heures?`,
      (a, d, m, a2, d2) => `Une auberge de jeunesse dépense ${nn(m)} € de nourriture pour ${a} personnes pendant ${d} jours. Combien d’euros dépensera-t-elle pour ${a2} personnes pendant ${d2} jours?`,
      (a, d, m, a2, d2) => `Pour nourrir ${a} chevaux pendant ${d} jours, il faut ${nn(m)} kg d’aliments. Combien de kilogrammes faut-il pour ${a2} chevaux pendant ${d2} jours?`],
    // [singulier, pluriel, unité de temps au singulier, au pluriel, unité, « plus de… » ×3]
    dd_s: [["robinet", "robinets", "heure", "heures", "L", "plus de robinets", "plus d’heures", "plus de litres"],
      ["machine", "machines", "heure", "heures", "pièces", "plus de machines", "plus d’heures", "plus de pièces"],
      ["personne", "personnes", "jour", "jours", "€", "plus de personnes", "plus de jours", "plus de dépenses"],
      ["cheval", "chevaux", "jour", "jours", "kg", "plus de chevaux", "plus de jours", "plus d’aliments"]].map(([xs, xp, ys, yp, u, px, py, pw]) => (a, d, m, ad, k, a2, d2, r) =>
      `Les deux relations sont des proportionnalités directes (${px}, ${pw}; ${py}, ${pw} aussi). Passage par l’unité. Pour 1 ${xs} en 1 ${ys}, ${nn(m)} : (${a} × ${d}) = ${nn(m)} : ${nn(ad)} = ${nn(k)} ${u}. Pour ${a2} ${xp} en ${d2} ${yp}, ${nn(k)} × ${a2} × ${d2} = <b>${nn(r)} ${u}</b>.`),
    di_q: [(n, m, d, n2, m2) => `${n} ouvriers goudronnent ${nn(m)} m de route en ${d} jours. Combien de jours faudra-t-il à ${n2} ouvriers pour goudronner ${nn(m2)} m?`,
      (n, m, d, n2, m2) => `${n} imprimantes identiques impriment ${nn(m)} pages en ${d} minutes. Combien de minutes faudra-t-il à ${n2} imprimantes pour imprimer ${nn(m2)} pages?`],
    // [grandeur, agents, unité ; « plus de… », « moins de… »]
    di_s: [["mètres", "ouvriers", "jours", "plus de mètres", "plus d’ouvriers", "plus de jours", "moins de jours"],
      ["pages", "imprimantes", "minutes", "plus de pages", "plus d’imprimantes", "plus de minutes", "moins de minutes"]].map(([w, x, u, pw, px, pu, mu]) => (d, m2, m, n, n2, num, den, r) =>
      `${cap(w)} et ${u}: ${pw}, ${pu} → proportionnalité <b>directe</b>, facteur ${nn(m2)}/${nn(m)}. ${cap(x)} et ${u}: ${px}, ${mu} → proportionnalité <b>inverse</b>, on prend le facteur à l’envers, ${n}/${n2}. ${cap(u)}: ${d} × ${nn(m2)}/${nn(m)} × ${n}/${n2} = (${d} × ${nn(m2)} × ${n})/(${nn(m)} × ${n2}) = ${nn(num)}/${nn(den)} = <b>${nn(r)} ${r < 2 ? u.replace(/s$/, "") : u}</b>.`),
    ii_q: (n, d, c, n2, c2) => `Un refuge a de la nourriture pour ${n} alpinistes pendant ${d} jours, à raison de ${c} repas par jour. Arrivent ${n2} alpinistes qui prennent ${c2} repas par jour. Combien de jours la nourriture leur durera-t-elle?`,
    ii_s: (d, n, n2, c, c2, num, den, r) => `Alpinistes et jours: plus d’alpinistes, moins de jours → proportionnalité <b>inverse</b>, facteur ${n}/${n2}. Repas par jour et jours: plus de repas, moins de jours → proportionnalité <b>inverse</b>, facteur ${c}/${c2}. Jours: ${d} × ${n}/${n2} × ${c}/${c2} = (${d} × ${n} × ${c})/(${n2} × ${c2}) = ${nn(num)}/${nn(den)} = <b>${nn(r)} ${r < 2 ? "jour" : "jours"}</b>.`,
  },
  // m8.reparto
  RP: {
    rp_q: (T, names, parts) => `On partage ${T} € entre ${etl(names)} proportionnellement à ${etl(parts)}. Combien reçoit chaque personne?`,
    rp_s: (T, p, g, q, sum, u) => `${g > 1 ? `On simplifie par ${g}: partager proportionnellement à ${etl(p)} revient à partager proportionnellement à ${etl(q)}. ` : ""}On additionne les parts: ${q.join(" + ")} = ${sum}. Une part vaut ${T} : ${sum} = ${u} €. Les personnes reçoivent respectivement ${q.map(x => `${x} × ${u} = <b>${x * u} €</b>`).join("; ")}.`,
    ri_q: (T, names, a) => `Un prix de ${T} € est partagé entre ${etl(names)} de façon inversement proportionnelle au nombre de jours d’absence en classe: ${etl(a)}. Combien reçoit chaque personne?`,
    ri_s: (a, L, w, W, T, u) => `Moins d’absences, plus d’argent: on partage proportionnellement aux inverses, ${a.map(x => `1/${x}`).join(", ")}. Avec le dénominateur ${L}, cela donne ${w.map(x => `${x}/${L}`).join(", ")}. On partage donc proportionnellement à ${etl(w)}, dont la somme est ${W}. Une part vaut ${T} : ${W} = ${u} €. Les personnes reçoivent respectivement ${w.map(x => `${x} × ${u} = <b>${x * u} €</b>`).join("; ")}.`,
  },
  en_q: (P, a, b) => `Le prix d’un article de ${P} € augmente de ${a} % puis baisse de ${b} %. Quel est son prix final, en euros?`,
  en_s: (P, fa, fb, mid, r, f) => `Évolutions successives: on multiplie par chaque coefficient multiplicateur, l’un après l’autre. Hausse: ${P} × ${fa} = ${mid} €. Baisse: ${mid} × ${fb} = <b>${r} €</b>. (En une seule fois: coefficient global ${fa} × ${fb} = ${f}, et ${P} × ${f} = ${r} €.)`,
  en2_q: (a, b) => `Un prix augmente de ${a} % puis baisse de ${b} %. Quel est le pourcentage d’évolution global? (Nombre négatif en cas de baisse.)`,
  en2_s: (fa, fb, f, t) => `Coefficient global: ${fa} × ${fb} = ${f}. Évolution: (${f} − 1) × 100 = <b>${t} %</b>.`,
  is_q: (C, r, t) => `Quels intérêts rapportent ${C} € placés à ${r} % par an, à intérêts simples, pendant ${t} ${an(t)}?`,
  is_s: (C, r, t, I) => `I = C × r × t / 100 = ${C} × ${r} × ${t} / 100 = <b>${I} €</b>.`,
  is2_q: (C, I, t) => `Un capital de ${C} € a rapporté ${I} € d’intérêts simples en ${t} ${an(t)}. À quel taux (en % par an) était-il placé?`,
  is2_s: (I, C, t, ct, r) => `On remplace dans I = C × r × t / 100: ${I} = ${C} × r × ${t} / 100 = ${ct} × r. Donc r = ${I} : ${ct} = <b>${r} %</b> par an.`,
  en3_q: (a, b) => `Un magasin fait une remise de ${a} % puis, sur le prix réduit, une deuxième remise de ${b} % en caisse. À quel pourcentage de remise totale cela correspond-il?`,
  en3_s: (fa, fb, f, p, t, s) => `On enchaîne les coefficients: ${fa} × ${fb} = ${f}. On paie ${p} % du prix, donc la remise totale est de <b>${t} %</b> (et non de ${s} %: la deuxième remise se calcule sur un prix déjà réduit).`,
  en4_q: (r, y) => `Un prix augmente de ${r} % chaque année pendant ${y} ans. De quel pourcentage a-t-il augmenté au total? (Arrondis au centième si nécessaire.)`,
  en4_s: (f, y, F, pc, pr, s, red) => `Chaque année, on multiplie par ${f}; en ${y} ans, par ${f}<sup>${y}</sup> = ${F}. Il a augmenté de ${red ? `${pc} % ≈ <b>${pr} %</b>` : `<b>${pr} %</b>`}, un peu plus que ${s} %, car chaque hausse se calcule sur le prix déjà augmenté.`,
  en5_q: (a, b, E) => `Après une hausse de ${a} % puis une baisse de ${b} %, un produit coûte ${E} €. Combien coûtait-il au départ, en euros?`,
  en5_s: (fa, fb, f, E, P0, mid) => `Coefficient global: ${fa} × ${fb} = ${f}. Prix final = prix initial × ${f}, donc prix initial = ${E} : ${f} = <b>${P0} €</b>. Vérification: ${P0} × ${fa} = ${mid} € et ${mid} × ${fb} = ${E} €. ✓`,
  ism_q: (C, r, m) => `Quels intérêts rapportent ${C} € placés à ${r} % par an, à intérêts simples, pendant ${m} mois?`,
  ism_s: (C, r, m, A, I) => `Le taux est annuel. En un an, ${C} × ${r} / 100 = ${A} €. ${m} mois, c’est ${m}/12 d’année, donc ${A} × ${m}/12 = <b>${I} €</b>. (C’est la même chose que diviser par 1200, I = ${C} × ${r} × ${m} / 1200.)`,
  ist_q: (C, r, I) => `Pendant combien d’années faut-il placer un capital de ${C} € à ${r} % d’intérêts simples pour qu’il rapporte ${I} € d’intérêts?`,
  ist_s: (I, C, r, A, t) => `On remplace dans I = C × r × t / 100: ${I} = ${C} × ${r} × t / 100 = ${A} × t. Donc t = ${I} : ${A} = <b>${t} ${an(t)}</b>.`,
  isc_q: (r, I, t) => `Quel capital faut-il placer à ${r} % d’intérêts simples pour obtenir ${I} € d’intérêts en ${t} ${an(t)}?`,
  isc_s: (I, r, t, rt, f, C) => `On remplace dans I = C × r × t / 100: ${I} = C × ${r} × ${t} / 100 = C × ${rt} / 100 = ${f} × C. Donc C = ${I} : ${f} = <b>${C} €</b>.`,
  pol_q: e => `Calcule et réduis: <b>${e}</b>`,
  pol_hint: "Écris le polynôme en x, par exemple 3x^2 − 2x + 5.",
  nums: "nombres",
  polsuma_s: (s, expr, gr, r) => `${s > 0 ? "On supprime les parenthèses (précédées d’un +, les signes ne changent pas)" : "On supprime les parenthèses en changeant <b>tous</b> les signes de la deuxième (elle est précédée d’un −)"}: ${expr}. ${gr ? `On regroupe les termes semblables (même degré): ${grF(gr)}.` : "Il n’y a pas de termes de même degré à regrouper."} Résultat: <b>${r}</b>.`,
  polmult_s: (prods, expr, gr, r) => `On multiplie chaque terme du premier par chaque terme du second (distributivité): ${prods}. On additionne: ${expr}${gr ? `. On regroupe les termes semblables: ${grF(gr)}` : ""}. Résultat: <b>${r}</b>.`,
  not_q: e => `Développe <b>${e}</b>.`,
  not2_q: p => `De quelle identité remarquable vient le développement <b>${p}</b>?`,
  not_s: [(A, b, a2, ab2, b2, r) => `Carré d’une somme, avec a = ${A} et b = ${b}: a² = ${a2}; 2ab = ${ab2}; b² = ${b2}. (a + b)² = a² + 2ab + b² = <b>${r}</b>.`,
    (A, b, a2, ab2, b2, r) => `Carré d’une différence, avec a = ${A} et b = ${b}: a² = ${a2}; 2ab = ${ab2}; b² = ${b2}. (a − b)² = a² − 2ab + b² = <b>${r}</b> (le double produit, avec un −).`,
    (A, b, a2, ab2, b2, r) => `Produit d’une somme par une différence, avec a = ${A} et b = ${b}: a² = ${a2}; b² = ${b2}. (a + b)(a − b) = a² − b² = <b>${r}</b> (les produits croisés s’annulent).`],
  fc_q: p => `Factorise <b>${p}</b> par le <b>plus grand</b> facteur commun (celui après lequel il ne reste plus rien à mettre en facteur dans la parenthèse).`,
  fce_q: (eq, what) => `On a mis en facteur le <b>plus grand</b> facteur commun: <b>${eq}</b>. ${what}`,
  fce_num: "Quel nombre va dans la case vide?",
  fce_dentro: "Quel nombre va dans la case vide, à l’intérieur de la parenthèse?",
  fc_s: (f, p, g, e, cs, divs) => `Pour le nombre, le PGCD de ${cs} est ${g}. Pour la lettre, ${e ? `la plus petite puissance de x présente dans tous les termes est ${e === 1 ? "x" : "x²"}` : "certains termes n’ont pas de x, donc on ne met aucun x en facteur"}. Le plus grand facteur commun est ${f}. On divise chaque terme par ${f} (${divs}). On obtient <b>${f}(${p})</b>.${e ? " (Mettre en facteur seulement le nombre ou seulement un x donne une expression égale au polynôme, mais il reste encore quelque chose à mettre en facteur dans la parenthèse: ce n’est pas le plus grand facteur commun.)" : ""}`,
  sg_q: p => `Résous l’équation <b>${p} = 0</b>.`,
  sg_hint: "Écris les solutions séparées par des points-virgules, par exemple 3; −3.",
  sg0_s: (r2, r) => `Équation incomplète, sans terme en x. On isole x², x² = ${r2}, donc x = ±√${r2}, soit <b>${r} et −${r}</b>.`,
  sgi0_s: (ax2, a, ar2, r2, r) => `Équation incomplète, sans terme en x: on isole x². On ajoute ou on soustrait le nombre aux deux membres: ${ax2} = ${ar2}.${a ? ` On divise les deux membres par ${a}: x² = ${r2}.` : ""} Racine carrée, sans oublier le ±: x = ±√${r2} = ±${r}. Solutions: <b>${r} et −${r}</b>.`,
  sg1_s: (f, r) => `Équation incomplète, sans terme constant: on met x en facteur, x(${f}) = 0. Donc x = 0 ou ${f} = 0, c’est-à-dire x = ${r}. Solutions: <b>0 et ${r}</b>.`,
  si_q: (e1, e2) => `Résous le système: <b>${e1}</b>; <b>${e2}</b>`,
  sp_q: [
    (n, p, q, t) => `Au guichet d’un spectacle, on a vendu ${n} billets de deux sortes: les uns à ${p} €, les autres à ${q} €. La recette est de ${t} €. Combien de billets de chaque sorte a-t-on vendus?`,
    (s, d_) => `Deux nombres ont pour somme ${s} et pour différence ${d_}. Quels sont ces nombres?`,
    (cab, pat) => `Dans une ferme, il y a des poules et des lapins: ${cab} têtes et ${pat} pattes. Combien y a-t-il d’animaux de chaque sorte?`,
    (n, k, s) => `Il y a ${n} ans, l’âge de Lucie était ${k === 2 ? "le double de" : k === 3 ? "le triple de" : "le quadruple de"} celui de sa cousine. Aujourd’hui, à elles deux, elles ont ${s} ans. Quel est l’âge de chacune?`],
  sp_f: [[p => `Billets à ${p} €`, q => `Billets à ${q} €`], ["Le plus grand", "Le plus petit"], ["Poules", "Lapins"], ["Lucie", "Sa cousine"]],
  sp_s: [
    (x, y, p, q, n, t) => `x = nombre de billets à ${p} €, y = nombre de billets à ${q} €. Nombre de billets: x + y = ${n}. Argent: ${p}x + ${q}y = ${t}. ` + (p > q
      ? `Par combinaison, on multiplie la première par ${q} (${q}x + ${q}y = ${q * n}) et on la soustrait membre à membre de la seconde: ${p - q === 1 ? `<b>x = ${x}</b>` : `${p - q}x = ${t - q * n}, donc <b>x = ${x}</b>`}. Alors y = ${n} − ${x} = <b>${y}</b>.`
      : `Par combinaison, on multiplie la première par ${p} (${p}x + ${p}y = ${p * n}) et on la soustrait membre à membre de la seconde: ${q - p === 1 ? `<b>y = ${y}</b>` : `${q - p}y = ${t - p * n}, donc <b>y = ${y}</b>`}. Alors x = ${n} − ${y} = <b>${x}</b>.`)
      + ` Vérification: ${p} × ${x} + ${q} × ${y} = ${p * x} + ${q * y} = ${t}. ✓`,
    (x, y, s, d_) => `On appelle x le plus grand et y le plus petit: x + y = ${s} et x − y = ${d_}. En additionnant les deux équations membre à membre, 2x = ${s + d_}, donc <b>x = ${x}</b>. Alors y = ${s} − ${x} = <b>${y}</b>. Vérification: ${x} − ${y} = ${d_}. ✓`,
    (g, c, cab, pat) => `x = nombre de poules, y = nombre de lapins. Têtes: x + y = ${cab}. Pattes: 2x + 4y = ${pat}. Par combinaison, on multiplie la première par 2 (2x + 2y = ${2 * cab}) et on la soustrait membre à membre de la seconde: 2y = ${pat - 2 * cab}, donc <b>y = ${c} lapins</b>. Alors x = ${cab} − ${c} = <b>${g} poules</b>. Vérification: 2 × ${g} + 4 × ${c} = ${2 * g} + ${4 * c} = ${pat}. ✓`,
    (x, y, n, k, s) => `x = âge de Lucie aujourd’hui, y = âge de sa cousine aujourd’hui. Aujourd’hui: x + y = ${s}. Il y a ${n} ans: x − ${n} = ${k}(y − ${n}). Par substitution, la première donne x = ${s} − y. Dans la seconde: ${s} − y − ${n} = ${k}y − ${k * n}, donc ${s - n} + ${k * n} = ${k}y + y, c’est-à-dire ${k + 1}y = ${s - n + k * n}; donc <b>y = ${y}</b>. Alors x = ${s} − ${y} = <b>${x}</b>. Vérification: il y a ${n} ans, elles avaient ${x - n} et ${y - n} ans, et ${x - n} = ${k} × ${y - n}. ✓`],
  SL: {
    sino: ["Oui", "Non"],
    es_q: (P, e) => `Le couple <b>${cp(P)}</b> est-il une solution de l’équation <b>${e}</b>?`,
    es_s: (x, y, expr, mid, val, c, ok) => `On remplace x par ${x} et y par ${y}: ${expr}${expr === mid ? "" : ` = ${mid}`} = ${val}. ${ok ? `On obtient ${c}: <b>oui</b>, c’est une solution (le point est sur la droite).` : `${val} n’est pas égal à ${c}: <b>non</b>, ce n’est pas une solution (le point n’est pas sur la droite).`}`,
    y_q: (e, k) => `Dans l’équation <b>${e}</b>, combien vaut y si x = ${k}?`,
    y_s: (k, expr, ak, b, c, dif, y) => `On remplace x par ${k}: ${expr} = ${c}, c’est-à-dire ${ak} ${b > 0 ? "+" : "−"} y = ${c}. Donc y = ${dif} = <b>${y}</b>.`,
    n_q: (e1, e2) => `Combien de solutions a le système formé par <b>${e1}</b> et <b>${e2}</b>?`,
    n_o: ["Une", "Aucune", "Une infinité"],
    n_s: (caso, m, km, c2, P) => [
      `La deuxième équation n’est pas la première multipliée par un nombre: les droites se coupent en un point, ${cp(P)} (vérifie-le en remplaçant dans les deux). <b>Une</b> solution.`,
      `Si on multiplie la première par ${m}, on obtient ${km}; mais la deuxième dit que cette même expression vaut ${c2}. Elle ne peut pas valoir les deux à la fois: les droites sont parallèles et le système <b>n’a pas de solution</b>.`,
      `La deuxième équation est la première multipliée par ${m} (${km}): c’est la même droite, donc il y a <b>une infinité</b> de solutions.`][caso],
  },
  pi_h_q: (a, b) => `Les côtés de l’angle droit d’un triangle rectangle mesurent ${a} cm et ${b} cm. Combien mesure l’hypoténuse?`,
  pi_h_s: (a, b, s, c, a2, b2) => `Théorème de Pythagore: hypoténuse² = ${a}² + ${b}² = ${a2} + ${b2} = ${s}, donc hypoténuse = √${s} = <b>${c} cm</b>.`,
  pi_c_q: (c, a) => `L’hypoténuse d’un triangle rectangle mesure ${c} cm et l’un des côtés de l’angle droit ${a} cm. Combien mesure l’autre côté de l’angle droit?`,
  pi_c_s: (c, a, s, b, c2, a2) => `On cherche un côté de l’angle droit, donc on soustrait. Côté² = hypoténuse² − autre côté² = ${c}² − ${a}² = ${c2} − ${a2} = ${s}, donc côté = √${s} = <b>${b} cm</b>. Vérification: ${a}² + ${b}² = ${a2} + ${b * b} = ${c2} = ${c}². ✓`,
  pi_n_q: (a, b) => `Les côtés de l’angle droit d’un triangle rectangle mesurent ${a} cm et ${b} cm. Combien mesure l’hypoténuse? (La racine n’est pas exacte: utilise la calculatrice et arrondis au centième.)`,
  pi_n_s: (x, y, x2, y2, s, d3, r) => `Hypoténuse² = ${x}² + ${y}² = ${x2} + ${y2} = ${s}, donc hypoténuse = √${s} = ${d3}… ≈ <b>${r} cm</b> (arrondi au centième).`,
  pa_q: [(a, b) => `Combien mesure la diagonale d’un rectangle de ${a} m sur ${b} m?`, (l, base) => `Un triangle isocèle a deux côtés égaux de ${l} cm et une base de ${base} cm. Combien mesure sa hauteur?`, (c, a) => `Une échelle de ${c} m est appuyée contre un mur, avec le pied à ${a} m du mur. À quelle hauteur arrive-t-elle?`],
  pa_esc: (c, a, c2, a2, d, b) => `L’échelle est l’hypoténuse et la hauteur h un côté de l’angle droit (on soustrait): h² = ${c}² − ${a}² = ${c2} − ${a2} = ${d}, donc h = √${d} = <b>${b} m</b> (vérifie-le: ${b} × ${b} = ${d}).`,
  pa_s: [(a, b, c) => `La diagonale est l’hypoténuse: d² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}, donc d = √${a * a + b * b} = <b>${c} m</b>.`, (l, m, h) => `La hauteur partage la base en deux moitiés (${m} cm) et forme un triangle rectangle dont l’hypoténuse est le côté égal: h² = ${l}² − ${m}² = ${l * l} − ${m * m} = ${l * l - m * m}, donc h = √${l * l - m * m} = <b>${h} cm</b>.`, (c, a, b) => `L’échelle est l’hypoténuse: h² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${c * c - a * a}, donc h = √${c * c - a * a} = <b>${b} m</b>.`],
  p3_q: (a, b, c) => `Combien mesure la diagonale d’une boîte (pavé droit) de ${a} cm × ${b} cm × ${c} cm?`,
  p3_s: (a, b, c, s, r) => `Pythagore dans l’espace: D² = ${a}² + ${b}² + ${c}² = ${a * a} + ${b * b} + ${c * c} = ${s}, donc D = √${s} = <b>${r} cm</b>.`,
  ta_q: (a, b, a2) => `Deux droites sont sécantes en un point O et deux droites parallèles les coupent (comme sur la figure de la leçon). Sur l’une, OA = ${a} cm et AB = ${b} cm; sur l’autre, OA′ = ${a2} cm. Combien mesure A′B′?`,
  ta_s: (a, b, a2, r, k) => `Théorème de Thalès: les segments d’une droite sont proportionnels à ceux de l’autre. Le rapport vaut OA′ : OA = ${a2} : ${a} = ${k}. Donc A′B′ = AB × ${k} = ${b} × ${k} = <b>${r} cm</b>.`,
  ta2_q: (h, s, S2) => `Un bâton de ${h} m projette une ombre de ${s} m. À la même heure, un arbre projette une ombre de ${S2} m. Combien mesure l’arbre?`,
  ta2_s: (h, s, S2, r, k) => `Les deux triangles (objet, ombre et rayon de soleil) sont semblables: le rapport hauteur/ombre est le même. Pour le bâton, ${h} : ${s} = ${k}. Pour l’arbre, x = ${S2} × ${k} = <b>${r} m</b>.`,
  se_q: [(l, l2) => `Deux figures sont semblables. Un côté de la première mesure ${l} cm et le côté correspondant de la seconde, ${l2} cm. Quel est le rapport de similitude (seconde/première)?`, (k, A, red) => `Une figure d’aire ${A} cm² est ${red ? "réduite" : "agrandie"} avec un rapport de similitude de ${k}. Quelle est l’aire de la nouvelle figure?`, (k, V, red) => `Un solide de volume ${V} cm³ est ${red ? "réduit" : "agrandi"} avec un rapport de ${k}. Quel est le volume du nouveau solide?`],
  se_s: [(l2, l, k) => `k = ${l2}/${l} = <b>${k}</b>.`, (k, A, k2, r) => `Les aires sont multipliées par k² = ${k}² = ${k} × ${k} = ${k2}: ${A} × ${k2} = <b>${r} cm²</b>.`, (k, V, k3, r) => `Les volumes sont multipliés par k³ = ${k}³ = ${k} × ${k} × ${k} = ${k3}: ${V} × ${k3} = <b>${r} cm³</b>.`],
  av_q: [(a, b, h) => `Calcule le volume d’un pavé droit de ${a} × ${b} × ${h} cm (en cm³).`, (a, b, h) => `Calcule l’aire totale d’un pavé droit de ${a} × ${b} × ${h} cm (en cm²).`, (a, h) => `Calcule le volume d’une pyramide à base carrée de ${a} cm de côté et de ${h} cm de hauteur (en cm³; si le résultat n’est pas exact, arrondis au centième).`, (r, h) => `Calcule le volume d’un cylindre de rayon ${r} cm et de hauteur ${h} cm (en cm³; utilise la touche π de la calculatrice et arrondis au centième).`, (r, h) => `Calcule l’aire totale d’un cylindre de rayon ${r} cm et de hauteur ${h} cm (en cm²; utilise la touche π de la calculatrice et arrondis au centième).`, (r, h) => `Calcule le volume d’un cône de rayon ${r} cm et de hauteur ${h} cm (en cm³; utilise la touche π de la calculatrice et arrondis au centième).`, r => `Calcule le volume d’une boule de rayon ${r} cm (en cm³; utilise la touche π de la calculatrice et arrondis au centième).`],
  av_s: [
    (a, b, h, V) => `V = longueur × largeur × hauteur = ${a} × ${b} × ${h} = <b>${V} cm³</b>.`,
    (a, b, h, ab, ah, bh, A) => `Six faces, égales deux à deux: 2 × (${a} × ${b}) + 2 × (${a} × ${h}) + 2 × (${b} × ${h}) = ${ab} + ${ah} + ${bh} = <b>${A} cm²</b>.`,
    (a, h, a2, a2h, eq, v) => `Aire de la base: ${a}² = ${a2} cm². V = (aire de la base × hauteur) : 3 = ${a2} × ${h} : 3 = ${a2h} : 3 ${eq} <b>${v} cm³</b>.`,
    (r, h, k, v) => `V = π × r² × h = π × ${r}² × ${h} = ${k}π ≈ <b>${v} cm³</b>.`,
    (r, h, lat, bas, k, v) => `Aire latérale: 2π × ${r} × ${h} = ${lat}π. Les deux bases: 2 × π × ${r}² = ${bas}π. Total: ${lat}π + ${bas}π = ${k}π ≈ <b>${v} cm²</b>.`,
    (r, h, k, kd, v) => `V = (π × r² × h) : 3 = π × ${r}² × ${h} : 3 = ${k}π : 3 ${kd ? `= ${kd} ` : ""}≈ <b>${v} cm³</b>.`,
    (r, r3, k4, kd, v) => `V = (4/3) × π × r³ = 4 × π × ${r}³ : 3 = ${k4}π : 3 ${kd ? `= ${kd} ` : ""}≈ <b>${v} cm³</b>.`],
  AP: {
    ort_q: (a, b, c) => `Calcule l’aire totale d’un pavé droit de ${a} × ${b} × ${c} cm (en cm²).`,
    ort_s: (a, b, c, ab, ac, bc) => `Six faces, égales deux à deux: deux de ${a} × ${b} = ${ab}, deux de ${a} × ${c} = ${ac} et deux de ${b} × ${c} = ${bc} cm². Aire totale: 2 × (${ab} + ${ac} + ${bc}) = 2 × ${ab + ac + bc} = <b>${2 * (ab + ac + bc)} cm²</b>.`,
    cubo_q: l => `Calcule l’aire totale d’un cube de ${l} cm d’arête (en cm²).`,
    cubo_s: (l, l2, A) => `Six faces carrées de ${l} × ${l} = ${l2} cm²: 6 × ${l2} = <b>${A} cm²</b>.`,
    tri_q: (p, q, h) => `Un prisme droit a pour base un triangle rectangle dont les côtés de l’angle droit mesurent ${p} cm et ${q} cm, et sa hauteur est de ${h} cm. Quelle est son aire totale (en cm²)?`,
    tri_s: (p, q, r, s, P, h, AL, b1, b2) => `Hypoténuse de la base, par Pythagore: √(${p}² + ${q}²) = √${s} = ${r} cm. Périmètre de la base: ${p} + ${q} + ${r} = ${P} cm. Aire latérale: ${P} × ${h} = ${AL} cm². Chaque base mesure ${p} × ${q} : 2 = ${b1} cm²; les deux, ${b2} cm². Aire totale: ${AL} + ${b2} = <b>${AL + b2} cm²</b>.`,
    pa_q: (L, ap) => `Une pyramide régulière à base carrée a une base de ${L} cm de côté et un apothème de ${ap} cm. Quelle est son aire totale (en cm²)?`,
    pa_s: (L, ap, c, AL, B) => `Chaque face latérale est un triangle de ${L} × ${ap} : 2 = ${c} cm²; les quatre, ${AL} cm². Base: ${L}² = ${B} cm². Aire totale: ${AL} + ${B} = <b>${AL + B} cm²</b>.`,
    ph_q: (L, h, lat) => `Une pyramide régulière à base carrée a une base de ${L} m de côté et ${h} m de hauteur. Combien mesure son aire ${lat ? "latérale" : "totale"} (en m²)?`,
    ph_s: (L, m, h, s, ap, c, AL, B, lat) => `D’abord, l’apothème de la pyramide: la hauteur (${h} m), la moitié du côté (${m} m) et l’apothème forment un triangle rectangle. Apothème = √(${h}² + ${m}²) = √${s} = ${ap} m. Chaque face mesure ${L} × ${ap} : 2 = ${c} m²; les quatre, ${AL} m². ` + (lat ? `Aire latérale: <b>${AL} m²</b>.` : `Base: ${L}² = ${B} m². Aire totale: ${AL} + ${B} = <b>${AL + B} m²</b>.`),
  },
  AR: {
    cil_q: (r, h, tot) => `Calcule l’aire ${tot ? "totale" : "latérale"} d’un cylindre de rayon ${r} cm et de hauteur ${h} cm.`,
    cil_s: (r, h, lat, bas, tot) => `Aire latérale: 2π × ${r} × ${h} = ${lat}π cm².` + (tot ? ` Les deux bases: 2 × π × ${r}² = ${bas}π cm². Total: ${lat}π + ${bas}π = ${lat + bas}π cm².` : ""),
    cono_q: (r, g, tot) => `Calcule l’aire ${tot ? "totale" : "latérale"} d’un cône de rayon ${r} cm et de génératrice ${g} cm.`,
    conoh_q: (r, h, tot) => `Calcule l’aire ${tot ? "totale" : "latérale"} d’un cône de rayon ${r} cm et de hauteur ${h} cm.`,
    gen_s: (r, h, s, g) => `D’abord la génératrice, par Pythagore: g = √(${r}² + ${h}²) = √${s} = ${g} cm. `,
    cono_s: (r, g, lat, bas, tot) => `Aire latérale: π × ${r} × ${g} = ${lat}π cm².` + (tot ? ` Base: π × ${r}² = ${bas}π cm². Total: ${lat}π + ${bas}π = ${lat + bas}π cm².` : ""),
    esf_q: r => `Calcule l’aire d’une sphère de rayon ${r} cm.`,
    esf_s: (r, r2, k) => `A = 4π × ${r}² = 4π × ${r2} = ${k}π cm².`,
    k_q: "Donne le résultat en fonction de π: si l’aire est k × π cm², combien vaut k?",
    k_s: k => `L’aire est ${k}π cm², donc <b>k = ${k}</b>.`,
    dec_q: "Arrondis au dixième (utilise la touche π de la calculatrice).",
    dec_s: (k, v) => `Avec la touche π: ${k}π ≈ <b>${v} cm²</b>.`,
  },
  re_q: (A, B) => `Calcule le coefficient directeur de la droite qui passe par A${cp(A)} et B${cp(B)}.`,
  re_s: (y2, y1, x2, x1, fr, m) => `a = (y₂ − y₁)/(x₂ − x₁) = (${y2} − ${y1})/(${x2} − ${x1}) = ${fr ? fr + " = " : ""}<b>${m}</b>.`,
  re2_q: (A, B) => `Écris l’équation de la droite qui passe par A${cp(A)} et B${cp(B)}, sous la forme y = ax + b.`,
  re_hint: "Écris la droite sous la forme y = ax + b, par exemple y = 2x − 3 ou y = x/2 + 1.",
  re2_s: (sl_, y1, mp, x1, p, pp, n, E) => `D’abord le coefficient directeur: ${sl_.replace(/<\/?b>/g, "")} Ensuite, on remplace par les coordonnées du point A dans y = ax + b: ${y1} = ${mp} × ${x1} + b, c’est-à-dire ${y1} = ${p} + b, donc b = ${y1} − ${pp} = ${n}. Droite: <b>${E}</b>.`,
};
// ═════ Inéquations, la parabole y = ax² et la fréquence ═════
const gt = s => s.replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pt = q => /…$/.test(q) ? q : q + ".";   // pas de point après « … »

// m8.inecuacion
M8.IN = {
  resuelve_q: e => `Résous l’inéquation <b>${gt(e)}</b>.`,
  pasos: (e, s1, s2, m, negM, fin, s0) => `${gt(e)} → ${gt(s1)} → ${gt(s2)}. On divise les deux membres par ${neg(m)}${negM ? `, qui est <b>négatif</b>: on <b>change le sens</b> de l’inégalité` : " (positif, donc le sens ne change pas)"}. Solutions: <b>${gt(fin)}</b>.`,
  entero_q: (e, up) => `Résous <b>${gt(e)}</b>. Quel est le ${up ? "plus grand" : "plus petit"} nombre entier qui vérifie l’inéquation?`,
  entero_s: (fin, up, r, eq) => `Avec ${gt(fin)}, le ${up ? "plus grand" : "plus petit"} entier est <b>${neg(r)}</b>${eq ? " (la borne convient, car l’inégalité est large: elle contient le signe égal)" : " (la borne ne convient pas, car l’inégalité est stricte)"}.`,
  recta_q: "Quelle inégalité la droite graduée représente-t-elle?",
  recta_s: (full, left, fin) => `Le point est ${full ? "<b>plein</b>: la borne est comprise (≤ ou ≥)" : "<b>vide</b>: la borne n’est pas comprise (&lt; ou &gt;)"}, et la demi-droite part vers la ${left ? "gauche (les nombres plus petits)" : "droite (les nombres plus grands)"}, d’où <b>${gt(fin)}</b>.`,
  sala_q: (F, p, B) => `La location d’une salle coûte ${F} € plus ${p} € par invité, et on ne veut pas dépenser plus de ${B} €. Combien d’invités peut-il y avoir au maximum?`,
  sala_s: (F, p, B, q, r) => `« Pas plus de » se traduit par ≤: ${F} + ${p}x ≤ ${B} → ${p}x ≤ ${B - F} → x ≤ ${pt(q)} Comme le nombre d’invités est entier, il y en a au maximum <b>${r}</b>.`,
  asc_q: (M, m0, w) => `Un ascenseur supporte au maximum ${M} kg. Un employé de ${m0} kg y monte avec des caisses de ${w} kg chacune. Combien de caisses peut-il monter, au plus, en un seul voyage?`,
  asc_s: (m0, w, M, q, r) => `${m0} + ${w}x ≤ ${M} → ${w}x ≤ ${M - m0} → x ≤ ${pt(q)} Le nombre de caisses est entier: au maximum <b>${r}</b>.`,
  movil_q: (b, p, B) => `Ton forfait de téléphone coûte ${b} € par mois, et chaque gigaoctet (Go) supplémentaire, ${p} € de plus. Tu ne veux pas payer plus de ${B} € par mois. Combien de Go supplémentaires peux-tu utiliser au maximum?`,
  movil_s: (b, p, B, d, q, r) => `${b} + ${p}x ≤ ${B} → ${p}x ≤ ${d} → x ≤ ${pt(q)} Au maximum, <b>${r}</b> Go supplémentaires.`,
  ahorro_q: (s, a, G) => `Tu as ${s} € d’économies et, chaque semaine, tu mets ${a} € de côté. Tu veux avoir au moins ${G} € pour t’acheter un vélo. Pendant combien de semaines devras-tu économiser, au minimum?`,
  ahorro_s: (s, a, G, d, q, r) => `« Au moins » se traduit par ≥: ${s} + ${a}x ≥ ${G} → ${a}x ≥ ${d} → x ≥ ${pt(q)} Le nombre de semaines est entier: au minimum <b>${r}</b>.`,
  essol_q: (e, x) => `Le nombre ${neg(x)} est-il une solution de l’inéquation <b>${gt(e)}</b>?`,
  sino: ["Oui", "Non"],
  essol_s: (x, l, r, s, ok) => `On remplace x par ${neg(x)}: on obtient ${l} ${gt(s)} ${r}, ce qui est <b>${ok ? "vrai" : "faux"}</b>. ${ok ? "C’est" : "Ce n’est pas"} une solution.`,
  prop_q: (rel, ea, eb) => `Si a ${gt(rel)} b, quel signe va dans la case? <b>${ea} ☐ ${eb}</b>`,
  prop_s: (add, negM, lt, ea, eb, r, m) => {
    if (add) return `Ajouter ou soustraire le même nombre aux deux membres ne change pas le sens de l’inégalité: <b>${ea} ${gt(r)} ${eb}</b>.`;
    if (!negM) return `Multiplier par un nombre positif ne change pas le sens: <b>${ea} ${gt(r)} ${eb}</b>.`;
    const [u, v] = lt ? [1, 2] : [2, 1], pu = m * u, pv = m * v;   // exemple avec le même facteur et le même sens que l’énoncé
    return `Multiplier les deux membres par un nombre <b>négatif</b> change le sens: <b>${ea} ${gt(r)} ${eb}</b>. Par exemple, ${u} ${lt ? "&lt;" : "&gt;"} ${v}, mais ${neg(m)} × ${u} = ${neg(pu)} et ${neg(m)} × ${v} = ${neg(pv)}, et ${neg(pu)} ${lt ? "&gt;" : "&lt;"} ${neg(pv)}.`;
  },
};

// m8.parabola
M8.PB = {
  escala_w: ["l’aire", "la distance"],
  valor_q: (E, x) => `Pour la fonction <b>${E}</b>, combien vaut y quand x = ${x}?`,
  valor_s: (a, x, x2, y, n) => `On élève d’abord au carré, puis on multiplie: y = ${a} × ${x}² = ${a} × ${x2} = <b>${y}</b>.${n ? " Le carré d’un nombre négatif est positif." : ""}`,
  tabla_q: E => `Complète le tableau de valeurs de <b>${E}</b>.`,
  tabla_s: (list, up) => `${list}. Les valeurs vont par paires (x et −x donnent le même y): l’axe des ordonnées est l’axe de symétrie, et le sommet (0; 0) est un ${up ? "minimum" : "maximum"}.`,
  hallar_q: p => `Une parabole d’équation y = ax² passe par le point <b>${cp(p)}</b>. Combien vaut a?`,
  hallar_s: (y, x, x2, a, E) => x2 === 1 ? `On remplace par les coordonnées du point: ${y} = a × ${x}² = a, donc <b>a = ${a}</b>. La parabole est ${E}.` : `On remplace par les coordonnées du point, ${y} = a × ${x}² = ${x2}a, donc a = ${y} : ${x2} = <b>${a}</b>. La parabole est ${E}.`,
  abre_q: E => `Dans quel sens s’ouvre la parabole <b>${E}</b>?`,
  abre_o: ["Vers le haut, et son sommet est un minimum", "Vers le bas, et son sommet est un maximum", "Cela dépend de la valeur de x"],
  abre_s: (a, up) => up ? `a = ${a} est positif: les valeurs de y sont positives ou nulles. Elle s’ouvre <b>vers le haut</b> et le sommet (0; 0) est le point le plus bas, un <b>minimum</b>.` : `a = ${a} est négatif: les valeurs de y sont négatives ou nulles. Elle s’ouvre <b>vers le bas</b> et le sommet (0; 0) est le point le plus haut, un <b>maximum</b>.`,
  cerrada_q: "Laquelle de ces paraboles est la plus fermée (la plus étroite)?",
  abierta_q: "Laquelle de ces paraboles est la plus ouverte (la plus large)?",
  cerr_s: (abs, e, closed) => `On compare la valeur absolue de a (${abs}), sans regarder le signe: plus elle est ${closed ? "grande" : "petite"}, plus la parabole est ${closed ? "fermée" : "ouverte"}. La plus ${closed ? "fermée" : "ouverte"} est <b>${e}</b>.`,
  sino: ["Oui", "Non"],
  pasa_q: (E, p) => `Le point <b>${cp(p)}</b> est-il sur la parabole <b>${E}</b>?`,
  pasa_s: (a, x, g, y, ok) => `Pour cette valeur de x: y = ${a} × ${x}² = ${g}. ${ok ? `C’est la même valeur: le point <b>est</b> sur la parabole.` : `${g} ≠ ${y}: le point <b>n’est pas</b> sur la parabole.`}`,
  escala_q: [k => `L’aire d’un carré est y = x², où x est la longueur du côté. Si on multiplie le côté par ${k}, par combien l’aire est-elle multipliée?`, k => `Une pierre qu’on lâche parcourt d = 4,9t² mètres en t secondes. Si on multiplie le temps par ${k}, par combien la distance parcourue est-elle multipliée?`],
  escala_s: (k, v, what) => `Si ${v} est multiplié par ${k}, ${v}² est multiplié par ${k}² = ${k * k}: (${k}${v})² = ${k}² × ${v}² = ${k * k}${v}². ${cap(what)} est multipliée par <b>${k * k}</b>. Ce n’est pas une situation de proportionnalité: ${k === 2 ? "quand on double" : k === 3 ? "quand on triple" : `quand on multiplie par ${k}`}, on obtient ${k * k} fois plus.`,
  graf_q: "Quelle est l’équation de la parabole tracée (même échelle sur les deux axes)?",
  graf_s: (a, a4, up, E) => `Le sommet est (0; 0). Elle s’ouvre vers le ${up ? "haut" : "bas"}, donc a est ${up ? "positif" : "négatif"}. Elle passe par le point (1; ${a}) (et aussi par (2; ${a4})), donc a = ${a}. C’est <b>${E}</b>.`,
};

// m8.frecrel
M8.FR = {
  // [ce qu’on lance, l’événement observé, l’événement contraire]
  objs: [["une punaise", "pointe en l’air", "sur le côté"], ["un bouchon", "à l’envers", "pas à l’envers"], ["un gobelet en plastique", "sur le côté", "pas sur le côté"], ["un dé truqué", "6", "pas de 6"], ["une pièce tordue", "face", "pile"]],
  h_q: (o, N, ev, f) => `On lance ${o} ${N} fois et on obtient ${f} fois le résultat « ${ev} ». Estime la probabilité de l’événement « ${ev} » (en écriture décimale; arrondis au millième si nécessaire).`,
  h_s: (f, N, h) => `La fréquence est ${nn(f)}/${nn(N)} ${ig(f, N)} ${h}. Avec autant de lancers, c’est une bonne estimation: P ≈ <b>${h}</b>.`,
  contr_q: (o, N, ev, f, other) => `On lance ${o} ${N} fois et on obtient ${f} fois le résultat « ${ev} ». Estime la probabilité de l’événement « ${other} » (en écriture décimale).`,
  contr_s: (f, N, h, r, other) => `P ≈ ${nn(f)}/${nn(N)} ${ig(f, N)} ${h} pour l’événement observé. Celle de « ${other} » est celle de l’événement contraire: 1 − ${h} = <b>${r}</b>.`,
  // [énoncé (N), issues favorables, issues possibles]
  esperado: [[N => `On lance un dé ${N} fois. Combien de fois peut-on s’attendre à obtenir le 4?`, 1, 6], [N => `On lance un dé ${N} fois. Combien de fois peut-on s’attendre à obtenir un nombre pair?`, 1, 2],
    [N => `On lance un dé ${N} fois. Combien de fois peut-on s’attendre à obtenir un multiple de 3?`, 1, 3], [N => `On lance une pièce ${N} fois. Combien de fois peut-on s’attendre à obtenir face?`, 1, 2],
    [N => `On lance deux pièces ${N} fois. Combien de fois peut-on s’attendre à obtenir deux fois face?`, 1, 4], [N => `La probabilité qu’un bouchon tombe à l’envers est 0,35. Combien de fois peut-on s’attendre à ce qu’il tombe à l’envers en ${N} lancers?`, 7, 20]],
  esp_q: (w, N) => w(N),
  esp_s: (N, a, b, r) => `Nombre attendu = N × P(A) = ${N} × ${b === 20 ? "0,35" : `${a}/${b}`} = <b>${r}</b>. C’est une valeur approchée: en réalité, on obtiendra un nombre proche.`,
  vaso: ["sur le côté", "à l’endroit", "à l’envers"],
  tres_q: (N, ns, j) => `On lance un gobelet en plastique ${N} fois: il tombe sur le côté ${ns[0]} fois, à l’endroit ${ns[1]} fois et à l’envers ${ns[2]} fois. Estime la probabilité qu’il tombe <b>${["sur le côté", "à l’endroit", "à l’envers"][j]}</b> (en écriture décimale).`,
  tres_s: (w, f, N, p) => `P(${w}) ≈ ${nn(f)}/${nn(N)} ${ig(f, N)} <b>${p}</b>. Les trois estimations ont pour somme 1.`,
  // [énoncé (N, f), probabilité, probabilité écrite, conclusion]
  juicio: [[(N, f) => `On lance une pièce ${N} fois et on obtient ${f} fois face.`, 0.5, "0,5", "la pièce serait truquée"], [(N, f) => `On lance un dé ${N} fois et le 6 sort ${f} fois.`, 1 / 6, "1/6 ≈ 0,167", "le dé serait truqué"]],
  juicio_q: (w, N, f) => `${w(N, f)} Que peut-on dire?`,
  juicio_o: ["Il y a très probablement une tricherie", "Avec si peu de lancers, on ne peut pas savoir", "Cela paraît normal: la fréquence est très proche de la probabilité"],
  juicio_s: (c, f, N, h, p, obj) => [`La fréquence est ${nn(f)}/${nn(N)} ${ig(f, N)} ${h}, très loin de ${p}. Avec ${N} lancers, un tel écart est très suspect: <b>il y a très probablement une tricherie</b> (${obj}).`,
    `La fréquence est ${nn(f)}/${nn(N)} ${ig(f, N)} ${h}, assez loin de ${p}, mais avec si peu de répétitions elle varie beaucoup et un tel résultat arrive souvent: <b>on ne peut pas savoir</b>. Il faudrait répéter l’expérience beaucoup plus de fois.`,
    `La fréquence est ${nn(f)}/${nn(N)} ${ig(f, N)} ${h}, très proche de ${p}: avec ${N} lancers, <b>cela paraît normal</b>, comme le dit la loi des grands nombres.`][c],
  falacia_q: n => `Une pièce équilibrée est tombée ${n} fois de suite sur face. Quelle est la probabilité d’obtenir pile au lancer suivant?`,
  falacia_o: ["0,5", "Plus de 0,5", "Moins de 0,5"],
  falacia_s: "Le hasard ne « compense » pas: la pièce n’a pas de mémoire et chaque lancer est indépendant des précédents. La probabilité reste <b>0,5</b>.",
};
// m8.lineal
M8.LI = {
  sino: ["Oui", "Non"],
  m_q: P => `La droite <b>y = ax</b> passe par le point <b>${cp(P)}</b>. Combien vaut a?`,
  m_s: (y, x, m, E) => `On remplace x et y par les coordonnées du point dans y = ax, ce qui donne ${y} = a × ${x}. Donc a = y : x = ${y} : ${x} = <b>${m}</b>. La fonction est ${E}.`,
  tab_q: E => `Complète le tableau de valeurs de la fonction <b>${E}</b>.`,
  tab_s: (m, list) => `On multiplie chaque x par ${m}: ${list}. Remarque que pour x = 0, on obtiendrait y = 0: la droite passe par l’origine.`,
  es_q: (xs, ys) => `Dans un tableau, aux valeurs x = ${xs} correspondent les valeurs y = ${ys}. Est-ce une fonction linéaire (y = ax)?`,
  inc_q: "Laquelle de ces droites est la plus inclinée (la plus pentue)?",
  inc2_q: "Laquelle de ces droites est la moins inclinée (la plus « couchée »)?",
  inc_s: (l, e, big) => `L’inclinaison dépend du coefficient directeur, sans regarder son signe (le signe dit seulement si la droite monte ou descend): ${l}. Le ${big ? "plus grand" : "plus petit"} est celui de <b>${e}</b>.`,
  es_s: (q, yes, E) => `On calcule les quotients y : x (${q}). ${yes ? `Ils sont tous égaux: <b>oui</b>, c’est une fonction linéaire, ${E}.` : `Ils ne sont pas égaux: <b>non</b>, ce n’est pas une fonction linéaire (c’est une droite qui ne passe pas par l’origine).`}`,
};

// ═════ Fractions, puissances, racines, polynômes, proportionnalité, équations, systèmes, géométrie ═════
const corta = (p, q, g) => p === q ? `le ${p} du numérateur et le ${q} du dénominateur se simplifient` : `${p} et ${q} par ${g}`;
const simp = cuts => `(on simplifie avant de multiplier: ${cuts.join("; ")})`;
// m8.frpot
M8.FP = {
  corta, simp,
  q: e => `Calcule et donne le résultat sous forme de fraction irréductible: <b>${e}</b>`,
  par: even => even ? "(exposant pair, donc positif)" : "(exposant impair, donc négatif)",
  par_: t => `Parenthèses: ${t}.`,
  pot: t => `Puissance (on élève le numérateur et le dénominateur): ${t}.`,
  prod: t => `Produit: ${t}.`,
  coc: t => `On calcule le quotient en multipliant par l’inverse, ${t}.`,
  resta: t => `Soustraction: ${t}.`,
  suma: t => `Addition: ${t}.`,
  fin: r => `Résultat: <b>${r}</b>.`,
};
// m8.frprob
M8.FB = {
  corta, simp,
  queda1: t => `Après la première partie, il reste ${t} du total.`,
  luego: t => `La deuxième partie est une fraction de ce qui reste (et non du total): ${t} du total.`,
  queda2: t => `Il reste ${t} du total.`,
  fin: r => `Il lui reste <b>${r}</b> de son argent de poche.`,
  frac_q: (nm, a, c) => `${nm} dépense ${a} de son argent de poche au cinéma et ${c} de ce qui lui reste pour un livre. Quelle fraction de son argent de poche lui reste-t-il? (Fraction irréductible.)`,
  total_q: [(nm, a, c, r) => `${nm} dépense ${a} de son argent pour des baskets et ${c} de ce qui lui reste pour un jeu vidéo. Il lui reste encore ${r} €. Quelle était la somme de départ?`,
    (nm, a, c, r) => `${nm} lit ${a} d’un livre le samedi et ${c} de ce qui reste le dimanche. Il lui reste encore ${r} pages à lire. Combien de pages le livre a-t-il?`],
  total_s: (Q, r, qn, qd, j, tot, ctx) => { const u = ctx ? "pages" : "€"; return `Si ${Q} du total ${qn === 1 ? "correspond" : "correspondent"} à ${r} ${u}, ${qn === 1 ? "" : `1/${qd} correspond à ${r} : ${qn} = ${j} ${u}, et `}le total (${qd}/${qd}) vaut ${qd} × ${j} = <b>${tot} ${u}</b>.`; },
  dep_q: (a, L, c) => `Une cuve est remplie jusqu’${/^1\//.test(a) ? "à" : "aux"} ${a} de sa capacité. Si on ajoute ${L} litres, elle est remplie jusqu’${/^1\//.test(c) ? "à" : "aux"} ${c}. Quelle est sa capacité, en litres?`,
  dep_s: (dt, D, L, dn, dd, j, tot, a, va, c, vc) => `Les ${L} litres représentent la différence, soit ${dt} de la cuve. ${dn === 1 ? "" : `1/${dd} correspond à ${L} : ${dn} = ${j} L. `}Capacité: ${dd} × ${j} = <b>${tot} L</b>. Vérification: ${a} de ${tot}, c’est ${va} L; ${va} + ${L} = ${va + L}, et ${c} de ${tot}, c’est ${vc} L. ✓`,
  clase_q: (N, a, c) => `Dans une classe de ${N} élèves, ${a} vont au collège à pied et ${c} en bus; les autres y vont à vélo. Combien d’élèves vont au collège à vélo?`,
  clase_s: (st, rt, r, N, ans) => `À pied ou en bus: ${st}. À vélo: ${rt} de la classe. ${r[0] === 1 ? "" : "Les "}${r[0]}/${r[1]} de ${N}, c’est ${N} : ${r[1]} × ${r[0]} = <b>${ans}</b> ${ans === 1 ? "élève" : "élèves"}.`,
};
// m8.periodico
const bar = x => {   // « 0,2727… » → 0,27 avec une barre sur la période
  const m = /^(−?\d+),(\d+)…$/.exec(x); if (!m) return x;
  const s = m[2], ov = t => `<span style="text-decoration:overline">${t}</span>`;
  for (let a = 0; a < s.length; a++) for (let L = 1; 2 * L <= s.length - a; L++) {
    const t = s.slice(a); let ok = true;
    for (let i = L; i < t.length; i++) if (t[i] !== t[i - L]) { ok = false; break; }
    if (ok) return `${m[1]},${s.slice(0, a)}${ov(t.slice(0, L))}`;
  }
  return `${m[1]},${ov(s)}`;
};
M8.PE = {
  q: x => `Écris le nombre dont l’écriture décimale périodique est <b>${bar(x)}</b> (${x}) sous forme de fraction irréductible.`,
  puro_s: (x, k, p10, xb, big, E, M, diff, ans) => `On pose x = ${x} La période a ${k} chiffre${k > 1 ? "s" : ""}, donc on multiplie par ${p10}: ${p10}x = ${xb} On soustrait pour que la partie illimitée disparaisse: ${p10}x − x = ${E ? `${big} − ${E} = ` : ""}${diff}, c’est-à-dire ${M}x = ${diff}. x = ${diff}/${M}${`${diff}/${M}` === ans ? "" : ` = ${ans}`}. Résultat: <b>${ans}</b>.`,
  mixto_s: (x, x10, p, xb, k, nb, n10, M, diff, ans) => `On pose x = ${x} D’abord, on fait passer la partie non périodique à gauche de la virgule: 10x = ${x10} Maintenant la période a ${k} chiffre${k > 1 ? "s" : ""}, donc on multiplie 10x par ${p / 10}: ${p}x = ${xb} On soustrait: ${p}x − 10x = ${nb} − ${n10}, c’est-à-dire ${M}x = ${diff}. x = ${diff}/${M}${`${diff}/${M}` === ans ? "" : ` = ${ans}`}. Résultat: <b>${ans}</b>.`,
  tipos: ["Écriture décimale finie", "Périodique pure", "Périodique mixte"],
  tipo_q: f => `Sans effectuer la division, quel type d’écriture décimale donne la fraction <b>${f}</b>?`,
  tipo_s: (f, b, k, dtxt, c, dec) => `Simplifie d’abord! ${f} = ${b} (en divisant par ${k}). Maintenant, le dénominateur est ${dtxt}: ${["il n’a que les facteurs 2 et 5 → écriture <b>finie</b>", "il n’a ni 2 ni 5 → périodique <b>pure</b>", "il a 2 ou 5 et aussi un autre facteur premier → périodique <b>mixte</b>"][c]} (${b} = ${bar(dec)}). Si tu ne simplifies pas, le ${k} du dénominateur te trompe.`,
};
// m8.potprop
M8.PP = {
  una_q: (e, b) => `Écris <b>${e}</b> sous la forme d’une seule puissance de ${b}. Quel est l’exposant?`,
  una_s: (sum, t, b) => `Même base: dans un produit, on additionne les exposants et, dans un quotient, on soustrait celui du diviseur. ${sum} = ${neg(t)}. C’est ${b}<sup>${neg(t)}</sup>${t < 0 ? ` = 1/${b}${t < -1 ? `<sup>${-t}</sup>` : ""}` : ""}; l’exposant est <b>${neg(t)}</b>.`,
  base_s: (b, pasos, junto, sum, t) => `D’abord, on écrit tout en base ${b}: ${pasos.join(" et ")} (puissance d’une puissance: on multiplie les exposants). On obtient ${junto} = ${b}<sup>${sum}</sup> = ${b}<sup>${neg(t)}</sup>. L’exposant est <b>${neg(t)}</b>.`,
  pot_s: (m, n, t, b) => `Puissance d’une puissance: on multiplie les exposants, ${m} × ${n} = ${neg(t)}. C’est ${b}<sup>${neg(t)}</sup>; l’exposant est <b>${neg(t)}</b>.`,
  mismo_q: e => `Calcule <b>${e}</b> sans calculer chaque puissance séparément.`,
  mismo_s: (a, c, n, mul, base, v) => `Les exposants sont égaux, donc on ${mul ? "multiplie" : "divise"} les bases, ${mul ? `${a}<sup>${n}</sup> × ${c}<sup>${n}</sup> = (${a} × ${c})<sup>${n}</sup>` : `${a}<sup>${n}</sup> : ${c}<sup>${n}</sup> = (${a} : ${c})<sup>${n}</sup>`} = ${base}<sup>${n}</sup> = <b>${nn(v)}</b>.`,
};
// m8.raizaprox
M8.RA = {
  q: n => `Calcule √${n} par essais successifs, au dixième <b>par défaut</b> (la valeur qui reste en dessous, sans arrondir). Tu peux utiliser la calculatrice pour les carrés.`,
  s: (n, a, a2, a1, a12, lo, lo2, hi, hi2) => `D’abord les entiers: ${a}² = ${a2} et ${a1}² = ${a12}, donc √${n} est compris entre ${a} et ${a1}. Ensuite les dixièmes: ${lo}² = ${lo2} (on n’atteint pas ${n}) et ${hi}² = ${hi2} (on dépasse). Par défaut, √${n} ≈ <b>${lo}</b> (et par excès, ${hi}).`,
  ex_q: e => `Calcule <b>${e}</b>.`,
  fr_q: "(Écris le résultat sous forme de fraction.)",
  dec_s: (x, x2, trap) => `On cherche un nombre dont le carré est ${x2}: ${x}² = ${x} × ${x} = ${x2}, donc la racine est <b>${x}</b>. (Compte les chiffres après la virgule: quand on élève au carré, leur nombre double. C’est pourquoi √${trap} n’est pas égal à ${x}.)`,
  fr_s: (p, q, p2, q2) => `Racine du numérateur et du dénominateur: √${p2} = ${p} et √${q2} = ${q}, donc √(${p2}/${q2}) = <b>${p}/${q}</b>. Vérification: (${p}/${q})² = ${p2}/${q2}. ✓`,
  cub_s: (r, rp, c) => `On cherche un nombre dont le cube est ${c}: ${rp}³ = ${rp} × ${rp} × ${rp} = ${c}. La racine cubique est <b>${r}</b>${String(c).startsWith("−") ? " (les racines cubiques des nombres négatifs existent et sont négatives)" : ""}.`,
};
// m8.polvocab
M8.PV2 = {
  sino: ["Oui", "Non"],
  gr_q: p => `Quel est le degré du polynôme <b>${p}</b>?`,
  gr_s: (l, g) => `Le degré d’un polynôme est le plus grand des degrés de ses termes (même si ce terme n’est pas écrit en premier): ${l}. Le plus grand est <b>${g}</b>.`,
  mo_q: m => `Quel est le degré du monôme <b>${m}</b>?`,
  mo_s: (m, l, s, g) => `Le degré d’un monôme est la somme des exposants de toutes ses lettres (${l}): ${s} = <b>${g}</b>. Le coefficient ne compte pas.`,
  val_q: (p, a) => `Calcule P(${a}) si P(x) = <b>${p}</b>.`,
  val_s: (a, s, v, r) => `On remplace x par ${a}, entre parenthèses s’il est négatif, et on respecte les priorités opératoires (d’abord les puissances): ${s} = ${v} = <b>${neg(r)}</b>.`,
  raiz_q: (a, p) => `Le nombre ${a} est-il une racine du polynôme <b>${p}</b>?`,
  raiz_s: (a, s, v, r) => `On calcule P(${a}): ${s} = ${v} = ${neg(r)}. ${r === 0 ? "On obtient 0: <b>oui</b>, c’est une racine (le polynôme s’annule pour ce nombre)." : `On n’obtient pas 0: <b>non</b>, ce n’est pas une racine.`}`,
};
// m8.pcvar
M8.PV = {
  // [quoi, unité, valeurs de départ, centimes possibles ?]
  ctx: [["Le loyer d’un appartement", "€", [400, 500, 600, 750, 800, 1000, 1200], 0], ["Le prix d’un billet d’entrée", "€", [8, 10, 12, 15, 20, 25, 40], 1], ["La population d’un village", "habitants", [500, 1200, 2000, 2500, 4000, 8000], 0],
    ["Le nombre de visites d’un site web", "visites", [200, 500, 1200, 2000, 5000], 0], ["Le prix d’un litre d’huile d’olive", "€", [4, 5, 6, 8, 10], 1], ["Le nombre d’adhérents d’un club", "adhérents", [40, 60, 80, 120, 200, 250], 0]],
  q: (o, A, B, u) => `${o} passe de ${A} à ${B} ${u}. Quel est le pourcentage d’évolution? (Écris le nombre; négatif en cas de baisse.)`,
  s: (A, B, i, p, u) => `Le coefficient multiplicateur est valeur finale : valeur initiale = ${B} : ${A} = ${i}. ${p > 0 ? `Il est supérieur à 1, donc il y a une hausse de (${i} − 1) × 100 = <b>${p} %</b>.` : `Il est inférieur à 1, donc il y a une baisse de (1 − ${i}) × 100 = ${-p} %, c’est-à-dire une évolution de <b>${neg(p)} %</b>.`}${p >= 100 ? ` Plus de 100 %! Doubler, c’est augmenter de 100 %; tripler, de 200 %.` : ""}`,
  pp_ctx: [["Le taux de chômage"], ["Le pourcentage d’élèves qui viennent à vélo"], ["Le taux d’humidité de l’air"], ["Le pourcentage de voix d’un parti"]],
  pp_q: (w, a, b) => `${w} passe de ${a} % à ${b} %. Quelle est la variation en points de pourcentage? Et le pourcentage d’évolution? (Négatifs en cas de baisse.)`,
  pp_f: ["Points de pourcentage", "Pourcentage d’évolution"],
  pp_s: (a, b, d, p) => `Points de pourcentage: la différence des deux pourcentages, ${b} − ${a} = <b>${neg(d)}</b> ${Math.abs(d) < 2 ? "point" : "points"}. Le pourcentage d’évolution compare cette différence à la valeur initiale, ${neg(d)} : ${a} = ${dj(String(d / a)).replace("-", "−")}, c’est-à-dire <b>${dj(String(p)).replace("-", "−")} %</b>. Ce n’est pas la même chose: ${Math.abs(d)} ${Math.abs(d) < 2 ? "point" : "points"} sur ${a}, c’est ${dj(String(Math.abs(p)))} % de ce qu’il y avait.`,
};
// m8.consumo
M8.CO = {
  prods: [["Le café", "kg", "g"], ["Le riz", "kg", "g"], ["La lessive liquide", "L", "mL"], ["L’huile", "L", "mL"], ["La farine", "kg", "g"], ["Le jus de fruits", "L", "mL"]],
  pu_q: (p, s1, e1, s2, e2, U) => `${p} se vend en deux formats: ${s1} à ${e1} € et ${s2} à ${e2} €. Quel est le prix au ${U === "kg" ? "kilo" : "litre"}, en euros, du format le moins cher au ${U === "kg" ? "kilo" : "litre"}?`,
  pu_s: (rows, U, win, best) => `Prix au ${U === "kg" ? "kilo" : "litre"} = prix : quantité (en ${U}). ${rows.map(([e, q, k]) => `${e} : ${q} = ${k} €/${U}`).join("; ")}. Le format de ${win} est le moins cher: <b>${best} €/${U}</b>.`,
  of_q: [p => `Avec l’offre « le 2<sup>e</sup> à −${p} % » (${p} % de remise sur le deuxième article), quel pourcentage de remise obtiens-tu sur le total si tu en achètes deux?`,
    (n, m) => `L’offre « ${n} pour le prix de ${m} » (tu en emportes ${n} et tu en paies ${m}) correspond à quel pourcentage de remise? (Arrondis au dixième si nécessaire.)`,
    g => `Un shampoing est vendu avec « ${g} % gratuit » au même prix. À quel pourcentage de remise cela correspond-il? (Arrondis au dixième si nécessaire.)`],
  of_s: [(p, f, t, s, d) => `Pour 2 articles, tu paies 1 + ${f} = ${t}. Tu économises ${s} sur 2, soit ${s} : 2 = ${dj(String(+s.replace(",", ".") / 2))}, c’est-à-dire une remise de <b>${d} %</b> (et non de ${p} %).`,
    (n, m, d) => `Tu en emportes ${n} et tu en paies ${m}: tu ne paies pas ${n - m} article${n - m > 1 ? "s" : ""} sur ${n}. ${n - m}/${n} ${ig(n - m, n)} ${d} %, donc la remise est de <b>${d} %</b>.`,
    (g, t, d) => `Pour le même prix, tu emportes ${t} au lieu de 100: ce que tu paierais pour les ${g} offerts représente ${g}/${t} du total, soit une remise ${g * 1000 % t ? "d’environ " : "de "}<b>${d} %</b> (et non de ${g} %).`],
  pl_q: (C, n, q) => `Un ordinateur coûte ${C} € au comptant ou ${n} mensualités de ${q} €. Quel pourcentage de plus paie-t-on en payant en plusieurs fois?`,
  pl_s: (n, q, T, C, D, i, p) => `En plusieurs fois: ${n} × ${q} = ${T} €. On paie ${T} − ${C} = ${D} € de plus. Par rapport au prix au comptant, cela fait ${D} : ${C} = ${i}, c’est-à-dire <b>${p} %</b> de plus.`,
  tar: [["Une salle de sport", "Une autre", "frais d’inscription"], ["Un opérateur de téléphonie mobile", "Un autre", "frais de mise en service"], ["Une école de musique", "Une autre", "frais d’inscription"], ["Un club de natation", "Un autre", "frais d’inscription"]],
  ta_q: (w, a, b, F) => `${w[0]} demande ${a} € par mois. ${w[1]} demande ${b} € par mois plus ${F} € de ${w[2]} (payés une seule fois). Au bout de combien de mois les deux formules coûtent-elles la même chose?`,
  ta_s: (a, b, F, d, m) => `Avec x mois, la première formule coûte ${a}x et la seconde ${b}x + ${F}. On écrit l’égalité ${a}x = ${b}x + ${F}, puis ${d}x = ${F} et x = ${F} : ${d} = <b>${m}</b> mois. Au-delà, la seconde est moins chère, car chaque mois coûte ${d} € de moins.`,
};
// m8.formula (et les étapes de la formule dans m8.segundo et m8.ecproblema)
const cx1 = k => k === 1 ? "" : String(k);
M8.FO = {
  fs_abc: (a, b, c) => `a = ${a}, b = ${b}, c = ${c}.`,
  fs_D: (pb, pa, pc, b2, ac4, D) => `Discriminant: Δ = b² − 4ac = ${pb}² − 4 × ${pa} × ${pc} = ${b2} ${ac4 < 0 ? "+" : "−"} ${Math.abs(ac4)} = ${neg(D)}.`,
  fs_doble: (nb, den, r) => `Δ = 0: il y a une seule solution (double), x = −b/(2a) = ${nb}/${den} = <b>${r}</b>.`,
  fs_x: (nb, sD, den, f1, r1, f2, r2) => `√Δ = ${sD}. x = (−b ± √Δ)/(2a) = (${nb} ± ${sD})/${den}: x₁ = (${nb} + ${sD})/${den} = ${f1} = <b>${r1}</b>; x₂ = (${nb} − ${sD})/${den} = ${f2} = <b>${r2}</b>.`,
  fs_neg: p => `a est négatif: on multiplie toute l’équation par −1, ce qui ne change pas les solutions: ${p} = 0.`,
  fs_simp: (g, p) => `Tous les coefficients sont des multiples de ${g}, donc on divise par ${g}: ${p} = 0.`,
  r_q: (p, dec) => `Résous l’équation <b>${p} = 0</b>.${dec ? " (Une solution n’est pas entière: écris-la en écriture décimale et sépare les deux solutions par un point-virgule.)" : ""}`,
  hint_pc: "Écris les solutions séparées par un point-virgule, par exemple 1,5; −3.",
  n_q: p => `Combien de solutions l’équation <b>${p} = 0</b> a-t-elle? (Calcule le discriminant.)`,
  n_o: ["Deux solutions distinctes", "Une solution (double)", "Aucune solution"],
  n_s: (a, b, c, pb, pa, pc, b2, ac4, D, caso) => `a = ${a}, b = ${b}, c = ${c}. Δ = b² − 4ac = ${pb}² − 4 × ${pa} × ${pc} = ${b2} ${ac4 < 0 ? "+" : "−"} ${Math.abs(ac4)} = ${neg(D)}. ` +
    [`Δ est positif: <b>deux solutions distinctes</b> (on peut ajouter et soustraire √Δ).`, `Δ = 0: <b>une solution</b> (double), car ajouter ou soustraire √0 donne le même résultat.`, `Δ est négatif: <b>aucune solution</b>, car la racine carrée d’un nombre négatif n’existe pas.`][caso],
};
// m8.ecden
M8.ED = {
  q: e => `Résous l’équation <b>${e}</b>. (Si la solution n’est pas entière, écris-la sous forme de fraction.)`,
  hint: "Écris un nombre entier ou une fraction, par exemple 5 ou 2/5.",
  s: (dens, M, divs, mul, minus, ex, agr, X, div) => `PPCM(${sl(dens)}) = ${M}. On multiplie chaque terme par ${M} (${divs}): ${mul}. On supprime les parenthèses${minus ? " (un signe moins devant change les deux signes à l’intérieur)" : ""}: ${ex}. On regroupe les termes en x dans un membre et les nombres dans l’autre: ${agr === `x = ${X}` ? `<b>${agr}</b>.` : `${agr}. ${div ? `x = ${div} = ` : ""}<b>${div ? X : `x = ${X}`}</b>.`}`,
};
// m8.ecproblema
M8.EP = {
  ed_q: (k, n, m) => `Un père a ${k} fois l’âge de son fils. Dans ${n} ans, il aura ${m === 2 ? "le double de" : m === 3 ? "le triple de" : `${m} fois`} l’âge qu’aura alors son fils. Quel âge a le fils aujourd’hui?`,
  ed_s: (k, n, m, km, d, x, kx) => `Inconnue: x = âge du fils aujourd’hui; le père a ${k}x. Dans ${n} ans, le fils aura x + ${n} ans et le père ${k}x + ${n}. Équation: ${k}x + ${n} = ${m}(x + ${n}). On résout: ${k}x + ${n} = ${m}x + ${m * n} → ${cx1(km)}x = ${m * n} − ${n} = ${km === 1 ? "" : `${d} → x = `}<b>${x}</b> ans. Vérification: aujourd’hui, ${x} et ${kx} ans; dans ${n} ans, ${x + n} et ${kx + n}, et ${kx + n} = ${m} × ${x + n}. ✓`,
  re_q: (A, d) => `Un potager rectangulaire a une aire de ${A} m² et sa longueur mesure ${d} m de plus que sa largeur. Combien de mètres mesure sa largeur?`,
  re_s: (d, A, D, sD, x, nn_, x2, L) => `Inconnue: x = largeur; la longueur vaut x + ${d}. Équation: x(x + ${d}) = ${A}, c’est-à-dire x² + ${cx1(d)}x − ${A} = 0. Δ = ${d}² + 4 × ${A} = ${D}, √${D} = ${sD}. x = (−${d} ± ${sD})/2: x₁ = ${x}; x₂ = ${neg(x2)} (négative: un côté ne peut pas avoir cette mesure, elle ne convient pas). Largeur: <b>${x} m</b> (et longueur, ${L} m). Vérification: ${x} × ${L} = ${A}. ✓`,
  co_q: P => `Le produit de deux entiers naturels consécutifs est ${P}. Quel est le plus petit?`,
  co_s: (P, D, sD, x, x2) => `Inconnue: x = le plus petit; le suivant est x + 1. Équation: x(x + 1) = ${P}, c’est-à-dire x² + x − ${P} = 0. Δ = 1 + 4 × ${P} = ${D}, √${D} = ${sD}. x = (−1 ± ${sD})/2: x₁ = ${x}; x₂ = ${neg(x2)} (ce n’est pas un entier naturel, il ne convient pas). Le plus petit est <b>${x}</b>. Vérification: ${x} × ${x + 1} = ${P}. ✓`,
  cu_q: (k, N) => `Le carré d’un entier naturel diminué de ${k === 1 ? "ce nombre" : k === 2 ? "son double" : "son triple"} est égal à ${N}. Quel est ce nombre?`,
  cu_s: (k, N, D, sD, x, x2) => `Inconnue: x. Équation: x² − ${cx1(k)}x = ${N}, c’est-à-dire x² − ${cx1(k)}x − ${N} = 0. Δ = ${k}² + 4 × ${N} = ${D}, √${D} = ${sD}. x = (${k} ± ${sD})/2: x₁ = ${x}; x₂ = ${neg(x2)} (ce n’est pas un entier naturel, il ne convient pas). Le nombre est <b>${x}</b>. Vérification: ${x}² − ${k === 1 ? "" : `${k} × `}${x} = ${x * x} − ${k * x} = ${N}. ✓`,
};
// m8.sistema, m8.sissus, m8.sisigu, m8.sisred
M8.SI = {
  por: ["(Résous-le par substitution.)", "(Résous-le par comparaison.)", "(Résous-le par combinaison.)"],
  desp: (v, k, s) => `On isole ${v} dans la ${k ? "deuxième" : "première"} équation (son coefficient est ${s < 0 ? "−1" : "1"}):`,
  sust: o => `On remplace dans la ${o ? "deuxième" : "première"}:`,
  vuelve: "On revient à l’équation où l’inconnue est isolée:",
  comp: "Vérification:",
  mult: (i, m, eq) => `On multiplie la ${i ? "deuxième" : "première"} équation par ${m}: ${eq}.`,
  resta: "Les coefficients sont égaux, donc on soustrait (la première moins la deuxième) membre à membre:",
  suma: "Les coefficients sont opposés, donc on additionne membre à membre:",
  esdecir: "c’est-à-dire",
  en1: "On remplace dans la première équation:",
  en1y: "On remplace dans la première expression:",
  ya: "Dans les deux équations, y est déjà isolé:",
  desp2: "On isole y dans les deux équations:",
  iguala: "On écrit que les deux expressions de y sont égales:",
  post: s => s,   // la solution que le code assemble passe par l’enveloppement (× et espaces fines)
};
// m8.pitplano
M8.PL = {
  diag: "La diagonale est l’hypoténuse:", lado: "Le côté est l’hypoténuse:",
  hip: (t, a, b, a2, b2, c, u) => `${t} ${a}² + ${b}² = ${a2} + ${b2} = ${a2 + b2}, donc sa longueur est √${a2 + b2} = <b>${c} ${u}</b>.`,
  iso: m => `La hauteur partage la base en deux moitiés (${m} cm): on obtient un triangle rectangle dont l’hypoténuse est le côté égal.`,
  esc: "L’échelle est l’hypoténuse et la hauteur un côté de l’angle droit (on soustrait):",
  cat: (c, a, c2, a2, b, u) => `h² = ${c}² − ${a}² = ${c2} − ${a2} = ${c2 - a2}, donc la hauteur mesure √${c2 - a2} = <b>${b} ${u}</b>.`,
  rombo_q: (D, d) => `Un losange a des diagonales de ${D} cm et de ${d} cm. Combien mesure son côté?`,
  rombo: (p, q) => `Les diagonales d’un losange se coupent perpendiculairement en leur milieu: avec le côté, elles forment un triangle rectangle dont les côtés de l’angle droit mesurent ${p} et ${q} (les moitiés des diagonales).`,
  dist_q: (A, B) => `Quelle est la distance entre les points A${cp(A)} et B${cp(B)}?`,
  dist: (dx, dy, a, b, s, c) => `Les côtés de l’angle droit sont les différences des coordonnées: en x, ${dx}; en y, ${dy} (si le résultat est négatif, peu importe, car on l’élève au carré). d² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${s}, donc d = √${s} = <b>${c}</b>.`,
  equi_q: l => `Calcule la hauteur d’un triangle équilatéral de ${l} cm de côté. (Utilise la calculatrice pour la racine et arrondis au dixième.)`,
  hex_q: l => `Calcule l’apothème d’un hexagone régulier de ${l} cm de côté. (Utilise la calculatrice pour la racine et arrondis au dixième.)`,
  equi: "La hauteur tombe au milieu de la base: on obtient un triangle rectangle dont l’hypoténuse est le côté du triangle et dont un côté de l’angle droit mesure la moitié de ce côté.",
  hex: l => `Un hexagone régulier est formé de 6 triangles équilatéraux de ${l} cm de côté, et l’apothème est la hauteur de l’un d’eux: hypoténuse ${l} et côté de l’angle droit ${window.WA.H.dec(l / 2)} (la moitié du côté).`,
  cat2: (l, m, l2, m2, h2, d3, v) => `h² = ${l}² − ${m}² = ${l2} − ${m2} = ${h2}, donc h = √${h2} = ${d3}… ≈ <b>${v} cm</b>.`,
};
// m8.pitesp
M8.PE3 = {
  caja: (a, b, c, a2, b2, c2, s, d) => `Pythagore dans l’espace: D² = ${a}² + ${b}² + ${c}² = ${a2} + ${b2} + ${c2} = ${s}, donc D = √${s} = <b>${d} cm</b>.`,
  cono_g_q: (r, h) => `Un cône a ${r} cm de rayon et ${h} cm de hauteur. Combien mesure sa génératrice?`,
  cono_h_q: (g, r) => `Un cône a une génératrice de ${g} cm et un rayon de ${r} cm. Combien mesure sa hauteur?`,
  cono: "La hauteur, le rayon et la génératrice forment un triangle rectangle dont la génératrice est l’hypoténuse.",
  hip3: (v, a, b, a2, b2, c, u) => `${v}² = ${a}² + ${b}² = ${a2} + ${b2} = ${a2 + b2}, donc ${v} = √${a2 + b2} = <b>${c} ${u}</b>.`,
  cat3: (v, c, a, c2, a2, b) => `${v}² = ${c}² − ${a}² = ${c2} − ${a2} = ${c2 - a2}, donc ${v} = √${c2 - a2} = <b>${b} cm</b>.`,
  pir_q: (L, h) => `Une pyramide à base carrée a une base de ${L} m de côté et ${h} m de hauteur. Combien mesure son apothème (la hauteur de chaque face latérale)?`,
  pir: p => `La hauteur de la pyramide, l’apothème de la base (dans un carré, c’est la moitié du côté: ${p} m) et l’apothème de la pyramide, a′, forment un triangle rectangle; a′ est l’hypoténuse.`,
  cabe_q: (L, a, b, c) => `Une tige de ${L} cm peut-elle entrer dans une boîte de ${a} × ${b} × ${c} cm (elle peut être placée en biais)?`,
  cabe: (a, b, c, a2, b2, c2, s, D, L, ok) => `La plus grande longueur qui tient dans la boîte est celle de la diagonale: D² = ${a}² + ${b}² + ${c}² = ${a2} + ${b2} + ${c2} = ${s}, donc D = √${s} ≈ ${D} cm (à la calculatrice). La tige mesure ${L} cm, ${ok ? "moins" : "plus"} que la diagonale: <b>${ok ? "oui, elle entre" : "non, elle n’entre pas"}</b>.`,
};
// m8.trisem
M8.TS = {
  ang_q: (a, b, c, g) => `Un triangle a deux angles de ${a}° et ${b}°. Un autre a deux angles de ${c}° et ${g}°. Sont-ils semblables?`,
  ang_s: (a, b, c, g, yes) => `Le troisième angle du premier mesure 180° − ${a}° − ${b}° = ${c}°: ses angles mesurent ${a}°, ${b}° et ${c}°. ${yes ? `Le second a deux angles de ${b}° et ${g}°, égaux à deux angles du premier: <b>oui</b>, ils sont semblables (pour des triangles, deux angles égaux suffisent).` : `Le second a un angle de ${g}°, qui n’est égal à aucun de ceux-là: <b>non</b>, ils ne sont pas semblables.`}`,
  lad_q: (p, q) => `Un triangle de côtés ${sl(p)} cm et un triangle de côtés ${sl(q)} cm sont-ils semblables?`,
  lad_s: (l, yes) => `On divise chaque côté du second par le côté correspondant du premier, le plus grand par le plus grand, etc. (${l}). ${yes ? "Les trois rapports sont égaux: les côtés sont proportionnels et <b>oui</b>, ils sont semblables." : "Les rapports ne sont pas égaux: <b>non</b>, ils ne sont pas semblables."}`,
  tal_q: (AD, DB, AE) => `Dans un triangle ABC, une parallèle à (BC) coupe [AB] en D et [AC] en E. Si AD = ${AD} cm, DB = ${DB} cm et AE = ${AE} cm, combien mesure EC?`,
  tal_s: (AD, DB, AE, k, EC) => `Thalès: AE/AD = EC/DB. Le rapport vaut AE : AD = ${AE} : ${AD} = ${k}. Donc EC = DB × ${k} = ${DB} × ${k} = <b>${EC} cm</b>.`,
  de_q: (AD, DB, BC) => `Dans un triangle ABC, une parallèle à (BC) coupe [AB] en D et [AC] en E. Si AD = ${AD} cm, DB = ${DB} cm et BC = ${BC} cm, combien mesure DE?`,
  de_s: (AD, DB, AB, BC, DE) => `Les triangles ADE et ABC sont semblables (ils sont en configuration de Thalès). Attention: le côté qui correspond à AD est AB tout entier, AB = ${AD} + ${DB} = ${AB} cm, et non DB. DE/BC = AD/AB, donc DE = ${BC} × ${AD}/${AB} = <b>${DE} cm</b>.`,
};
// m8.escala
M8.ES = {
  hab_q: (n, a, b) => `Sur le plan d’une maison à l’échelle 1 : ${n}, une pièce rectangulaire mesure ${a} cm × ${b} cm. Quelle est son aire réelle, en mètres carrés?`,
  hab_s: (n, a, b, A, B, Am, Bm, ar) => `Du plan à la réalité, chaque longueur est multipliée par ${n}: ${a} × ${n} = ${A} cm = ${Am} m et ${b} × ${n} = ${B} cm = ${Bm} m. Aire: ${Am} × ${Bm} = <b>${ar} m²</b>.`,
  sup_q: (n, s) => `Sur un plan à l’échelle 1 : ${n}, un jardin occupe ${s} cm². Quelle est son aire réelle, en mètres carrés?`,
  sup_s: (n, s, n2, c, m) => `Les longueurs sont multipliées par ${n}, donc les aires sont multipliées par ${n}² = ${n2}: ${s} × ${n2} = ${c} cm². Comme 1 m² = 10000 cm², cela fait ${c} : 10000 = <b>${m} m²</b>.`,
  maq_q: (n, V) => `Une maquette d’un réservoir à l’échelle 1 : ${n} a un volume de ${V} cm³. Quel est le volume du réservoir réel, en mètres cubes?`,
  maq_s: (n, V, n3, c, m) => `Les longueurs sont multipliées par ${n}, donc les volumes sont multipliés par ${n}³ = ${n3}: ${V} × ${n3} = ${c} cm³. Comme 1 m³ = 1000000 cm³, cela fait ${c} : 1000000 = <b>${m} m³</b>.`,
  amp_q: (n, d) => `Le dessin d’un insecte à l’échelle ${n} : 1 (agrandissement) mesure ${d} cm. Combien de millimètres l’insecte mesure-t-il en réalité?`,
  amp_s: (n, d, mm, r) => `À l’échelle ${n} : 1, le dessin est ${n} fois plus grand que la réalité, donc on divise par ${n}. ${d} cm = ${mm} mm; ${mm} : ${n} = <b>${r} mm</b>.`,
};
// m8.poliedros
const ELN = ["faces", "sommets", "arêtes"];
const de_ = w => (/^[aeiouéâ]/.test(w) ? "d’" : "de ") + w;   // d’arêtes, de faces
const le_ = n => (/^[aeiouéè]/.test(n) ? "L’" : "Le ") + n;   // L’icosaèdre, Le cube
M8.PO = {
  el_q: (pir, n, el) => `Combien ${de_(ELN[el])} a ${pir ? "une pyramide" : "un prisme"} dont la base est un polygone à ${n} côtés?`,
  el_s: (pir, n, el, v) => pir
    ? [`La base et ${n} faces latérales (des triangles): ${n} + 1 = <b>${v}</b>.`, `Les ${n} sommets de la base et le sommet du haut (le sommet de la pyramide): ${n} + 1 = <b>${v}</b>.`, `${n} arêtes sur la base et ${n} arêtes latérales, qui montent jusqu’au sommet: 2 × ${n} = <b>${v}</b>.`][el]
    : [`Les deux bases et ${n} faces latérales (des rectangles): ${n} + 2 = <b>${v}</b>.`, `${n} sommets sur chaque base: 2 × ${n} = <b>${v}</b>.`, `${n} arêtes sur chaque base et ${n} arêtes latérales: 3 × ${n} = <b>${v}</b>.`][el],
  eu_q: (miss, C, V, A) => `Un polyèdre (sans trou) a ${[`${V} sommets et ${A} arêtes`, `${C} faces et ${A} arêtes`, `${C} faces et ${V} sommets`][miss]}. Combien a-t-il ${de_(ELN[[0, 1, 2][miss]])}, d’après la relation d’Euler?`,
  eu_s: (miss, C, V, A) => `Relation d’Euler: F + S = A + 2. ` + [
    `On remplace: F + ${V} = ${A} + 2, c’est-à-dire F + ${V} = ${A + 2}. On isole F: F = ${A + 2} − ${V} = <b>${C}</b> faces.`,
    `On remplace: ${C} + S = ${A} + 2, c’est-à-dire ${C} + S = ${A + 2}. On isole S: S = ${A + 2} − ${C} = <b>${V}</b> sommets.`,
    `On remplace: ${C} + ${V} = A + 2, c’est-à-dire ${C + V} = A + 2. On isole A: A = ${C + V} − 2 = <b>${A}</b> arêtes.`][miss] + " (La relation d’Euler donne le nombre, mais ne dit pas de quel polyèdre il s’agit: il peut y en avoir plusieurs.)",
  cil_q: (a, b) => `Un rectangle de ${a} cm × ${b} cm tourne autour de son côté de ${a} cm. Combien mesure le rayon du cylindre obtenu?`,
  cil_s: (a, b) => `Le côté autour duquel il tourne (${a} cm) est l’axe: c’est la hauteur du cylindre. L’autre côté, perpendiculaire à l’axe, décrit la base: le rayon mesure <b>${b} cm</b>.`,
  con_q: (a, b, g) => `Un triangle rectangle dont les côtés de l’angle droit mesurent ${a} cm et ${b} cm tourne autour du côté de ${a} cm. Combien mesure ${g ? "la génératrice" : "le rayon de la base"} du cône obtenu?`,
  con_s: (a, b, c, g) => `Le côté autour duquel il tourne (${a} cm) est l’axe: c’est la hauteur du cône. L’autre côté de l’angle droit est le rayon de la base, ${b} cm.` + (g ? ` La génératrice est l’hypoténuse: g² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, donc g = √${c * c} = <b>${c} cm</b>.` : ` Le rayon mesure <b>${b} cm</b>.`),
  // [nom, faces en chaque sommet, polygone, angle]
  reg: [["tétraèdre", 3, "triangles équilatéraux", 60], ["cube", 3, "carrés", 90], ["octaèdre", 4, "triangles équilatéraux", 60], ["dodécaèdre", 3, "pentagones réguliers", 108], ["icosaèdre", 5, "triangles équilatéraux", 60]],
  reg_q: n => `Combien de faces se rejoignent en chaque sommet d’un ${n}?`,
  reg_s: (n, k, pol, ang, s) => `${le_(n)} a des faces qui sont des ${pol}, dont les angles mesurent ${ang}°. En chaque sommet, il y en a <b>${k}</b>: ${k} × ${ang}° = ${s}°, moins de 360° (si la somme faisait 360° ou plus, on ne pourrait pas fermer le sommet).`,
};
// m8.funcar
M8.FC = {
  iv: (a, b) => `]${a}; ${b}[`,   // intervalle de croissance (le code des générateurs écrit (a, b))
  pt: (a, b) => `(${a}; ${b})`,
  int_q: up => `Observe le graphique. Sur quel intervalle la fonction est-elle <b>${up ? "croissante" : "décroissante"}</b>?`,
  int_s: (up, iv, x1, y1, x2, y2) => `En lisant de gauche à droite, entre x = ${x1} et x = ${x2}, la courbe ${up ? "monte" : "descend"} (de y = ${y1} à y = ${y2}): la fonction est ${up ? "croissante" : "décroissante"} sur <b>${iv}</b>. Les intervalles s’écrivent avec les valeurs de <b>x</b>, pas de y.`,
  de: (a, b) => `De ${a} à ${b}`,
  rec_q: "Observe le graphique (il est tracé en entier, de x = 0 à x = 8). Quel est l’ensemble des images?",
  rec_s: (a, b) => `L’ensemble des images, ce sont les valeurs que prend <b>y</b>: le point le plus bas de la courbe est à la hauteur ${a} et le plus haut à la hauteur ${b}. Ensemble des images: <b>de ${a} à ${b}</b>. (De 0 à 8, c’est l’ensemble de définition, les valeurs de x.)`,
  max_q: "Observe le graphique. En quel point la fonction atteint-elle son maximum?",
  max_s: (x, y) => `La fonction est croissante jusqu’à x = ${x}, puis décroissante: le point le plus haut est <b>(${x}; ${y})</b>. Ce point a deux coordonnées (x; y); ${y} n’est que la valeur du maximum, le y.`,
  cx_q: e => `Pour quelle valeur de x la courbe de <b>y = ${e}</b> coupe-t-elle l’axe des abscisses?`,
  cx_s: (e, a, b, x) => `Sur l’axe des abscisses, la hauteur est 0, donc on pose y = 0. ${e} = 0 → ${a === 1 ? "" : `${a === -1 ? "−" : neg(a)}x = ${neg(-b)} → `}x = ${a === 1 ? "" : `${neg(-b)} : ${a < 0 ? `(${neg(a)})` : a} = `}<b>${neg(x)}</b>. La courbe coupe l’axe des abscisses en (${neg(x)}; 0).`,
};
// m8.afin : [contexte, valeurs possibles de b, valeurs possibles de a]
const AFQ = [
  (n, m) => `Un taxi facture ${n} € de prise en charge et ${m} € par kilomètre.`,
  (n, m) => `Une plateforme de vidéo facture ${n} € d’inscription et ${m} € par mois.`,
  (n, m) => `Une cuve contient ${n} litres et perd ${m} litres par heure.`,
  (n, m) => `Une bougie mesure ${n} cm et diminue de ${m} cm par heure.`,
  (n, m) => `Un plombier facture ${n} € de déplacement et ${m} € par heure de travail.`];
const AFX = [["le nombre de kilomètres", "le prix (en €)", "kilomètre"], ["le nombre de mois", "la somme payée (en €)", "mois"], ["le nombre d’heures", "le nombre de litres restant dans la cuve", "heure"], ["le nombre d’heures", "la hauteur de la bougie (en cm)", "heure"], ["le nombre d’heures", "le prix (en €)", "heure"]];
M8.AF = {
  mn_n: "b",   // ordonnée à l’origine (es : n)
  mn_m: "a",   // coefficient directeur (es : m)
  ctx: [[0, [2.5, 3, 3.5, 4], [1, 1.2, 1.5, 2]], [1, [5, 10, 15], [8, 10, 12]], [2, [100, 120, 150, 200], [-5, -8, -10]], [3, [20, 24, 30], [-1.5, -2]], [4, [20, 30, 40], [15, 20, 25]]],
  f_q: (c, n, m) => `${AFQ[c](n, m)} On appelle x ${AFX[c][0]} et y ${AFX[c][1]}.`,
  f0_q: "Quelle formule correspond?",
  f_s: (c, n, m, E) => `Au départ (x = 0), y vaut ${n}: c’est l’ordonnée à l’origine, b = ${n}. À chaque ${AFX[c][2]}, y varie de ${m.startsWith("−") ? `${m} (il diminue)` : `+${m}`}: c’est le coefficient directeur, a = ${m}. Formule: <b>${E}</b>.`,
  y_q: (c, x) => `Combien vaut y quand x = ${x}?`,
  y_s: (E, x, m, n, y, c) => `La formule est ${E}. On remplace x par ${x}: y = ${m} × ${x} + ${n} = <b>${y}</b>.`,
  x_q: (c, y) => `Pour quelle valeur de x a-t-on y = ${y}?`,
  x_s: (E, y, m, n, d, x, c) => { const k = m === "1" ? "" : m === "−1" ? "−" : m; return `La formule est ${E}. On pose y = ${y}, ce qui donne ${y} = ${k}x + ${n} → ${k}x = ${y} − ${n} = ${k ? `${d} → x = ${d} : ${m.startsWith("−") ? `(${m})` : m} = ` : ""}<b>${x}</b>.`; },
  mn_q: e => `Quels sont le coefficient directeur (a) et l’ordonnée à l’origine (b) de la droite <b>${e}</b>?`,
  mn_s: (e, m, n) => `On ordonne d’abord: y = ${e}. Le coefficient directeur est le nombre qui multiplie x: <b>a = ${neg(m)}</b>; l’ordonnée à l’origine est le nombre seul: <b>b = ${neg(n)}</b>. (Attention: le premier nombre qu’on voit n’est pas toujours le coefficient directeur.)`,
};
// m8.muestra
M8.MU = {
  prop_ctx: [["Une cité scolaire compte", ["collégiens", "lycéens", "élèves de lycée professionnel"]], ["Dans un village, on compte", ["habitants du quartier Nord", "habitants du quartier Sud", "habitants du centre"]], ["Un club compte", ["enfants", "adolescents", "adultes"]]],
  prop_q: (ctx, nm, sz, n, j) => `${ctx} ${etl(sz.map((s, i) => `${s} ${nm[i]}`))}. On veut choisir un échantillon de ${n} personnes dans lequel chaque groupe est représenté dans la même proportion que dans l’ensemble. Combien ${/^[aeiouéh]/i.test(nm[j]) ? "d’" : "de "}${nm[j]} doit-il y avoir dans l’échantillon?`,
  prop_s: (nm, s, T, p, t, n, r) => `Les ${nm} sont ${s} sur ${T}, c’est-à-dire ${nn(s)}/${nn(T)} = ${p}/${t} du total. Dans l’échantillon, il faut la même fraction; ${p === 1 ? "" : "les "}${p}/${t} de ${n}, c’est ${n} : ${t} × ${p} = <b>${r}</b>.`,
  // [situation, biaisé ?, pourquoi]
  ses: [["Pour savoir combien de sport font les habitants d’un village, on interroge les personnes qui sortent de la salle de sport.", 1, "les personnes qui sortent de la salle de sport font plus de sport que la moyenne, donc l’échantillon favorise un type d’habitants"],
    ["Pour savoir combien d’heures les Français passent sur Internet, on fait un sondage… sur Internet.", 1, "seuls ceux qui utilisent Internet répondent; ceux qui ne l’utilisent pas n’apparaissent jamais"],
    ["Pour connaître l’avis de tout le collège sur la cantine, on interroge seulement les élèves de 5e.", 1, "les élèves de 5e ne représentent pas ceux des autres niveaux"],
    ["Pour connaître la taille moyenne des élèves d’un collège, on tire au sort 60 noms dans toutes les listes de classe.", 0, "tous les élèves ont la même chance d’être choisis"],
    ["Pour savoir quelle équipe de football les habitants d’une ville préfèrent, on interroge les gens à la sortie du stade de l’une des équipes.", 1, "à la sortie d’un stade, il y a surtout des supporters de cette équipe"],
    ["Pour savoir combien de temps les élèves passent à lire, on interroge ceux qui sont à la bibliothèque un samedi matin.", 1, "ceux qui sont à la bibliothèque un samedi lisent sûrement plus que la moyenne"],
    ["Pour étudier la masse des oranges d’une exploitation, on cueille au hasard 5 oranges sur chacun de 20 arbres tirés au sort.", 0, "les arbres et les oranges sont choisis au hasard, sans favoriser aucun type"],
    ["Pour savoir ce que mangent les enfants d’une école, on tire au sort 3 élèves dans chaque classe et on note ce qu’ils mangent pendant une semaine.", 0, "toutes les classes sont représentées et les élèves sont choisis au hasard"]],
  ses_q: t => `${t} L’échantillon est-il biaisé?`,
  ses_s: (s, w) => s ? `<b>Oui</b>: ${w}. Les conclusions ne vaudraient pas pour toute la population.` : `<b>Non</b>: ${w}. C’est un échantillon représentatif.`,
  // [énoncé (N, n), N, n, caractère]
  pm: [[(N, n) => `Pour savoir combien d’heures dorment les ${N} habitants d’un village, on interroge ${n} d’entre eux.`, 1200, 150, "le nombre d’heures de sommeil de chaque habitant"],
    [(N, n) => `Pour connaître la couleur préférée des ${N} élèves d’un collège, on en interroge ${n}.`, 800, 80, "la couleur préférée"],
    [(N, n) => `Une usine produit ${N} ampoules par jour; pour vérifier leur durée de vie, on en teste ${n}.`, 5000, 100, "la durée de vie de chaque ampoule"],
    [(N, n) => `Pour savoir combien de livres lisent par an les ${N} adhérents d’une bibliothèque, on en interroge ${n}.`, 2000, 200, "le nombre de livres lus"]],
  pm_q: (txt, x, v, w) => `${txt} ${w === 2 ? `Que représente « ${v} »?` : `Que représentent les ${x}?`}`,
  pm_o: ["La population", "L’échantillon", "Un individu", "La variable statistique"],
  pm_s: (N, n, v) => `La **population**, c’est tout le groupe qu’on veut étudier (les ${N}); l’**échantillon**, c’est la partie qu’on interroge vraiment (les ${n}); chacun d’eux est un **individu**, et ce qu’on mesure ou ce qu’on demande (« ${v} ») est la **variable statistique**.`.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>"),
};
// m8.tablafrec
M8.TF = {
  disc: [["leur nombre de frères et sœurs", [0, 1, 2, 3, 4]], ["leur nombre d’animaux de compagnie", [0, 1, 2, 3]], ["le nombre de buts qu’ils marquent par match", [0, 1, 2, 3, 4]], ["le nombre de livres qu’ils ont lus cet été", [0, 1, 2, 3, 4, 5]]],
  disc_q: (ctx, N, t, v, k) => `On interroge ${N} élèves sur ${ctx}. Valeur → effectif: ${tab(t)}. ${[`Combien d’élèves ont la valeur ${v} ou moins?`, `Combien d’élèves ont une valeur supérieure à ${v}?`, `Quel pourcentage des élèves a la valeur ${v} ou moins?`][k]}`,
  disc_s: (v, sm, acc, N, k, r) => `Effectif cumulé de ${v} (les élèves qui ont ${v} ou moins): ${sm} = ${acc}. ` + [`Réponse: <b>${r}</b>.`, `Plus de ${v}, ce sont tous les autres: ${N} − ${acc} = <b>${r}</b>.`, `En pourcentage, ${acc} : ${N} = ${dj(String(acc / N))}, c’est-à-dire <b>${r} %</b>.`][k],
  ag_q: t => `Tailles d’un groupe d’élèves, en cm (classe → effectif): ${tab(t)}.`,
  menos_q: L => `Combien d’élèves mesurent moins de ${L} cm?`,
  menos_s: (L, cl, sm, r) => `Les élèves qui mesurent moins de ${L} cm sont ceux des classes ${cl} (${L} appartient déjà à la classe suivante): ${sm} = <b>${r}</b>.`,
  modal_q: "Quelle est la classe modale?",
  modal_s: (c, f) => `La classe modale est celle qui a le plus grand effectif: <b>${c}</b>, avec ${f} élèves.`,
  marca_q: c => `Quel est le centre de la classe ${c}?`,
  marca_s: (a, b, m) => `Le centre d’une classe est son milieu: (${a} + ${b}) : 2 = <b>${m}</b>.`,
  front_q: x => `Un élève mesure exactement ${x} cm. Dans quelle classe est-il compté?`,
  front_s: (x, c) => `Les classes sont de la forme [a; b[: elles contiennent la borne de gauche, mais pas celle de droite. ${x} cm va dans <b>${c}</b>.`,
  lab: c => `[${c[0]}; ${c[1]}[`,   // classe (le code des générateurs écrit [a, b))
  // [situation, graphique (0 barres, 1 circulaire, 2 histogramme, 3 ligne), pourquoi]
  graf: [["Le nombre de frères et sœurs des élèves d’une classe (0, 1, 2, 3…).", 0, "c’est une variable quantitative discrète, donc une barre pour chaque valeur"],
    ["La part du budget d’une famille consacrée au logement, à l’alimentation, aux transports et aux loisirs.", 1, "on veut voir quelle part du total représente chaque poste"],
    ["Les tailles de 200 personnes, regroupées en classes de 5 cm.", 2, "ce sont des données continues regroupées en classes, donc des rectangles accolés"],
    ["La température d’une ville chaque jour d’un mois.", 3, "on veut voir comment une grandeur évolue au cours du temps"],
    ["Le nombre de buts marqués à chaque match d’un championnat (0, 1, 2…).", 0, "c’est une variable quantitative discrète, donc une barre pour chaque valeur"],
    ["La répartition des voix entre les partis lors d’une élection.", 1, "on veut voir quelle part du total obtient chaque parti"],
    ["Le temps mis par 100 élèves pour courir 1 km, regroupé en classes de 30 secondes.", 2, "c’est une variable continue regroupée en classes"],
    ["Le nombre de visiteurs d’un musée chaque mois pendant deux ans.", 3, "on veut voir l’évolution au cours du temps"]],
  graf_q: t => `Quel graphique est le plus adapté pour représenter ceci? ${t}`,
  graf_o: ["Diagramme en barres", "Diagramme circulaire", "Histogramme", "Graphique en courbe"],
  graf_s: (g, w) => `<b>${g}</b>: ${w}.`,
};
// m8.central
M8.CE = {
  med_y: (a, b) => `${a} et ${b}`,
  ctx: [["leur nombre de frères et sœurs", [0, 1, 2, 3, 4]], ["leur note à un contrôle (sur 20, de 8 à 18)", [8, 10, 12, 14, 16, 18]], ["leur nombre d’animaux de compagnie", [0, 1, 2, 3]], ["le nombre de livres qu’ils ont lus cet été", [0, 1, 2, 3, 4, 5]]],
  media_q: (ctx, N, t) => `On interroge ${N} élèves sur ${ctx}. Valeur → effectif: ${tab(t)}. Calcule la moyenne (en écriture décimale).`,
  media_s: (pr, s, fs, N, m) => `On multiplie chaque valeur par son effectif et on additionne: ${pr} = ${s}. Effectif total: N = ${fs} = ${N}. Moyenne = ${s} : ${N} = <b>${m}</b>. (On divise par ${N}, l’effectif total, et non par le nombre de valeurs différentes.)`,
  med_q: (ctx, N, t) => `On interroge ${N} élèves sur ${ctx}. Valeur → effectif: ${tab(t)}. Calcule la médiane.`,
  med_s: (N, odd, k, acc, vals, me, o) => odd
    ? `Il y a ${N} données (nombre impair): la médiane est la donnée de rang ${k} (elle en laisse ${k - 1} de chaque côté). Effectifs cumulés: ${acc}. La ${k}<sup>e</sup> donnée vaut ${vals}: <b>médiane = ${me}</b>.`
    : `Il y a ${N} données (nombre pair): les données centrales sont la ${k}<sup>e</sup> et la ${k + 1}<sup>e</sup>. Effectifs cumulés: ${acc}. Ces deux données valent ${vals}: <b>médiane = ${me}</b> (la moyenne des deux).`,
  nota_k: 2,   // notes sur 20 : le générateur multiplie par 2 les notes sur 10 de l’espagnol
  nota_q: (nm, n, m, m2) => `La moyenne des ${n} contrôles ${deN(nm)} est de ${m} sur 20. Quelle note lui faut-il au prochain contrôle pour que sa moyenne passe à ${m2}?`,
  nota_s: (n, m, s, m2, n1, s2, x) => `Pour l’instant, la somme de ses notes est ${n} × ${m} = ${s}. Avec ${n1} contrôles et une moyenne de ${m2}, la somme doit être ${n1} × ${m2} = ${s2}. Il lui faut donc ${s2} − ${s} = <b>${x}</b>.`,
  cual: [["La couleur préférée des élèves d’une classe."], ["La marque de téléphone des professeurs d’un collège."], ["Le sport préféré des adhérents d’un club."]],
  datos: d => `Le nombre de minutes que mettent des amis pour aller au collège: ${d}.`,
  el_q: t => `${t} Quel indicateur décrit le mieux la valeur typique?`,
  el_o: ["La moyenne", "La médiane", "Le mode"],
  el_s: (m, me, ext) => ext ? `Moyenne: ${m}; médiane: ${me}. Une donnée très éloignée des autres « tire » la moyenne vers elle: la <b>médiane</b> représente mieux la majorité.` : `Moyenne: ${m}; médiane: ${me}. Les données sont proches les unes des autres, sans valeurs extrêmes: la <b>moyenne</b> les représente bien et utilise toutes les données.`,
  el_s2: "La variable est qualitative (ce ne sont pas des nombres): on ne peut calculer ni la moyenne ni la médiane. Seul le <b>mode</b>, la valeur la plus fréquente, a un sens.",
};
// m8.dispersion
M8.DI = {
  dm_q: d => `Calcule l’écart moyen des données ${d}.`,
  dm_s: (sm, s, n, m, dl, ds, sd, dm) => `La moyenne vaut (${sm}) : ${n} = ${s} : ${n} = ${m}. Écarts à la moyenne (sans signe): ${dl}. Leur somme vaut ${ds} = ${sd}. L’écart moyen vaut ${sd} : ${n} = <b>${dm}</b>. (Si tu additionnes les différences avec leur signe, tu obtiens toujours 0: c’est pour cela qu’on utilise les écarts sans signe.)`,
  cmp_ctx: ["Points marqués par deux joueuses, A et B, en 5 matchs", "Minutes d’attente de deux bus, A et B, pendant 5 jours", "Buts marqués par deux équipes, A et B, en 5 journées"],
  cmp_q: (c, a, b) => `${c}: A → ${a}; B → ${b}. Les deux séries ont la même moyenne. Laquelle est la plus régulière (ses données sont les moins dispersées)?`,
  cmp_o: ["A", "B", "Elles sont aussi régulières l’une que l’autre, car elles ont la même moyenne"],
  cmp_s: (m, ra, rb, da, db, w) => `Les deux séries ont pour moyenne ${m}, donc la moyenne ne permet pas de les distinguer. Étendue: A, ${ra}; B, ${rb}. Écart moyen: A, ${da}; B, ${db}. La plus régulière est celle dont la dispersion est la plus faible: <b>${w}</b>.`,
};
// m8.sucesos
const EXP = [n => "On lance un dé", n => `On fait tourner une roue numérotée de 1 à ${n}`, n => `On fait tourner une roue numérotée de 1 à ${n}`];
const iss = n => n <= 1 ? "issue" : "issues";
M8.SU = {
  set: s => s.length ? `{${s.join("; ")}}` : "∅",   // ensemble (le code des générateurs écrit {2, 4, 6})
  prop: (p, k) => ["obtenir un nombre pair", "obtenir un nombre impair", "obtenir un multiple de 3", "obtenir un nombre premier", `obtenir plus de ${k}`, `obtenir moins de ${k}`][p],
  head: (e, n, a, b) => `${EXP[e](n)}. A = « ${a} » et B = « ${b} ».`,
  sets: (A, B) => `On écrit les événements sous forme d’ensembles: A = ${A} et B = ${B}.`,
  u_q: "Combien d’issues réalisent A ∪ B?",
  u_s: (U, n) => `A ∪ B (A <b>ou</b> B) réunit les issues qui sont dans l’un au moins des deux, sans les répéter: ${U}. Il y a <b>${n}</b> ${iss(n)}.`,
  i_q: "Combien d’issues réalisent A ∩ B?",
  i_s: (I, n) => `A ∩ B (A <b>et</b> B) regroupe les issues qui sont dans les deux à la fois: ${I}. Il y a <b>${n}</b> ${iss(n)}.`,
  c_q: (e, n, a) => `${EXP[e](n)}. Quel est l’événement contraire de A = « ${a} »?`,
  c_s: (A, nA, inc) => `A = ${A}. Le contraire, Ā, est formé de <b>toutes</b> les issues qui ne sont pas dans A: <b>${nA}</b>. (${inc} n’a rien en commun avec A, mais il lui manque des issues: il est incompatible avec A, ce n’est pas son contraire.)`,
  k_q: "A et B sont-ils compatibles (peuvent-ils se réaliser en même temps)?",
  k_s: (I, yes) => yes ? `A ∩ B = ${I}: ils ont des issues en commun, donc ils peuvent se réaliser en même temps. <b>Oui</b>, ils sont compatibles.` : `A ∩ B = ∅: ils n’ont aucune issue en commun. <b>Non</b>, ils ne sont pas compatibles (ils sont incompatibles).`,
};
// m8.laplace
M8.LP = {
  mon_w: w => w.replace(/[CX]/g, c => c === "C" ? "F" : "P"),   // F = face, P = pile
  dd_q: (s, no) => `On lance deux dés. Quelle est la probabilité que la somme ${no ? "<b>ne</b> soit <b>pas</b>" : "soit"} ${s}? (Fraction irréductible.)`,
  dob_q: "On lance deux dés. Quelle est la probabilité d’obtenir un double (le même nombre sur les deux dés)? (Fraction irréductible.)",
  dd_s: (pairs, f, r) => `Issues possibles: 6 × 6 = 36 (comme dans le tableau à double entrée; (1; 2) et (2; 1) sont des issues différentes). Issues favorables: ${cp(pairs)}, soit ${f}. P = ${r}.`,
  no_s: (p, c) => `On demande l’événement contraire: 1 − ${p} = <b>${c}</b>.`,
  mon_q: k => `On lance trois pièces. Quelle est la probabilité ${k === 0 ? "de n’obtenir aucune fois face" : `d’obtenir face exactement ${k === 1 ? "une fois" : `${k} fois`}`}? (Fraction irréductible.)`,
  mon_s: (all, fav, f, r) => `Avec un arbre, on obtient 2 × 2 × 2 = 8 issues équiprobables: ${all}. Issues favorables: ${fav || "aucune"} (${f}). P = <b>${r}</b>.`,
  cartas: 52,   // jeu de 52 cartes (adaptation à la France, 2026-11-21)
  // [événement, issues favorables, pourquoi, demande-t-on le contraire ?]
  bar: [["ce soit un as", 4, "il y a 4 as, un par couleur", false], ["ce soit une figure (valet, dame ou roi)", 12, "il y a 3 figures dans chacune des 4 couleurs, soit 12", false],
    ["ce soit un carreau", 13, "chaque couleur a 13 cartes", false], ["ce soit un as ou un roi", 8, "4 as et 4 rois, soit 8", false], ["ce soit une figure de carreau", 3, "valet, dame et roi de carreau, soit 3", false],
    ["ce <b>ne</b> soit <b>pas</b> une figure", 12, "il y a 3 figures par couleur, soit 12 figures", true], ["ce <b>ne</b> soit <b>pas</b> un cœur", 13, "il y a 13 cœurs", true], ["ce <b>ne</b> soit <b>pas</b> un as", 4, "il y a 4 as", true]],
  bar_q: t => `On tire une carte d’un jeu de 52 cartes (4 couleurs: cœur, carreau, trèfle et pique; dans chacune, as, 2 à 10, valet, dame et roi). Quelle est la probabilité que ${t}? (Fraction irréductible.)`,
  bar_s: (w, f, r) => `Issues possibles: 52. Issues favorables: ${w}. P = ${r}.`,
};
// ── Mise en forme de tout ce qui sort de ces textes, hors balises HTML (sauf <b>) ──
// Entiers de 4 chiffres et plus arrivés sans H.n → 1 000 (ni années ni codes ici) ; espace insécable entre un nombre
// et son unité ; « × » à la place du « · » du code ; espace fine avant ; : ! ? et % collés ; insécable dans « ».
// (la partie entière d’un décimal arrivé sans format est groupée aussi : 2876,7676… → 2 876,7676… ; jamais les décimales)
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
wrap(M8);
Object.assign(S, M8);
})();
