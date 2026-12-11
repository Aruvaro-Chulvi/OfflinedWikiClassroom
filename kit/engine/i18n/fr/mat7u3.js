/* WikiAula — textes de gen/mat7u3.js (5e · Unité 3 : nombres relatifs), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier.
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final (entiers de 4 chiffres et plus sans
   format → 1 000, espace insécable avant les unités) ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const pl = (n, a, b) => Math.abs(n) < 2 ? a : b;
const T = {
  sigPos: "Positif", sigNeg: "Négatif",
  comp_q: (a, b) => `Quel signe faut-il écrire dans la case vide ? <b>${a}</b> <span class="wa-hole">□</span> <b>${b}</b>`,
  comp_s: (a, b, gt, dosNeg) => `Sur la droite graduée, ${gt ? a : b} est plus à droite, donc il est plus grand : <b>${a} ${gt ? "&gt;" : "&lt;"} ${b}</b>.${dosNeg ? " Entre deux nombres négatifs, le plus grand est celui qui est le plus près de 0." : ""}`,
  mayor_q: (big) => `Quel est le ${big ? "plus grand" : "plus petit"} de ces nombres ?`,
  mayor_s: (big, x, sorted) => `Dans l’ordre croissant : ${sorted}. Le ${big ? "plus grand" : "plus petit"} est <b>${x}</b>.`,
  abs_q: a => `Calcule la valeur absolue : <b>|${a}|</b>`,
  abs_s: (a, r) => `La valeur absolue est la distance à zéro, sans le signe : |${a}| = <b>${r}</b>.`,
  op_q: a => `Quel est l’opposé de <b>${a}</b> ?`,
  op_s: (a, r) => `L’opposé a la même valeur absolue et le signe contraire : l’opposé de ${a} est <b>${r}</b>. La somme d’un nombre et de son opposé est égale à 0.`,
  recta_q: "Quel nombre entier est repéré sur la droite graduée ?",
  recta_s: (r) => `On compte les graduations à partir de 0 : le point correspond à <b>${r}</b>.`,
  ctx: [
    { q: (a, b) => `À 6 h du matin, le thermomètre indiquait ${a} °C. À midi, la température avait augmenté de ${b} °C. Quelle température faisait-il à midi (en °C) ?`,
      f: (a, b) => a + b, s: (a, b, r) => `Monter, c’est ajouter : ${a} + ${b} = <b>${r}</b> °C.`, a: [-12, -1], b: [3, 18] },
    { q: (a, b) => `Un ascenseur est au niveau ${a} et descend de ${b} niveaux. À quel niveau s’arrête-t-il ? (Le rez-de-chaussée est le niveau 0 et les sous-sols sont des niveaux négatifs.)`,
      f: (a, b) => a - b, s: (a, b, r) => `Descendre, c’est soustraire : ${a} − ${b} = <b>${r}</b>.`, a: [1, 6], b: [3, 10] },
    { q: (a, b) => `Un sous-marin est à ${a} m (au-dessous du niveau de la mer) et remonte de ${b} m. À quelle altitude se trouve-t-il, en mètres ?`,
      f: (a, b) => a + b, s: (a, b, r) => `Monter, c’est ajouter : ${a} + ${b} = <b>${r}</b> m.`, a: [-300, -80], b: [20, 70], step: 10 },
    { q: (a, b) => `Dans une ville, la température maximale a été de ${b} °C et la minimale de ${a} °C. Quel a été l’écart de température, en degrés ?`,
      f: (a, b) => b - a, s: (a, b, r, na) => `Écart = maximale − minimale = ${b} − (${a}) = ${b} + ${na} = <b>${r}</b> °C.`, a: [-15, -2], b: [1, 16] },
    { q: (a, b) => `Manon a ${a} € sur son compte et la banque prélève une facture de ${b} €. Quel est son solde maintenant, en euros ?`,
      f: (a, b) => a - b, s: (a, b, r, na, neg) => `Un prélèvement se soustrait : ${a} − ${b} = <b>${r}</b> €.${neg ? " Un solde négatif signifie qu’elle doit de l’argent à la banque." : ""}`, a: [10, 80], b: [40, 150] },
  ],
  trad_q: f => `Écris avec un nombre relatif : <i>${f}</i>.`,
  trad: [
    { q: n => `${n} ${n === "1" ? "degré" : "degrés"} au-dessous de zéro`, clave: "« au-dessous de zéro »", neg: true, n: [1, 20] },
    { q: n => `${n} ${n === "1" ? "degré" : "degrés"} au-dessus de zéro`, clave: "« au-dessus de zéro »", neg: false, n: [1, 35] },
    { q: n => `une dette de ${n} €`, clave: "une dette", neg: true, n: [5, 90] },
    { q: n => `un dépôt de ${n} € sur un compte`, clave: "un dépôt", neg: false, n: [5, 90] },
    { q: n => `le ${n === "1" ? "1<sup>er</sup>" : n + "<sup>e</sup>"} sous-sol d’un parking`, clave: "un sous-sol (sous le rez-de-chaussée)", neg: true, n: [1, 4] },
    { q: n => `le ${n === "1" ? "1<sup>er</sup>" : n + "<sup>e</sup>"} étage d’un immeuble`, clave: "un étage (au-dessus du rez-de-chaussée)", neg: false, n: [1, 12] },
    { q: n => `un plongeur à ${n} m de profondeur`, clave: "la profondeur (au-dessous du niveau de la mer)", neg: true, n: [5, 60] },
    { q: n => `un sommet à ${n} m d’altitude`, clave: "l’altitude (au-dessus du niveau de la mer)", neg: false, n: [800, 3400], st: 100 },
    { q: n => `l’année ${n} avant Jésus-Christ`, clave: "« avant Jésus-Christ »", neg: true, n: [20, 500] },
    { q: n => `perdre ${n} points dans un jeu`, clave: "perdre", neg: true, n: [2, 30] },
    { q: n => `gagner ${n} points dans un jeu`, clave: "gagner", neg: false, n: [2, 30] },
  ],
  trad_s: (clave, neg, v) => `${clave[0].toUpperCase() + clave.slice(1)} → ${neg ? "au-dessous de 0, donc un nombre négatif" : "au-dessus de 0, donc un nombre positif"} : <b>${v}</b>.`,
  trad_dif_q: (a, b) => `Le matin, le thermomètre indiquait ${a} °C et, l’après-midi, ${b} °C. De combien de degrés la température a-t-elle augmenté ?`,
  trad_dif_s: (a, na, b, r) => `Je compte sur la droite graduée : de ${a} à 0, il y a ${na} ${pl(na, "degré", "degrés")}, et de 0 à ${b}, encore ${b}. En tout, ${na} + ${b} = <b>${r}</b> degrés.`,
  suma_q: e => `Calcule : <b>${e}</b>`,
  suma_s_igual: (A, B, r, pos) => `Même signe (${pos ? "deux nombres positifs" : "deux nombres négatifs"}) : j’additionne les valeurs absolues, ${A} + ${B} = ${A + B}, et je garde le signe : <b>${r}</b>.`,
  suma_s_op: (a, b) => `${a} et ${b} sont opposés (même valeur absolue et signes contraires) : un nombre plus son opposé donne <b>0</b>.`,
  suma_s_dist: (M, m, r, big, pos) => `Signes contraires : je soustrais les valeurs absolues (la plus grande moins la plus petite), ${M} − ${m} = ${M - m}. Le résultat prend le signe de ${big}, qui est ${pos ? "positif" : "négatif"} : <b>${r}</b>. (Avec des jetons : ${m} ${pl(m, "paire s’annule", "paires s’annulent")} et il reste ${M - m} ${pl(M - m, "jeton", "jetons")} ${pos ? pl(M - m, "bleu", "bleus") : pl(M - m, "rouge", "rouges")}.)`,
  resta_s: (e1, e2, r) => `Soustraire, c’est ajouter l’opposé : ${e1} = ${e2} = <b>${r}</b>.`,
  cadena_s: (pos, negs, sp, sn, r, snAbs) => `J’additionne d’un côté les nombres positifs (${pos === sp ? sp : pos + " = " + sp}) et de l’autre les nombres négatifs (${negs === sn ? sn : negs + " = " + sn}) : ${sp} − ${snAbs} = <b>${r}</b>.`,
  par_s: (steps, flatTxt, r) => `Méthode 1 (d’abord l’intérieur de chaque parenthèse) :<br>${steps}<br>Méthode 2 (je supprime les parenthèses ; un − devant une parenthèse change le signe de <b>tous</b> les nombres qu’elle contient, pas seulement du premier) : ${flatTxt} = <b>${r}</b>.`,
  mult_s: (A, B, R, r, same) => `Je multiplie les valeurs absolues, ${A} × ${B} = ${R}. ${same ? "Signes identiques → positif" : "Signes contraires → négatif"} : <b>${r}</b>.`,
  div_s: (A, B, R, r, same) => `Je divise les valeurs absolues, ${A} : ${B} = ${R}. ${same ? "Signes identiques → positif" : "Signes contraires → négatif"} : <b>${r}</b>.`,
  signo_s2: (k, pos) => !k ? `Il n’y a aucun nombre négatif : le résultat est <b>positif</b>.` : `Il y a ${k} ${k === 1 ? "nombre négatif" : "nombres négatifs"} (la règle des signes est la même pour la multiplication et pour la division). Avec un nombre pair de nombres négatifs, le résultat est positif ; avec un nombre impair, il est négatif : <b>${pos ? "positif" : "négatif"}</b>.`,
  signo_q: e => `Sans effectuer les calculs, quel est le signe du résultat de <b>${e}</b> ?`,
  signo_s: (k, pos) => `Il y a ${k} ${k === 1 ? "facteur négatif" : "facteurs négatifs"}. Avec un nombre pair de facteurs négatifs, le résultat est positif ; avec un nombre impair, il est négatif : <b>${pos ? "positif" : "négatif"}</b>.`,
  comb_q: e => `Calcule : <b>${e}</b>`,
  comb_s_intro: "D’abord les parenthèses, puis les multiplications et les divisions, et enfin les additions et les soustractions, avec la règle des signes :",
  comb2_s_intro: "D’abord les parenthèses et les crochets (de l’intérieur vers l’extérieur), puis les puissances, ensuite les multiplications et les divisions, et enfin les additions et les soustractions, avec la règle des signes :",
  pot_q: e => `Calcule : <b>${e}</b>`,
  pot_s_par: (b, n, prod, r) => `La base est ${b} (avec son signe) : ${prod} = <b>${r}</b>. ${n % 2 ? "Exposant impair : le résultat garde le signe −." : "Exposant pair : le résultat est positif."}`,
  pot_s_sin: (a, n, r) => `Attention ! Sans parenthèses, l’exposant ne s’applique qu’au ${a} : −${a}<sup>${n}</sup> = −(${a}<sup>${n}</sup>) = <b>${r}</b>.`,
  potsig_q: e => `Quel est le signe de <b>${e}</b> ?`,
  potsig_s_sin: (a, n) => `Sans parenthèses, l’exposant ne s’applique qu’au ${a} : ${a}<sup>${n}</sup> est positif et le signe − placé devant le rend <b>négatif</b>.`,
  potprop_q: e => `Écris sous la forme d’une seule puissance : <b>${e}</b>`,
  potprop_s: (rule, r) => `${rule} : <b>${r}</b>.`,
  rules: { prod: "Avec la même base, on additionne les exposants", coc: "Avec la même base, on soustrait les exposants", pp: "Pour une puissance de puissance, on multiplie les exposants" },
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
