/* WikiAula — textes de gen/mat7u7.js (5e · Unité 7 : expressions littérales et équations), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier (le générateur écrit « · » dans
   quelques calculs de m7.al.valor et m7.al.prodmono : ces textes le remplacent par « × »).
   Équations à la française : on ajoute, soustrait, multiplie ou divise les deux membres par le même nombre.
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const X = s => String(s).replace(/·/g, "×");
const de7 = s => /^[aeiouyéèêâîôh]/i.test(s) ? "d’" + s : "de " + s;
const VECES = { 2: "le double", 3: "le triple", 4: "le quadruple" };
const T = {
  al_trad_q: t => `Quelle expression littérale correspond à « ${t} » ?`,
  // [phrase, bonne réponse, distracteurs, explication]. La virgule marque l’ordre, comme dans la leçon :
  // « le double d’un nombre, plus trois » (on double d’abord) et « le double de la somme… ».
  al_trad: [
    ["le double d’un nombre, plus trois", "2x + 3", ["2(x + 3)", "x² + 3", "2 + 3x"], "On double d’abord le nombre (2x), puis on ajoute 3 : 2x + 3. Avec 2(x + 3), on ajouterait avant de doubler."],
    ["le double de la somme d’un nombre et de trois", "2(x + 3)", ["2x + 3", "x + 6", "2 + x + 3"], "On fait d’abord la somme (x + 3), puis on double le tout : il faut des parenthèses, 2(x + 3)."],
    ["le carré d’un nombre, moins cinq", "x² − 5", ["(x − 5)²", "2x − 5", "5 − x²"], "On élève d’abord le nombre au carré (x²), puis on soustrait 5 : x² − 5."],
    ["le carré de la différence entre un nombre et cinq", "(x − 5)²", ["x² − 5", "x² − 25", "2(x − 5)"], "On fait d’abord la différence (x − 5), puis on élève le tout au carré : il faut des parenthèses, (x − 5)²."],
    ["la moitié d’un nombre", "x/2", ["2x", "x − 2", "x²"], "La moitié, c’est diviser par 2 : x/2."],
    ["un nombre plus le nombre qui le suit", "x + (x + 1)", ["x + 1", "2x", "x(x + 1)"], "Le nombre qui suit x est x + 1, et on additionne les deux : x + (x + 1)."],
    ["le triple d’un nombre, moins sa moitié", "3x − x/2", ["3(x − x/2)", "3x − 2x", "x/2 − 3x"], "Le triple est 3x et la moitié, x/2 ; on soustrait la moitié au triple : 3x − x/2."],
    ["le tiers d’un nombre, plus un", "x/3 + 1", ["(x + 1)/3", "3x + 1", "x + 1/3"], "On divise d’abord le nombre par 3 (x/3), puis on ajoute 1 : x/3 + 1."],
    ["le tiers de la somme d’un nombre et de 1", "(x + 1)/3", ["x/3 + 1", "3(x + 1)", "x + 1/3"], "On fait d’abord la somme (x + 1), puis on divise le tout par 3 : (x + 1)/3."],
    ["le produit de deux nombres consécutifs", "x(x + 1)", ["x + (x + 1)", "2x + 1", "x × 2"], "Deux nombres consécutifs s’écrivent x et x + 1, et leur produit, c’est leur multiplication : x(x + 1)."],
    ["un nombre pair quelconque", "2x", ["x + 2", "x²", "2x + 1"], "Tous les nombres pairs sont le double d’un autre nombre (8 = 2 × 4, 14 = 2 × 7) : 2x. En revanche, 2x + 1 est impair."],
    ["le périmètre d’un carré de côté x", "4x", ["x²", "x + 4", "2x"], "Le carré a 4 côtés de longueur x : 4 fois x, soit 4x. (x² serait son aire.)"],
    ["l’aire d’un rectangle de longueur x et de largeur 3", "3x", ["x + 3", "2x + 6", "x³"], "Aire = longueur × largeur = x × 3, qui s’écrit 3x (le nombre devant). (2x + 6 serait son périmètre.)"],
  ],
  al_trad_s: (r, why) => `L’expression correcte est <b>${r}</b>. ${why}`,
  al_val_q: (e, v) => `Calcule la valeur de l’expression <b>${e}</b> pour <b>${v}</b>.`,
  al_val_s: (e2, r) => `Je remplace la lettre par sa valeur (entre parenthèses si elle est négative) et je calcule : ${X(e2)} = <b>${r}</b>.`,
  // m7.al.valor étage par étage (exemple 2 de la leçon)
  al_val_l: {
    sust: (t, negativo) => `Je remplace x par sa valeur${negativo ? ", entre parenthèses car elle est négative" : ""} : ${X(t)}`,
    par: t => `D’abord, la parenthèse : ${X(t)}`,
    pot: (p, t) => `La puissance : ${X(p)} → ${X(t)}`,
    prod: t => `Je multiplie : ${X(t)}`,
    fin: t => `J’additionne et je soustrais : ${X(t)}`,
    y: " ; ",
  },
  al_mono_q: m => `Dans le monôme <b>${m}</b>, quel est le coefficient et quel est le degré ?`,
  al_mono_f: ["Coefficient", "Degré"],
  al_mono_s: (c, ex, ey) => `Le coefficient est le nombre, <b>${c}</b>. ` + (ey
    ? `Le degré est la somme des exposants des lettres : ${ex} + ${ey} = <b>${ex + ey}</b>.`
    : ex === 1 ? "Il n’y a qu’une lettre, x, et sans exposant elle porte un 1 caché (x = x¹) : le degré est <b>1</b>."
    : `Il n’y a qu’une lettre, avec l’exposant ${ex} : le degré est <b>${ex}</b>.`),
  al_q: e => `Réduis : <b>${e}</b>`,
  al_hint: "Exemple : 3x^2 − 2x + 1 (^ pour les exposants)",
  al_sem_s: (sum, r) => r === "0"
    ? `Ce sont des monômes semblables (même partie littérale) : on additionne les coefficients, ${sum}. La somme est 0 : les termes s’annulent et il reste <b>0</b>.`
    : `Ce sont des monômes semblables (même partie littérale) : on additionne les coefficients, ${sum}, et on garde la partie littérale : <b>${r}</b>.`,
  al_prod_s: (c, e, r) => `On multiplie les coefficients (${X(c)}) et on additionne les exposants de la même lettre (${e}) : <b>${r}</b>.`,
  al_coc_s: (c, e, r, cero) => cero
    ? `On divise les coefficients (${c}) et on soustrait les exposants (${e}). Comme x⁰ = 1, la lettre disparaît et il ne reste que le nombre : <b>${r}</b>.`
    : `On divise les coefficients (${c}) et on soustrait les exposants (${e}) : <b>${r}</b>.`,
  al_red_s: (groups, r) => `Je regroupe les termes semblables : ${groups} = <b>${r}</b>.`,
  // a = nombre devant la parenthèse ; reduce = il reste des termes à regrouper ensuite
  al_par_s: (a, step, r, reduce) => (a === 1
    ? `Une parenthèse sans nombre devant se supprime sans rien changer : ${reduce ? step : `<b>${r}</b>`}`
    : a === -1
    ? `Un signe − devant la parenthèse revient à multiplier par −1, donc tous les termes de la parenthèse changent de signe : ${reduce ? step : `<b>${r}</b>`}`
    : `Je supprime la parenthèse en multipliant ${a < 0 ? "(−" + Math.abs(a) + ")" : a} par chaque terme de la parenthèse (distributivité) : ${reduce ? step : `<b>${r}</b>`}`)
    + (reduce ? `, puis je regroupe les termes semblables : <b>${r}</b>.` : "."),
  ec_q: e => `Résous l’équation : <b>${e}</b>`,
  ec_hint: "Écris la valeur de x. Exemple : −3",
  ec_steps: "Je regroupe les termes en x dans un membre et les nombres dans l’autre (j’ajoute ou je soustrais le même terme aux deux membres, puis je divise les deux membres par le même nombre) :",
  ec_den_steps: (a, pasa) => pasa
    ? `D’abord, j’isole la fraction (j’ajoute ou je soustrais le même nombre aux deux membres). Ensuite, je multiplie les deux membres par ${a}, le nombre qui divise x :`
    : `Je multiplie les deux membres par ${a}, le nombre qui divise x :`,
  // Suites et motifs (m7.pat.regla)
  pat_q0: seq => `Écris la règle qui donne le terme de rang n de la suite <b>${seq}, …</b>`,
  pat_hint: "Écris la règle avec la lettre n. Exemple : 3n + 2",
  pat_s0: (d, tabla, b, regla, c3) => `Elle augmente de ${d} en ${d} : elle ressemble à la table de ${d} (${tabla}…). `
    + (b === 0 ? `Chaque terme est exactement le nombre correspondant de la table de ${d}` : `Chaque terme a ${Math.abs(b)} de ${b > 0 ? "plus" : "moins"} que le nombre correspondant de la table de ${d}`)
    + ` : la règle est <b>${regla}</b>. Je vérifie avec n = 3 : ${d} × 3${b ? (b > 0 ? " + " : " − ") + Math.abs(b) : ""} = ${c3} ✓`,
  // u1/u : figure (singulier/pluriel) ; f : figure au féminin ; obj1/obj : objets (singulier/pluriel)
  pat_ctx: [
    { desc: "Avec des allumettes, on forme une rangée de carrés accolés", u1: "carré", u: "carrés", f: false, obj1: "allumette", obj: "allumettes", d: 3, a1: 4 },
    { desc: "Avec des allumettes, on forme une rangée de triangles accolés", u1: "triangle", u: "triangles", f: false, obj1: "allumette", obj: "allumettes", d: 2, a1: 3 },
    { desc: "On met des tables carrées bout à bout, avec une chaise sur chaque côté libre", u1: "table", u: "tables", f: true, obj1: "chaise", obj: "chaises", d: 2, a1: 4 },
    { desc: "Avec des allumettes, on forme une rangée de pentagones accolés", u1: "pentagone", u: "pentagones", f: false, obj1: "allumette", obj: "allumettes", d: 4, a1: 5 },
    { desc: "Avec des allumettes, on forme une rangée d’hexagones accolés", u1: "hexagone", u: "hexagones", f: false, obj1: "allumette", obj: "allumettes", d: 5, a1: 6 },
    { desc: "Avec des allumettes, on forme une rangée de maisons accolées (un carré avec un toit de deux allumettes)", u1: "maison", u: "maisons", f: true, obj1: "allumette", obj: "allumettes", d: 5, a1: 6 },
  ],
  pat_q1: (c, t, N) => `${c.desc} : pour 1 ${c.u1}, il faut ${t[0]} ${c.obj} ; pour 2, ${t[1]} ; pour 3, ${t[2]}. Combien ${de7(c.obj)} faut-il pour <b>${N} ${c.u}</b> ?`,
  pat_s1: (c, b, regla, N, r) => `Chaque ${c.f ? "nouvelle" : /^[aeiouyh]/.test(c.u1) ? "nouvel" : "nouveau"} ${c.u1} ajoute ${c.d} ${c.obj}, et il y a toujours ${b} ${b === 1 ? c.obj1 : c.obj} en plus : la règle est ${regla} (pour n = 1 : ${c.d} + ${b} = ${c.d + b} ✓). Pour ${N} ${c.u} : ${c.d} × ${N} + ${b} = <b>${r}</b> ${c.obj}.`,
  pat_q2: (c, t, T) => `${c.desc} : pour 1 ${c.u1}, il faut ${t[0]} ${c.obj} ; pour 2, ${t[1]} ; pour 3, ${t[2]}. Si on utilise en tout <b>${T}</b> ${c.obj}, combien ${de7(c.u)} y a-t-il dans la rangée ?`,
  pat_s2: (c, b, regla, T, N) => `La règle est ${regla} : chaque ${c.u1} ajoute ${c.d} ${c.obj} et il y a toujours ${b} ${b === 1 ? c.obj1 : c.obj} en plus. J’enlève ${b === 1 ? (c.obj1 === "chaise" || c.obj1 === "allumette" ? "celle-là" : "celui-là") : "ces " + b} : ${T} − ${b} = ${T - b}. Chaque ${c.u1} en apporte ${c.d}, donc ${T - b} : ${c.d} = <b>${N}</b>. Je vérifie : ${c.d} × ${N} + ${b} = ${T} ✓`,
  // m7.ec.plantea : âges (avec le tableau de la leçon) et « deux sortes d’objets avec un total »
  plant: {
    parejas: [
      { may: "Une mère", men: "son fils", el: "la mère", dm: "de son fils", M: "Mère", m: "Fils" },
      { may: "Un père", men: "sa fille", el: "le père", dm: "de sa fille", M: "Père", m: "Fille" },
      { may: "Une mère", men: "sa fille", el: "la mère", dm: "de sa fille", M: "Mère", m: "Fille" },
      { may: "Un père", men: "son fils", el: "le père", dm: "de son fils", M: "Père", m: "Fils" },
    ],
    veces: VECES,
    edad_q(p, M, h, k) { return `${p.may} a ${M} ans et ${p.men}, ${h}. Dans combien d’années ${p.el} aura-t-${p.el.startsWith("la ") ? "elle" : "il"} ${VECES[k]} de l’âge ${p.dm} ?`; },
    edad_s(p, M, h, k, x, D, k1) {
      const td = v => `<td style="border:1px solid #a2a9b1;padding:3px 10px;text-align:center">${v}</td>`;
      const tab = `<table style="border-collapse:collapse;margin:6px 0"><tr>${td("")}${td("Maintenant")}${td("Dans x ans")}</tr>`
        + `<tr>${td(p.M)}${td(M)}${td(M + " + x")}</tr><tr>${td(p.m)}${td(h)}${td(h + " + x")}</tr></table>`;
      return `x = nombre d’années qui passent. Tableau (les deux prennent x ans en même temps) :${tab}`
        + `Équation : ${M} + x = ${k}(${h} + x) → ${M} + x = ${k * h} + ${k}x<br>`
        + `Je regroupe les x à droite, où il y en a le plus : ${M} − ${k * h} = ${k}x − x → `
        + (k1 === 1 ? `<b>x = ${D}</b>` : `${D} = ${k1}x → x = ${D} : ${k1} = <b>${x}</b>`)
        + `<br>Vérification : dans ${x} ${x === 1 ? "an" : "ans"}, ils auront ${M + x} ans et ${h + x} ans, et ${k} × ${h + x} = ${M + x} ✓`;
    },
    // A et B : ce que vaut chaque grand et chaque petit objet ; n : [min, max] du nombre total d’objets ;
    // fb/fs : féminin ; tq : phrase du total (sinon « Au total, il y a n … et tot … »)
    ctx: [
      { lugar: "Dans une basse-cour, il y a des poules et des lapins", cosas: "animaux", big: "lapins", small: "poules", fb: false, fs: true, A: 4, B: 2, que: "pattes", n: [12, 40] },
      { lugar: "Dans un parking, il y a des voitures et des motos", cosas: "véhicules", big: "voitures", small: "motos", fb: true, fs: true, A: 4, B: 2, que: "roues", n: [12, 40] },
      { lugar: "Dans un magasin de location, il y a des vélos et des tricycles", cosas: "véhicules", big: "tricycles", small: "vélos", fb: false, fs: false, A: 3, B: 2, que: "roues", n: [10, 35] },
      { lugar: "Pour une sortie, le billet adulte coûte 7 € et le billet enfant 4 €. On a vendu des billets des deux sortes", cosas: "billets", big: "billets adultes", small: "billets enfants", fb: false, fs: false, A: 7, B: 4, que: "euros", n: [10, 40], tq: (n, tot) => `Au total, on a vendu ${n} billets pour ${tot} €.` },
      { lugar: "Dans un restaurant, il y a des tables de 6 chaises et des tables de 4 chaises", cosas: "tables", big: "tables de 6", small: "tables de 4", fb: true, fs: true, A: 6, B: 4, que: "chaises", n: [8, 25] },
    ],
    dos_q: (c, n, tot, big) => `${c.lugar}. ${c.tq ? c.tq(n, tot) : `Au total, il y a ${n} ${c.cosas} et ${tot} ${c.que}.`} Combien ${de7(big ? c.big : c.small)} y a-t-il ?`,
    dos_s: (c, n, tot, x, big) => {
      const k = c.A - c.B, kx = k === 1 ? "x" : k + "x";
      return `x = nombre ${de7(c.big)}. Les ${c.small} sont <b>${c.fs ? "celles" : "ceux"} qui manquent pour arriver à ${n}</b> : ${n} − x.`
        + `<br>${c.que[0].toUpperCase() + c.que.slice(1)} : ${c.A}x + ${c.B}(${n} − x) = ${tot} → ${c.A}x + ${c.B * n} − ${c.B}x = ${tot} → ${kx} + ${c.B * n} = ${tot} → ${kx} = ${tot - c.B * n}`
        + (k === 1 ? "" : ` → x = ${tot - c.B * n} : ${k} = ${x}`)
        + `<br>Il y a ${x} ${c.big} et ${n} − ${x} = ${n - x} ${c.small} : <b>${big ? x : n - x}</b>. Vérification : ${c.A} × ${x} + ${c.B} × ${n - x} = ${c.A * x} + ${c.B * (n - x)} = ${tot} ✓`;
    },
  },
  ec_check: (x, l, r) => `Vérification : pour x = ${x}, le premier membre vaut ${l} et le second ${r}.`,
  ec_sol_q: (e, v) => `Le nombre <b>${v}</b> est-il solution de l’équation <b>${e}</b> ?`,
  ec_sol_s: (v, l, r, ok) => `Je remplace x par ${v} : le premier membre vaut ${l} et le second ${r}. ${ok ? "Ils sont égaux : <b>oui</b>, c’est une solution." : "Ils sont différents : <b>non</b>, ce n’est pas une solution."}`,
  ec_prob: [
    { q: (s) => `La somme de trois nombres entiers consécutifs est ${s}. Quel est le plus petit des trois ?`,
      e: "x + (x + 1) + (x + 2) = S", s: (s, x) => `J’appelle x le plus petit : x + (x + 1) + (x + 2) = ${s} → 3x + 3 = ${s} → 3x = ${s - 3} → x = <b>${x}</b>.` },
    { q: (a, d, y) => `Anna a ${a} ans de plus que son frère. À eux deux, ils ont ${y} ans. Quel âge a son frère ?`,
      s: (a, y, x) => `Le frère : x ; Anna : x + ${a}. x + x + ${a} = ${y} → 2x = ${y - a} → x = <b>${x}</b> ans.` },
    { q: (p, k) => `La longueur d’un rectangle mesure ${k} cm de plus que sa largeur et son périmètre est de ${p} cm. Combien mesure sa largeur ?`,
      s: (p, k, x) => `Largeur : x ; longueur : x + ${k}. 2x + 2(x + ${k}) = ${p} → 4x + ${2 * k} = ${p} → 4x = ${p - 2 * k} → x = <b>${x}</b> cm.` },
    { q: (t, k) => `Partage ${t} € entre deux personnes de façon que l’une reçoive le triple de l’autre${k ? ` plus ${k} €` : ""}. Combien reçoit celle qui en reçoit le moins ?`,
      s: (t, k, x) => `L’une reçoit x et l’autre 3x${k ? ` + ${k}` : ""} : x + 3x${k ? ` + ${k}` : ""} = ${t} → 4x = ${t - k} → x = <b>${x}</b> €.` },
    { q: (n, r) => `Si on ajoute à un nombre son double, on obtient ${r}. Quel est ce nombre ?`,
      s: (r, x) => `x + 2x = ${r} → 3x = ${r} → x = <b>${x}</b>.` },
  ],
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
