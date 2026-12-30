/* WikiAula — textes de gen/mat1.js (Mathématiques, CP), en français de France.
   Typographie : voir i18n/fr/mat5.js (espace fine insécable avant ; : ! ? et %, espace insécable
   dans les guillemets et avant €). Langue de CP : phrases courtes, tutoiement, solutions avec « on ».
   Les listes que le générateur assemble avec « ; » (course, jours) sont remises en forme ici. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m1 = G.m1 || {};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// les nombres que l’on dit en comptant de a à c : « 3, 4, 5 »
const desde = (a, c) => Array.from({ length: c - a }, (_, i) => a + 1 + i).join(", ");
// « de » élidé : de billes, d’étoiles ; « que » élidé : qu’Omar
const de = s => /^[aeiouyéèêâîôœh]/i.test(s) ? "d’" + s : "de " + s;
const que = s => /^[aeiouyéèêâîôœh]/i.test(s) ? "qu’" + s : "que " + s;
// « de » + article : du melon, de la pomme, de l’orange
const du = s => s.startsWith("le ") ? "du " + s.slice(3) : "de " + s;
// « ; » assemblé par le générateur → espace fine avant
const pv = s => String(s).replace(/ ?; /g, " ; ");
// prénoms féminins des problèmes (pour « il » / « elle »)
const FEM = new Set(["Lucie", "Sarah", "Nora", "Alice", "Ilona", "Anna", "Aya", "Mei"]);
const il = n => FEM.has(n) ? "elle" : "il";
// la note d’un problème ; avec étapes (p), les étapes puis le résultat
const cuenta = (a, b, r, plus, p) => `${p ? `${a} ${plus ? "+" : "−"} ${b}. ${p} ` : ""}${a} ${plus ? "+" : "−"} ${b} = <b>${r}</b>.`;
const heures = h => `${h} heure${h > 1 ? "s" : ""}`;
// 1er, 2e… (ordinal abrégé, au masculin)
const ab = n => `${n}<sup>${n === 1 ? "er" : "e"}</sup>`;
Object.assign(S, {
  cosas: { circle: ["disques", 0], square: ["carrés", 0], triangle: ["triangles", 0], star: ["étoiles", 1], heart: ["cœurs", 0], rect: ["rectangles", 0] },
  cuantos: ([w]) => `Combien y a-t-il ${de(w)} ?`,
  contar_q: "Combien y a-t-il de dessins ? Compte-les.",
  contar_s: n => `On montre chaque dessin du doigt et on dit un nombre, sans en oublier aucun : ${desde(0, n)}. Le dernier nombre dit est ${n} : il y en a <b>${n}</b>.`,
  letras_q: w => `Écris en chiffres : <b>${w}</b>.`,
  letras2_q: n => `Comment s’écrit en lettres le nombre <b>${n}</b> ?`,
  letras_s: (w, n) => `<b>${cap(w)}</b> s’écrit <b>${n}</b>.`,
  letras2_s: (w, n) => `<b>${n}</b> se lit <b>${w}</b>.`,
  comp_q: (a, b) => `Choisis le signe qui va dans la case : <b>${a} ☐ ${b}</b>`,
  comp_s: (a, b, k) => [`${a} est plus grand que ${b} : <b>${a} &gt; ${b}</b>. Le côté ouvert du signe est toujours tourné vers le plus grand nombre.`,
    `${a} est plus petit que ${b} : <b>${a} &lt; ${b}</b>. Le côté ouvert du signe est toujours tourné vers le plus grand nombre.`,
    `Les deux nombres sont égaux : <b>${a} = ${b}</b>.`][k],
  desp_q: n => `Quel nombre vient juste <b>après</b> ${n} ?`,
  // quand on change de dizaine (39 → 40, 60 → 59), la solution dit ce qui arrive aux dizaines
  desp_s: (n, r) => r >= 20 && r % 10 === 0 ? `${n} a 9 unités. Une de plus, cela fait 10 unités : une nouvelle dizaine ! Le nombre d’après ${n} est <b>${r}</b> : ${r / 10} dizaines et 0 unité.`
    : `Le nombre d’après ${n}, c’est un de plus : <b>${r}</b>.`,
  antes_q: n => `Quel nombre vient juste <b>avant</b> ${n} ?`,
  antes_s: (n, r) => n >= 20 && n % 10 === 0 ? `On compte à l’envers : ${n}, ${r}. Le nombre d’avant ${n} est <b>${r}</b> : ${Math.floor(r / 10)} ${Math.floor(r / 10) === 1 ? "dizaine" : "dizaines"} et 9 unités.`
    : `Le nombre d’avant ${n}, c’est un de moins : <b>${r}</b>.`,
  entre_q: (a, b) => `Quel nombre est entre ${a} et ${b} ?`,
  entre_s: (a, n, b) => `On compte : ${a}, <b>${n}</b>, ${b}.`,
  suma_q: (a, b) => `Combien font <b>${a} + ${b}</b> ?`,
  // comme dans la leçon : on part du plus grand et on avance, sans compter le nombre de départ
  suma_s: (a, b, s) => { const g = Math.max(a, b), p = Math.min(a, b); return `On part du plus grand, ${g}, et on avance de ${p} : ${desde(g, s)}. ${a} + ${b} = <b>${s}</b>.`; },
  // comme dans la leçon : on complète la dizaine à partir du plus grand
  suma20_s: (a, b, s) => {
    const p = Math.max(a, b), q = Math.min(a, b), c = 10 - p, d = q - c;
    return `Je commence par le plus grand, ${p} : il manque ${c} pour aller à 10. Je prends ${c} dans ${q} : ${p} + ${c} = 10. Il reste ${d} : 10 + ${d} = <b>${s}</b>.`;
  },
  resta_q: (a, b) => `Combien font <b>${a} − ${b}</b> ?`,
  resta_s: (a, b, r) => `On avait ${a} et on en enlève ${b} (ceux qui sont barrés). Il reste <b>${r}</b>. ${a} − ${b} = ${r}.`,
  resta20_s: (a, b, c, d, r) => `D’abord, on enlève ${c} pour arriver à 10, puis encore ${d} : 10 − ${d} = <b>${r}</b>.`,
  hueco_q: e => `Quel nombre manque ? <b>${e}</b>`,
  // comme dans la leçon : ${a} et combien font c ? On compte à partir de a en levant un doigt par nombre
  hueco_s: (a, c, r) => `${a} et combien font ${c} ? On compte à partir de ${a} et on lève un doigt pour chaque nombre : ${desde(a, c)}. ${r === 1 ? "Un doigt" : `${r} doigts`} : il manque <b>${r}</b>. ${a} + ${r} = ${c}.`,
  hueco2_s: (c, a, r) => `${a} et combien font ${c} ? On compte à partir de ${a} et on lève un doigt pour chaque nombre : ${desde(a, c)}. ${r === 1 ? "Un doigt" : `${r} doigts`}. Si on enlève ${r} à ${c}, il reste ${a} : il manque <b>${r}</b>.`,
  // prénoms des problèmes (m1.prob10, prob20, prob99), d’après nombres.json
  nombres: ["Lucie", "Hugo", "Sarah", "Léo", "Nora", "Mathis", "Alice", "Omar", "Ilona", "Baptiste", "Anna", "Paul", "Aya", "Isaac", "Mei", "Sacha"],
  // [chose, féminin, combien il est crédible qu’un enfant en ait ou qu’une boîte en contienne]
  objs: [["ballons", 0, 15], ["billes", 1, 99], ["vignettes", 1, 99], ["bonbons", 0, 60], ["crayons", 0, 30], ["autocollants", 0, 99], ["livres", 0, 30], ["pommes", 1, 40], ["petites voitures", 1, 25], ["fleurs", 1, 40], ["briques de construction", 1, 99], ["cartes", 1, 60]],
  prob_q: [
    (N, M, a, b, o) => `${N} a ${a} ${o}. On lui en donne ${b} de plus. Combien ${de(o)} a-t-${il(N)} maintenant ?`,
    (N, M, a, b, o) => `Dans une boîte, il y a ${a} ${o} et dans une autre boîte, il y en a ${b}. Combien ${de(o)} y a-t-il en tout ?`,
    (N, M, a, b, o) => `${N} a ${a} ${o} et ${M} en a ${b}. Combien ${de(o)} ont ${N} et ${M} ensemble ?`,
    (N, M, a, b, o) => `${N} a ${a} ${o} et en donne ${b}. Combien lui en reste-t-il ?`,
    (N, M, a, b, o) => `Il y avait ${a} ${o} sur la table et ${N} en prend ${b}. Combien en reste-t-il sur la table ?`,
    (N, M, a, b, o) => `${N} a ${a} ${o} et ${M} en a ${b}. ${N} a plus ${de(o)} ${que(M)}. Combien de plus ?`,
  ],
  // l’indice de chaque problème, la note et ses étapes (p : étapes de la note, ou "")
  prob_s: [
    (a, b, r, p) => `On lui en donne ${b} : à la fin, il y en a plus. C’est une addition. ${cuenta(a, b, r, true, p)}`,
    (a, b, r, p) => `On réunit les deux boîtes : c’est une addition. ${cuenta(a, b, r, true, p)}`,
    (a, b, r, p) => `On met ensemble ce que les deux enfants ont : c’est une addition. ${cuenta(a, b, r, true, p)}`,
    (a, b, r, p) => `On en donne ${b} : à la fin, il en reste moins. C’est une soustraction. ${cuenta(a, b, r, false, p)}`,
    (a, b, r, p) => `On en prend ${b} : sur la table, il en reste moins. C’est une soustraction. ${cuenta(a, b, r, false, p)}`,
    (a, b, r, p) => `On fait des paires et on compte ce qui reste : c’est une soustraction. ${cuenta(a, b, r, false, p)}`,
  ],
  diez_s: (g, c, d, r) => `On va d’abord jusqu’à 10 : ${g} + ${c} = 10 et 10 + ${d} = ${r}.`,
  bajar_s: (a, c, d, r) => `On descend d’abord à 10 : ${a} − ${c} = 10 et 10 − ${d} = ${r}.`,
  uni20_s: (u, b, r, plus) => plus && u + b === 10 ? `Unités : ${u} + ${b} = 10, une nouvelle dizaine. Avec celle qu’il y avait, cela fait 2 dizaines.`
    : `Seules les unités changent : ${u} ${plus ? "+" : "−"} ${b} = ${plus ? u + b : u - b}. La dizaine ne bouge pas.`,
  cols_s: (a, b, plus) => {
    const op = plus ? "+" : "−", ua = a % 10, ub = b % 10, da = Math.floor(a / 10), db = Math.floor(b / 10);
    const u = plus ? ua + ub : ua - ub, d = plus ? da + db : da - db;
    return b < 10 ? `Unités : ${ua} ${op} ${ub} = ${u}. ${da === 1 ? "La dizaine ne change pas" : `Les ${da} dizaines ne changent pas`}.`
      : `Unités : ${ua} ${op} ${ub} = ${u}. Dizaines : ${da} ${op} ${db} = ${d}.`;
  },
  bloques_q: "Quel est ce nombre ? Chaque barre est une dizaine ; chaque cube seul, une unité.",
  du_q: n => `Combien de dizaines et combien d’unités a le nombre <b>${n}</b> ?`,
  du_f: ["Dizaines", "Unités"],
  du_s: (n, d, u) => `${n}, c’est <b>${d}</b> ${d === 1 ? "dizaine" : "dizaines"} (${d * 10}) et <b>${u}</b> ${u <= 1 ? "unité" : "unités"} : ${d * 10} + ${u} = ${n}.`,
  falta_q: s => `Quel nombre manque dans la suite ? <b>${s}</b>`,
  falta1_q: s => `Quel nombre manque ? <b>${s}</b>`,
  falta_s: (st, down, r, full) => `${down ? "On recule" : "On avance"} de ${st} en ${st}${st === 10 ? ` : à chaque fois, une dizaine de ${down ? "moins" : "plus"}, et les unités ne changent pas` : ""}. ${full}. Il manque <b>${r}</b>.`,
  mayor_q: s => `Quel est le nombre le <b>plus grand</b> ? ${s}`,
  menor_q: s => `Quel est le nombre le <b>plus petit</b> ? ${s}`,
  orden_s: (s, r) => `Rangés du plus petit au plus grand : ${s}. La réponse est <b>${r}</b>.`,
  doble_q: n => `Quel est le <b>double</b> de ${n} ?`,
  doble_s: (n, r) => `Le double, c’est ajouter le nombre deux fois : ${n} + ${n} = <b>${r}</b>.`,
  mitad_q: n => `Quelle est la <b>moitié</b> de ${n} ?`,
  mitad_s: (n, r) => `La moitié, c’est partager en deux parts égales : ${r} + ${r} = ${n}, donc la moitié de ${n} est <b>${r}</b>.`,
  par_q: n => `Le nombre <b>${n}</b> est-il pair ou impair ?`,
  par_o: ["Pair", "Impair"],
  // avec le dessin (jusqu’à 12), la première méthode de la leçon : faire des paires ; avec les grands nombres, le dernier chiffre
  par_s: (n, u, k) => n <= 12 ? `On fait des paires : ${n < 2 ? "on ne peut en faire aucune" : `on obtient ${Math.floor(n / 2)} ${n < 4 ? "paire" : "paires"}`} et ${k ? "il en reste 1" : "il n’en reste aucun"}. ${n} est <b>${k ? "impair" : "pair"}</b>.`
    : k ? `${n} se termine par ${u} : il est <b>impair</b> (si on fait des paires, il en reste un).` : `${n} se termine par ${u} : il est <b>pair</b> (on peut faire des paires sans qu’il en reste).`,
  col_s: (a, b, d, u, r, plus) => `D’abord les unités, puis les dizaines. ${S.cols_s(a, b, plus)} ${a} ${plus ? "+" : "−"} ${b} = <b>${r}</b>.`,
  colq_q: (a, b, plus) => `Calcule <b>${a} ${plus ? "+" : "−"} ${b}</b> en colonnes. Commence par les unités.`,
  // titres des colonnes sur le dessin de l’opération : dizaines et unités
  col_h: ["D", "U"],
  figura_q: "Quel nom lui va <b>le mieux</b> ?",
  girada_s: "Même si elle est tournée, c’est toujours la même figure.",
  figuras: ["Disque", "Carré", "Triangle", "Rectangle"],
  figura_s: ["Elle est ronde, elle n’a ni côtés ni sommets : c’est un <b>disque</b>.", "Elle a 4 côtés égaux : c’est un <b>carré</b>.", "Elle a 3 côtés : c’est un <b>triangle</b>.", "Elle a 4 côtés, deux longs et deux courts : c’est un <b>rectangle</b>."],
  lados_q: "Combien de <b>côtés</b> a cette figure ?",
  vertices_q: "Combien de <b>sommets</b> (de coins) a cette figure ?",
  lados_s: (n, v) => `On compte ${v ? "les coins un par un" : "les côtés un par un"} : elle en a <b>${n}</b>.${v ? "" : " (Elle a toujours autant de côtés que de sommets.)"}`,
  // m1.cuerpo (le solide « sphère » des leçons espagnoles est une boule : on la tient dans la main)
  cuerpo_q: "Quel est ce solide ?",
  cuerpos: ["Cube", "Boule", "Cylindre", "Cône"],
  cuerpo_s: ["Il a 6 faces carrées, comme un dé : c’est un <b>cube</b>.", "Elle est ronde de tous les côtés, comme un ballon : c’est une <b>boule</b>.", "Il a deux faces en forme de disque et il roule, comme une boîte de conserve : c’est un <b>cylindre</b>.", "Il a une face en forme de disque et une pointe, comme un cornet de glace : c’est un <b>cône</b>."],
  pos_q: ["Où est le ballon ?", "Où est le ballon ?", "De quel côté de l’arbre est le ballon ?"],
  pos_o: [["Sur la table", "Sous la table"], ["Dans la boîte", "Hors de la boîte"], ["À gauche", "À droite"]],
  pos_s: ["Le ballon est posé sur la table : il est <b>dessus</b>.", "Le ballon est par terre, sous la table : il est <b>dessous</b>.", "Le ballon est dans la boîte : il est <b>dedans</b>.", "Le ballon n’est pas dans la boîte : il est <b>dehors</b>.", "Quand tu regardes le dessin, le ballon est du côté de <b>ta</b> main gauche : il est <b>à gauche</b> de l’arbre.", "Quand tu regardes le dessin, le ballon est du côté de <b>ta</b> main droite : il est <b>à droite</b> de l’arbre."],
  serie_q: "Quelle figure va dans la case vide ?",
  serie_s: n => `La suite répète toujours le même motif de ${n} figures. C’est celle-ci :`,
  medir_q: "Combien de carreaux mesure la bande ?",
  medir_s: n => `On compte les carreaux : elle mesure <b>${n}</b> carreaux.`,
  largo_q: "Quel ruban est le <b>plus long</b> ?",
  corto_q: "Quel ruban est le <b>plus court</b> ?",
  cintas: ["Le bleu", "Le rouge"],
  largo_s: (c, l) => `Ils commencent au même endroit, donc il suffit de regarder où ils finissent : <b>${c.toLowerCase()}</b> est le plus ${l ? "long" : "court"}.`,
  cuadros_q: "(Compte les carreaux : ils ne commencent pas au même endroit !)",
  largo2_s: (a, b, c, l) => `Ils ne commencent pas au même endroit, donc il ne suffit pas de regarder où ils finissent : on compte les carreaux. Le bleu mesure ${a} carreaux et le rouge, ${b} : <b>${c.toLowerCase()}</b> est le plus ${l ? "long" : "court"}.`,
  larga3_q: "Quel ruban est le <b>plus long</b> ?",
  corta3_q: "Quel ruban est le <b>plus court</b> ?",
  cintas3: ["Le bleu", "Le rouge", "Le vert"],
  largo3_s: (c, l) => `Ils commencent au même endroit : on regarde où chacun finit. <b>${c}</b> est le plus ${l ? "long" : "court"}.`,
  reloj_q: "Quelle heure est-il ? (Écris seulement le nombre.)",
  reloj_s: h => `La petite aiguille montre le ${h} et la grande le 12 : il est <b>${heures(h)} pile</b>.`,
  reloj2_q: "Quelle heure est-il ?",
  ymedia: h => `${heures(h)} et demie`,
  enpunto: h => `${heures(h)} pile`,
  reloj2_s: (h, n) => `La grande aiguille est en bas, sur le 6 : c’est « et demie ». La petite aiguille a dépassé le ${h}, mais elle n’est pas encore arrivée au ${n} : il est <b>${heures(h)} et demie</b>.`,
  dias: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  meses: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  despues_q: (x, m) => `Quel ${m ? "mois" : "jour"} vient juste <b>après</b> ${x} ?`,
  antesde_q: (x, m) => `Quel ${m ? "mois" : "jour"} vient juste <b>avant</b> ${x} ?`,
  dias_s: (x, r, after) => `${after ? "Après" : "Avant"} ${x}, il y a <b>${r}</b>.`,
  dinero_q: "Combien d’euros y a-t-il en tout ?",
  dinero_s: (e, parts) => {
    if (parts.length === 1) return `Il y a ${parts[0] >= 5 ? "un billet" : "une pièce"} de ${parts[0]} € : <b>${e} €</b>.`;
    let s = parts[0];
    const steps = parts.slice(1).map(v => { const t = `${s} + ${v} = ${s + v}`; s += v; return t; });
    const same = parts.every(v => v === parts[0]);
    return `${same ? `${parts[0] >= 5 ? "Tous les billets valent" : "Toutes les pièces valent"} ${parts[0]} €. On les ajoute` : `On commence par ce qui vaut le plus : ${parts[0]} €. On ajoute le reste`} : ${steps.join(" ; ")}. Il y a <b>${e} €</b>.`;
  },
  llega_q: p => `Un jouet coûte <b>${p} €</b>. As-tu assez d’argent pour l’acheter ?`,
  llega_o: ["Oui", "Non"],
  llega_s: (cuenta, e, p) => `${cuenta.replace(/<\/?b>/g, "")} ${e === p ? `Il coûte exactement ${p} € : <b>oui</b>, tu as assez.` : e > p ? `${e}, c’est plus que ${p} : <b>oui</b>, tu as assez (et il te restera de l’argent).` : `${e}, c’est moins que ${p} : <b>non</b>, tu n’as pas assez.`}`,
  // porte-monnaie en centimes (seulement avec les monnaies sans pièce d’une unité, comme le dollar : voir m1.dinero) ; en euros, jamais
  dineroc_q: "Combien de centimes y a-t-il en tout ?",
  dineroc_s: (e, parts) => {
    let s = parts[0];
    const steps = parts.slice(1).map(v => { const t = `${s} + ${v} = ${s + v}`; s += v; return t; });
    return `On commence par la pièce qui vaut le plus : ${parts[0]} centimes. On ajoute le reste : ${steps.join(" ; ")}. Il y a <b>${e} centimes</b>.`;
  },
  llegac_q: p => `Un autocollant coûte <b>${p} centimes</b>. As-tu assez d’argent pour l’acheter ?`,
  llegac_s: (cuenta, e, p) => `${cuenta.replace(/<\/?b>/g, "")} ${e === p ? `Il coûte exactement ${p} centimes : <b>oui</b>, tu as assez.` : e > p ? `${e}, c’est plus que ${p} : <b>oui</b>, tu as assez (et il te restera de l’argent).` : `${e}, c’est moins que ${p} : <b>non</b>, tu n’as pas assez.`}`,
  colores: ["bleues", "rouges", "jaunes"],
  coloresM: ["bleus", "rouges", "jaunes"],
  dos_q: w => `Combien y a-t-il de <b>${w}</b> ?`,
  // la forme et la couleur ensemble : « triangles rouges »
  dos_w: (cosa, color) => `${cosa} ${color}`,
  palotes_q: "Quel nombre montrent ces bâtons ?",
  palotes_s: n => {
    const g = Math.floor(n / 5), r = n % 5, fives = Array.from({ length: g }, (_, i) => 5 * (i + 1)).join(", ");
    if (!g) return `Il n’y a aucun groupe complet. On compte les bâtons : ${desde(0, n)}. Il y en a <b>${n}</b>.`;
    return `${g === 1 ? "Il y a un groupe complet : 5" : `Chaque groupe complet vaut 5 : ${fives}`}.${r ? ` On continue avec les bâtons seuls : ${desde(5 * g, n)}.` : ""} Il y en a <b>${n}</b>.`;
  },
  color_q: c => `Combien y a-t-il de figures <b>${c}</b> ?`,
  figuras_de: c => `figures ${c}`,
  clas_s: (n, [w, fem]) => n === 0 ? `On cherche les ${w} : il n’y en a ${fem ? "aucune" : "aucun"}. Il y en a <b>0</b>.` : `On compte seulement les ${w}, ${fem ? "une par une" : "un par un"} : il y en a <b>${n}</b>.`,
  frutas: ["pommes", "poires", "bananes", "oranges"],
  // options de m1.picto (dans le même ordre que frutas), avec une majuscule comme les autres options
  frutas_o: ["Pommes", "Poires", "Bananes", "Oranges"],
  picto_q: f => `Regarde le pictogramme. Combien y a-t-il de dessins pour les <b>${f}</b> ?`,
  picto_s: (f, n) => `Sur la ligne des ${f}, il y a <b>${n}</b> ${n === 1 ? "dessin" : "dessins"}.`,
  pmas_q: "Regarde le pictogramme. De quel fruit y a-t-il le <b>plus</b> ?",
  pmenos_q: "Regarde le pictogramme. De quel fruit y a-t-il le <b>moins</b> ?",
  pmas_s: (f, n, big) => `La ligne la plus ${big ? "longue" : "courte"} est celle des <b>${f}</b>, avec ${n}.`,
  pdif_q: (a, b) => `Regarde le pictogramme. Il y a plus de dessins pour les ${a} que pour les ${b}. Combien de plus ?`,
  ptot_q: "Regarde le pictogramme. Combien y a-t-il de dessins <b>en tout</b> ?",
  ptot_s: (rows, t) => `On compte chaque ligne : ${rows.map(([f, n]) => `${f}, ${n}`).join(" ; ")}. On met tout ensemble : ${rows.map(r => r[1]).join(" + ")} = <b>${t}</b>.`,
  pdif_s: (a, b, r, la, lb) => `${cap(la)} : ${a}. ${cap(lb)} : ${b}. On fait des paires et on compte ce qui reste : ${a} − ${b} = <b>${r}</b> de plus.`,
});

// Calculer dans sa tête (m1.mental)
S.mental_q = (a, b, plus) => `Combien font <b>${a} ${plus ? "+" : "−"} ${b}</b> ? Calcule dans ta tête.`;
S.MT = {
  dec_s: (a, b, r, plus) => `Les dizaines se comptent comme des unités : ${a} ${plus ? "+" : "−"} ${b} = ${r}, donc ${a * 10} ${plus ? "+" : "−"} ${b * 10} = <b>${r * 10}</b>.`,
  uno_s: (n, r, plus) => plus ? `Plus 1, c’est le nombre qui suit : ${n} + 1 = <b>${r}</b>.` : `Moins 1, c’est le nombre d’avant : ${n} − 1 = <b>${r}</b>.`,
  diez_s: (n, r, plus) => `${plus ? "Plus 10, c’est une dizaine de plus (dans le tableau, une ligne plus bas)" : "Moins 10, c’est une dizaine de moins (dans le tableau, une ligne plus haut)"} ; les unités ne changent pas : ${n} ${plus ? "+" : "−"} 10 = <b>${r}</b>.`,
  du_s: (d, u) => `On met ensemble les dizaines et les unités : ${d / 10} ${d === 10 ? "dizaine" : "dizaines"} et ${u} ${u === 1 ? "unité" : "unités"}, cela fait <b>${d + u}</b>.`,
  quitau_s: (n, u, r) => `On enlève ${u === 1 ? "l’unité" : `les ${u} unités`} et il reste les dizaines entières : ${n} − ${u} = <b>${r}</b>.`,
  quitad_s: (n, d, r) => `On enlève ${d === 10 ? "la dizaine" : `les ${d / 10} dizaines`} et ${r === 1 ? "il reste l’unité" : "il reste les unités"} : ${n} − ${d} = <b>${r}</b>.`,
};

// Dessus, dessous, dedans, dehors (m1.posicion1) : sur/sous · dans/hors de · devant/derrière · près/loin · en haut/en bas
S.P1 = {
  q: ["Où est le ballon ?", "Où est le ballon ?", "Où est le ballon ?", "Où est le ballon ?", "Où est le ballon ?"],
  o: [["Sur la table", "Sous la table"], ["Dans la boîte", "Hors de la boîte"], ["Devant la voiture", "Derrière la voiture"],
    ["Près de la maison", "Loin de la maison"], ["Sur l’étagère du haut", "Sur l’étagère du bas"]],
  s: [["Le ballon est posé sur la table : il est <b>dessus</b>.", "Le ballon est par terre, sous la table : il est <b>dessous</b>."],
    ["Le ballon est rangé dans la boîte : il est <b>dedans</b>.", "Le ballon n’est pas rangé dans la boîte : il est <b>dehors</b>."],
    ["La voiture regarde vers le ballon (c’est de ce côté que sont ses phares) : le ballon est <b>devant</b>.", "Le ballon est du côté de l’arrière de la voiture, à l’opposé des phares : il est <b>derrière</b>."],
    ["Le ballon touche presque la maison : il est <b>près</b>.", "Entre le ballon et la maison, il y a beaucoup de place : il est <b>loin</b>."],
    ["Le ballon est sur l’étagère du haut : il est <b>en haut</b>.", "Le ballon est sur l’étagère près du sol : il est <b>en bas</b>."]],
};

// Droite et gauche (m1.lado)
S.LD = {
  fr: ["la pomme", "la poire", "la banane", "l’orange"],
  fila_q: (f, right) => `Dans cette rangée, quel fruit est juste à <b>${right ? "droite" : "gauche"}</b> ${de(f)} ?`,
  fila_s: (f, r, right) => `On regarde la rangée comme quand on lit : la gauche, c’est le côté par où on commence, et la droite, le côté où on finit. ${right ? "Après" : "Avant"} ${f}, il y a <b>${r}</b>.`,
  nombres: ["Anna", "Léo", "Sarah", "Omar", "Mei", "Hugo", "Nora", "Isaac"],
  frente_q: (n, right) => `${n} est face à toi et lève la main <b>${right ? "droite" : "gauche"}</b>. De quel côté la vois-tu ?`,
  frente_o: ["À ma gauche", "À ma droite"],
  frente_s: (n, right) => `Quand quelqu’un est face à toi, les côtés s’inversent, comme dans un miroir : sa main ${right ? "droite" : "gauche"} est à ta <b>${right ? "gauche" : "droite"}</b>.`,
};

// Premier, deuxième, troisième (m1.ordinal)
S.OC = {
  ord: ["premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième"],
  // la course : « la voiture rouge arrive première » (féminin ; gen/mat1.js prend ordC s’il existe)
  ordC: ["première", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième"],
  col: ["rouge", "bleue", "verte", "jaune", "violette", "orange"],
  meta: "ARRIVÉE",
  paso: (c, o) => `${/^[aeiou]/.test(c) ? "l’" : "la "}${c}, ${o}`,
  carrera_s: (steps, c, o) => `On compte à partir de l’arrivée : ${pv(steps)}. La voiture ${c} arrive <b>${o}</b>.`,
  lugar_q: c => `Course de petites voitures ! L’arrivée, c’est le drapeau à damier. À quelle place arrive la voiture <b>${c}</b> ?`,
  color_q: o => `Course de petites voitures ! L’arrivée, c’est le drapeau à damier. De quelle couleur est la voiture qui arrive <b>${o}</b> ?`,
  lee_q: n => `Comment se lit <b>${ab(n)}</b> ?`,
  lee_s: (n, o, w) => `${ab(n)}, c’est la place ${n} : il se lit « <b>${o}</b> ». « ${cap(w)} » dit combien il y en a, pas la place.`,
  esc_q: o => `Comment s’écrit en chiffres « <b>${o}</b> » ?`,
  esc_s: (o, n) => `${cap(o)}, c’est la place ${n} : il s’écrit <b>${ab(n)}</b>, avec le nombre et un petit « ${n === 1 ? "er" : "e"} » en haut.`,
  desp_q: o => `Quel mot vient juste <b>après</b> « ${o} » ?`,
  ant_q: o => `Quel mot vient juste <b>avant</b> « ${o} » ?`,
  sig_s: (seq, o, r, after) => `On compte : ${seq}. ${after ? "Après" : "Avant"} « ${o} », il y a <b>${r}</b>.`,
  ult_q: n => `Dans une file, il y a ${n} enfants. À quelle place est le dernier ?`,
  ult_s: (n, o) => `S’il y a ${n} enfants, le dernier est à la place ${n} : il est <b>${o}</b>.`,
  dias: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  dia_q: o => `La semaine, c’est : lundi, mardi, mercredi, jeudi, vendredi, samedi et dimanche. Quel est le <b>${o}</b> jour ?`,
  dial_q: d => `La semaine, c’est : lundi, mardi, mercredi, jeudi, vendredi, samedi et dimanche. À quelle place est <b>${d}</b> ?`,
  dia_s: (list, d, o) => `On compte à partir de lundi : ${pv(list)}. Le ${o} jour, c’est <b>${d}</b>.`,
};

// Lignes ouvertes et fermées (m1.lineas)
S.LN = {
  ac_q: "Comment est cette ligne ?",
  ac_o: ["Ouverte", "Fermée"],
  abie_s: "Elle a deux bouts : elle commence à un endroit et finit à un autre. C’est une ligne <b>ouverte</b>.",
  hueco_s: "Elle se ferme presque, mais il reste un petit trou ! Les bouts ne se touchent pas : c’est une ligne <b>ouverte</b>.",
  cerr_s: "Elle n’a pas de bouts : elle fait le tour et revient au même point. C’est une ligne <b>fermée</b>.",
  rc_q: "Cette ligne est-elle droite ou courbe ?",
  rc_o: ["Droite", "Courbe"],
  rc_s: ["Elle va toujours dans la même direction, sans tourner, comme le bord d’une règle : c’est une ligne <b>droite</b>.", "Elle se courbe, comme le chemin d’un escargot : c’est une ligne <b>courbe</b>."],
  corral_q: ["La clôture de l’enclos est une ligne fermée. Combien de moutons y a-t-il <b>dedans</b> ?", "La clôture de l’enclos est une ligne fermée. Combien de moutons y a-t-il <b>dehors</b> ?", "Combien de moutons y a-t-il <b>en tout</b>, dedans et dehors ?"],
  corral_s: [(a, o, r) => `On compte les moutons qui sont dans l’enclos : il y en a <b>${r}</b>.`, (a, o, r) => `On compte les moutons qui sont hors de l’enclos : il y en a <b>${r}</b>.`, (a, o, r) => `Dedans, il y en a ${a} et dehors, ${o} : ${a} + ${o} = <b>${r}</b>.`],
  let_q: "Lequel s’écrit avec une ligne <b>fermée</b> ?",
  let_s: g => `${g === "O" ? "La lettre O" : "Le chiffre 0"} fait tout le tour et se ferme : c’est une ligne <b>fermée</b>. Les autres ont des bouts : ce sont des lignes ouvertes.`,
  bank_q: w => `Comment est ${w} ?`,
  bank_o: [["Une ligne droite", "Une ligne courbe"], ["Une ligne ouverte", "Une ligne fermée"]],
  bank_s: [[w => `${cap(w)} ne tourne pas : c’est une ligne <b>droite</b>.`, w => `${cap(w)} se courbe : c’est une ligne <b>courbe</b>.`],
    [w => `${cap(w)} commence à un endroit et finit à un autre, avec deux bouts : c’est une ligne <b>ouverte</b>.`, w => `${cap(w)} fait le tour et revient au même point, sans bouts : c’est une ligne <b>fermée</b>.`]],
  // [chose, 0 droite/courbe · 1 ouverte/fermée, réponse]
  // (un 4e élément, s’il y en a un, est la solution propre à cette chose)
  bank: [["le bord d’une règle", 0, 0], ["un côté d’une feuille de papier", 0, 0], ["un fil bien tendu entre deux clous", 0, 0], ["la trace d’un escargot qui tourne en rond", 0, 1], ["un arc-en-ciel", 0, 1],
    ["le chemin d’un ballon qui rebondit", 0, 1], ["le chemin que tu dessines de ta maison à l’école", 1, 0], ["un lacet de chaussure dénoué", 1, 0], ["la lettre C", 1, 0], ["le chiffre 2", 1, 0],
    ["le bord d’une pièce de monnaie", 1, 1], ["un cerceau", 1, 1], ["la clôture d’un enclos sans aucun trou", 1, 1], ["la ligne que tu traces autour de ta main jusqu’à revenir au point de départ", 1, 1, "Tu fais le tour de ta main et tu reviens au point de départ : il ne reste aucun bout. C’est une ligne <b>fermée</b>."], ["la lettre O", 1, 1]],
};

// Hier, aujourd’hui et demain (m1.ayerhoy)
S.AH = {
  dias: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  q: [x => `Si aujourd’hui, c’est <b>${x}</b>, quel jour serons-nous demain ?`, x => `Si aujourd’hui, c’est <b>${x}</b>, quel jour étions-nous hier ?`, x => `Hier, c’était <b>${x}</b>. Quel jour sommes-nous aujourd’hui ?`, x => `Demain, ce sera <b>${x}</b>. Quel jour sommes-nous aujourd’hui ?`],
  s: [(x, r) => `Demain, c’est le jour d’après. Après ${x}, il y a <b>${r}</b>.`, (x, r) => `Hier, c’est le jour d’avant. Avant ${x}, il y a <b>${r}</b>.`,
    (x, r) => `Aujourd’hui, c’est le jour qui vient après hier. Après ${x}, il y a <b>${r}</b>.`, (x, r) => `Aujourd’hui, c’est le jour qui vient avant demain. Avant ${x}, il y a <b>${r}</b>.`],
  partes: ["le matin", "l’après-midi", "le soir"],
  partes_o: ["Le matin", "L’après-midi", "Le soir"],
  parte_q: (p, after) => `Quel moment de la journée vient juste <b>${after ? "après" : "avant"}</b> ${p} ?`,
  parte_s: (p, r, after) => `La journée, c’est : le matin, l’après-midi, puis le soir. ${after ? "Après" : "Avant"} ${p}, il y a <b>${r}</b>.`,
  act: [["on prend le petit-déjeuner", 0], ["on se réveille pour aller à l’école", 0], ["on prend le goûter", 1], ["on dîne", 2], ["on voit la lune et les étoiles", 2], ["on met son pyjama pour dormir", 2]],
  act_q: w => `Quand est-ce qu’${w} ?`,
  act_o: ["Le matin", "L’après-midi", "Le soir"],
  act_s: (w, r) => `${cap(w)} <b>${r}</b>. La journée, c’est : le matin, l’après-midi, puis le soir.`,
  orden: [["mettre tes chaussettes", "mettre tes chaussures"], ["planter la graine", "voir la fleur"], ["te réveiller", "te lever"], ["te mouiller sous la douche", "te sécher avec la serviette"],
    ["mettre le dentifrice sur la brosse", "te brosser les dents"], ["prendre le petit-déjeuner", "dîner"], ["ouvrir le cadeau", "jouer avec le nouveau jouet"], ["mettre ton pyjama", "t’endormir"], ["remplir le verre", "boire l’eau"], ["casser l’œuf", "faire l’omelette"]],
  orden_q: (first, x, y) => `Qu’est-ce qui vient <b>${first ? "avant" : "après"}</b> : ${x} ou ${y} ?`,
  orden_s: (a, b) => `<b>D’abord</b>, ${a}, et <b>ensuite</b>, ${b}. Dans l’autre sens, c’est impossible !`,
};

// Contient plus, contient moins (m1.capacidad)
S.CP = {
  vaso_q: "Comment est ce verre ?",
  vaso_o: ["Plein", "À moitié plein", "Vide"],
  vaso_s: ["Il y a de l’eau jusqu’en haut : il est <b>plein</b>.", "Il y a de l’eau jusqu’à la moitié : il est <b>à moitié plein</b>.", "Il n’y a pas du tout d’eau : il est <b>vide</b>."],
  recs: ["la carafe", "la bouteille", "le seau", "l’arrosoir", "la marmite", "la casserole"],
  jarras: ["la carafe rouge", "la carafe bleue", "la carafe verte"],
  // [récipient, nombre minimum et maximum de verres qu’il est crédible d’y verser]
  quedan_r: [["la bouteille", 3, 6], ["la carafe", 3, 8], ["la casserole", 5, 10], ["la marmite", 6, 10], ["l’arrosoir", 6, 10], ["le seau", 8, 10]],
  en: r => `Dans ${r}`,
  medir_q: r => `On remplit ${r} d’eau et on la verse dans des verres tous pareils. On obtient ces verres pleins. Combien de verres d’eau contient ${r} ?`,
  medir_s: n => `On compte les verres pleins : cela fait <b>${n}</b> verres.`,
  comp_q: (rs, ns, more) => `${cap(rs[0])} contient ${ns[0]} verres d’eau${rs.length > 2 ? ` ; ${rs[1]}, ${ns[1]}, et ${rs[2]}, ${ns[2]}` : ` et ${rs[1]}, ${ns[1]}`}. Dans laquelle peut-on mettre le <b>${more ? "plus" : "moins"}</b> d’eau ?`,
  comp_s: (rs, ns, j, more) => `${ns[j]} est le nombre le plus ${more ? "grand" : "petit"} : c’est <b>dans ${rs[j]}</b> qu’on peut mettre le ${more ? "plus" : "moins"} d’eau.`,
  dif_q: (r1, a, r2, b) => `${cap(r1)} contient ${a} verres d’eau et ${r2}, ${b}. Combien de verres de plus contient ${r1} ?`,
  dif_s: (r1, a, r2, b) => `${a} − ${b} = <b>${a - b}</b>. ${cap(r1)} contient ${a - b === 1 ? "1 verre" : `${a - b} verres`} de plus.`,
  quedan_q: (r, n, u) => `${cap(r)} contient ${n} verres d’eau. Tu remplis ${r} et tu verses son eau dans des verres. Tu as déjà rempli ${u === 1 ? "1 verre" : `${u} verres`}. Combien de verres vas-tu encore remplir ?`,
  quedan_s: (n, u) => `Son eau remplit ${n} verres en tout et tu en as déjà rempli ${u} : ${n} − ${u} = <b>${n - u}</b> ${n - u === 1 ? "verre" : "verres"} de plus.`,
  pares: [["une baignoire", "une tasse"], ["un seau", "un verre"], ["une piscine", "une baignoire"], ["une assiette creuse", "une cuillère"], ["une carafe", "un verre"], ["une casserole", "une tasse"], ["un arrosoir", "un verre"], ["une grande bouteille", "une cuillère"]],
  pares_q: (a, b, more) => `Dans quoi peut-on mettre le <b>${more ? "plus" : "moins"}</b> d’eau : dans ${a} ou dans ${b} ?`,
  pares_s: (big, small) => `On peut mettre beaucoup plus d’eau dans ${big} que dans ${small}.`,
};

// Plus lourd, plus léger (m1.pesar)
S.PS = {
  nom: { sandia: "pastèque", melon: "melon", botella: "bouteille d’eau", piedra: "pierre", libro: "livre", manzana: "pomme", naranja: "orange", fresa: "fraise", lapiz: "crayon", pluma: "plume", hoja: "feuille", globo: "ballon", pelota: "ballon de plage" },
  art: { sandia: "la pastèque", melon: "le melon", botella: "la bouteille d’eau", piedra: "la pierre", libro: "le livre", manzana: "la pomme", naranja: "l’orange", fresa: "la fraise", lapiz: "le crayon", pluma: "la plume", hoja: "la feuille", globo: "le ballon de baudruche", pelota: "le ballon de plage" },
  mas_q: "Regarde la balance. Qu’est-ce qui est le <b>plus lourd</b> ?",
  menos_q: "Regarde la balance. Qu’est-ce qui est le <b>plus léger</b> ?",
  bal_s: (h, l, big) => `Le plateau qui descend est celui ${du(h)} : ${h} pèse <b>plus</b> et ${l} pèse <b>moins</b>.${big ? ` Et pourtant, ${l} prend plus de place ! Ce qui est gros n’est pas toujours le plus lourd.` : ""}`,
  // [avec l’article, pour le dessin, « un… »]
  toys: [["le robot", "robot", "un robot"], ["la petite voiture", "voiture", "une petite voiture"], ["le nounours", "nounours", "un nounours"], ["le ballon", "ballon", "un ballon"], ["le camion", "camion", "un camion"], ["la poupée", "poupée", "une poupée"]],
  cubos_q: t => `La balance est en équilibre. Combien de cubes pèse ${t} ?`,
  cubos_s: (t, n) => `En équilibre, cela veut dire que les deux plateaux sont à la même hauteur : ${t} pèse autant que <b>${n}</b> cubes.`,
  cmp_q: (a, x, b, y, more) => `${cap(a)} est en équilibre avec ${x} cubes et ${b}, avec ${y} cubes. Qu’est-ce qui est le <b>${more ? "plus lourd" : "plus léger"}</b> ?`,
  cmp_s: (t, mx, mn, more) => `${mx} cubes, c’est plus que ${mn}. C’est <b>${t}</b> qui pèse le ${more ? "plus" : "moins"}.`,
  dif_q: (a, x, b, y, h, l) => `${cap(a)} est en équilibre avec ${x} cubes et ${b}, avec ${y} cubes. ${cap(h)} pèse plus que ${l}. Combien de cubes de plus ?`,
  dif_s: (mx, mn, h, l) => `${cap(h)} : ${mx} cubes. ${cap(l)} : ${mn} cubes. ${mx} − ${mn} = <b>${mx - mn}</b> ${mx - mn === 1 ? "cube" : "cubes"} de plus.`,
  sin_q: (a, b, more) => `Qu’est-ce qui est le <b>${more ? "plus lourd" : "plus léger"}</b> : ${a} ou ${b} ?`,
  sin_s: (h, l, big) => `${cap(h)} pèse plus que ${l} : si tu les mets sur une balance, c’est le plateau ${du(h)} qui descend.${big ? ` Et pourtant, ${l} prend plus de place !` : ""}`,
};

// Tours et parcours (m1.giros)
const HACIA = { R: "vers la droite", L: "vers la gauche", U: "vers le haut", D: "vers le bas" };
const cases = n => n === 1 ? "1 case" : `${n} cases`;
S.GR = {
  gira: ["Elle tourne à droite", "Elle tourne à gauche", "Elle fait un demi-tour", "Elle fait un tour complet"],
  otra: "elle fait encore un demi-tour",
  y: (a, b) => `${a}, puis ${b}`,
  paso: (t, d) => `${cap(t)} : maintenant, elle regarde ${d}.`,
  dirs: ["Vers le haut", "Vers la droite", "Vers le bas", "Vers la gauche"],
  giro_q: i => `Sur le dessin, Mica regarde vers le haut. ${i}. Où regarde-t-elle maintenant ?`,
  giro_s: (steps, d) => `${steps} À la fin, Mica regarde <b>${d}</b>.`,
  hacia: HACIA,
  // 3 cases vers la droite et 2 vers le haut
  cuenta: seq => {
    const g = [];
    seq.forEach(m => { if (g.length && g[g.length - 1][0] === m) g[g.length - 1][1]++; else g.push([m, 1]); });
    const parts = g.map(([m, n], i) => `${i ? n : cases(n)} ${HACIA[m]}`);
    return parts.length > 1 ? parts.slice(0, -1).join(", ") + " et " + parts[parts.length - 1] : parts[0];
  },
  flechas_q: "Mica est sur la case rose. Quelles flèches l’emmènent jusqu’à la fleur ? (Chaque flèche, c’est une case.)",
  flechas_s: c => `Depuis le départ, Mica doit avancer de ${c}. Chaque flèche, c’est une case.`,
  llega_q: a => `Mica part de la case rose et suit ces flèches : <b>${a}</b>. Où arrive-t-elle ?`,
  premios: ["à la fleur", "à la feuille", "au champignon"],
  premios_o: ["À la fleur", "À la feuille", "Au champignon"],
  llega_s: (c, p) => `Mica avance de ${c} : elle arrive <b>${p}</b>.`,
  cuantos_q: (a, h) => `Un robot suit ces flèches : <b>${a}</b>. De combien de cases avance-t-il ${h} ?`,
  cuantos_s: (f, n, h) => `On compte les flèches ${f} : il y en a ${n}. Il avance de <b>${n}</b> ${n === 1 ? "case" : "cases"} ${h}.`,
  total_q: a => `Un robot suit ces flèches : <b>${a}</b>. De combien de cases avance-t-il en tout ?`,
  total_s: n => `Chaque flèche, c’est une case. On compte toutes les flèches : <b>${n}</b>.`,
};

// Estimer des quantités (m1.estimar)
S.ES = {
  objs: [["boutons", 0], ["billes", 1], ["pinces à linge", 1], ["pois chiches", 0], ["macaronis", 0]],
  nombres: ["Mei", "Hugo", "Léo", "Anna", "Sarah", "Omar", "Isaac", "Lucie"],
  canicas: "billes",
  unos: t => `Environ ${t}`,
  mont_q: o => `Le groupe entouré contient 10 ${o}. Combien ${de(o)} y a-t-il à peu près dans le gros tas ?`,
  mont_s: (g, seq, t, n) => `Le tas, c’est comme ${g} groupes de 10 : ${seq}. Il y en a <b>environ ${t}</b>. (Si on les compte, il y en a ${n} : c’est très proche !)`,
  pun_q: (o, f, p) => `Dans une poignée, il y a environ 10 ${o}. Combien ${de(o)} y a-t-il, à peu près, dans ${p} poignées ?`,
  pun_s: (seq, t, o) => `On compte de 10 en 10 : ${seq}. Il y a environ <b>${t}</b> ${o}.`,
  grup_q: (o, f, g, s) => `Tu as un tas ${de(o)}. Tu fais des groupes de 10 : tu obtiens ${g} groupes et il en reste ${s} en plus. Combien ${de(o)} y a-t-il en tout ?`,
  grup_s: (g, s, t) => `${g} groupes de 10, cela fait ${g * 10}, et ${s} de plus : ${g * 10} + ${s} = <b>${t}</b>.`,
  quien_q: (o, f, a, e1, b, e2, n) => `${a} dit qu’il y a environ ${e1} ${o} dans le bocal et ${b} dit qu’il y en a environ ${e2}. On les compte : il y en a ${n}. Qui a le mieux estimé ?`,
  quien_s: (n, g, b, who) => `${n} est beaucoup plus près de ${g} que de ${b} : c’est <b>${who}</b> qui a le mieux estimé.`,
  bien_q: (o, f, a, e, n) => `${a} dit qu’il y a environ ${e === 1000 ? "mille" : e} ${o} dans la boîte. On les compte : il y en a ${n}. Est-ce une bonne estimation ?`,
  bien_o: ["Oui : c’est très proche", "Non : c’est très loin"],
  bien_s: (e, n, ok) => ok ? `Estimer, c’est dire un nombre proche. ${n} est très proche de ${e} : c’est une <b>très bonne</b> estimation !` : `${e === 1000 ? "Mille" : e} est très loin de ${n} : <b>non</b>, ce n’est pas une bonne estimation. Il faut bien regarder et comparer avec un groupe de 10.`,
};
})();
