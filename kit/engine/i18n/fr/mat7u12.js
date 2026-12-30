/* WikiAula — textes de gen/mat7u12.js (5e · Unité 12 : statistiques et probabilités), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier.
   Vocabulaire de 5e : effectif, fréquence, effectif total ; moyenne, médiane, mode, étendue ; issues
   (favorables, possibles), univers Ω, pile/face (P/F), jeu de 52 cartes. Données de France : note sur 20 ;
   « niveau de maîtrise » (insuffisant, fragile, satisfaisant, très bon) à la place de « suspenso… sobresaliente ».
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
// « préfèrent la pomme / l’orange / le raisin »
const art7 = c => c === "raisin" ? "le raisin" : /^[aeiouyéh]/i.test(c) ? "l’" + c : "la " + c;
const ilElle = s => /^une /.test(s) ? "elle" : "il";
const T = {
  es_var_q: v => `Quel est le type de la variable statistique « <b>${v}</b> » ?`,
  es_vars: ["Qualitative", "Quantitative discrète", "Quantitative continue"],
  es_var_items: [
    ["la couleur des cheveux", 0], ["le sport préféré", 0], ["la marque du téléphone portable", 0], ["le pays de naissance", 0], ["le groupe sanguin", 0],
    ["le nombre de frères et sœurs", 1], ["le nombre de livres lus en un an", 1], ["la note d’un QCM (de 0 à 20, sans décimales)", 1], ["le nombre d’animaux de compagnie", 1], ["le nombre de buts dans un match", 1],
    ["la taille", 2], ["la masse", 2], ["la durée du trajet jusqu’au collège", 2], ["la température maximale de la journée", 2], ["la longueur d’un saut", 2],
    ["le code postal", 0, "C’est un nombre, mais c’est une étiquette, pas une quantité : cela n’a pas de sens de l’additionner ni d’en calculer la moyenne. La variable est <b>qualitative</b>."],
    ["le numéro de maillot d’un joueur", 0, "C’est un nombre, mais il sert seulement à distinguer chaque joueur : cela n’a pas de sens de l’additionner. La variable est <b>qualitative</b>."],
    ["le numéro de téléphone", 0, "C’est un nombre, mais ce n’est pas une quantité : il sert à appeler, et cela n’a pas de sens de l’additionner ni d’en calculer la moyenne. La variable est <b>qualitative</b>."],
  ],
  es_var_s: [
    "Elle ne prend pas des valeurs numériques, mais des qualités : elle est <b>qualitative</b>.",
    "Elle prend des valeurs numériques que l’on compte (0, 1, 2…), sans valeurs intermédiaires : elle est <b>quantitative discrète</b>.",
    "Elle prend des valeurs numériques que l’on mesure (avec un mètre ruban, une montre, une balance…) et peut prendre n’importe quelle valeur intermédiaire : elle est <b>quantitative continue</b>.",
  ],
  es_datos: d => `Voici les données : <b>${d}</b>.`,
  es_frec_q: v => ` Quel est l’effectif de la valeur <b>${v}</b> ?`,
  es_frec_s: (v, n) => `L’effectif est le nombre de fois où la valeur apparaît : ${v} apparaît <b>${n}</b> fois.`,
  es_frel_q: v => ` Quelle est la fréquence de la valeur <b>${v}</b> ? (Écris-la sous forme de fraction irréductible.)`,
  es_frel_s: (n, N, r) => `Fréquence = effectif : effectif total = ${n}/${N} = <b>${r}</b>.`,
  // Avec le dépouillement : combien de fois la valeur apparaît et combien il y a de données ; on simplifie si possible
  es_frel_s2: (v, n, N, f0, r) => `Je compte : ${v} apparaît ${n} fois. Effectif total : ${N}. Fréquence = effectif : effectif total = `
    + (r ? `${f0} = <b>${r}</b> (en simplifiant).` : `<b>${f0}</b>, qui est déjà irréductible.`),
  // m7.es.frecrel
  es_fr2: {
    fa: "Effectif",
    tablas: [
      ["Animal", ["chien", "chat", "poisson", "aucun"]],
      ["Sport", ["football", "basket", "natation", "autres"]],
      ["Transport", ["à pied", "bus", "voiture", "vélo"]],
      ["Frères et sœurs", ["0", "1", "2", "3"]],
      ["Fruit", ["pomme", "banane", "orange"]],
      ["Niveau de maîtrise", ["insuffisant", "fragile", "satisfaisant", "très bon"]],
    ],
    total: (sum, N) => `Effectif total : ${sum} = ${N}. `,
    rel_q: (tab, c) => `Dans ce tableau d’effectifs :${tab}Quelle est la fréquence de « ${c} » ? Écris-la sous forme décimale.`,
    rel_s: (n, N, d) => `Fréquence = effectif : effectif total = ${n} : ${N} = <b>${d}</b>.`,
    pct_q: (tab, c) => `Dans ce tableau d’effectifs :${tab}Quel pourcentage des données représente « ${c} » ?`,
    pct_s: (n, N, d, p) => `La fréquence est ${n} : ${N} = ${d}. En pourcentage, on multiplie par 100 : <b>${p} %</b>.`,
    encuestas: [["préfèrent aller à la plage pendant les vacances", "personnes"], ["ont un animal de compagnie", "personnes"], ["lisent au moins un livre par mois", "personnes"], ["vont au collège à pied", "élèves"]],
    inv_q: (N, p, que, cosa) => cosa === "élèves" ? `Lors d’une enquête auprès de ${N} élèves, ${p} % ${que}. Combien d’élèves cela représente-t-il ?` : `Lors d’une enquête auprès de ${N} personnes, ${p} % ${que}. Combien de personnes cela représente-t-il ?`,
    inv_s: (N, p, r, cosa) => `Comme dans l’unité sur les pourcentages : ${p} % de ${N}, c’est ${N} × ${p} : 100 = ${N * p} : 100 = <b>${r}</b> ${cosa}.`
      + (p % 10 === 0 && p !== 10 ? ` (De tête : 10 % de ${N}, c’est ${N / 10}, et ${p} %, c’est ${p / 10} fois plus.)` : ""),
  },
  es_mediana_s2: (sorted, n, pos, cen, r) => `Je range les données dans l’ordre croissant : ${sorted}. Il y a ${n} données. `
    + (pos.length === 1 ? `Celle du milieu est la ${pos[0]}<sup>e</sup> : la médiane est <b>${r}</b>.`
      : `Comme ce nombre est pair, il y a deux valeurs centrales, la ${pos[0]}<sup>e</sup> et la ${pos[1]}<sup>e</sup> : ${cen[0]} et ${cen[1]}. La médiane est (${cen[0]} + ${cen[1]}) : 2 = ${cen[0] + cen[1]} : 2 = <b>${r}</b>.`),
  es_media_q: " Calcule la moyenne (arrondis au centième si nécessaire).",
  es_media_s: (xs, sum, n, exact, r) => `Somme des données : ${xs} = ${sum}. Il y a ${n} données. La moyenne est ${sum} : ${n} = ${exact ? `${exact} ≈ <b>${r}</b>` : `<b>${r}</b>`}.`,
  es_mediana_q: " Calcule la médiane.",
  es_mediana_s: (sorted, r, even) => `Je range les données dans l’ordre croissant : ${sorted}. ${even ? "Comme il y a un nombre pair de données, la médiane est la moyenne des deux valeurs centrales" : "La médiane est la valeur centrale"} : <b>${r}</b>.`,
  es_moda_q: " Quel est le mode ?",
  es_moda_s: (v, n) => `Le mode est la valeur qui revient le plus souvent : <b>${v}</b> (${n} fois).`,
  es_rango_q: " Quelle est l’étendue ?",
  es_rango_s: (M, m, r) => `Étendue = valeur maximale − valeur minimale = ${M} − ${m} = <b>${r}</b>.`,
  es_barras_q: (cat) => `Le diagramme montre le fruit préféré des élèves d’une classe. Combien d’élèves préfèrent <b>${art7(cat)}</b> ?`,
  es_barras_tot_q: "Le diagramme montre le fruit préféré des élèves d’une classe. Combien y a-t-il d’élèves en tout ?",
  es_barras_s: (r) => `On lit la hauteur de la barre sur l’axe vertical : <b>${r}</b>.`,
  es_barras_tot_s: (sum, r) => `On additionne les valeurs de toutes les barres : ${sum} = <b>${r}</b>.`,
  es_frutas: ["pomme", "banane", "orange", "fraise", "poire", "raisin"],
  es_sect_q: (n, N) => `Lors d’une enquête auprès de ${N} personnes, ${n === 1 ? "1 personne a choisi" : n + " personnes ont choisi"} la réponse A. Quel angle lui correspond dans un diagramme circulaire, en degrés ?`,
  es_sect_s: (n, N, g, r) => `Le disque entier (360°) représente les ${N} personnes, donc chaque personne correspond à 360° : ${N} = ${g}°. Pour ${n === 1 ? "1 personne" : n + " personnes"} : ${n} × ${g}° = <b>${r}°</b>.`,
  pb_q: e => `${e} (Écris la probabilité sous forme de fraction irréductible.)`,
  pb_dado: [
    ["On lance un dé. Quelle est la probabilité d’obtenir un nombre pair ?", [3, 6]],
    ["On lance un dé. Quelle est la probabilité d’obtenir un 5 ?", [1, 6]],
    ["On lance un dé. Quelle est la probabilité d’obtenir un nombre supérieur à 4 ?", [2, 6]],
    ["On lance un dé. Quelle est la probabilité d’obtenir un multiple de 3 ?", [2, 6]],
    ["On lance un dé. Quelle est la probabilité d’obtenir un nombre inférieur à 3 ?", [2, 6]],
    ["On lance un dé. Quelle est la probabilité d’obtenir un nombre premier ?", [3, 6]],
  ],
  pb_urna_q: (cols, pick) => `Dans un sac, il y a ${cols}. On tire une boule sans regarder. Quelle est la probabilité qu’elle soit ${pick} ?`,
  pb_bolas: (n, c) => `${n} ${n === 1 ? "boule " + c[0] : "boules " + c[1]}`,
  pb_lista: l => l.slice(0, -1).join(", ") + " et " + l[l.length - 1],
  pb_colores: [["rouge", "rouges"], ["bleue", "bleues"], ["verte", "vertes"], ["jaune", "jaunes"]],
  // m7.pb.frecrel (leçon « Hasard et fréquence »)
  pb_fr: {
    exps: [["une punaise", "pointe en l’air"], ["un gobelet en plastique", "debout"], ["un bouchon de bouteille", "à l’endroit"], ["une pièce tordue", "sur face"], ["un dé truqué à 4 faces", "sur le 1"], ["une pince à linge", "sur le côté"]],
    est_q: (obj, n, suc, k) => `On lance ${obj} ${n} fois et, ${k} fois, ${ilElle(obj)} retombe ${suc}. Estime la probabilité qu’${ilElle(obj)} retombe ${suc} (sous forme décimale).`,
    est_s: (k, n, f) => `On estime la probabilité par la fréquence, qui s’en rapproche quand on répète l’expérience un grand nombre de fois : ${k} : ${n} = <b>${f}</b>.`,
    probs: [[[1, 6], "obtenir un 5 avec un dé"], [[1, 2], "obtenir face avec une pièce"], [[1, 4], "tirer un cœur dans un jeu de 52 cartes"], [[1, 3], "que la roue (à 3 secteurs égaux) s’arrête sur le rouge"], [[2, 5], "tirer une boule bleue d’un sac qui contient 2 boules bleues et 3 rouges"], [[3, 10], "gagner un lot à une tombola qui a 3 billets gagnants sur 10"]],
    esp_q: (txt, p, n) => `La probabilité ${/^que /.test(txt) ? "" : /^[aeiouyéh]/i.test(txt) ? "d’" : "de "}${txt} est ${p}. Si on répète l’expérience ${n} fois, combien de fois peut-on s’attendre, à peu près, à ce que cela se produise ?`,
    esp_s: (p, n, den, num, e) => `On s’attend à ce que cela se produise dans ${p} des cas : ${p} de ${n} = ${n} : ${den}${num === 1 ? "" : ` × ${num}`} = <b>${e}</b> fois, à peu près (ce n’est pas forcément exact).`,
    dado_q: (n, k) => `On lance un dé ${n} fois et le 6 sort ${k} fois. Le dé semble-t-il truqué ?`,
    dado_s: (k, n, f, t, ex) => `La fréquence du 6 est ${k} : ${n} ${ex ? "=" : "≈"} ${f}. Avec un dé ordinaire, la probabilité est 1/6 ≈ 0,17. `
      + (t ? `Avec autant de lancers, ${f} est très loin de 0,17 : <b>oui</b>, il semble truqué.` : `${f} est très proche de 0,17 : <b>non</b>, il ne semble pas truqué.`),
    nombres: ["Anna", "Louis", "Manon", "Paul", "Ilona", "Hugo"],
    fiable_q: (a, na, fa, b, nb, fb) => `Pour estimer la probabilité qu’une punaise retombe pointe en l’air, ${a} l’a lancée ${na} fois et obtient une fréquence de ${fa} ; ${b} l’a lancée ${nb} fois et obtient ${fb}. Quelle estimation est la plus fiable ?`,
    fiable_s: (w, nmax, nmin) => `Plus on répète l’expérience, plus la fréquence se rapproche de la probabilité. Celle ${/^[aeiouyéh]/i.test(w) ? "d’" : "de "}<b>${w}</b> (${nmax} lancers) est plus fiable que celle obtenue avec seulement ${nmin} lancers.`,
  },
  pb_urna_s: (sum, tot, fav, col) => `Issues possibles : toutes les boules, ${sum} = ${tot}. Issues favorables : ${fav === 1 ? "la boule" : "les boules"} ${col}, ${fav}.`,
  pb_s: (fav, tot, f0, r) => `Règle de Laplace : on divise le nombre d’issues favorables par le nombre d’issues possibles (${fav} sur ${tot}), soit ${f0 === r ? `<b>${r}</b>` : `${f0} = <b>${r}</b>`}.`,
  pb_tipo_q: s => `Cet événement est-il certain, impossible, ou ni l’un ni l’autre ? <i>${s}</i>`,
  pb_tipos: ["Certain", "Ni certain ni impossible", "Impossible"],
  pb_tipo_items: [
    ["Obtenir un nombre inférieur à 7 en lançant un dé.", 0], ["Que demain le soleil se lève à l’est.", 0], ["Obtenir pile ou face en lançant une pièce.", 0],
    ["Obtenir un 6 en lançant un dé.", 1], ["Qu’il pleuve lundi prochain.", 1], ["Tirer un carreau dans un jeu de 52 cartes.", 1],
    ["Obtenir un 7 en lançant un dé ordinaire.", 2], ["Tirer une boule verte d’un sac qui ne contient que des boules rouges et bleues.", 2], ["Obtenir pile et face en même temps avec une seule pièce.", 2],
  ],
  pb_tipo_s: ["Il se produit toujours : c’est un événement <b>certain</b> (probabilité 1).", "Il peut se produire ou non : il n’est <b>ni certain ni impossible</b> (probabilité comprise entre 0 et 1).", "Il ne peut jamais se produire : c’est un événement <b>impossible</b> (probabilité 0)."],
  pb_esp_q: e => `Combien d’issues possibles cette expérience a-t-elle ? <i>${e}</i>`,
  pb_esp_items: [["Lancer une pièce.", 2, "pile et face"], ["Lancer un dé.", 6, "1, 2, 3, 4, 5 et 6"], ["Lancer deux pièces.", 4, "FF, FP, PF et PP, avec F pour face et P pour pile"],
    ["Lancer trois pièces.", 8, "chacune des 2 issues de la première pièce se combine avec les 2 de la deuxième et avec les 2 de la troisième, donc 2 × 2 × 2"],
    ["Lancer deux dés.", 36, "chacune des 6 issues du premier dé se combine avec les 6 du second, donc 6 × 6"],
    ["Lancer une pièce et un dé.", 12, "chacune des 2 issues de la pièce se combine avec les 6 du dé, donc 2 × 6"], ["Choisir un jour de la semaine au hasard.", 7, "les 7 jours"]],
  pb_esp_s: (n, how) => `L’univers Ω est formé de toutes les issues possibles (${how}), soit <b>${n}</b> en tout.`,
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
