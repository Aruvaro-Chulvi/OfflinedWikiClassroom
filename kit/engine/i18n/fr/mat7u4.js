/* WikiAula — textes de gen/mat7u4.js (5e · Unité 4 : fractions), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier. « Fractions égales », « produits en
   croix », « réduire au même dénominateur », PPCM(a ; b).
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
// fraction de numérateur 1 (H.frac) : « 1/4 du chemin » ; sinon « les 3/4 du chemin »
const un7 = f => String(f).startsWith('<span class="wa-fr"><span>1</span>') || String(f).startsWith("1/");
const les7 = f => un7(f) ? f : `les ${f}`;
const Les7 = f => un7(f) ? f : `Les ${f}`;
const T = {
  fr_q: e => `Calcule : <b>${e}</b>`,
  fr_hint_simp: "Simplifie le résultat autant que possible. Exemple : 3/4",
  fr_comp_q: e => `Complète pour que les fractions soient égales : <b>${e}</b>`,
  fr_comp_s: (k, mult, r) => `Pour passer d’une fraction à l’autre, on a ${mult ? "multiplié" : "divisé"} le numérateur et le dénominateur par ${k} : la case vide vaut <b>${r}</b>.`,
  fr_simp_q: f => `Simplifie jusqu’à obtenir une fraction irréductible : <b>${f}</b>`,
  fr_simp_s: (g, f, r) => `Je divise le numérateur et le dénominateur par leur PGCD, ${g}. J’obtiens ${f} = <b>${r}</b>.`,
  fr_eq_q: (a, b) => `Les fractions <b>${a}</b> et <b>${b}</b> sont-elles égales ?`,
  fr_eq_s: (p1, p2, ok) => `Produits en croix (le numérateur de chacune par le dénominateur de l’autre) : ${p1} et ${p2}. ${ok ? "Ils sont égaux, donc les fractions <b>sont égales</b>." : "Ils sont différents, donc les fractions <b>ne sont pas égales</b>."}`,
  fr_graf_q: "Quelle fraction de la figure est coloriée ?",
  fr_graf_s: (n, d, r) => `Il y a ${d} parts égales et ${n} ${n === 1 ? "est coloriée" : "sont coloriées"} : <b>${r}</b>.`,
  fr_cant_u: ["€", "km", "personnes", "litres", "", "grammes"],
  fr_cant_q: (f, c, u) => `Calcule ${les7(f)} de ${c}${u ? " " + u : ""}.`,
  fr_de: (a, b) => `${a} de ${b}`,
  fr_cant_s: (c, d, n, r) => `Je divise par le dénominateur, puis je multiplie par le numérateur. ${c} : ${d} = ${c / d} ; ${c / d} × ${n} = <b>${r}</b>.`,
  fr_cmp_q: (a, b) => `Quel signe faut-il écrire dans la case vide ? <b>${a}</b> <span class="wa-hole">□</span> <b>${b}</b>`,
  fr_cmp_s: (a2, b2, sign) => `Je les réduis au même dénominateur : ${a2} et ${b2}. Je compare les numérateurs : <b>${sign}</b>.`,
  fr_cmp_s1: (a, b, sign) => `Elles ont le même dénominateur : je compare les numérateurs, ${a} ${a > b ? "&gt;" : "&lt;"} ${b}. Donc <b>${sign}</b>.`,
  fr_may_q: big => `Laquelle de ces fractions est la plus ${big ? "grande" : "petite"} ?`,
  fr_may_s: (list, r) => `Avec le même dénominateur : ${list}. C’est <b>${r}</b>.`,
  fr_sum_s: (m, e2, r0, r) => `Je réduis au même dénominateur (le PPCM des dénominateurs est ${m}) : ${e2} = ${r0 === r ? `<b>${r}</b>` : `${r0} = <b>${r}</b> (en simplifiant)`}.`,
  fr_sum_s1: (e, r0, r) => `Même dénominateur : on additionne ou on soustrait les numérateurs ; ${e} = ${r0 === r ? `<b>${r}</b>` : `${r0} = <b>${r}</b> (en simplifiant)`}.`,
  fr_mul_s: (e, r0, r) => `On multiplie les numérateurs entre eux et les dénominateurs entre eux : ${e} = ${r0 === r ? `<b>${r}</b>` : `${r0} = <b>${r}</b>`}.`,
  fr_cruz_par: (up, down, g) => `${up} (en haut) et ${down} (en bas) par ${g}`,
  fr_mul_cruz: (e, pairs, mid, r) => `Avant de multiplier, je simplifie un nombre du haut avec un nombre du bas : ${pairs.join(" ; ")}. Ensuite, numérateur par numérateur et dénominateur par dénominateur : ${e} = ${mid} = <b>${r}</b>.`,
  fr_div_s: (e, e2, r0, r) => `Diviser, c’est multiplier par l’inverse : ${e} = ${e2} = ${r0 === r ? `<b>${r}</b>` : `${r0} = <b>${r}</b>`}.`,
  fr_inv_q: f => `Quel est l’inverse de <b>${f}</b> ?`,
  fr_inv_s: (f, r) => `On obtient l’inverse en échangeant le numérateur et le dénominateur : ${f} → <b>${r}</b>. Leur produit est égal à 1.`,
  fr_comb_s: "D’abord les parenthèses, ensuite les multiplications et les divisions (sans parenthèses, on commence par la multiplication ou la division) et enfin les additions et les soustractions, en réduisant au même dénominateur seulement pour additionner et soustraire. Avant de multiplier, on simplifie si possible un nombre du haut avec un nombre du bas :",
  fr_comb_par: (p1, p2) => `Première parenthèse : ${p1}. Deuxième parenthèse : ${p2}.`,
  fr_prob: [
    { q: (f1, f2, tot) => `Lucie dépense ${les7(f1)} de son argent de poche en livres et ${les7(f2)} au cinéma. Quelle fraction de son argent de poche lui reste-t-il ?`,
      s: (a, b, sum, rest, note) => `Elle dépense ${a} + ${b} = ${sum} de son argent de poche${note}.<br>Il lui reste 1 − ${rest}.` },
    { q: (f1, f2, tot) => `Dans un groupe d’élèves, ${les7(f1)} vont au collège à pied et ${les7(f2)} en bus. Les autres y vont à vélo. Quelle fraction du groupe va à vélo ?`,
      s: (a, b, sum, rest, note) => `À pied ou en bus : ${a} + ${b} = ${sum}${note}.<br>À vélo : 1 − ${rest}.` },
  ],
  fr_prob_mcm: (d1, d2, m) => ` (PPCM(${d1} ; ${d2}) = ${m})`,
  fr_prob2_q: (tot, f1, f2) => `Une cuve de ${tot} litres est pleine. On utilise ${les7(f1)} de l’eau, puis ${les7(f2)} de ce qui reste. Combien de litres reste-t-il ?`,
  fr_prob2_s: (f1, tot, d1, n1, g1, q1, f2, d2, n2, g2, r) => `D’abord, on utilise ${f1} de ${tot} L, soit ${tot} : ${d1} × ${n1} = ${g1} L ; il reste ${tot} − ${g1} = ${q1} L.<br>` +
    `Ensuite, on utilise ${f2} <b>de ce qui restait</b> (pas du total), soit ${q1} : ${d2} × ${n2} = ${g2} L ; il reste ${q1} − ${g2} = <b>${r}</b> litres.`,
  fr_prob3: [
    { q: (f, p) => `${Les7(f)} des élèves d’un collège viennent en bus, soit ${p} élèves. Combien y a-t-il d’élèves dans le collège ?`, u: "élèves" },
    { q: (f, p) => `Martin a lu ${les7(f)} d’un livre, soit ${p} pages. Combien de pages a le livre ?`, u: "pages" },
    { q: (f, p) => `Lors d’une randonnée, on a déjà parcouru ${les7(f)} du chemin, soit ${p} km. Combien de kilomètres mesure le chemin en entier ?`, u: "km" },
    { q: (f, p) => `Anna a économisé ${les7(f)} du prix d’un vélo : ${p} €. Combien coûte le vélo, en euros ?`, u: "€" },
  ],
  fr_prob3_s: (f, p, n, d, k, tot, u) => `Je connais une partie et je cherche le total. ${Les7(f)} du total, c’est ${p} ${u}, donc 1/${d}, c’est ${p} : ${n} = ${k}.<br>Le total, c’est ${d}/${d} : ${d} × ${k} = <b>${tot}</b> ${u}.<br>Je vérifie : ${les7(f)} de ${tot} = ${tot} : ${d} × ${n} = ${p} ✓`,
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
