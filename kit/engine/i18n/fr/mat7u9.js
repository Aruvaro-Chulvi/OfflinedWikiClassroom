/* WikiAula — textes de gen/mat7u9.js (5e · Unité 9 : polygones et triangles), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier.
   Quadrilatères avec la classification inclusive française (m7.cu.tipo) : un carré est un rectangle et un
   losange, tout carré, rectangle ou losange est un parallélogramme et tout parallélogramme est un trapèze
   (au moins une paire de côtés parallèles) ; les bonnes réponses de cu_props suivent cette classification.
   Points remarquables : centre du cercle circonscrit, centre du cercle inscrit, centre de gravité, orthocentre.
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const le7 = s => /^[aeiouyéh]/i.test(s) ? "l’" : "le ";
const T = {
  po_names: { 3: "triangle", 4: "quadrilatère", 5: "pentagone", 6: "hexagone", 7: "heptagone", 8: "octogone", 9: "ennéagone", 10: "décagone", 11: "hendécagone", 12: "dodécagone" },
  po_diag_q: (n, name) => `Combien de diagonales un ${name} (${n} côtés) a-t-il ?`,
  po_diag_s: (n, r) => `De chaque sommet partent n − 3 diagonales, et chacune est comptée deux fois : ${n} × (${n} − 3) : 2 = <b>${r}</b>.`,
  po_lados_q: name => `Combien de côtés un <b>${name}</b> a-t-il ?`,
  po_lados_s: (name, n) => `Un ${name} a <b>${n}</b> côtés (et ${n} sommets et ${n} angles).`,
  tr_lados_q: (a, b, c) => `Un triangle a des côtés de ${a} cm, ${b} cm et ${c} cm. Comment le classe-t-on selon ses côtés ?`,
  tr_lados: ["Équilatéral", "Isocèle", "Quelconque"],
  tr_lados_s: ["Ses trois côtés sont égaux : il est <b>équilatéral</b>.", "Il a deux côtés égaux : il est <b>isocèle</b>.", "Ses trois côtés sont différents : c’est un triangle <b>quelconque</b> (on dit aussi scalène)."],
  tr_ang_q: (a, b, c) => `Un triangle a des angles de ${a}°, ${b}° et ${c}°. Comment le classe-t-on selon ses angles ?`,
  tr_ang: ["Acutangle", "Rectangle", "Obtusangle"],
  tr_ang_s: ["Ses trois angles sont aigus : il est <b>acutangle</b>.", "Il a un angle droit (90°) : il est <b>rectangle</b>.", "Il a un angle obtus (plus de 90°) : il est <b>obtusangle</b>."],
  tr_des_q: (a, b, c) => `Peut-on construire un triangle avec des segments de ${a} cm, ${b} cm et ${c} cm ?`,
  tr_des_s: (big, sum, ok) => `Chaque côté doit être plus petit que la somme des deux autres (inégalité triangulaire). Le plus grand mesure ${big} et la somme des deux autres est ${sum} : ${ok ? "<b>oui</b>, on peut." : "<b>non</b>, on ne peut pas (le triangle ne se fermerait pas)."}`,
  tr_not: [
    ["Quel point est le centre du cercle qui passe par les trois sommets d’un triangle ?", 0],
    ["En quel point se coupent les trois médiatrices d’un triangle ?", 0],
    ["Quel point est le centre du cercle inscrit (celui qui touche les trois côtés) ?", 1],
    ["En quel point se coupent les trois bissectrices d’un triangle ?", 1],
    ["En quel point se coupent les trois médianes d’un triangle ?", 2],
    ["Quel point est le point d’équilibre d’un triangle ?", 2],
    ["En quel point se coupent les trois hauteurs d’un triangle ?", 3],
  ],
  tr_not_opts: ["Centre du cercle circonscrit", "Centre du cercle inscrit", "Centre de gravité", "Orthocentre"],
  tr_not2: {
    // situations de la leçon : 0 centre du cercle circonscrit, 1 centre du cercle inscrit, 2 centre de gravité
    sit_q: [
      R => { const [lieu, al] = R.pick([["villages", "alignés"], ["maisons", "alignées"], ["bancs d’un parc", "alignés"], ["écoles", "alignées"]]);
        return `On veut installer ${R.pick(["un puits", "une antenne", "un château d’eau", "un lampadaire", "un centre de santé"])} à la même distance de trois ${lieu} qui ne sont pas ${al}. Quel point du triangle qu’ils forment faut-il chercher ?`; },
      R => `On veut installer ${R.pick(["une fontaine ronde", "une table ronde", "une pelouse ronde", "une piscine ronde"])}, la plus grande possible, qui touche les trois côtés ${R.pick(["d’un jardin", "d’une place", "d’une cour", "d’une parcelle"])} en forme de triangle. Où faut-il placer son centre ?`,
      R => `En quel point faut-il ${R.pick(["fixer l’axe d’une toupie", "poser sur la pointe d’un crayon une plaque", "accrocher à un fil un panneau"])} en forme de triangle pour obtenir l’équilibre ?`,
    ],
    sit_s: [
      "Un point situé à la même distance de trois points (les sommets) est sur les trois médiatrices : c’est le <b>centre du cercle circonscrit</b>. Il suffit de tracer deux médiatrices et de chercher leur point d’intersection.",
      "Le plus grand disque qui touche les trois côtés est limité par le cercle inscrit, dont le centre est à la même distance des trois côtés : il est sur les bissectrices. C’est le <b>centre du cercle inscrit</b>.",
      "Le point d’équilibre d’un triangle est son centre de gravité, là où se coupent les médianes : c’est le <b>centre de gravité</b>.",
    ],
    rectas: ["Les médiatrices", "Les bissectrices", "Les médianes", "Les hauteurs"],
    rectas_q: p => `Quelles droites du triangle faut-il tracer pour trouver <b>${le7(p)}${p.toLowerCase()}</b> ?`,
    tipos: ["acutangle", "rectangle", "obtusangle"],
    donde: ["À l’intérieur du triangle", "Exactement sur un côté ou sur un sommet", "À l’extérieur du triangle"],
    donde_q: (t, p) => `Dans un triangle <b>${t}</b>, où se trouve <b>${le7(p)}${p}</b> ?`,
    donde_s: (t, p) => p === 1 || p === 2
      ? `Le ${p === 1 ? "centre du cercle inscrit" : "centre de gravité"} est <b>toujours à l’intérieur</b> du triangle, quel que soit le triangle.`
      : t === 0 ? `Dans un triangle acutangle, les quatre points remarquables sont <b>à l’intérieur</b>.`
      : t === 1 ? (p === 0 ? "Dans un triangle rectangle, le centre du cercle circonscrit est <b>exactement sur un côté</b> : au milieu de l’hypoténuse." : "Dans un triangle rectangle, les deux côtés de l’angle droit sont des hauteurs, et ils se coupent au sommet de l’angle droit : l’orthocentre est <b>sur un sommet</b>.")
      : (p === 0 ? "Dans un triangle obtusangle, le centre du cercle circonscrit est <b>à l’extérieur</b>, de l’autre côté du plus grand côté." : "Dans un triangle obtusangle, deux hauteurs tombent sur le prolongement des côtés et se coupent <b>à l’extérieur</b> du triangle."),
    hip_q: h => `L’hypoténuse d’un triangle rectangle mesure ${h} cm. Combien mesure le rayon de son cercle circonscrit, en cm ?`,
    hip_s: (h, r) => `Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l’hypoténuse, et le cercle passe par ses deux extrémités : le rayon est la moitié de l’hypoténuse. ${h} : 2 = <b>${r}</b> cm.`,
    bar_q: m => `Une médiane d’un triangle mesure ${m} cm. Combien de centimètres y a-t-il entre le sommet et le centre de gravité ?`,
    bar_s: (m, p, r) => `Le centre de gravité partage la médiane en deux morceaux, et celui qui va jusqu’au sommet mesure le double de l’autre : la médiane a 3 parts égales, ${m} : 3 = ${p} cm chacune. Du sommet au centre de gravité, il y a 2 parts : 2 × ${p} = <b>${r}</b> cm.`,
  },
  tr_not_s: [
    "Les médiatrices se coupent au <b>centre du cercle circonscrit</b>, qui est à la même distance des trois sommets.",
    "Les bissectrices se coupent au <b>centre du cercle inscrit</b>, qui est à la même distance des trois côtés.",
    "Les médianes se coupent au <b>centre de gravité</b> du triangle.",
    "Les hauteurs se coupent à l’<b>orthocentre</b>, qui est à l’extérieur du triangle si celui-ci est obtusangle.",
  ],
  // [propriétés, noms qui conviennent (indices de cu_opts), raisonnement] — classification inclusive
  cu_props: [
    ["Il a quatre côtés égaux et quatre angles droits.", [0, 1, 2, 3, 4], "Deux paires de côtés parallèles → parallélogramme, donc aussi trapèze. Quatre angles droits → rectangle. Quatre côtés égaux → losange. Les deux à la fois → carré"],
    ["Ses côtés opposés sont égaux et parallèles et il a quatre angles droits, mais ses quatre côtés ne sont pas tous égaux.", [1, 3, 4], "Deux paires de côtés parallèles → parallélogramme, donc aussi trapèze. Quatre angles droits → rectangle. Comme ses quatre côtés ne sont pas égaux, ce n’est ni un carré ni un losange"],
    ["Il a quatre côtés égaux, mais ses angles ne sont pas droits.", [2, 3, 4], "Quatre côtés égaux → losange, et un losange est un parallélogramme, donc aussi un trapèze. Comme il n’a pas d’angle droit, ce n’est ni un carré ni un rectangle"],
    ["Ses côtés opposés sont parallèles et égaux, mais ses angles ne sont pas droits et ses quatre côtés ne sont pas tous égaux.", [3, 4], "Deux paires de côtés parallèles → parallélogramme, donc aussi trapèze. Sans angle droit et sans quatre côtés égaux, ce n’est ni un rectangle, ni un losange, ni un carré"],
    ["Il a une seule paire de côtés parallèles.", [4], "Une seule paire de côtés parallèles → trapèze (mais pas parallélogramme)"],
    ["Il n’a aucune paire de côtés parallèles.", [5], "Aucune paire de côtés parallèles → quadrilatère sans côtés parallèles (ni parallélogramme ni trapèze)"],
  ],
  cu_q: p => `Quels noms conviennent à ce quadrilatère ? Coche tous ceux qui conviennent.<br><i>${p}</i>`,
  cu_opts: ["Carré", "Rectangle", "Losange", "Parallélogramme", "Trapèze", "Quadrilatère sans côtés parallèles"],
  cu_s: (why, names) => `${why}. ${names.length > 1 ? `On peut l’appeler <b>${names.slice(0, -1).join("</b>, <b>")}</b> et <b>${names[names.length - 1]}</b> (le nom le plus précis est « ${names[0]} »).` : `C’est un <b>${names[0]}</b>.`}`,
  cu_ang_q: a => `Un angle d’un parallélogramme mesure <b>${a}°</b>. Combien mesure un angle consécutif (celui d’à côté), en degrés ?`,
  cu_ang_s: (a, r) => `Dans un parallélogramme, la somme de deux angles consécutifs est 180° : 180° − ${a}° = <b>${r}°</b> (et les angles opposés sont égaux).`,
  ci_rd_q: (r, toD) => toD ? `Un cercle a un rayon de ${r} cm. Combien mesure son diamètre, en cm ?` : `Un cercle a un diamètre de ${r} cm. Combien mesure son rayon, en cm ?`,
  ci_rd_s: (v, r, toD) => toD ? `Le diamètre est le double du rayon : 2 × ${v} = <b>${r}</b> cm.` : `Le rayon est la moitié du diamètre, donc ${v} : 2 = <b>${r}</b> cm.`,
  ci_pos_q: (r, d) => `Un cercle a un rayon de ${r} cm. Un point est à ${d} cm du centre. Où se trouve ce point ?`,
  ci_pos: ["À l’intérieur du disque", "Sur le cercle", "À l’extérieur du disque"],
  ci_pos_s: (r, d, k) => `Je compare la distance au centre (${d}) et le rayon (${r}) : ${["elle est plus petite, donc le point est <b>à l’intérieur</b>", "elle est égale, donc le point est <b>sur le cercle</b>", "elle est plus grande, donc le point est <b>à l’extérieur</b>"][k]}.`,
  ci_rec_q: (r, d) => `Une droite est à ${d} cm du centre d’un cercle de ${r} cm de rayon. Quelle est la position de la droite par rapport au cercle ?`,
  ci_rec: ["Sécante (elle le coupe en deux points)", "Tangente (elle le touche en un point)", "Extérieure (elle ne le touche pas)"],
  ci_rec_s: (r, d, k) => `Si la distance est plus petite que le rayon, la droite est sécante ; si elle est égale, tangente ; si elle est plus grande, extérieure. Ici : <b>${["sécante", "tangente", "extérieure"][k]}</b>.`,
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
