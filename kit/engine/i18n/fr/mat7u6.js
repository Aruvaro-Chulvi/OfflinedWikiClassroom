/* WikiAula — textes de gen/mat7u6.js (5e · Unité 6 : proportionnalité et pourcentages), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier (le générateur écrit « · » dans
   quelques produits de m7.pr.cuarto et m7.pr.esprop : ces textes le remplacent par « × »).
   Données de France : TVA 20 % (taux normal), 10 % (restauration), 5,5 % (livres) dans m7.pc.iva ; le générateur
   ne sort pas 100 € ni 300 € HT, les montants de la leçon (300 € HT → 360 € TTC ; facture de 120 € TTC → 100 € HT).
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const X = s => String(s).replace(/·/g, "×");
const T = {
  pr_razon_q: (a, A, b, B, L) => `Dans ${L}, il y a ${a} ${A} et ${b} ${B}. Quel est le rapport entre le nombre de ${A} et le nombre de ${B} ? (Écris-le sous forme de fraction irréductible.)`,
  pr_razon_s: (a, b, r, irred) => irred ? `Rapport = ${a} : ${b} = <b>${r}</b> (la fraction est déjà irréductible).` : `Rapport = ${a} : ${b} = ${a}/${b} = <b>${r}</b>.`,
  pr_pares: [["filles", "garçons", "une classe"], ["chats", "chiens", "un refuge pour animaux"], ["livres", "magazines", "une étagère"], ["pommes", "poires", "une corbeille de fruits"], ["tee-shirts rouges", "tee-shirts bleus", "un tiroir"]],
  pr_cuarto_q: e => `Trouve la valeur de x dans cette proportion : <b>${e}</b>`,
  pr_cuarto_s: (cross, r) => `Dans une proportion, les produits en croix sont égaux : ${X(cross)} = <b>${r}</b>.`,
  pr_esprop_q: (a, b) => `Les rapports <b>${a}</b> et <b>${b}</b> forment-ils une proportion ?`,
  pr_esprop_s: (p1, p2, ok) => `Produits en croix : ${X(p1)} et ${X(p2)}. ${ok ? "Ils sont égaux : les rapports forment <b>bien</b> une proportion." : "Ils sont différents : les rapports <b>ne forment pas</b> de proportion."}`,
  // Chaque histoire avec des données vraisemblables : a et b = valeurs de la première grandeur ([min, max]),
  // unit = ce qui correspond à une unité (choisi dans la liste), eur = montant en euros
  pr_dir: [
    { q: (a, A, b) => `${a} kg d’oranges coûtent ${A} €. Combien coûtent ${b} kg, en euros ?`, u: "€", a: [2, 6], b: [2, 10], unit: [0.9, 1.2, 1.5, 1.8, 2, 2.5], eur: true, per: "€ le kilo", d: "kg" },
    { q: (a, A, b) => `Une voiture parcourt ${A} km avec ${a} litres d’essence. Combien de kilomètres parcourt-elle avec ${b} litres ?`, u: "km", a: [5, 40], b: [5, 50], unit: [12, 14, 15, 16, 18, 20], per: "km par litre", d: "litres" },
    { q: (a, A, b) => `Pour ${a} personnes, il faut ${A} g de riz. Combien de grammes faut-il pour ${b} personnes ?`, u: "g", a: [2, 8], b: [2, 12], unit: [60, 70, 75, 80, 90, 100], per: "g par personne", d: "personnes" },
    { q: (a, A, b) => `Une imprimante imprime ${A} pages en ${a} minutes. Combien de pages imprime-t-elle en ${b} minutes ?`, u: "pages", a: [2, 8], b: [2, 15], unit: [10, 12, 15, 20, 24, 30], per: "pages par minute", d: "minutes" },
    { q: (a, A, b) => `${a} cahiers identiques coûtent ${A} €. Combien coûtent ${b} cahiers, en euros ?`, u: "€", a: [2, 6], b: [3, 12], unit: [1.2, 1.5, 1.8, 2, 2.5, 3], eur: true, per: "€ le cahier", d: "cahiers" },
    { q: (a, A, b) => `Un robinet verse ${A} litres d’eau en ${a} minutes. Combien de litres verse-t-il en ${b} minutes ?`, u: "L", a: [2, 6], b: [3, 20], unit: [6, 8, 10, 12, 15], per: "L par minute", d: "minutes" },
    { q: (a, A, b) => `Pour ${a} heures de travail, Manon gagne ${A} €. Combien gagne-t-elle pour ${b} heures, en euros ?`, u: "€", a: [2, 8], b: [3, 40], unit: [9, 10, 12, 15, 18, 20], eur: true, per: "€ de l’heure", d: "heures" },
  ],
  pr_dir_s: (a, A, b, r) => `Ce sont des grandeurs proportionnelles (deux fois plus de l’une, deux fois plus de l’autre). Passage par l’unité, ${A} : ${a} = ${r.unit} ${r.per} ; pour ${b} ${r.d}, ${r.unit} × ${b} = <b>${r.v}</b>.`,
  pr_inv: [
    { q: (a, A, b) => `${a} peintres mettent ${A} jours pour peindre un immeuble. Combien de jours mettraient ${b} peintres ?` },
    { q: (a, A, b) => `Avec ${a} robinets identiques, une cuve se remplit en ${A} heures. Combien d’heures faudrait-il avec ${b} robinets ?` },
    { q: (a, A, b) => `À ${a} km/h, un trajet dure ${A} heures. Combien d’heures durerait-il à ${b} km/h ?` },
    { q: (a, A, b) => `Avec les provisions d’un refuge, ${a} personnes ont de quoi manger pendant ${A} jours. Pendant combien de jours ${b} personnes auraient-elles de quoi manger ?` },
  ],
  pr_inv_s: (a, A, b, p, r) => `Ce sont des grandeurs inversement proportionnelles (deux fois plus de l’une, deux fois moins de l’autre) : le produit reste le même, ${a} × ${A} = ${p}. Donc ${p} : ${b} = <b>${r}</b>.`,
  pr_tabla_q: (inv, t) => `${inv ? "Les grandeurs A et B sont inversement proportionnelles." : "Les grandeurs A et B sont proportionnelles."} Complète le tableau :${t}`,
  pr_tabla_s: (inv, x0, y0, p, k, xh, yh) => inv ? `Le produit A × B reste le même ; il vaut ${x0} × ${y0} = ${p}. La case vide vaut ${p} ${window.WA.H.div} ${xh} = <b>${yh}</b>.` : `Le quotient B ${window.WA.H.div} A reste le même (c’est le coefficient de proportionnalité) ; il vaut ${y0} ${window.WA.H.div} ${x0} = ${k}. La case vide vaut ${xh} × ${k} = <b>${yh}</b>.`,
  pr_tipo_q: s => `Quelle relation y a-t-il entre ces grandeurs ?<br><i>${s}</i>`,
  pr_tipos: ["Proportionnelles", "Inversement proportionnelles", "Non proportionnelles"],
  pr_tipo_items: [
    ["Le nombre de billets achetés et le prix total", 0], ["La masse de pain achetée et son prix", 0], ["La durée et la distance parcourue à vitesse constante", 0],
    ["Le côté d’un carré et son périmètre", 0], ["Le nombre de litres de peinture et l’aire peinte", 0],
    ["Le nombre de peintres et le temps qu’ils mettent pour peindre une maison", 1], ["La vitesse d’une voiture et la durée d’un trajet", 1],
    ["Le nombre de personnes qui se partagent un prix et ce que reçoit chacune", 1], ["Le nombre de litres par minute que verse un robinet et le temps qu’il met pour remplir une baignoire", 1],
    ["L’âge d’une personne et sa taille", 2], ["Le côté d’un carré et son aire", 2], ["La pointure et l’âge", 2], ["La température et l’heure de la journée", 2],
  ],
  pr_tipo_s: [
    "Si l’une double, l’autre double aussi : elles sont <b>proportionnelles</b>.",
    "Si l’une double, l’autre est divisée par deux : elles sont <b>inversement proportionnelles</b>.",
    "Elles sont liées, mais pas de façon proportionnelle (ni le quotient ni le produit ne restent les mêmes) : elles ne sont <b>pas proportionnelles</b>.",
  ],
  pc_q: e => `Calcule : <b>${e}</b>`,
  pc_de_e: (p, c) => `${p} % de ${c}`,
  pc_de_s: (p, c, r) => `${p} % de ${c} = ${c} × ${p} : 100 = <b>${r}</b>.`,
  pc_que_q: (a, b) => `Quel pourcentage de ${b} représente ${a} ?`,
  pc_que_s: (a, b, r) => `Je divise la partie par le total et je multiplie par 100, soit ${a} : ${b} × 100 = <b>${r} %</b>.`,
  pc_tot_q: (p, a) => `${p} % d’une quantité, c’est ${a}. Quelle est cette quantité ?`,
  pc_tot_s: (p, a, r) => `Si ${p} %, c’est ${a}, alors 1 %, c’est ${a} : ${p}, et 100 %, c’est ${a} : ${p} × 100 = <b>${r}</b>.`,
  pc_hint_pct: "Écris seulement le nombre, sans le signe « % »",
  pc_aum_q: (x, p, up) => up ? `Un prix de ${x} € augmente de ${p} %. Quel est le nouveau prix, en euros ?` : `Un article coûte ${x} € et il y a une remise de ${p} %. Combien coûte-t-il maintenant, en euros ?`,
  pc_aum_s: (x, i, r, up) => `${up ? "Augmenter" : "Baisser"} d’un pourcentage, c’est multiplier par le coefficient multiplicateur ${i} : ${x} × ${i} = <b>${r}</b> €.`,
  pc_orig_q: (y, p) => `Après une remise de ${p} %, une veste coûte ${y} €. Combien coûtait-elle avant la remise, en euros ?`,
  pc_orig_s: (y, i, r) => `Prix après la remise = prix initial × ${i}, donc prix initial = ${y} : ${i} = <b>${r}</b> €.`,
  pc_conv_q1: p => `Écris <b>${p} %</b> sous forme de fraction irréductible.`,
  pc_conv_s1: (p, r) => `${p} % = ${p}/100 = <b>${r}</b>.`,
  pc_conv_q2: x => `Écris <b>${x}</b> sous forme de pourcentage.`,
  pc_conv_s2: (x, r) => `Je multiplie par 100 : ${x} × 100 = <b>${r} %</b>.`,
  pc_conv_q3: f => `Écris <b>${f}</b> sous forme de pourcentage.`,
  pc_conv_s3: (n, d, x, r) => `D’une fraction à un pourcentage : on l’écrit sous forme décimale, puis on multiplie par 100. ${n} : ${d} = ${x} ; ${x} × 100 = <b>${r} %</b>.`,
  // taux de TVA de m7.pc.iva : taux normal, restauration, livres
  pc_iva_p: [20, 10, 5.5],
  // montants hors taxes que m7.pc.iva ne sort pas (ceux de la leçon)
  pc_iva_no: [100, 300],
  pc_iva_q: (x, p) => `${p === 10 ? `L’addition d’un repas de groupe au restaurant s’élève à ${x} € hors taxes (HT)` : p === 5.5 ? `Une commande de livres s’élève à ${x} € hors taxes (HT)` : `Un achat dans un magasin de sport s’élève à ${x} € hors taxes (HT)`}. Quel est le prix toutes taxes comprises (TTC), avec une TVA de ${window.WA.H.dec(p)} %, en euros ?`,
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
