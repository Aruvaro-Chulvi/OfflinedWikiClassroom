/* WikiAula — textes de gen/mat3.js (Mathématiques, CE2), en français de France.
   Complet : tous les générateurs m3.* (CE2, et ceux qu’utilisent CM1 et CM2).
   Les blocs du piloto CM2 (m3.simetria, m3.circulo) et du CM1 (m3.fraccomp, m3.graficos, m3.propmult, m3.tiempo)
   sont conservés tels quels ; le reste a été ajouté pour le CE2 (mat3, agent G).
   Typographie : voir i18n/fr/mat5.js. Mise en forme des nombres et des unités à la fin du fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m3 = G.m3 || {};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// Symétrie : compter les axes, le point symétrique sur le quadrillage et la symétrie par rapport à une ligne couchée.
// Classement inclusif français (un carré est aussi un rectangle et un losange, un triangle équilatéral est aussi
// isocèle) : « un rectangle qui n’est pas un carré », comme m5.ejes et la leçon.
// Pour les lettres, le dessin prend la dernière lettre du nom (« la lettre A »).
S.SI = {
  figs: [["un carré", 4, "un axe vertical, un axe horizontal et les deux diagonales", "sq"], ["un rectangle qui n’est pas un carré", 2, "un axe vertical et un axe horizontal ; si tu le plies le long d’une diagonale, les deux moitiés ne coïncident pas", "rect"], ["un triangle équilatéral", 3, "un axe qui part de chaque sommet et va jusqu’au milieu du côté opposé", "eq"], ["un triangle isocèle qui n’est pas équilatéral", 1, "seulement celui qui descend de la pointe jusqu’au milieu du côté différent", "iso"], ["un triangle quelconque", 0, "ses trois côtés sont différents et aucun pliage ne fait coïncider les deux moitiés", "esc"], ["un losange qui n’est pas un carré", 2, "ses deux diagonales", "rombo"], ["ce trapèze", 1, "un axe vertical, au milieu", "trap"], ["la lettre A", 1, "un axe vertical, au milieu", "txt"], ["la lettre H", 2, "un axe vertical et un axe horizontal", "txt"], ["la lettre E", 1, "un axe horizontal, au milieu", "txt"], ["la lettre F", 0, "aucun pliage ne fait coïncider ses deux moitiés", "txt"], ["la lettre T", 1, "un axe vertical, au milieu", "txt"], ["la lettre X", 2, "un axe vertical et un axe horizontal", "txt"], ["la lettre L", 0, "aucun pliage ne fait coïncider ses deux moitiés", "txt"], ["la lettre M", 1, "un axe vertical, au milieu", "txt"]],
  ejes_q: n => `Combien d’axes de symétrie a ${n} ?`,
  ejes_s: (n, a, why) => a ? `${cap(n)} a <b>${a}</b> ${a < 2 ? "axe" : "axes"} de symétrie : ${why}.` : `${cap(n)} n’a <b>aucun</b> axe de symétrie (0) : ${why}.`,
  punto_q: c => `Le point bleu est dans la colonne ${c} et l’axe de symétrie est la ligne rouge. Dans quelle colonne se trouve son symétrique ?`,
  punto_s: (c, e, d, tc) => `Du point à l’axe, il y a ${d === 1 ? `1 carreau (la colonne ${c})` : `${d} carreaux (de la colonne ${c} à la colonne ${e})`}. Son symétrique est à ${d === 1 ? "1 carreau" : `${d} carreaux aussi`} de l’autre côté de l’axe, sur la même ligne : colonne <b>${tc}</b>.`,
  hor_q: "Le dessin est-il symétrique par rapport à la ligne rouge couchée (horizontale) ?",
  hor_o: ["Oui", "Non"],
  hor_s: ["Si tu plies le long de la ligne rouge, la moitié du haut tombe exactement sur celle du bas : <b>oui</b>, il est symétrique.", "Si tu plies le long de la ligne rouge, un carreau n’a pas son symétrique de l’autre côté : <b>non</b>, il n’est pas symétrique."],
};
// Cercle et disque (glossaire : le cercle est la ligne, le disque la surface), rayon et diamètre
Object.assign(S, {
  cc_o: ["Cercle", "Disque"],
  cc_q: ["Comment s’appelle la ligne courbe fermée qui forme le bord d’une roue ?", "Comment s’appelle la surface plane qui se trouve à l’intérieur d’un cercle, comme une pièce de monnaie ?"],
  cc_s: ["C’est seulement le bord, une ligne : un <b>cercle</b>.", "C’est la surface à l’intérieur : un <b>disque</b>."],
  diam_q: r => `Un cercle a un rayon de ${r} cm. Combien mesure son diamètre ?`,
  diam_s: (r, d) => `Le diamètre est le double du rayon : 2 × ${r} = <b>${d} cm</b>.`,
  rad_q: d => `Un cercle a un diamètre de ${d} cm. Combien mesure son rayon ?`,
  rad_s: (d, r) => `Le rayon est la moitié du diamètre : ${d} : 2 = <b>${r} cm</b>.`,
});
// ── Ajouté pour le CM1 (mat4, agent G) : m3.fraccomp, m3.graficos, m3.propmult, m3.tiempo ──
const de3 = s => /^[aeiouyéèêâîôh]/i.test(s) ? "d’" + s : "de " + s;
const pl3 = (n, a, b) => n < 2 ? a : b;
const hm3 = (h, m) => window.WA.H.time(h, m);   // 8 h 05 (fr.js)
const HW = ["", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "midi"];
const MW = { 5: "cinq", 10: "dix", 15: "quart", 20: "vingt", 25: "vingt-cinq", 35: "trente-cinq", 40: "quarante", 45: "quarante-cinq", 50: "cinquante", 55: "cinquante-cinq" };
const hw = h => h === 12 ? "midi" : h === 1 ? "une heure" : `${HW[h]} heures`;
// Bonds pour compter le temps en avançant : d’abord les heures entières, puis jusqu’à l’heure pile et ce qui reste
function bonds3(h, m, d) {
  const out = [];
  let H = h, M = m, left = d;
  while (left >= 60) { H++; left -= 60; out.push(`J’ajoute 1 heure : ${hm3(H, M)}.`); }
  if (left && M + left >= 60 && M) { const a = 60 - M; H++; M = 0; left -= a; out.push(`J’ajoute ${a} ${pl3(a, "minute", "minutes")} : ${hm3(H, M)}.`); }
  if (left) { M += left; out.push(`J’ajoute ${left === d ? left : left === 1 ? "la" : `les ${left}`} ${pl3(left, "minute", "minutes")}${left === d ? "" : left === 1 ? " qui reste" : " qui restent"} : ${hm3(H, M)}.`); }
  return out.join(" ");
}
const QUOI = ["Un dessin animé", "L’entraînement", "Le film"];
Object.assign(S, {
  // m3.fraccomp
  fc_q: (a, c, b, d) => `Complète avec > ou &lt; : <b>${a}/${c} ☐ ${b}/${d}</b>`,
  fc_s1: (a, b, c, k) => `Les deux ont le même dénominateur (${c} parts) : la plus grande est celle qui a le plus de parts. <b>${a}/${c} ${k ? "&lt;" : "&gt;"} ${b}/${c}</b>.`,
  fc_s2: (a, c, d, k) => `Elles ont le même numérateur : plus l’unité est partagée en parts nombreuses, plus chaque part est petite. <b>${a}/${c} ${k ? "&lt;" : "&gt;"} ${a}/${d}</b>.`,
  // m3.graficos
  cats: ["chiens", "chats", "poissons", "oiseaux", "lapins"],
  gb_q: c => `Le graphique montre les animaux de compagnie des élèves d’une école. Combien y a-t-il <b>${de3(c)}</b> ? (Regarde l’échelle.)`,
  gb_s: (step, c, v) => v % step ? `Chaque ligne du graphique vaut ${step}. La barre des ${c} arrive juste au milieu entre le ${v - v % step} et le ${v - v % step + step} : c’est <b>${v}</b>.` : `Chaque ligne du graphique vaut ${step}. La barre des ${c} arrive jusqu’au <b>${v}</b>.`,
  gp_q: (c, e) => `Le pictogramme montre les animaux de compagnie des élèves d’une école. Chaque étoile vaut ${e}. Combien y a-t-il <b>${de3(c)}</b> ?`,
  gp_s: (c, n, e, half, r) => `Ligne des ${c} : ${n} ${pl3(n, "étoile entière", "étoiles entières")}, ${half ? `${n} × ${e} = ${n * e}, et une demi-étoile, qui vaut la moitié de ${e} : ${e / 2}. En tout, ${n * e} + ${e / 2} = <b>${r}</b>` : `${n} × ${e} = <b>${r}</b>`}.`,
  gd_q: (a, b) => `Le graphique montre les animaux de compagnie des élèves d’une école. Combien y a-t-il ${de3(a)} de plus que ${de3(b)} ?`,
  gd_s: (a, b, r) => `${a} − ${b} = <b>${r}</b>.`,
  gt_q: "Le graphique montre les animaux de compagnie des élèves d’une école. Combien d’animaux y a-t-il en tout ?",
  gt_s: (sum, r) => `${sum} = <b>${r}</b>.`,
  // m3.propmult
  facil_q: e => `Calcule de la façon la plus simple : <b>${e}</b>.`,
  facil_s: (p, q, pq, m, r) => `Je cherche la paire amie, qui donne un nombre rond : ${p} × ${q} = ${pq}. Ensuite, ${pq} × ${m} = <b>${r}</b>. (L’ordre et la façon de regrouper les facteurs ne changent pas le résultat.)`,
  partir_q: (m, n) => `Calcule <b>${m} × ${n}</b> en décomposant ${n} en 10 + ${n - 10}.`,
  partir_s: (m, c, a, b, r) => `Je décompose ${10 + c} en 10 + ${c}. ${m} × 10 = ${a} et ${m} × ${c} = ${b}. J’additionne : ${a} + ${b} = <b>${r}</b>.`,
  hueco_q: e => `Quel nombre faut-il écrire dans la case vide ? <b>${e}</b>`,
  pm_dist_s: (m, c) => `Distributivité : je décompose ${10 + c} en 10 + ${c}, je multiplie chaque partie par ${m} et j’additionne : ${m} × ${10 + c} = ${m} × 10 + ${m} × ${c}. La case vide vaut <b>${c}</b>.`,
  pm_s: ["Commutativité : on peut changer l’ordre des facteurs, le produit ne change pas.", "Associativité : on peut regrouper les facteurs comme on veut, le produit ne change pas.", "Distributivité : multiplier par une somme, c’est multiplier chaque terme et additionner les résultats.", "Multiplier par 1 ne change pas le nombre. La case vide vaut <b>1</b>.", "Tout nombre multiplié par 0 donne <b>0</b>."],
  // m3.tiempo (en France, on écrit 8 h 05 et on compte sur 24 heures)
  minSolo: true,   // si ça dure moins d’une heure, seulement la case des minutes (pas de « Heures : 0 »)
  hora_q: "Quelle heure indique l’horloge ? Écris les heures et les minutes.",
  hm_f: ["Heures", "Minutes"],
  hora_s: (h, m) => {
    if (!m) return `La grande aiguille est sur le 12 : c’est l’heure pile, 0 minute. La petite aiguille est sur le ${h}. Il est <b>${hm3(h, m)}</b>.`;
    const n = Math.floor(m / 5), r = m % 5, base = n ? `est sur le ${n} : ${n} × 5 = ${n * 5} minutes` : "vient de passer le 12";
    const grande = r ? `La grande aiguille ${n ? `a dépassé le ${n} (${n} × 5 = ${n * 5} minutes)` : "a dépassé le 12"} de ${r === 1 ? "1 petit trait" : `${r} petits traits`} : ${n * 5} + ${r} = ${m} ${pl3(m, "minute", "minutes")}.` : `La grande aiguille ${base}.`;
    return `${grande} La petite aiguille a dépassé le ${h}. Il est <b>${hm3(h, m)}</b>.`;
  },
  // dire l’heure : « trois heures et quart », « cinq heures moins dix » (avec m > 30, diceY donne un distracteur faux : « trois heures et quarante »)
  diceY: (h, m) => m === 15 ? `${hw(h)} et quart` : m === 30 ? `${hw(h)} et ${h === 12 ? "demi" : "demie"}` : m < 30 ? `${hw(h)} ${MW[m]}` : `${hw(h)} et ${MW[m]}`,
  diceMenos: (h, m) => m === 15 ? `${hw(h)} moins le quart` : `${hw(h)} moins ${MW[m]}`,
  dice: (h, m) => m <= 30 ? S.diceY(h, m) : S.diceMenos(h % 12 + 1, 60 - m),
  dice_q: t => `Comment dit-on l’heure <b>${String(t).replace(":", " h ")}</b> à l’oral ?`,
  dice_s: (h, m, good) => m <= 30
    ? `Les ${m} minutes sont dans la moitié droite de l’horloge : on dit l’heure, puis les minutes passées. On dit <b>${good}</b>.`
    : `Les ${m} minutes sont dans la moitié gauche : on dit « moins » et les minutes qui manquent jusqu’à l’heure suivante, ${hw(h % 12 + 1)} : 60 − ${m} = ${60 - m}. On dit <b>${good}</b>.`,
  h24_q: (h, m) => `Il est ${hm3(h, m)} ${h <= 6 ? "de l’après-midi" : "du soir"}. Comment écrit-on cette heure en comptant sur 24 heures ?`,
  h24_s: (h, m) => `À partir de 1 heure de l’après-midi, on ajoute 12 : ${h} + 12 = ${h + 12}. On écrit <b>${hm3(h + 12, m)}</b>.`,
  // ce qui dure : 0 peu (un dessin animé), 1 un moment (l’entraînement), 2 longtemps (le film)
  dur_q: (h, m, d, c) => `${QUOI[c ?? 2]} commence à ${hm3(h, m)} et dure ${d >= 60 ? `${Math.floor(d / 60)} h${d % 60 ? ` ${d % 60} min` : ""}` : `${d} minutes`}. À quelle heure se termine-t-il ?`,
  dur_s: (h, m, d, H2, M2) => `Je compte en avançant par bonds (60 minutes = 1 heure). ${bonds3(h, m, d)} Il se termine à <b>${hm3(H2, M2)}</b>.`,
  cuanto_q: (h, m, H2, M2, c) => `${QUOI[c]} commence à ${hm3(h, m)} et se termine à ${hm3(H2, M2)}. Combien de temps dure-t-il ?`,
  cuanto_s: (h, m, H2, M2, d) => `Je compte en avançant à partir de ${hm3(h, m)} jusqu’à ${hm3(H2, M2)}. ${bonds3(h, m, d)} En tout, <b>${d >= 60 ? `${Math.floor(d / 60)} h${d % 60 ? ` ${d % 60} min` : ""}` : `${d} min`}</b>.`,
});
// ═════ Ajouté pour le CE2 (mat3, agent G) : tous les autres générateurs de m3 ═════
const WH3 = () => window.WA.H;
// « de » élidé : d’œufs, d’Alice ; de bonbons
const dv3 = s => /^[aeiouyéèêâîôœh]/i.test(s) ? "d’" + s : "de " + s;
// à + article : au parc, à la piscine, à l’école
const a3 = s => s.startsWith("le ") ? "au " + s.slice(3) : s.startsWith("les ") ? "aux " + s.slice(4) : "à " + s;
// la date d’un jour : le 1er, le 15
const jj = d => d === 1 ? "1<sup>er</sup>" : String(d);
// virgule finale → « et » : 3 cm, 4 cm et 5 cm
const et3 = s => s.replace(/, (?=[^,]*$)/, " et ");
const ORDF = ["premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième", "onzième", "douzième",
  "treizième", "quatorzième", "quinzième", "seizième", "dix-septième", "dix-huitième", "dix-neuvième", "vingtième"];
const CARDF = { 11: "onze", 12: "douze", 13: "treize", 14: "quatorze", 15: "quinze", 16: "seize", 17: "dix-sept", 18: "dix-huit", 19: "dix-neuf", 20: "vingt" };
const NUMF = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
const DENF = ["", "", "demi", "tiers", "quart", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième"];
const COLF = ["Unités", "Dizaines", "Centaines", "Unités de mille", "Dizaines de mille"];
// les 2/3 de… ; 1/3 de…
const lesf = (n, d) => n === 1 ? `1/${d}` : `les ${n}/${d}`;
const nb3 = (n, a, b) => `${n} ${n < 2 ? a : b}`;
Object.assign(S, {
  // prénoms (14, dans cet ordre : le générateur sait par la position qui est une fille : 0, 2, 4, 6, 8, 10 et 12)
  nombres: ["Lucie", "Hugo", "Sarah", "Léo", "Nora", "Mathis", "Alice", "Omar", "Ilona", "Baptiste", "Aya", "Isaac", "Mei", "Sacha"],
  // rangs du tableau de numération (m3.decmillar : « le chiffre 4 est au rang des centaines »)
  pos: ["des unités", "des dizaines", "des centaines", "des unités de mille", "des dizaines de mille"],
  um_q: n => `Combien d’unités de mille, de centaines, de dizaines et d’unités y a-t-il dans <b>${n}</b> ?`,
  um_f: ["UM", "C", "D", "U"],
  um_s: (n, d) => `${n} = ${d[0]} UM + ${d[1]} C + ${d[2]} D + ${d[3]} U = ${d[0] * 1000} + ${d[1] * 100} + ${d[2] * 10} + ${d[3]}.`,
  cuantasd_q: n => `Combien y a-t-il de <b>dizaines</b> en tout dans ${n} ? (Toutes les dizaines, pas seulement le chiffre des dizaines.)`,
  cuantasd_s: (n, a, b, c, r) => `${n}, c’est ${nb3(a, "millier", "milliers")}, ${nb3(b, "centaine", "centaines")} et ${nb3(c, "dizaine", "dizaines")}. ${a === 1 ? "1 millier, c’est" : `${a} milliers, c’est`} ${a * 100} dizaines et ${b < 2 ? `${b} centaine, c’est` : `${b} centaines, c’est`} ${b * 10} : ${a * 100} + ${b * 10} + ${c} = <b>${r}</b> dizaines (${r} barres de dix). Au rang des dizaines, il n’y a que le chiffre ${c}.`,
  cuantasc_q: n => `Combien y a-t-il de <b>centaines</b> en tout dans ${n} ? (Toutes les centaines, pas seulement le chiffre des centaines.)`,
  cuantasc_s: (n, a, b, r) => `${n}, c’est ${nb3(a, "millier", "milliers")} et ${nb3(b, "centaine", "centaines")}. ${a === 1 ? "1 millier, c’est" : `${a} milliers, c’est`} ${a * 10} centaines : ${a * 10} + ${b} = <b>${r}</b> centaines (${r} plaques de cent). Au rang des centaines, il n’y a que le chiffre ${b}.`,
  desc_q: p => `Quel nombre est égal à <b>${p}</b> ?`,
  desc_s: (p, n) => `On additionne : ${p} = <b>${n}</b>.`,
  valor_q: (n, d) => `Dans le nombre <b>${n}</b>, combien vaut le chiffre <b>${d}</b> ?`,
  valor_s: (d, pos, v) => `Le chiffre ${d} est au rang ${pos}, donc il vaut <b>${v}</b>.`,
  letras_q: w => `Écris en chiffres : <b>${w}</b>.`,
  letras2_q: n => `Comment s’écrit en lettres le nombre <b>${n}</b> ?`,
  letras_s: (w, n) => `<b>${n}</b> s’écrit <b>${w}</b>.`,
  comp_q: (a, b) => `Complète avec > ou &lt; : <b>${a} ☐ ${b}</b>`,
  comp_s: (st, a, b, k) => `${st} Donc <b>${a} ${k ? "&lt;" : "&gt;"} ${b}</b>.`,
  comp_len: (a, la, b, lb) => `${a} a ${la === 5 ? "cinq" : "quatre"} chiffres et ${b} en a ${lb === 5 ? "cinq" : "quatre"} : celui qui a le plus de chiffres est le plus grand.`,
  comp_eq: (p, x) => `${["U", "D", "C", "UM", "DM"][p]} : ${x} et ${x}, c’est pareil.`,
  comp_dif: (p, x, y) => `${["U", "D", "C", "UM", "DM"][p]} : ${x} et ${y}, c’est différent ! ${x} ${x > y ? "&gt;" : "&lt;"} ${y}.`,
  ordenar_q: s => `Range dans l’ordre <b>croissant</b> (du plus petit au plus grand) : ${s}`,
  ordenar_s: (s1, s2, s3, r) => `Je compare les nombres deux par deux, en commençant par la gauche.<br>${s1}<br>${s2}<br>${s3}<br>Ordre : <b>${r}</b>.`,
  mayor_q: s => `Quel est le <b>plus grand</b> nombre ? ${s}`,
  menor_q: s => `Quel est le <b>plus petit</b> nombre ? ${s}`,
  orden_s: (s, r) => `Dans l’ordre : ${s}. La réponse est <b>${r}</b>.`,
  redp: ["à la dizaine", "à la centaine", "au millier"],
  red_q: (n, p) => `Arrondis <b>${n}</b> ${p}.`,
  // p : rang auquel on arrondit (1 dizaines…) ; nine : le chiffre de ce rang est un 9 et il passe à 10
  red_s: (p, look, up, nine, r) => {
    const cas = ["unités", "dizaines", "centaines", "milliers", "dizaines de mille"], uno = ["", "dizaine", "centaine", "millier", "dizaine de mille"];
    return `On arrondit ${S.redp[p - 1]}, donc on regarde le chiffre voisin, celui des ${cas[p - 1]} (juste à droite) : c’est ${look}. ` +
      (up ? `Comme il vaut 5 ou plus, on monte : le chiffre des ${cas[p]} augmente de 1${nine ? `. C’était un 9 : il passe à 10, et 10 ${cas[p]}, c’est 1 ${uno[p + 1]} de plus ! C’est pour cela que le chiffre à sa gauche change aussi` : ""}` : `Comme il est plus petit que 5, on reste : le chiffre des ${cas[p]} ne change pas`) +
      `, et tout ce qui est à sa droite devient des zéros : <b>${r}</b>.`;
  },
  ord: ORDF,
  ord_q: n => `Comment se lit <b>${WH3().ord(n)}</b> ?`,
  ord_s: (n, w) => `${WH3().ord(n)} se lit <b>${w}</b>.`,
  ord2_q: w => `Écris en chiffres l’ordinal <b>${w}</b> (seulement le nombre, sans le « ${w === "premier" ? "er" : "e"} »).`,
  ord2_s: (n, w) => `<b>${cap(w)}</b>, c’est la place ${n} : on écrit <b>${WH3().ord(n)}</b>.` + (CARDF[n] ? ` On part du nombre « ${CARDF[n]} » (${n}) et on ajoute « -ième »${/e$/.test(CARDF[n]) ? " (sans le e final)" : n === 19 ? " (le f devient v)" : ""}.` : ""),
  fila_q: (N, t, k, fem) => `Dans une file, il y a ${t} personnes. ${N} est ${fem ? "la" : "le"} ${WH3().ord(k, fem)} en comptant depuis l’avant de la file. Quelle est sa place en comptant depuis l’arrière ?`,
  fila_s: (t, k, r, fem) => `Derrière ${fem ? "elle" : "lui"}, il y a ${t} − ${k} = ${nb3(t - k, "personne", "personnes")}, donc en comptant depuis l’arrière, ${fem ? "elle" : "il"} est à la place ${t - k} + 1 = <b>${r}</b>.`,
  op_q: e => `Calcule <b>${e}</b>.`,
  op_s: (add, r) => `On additionne en colonnes, en commençant par les unités, et on retient 1 quand une colonne dépasse 9. Résultat : <b>${r}</b>.`,
  // addition en colonnes : x ou y valent null si ce nombre n’a plus de chiffre dans cette colonne ; last : dernière colonne (on écrit tout)
  su_col: (p, x, y, carry, s, last) => {
    const col = COLF[p];
    const terms = [x, y].filter(v => v !== null).concat(carry ? [1] : []);
    const cuenta = terms.length > 1 ? `${terms.join(" + ")} = ${s}` : `${s}`;
    if (terms.length === 1 && !carry) return `${col} : il n’y a qu’un ${s}. Je l’écris : <b>${s}</b>.`;
    if (s < 10) return `${col} : ${cuenta}. J’écris <b>${s}</b>.`;
    return last ? `${col} : ${cuenta}. Comme c’est la dernière colonne, j’écris <b>${s}</b>.` : `${col} : ${cuenta}. Je pose <b>${s % 10}</b> et je retiens 1.`;
  },
  suma_s: (st, r) => `On additionne en colonnes, en commençant par les unités. Si une colonne fait 10 ou plus, je pose les unités et je retiens 1 pour la colonne de gauche.<br>${st.join("<br>")}<br>Résultat : <b>${r}</b>.`,
  // soustraction en colonnes par compensation, comme dans la leçon : « je mets un 1 devant et je retiens 1 », qu’on ajoute en bas dans la colonne suivante
  rs_col: (p, top, b0, has, carry, borrow, r, lead) => {
    const col = COLF[p], btm = b0 + carry;
    const bot = carry ? (has ? `en bas, ${b0} + 1 (la retenue) = ${btm}. ` : "en bas, seulement la retenue : 1. ") : "";
    if (!has && !carry) return `${col} : en bas, il n’y a rien. J’écris le <b>${top}</b>.`;
    if (lead) return `${col} : ${bot}${top} − ${btm} = 0 (un 0 à gauche ne s’écrit pas).`;
    if (borrow) return `${col} : ${bot}${top} − ${btm}, c’est impossible : je mets un 1 devant, ${top + 10} − ${btm} = <b>${r}</b>, et je retiens 1.`;
    return `${col} : ${bot}${top} − ${btm} = <b>${r}</b>.`;
  },
  resta_s: (steps, a, b, r) => `On soustrait en colonnes, en commençant par les unités. Quand il y a moins en haut, je mets un 1 devant (j’ajoute 10) et je retiens 1 pour le chiffre du bas de la colonne suivante.<br>${steps.join("<br>")}<br>${a} − ${b} = <b>${r}</b>. Preuve : ${r} + ${b} = ${a}.`,
  est_q: (e, p) => `Cherche un ordre de grandeur de <b>${e}</b> en arrondissant chaque nombre ${p}.`,
  est_s: (a, b, add, e, exact) => `On arrondit : ${a} ${add ? "+" : "−"} ${b} = <b>${e}</b>. (Le résultat exact est ${exact} : ${e === exact ? "l’estimation tombe juste !" : "l’estimation en est proche."})`,
  pb_q: [
    (N, a, b, c) => `Une bibliothèque a ${a} livres. Elle en prête ${b} le lundi et ${c} le mardi. Combien de livres reste-t-il sur les étagères ?`,
    (N, n, p, pay) => `${N} achète ${n} places de cinéma à ${p} € chacune et paie avec ${pay} €. Combien d’euros doit-on lui rendre ?`,
    (a, b) => `Une ferme récolte ${a} kg de pommes de terre la première année, et ${b} kg de plus la deuxième année. Combien de kilos récolte-t-elle en tout sur les deux années ?`,
    (f, m, g) => `Dans un théâtre, il y a ${f} rangées de ${m} fauteuils. Si ${g} fauteuils sont occupés, combien y en a-t-il de libres ?`],
  pb_s: [
    (a, b, c, p, r) => `Après le lundi, il reste ${a} − ${b} = ${p}. Après le mardi, ${p} − ${c} = <b>${r}</b>.`,
    (n, p, t, pay, r) => `Les places coûtent ${n} × ${p} = ${t} €. On lui rend ${pay} − ${t} = <b>${r} €</b>.`,
    (a, b2, r) => `La deuxième année, elle récolte ${b2} kg. Sur les deux années : ${a} + ${b2} = <b>${r} kg</b>.`,
    (f, m, t, g, r) => `En tout, il y a ${f} × ${m} = ${t} fauteuils. Libres : ${t} − ${g} = <b>${r}</b>.`],
  // multiplier par un nombre à un chiffre, colonne par colonne : v = chiffre × b + la retenue
  mu_col: (p, x, b, carry, v, last) => {
    const col = COLF[p];
    const cuenta = carry ? `${x} × ${b} = ${x * b}, plus ${carry} de retenue : ${v}` : `${x} × ${b} = ${v}`;
    if (last) return `${col} : ${cuenta}. Comme il n’y a plus de chiffres, j’écris <b>${v}</b>.`;
    return v >= 10 ? `${col} : ${cuenta}. Je pose <b>${v % 10}</b> et je retiens ${Math.floor(v / 10)}.` : `${col} : ${cuenta}. J’écris <b>${v}</b>.`;
  },
  mult1_s: (st, r) => `On multiplie chaque chiffre, en commençant par les unités. Si on obtient 10 ou plus, je pose les unités et je retiens les dizaines, qu’on ajoute après avoir multiplié le chiffre suivant.<br>${st.join("<br>")}<br>Résultat : <b>${r}</b>.`,
  m10_s: (z, a, r) => `Quand on multiplie par 1${"0".repeat(z)}, chaque chiffre de ${a} se décale ${z === 1 ? "d’un rang" : `de ${z} rangs`} vers la gauche et ${z === 1 ? "la place vide est occupée par un zéro" : `les ${z} places vides sont occupées par des zéros`} : on ${z === 1 ? "écrit un zéro" : `écrit ${z} zéros`} à la fin. <b>${r}</b>.`,
  m10r_s: (d, b, p, nz, a, r) => `${a}, c’est ${d} ${nz === 1 ? "dizaines" : "centaines"}. Je multiplie sans les zéros : ${d} × ${b} = ${p}. J’écris ${nz === 1 ? "le zéro" : "les deux zéros"} de ${a} : <b>${r}</b>.`,
  mult2_s: (a, d, u, pu, pd, r) => `On multiplie d’abord par les unités : ${a} × ${u} = ${pu}. Puis par les dizaines : ${a} × ${d}0 = ${pd}. On additionne les deux produits partiels : <b>${r}</b>.`,
  // [chose, contenant, (genre, sans usage en français), combien dans chaque contenant (des quantités crédibles)]
  paq: [["crayons", "boîtes", 1, [12, 24, 36, 48]], ["œufs", "boîtes", 1, [6, 12]], ["œufs", "plateaux", 1, [30]], ["vignettes", "pochettes", 0, [5, 6, 8, 10]],
    ["bouteilles", "caisses", 1, [6, 12, 24]], ["biscuits", "paquets", 0, [12, 16, 20, 24, 30, 36]], ["livres", "étagères", 1, [15, 20, 25, 30, 35, 40]], ["fauteuils", "rangées", 1, [14, 16, 18, 20, 22, 24]]],
  pmq: (n, cont, per, obj) => `Il y a ${n} ${cont} de ${per} ${obj}. Combien ${dv3(obj)} y a-t-il en tout ?`,
  pms: (n, cont, per, a, b, steps) => `Il y a ${n} groupes égaux (${n} ${cont}) de ${per} : c’est une multiplication. En colonnes, je mets en haut le nombre qui a le plus de chiffres : ${a} × ${b}.<br>${steps}`,
  objs: [["bonbons", 0], ["billes", 1], ["vignettes", 1], ["biscuits", 0], ["autocollants", 0], ["crayons", 0], ["fraises", 1]],
  rep_q: (N, n, obj, k) => `${N} partage ${n} ${obj} entre ${k} amis, en parts égales. Combien ${dv3(obj)} chaque ami reçoit-il ?`,
  rep_s: (n, k, r) => `${n} : ${k} = <b>${r}</b>, car ${k} × ${r} = ${n}.`,
  agr_q: (N, n, obj, k) => `${N} a ${n} ${obj} et les range dans des sachets de ${k}. Combien de sachets peut-on remplir ?`,
  agr_s: (n, k, r) => `On fait des groupes de ${k} : ${n} : ${k} = <b>${r}</b> sachets, car ${k} × ${r} = ${n}.`,
  ex_q: (D, d) => `La division <b>${D} : ${d}</b> est-elle exacte ou avec reste ?`,
  ex_o: ["Exacte", "Avec reste"],
  ex_s: (D, d, q, r) => `${D} = ${d} × ${q} + ${r}. Quotient ${q} et reste ${r} : ${r ? "comme le reste n’est pas 0, c’est une division <b>avec reste</b>" : "comme le reste est 0, elle est <b>exacte</b>"}.`,
  div_q: (D, d) => `Effectue la division <b>${D} : ${d}</b>.`,
  div_f: ["Quotient", "Reste"],
  dv_dos: (a, d, n) => `${a} est plus petit que ${d} : ça ne suffit pas. Je prends deux chiffres : ${n}.`,
  dv_paso: (n, d, q, p, r) => `${n} partagé entre ${d}, cela fait <b>${q}</b> chacun. ${d} × ${q} = ${p}, il reste ${r}.`,
  dv_cero: (n, d) => `${n} partagé entre ${d} : ${n} est plus petit que ${d}, cela fait <b>0</b> chacun. J’écris 0 au quotient et il reste ${n}.`,
  dv_baja: (c, n) => `J’abaisse le ${c} : j’ai ${n}.`,
  div1_s: (st, D, d, q, r) => `On divise chiffre par chiffre, de gauche à droite (division posée avec la potence).<br>${st.join("<br>")}<br>Quotient <b>${q}</b> et reste <b>${r}</b>. Preuve : ${d} × ${q} + ${r} = ${D}.`,
  pr_q: (d, q, r) => `Dans une division, le diviseur est ${d}, le quotient ${q} et le reste ${r}. Quel est le dividende ?`,
  pr_s: (d, q, r, D) => `Dividende = diviseur × quotient + reste = ${d} × ${q} + ${r} = <b>${D}</b>.`,
  pr2_q: (D, d, q, r) => `Quelqu’un dit que dans ${D} : ${d}, le quotient est ${q} et le reste ${r}. Est-ce juste ?`,
  pr2_o: ["Oui", "Non"],
  pr2_s: (d, q, r, t, D, wrong) => `On fait la preuve : ${d} × ${q} + ${r} = ${t}. ${wrong ? `Cela ne donne pas ${D} : <b>non</b>, ce n’est pas juste.` : `Cela donne bien ${D}, et le reste (${r}) est plus petit que le diviseur (${d}) : <b>oui</b>, c’est juste.`}`,
  pr3_s: (d, q, r, D, q2, r2) => `On fait la preuve : ${d} × ${q} + ${r} = ${D}. Cela donne bien ${D}, mais le reste (${r}) n’est pas plus petit que le diviseur (${d}) : ${d} y allait encore une fois ! <b>Non</b>, ce n’est pas juste. La bonne réponse est un quotient de ${q2} et un reste de ${r2}.`,
  globos: ["rouges", "verts", "jaunes"],   // m3.fracdibujo : les ballons de couleur (fg_q, fg_s)
  fd_q: "Quelle fraction de la figure est coloriée ?",
  frac_hint: "Écris la fraction avec une barre, par exemple 3/4.",
  fd_s: (n, d) => `La figure a ${d} parts égales (dénominateur) et ${n === 1 ? "1 est coloriée" : `${n} sont coloriées`} (numérateur) : <b>${n}/${d}</b>.`,
  fd2_q: "Quelle fraction de la figure n’est <b>pas</b> coloriée ?",
  fd2_s: (n, d) => `La figure a ${d} parts égales et ${n === 1 ? "1 est coloriée" : `${n} sont coloriées`}. Il en reste ${d} − ${n} = ${d - n} sans couleur : <b>${d - n}/${d}</b>.`,
  fg_q: (d, n, c) => `Il y a ${d} ballons, et ${n} ${n === 1 ? "est " + c.replace(/s$/, "") : "sont " + c}. Quelle fraction des ballons représentent les ballons ${c} ?`,
  fg_s: (d, n, c) => `Le groupe entier, ce sont les ${d} ballons (dénominateur), et ${n} ${n === 1 ? "est " + c.replace(/s$/, "") : "sont " + c} (numérateur) : <b>${n}/${d}</b>.`,
  // fraction d’une quantité avec une histoire : (numérateur, dénominateur, total)
  fq_ctx: [
    (n, d, N) => `Tu as ${N} vignettes et tu en donnes ${lesf(n, d)}. Combien de vignettes donnes-tu ?`,
    (n, d, N) => `Dans le potager, il y a ${N} fraises mûres et vous en cueillez ${lesf(n, d)}. Combien de fraises cueillez-vous ?`,
    (n, d, N) => `Un livre a ${N} pages et Nora en a déjà lu ${lesf(n, d)}. Combien de pages a-t-elle lues ?`,
    (n, d, N) => `Dans le car, il y a ${N} enfants, et ${lesf(n, d)} d’entre eux ${n === 1 ? "porte" : "portent"} une casquette. Combien d’enfants portent une casquette ?`,
    (n, d, N) => `Un sachet contient ${N} bonbons et tu en donnes ${lesf(n, d)} à tes amis. Combien de bonbons donnes-tu ?`],
  fname: (n, d) => `${NUMF[n]} ${DENF[d]}${n > 1 && d !== 3 ? "s" : ""}`,
  fl_q: w => `Écris en chiffres la fraction <b>${w}</b>.`,
  fl2_q: (n, d) => `Comment se lit la fraction <b>${n}/${d}</b> ?`,
  fl_s: (w, n, d) => `<b>${n}/${d}</b> se lit <b>${w}</b> : le numérateur (${n}) se lit comme un nombre, et le dénominateur (${d}) donne le nom des parts.`,
  fq_q: (n, d, N) => `Combien font <b>${lesf(n, d)} de ${N}</b> ?`,
  fq_s: (N, d, p, n, r) => `D’abord, on divise par le dénominateur : ${N} : ${d} = ${p}. Puis on multiplie par le numérateur : ${p} × ${n} = <b>${r}</b>.`,
  conv_q: (v, a, b) => `Combien de <b>${b}</b> y a-t-il dans <b>${v} ${a}</b> ?`,
  conv_s: (a, f, b, v, r) => `1 ${a} = ${f} ${b}, donc ${v} ${a} = ${v} × ${f} = <b>${r} ${b}</b>.`,
  conv2_s: (a, f, b, v, r) => `1 ${a} = ${f} ${b}, donc ${v} ${b} = ${v} : ${f} = <b>${r} ${a}</b>.`,
  gr_w: ["un demi-kilo", "un quart de kilo", "trois quarts de kilo", "un kilo et demi"],   // 500, 250, 750 et 1 500 g
  gr_q: w => `Combien de grammes font <b>${w}</b> ?`,
  gr_s: (w, r) => `1 kg = 1000 g, donc ${w}, c’est <b>${r} g</b>.`,
  bal_q: (a, b) => `Sur une balance, il y a ${a} g de farine et ${b} g de sucre. Combien de grammes manque-t-il pour arriver à 1 kg ?`,
  bal_s: (a, b, s, r) => `Il y a ${a} + ${b} = ${s} g. Comme 1 kg = 1000 g, il manque 1000 − ${s} = <b>${r} g</b>.`,
  ml_w: ["un demi-litre", "un quart de litre", "un litre et demi", "trois quarts de litre"],   // 500, 250, 1 500 et 750 mL
  ml_q: w => `Combien de millilitres font <b>${w}</b> ?`,
  ml_s: (w, r) => `1 L = 1000 mL, donc ${w}, c’est <b>${r} mL</b>.`,
  vasos_q: (L, b) => `Combien de verres de ${b} mL peut-on remplir avec une carafe de ${L} ${L === 1 ? "litre" : "litres"} ?`,
  vasos_s: (L, ml, b, r) => `${L} L = ${ml} mL. ${ml} : ${b} = <b>${r}</b> verres.`,
  // mesures avec deux unités (2 m 25 cm) et comparer des mesures dans des unités différentes
  mc_q: (a, g, b, p) => `Combien de <b>${p}</b> y a-t-il dans <b>${a} ${g} ${b} ${p}</b> ?`,
  mc_s: (a, g, b, p, f, af, r) => `1 ${g} = ${f} ${p}, donc ${a} ${g} = ${a} × ${f} = ${af} ${p}. Avec les ${b} ${p} : ${af} + ${b} = <b>${r} ${p}</b>.`,
  mc2_q: (v, p, g) => `Écris <b>${v} ${p}</b> en ${g} et ${p}.`,
  mc2_s: (v, p, g, f, a, af, b) => `1 ${g} = ${f} ${p}. Dans ${v} ${p}, il y a ${a} ${g} (${af} ${p}) et il reste ${b} ${p} : <b>${a} ${g} ${b} ${p}</b>.`,
  mc_w: ["la plus grande longueur", "la plus grande masse", "la plus grande contenance"],
  mc_igual: "Elles sont égales",
  mc3_q: (w, a, b) => `Quelle est ${w} : <b>${a}</b> ou <b>${b}</b> ?`,
  mc3_s: (a, g, af, p, v, good) => `Pour comparer, j’écris les deux mesures dans la même unité : ${a} ${g} = ${af} ${p}, et l’autre mesure ${v} ${p}. La plus grande est <b>${good}</b>.`,
  // [objet, prix minimum et maximum en centimes]
  papeleria: [["un cahier", 120, 450], ["un stylo", 50, 250], ["une gomme", 30, 120], ["un crayon à papier", 40, 150], ["une trousse", 300, 900],
    ["un classeur", 150, 400], ["un feutre", 80, 250], ["une règle", 80, 300], ["un taille-crayon", 50, 200], ["un bâton de colle", 100, 300]],
  juguetes: [["Un yoyo", 150, 450], ["Un ballon", 300, 900], ["Un puzzle", 500, 1500], ["Une BD", 300, 900], ["Un cerf-volant", 600, 1600], ["Un livre de contes", 800, 1900], ["Un jeu de cartes", 300, 800]],
  din_q: (x, a, y, b) => `Tu achètes ${x} à ${a} et ${y} à ${b}. Combien paies-tu en tout ?`,
  eur_f: "€",   // case des euros (celle des centimes est « cent »)
  cent: "Centimes",
  din_s: (a, b, s, t) => `On additionne les centimes et les euros séparément (100 centimes = 1 €) : en tout, <b>${t}</b>.`,
  vuelta_q: (t, a, pay) => `${t} coûte ${a} et tu paies avec un billet de ${pay} €. Combien doit-on te rendre ?`,
  vsalto: (x, y, d) => `de ${x} à ${y}, ${d}`,
  vuelta_s: (js, sum, e, c, t) => `Je compte en avançant à partir du prix jusqu’à la somme que je donne, par bonds : ${js.join(" ; ")}. J’additionne les bonds : ${sum}${js.length > 1 ? ` = ${e ? `${e} € et ` : ""}${c} c` : ""}. On te rend <b>${t}</b>.`,
  ang_q: "De quel type est cet angle ?",
  angr_q: h => `Quel angle forment les aiguilles de l’horloge à ${hw(h)} pile ?`,
  angr_s: (h, d, c) => `La grande aiguille est sur le 12 et la petite sur le ${h} : entre les deux, il y a ${d === 1 ? "1 nombre" : `${d} nombres`} du cadran (du côté le plus court). ` + ["Elles sont plus serrées que le coin d’une feuille : <b>aigu</b>.", "Elles forment un coin comme celui d’une feuille (un quart de tour) : <b>droit</b>.", "Elles sont plus ouvertes que le coin d’une feuille : <b>obtus</b>."][c],
  angc_q: big => `Lequel de ces trois angles est le plus <b>${big ? "ouvert" : "fermé"}</b> ?`,
  angc_s: (big, l) => `Ce qui compte, c’est l’écartement des côtés, pas leur longueur ni leur direction. Le plus ${big ? "ouvert" : "fermé"} est l’angle <b>${l}</b>.`,
  ang_o: ["Aigu", "Droit", "Obtus"],
  ang_s: ["Il est plus petit que le coin d’une feuille : <b>aigu</b>.", "Il est comme le coin d’une feuille (le petit carré le marque) : <b>droit</b>.", "Il est plus ouvert que le coin d’une feuille : <b>obtus</b>."],
  rec_q: "Comment sont ces deux droites ?",
  rec_o: ["Parallèles", "Perpendiculaires", "Sécantes (non perpendiculaires)"],
  rec_s: ["Elles ne se coupent jamais, même si on les prolonge : elles sont <b>parallèles</b>.", "Elles se coupent en formant des angles droits : elles sont <b>perpendiculaires</b>.", "Elles se coupent, mais sans former d’angles droits : elles sont <b>sécantes</b>."],
  el_w: ["côtés", "sommets", "angles"],
  el_q: w => `Combien ${w === "angles" ? "d’" : "de "}<b>${w}</b> a ce polygone ?`,
  el_s: (n, w) => `Il a <b>${n}</b> ${w}. Dans un polygone, il y a autant de côtés que de sommets et que d’angles.`,
  // classement inclusif français (un carré est aussi un rectangle et un losange) : on demande le nom le plus précis
  cu_q: "Quel est le nom le plus précis de ce quadrilatère ?",
  cu_o: ["Carré", "Rectangle", "Losange", "Trapèze", "Quadrilatère quelconque"],
  cu_s: ["4 côtés égaux et 4 angles droits (les petits carrés) : c’est un <b>carré</b> (c’est aussi un rectangle et un losange). Même s’il est tourné, c’est toujours un carré.", "4 angles droits (les petits carrés), et les côtés opposés ont la même longueur, mais ils ne sont pas tous égaux : c’est un <b>rectangle</b>.", "4 côtés égaux, mais pas d’angle droit : c’est un <b>losange</b>.", "Une seule paire de côtés parallèles : c’est un <b>trapèze</b>.", "Aucun côté n’est parallèle à un autre : c’est un <b>quadrilatère quelconque</b>."],
  tr_q: s => `Les côtés d’un triangle mesurent ${et3(s)}. Quel est son nom le plus précis d’après ses côtés ?`,
  tr_o: ["Équilatéral", "Isocèle", "Quelconque"],
  tr_s: ["Les trois côtés sont égaux : <b>équilatéral</b> (c’est un triangle isocèle particulier).", "Il a deux côtés égaux, et le troisième est différent : <b>isocèle</b>.", "Les trois côtés sont différents : <b>quelconque</b>."],
  per_rect_q: "Quel est le périmètre de ce rectangle, en cm ?",
  per_q: s => `Les côtés d’un polygone mesurent ${et3(s)}. Quel est son périmètre, en cm ?`,
  regn: ["Un triangle équilatéral", "Un carré", "Un pentagone", "Un hexagone"],
  per_reg_q: (w, a) => `${w} a tous ses côtés égaux, de ${a} cm chacun. Quel est son périmètre, en cm ?`,
  per_s: (sum, r) => `Le périmètre est la somme de tous les côtés : ${sum} = <b>${r} cm</b>.`,
  col: ["rouge", "bleue", "verte"],
  colpl: ["rouges", "bleues", "vertes"],
  pb2_q: (a, b) => `On tire une boule sans regarder. Est-il plus probable de tirer une boule ${a} ou une boule ${b} ?`,
  pb2_o: ["Plus probable, la première", "Plus probable, la seconde", "Aussi probables l’une que l’autre"],
  pb2_s: (a, na, b, nb, k) => {
    const many = (n, c) => `${n} ${n === 1 ? "boule " + c : "boules " + S.colpl[S.col.indexOf(c)]}`;
    const txt = !na && !nb ? `Il n’y a aucune boule ${a} ni aucune boule ${b}. ` : !na ? `Il n’y a aucune boule ${a}, et il y a ${many(nb, b)}. `
      : `Il y a ${many(na, a)} et ${nb ? many(nb, b) : "aucune boule " + b}. `;
    const imp = !na && nb ? ` Tirer une boule ${a} est <b>impossible</b> : il n’y en a aucune.` : !nb && na ? ` Tirer une boule ${b} est <b>impossible</b> : il n’y en a aucune.` : "";
    return txt + [`Il est <b>plus probable</b> de tirer une boule ${a} : il y a plus de boules de cette couleur.`, `Il est <b>plus probable</b> de tirer une boule ${b} : il y a plus de boules de cette couleur.`, "Il y a autant de boules de chaque couleur : c’est <b>aussi probable</b>."][k] + imp;
  },
});

// m3.series, m3.patron, m3.escondido
S.SR = {
  sig_q: s => `Quel nombre vient ensuite ? <b>${s}, …</b>`,
  sig_s: (t, s, up, r) => `De ${t[0]} à ${t[1]}, l’écart est de ${s} ; de ${t[1]} à ${t[2]}, de ${s} ; de ${t[2]} à ${t[3]}, de ${s}. La règle est d’<b>${up ? "ajouter" : "enlever"} ${s}</b> : ${t[3]} ${up ? "+" : "−"} ${s} = <b>${r}</b>.`,
  falta_q: s => `Quel nombre manque ? <b>${s}</b>`,
  falta_s: (a, s, up, r, b) => `La règle est d’${up ? "ajouter" : "enlever"} ${s} : ${a} ${up ? "+" : "−"} ${s} = <b>${r}</b>. Je vérifie : ${r} ${up ? "+" : "−"} ${s} = ${b}.`,
  regla_q: s => `Quelle est la règle de la suite <b>${s}</b> ?`,
  sumar: s => `Ajouter ${s}`,
  restar: s => `Enlever ${s}`,
  por2: "Multiplier par 2",
  regla_s: (t, s, up) => `Chaque nombre a ${s} de ${up ? "plus" : "moins"} que le précédent : ${t[0]} ${up ? "+" : "−"} ${s} = ${t[1]}, ${t[1]} ${up ? "+" : "−"} ${s} = ${t[2]}… La règle est d’<b>${up ? "ajouter" : "enlever"} ${s}</b>.`,
  doble_s: t => `${t[0]} + ${t[0]} = ${t[1]}, ${t[1]} + ${t[1]} = ${t[2]}, ${t[2]} + ${t[2]} = ${t[3]}… Chaque nombre est le double du précédent : <b>multiplier par 2</b>. (On n’ajoute pas toujours le même nombre : vérifie-le avec tous les écarts.)`,
  doble2_s: (t, r) => `Chaque nombre est le double du précédent : ${t[0]} + ${t[0]} = ${t[1]}, ${t[1]} + ${t[1]} = ${t[2]}, ${t[2]} + ${t[2]} = ${t[3]}. Le suivant est le double de ${t[3]} : ${t[3]} + ${t[3]} = <b>${r}</b>.`,
  cols: ["rouge", "bleue", "verte", "jaune"],   // une perle rouge, bleue…
  pulsera_q: n => `Ta sœur fait un bracelet en répétant toujours le même motif. De quelle couleur sera la perle numéro <b>${n}</b> ?`,
  pulsera_s: (nuc, L, ends, n, r, c) => `Le motif a ${L} perles (${nuc}) et il se répète. ${ends ? `Les motifs se terminent aux perles ${ends}. ` : ""}La perle ${n} est la ${WH3().ord(r, true)}${r === L ? " (la dernière)" : ""} d’un motif : elle est <b>${c}</b>.`,
  torre_q: k => `Regarde comment grandissent les tours. Si elles continuent de la même façon, combien de cubes aura la tour numéro ${k} ?`,
  torre_s: (d, list, k, r) => `Chaque tour a ${nb3(d, "cube", "cubes")} de plus que la précédente : ${list}. La tour ${k} a <b>${r}</b> cubes.`,
  esc_q: e => `Quel nombre faut-il écrire dans la case vide ? <b>${e}</b>`,
  salto: (a, t, x, b, y, r) => `Je cherche ce qu’il faut ajouter à ${a} pour arriver à ${b} : de ${a} à ${t}, il y a ${x}, et de ${t} à ${b}, ${y}. En tout, ${x} + ${y} = <b>${r}</b>.`,
  directo: (a, b, r) => `Je cherche ce qu’il faut ajouter à ${a} pour arriver à ${b} : ${b} − ${a} = <b>${r}</b>.`,
  resta_s: (a, b, r) => `Si j’enlève un nombre à ${b} et qu’il reste ${a}, j’ai enlevé l’écart entre ${a} et ${b} : ${b} − ${a} = <b>${r}</b>.`,
  quita_s: (x, a, b) => `Si j’enlève ${x} au nombre caché et qu’il reste ${a}, avant d’enlever il y avait ${a} + ${x} = <b>${b}</b>.`,
  comp: e => `Je vérifie : ${e}.`,
};

// m3.tablas
// groupes : la phrase avec le singulier (« Une araignée a 8 pattes. ») et la question
const GRF = {
  "araignées": [p => `Une araignée a ${p} pattes.`, g => `Combien de pattes ont ${g} araignées en tout ?`],
  "tricycles": [p => `Un tricycle a ${p} roues.`, g => `Combien de roues ont ${g} tricycles en tout ?`],
  "voitures": [p => `Une voiture a ${p} roues.`, g => `Combien de roues ont ${g} voitures en tout ?`],
  "mains": [p => `Une main a ${p} doigts.`, g => `Combien de doigts ont ${g} mains en tout ?`],
  "boîtes": [p => `Une boîte contient ${p} œufs.`, g => `Combien d’œufs y a-t-il en tout dans ${g} boîtes ?`],
  "semaines": [p => `Une semaine a ${p} jours.`, g => `Combien de jours y a-t-il en tout dans ${g} semaines ?`],
  "tables": [p => `Autour d’une table, il y a ${p} chaises.`, g => `Combien de chaises y a-t-il en tout autour de ${g} tables ?`],
  "sachets": [p => `Un sachet contient ${p} bonbons.`, g => `Combien de bonbons y a-t-il en tout dans ${g} sachets ?`],
  "pochettes": [p => `Une pochette contient ${p} vignettes.`, g => `Combien de vignettes y a-t-il en tout dans ${g} pochettes ?`],
  "trèfles": [p => `Un trèfle a ${p} feuilles.`, g => `Combien de feuilles ont ${g} trèfles en tout ?`],
  "packs": [p => `Un pack contient ${p} yaourts.`, g => `Combien de yaourts y a-t-il en tout dans ${g} packs ?`],
  "pieuvres": [p => `Une pieuvre a ${p} bras.`, g => `Combien de bras ont ${g} pieuvres en tout ?`],
};
S.TB = {
  hueco_q: e => `Quel nombre faut-il écrire dans la case vide ? <b>${e}</b>`,
  hueco_s: (t, m, p) => `Je cherche dans la table de ${t} le nombre qui donne ${p} : ${t} × <b>${m}</b> = ${p}.`,
  hueco2_s: (t, m, p) => `Je cherche dans la table de ${t} : ${t} × ${m} = ${p}. Comme l’ordre ne change pas le résultat, <b>${m}</b> × ${t} = ${p}.`,
  // [contenant (pluriel), chose, combien dans chacun]
  grupos: [["araignées", "pattes", 8], ["tricycles", "roues", 3], ["voitures", "roues", 4], ["mains", "doigts", 5], ["boîtes", "œufs", 6], ["semaines", "jours", 7],
    ["tables", "chaises", 4], ["sachets", "bonbons", 9], ["pochettes", "vignettes", 5], ["trèfles", "feuilles", 3], ["packs", "yaourts", 4], ["pieuvres", "bras", 8]],
  grupos_q: (g, cont, per, obj) => GRF[cont] ? `${GRF[cont][0](per)} ${GRF[cont][1](g)}` : `${g} ${cont}, ${per} ${obj} chacun. Combien ${dv3(obj)} en tout ?`,
  grupos_s: (g, per, obj) => `Ce sont ${g} groupes de ${per} : ${g} × ${per} = <b>${g * per}</b> ${obj}.`,
  noesta_q: t => `Lequel de ces nombres <b>n’est pas</b> dans la table de ${t} ?`,
  noesta_s: (t, out, k, lo, hi) => `Dans la table de ${t}, ${t} × ${k} = ${lo} et ${t} × ${k + 1} = ${hi}. Le <b>${out}</b> est entre les deux : il n’est pas dans la table. Les autres, oui.`,
  // [choses A, choses B, …] pour combiner
  comb: [["tee-shirts", "pantalons", "tee-shirts", "pantalons"], ["parfums de glace", "sortes de cornets", "parfums", "cornets"],
    ["sortes de pain", "garnitures", "pains", "garnitures"], ["casquettes", "écharpes", "casquettes", "écharpes"]],
  comb_q: (x, a, y, b) => `Tu as ${x} ${a} et ${y} ${b}. Combien de possibilités différentes as-tu, si tu prends un élément de chaque sorte ?`,
  comb_s: (x, a, y, b, r) => `Pour chacun des ${x} choix ${dv3(a)}, il y a ${y} choix ${dv3(b)} : ce sont ${x} groupes de ${y}. ${x} × ${y} = <b>${r}</b> possibilités.`,
  veces: ["le double", "le triple", "le quadruple"],
  cosas: [["vignettes"], ["billes"], ["autocollants"], ["livres"], ["euros"]],
  veces_q: (N, base, obj, M, v) => `${N} a ${base} ${obj}, et ${M} en a ${v}. Combien ${dv3(obj)} a ${M} ?`,
  veces_s: (v, k, base, obj) => `${cap(v)}, c’est ${k} fois le même nombre : ${k} × ${base} = <b>${k * base}</b> ${obj}.`,
};

// m3.mental
S.MN = {
  q: e => `Calcule de tête : <b>${e}</b>.`,
  nueve_s: (add, n, r10, a, mid, r) => add
    ? `Ajouter ${n}, c’est ajouter ${r10} et enlever 1 : ${a} + ${r10} = ${mid}, et ${mid} − 1 = <b>${r}</b>.`
    : `Soustraire ${n}, c’est soustraire ${r10} et rajouter 1 : ${a} − ${r10} = ${mid}, et ${mid} + 1 = <b>${r}</b>.`,
  cent_s: (A, a, b, add, r, R) => `Je compte en plaques de cent : ${A}, c’est ${a} plaques. ${add ? `Avec ${b} plaques de plus` : `Si j’enlève ${b} plaques`}, ${a} ${add ? "+" : "−"} ${b} = ${r} plaques de cent : <b>${R}</b>.`,
  desc_s: (a, b, d, u, m, r) => `Je décompose ${b} en ${d} + ${u}. D’abord les dizaines : ${a} + ${d} = ${m}. Puis les unités : ${m} + ${u} = <b>${r}</b>.`,
  salto: (x, y, n) => `de ${x} à ${y}, il y a ${n}`,
  contar_s: (jumps, sum, r) => `Je compte en avançant à partir du plus petit, par bonds jusqu’aux nombres ronds : ${jumps.join(" ; ")}. J’additionne les bonds : ${sum} = <b>${r}</b>.`,
  par_s: (x, y, m, t, r) => `Je cherche les deux nombres qui font ${t} (compléments à ${t}) : ${x} + ${y} = ${t}. Puis j’ajoute le nombre qui reste : ${t} + ${m} = <b>${r}</b>.`,
};

// m3.cuerpos (solides : « polyèdre ou solide arrondi », comme le titre de la leçon)
S.CU = {
  fam_q: "Ce solide est-il un polyèdre ou un solide arrondi ?",
  fam_o: ["Polyèdre", "Solide arrondi"],
  nom: { cube: "un cube", prism: "un prisme", pyramid: "une pyramide", cylinder: "un cylindre", cone: "un cône", sphere: "une boule" },
  fam_s: (n, poly) => poly ? `C’est ${n} : toutes ses faces sont planes. C’est un <b>polyèdre</b>.` : `C’est ${n} : ce solide a au moins une surface courbe, c’est pour ça qu’il peut rouler. C’est un <b>solide arrondi</b>.`,
  // [question, 0 prisme · 1 pyramide]
  pp: [["Un polyèdre a deux bases identiques, l’une en face de l’autre, et ses faces latérales sont des rectangles. Est-ce un prisme ou une pyramide ?", 0],
    ["Un polyèdre a une seule base, et ses faces latérales sont des triangles qui se rejoignent en une pointe. Est-ce un prisme ou une pyramide ?", 1],
    ["Quelle est la forme d’une boîte à chaussures ?", 0], ["Quelle est la forme d’une brique de lait ?", 0], ["Quelle est la forme du toit pointu d’une tour à base carrée ?", 1],
    ["Quelle est la forme d’une tente canadienne, avec un triangle devant et un triangle identique derrière ?", 0], ["Quelle est la forme des pyramides d’Égypte ?", 1],
    ["Quelle est la forme d’une barre de nougat dont les deux bases sont des triangles ?", 0], ["Quelle est la forme d’un presse-papier à base carrée qui se termine en pointe ?", 1]],
  pp_q: t => t,
  pp_o: ["Prisme", "Pyramide"],
  pp_s: ["Ce solide a deux bases identiques, l’une en face de l’autre, et des faces latérales rectangulaires : c’est un <b>prisme</b>.", "Ce solide a une seule base et des faces triangulaires qui se rejoignent en une pointe : c’est une <b>pyramide</b>."],
  // [nom, dessin (ou null), est un prisme, côtés de la base]
  tabla: [["un cube", "cube", true, 4], ["un prisme à base rectangulaire, comme une boîte à chaussures", "prism", true, 4], ["une pyramide à base carrée", "pyramid", false, 4],
    ["un prisme à base triangulaire", null, true, 3], ["une pyramide à base triangulaire", null, false, 3], ["une pyramide à base pentagonale", null, false, 5], ["un prisme à base pentagonale", null, true, 5]],
  elem: ["faces", "arêtes", "sommets"],
  cuenta_q: (e, n) => `Combien ${e === "arêtes" ? "d’" : "de "}<b>${e}</b> a ${n} ?`,
  cuenta_s: (w, name, pri, n, r) => {
    const nm = cap(name.split(",")[0]);
    if (pri) return [`${nm} : 2 bases (en haut et en bas) et ${n} faces latérales, une pour chaque côté de la base : ${n} + 2 = <b>${r}</b> faces.`,
      `${nm} : ${n} arêtes en bas, ${n} en haut et ${n} debout : ${n} + ${n} + ${n} = <b>${r}</b> arêtes.`,
      `${nm} : ${n} sommets en bas et ${n} en haut : ${n} + ${n} = <b>${r}</b> sommets.`][w];
    return [`${nm} : la base et ${n} triangles, un pour chaque côté de la base : 1 + ${n} = <b>${r}</b> faces.`,
      `${nm} : ${n} arêtes sur la base et ${n} qui montent jusqu’à la pointe : ${n} + ${n} = <b>${r}</b> arêtes.`,
      `${nm} : ${n} sommets sur la base et 1 à la pointe : ${n} + 1 = <b>${r}</b> sommets.`][w];
  },
};

// m3.calendario (semaine à partir du lundi, comme en Espagne : inicio et finde par défaut ; L M M J V S D)
// Enveloppé à part (seulement l’espace des unités) : les années restent 2026.
const CA = {
  dias: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  letras: ["L", "M", "M", "J", "V", "S", "D"],
  meses: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  sem_q: n => `Combien de jours y a-t-il dans ${n} semaines ?`,
  sem_s: n => `Chaque semaine a 7 jours : ${n} × 7 = <b>${7 * n}</b> jours.`,
  anos_q: n => `Combien de mois y a-t-il dans ${n} ans ?`,
  anos_s: n => `Une année a 12 mois : ${n} × 12 = <b>${12 * n}</b> mois.`,
  dias_q: d => `Combien de semaines font ${d} jours ?`,
  dias_s: n => `Chaque semaine a 7 jours, et ${n} × 7 = ${7 * n} : cela fait <b>${n}</b> semaines.`,
  medio_q: "Combien de mois y a-t-il dans une demi-année ?",
  medio_s: "Une demi-année, c’est la moitié de 12 mois : <b>6</b> mois.",
  dec_q: n => `Combien d’années font ${n} décennies ?`,
  dec_s: n => `Une décennie, c’est 10 ans : ${n} × 10 = <b>${10 * n}</b> ans.`,
  sig_q: n => `Combien d’années font ${n} siècles ?`,
  sig_s: n => `Un siècle, c’est 100 ans : ${n} × 100 = <b>${100 * n}</b> ans.`,
  mesd_q: (m, feb, bis) => `Combien de jours y a-t-il dans le mois ${dv3(m)}${feb ? (bis ? " d’une année bissextile" : " d’une année qui n’est pas bissextile") : ""} ?`,
  mesd_s: (m, n, feb, bis) => feb ? `Février a 28 jours, et 29 les années bissextiles. ${bis ? "Cette année est bissextile" : "Cette année n’est pas bissextile"} : <b>${n}</b> jours.` : `« Trente jours ont novembre, avril, juin et septembre ; de vingt-huit, il n’y en a qu’un ; tous les autres ont trente-et-un. » ${cap(m)} a <b>${n}</b> jours.`,
  semdia_q: (w, d, d2) => `Si aujourd’hui nous sommes le ${w} ${jj(d)}, quel jour de la semaine sera le ${d2} du même mois ?`,
  semdia_s: (w, d, d2, add, r) => add % 7 === 0 ? `Du ${jj(d)} au ${d2}, il y a ${add} jours : ${add === 7 ? "une semaine pile" : "deux semaines pile"}. C’est de nouveau <b>${r}</b>.` : `Du ${jj(d)} au ${d2}, il y a ${add === 1 ? "1 jour" : `${add} jours`} : on compte ${add === 1 ? "un jour" : `${add} jours`} après ${w}. Ce sera <b>${r}</b>.`,
  faltan_q: (d1, m1, d2, m2) => `Aujourd’hui, nous sommes le ${jj(d1)} ${m1}. Combien de jours reste-t-il jusqu’au ${jj(d2)} ${m2} ?`,
  faltan1_s: (d1, d2) => `${d2} − ${d1} = <b>${d2 - d1}</b> jours. (On ne compte pas le jour d’aujourd’hui.)`,
  faltan2_s: (m1, L, d1, d2, m2) => `${cap(m1)} a ${L} jours : du ${d1} au ${L}, il reste ${L} − ${d1} = ${L - d1} ${L - d1 === 1 ? "jour" : "jours"}. Ensuite ${d2 === 1 ? "vient 1 jour" : `viennent ${d2} jours`} ${dv3(m2)} : ${L - d1} + ${d2} = <b>${L - d1 + d2}</b> jours.`,
  hoja_q: d => `Regarde la page du calendrier. Quel jour de la semaine est le <b>${jj(d)}</b> ?`,
  hoja_s: (d, l, w) => `Je cherche le ${jj(d)} et je remonte sa colonne jusqu’à la lettre : <b>${l}</b>. C’est un <b>${w}</b>.`,
  cuantos_q: w => `Regarde la page du calendrier. Combien y a-t-il de ${w}s dans ce mois ?`,
  cuantos_s: (w, list, n) => `Je cherche la colonne du ${w} et je compte ses dates : ${list}. Il y en a <b>${n}</b>.`,
  primer_q: w => `Regarde la page du calendrier. Quelle est la date du premier ${w} du mois ?`,
  primer_s: (w, l, d) => `Le premier nombre de la colonne ${l} (${w}) est le <b>${jj(d)}</b>.`,
  fecha: (d, m, y) => `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`,   // la date en chiffres, dans l’ordre du pays (ici, jour/mois/année)
  fecha_q: f => `Sur une invitation, il y a la date <b>${f}</b>. En quel mois est la fête ?`,
  fecha_s: (d, m, mes, y) => `En France, on écrit d’abord le jour, puis le mois et enfin l’année : jour ${d}, mois ${m}, année ${y}. Le mois ${m} est <b>${mes}</b>.`,
};

// m3.estmedidas
S.EM = {
  bank_q: w => `Choisis la mesure qui convient pour ${w}.`,
  // [quoi, options (la bonne en premier), explication]
  bank: [
    ["la hauteur d’un immeuble de 5 étages", ["Environ 15 m", "Environ 15 cm", "Environ 15 km"], "Chaque étage mesure environ 3 m : 5 × 3 = 15. L’immeuble mesure <b>environ 15 m</b>."],
    ["la distance entre ton village et le village voisin", ["Environ 8 km", "Environ 8 m", "Environ 8 cm"], "8 m, c’est la longueur d’une salle de classe. Entre deux villages, il y a <b>environ 8 km</b> : à peu près deux heures à pied."],
    ["la longueur d’un crayon neuf", ["Environ 18 cm", "Environ 18 m", "Environ 18 mm"], "Un crayon est un peu plus long qu’un empan : <b>environ 18 cm</b>. 18 mm, c’est moins qu’un doigt, et 18 m, plus qu’une salle de classe."],
    ["l’épaisseur d’une pièce de 1 euro", ["Environ 2 mm", "Environ 2 cm", "Environ 2 m"], "Une pièce est très fine, comme 20 feuilles de papier l’une sur l’autre : <b>environ 2 mm</b>."],
    ["la longueur d’une fourmi", ["Environ 5 mm", "Environ 5 cm", "Environ 5 m"], "Une fourmi tient plusieurs fois sur l’ongle du petit doigt, qui mesure 1 cm : elle mesure <b>environ 5 mm</b>."],
    ["la hauteur de la porte de la classe", ["Environ 2 m", "Environ 2 cm", "Environ 20 m"], "Un adulte passe sans se baisser : la porte mesure <b>environ 2 m</b>, deux grands pas."],
    ["la masse d’une pomme", ["Environ 200 g", "Environ 200 kg", "Environ 2 g"], "2 g, c’est seulement 2 trombones, et 200 kg, plus que deux adultes. Une pomme pèse <b>environ 200 g</b> : 5 pommes pèsent à peu près autant qu’un paquet de riz de 1 kg."],
    ["la masse d’un enfant de CE2", ["Environ 30 kg", "Environ 3 kg", "Environ 300 kg"], "3 kg, c’est la masse d’un bébé qui vient de naître, et 300 kg, celle d’une grosse moto. Un enfant de 8 ou 9 ans pèse <b>environ 30 kg</b>."],
    ["la masse d’un crayon", ["Environ 5 g", "Environ 5 kg", "Environ 500 g"], "Un crayon pèse autant que quelques trombones : <b>environ 5 g</b>. 5 kg, ce serait 5 paquets de riz de 1 kg."],
    ["la masse d’un grand paquet de riz", ["À peu près 1 kg", "À peu près 1 g", "À peu près 100 kg"], "Un grand paquet de riz pèse <b>à peu près 1 kg</b> : c’est l’un de nos repères."],
    ["l’eau que contient un seau", ["Environ 10 L", "Environ 10 mL", "Environ 1000 L"], "10 mL, ce sont deux petites cuillères, et 1000 L remplissent une énorme cuve. Un seau contient <b>environ 10 L</b>, comme 10 briques de lait."],
    ["l’eau que contient un verre", ["Environ 250 mL", "Environ 250 L", "Environ 25 mL"], "Un verre, c’est un quart de litre : <b>environ 250 mL</b>. 250 L, ça ne tiendrait même pas dans une baignoire."],
    ["l’eau que contient une petite cuillère", ["Environ 5 mL", "Environ 5 L", "Environ 500 mL"], "Une petite cuillère, c’est très petit : <b>environ 5 mL</b>. 500 mL, c’est deux verres."],
    ["l’eau que contient une baignoire", ["Environ 200 L", "Environ 200 mL", "Environ 2 L"], "2 L, ce sont deux grandes bouteilles. Une baignoire contient <b>environ 200 L</b>."],
  ],
  sitios: ["le parc", "la maison de tes grands-parents", "la bibliothèque", "la piscine"],
  km_q: (m, w) => `À pied, tu parcours 1 km en 15 minutes environ. Tu mets ${m} minutes pour aller ${a3(w)}. À combien de kilomètres est-ce, à peu près ?`,
  km_s: (m, n) => m === 15 ? "15 minutes, c’est justement le temps qu’il faut pour parcourir 1 km : c’est à <b>1</b> km, à peu près." : `${m} minutes, c’est ${n} fois 15 minutes : c’est à environ <b>${n}</b> km.`,
  min_q: n => `À pied, tu parcours 1 km en 15 minutes environ. Combien de minutes mettras-tu, à peu près, pour parcourir ${n} km ?`,
  min_s: n => `${n === 1 ? "1 km, c’est" : `${n} km, c’est ${n} fois`} 15 minutes : ${n} × 15 = <b>${15 * n}</b> minutes.`,
  clip_q: n => `Un trombone pèse environ 1 g. Combien de grammes pèsent, à peu près, ${n} trombones ?`,
  clip_s: n => `Chaque trombone pèse environ 1 g : ${n} trombones pèsent environ <b>${n}</b> g.`,
  hojas_q: n => `10 feuilles de papier l’une sur l’autre font environ 1 mm d’épaisseur. Quelle est l’épaisseur, à peu près, d’un cahier de ${n} feuilles, en millimètres ?`,
  hojas_s: n => `Toutes les 10 feuilles, 1 mm : ${n} feuilles, ce sont ${n / 10} groupes de 10. Il a une épaisseur d’environ <b>${n / 10}</b> mm.`,
  pisos_q: n => `Chaque étage d’un immeuble mesure environ 3 m de haut. Combien de mètres mesure, à peu près, un immeuble de ${n} étages ?`,
  pisos_s: n => `${n} × 3 = <b>${3 * n}</b>. Il mesure environ ${3 * n} m.`,
  largos: ["la cour", "le couloir de l’école", "le gymnase", "le pont de la rivière"],
  pasos_q: (w, n) => `Un grand pas d’adulte mesure environ 1 m. Ta maîtresse traverse ${w} en ${n} grands pas. Quelle est la longueur ${w.replace(/^le /, "du ").replace(/^la /, "de la ")}, à peu près, en mètres ?`,
  pasos_s: (w, n) => `Chaque grand pas mesure environ 1 m : ${n} pas, c’est environ <b>${n}</b> m.`,
  nombres: ["Léo", "Nora", "Hugo", "Alice", "Omar", "Ilona"],
  // [quoi, unité, vraie valeur (min., max.)]
  medir: [["la longueur de la table de la classe", "cm", 60, 90], ["la longueur du tableau", "cm", 250, 350], ["la longueur de la cour", "m", 25, 45], ["l’eau d’une carafe", "mL", 1000, 2000], ["la masse d’une pastèque", "g", 3000, 6000]],
  quien_q: (w, a, ea, b, eb, real, u) => `${a} estime ${w} à environ ${ea} ${u}, et ${b} à environ ${eb} ${u}. En mesurant, on trouve ${real} ${u}. Qui a fait la meilleure estimation ?`,
  quien_s: (real, g, b, u, who) => `${g} ${u} n’est qu’à ${Math.abs(g - real)} ${u} de la vraie mesure (${real} ${u}) ; ${b} ${u} en est à ${Math.abs(b - real)} ${u}. La meilleure estimation est celle ${/^[AEIOUYÉÈÂÎH]/.test(who) ? "d’" : "de "}<b>${who}</b> : il ne faut pas tomber juste, mais s’approcher.`,
};

// m3.movimientos (translation, rotation, symétrie, comme le titre de la leçon)
S.MV = {
  movs: ["Une translation", "Une rotation", "Une symétrie"],
  cual_q: "Comment passe-t-on de la pièce bleue à la pièce rouge ?",
  cual_s: ["La pièce rouge est tournée du même côté que la bleue : elle a seulement changé de place. C’est une <b>translation</b>.", "La pièce rouge a fait un quart de tour autour d’un point : elle est couchée. C’est une <b>rotation</b>.", "La pièce rouge est comme dans un miroir : son pied est de l’autre côté. C’est une <b>symétrie</b>."],
  hacia: ["vers la droite", "vers la gauche", "vers le haut", "vers le bas"],
  tras_q: h => `La pièce bleue a glissé ${h} jusqu’à la pièce rouge. De combien de carreaux s’est-elle déplacée ?`,
  tras_s: (n, h) => `Dans une translation, tous les points se déplacent de la même façon. Choisis un sommet de la pièce bleue et compte jusqu’au même sommet de la pièce rouge : <b>${n}</b> ${n === 1 ? "carreau" : "carreaux"} ${h}.`,
  vueltas: ["un quart de tour", "un demi-tour", "trois quarts de tour"],
  vueltasO: ["Un demi-tour", "Trois quarts de tour", "Un tour complet"],
  reloj_q: (h, v, cw) => `La grande aiguille d’une horloge est sur le ${h} et tourne ${v.startsWith("un") ? "d’" : "de "}${v} dans le sens ${cw ? "des aiguilles d’une montre" : "inverse des aiguilles d’une montre"}. Sur quel nombre est-elle maintenant ?`,
  reloj_s: (h, q, cw, e, v) => `Un quart de tour, c’est 3 nombres du cadran. ${cap(v)}, ${q === 1 ? "c’est 3 nombres" : `c’est ${q} × 3 = ${3 * q} nombres`} ${cw ? "en avançant" : "en reculant"} à partir du ${h} : elle arrive sur le <b>${e}</b>.`,
  dirs: ["vers le haut", "vers la droite", "vers le bas", "vers la gauche"],
  dirsO: ["Vers le haut", "Vers la droite", "Vers le bas", "Vers la gauche"],
  bandera_q: (d, v, cw) => `Le drapeau pointe ${d} et tourne ${v.startsWith("un") ? "d’" : "de "}${v} autour du point O, dans le sens ${cw ? "des aiguilles d’une montre" : "inverse des aiguilles d’une montre"}. Vers où pointe-t-il maintenant ?`,
  bandera_s: (q, cw, d) => `On tourne quart de tour par quart de tour, ${cw ? "comme les aiguilles d’une montre" : "dans le sens inverse des aiguilles d’une montre"} : ${q === 1 ? "un quart" : q === 2 ? "deux quarts, un demi-tour" : "trois quarts"}. Maintenant, il pointe <b>${d}</b>.`,
  bank_q: w => `${cap(w)} : translation, rotation ou symétrie ?`,
  bank: [["un tiroir que tu ouvres", 0], ["un ascenseur qui monte", 0], ["une fenêtre coulissante qu’on ouvre", 0], ["un train sur une voie droite", 0], ["une personne sur un escalator", 0],
    ["une grande roue", 1], ["l’aiguille d’une horloge", 1], ["une porte qui s’ouvre", 1], ["l’aile d’un moulin à vent", 1], ["le volant d’une voiture", 1],
    ["ton image dans le miroir, comparée à toi", 2], ["l’aile droite d’un papillon, comparée à l’aile gauche", 2]],
  bank_s: [w => `${cap(w)} glisse en ligne droite, sans tourner : c’est une <b>translation</b>.`, w => `${cap(w)} tourne autour d’un point qui ne bouge pas : c’est une <b>rotation</b>.`, w => `C’est comme se regarder dans un miroir : c’est une <b>symétrie</b>.`],
  cuartos_q: n => `Combien de quarts de tour faut-il pour faire ${n} tours complets ?`,
  cuartos_s: n => `Un tour complet, c’est 4 quarts de tour : ${n} × 4 = <b>${4 * n}</b>.`,
  cuantos_q: q => `Tu fais ${q} quarts de tour à la suite, toujours du même côté. De combien as-tu tourné en tout ?`,
  cuantos_s: q => `Deux quarts de tour font un demi-tour${q >= 3 ? ` ; trois quarts, c’est un demi-tour et un quart de plus${q === 4 ? ", et quatre quarts, un tour complet" : ""}` : ""}. Tu as fait <b>${["un demi-tour", "trois quarts de tour", "un tour complet"][q - 2]}</b>.`,
};

// m3.plano
const GIF = { d: "un quart de tour à droite", i: "un quart de tour à gauche", m: "un demi-tour" };
S.PL = {
  sitios: ["la maison de Mei", "le parc", "la fontaine", "l’école", "le magasin"],
  donde_q: s => `Regarde le plan. Dans quelle case se trouve ${s} ?`,
  donde_s: (s, l, n) => `Je descends depuis ${s} le long de sa colonne : c’est la <b>${l}</b>. Je vais sur le côté le long de sa ligne : c’est la <b>${n}</b>. ${cap(s)} est dans la case <b>${l}${n}</b> (d’abord la lettre, puis le nombre).`,
  que_q: c => `Regarde le plan. Qu’y a-t-il dans la case <b>${c}</b> ?`,
  que_s: (c, l, n, s) => `Je cherche la colonne ${l} et la ligne ${n} : dans la case ${c}, il y a <b>${s}</b>.`,
  mov: ["vers la droite", "vers la gauche", "vers le haut", "vers le bas"],
  fila: n => `sur la ligne ${n}`,
  columna: l => `dans la colonne ${l}`,
  robot_q: (c, n, d, by) => `Sur un plan avec des colonnes de A à F et des lignes de 1 (en bas) à 5 (en haut), un robot est dans la case ${c} et avance de ${n === 1 ? "1 case" : `${n} cases`} ${d} ${by}. Dans quelle case arrive-t-il ?`,
  robot_s: (c, n, d, c2, h) => `${h ? "La lettre change et la ligne reste la même" : "Le nombre change et la colonne reste la même"}. Il avance de ${n} ${d}, sans compter la case de départ : il arrive en <b>${c2}</b>.`,
  rumbo: ["vers le haut (vers la ligne 5)", "vers la droite du plan (vers la colonne F)", "vers le bas (vers la ligne 1)", "vers la gauche du plan (vers la colonne A)"],
  rumboO: ["Vers le haut", "Vers la droite du plan", "Vers le bas", "Vers la gauche du plan"],
  gira_q: (h, right) => `Tu marches sur le plan ${h} et tu tournes à <b>${right ? "droite" : "gauche"}</b>. Dans quelle direction vas-tu maintenant ?`,
  gira_s: (h, right, h2, h0) => `Imagine-toi dans le plan, en train de marcher ${h}.${h0 === 2 ? " Comme tu vas vers le bas, ta droite est la gauche du plan." : ""} En tournant à ${right ? "droite" : "gauche"}, tu vas <b>${h2}</b>.`,
  manoO: ["À ma droite", "À ma gauche"],
  mano_q: (facing, r) => `Ton amie est ${facing ? "face à toi" : "de dos (elle regarde du même côté que toi)"} et lève la main <b>${r ? "droite" : "gauche"}</b>. De là où tu es, de quel côté vois-tu cette main ?`,
  mano_s: (facing, r, seen) => facing ? `Quand quelqu’un est face à toi, ses côtés sont inversés par rapport aux tiens : sa ${r ? "droite" : "gauche"} est à <b>ta ${seen ? "droite" : "gauche"}</b>.` : `Si elle regarde du même côté que toi, sa droite et sa gauche sont les mêmes que les tiennes : tu la vois à <b>ta ${seen ? "droite" : "gauche"}</b>.`,
  giros: GIF,
  y: ", puis ",
  clase: ["le tableau", "la fenêtre", "le fond de la classe", "la porte"],
  claseO: ["Le tableau", "La fenêtre", "Le fond de la classe", "La porte"],
  clase_q: g => `Le robot de la classe regarde vers le tableau. La fenêtre est à sa droite et la porte à sa gauche. Il fait ${g}. Vers où regarde-t-il maintenant ?`,
  // deux rotations : la première, puis la seconde avec la réponse en gras
  paso: (t, w, i) => i ? `Ensuite, ${GIF[t]} : à la fin, il regarde vers <b>${w}</b>.` : `${cap(GIF[t])} : il regarde vers ${w}.`,
  clase_s: w => `À la fin, il regarde vers <b>${w}</b>.`,
  // avec une seule rotation, sans répéter la phrase de l’étape
  clase1_s: (t, w) => ({ d: `Un quart de tour à droite : il tourne vers sa droite, là où se trouve la fenêtre. Maintenant, il regarde vers <b>${w}</b>.`,
    i: `Un quart de tour à gauche : il tourne vers sa gauche, là où se trouve la porte. Maintenant, il regarde vers <b>${w}</b>.`,
    m: `Un demi-tour : maintenant, il regarde juste du côté opposé au tableau, vers <b>${w}</b>.` })[t],
};

// m3.encuesta (enquête et dépouillement avec des bâtons)
S.EN = {
  // [comment on nomme l’enquête, réponses possibles] (étiquettes courtes : elles tiennent dans le tableau)
  temas: [["le fruit préféré", ["pomme", "banane", "fraise", "orange", "poire"]], ["l’animal de compagnie préféré", ["chien", "chat", "poisson", "oiseau", "lapin"]],
    ["le sport préféré", ["football", "basket", "natation", "tennis", "patinage"]], ["la façon de venir à l’école", ["à pied", "en voiture", "en bus", "à vélo"]], ["la couleur préférée", ["bleu", "vert", "rouge", "jaune", "violet"]],
    ["le nombre de frères et sœurs", ["aucun", "1", "2", "3 ou plus"]], ["le nombre d’animaux à la maison", ["aucun", "1 animal", "2 animaux", "3 ou plus"]]],   // données qui sont des nombres
  // « Poisson : 3 bâtons = 3 » · « À pied : 1 groupe complet et 4 bâtons seuls : 5 + 4 = 9 » · « Patinage : 2 paquets de 5 : 5 + 5 = 10 »
  leer: (c, g, s, n) => {
    const sueltos = `${s} ${s === 1 ? "bâton seul" : "bâtons seuls"}`, fives = Array(g).fill(5).join(" + ");
    if (g === 0) return `${c} : ${s} ${s === 1 ? "bâton" : "bâtons"} = <b>${n}</b>`;
    if (!s) return g === 1 ? `${c} : 1 groupe complet = <b>${n}</b>` : `${c} : ${g} groupes complets : ${fives} = <b>${n}</b>`;
    return g === 1 ? `${c} : 1 groupe complet et ${sueltos} : 5 + ${s} = <b>${n}</b>` : `${c} : ${g} groupes complets (${fives} = ${5 * g}) et ${sueltos} : ${5 * g} + ${s} = <b>${n}</b>`;
  },
  frec_q: (t, c) => `Dépouillement d’une enquête sur ${t}. Combien d’enfants ont répondu <b>« ${c.toLowerCase()} »</b> ?`,
  total_q: t => `Dépouillement d’une enquête sur ${t}. Combien d’enfants ont répondu en tout ?`,
  total_s: (sum, n) => `On compte les bâtons de chaque réponse (chaque groupe complet vaut 5) et on additionne tous les effectifs : ${sum} = <b>${n}</b>.`,
  mas_q: t => `Dépouillement d’une enquête sur ${t}. Quelle réponse a eu le plus de voix ?`,
  menos_q: t => `Dépouillement d’une enquête sur ${t}. Quelle réponse a eu le moins de voix ?`,
  // la liste arrive du générateur sous la forme « Pomme: 3; Banane: 5 » : typographie française
  masmenos_s: (list, c, n, more) => `On transforme les bâtons en nombres : ${list.replace(/: /g, " : ").replace(/; /g, " ; ")}. La réponse qui a eu le ${more ? "plus" : "moins"} de voix est <b>${c}</b>, avec ${n}.`,
  dif_q: (a, b) => `Regarde le dépouillement. Combien de voix de plus a <b>« ${a.toLowerCase()} »</b> que <b>« ${b.toLowerCase()} »</b> ?`,
  dif_s: (ra, rb, a, b) => `${ra} ; ${rb}. ${a} − ${b} = <b>${a - b}</b> ${a - b === 1 ? "voix" : "voix"} de plus.`,
  o_q: (a, b) => `Regarde le dépouillement. Combien d’enfants ont répondu <b>« ${a.toLowerCase()} »</b> ou <b>« ${b.toLowerCase()} »</b> ?`,
  o_s: (a, b) => `On additionne les deux effectifs : ${a} + ${b} = <b>${a + b}</b>.`,
  grupos_q: (g, s) => `Dans un dépouillement avec des bâtons, il y a ${g === 1 ? "1 groupe complet" : `${g} groupes complets`}${s ? ` et ${s === 1 ? "1 bâton seul" : `${s} bâtons seuls`}` : ""}. Combien de réponses cela fait-il ?`,
  grupos_s: (g, s) => `Chaque groupe complet vaut 5 (le bâton en travers est le cinquième) : ${g} × 5 = ${s ? `${5 * g}, et ${s} de plus : ${5 * g} + ${s} = ` : ""}<b>${5 * g + s}</b>.`,
  cuantos_q: n => `Tu fais le dépouillement de ${n} réponses avec des bâtons. Combien de groupes complets (de 5) obtiens-tu ?`,
  cuantos_s: n => { const g = Math.floor(n / 5), r = n % 5;
    return `${g === 1 ? "1 groupe de 5, c’est 5" : `${g} groupes de 5, c’est ${5 * g}`}${r ? `, et il reste ${r === 1 ? "1 bâton seul" : `${r} bâtons seuls`}` : ""} : on obtient <b>${g}</b> ${g === 1 ? "groupe complet" : "groupes complets"}.`; },
  preg_q: t => `On veut faire une enquête en classe sur ${t}. Quelle question est la meilleure ?`,
  preg_s: "La meilleure question est <b>claire</b>, porte sur ce qu’on veut savoir et propose des <b>choix</b>, pour qu’on puisse compter les réponses avec des bâtons.",
  // [thème, la bonne, les mauvaises…]
  preguntas: [
    ["le sport préféré", "Quel est ton sport préféré : football, basket, natation ou autre ?", "Aimes-tu le sport ?", "Combien mesures-tu ?"],
    ["le fruit du goûter", "Quel fruit préfères-tu : pomme, banane, fraise ou orange ?", "Aimes-tu les fruits ?", "Quel âge as-tu ?"],
    ["l’animal de compagnie préféré", "Quel animal de compagnie préfères-tu : chien, chat, poisson ou autre ?", "As-tu un animal de compagnie ?", "De quelle couleur est ton cartable ?"],
    ["la façon de venir à l’école", "Comment viens-tu à l’école : à pied, en voiture, en bus ou à vélo ?", "Aimes-tu venir à l’école ?", "À quelle heure te lèves-tu ?"],
    ["la sortie de fin d’année", "Où préfères-tu aller : au zoo, au musée ou à la ferme ?", "Aimes-tu les sorties scolaires ?", "Combien as-tu de frères et sœurs ?"],
  ],
};
// ── Mise en forme (comme i18n/fr/mat4.js) : entiers de 4 chiffres et plus arrivés sans H.n → 1 000 ; espace insécable entre
// un nombre et son unité (5 cm, 2 kg, 3 h, 500 mL). Aussi sur les textes fixes (options, listes de mesures).
// Le calendrier (CA) ne reçoit que l’espace des unités : ses années restent 2026.
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H ? WH3().n(+n) : n.replace(/\B(?=(\d{3})+$)/g, " "));   // textes fixes : au chargement, H n’existe pas encore
const UNIT = /(\d(?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|s(?![\wÀ-ÿ’'])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const mk = grp => { const fx = s => typeof s === "string" ? s.split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : (grp ? g4(p) : p).replace(UNIT, "$1 ")).join("") : Array.isArray(s) ? s.map(fx) : s; return fx; };
const wrapWith = fx => { const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => fx(v(...a)); else if (typeof v === "string") o[k] = fx(v); else if (v && typeof v === "object") wrap(v); } }; return wrap; };
wrapWith(mk(true))(S);
wrapWith(mk(false))(CA);
S.CA = CA;
})();
