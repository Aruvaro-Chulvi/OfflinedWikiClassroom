/* WikiAula — textes de gen/mat7u5.js (5e · Unité 5 : nombres décimaux), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier. « Nombre décimal » = écriture
   décimale finie ; sinon « écriture décimale périodique », « période », « partie non périodique ».
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const pl = (n, a, b) => Math.abs(n) < 2 ? a : b;
const T = {
  dc_q: e => `Calcule : <b>${e}</b>`,
  dc_tipo_q: f => `Sans poser la division, de quel type est l’écriture décimale de <b>${f}</b> ?`,
  dc_tipos: ["Finie (nombre décimal)", "Périodique pure", "Périodique mixte"],
  dc_tipo_s: (f, fac, t) => `La fraction ${f} est irréductible et son dénominateur est ${fac}. ${t}`,
  dc_tipo_s2: (f, k, f1, fac, t) => `Attention ! ${f} n’est pas irréductible : on la simplifie d’abord en divisant par ${k}, ce qui donne ${f} = ${f1}. Le dénominateur de la fraction irréductible est ${fac}. ${t}`,
  dc_tipo_t: [
    "Il n’a que les facteurs 2 et 5 : l’écriture décimale est <b>finie</b> (c’est un nombre décimal).",
    "Il n’a ni le facteur 2 ni le facteur 5 : l’écriture décimale est <b>périodique pure</b>.",
    "Il a le facteur 2 ou 5 et aussi d’autres facteurs : l’écriture décimale est <b>périodique mixte</b>.",
  ],
  dc_per_q: f => `Écris la période de l’écriture décimale de <b>${f}</b> (seulement les chiffres qui se répètent).`,
  // Conversions d’unités (m7.dec.unidades)
  met_fam: [
    { u: ["km", "hm", "dam", "m", "dm", "cm", "mm"], lo: 0, hi: 6 },
    { u: ["kg", "hg", "dag", "g", "dg", "cg", "mg"], lo: 0, hi: 6 },
    { u: ["kL", "hL", "daL", "L", "dL", "cL", "mL"], lo: 1, hi: 6 },
  ],
  met_q: (v, a, b) => `Convertis <b>${v} ${a}</b> en <b>${b}</b>. Écris le nombre avec une virgule si nécessaire.`,
  met_s: (v, a, b, path, steps, r) => { const n = Math.abs(steps), f = ["", "10", "100", "1000"][n], w = ["", "d’un rang", "de deux rangs", "de trois rangs"][n];
    return `Des ${a} aux ${b}, je ${steps > 0 ? "descends" : "monte"} ${n} ${pl(n, "marche", "marches")} (${(steps > 0 ? path : path.slice().reverse()).join(" → ")}) : ` +
      `je ${steps > 0 ? "multiplie" : "divise"} par ${f} et la virgule saute ${w} vers la ${steps > 0 ? "droite" : "gauche"}${steps < 0 ? " (s’il manque des chiffres, on ajoute des zéros)" : ""}. ${v} ${a} = <b>${r} ${b}</b>.`; },
  met_suma_q: (a, ua, b, ub, u) => `Additionne ${a} ${ua} + ${b} ${ub}. Donne le résultat en <b>${u}</b>.`,
  met_suma_s: (a, ua, b, ub, n, toSmall, aSmall, bBig, r) => `D’abord, je convertis les deux mesures dans la même unité, le ${toSmall ? ub : ua}. ` +
    (toSmall ? `${a} ${ua} = ${aSmall} ${ub} (je descends ${n} ${pl(n, "marche", "marches")} : la virgule saute vers la droite). Total : ${aSmall} + ${b} = <b>${r} ${ub}</b>.`
      : `${b} ${ub} = ${bBig} ${ua} (je monte ${n} ${pl(n, "marche", "marches")} : la virgule saute vers la gauche). Total : ${a} + ${bBig} = <b>${r} ${ua}</b>.`),
  dc_hint_digits: "Écris seulement les chiffres. Exemple : 36",
  dc_sum_s: (e, r) => `Je place les virgules les unes sous les autres (en complétant avec des zéros) et je calcule : ${e} = <b>${r}</b>.`,
  dc_mul_s: (a, b, ia, ib, p, k, r) => `Je multiplie sans les virgules : ${ia} × ${ib} = ${p}. Les deux facteurs ont en tout ${k} ${pl(k, "chiffre", "chiffres")} après la virgule, donc le résultat en a ${k} : <b>${r}</b>.`,
  dc_div_s: (a, b, m, a2, b2) => `Le diviseur a une virgule : pour la supprimer, je multiplie les deux nombres par ${m} ; ${a} × ${m} = ${a2} et ${b} × ${m} = ${b2}. Maintenant, je pose la division ${a2} : ${b2}.`,
  dc_div_s1: "Le dividende a une virgule, mais pas le diviseur : je divise comme avec des entiers et je place la virgule au quotient quand j’abaisse le premier chiffre après la virgule.",
  dc_div_s2: "Aucun des deux nombres n’a de virgule, mais la division ne tombe pas juste : quand il n’y a plus de chiffre à abaisser, je place la virgule au quotient et j’ajoute un 0 au reste.",
  dc_ld_ent: (I, d, q, r) => `En ${I}, combien de fois ${d} ? ${q} fois, reste ${r}.`,
  dc_ld_cero: (I, d) => `En ${I}, combien de fois ${d} ? 0 fois : j’écris 0 au quotient (reste ${I}).`,
  dc_ld_paso: (primero, bajo, next, num, d, c, r) => `${primero ? "Je place la virgule au quotient et " + (bajo ? `j’abaisse le ${next} (le premier chiffre après la virgule)` : "j’ajoute un 0 au reste") : bajo ? `J’abaisse le ${next}` : "J’ajoute un 0 au reste"} : en ${num}, combien de fois ${d} ? ${c} fois, reste ${r}.`,
  dc_ld_fin: q => `Reste 0 : le quotient est <b>${q}</b>.`,
  dc_gen_den: (n9, n0, den) => n0 ? `autant de 9 que de chiffres dans la période (${n9}), suivis d’autant de 0 que de chiffres dans la partie non périodique (${n0}), soit ${den}` : `autant de 9 que de chiffres dans la période, soit ${den}`,
  dc_p10_dir: ["droite", "gauche"],
  dc_p10_s: (op, k, dir, r) => `${op === "mul" ? "Multiplier" : "Diviser"} par un 1 suivi de ${k} ${pl(k, "zéro", "zéros")}, c’est déplacer la virgule de ${k} ${pl(k, "rang", "rangs")} vers la ${dir} : <b>${r}</b>.`,
  dc_red_q: (x, pos) => `Arrondis <b>${x}</b> ${pos}.`,
  dc_trunc_q: (x, pos) => `Donne la troncature de <b>${x}</b> ${pos} (coupe sans arrondir).`,
  dc_pos: ["à l’unité", "au dixième", "au centième", "au millième"],
  dc_red_s: (look, up, r) => `Le chiffre suivant est ${look} : ${up ? "comme il est supérieur ou égal à 5, le chiffre précédent augmente de 1" : "comme il est inférieur à 5, le chiffre précédent ne change pas"}. Résultat : <b>${r}</b>.`,
  dc_trunc_s: r => `Tronquer, c’est supprimer les chiffres en trop, sans regarder les suivants : <b>${r}</b>.`,
  dc_may_q: big => `Quel est le ${big ? "plus grand" : "plus petit"} de ces nombres ?`,
  dc_may_s: (list, r) => `J’écris les nombres avec le même nombre de chiffres après la virgule et je compare chiffre par chiffre : ${String(list).split(", ").join(" ; ")}. C’est <b>${r}</b>.`,
  dc_f2d_q: f => `Écris <b>${f}</b> sous forme décimale.`,
  dc_f2d_s: (n, d, r) => `Je divise le numérateur par le dénominateur, ${n} : ${d} = <b>${r}</b>.`,
  dc_d2f_q: x => `Écris <b>${x}</b> sous forme de fraction irréductible.`,
  dc_d2f_s: (x, f0, r) => `Au dénominateur, j’écris un 1 suivi d’autant de zéros que de chiffres après la virgule : ${x} = ${f0 === r ? `<b>${r}</b> (elle est déjà irréductible)` : `${f0} = <b>${r}</b>`}.`,
  dc_gen_q: x => `Écris <b>${x}</b> sous forme de fraction, puis simplifie-la.`,
  dc_gen_s: (num, den, f0, r) => `Numérateur : le nombre sans la virgule moins la partie qui ne se répète pas, ${num}. Dénominateur : ${den}. Fraction : ${f0 === r ? `<b>${r}</b>` : `${f0} = <b>${r}</b>`}.`,
  dc_prob: [
    { q: (n, p, u) => `Tu achètes ${n} ${u} à ${p} € l’unité. Combien paies-tu, en euros ?`, k: "mul",
      s: (n, p, r) => `Je multiplie : ${n} × ${p} = <b>${r}</b> €.` },
    { q: (a, b) => `Tu paies un achat de ${a} € avec un billet de ${b} €. Combien doit-on te rendre, en euros ?`, k: "sub",
      s: (a, b, r) => `Je soustrais : ${b} − ${a} = <b>${r}</b> €.` },
    { q: (t, n) => `Un ruban de ${t} m est coupé en ${n} morceaux égaux. Combien mesure chaque morceau, en mètres ?`, k: "div",
      s: (t, n, r) => `Je divise, ${t} : ${n} = <b>${r}</b> m.` },
  ],
  dc_units: ["cahiers", "stylos", "tickets de cinéma", "glaces"],
};
// ── Mise en forme (comme i18n/fr/mat6.js), seulement sur les clés de ce fichier ──
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /(\d(?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const fx = s => typeof s === "string" ? s.split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : g4(p).replace(UNIT, "$1 ")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => fx(v(...a)); else if (v && typeof v === "object") wrap(v); } };
wrap(T);
// La période (142857) ne doit pas être groupée : ce texte reste hors de l’enveloppement.
const T2 = {};
T2.dc_per_s = (f, dec, p, n, d, rests, r, ante) => `Je pose la division ${n} : ${d}. Les restes sont successivement ${rests.join(", ")}… puis le ${r} revient : quand un reste se répète, les chiffres du quotient se répètent. ` +
    `${f} = ${dec}…${ante ? (ante.length > 1 ? ` Les chiffres ${ante} sont avant la période (partie non périodique).` : ` Le chiffre ${ante} est avant la période (partie non périodique).`) : ""} Les chiffres qui se répètent sont <b>${p}</b>.` +
    (p[0] === "0" ? " Le 0 fait partie de la période : il n’est pas dans la partie non périodique." : "");
Object.assign(S, T, T2);
})();
