/* WikiAula — textes de gen/mat7u11.js (5e · Unité 11 : fonctions et graphiques), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « × » pour multiplier (le générateur écrit « · » dans les calculs de m7.fn.imagen, m7.fn.tabla et
   m7.fn.pertenece : ces textes le remplacent par « × ») ; coordonnées avec « ; » : P(2 ; −3).
   Heures sur 24 heures (« 15 h »), comme l’axe dessiné par le générateur.
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const X = s => String(s).replace(/·/g, "×");
const PC = s => String(s).replace(/, /g, " ; ");          // (2, −3) → (2 ; −3)
const T = {
  fn_coord_q: "Quelles sont les coordonnées du point P ?",
  fn_coord_f: ["x", "y"],
  fn_coord_s: (x, y) => `D’abord l’abscisse (horizontale), puis l’ordonnée (verticale) : P<b>(${x} ; ${y})</b>.`,
  fn_cuad_q: p => `Où se trouve le point <b>${PC(p)}</b> ?`,
  fn_cuads: ["Premier quadrant", "Deuxième quadrant", "Troisième quadrant", "Quatrième quadrant", "Sur un axe"],
  fn_cuad_s: (x, y, k) => k === 4 ? `L’une de ses coordonnées est 0 : il est <b>sur un axe</b> (${x === 0 ? "l’axe des ordonnées, l’axe vertical" : "l’axe des abscisses, l’axe horizontal"}).`
    : `L’abscisse est ${x > 0 ? "positive (à droite)" : "négative (à gauche)"} et l’ordonnée ${y > 0 ? "positive (en haut)" : "négative (en bas)"} : signes ${["(+ ; +)", "(− ; +)", "(− ; −)", "(+ ; −)"][k]}, <b>${["premier", "deuxième", "troisième", "quatrième"][k]} quadrant</b>.`,
  fn_img_q: (f, k) => `On donne la fonction <b>y = ${f}</b>. Calcule la valeur de y quand <b>x = ${k}</b>.`,
  fn_img_s: (e, r) => `Je remplace x dans la formule : y = ${X(e)} = <b>${r}</b>.`,
  fn_tabla_q: (f, tbl) => `Complète le tableau de valeurs de la fonction <b>y = ${f}</b> :${tbl}`,
  fn_form_q: tbl => `Quelle formule correspond à ce tableau de valeurs ?${tbl}`,
  // Comme dans la leçon : de combien varie y quand x augmente de 1, et combien vaut y quand x = 0
  fn_form_s: (f, a, b, ax, y2) => `Chaque fois que x augmente de 1, y ${a.startsWith("−") ? "diminue de " + a.slice(1) : "augmente de " + a} : la formule contient ${ax}. Quand x = 0, y = ${b} : ${b === "0" ? "on n’ajoute ni ne soustrait rien" : b.startsWith("−") ? "on soustrait " + b.slice(1) : "on ajoute " + b}. Formule : <b>y = ${f}</b>. Je vérifie avec x = 2 : ${a} × 2 ${b.startsWith("−") ? "− " + b.slice(1) : "+ " + b} = ${y2} ✓`,
  fn_graf_q: k => `En lisant le graphique, combien vaut y quand <b>x = ${k}</b> ?`,
  fn_graf_s: (k, v, r) => v === 0 ? `En x = ${k}, la droite coupe exactement l’axe horizontal : <b>y = 0</b>.` : `Je ${v > 0 ? "monte" : "descends"} depuis x = ${k} jusqu’à la droite et je lis la hauteur : <b>y = ${r}</b>.`,
  // [relation, est-ce une fonction ?, pourquoi]
  fn_es: [
    ["À chaque personne, on associe son âge.", true, "si tu connais la personne, son âge est unique (personne n’a deux âges à la fois)"],
    ["À chaque nombre, on associe son double.", true, "chaque nombre a un seul double (à 7, on associe 14)"],
    ["À chaque jour de l’année, on associe la température maximale.", true, "chaque jour a une seule température maximale"],
    ["À chaque nombre, on associe son carré.", true, "chaque nombre a un seul carré (à −3, on associe 9 ; peu importe que 3 ait aussi pour carré 9)"],
    ["À chaque élève, on associe sa note au dernier contrôle de mathématiques.", true, "chaque élève a eu une seule note à ce contrôle"],
    ["À chaque nombre, on associe le nombre qui le suit.", true, "chaque nombre a un seul suivant (à 8, on associe 9)"],
    ["À chaque élève de la classe, on associe sa date de naissance.", true, "chaque élève est né à une seule date"],
    ["À chaque nombre positif, on associe les nombres dont le carré est égal à ce nombre (par exemple, à 9, on associe 3 et −3).", false, "à 9, on associe deux nombres, 3 et −3"],
    ["À chaque âge, on associe les personnes qui ont cet âge.", false, "à l’âge de 12 ans correspondent beaucoup de personnes"],
    ["À chaque lettre, on associe les mots qui commencent par cette lettre.", false, "à la lettre « m » correspondent beaucoup de mots (maison, main, musique…)"],
    ["À chaque entier naturel, on associe ses diviseurs.", false, "à 6 correspondent plusieurs diviseurs (1, 2, 3 et 6)"],
    ["À chaque mère, on associe ses enfants.", false, "une mère peut avoir plusieurs enfants"],
  ],
  fn_es_q: s => `Cette relation est-elle une fonction ? (Indice : si tu connais la première donnée, sais-tu exactement laquelle lui correspond ?)<br><i>${s}</i>`,
  fn_es_s: (ok, why) => (ok ? `Oui : ${why}. À chaque valeur correspond <b>une seule</b> valeur, donc <b>c’est une fonction</b>.`
    : `Non : ${why}. Dans une fonction, chaque valeur a <b>une seule</b> image, donc <b>ce n’est pas une fonction</b>.`),
  // m7.fn.describir : la température d’une journée
  fn_temp_ejes: ["heure", "°C"],
  fn_temp: {
    q: [
      "Le graphique montre la température au cours d’une journée. À quelle heure la température maximale a-t-elle été atteinte ? (écris seulement le nombre de l’heure)",
      "Le graphique montre la température au cours d’une journée. Quelle a été la température minimale, en °C ?",
      "Le graphique montre la température au cours d’une journée. Entre quelles heures la température a-t-elle augmenté ?",
      "Le graphique montre la température au cours d’une journée. De combien de degrés la température est-elle montée entre le minimum et le maximum ?",
      h => `Le graphique montre la température au cours d’une journée. Quelle température faisait-il à ${h} h, en °C ?`,
    ],
    f: ["De (h)", "À (h)"],
    s: [
      (h, M) => `Le maximum est le point le plus haut du graphique : ${M} °C. Je descends jusqu’à l’axe horizontal : à <b>${h}</b> h. (Attention : l’heure est la valeur de x ; la température, celle de y.)`,
      (h, m) => `Le minimum est le point le plus bas du graphique, à ${h} h. Je vais horizontalement jusqu’à l’axe vertical : <b>${m}</b> °C.`,
      (a, b, m, M) => `La fonction est croissante là où la courbe monte quand on la lit de gauche à droite : du minimum (${m} °C à ${a} h) jusqu’au maximum (${M} °C à ${b} h). De <b>${a}</b> h à <b>${b}</b> h.`,
      (M, mt, m, r) => `Maximum : ${M} °C. Minimum : ${mt} °C. Variation : ${M} − ${m < 0 ? "(" + mt + ")" : mt}${m < 0 ? ` = ${M} + ${-m}` : ""} = <b>${r}</b> degrés.`,
      (h, t) => `Je cherche ${h} h sur l’axe horizontal et je monte (ou je descends) jusqu’à la courbe : <b>${t}</b> °C.`,
    ],
  },
  // m7.fn.pertenece
  fn_pert: {
    q: (x, y, f) => `Le point <b>(${x} ; ${y})</b> appartient-il à la représentation graphique de <b>y = ${f}</b> ?`,
    s: (x, e, y0, y, yes) => `Je calcule le y qui correspond à x = ${x} : y = ${X(e)} = ${y0}. ` + (yes ? `C’est bien la deuxième coordonnée du point : <b>oui</b>, il appartient à la représentation graphique.` : `Ce n’est pas ${y} : le point <b>n’appartient pas</b> à la représentation graphique.`),
    unir_q: t => `Dans le graphique de cette situation, relie-t-on les points par une ligne ou les laisse-t-on isolés ?<br><i>${t}</i>`,
    unir_opts: ["On les relie par une ligne", "On laisse des points isolés"],
    // [situation, continue ?, pourquoi]
    sit: [
      ["Le nombre de places de cinéma achetées et le prix payé.", false, "on n’achète que des places entières (1, 2, 3…), il n’y a pas « 2 places et demie »"],
      ["Le nombre de litres d’eau d’une cuve qui se remplit, minute après minute.", true, "l’eau entre sans arrêt ; entre la 2<sup>e</sup> et la 3<sup>e</sup> minute, il y a aussi de l’eau, à chaque instant"],
      ["Le nombre d’élèves de chaque classe et le nombre de tables nécessaires.", false, "les élèves et les tables se comptent avec des nombres entiers"],
      ["La température d’une pièce au cours de la journée.", true, "la température change sans sauts et existe à chaque instant, même à 10 h 15"],
      ["La masse de fruits en vrac achetée et le prix payé.", true, "on peut acheter 1,5 kg ou 2,3 kg, et chaque quantité intermédiaire a son prix"],
      ["Le nombre de stylos achetés et le prix payé.", false, "on ne vend pas de morceaux de stylo"],
      ["La hauteur d’une plante au cours d’un mois.", true, "la plante grandit peu à peu, sans sauts, et chaque instant a sa hauteur"],
      ["Le nombre de frères et sœurs et le nombre de cadeaux achetés à Noël.", false, "les frères et sœurs et les cadeaux se comptent avec des nombres entiers"],
      ["La distance parcourue par un train au cours d’un voyage.", true, "le train passe par toutes les distances intermédiaires, à chaque instant"],
    ],
    unir_s: (cont, why) => cont ? `On les relie : ${why}. La grandeur varie sans sauts, donc <b>on relie les points par une ligne</b>.` : `Points isolés : ${why}. Entre un point et le suivant, il n’y a pas de valeurs qui aient un sens, donc <b>on laisse les points isolés</b>.`,
  },
  fn_int_q: [
    t => `Ce graphique montre la distance entre Léo et sa maison pendant une promenade. Pendant combien de minutes s’est-il arrêté en tout ?`,
    t => `Ce graphique montre la distance entre Léo et sa maison pendant une promenade. Quelle distance maximale de sa maison a-t-il atteinte, en mètres ?`,
    t => `Ce graphique montre la distance entre Léo et sa maison pendant une promenade. À quelle distance de sa maison était-il à la minute ${t}, en mètres ?`,
  ],
  fn_int_s: [
    (p, st) => st.length ? `Les segments horizontaux sont les moments où la distance ne change pas : Léo est arrêté. ${st.length === 1 ? "Il y en a un" : "Il y en a " + st.length} : ${st.map(([a, b]) => `de la minute ${a} à la minute ${b} (${b - a} min)`).join(" et ")}. En tout, <b>${p}</b> minutes.`
      : `Il n’y a aucun segment horizontal : Léo ne s’est jamais arrêté (<b>0</b> minute).`,
    (m) => `Le point le plus haut du graphique indique la distance maximale : <b>${m}</b> m.`,
    (t, d) => `Je monte depuis la minute ${t} jusqu’au graphique : <b>${d}</b> m.`,
  ],
  fn_ejes: ["minutes", "mètres"],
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
