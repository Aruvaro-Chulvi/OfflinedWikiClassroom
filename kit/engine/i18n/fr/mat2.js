/* WikiAula — textes de gen/mat2.js (Mathématiques, CE1), en français de France.
   COMPLET : toutes les clés de S.m2. Les blocs du CM1 (m2.azar, m2.simetria) et du CE2 (m2.mental, m2.tablas)
   sont gardés tels quels ; le reste a été ajouté pour le CE1 (mat2, agent G).
   Typographie : espace fine insécable (U+202F) avant ; : ! ?, espace insécable (U+00A0) dans les guillemets et
   avant les unités (5 cm, 3 €). Aucun nombre de 4 chiffres n’arrive sans format (sauf l’année du calendrier, 2027) :
   pas d’enveloppement. Horloge numérique sans a.m./p.m. (S.ampm = false : « 4:15 »). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m2 = G.m2 || {};
Object.assign(S, {
  // m2.simetria
  sim_q: "Si tu plies la feuille le long de la ligne rouge, les deux moitiés se superposent-elles ? (Le dessin est-il symétrique ?)",
  sim_o: ["Oui", "Non"],
  sim_s: ["Si on plie la feuille le long de la ligne rouge, les deux côtés se superposent exactement : <b>oui</b>, le dessin est symétrique.", "Si on plie le long de la ligne rouge, il y a au moins un carreau qui ne tombe pas sur son symétrique : <b>non</b>, le dessin n’est pas symétrique."],
  // m2.azar (couleurs au féminin : une boule rouge, bleue, verte, jaune ; pluriel en -s)
  bolas: ["rouge", "bleue", "verte", "jaune"],
  azar_q: c => `Sans regarder, on tire une boule du sac. Tirer une boule <b>${c}</b>, c’est…`,
  azar_o: ["Certain", "Possible", "Impossible"],
  azar_s: [c => `Toutes les boules sont de cette couleur : c’est <b>certain</b>.`, c => `Il y a des boules ${c}s et des boules d’autres couleurs : elle peut sortir ou non. C’est <b>possible</b>.`, c => `Il n’y a aucune boule ${c} dans le sac : c’est <b>impossible</b>.`],
  azar_mucho: (m, o, many) => many ? `Il y a beaucoup de boules ${m}s, mais il y a aussi une boule ${o} qui pourrait sortir : c’est <b>possible</b>, mais pas certain.` : `Il n’y a qu’une boule ${o}, mais elle est dans le sac et elle pourrait sortir : c’est <b>possible</b>, même s’il est plus facile de tirer une boule ${m}.`,
});
// ── Ajouté pour le CE2 (mat3, agent G) : m2.mental et m2.tablas ──
const de2 = s => /^[aeiouyéèêâîôœh]/i.test(s) ? "d’" + s : "de " + s;
Object.assign(S, {
  // m2.mental
  suma_q: (a, b) => `Combien font <b>${a} + ${b}</b> ?`,
  resta_q: (a, b) => `Combien font <b>${a} − ${b}</b> ?`,
  ment_s: [
    (a, t, r) => `Ajouter des dizaines entières, c’est rapide : seules les dizaines changent. On avance de 10 en 10 à partir de ${a} : ${Array.from({ length: t / 10 }, (_, i) => a + 10 * (i + 1)).join(", ")}. ${a} + ${t} = <b>${r}</b>.`,
    (a, b, c, r) => `Ajouter ${b}, c’est presque comme ajouter ${c} : j’ajoute ${c} et j’enlève 1, parce que j’ai ajouté 1 de trop. ${a} + ${c} = ${a + c}, et ${a + c} − 1 = <b>${r}</b>.`,
    (a, b, r) => { const t = Math.round(b / 10) * 10, d = t - b; return d > 0
      ? `Soustraire ${b}, c’est presque comme soustraire ${t} : j’enlève ${t} et je rajoute ${d}, parce que j’ai enlevé ${d} de trop. ${a} − ${t} = ${a - t}, et ${a - t} + ${d} = <b>${r}</b>.`
      : `Soustraire ${b}, c’est soustraire ${t} et enlever encore ${-d}. ${a} − ${t} = ${a - t}, et ${a - t} − ${-d} = <b>${r}</b>.`; },
    (x, y) => `Regarde les dizaines : ${x / 10} + ${y / 10} = 10. Donc ${x} et ${y} sont des « compléments à 100 » : ensemble, ils font <b>100</b>.`],
  ment_partir: (dx, dy, ux, uy, r) => `On décompose les nombres. Dizaines : ${dx} + ${dy} = ${dx + dy}. Unités : ${ux} + ${uy} = ${ux + uy}. Ensemble : ${dx + dy} + ${ux + uy} = <b>${r}</b>.`,
  // m2.tablas
  hueco_q: e => `Quel nombre faut-il écrire dans la case vide ? <b>${e}</b>`,
  mult_q: e => `Combien font <b>${e}</b> ?`,
  // « a × b » se lit « a fois b ». La solution utilise l’astuce de la table (t) qu’enseigne la leçon, dans l’ordre de la question
  mult_s: (a, b, r, t) => {
    const head = `${a} × ${b} = <b>${r}</b>. `;
    if (a === 0 || b === 0) return head + "(Tout nombre multiplié par 0 donne 0.)";
    if (a === 1 || b === 1) return head + "(Multiplier par 1 ne change pas le nombre.)";
    if (t === undefined || (a !== t && b !== t)) t = b;
    let m = b === t ? a : b, second = b === t;   // second : la table est le second nombre (a × 6 : « a fois 6 »)
    if (t >= 6 && t !== 10 && (m === 2 || m === 10)) { [t, m] = [m, t]; second = !second; }   // 6 × 2, 10 × 7… : plus simple avec la table facile
    const x = second ? `${m} × ` : "", y = second ? "" : ` × ${m}`, P = k => `${x}${k}${y}`;   // P(5) → « 4 × 5 » ou « 5 × 4 », dans l’ordre de la question
    const sum = (n, v) => Array(n).fill(v).join(" + ");
    let w;
    if (t === 2) w = `C’est le double de ${m} : ${m} + ${m} = ${r}.`;
    else if (t === 10) w = second ? `${m} dizaines, c’est ${r}.` : `L’ordre ne compte pas : c’est comme ${m} × 10, ${m} dizaines, ${r}.`;
    else if (t === 3 || t === 5) w = second ? `On compte de ${t} en ${t}, ${m} fois : ${Array.from({ length: m }, (_, i) => t * (i + 1)).join(", ")}.` : `${t} fois ${m} : ${sum(t, m)} = ${r}.`;
    else if (t === 4) w = `${P(2)} = ${2 * m}, puis le double : ${2 * m} + ${2 * m} = ${r}.`;
    else if (t === 8) w = `${P(4)} = ${4 * m}, puis le double : ${4 * m} + ${4 * m} = ${r}.`;
    else if (t === 6) w = `${P(5)} = ${5 * m}, et ${second ? "un de plus dans chaque groupe" : "encore une fois " + m} : ${5 * m} + ${m} = ${r}.`;
    else if (t === 9) w = `${P(10)} = ${10 * m}, et ${second ? "un de moins dans chaque groupe" : "une fois " + m + " de moins"} : ${10 * m} − ${m} = ${r}.`;
    else if (t === 7) w = `${P(5)} = ${5 * m} et ${P(2)} = ${2 * m} ; ${5 * m} + ${2 * m} = ${r}.`;
    else w = `C’est la même chose qu’additionner ${a} fois ${b} : ${sum(a, b)}.`;
    return head + w;
  },
  multh_s: (t, m, r) => m === 0 ? `${t} × <b>0</b> = 0 : tout nombre multiplié par 0 donne 0.` : `On récite la table de ${t} jusqu’à arriver à ${r} : ${Array.from({ length: m }, (_, i) => t * (i + 1)).join(", ")}. Cela fait ${m} ${m === 1 ? "bond" : "bonds"} : ${t} × <b>${m}</b> = ${r}.`,
  // [choses, contenants, (genre, sans usage en français), contenant au singulier]
  paquetes: [["vignettes", "pochettes", 1, "pochette"], ["crayons", "boîtes", 1, "boîte"], ["biscuits", "paquets", 0, "paquet"], ["billes", "sacs", 0, "sac"], ["fraises", "barquettes", 1, "barquette"], ["œufs", "boîtes", 1, "boîte"]],
  pm_q: (m, [obj, cont, , one], t) => (m === 1 ? `Il y a 1 ${one} de ${t} ${obj}.` : `Il y a ${m} ${cont} de ${t} ${obj}.`) + ` Combien ${de2(obj)} y a-t-il en tout ?`,
});
// ── Ajouté pour le CE1 (mat2, agent G) : tous les autres générateurs de m2 ──
const pl2 = (n, a, b) => n < 2 ? a : b;   // 0 et 1 au singulier : 0 dizaine, 1 dizaine, 2 dizaines
const cap2 = s => s.charAt(0).toUpperCase() + s.slice(1);
const que2 = s => /^[aeiouyéèêâîôh]/i.test(s) ? "qu’" + s : "que " + s;
const deA = s => s.startsWith("le ") ? "du " + s.slice(3) : s.startsWith("les ") ? "des " + s.slice(4) : de2(s);   // du tableau, de la porte, d’un bus
const leC = c => /^[aeiouy]/i.test(c) ? "l’" + c : "le " + c;   // le rouge, l’orange
const jr = d => d === 1 ? "1<sup>er</sup>" : String(d);   // le 1er mars
// les heures en chiffres + « heures », comme les leçons et les figures du CE1 (et le CP) : « 3 heures et quart », « midi moins le quart »
const HW2 = ["", "1 heure", "2 heures", "3 heures", "4 heures", "5 heures", "6 heures", "7 heures", "8 heures", "9 heures", "10 heures", "11 heures", "midi"];
const hw2 = h => HW2[h];
// prénoms féminins de m2.dospasos (pour « il » / « elle »)
const FEM2 = new Set(["Lucie", "Sarah", "Nora", "Alice", "Ilona", "Aya", "Mei"]);
const il2 = N => FEM2.has(N) ? "elle" : "il";
const cen = n => pl2(n, "centaine", "centaines"), diz = n => pl2(n, "dizaine", "dizaines"), uni = n => pl2(n, "unité", "unités");
Object.assign(S, {
  // m2.centenas, m2.valor
  bloques_q: "Quel nombre forment ces blocs ? (Plaque = 100, barre = 10, petit cube = 1.)",
  cdu_q: n => `Combien de centaines, de dizaines et d’unités y a-t-il dans le nombre <b>${n}</b> ?`,
  cdu_f: ["Centaines", "Dizaines", "Unités"],
  cdu_s: (n, c, d, u) => `${n} = ${c} ${cen(c)} + ${d} ${diz(d)} + ${u} ${uni(u)} = ${c * 100} + ${d * 10} + ${u}.`,
  descomp_q: (c, d, u) => `Quel nombre a <b>${c} ${cen(c)}, ${d} ${diz(d)} et ${u} ${uni(u)}</b> ?`,
  posn: ["des centaines", "des dizaines", "des unités"],
  valor_q: (n, d) => `Dans le nombre <b>${n}</b>, combien vaut le chiffre <b>${d}</b> ?`,
  valor_s: (d, pos, v) => `Le chiffre ${d} est au rang ${pos}, donc il vaut <b>${v}</b>.`,
  // m2.letras (orthographe de 1990 : tous les mots reliés par des traits d’union)
  letras_q: w => `Écris en chiffres : <b>${w}</b>.`,
  letras2_q: n => `Comment s’écrit en lettres le nombre <b>${n}</b> ?`,
  // les deux parties : « deux-cent » et « trente-quatre »
  letras_s: (n, c, rest, wc, wr, w) => `Première partie, les centaines : ${c} ${cen(c)} → <i>${wc}</i>`
    + (c > 1 ? (rest ? " (sans s, car un autre nombre suit)" : " (avec un s, car rien ne suit)") : "") + ". "
    + (rest === 0 ? "Il n’y a pas d’autre partie : 0 dizaine et 0 unité. " : rest < 10 ? `Deuxième partie : ${rest} → <i>${wr}</i> (0 dizaine : le 0 ne se lit pas). ` : `Deuxième partie : ${rest} → <i>${wr}</i>. `)
    + (rest ? "On relie les parties par un trait d’union : " : "") + `<b>${n}</b> s’écrit <b>${w}</b>.`,
  // une erreur fréquente pour ce nombre (ou null s’il n’y en a pas) : « deux-cent » sans s, « deux-cents-trente », « un-cent-vingt »
  letras_mal: (w, c, rest) => {
    if (c === 1) return rest ? "un-" + w : null;
    if (rest) return w.replace(/cent-/, "cents-");
    return w.replace(/cents$/, "cent");
  },
  // m2.parimpar
  par_o: ["Pair", "Impair"],
  par_q: n => `Le nombre <b>${n}</b> est-il pair ou impair ?`,
  par_s: (n, u, odd, first, trap) => `On regarde seulement le dernier chiffre : ${n} se termine par ${u}, qui est ${odd ? "impair" : "pair"}.${trap ? ` (Peu importe qu’il commence par ${first} : c’est le dernier chiffre qui compte.)` : ""} ${n} est <b>${odd ? "impair" : "pair"}</b>.`,
  parcual_q: even => `Lequel de ces nombres est <b>${even ? "pair" : "impair"}</b> ?`,
  parcual_s: (ns, g, even) => `On regarde le dernier chiffre de chacun : ${ns.map(x => `${x} se termine par ${x % 10}`).join(", ")}. Seul ${g} se termine par un chiffre ${even ? "pair" : "impair"} : <b>${g}</b>.`,
  // m2.centenas : le nombre d’après ou d’avant, avec le matériel base dix
  vecino_q: (n, after) => `Quel nombre vient juste <b>${after ? "après" : "avant"}</b> ${n} ?`,
  vecino_s: ([c, d, u], [c2, d2, u2], after) => {
    const bl = (c, d, u) => `${c} ${pl2(c, "plaque", "plaques")}, ${d} ${pl2(d, "barre", "barres")} et ${u} ${pl2(u, "petit cube", "petits cubes")}`;
    const n = c * 100 + d * 10 + u, r = c2 * 100 + d2 * 10 + u2;
    if (after) return `${n}, c’est ${bl(c, d, u)}. J’ajoute 1 petit cube : 10 petits cubes font 1 barre.${d === 9 ? " Maintenant, il y a 10 barres : elles font 1 plaque." : ""} J’ai maintenant ${bl(c2, d2, u2)} : <b>${r}</b>.`;
    return `${n}, c’est ${bl(c, d, u)}. Pour enlever 1 petit cube, ${d === 0 ? "je casse 1 plaque en 10 barres et 1 barre en 10 petits cubes" : "je casse 1 barre en 10 petits cubes"}, puis j’en enlève 1. Il reste ${bl(c2, d2, u2)} : <b>${r}</b>.`;
  },
  // m2.comparar
  comp_q: (a, b) => `Complète avec &gt;, &lt; ou = : <b>${a} ☐ ${b}</b>`,
  // comme dans la leçon : rang par rang, de gauche à droite, jusqu’à celui qui décide
  comp_s: (a, b, k, da, db) => {
    const C = ["Centaines", "Dizaines", "Unités"], p = da.findIndex((x, i) => x !== db[i]);
    const steps = C.map((c, i) => i < p || p < 0 ? `${c} : ${da[i]} et ${db[i]}, égalité.` : i === p ? `${c} : ${da[i]} et ${db[i]}, ${da[i]} est ${da[i] > db[i] ? "plus grand" : "plus petit"}${p < 2 ? ", c’est décidé !" : "."}` : "").filter(Boolean);
    return k === 2 ? `${steps.join(" ")} Les deux nombres sont égaux : <b>${a} = ${b}</b>.` : `${steps.join(" ")} Donc <b>${a} ${k ? "&lt;" : "&gt;"} ${b}</b>.`;
  },
  mayor_q: s => `Quel est le <b>plus grand</b> nombre ? ${s}`,
  menor_q: s => `Quel est le <b>plus petit</b> nombre ? ${s}`,
  orden_s: (s, r) => `Rangés du plus petit au plus grand : ${s}. La réponse est <b>${r}</b>.`,
  // m2.redondeo
  red_q: n => `Arrondis <b>${n}</b> à la dizaine la plus proche.`,
  red_s: (n, u, r, up) => `On regarde le chiffre des unités : ${u}. ${up ? `${u}, c’est 5 ou plus : on monte à la dizaine suivante` : `${u}, c’est moins de 5 : on descend à la dizaine d’avant`}, <b>${r}</b>.`,
  // m2.sumar : l’addition en colonnes, colonne par colonne, comme dans la leçon
  sc_col: (p, x, y, c, s, other) => {
    const col = ["Unités", "Dizaines", "Centaines"][p], lleva = c ? `, plus 1 de la retenue, ${s}` : "", fin = s >= 10 ? `. Je pose ${s % 10} et je retiens 1.` : ".";
    if (x === null || y === null) return `${col} : ${other} n’en a pas ; ${x === null ? y : x}${lleva}${fin}`;
    return `${col} : ${x} + ${y} = ${x + y}${lleva}${fin}`;
  },
  sc_new: p => `${["Unités", "Dizaines", "Centaines"][p]} : il n’y a rien à additionner ; le 1 de la retenue s’écrit tout seul dans les centaines.`,
  suma_s: (a, b, r, cols, mix) => (mix ? "On place les nombres en partant de la droite : les unités sous les unités et les dizaines sous les dizaines.<br>" : "") + `${cols.join("<br>")}<br>${a} + ${b} = <b>${r}</b>.`,
  // m2.propsuma (et m2.propiedades)
  prop_q: e => `Quel nombre faut-il écrire dans la case vide ? <b>${e}</b>`,
  prop_s: [(a, b) => `Commutativité : l’ordre des termes ne change pas la somme. Dans la case vide, il faut écrire <b>${a}</b>.`, c => `Associativité : on peut commencer par regrouper n’importe quels termes. Les termes sont les mêmes, donc dans la case vide, il faut écrire <b>${c}</b>.`, "Ajouter 0 ne change rien : le nombre reste le même. Dans la case vide, il faut écrire <b>0</b>."],
  ps_orden: (a, b, r) => `L’ordre ne change pas le résultat : ${a} + ${b} = ${b} + ${a}. Des deux côtés, il y a les mêmes nombres, donc dans la case vide, il faut écrire <b>${r}</b>.`,
  ps_amigos_q: s => `Calcule de tête : <b>${s}</b>. (Cherche les compléments à 10.)`,
  ps_amigos_s: (p, q, r, t) => `On regroupe d’abord les compléments à 10 : ${p} + ${q} = 10. Ensuite, 10 + ${r} = <b>${t}</b>.`,
  ps_cero: (a, h) => h === 0 ? `Le nombre reste le même, donc on n’ajoute rien : dans la case vide, il faut écrire <b>0</b>. ${a} + 0 = ${a}.` : `Ajouter 0, c’est n’ajouter rien : le nombre reste le même, <b>${a}</b>.`,
  // m2.saltos
  ser_q: s => `Quel nombre manque dans la suite ? <b>${s}</b>`,
  ser_s: (st, down, full, ans, cross) => `Chaque nombre vaut ${st} de ${down ? "moins" : "plus"} que le précédent : la règle est d’${down ? "enlever" : "ajouter"} ${st}. La suite est ${full}. Il manque le <b>${ans}</b>.`
    + (cross ? " Remarque : quand on passe à une autre centaine, le chiffre des centaines change aussi." : ""),
  torre_q: s => `Regarde les tours : elles ont ${s} petits cubes. Combien de petits cubes aura la tour suivante ?`,
  torre_s: (hs, g, r) => `Chaque tour a ${g} ${pl2(g, "petit cube", "petits cubes")} de plus que la précédente : ${hs.join(", ")}… La suivante en aura ${hs[2]} + ${g} = <b>${r}</b>.`,
  // m2.restar : soustraction en colonnes par compensation, comme au CE2 (« je mets un 1 devant et je retiens 1 »)
  rs_col: (p, top, b0, carry, borrow, r, zeroLast) => {
    const col = ["Unités", "Dizaines", "Centaines"][p];
    const bot = carry ? `en bas, ${b0} + 1 (la retenue) = ${b0 + 1} ; ` : "";
    if (zeroLast) return `${col} : ${bot}${top} − ${top} = 0 (un 0 à gauche ne s’écrit pas).`;
    const btm = b0 + carry;
    if (borrow) return `${col} : ${bot}${top} − ${btm}, c’est impossible : je mets un 1 devant, ${top + 10} − ${btm} = ${r}, et je retiens 1.`;
    return `${col} : ${bot}${top} − ${btm} = ${r}.`;
  },
  resta_s: (a, b, r, steps) => `On pose en colonnes et on commence par les unités. Quand le chiffre du haut est plus petit que celui du bas, je mets un 1 devant et je retiens 1 : la retenue s’ajoute au chiffre du bas de la colonne suivante.<br>${steps.join("<br>")}<br>${a} − ${b} = <b>${r}</b>.`,
  // m2.prueba
  pr_q0: (a, b, d) => `Si ${a} − ${b} = ${d}, combien font <b>${d} + ${b}</b> ?`,
  pr_s0: (d, b, a) => `C’est la preuve de la soustraction : le résultat plus le nombre qu’on a enlevé redonne le premier terme (différence + nombre que l’on soustrait = premier terme). ${d} + ${b} = <b>${a}</b>.`,
  pr_s1: (d, b, a) => `Il manque le premier terme. Je fais le chemin inverse en additionnant ce qui reste et ce qu’on a enlevé : ${d} + ${b} = <b>${a}</b>. Vérification : ${a} − ${b} = ${d}.`,
  pr_s2: (a, d, b) => `Combien ai-je enlevé pour passer de ${a} à ${d} ? Je soustrais : ${a} − ${d} = <b>${b}</b>. Vérification : ${d} + ${b} = ${a}.`,
  // m2.dospasos
  dp_q: [
    (N, a, b, c) => `${N} avait ${a} € dans sa tirelire. ${cap2(il2(N))} a dépensé ${b} € pour un livre, puis on lui a offert ${c} €. Combien d’euros a-t-${il2(N)} maintenant ?`,
    (N, a, b, c) => `Dans un bus, il y a ${a} personnes. À un arrêt, ${b} personnes montent et ${c} descendent. Combien de personnes y a-t-il maintenant dans le bus ?`,
    (N, a, b, c) => `Dans une ferme, il y avait ${a} œufs. On en a vendu ${b} le matin et ${c} l’après-midi. Combien d’œufs reste-t-il ?`,
    (N, a, b, c) => `${N} lit ${a} pages le lundi, ${b} le mardi et ${c} le mercredi. Combien de pages a-t-${il2(N)} lues en tout ?`],
  dp_s: [
    (a, b, c, p, r) => `D’abord, la dépense : ${a} − ${b} = ${p}. Ensuite, le cadeau : ${p} + ${c} = <b>${r}</b>.`,
    (a, b, c, p, r) => `D’abord, des personnes montent : ${a} + ${b} = ${p}. Ensuite, d’autres descendent : ${p} − ${c} = <b>${r}</b>.`,
    (a, b, c, p, r) => `Le matin : ${a} − ${b} = ${p}. L’après-midi : ${p} − ${c} = <b>${r}</b>. Tu peux aussi additionner d’abord les œufs vendus : ${b} + ${c} = ${b + c}, et ${a} − ${b + c} = ${r}. On trouve la même chose !`,
    (a, b, c, p, r) => `${a} + ${b} = ${p}, et ${p} + ${c} = <b>${r}</b>.`],
  // m2.repetida
  grupos_q: (k, n) => `Il y a ${k} groupes pareils. Combien y a-t-il de figures en tout ?`,
  grupos_s: (k, n, sum, r) => `${k} groupes de ${n} : ${sum} = ${k} × ${n} = <b>${r}</b>.`,
  rep_q: (sum, n) => `Écris sous forme de multiplication : <b>${sum}</b> = ☐ × ${n}`,
  rep_s: (sum, k, n, r) => `On additionne <b>${k}</b> fois le nombre ${n} : ${sum} = ${k} × ${n} = ${r}.`,
  dobtri_q: (t, m) => `Quel est le <b>${t === 2 ? "double" : "triple"}</b> de ${m} ?`,
  dobtri_s: (t, m) => `Le ${t === 2 ? "double" : "triple"}, c’est ${t} fois : ${t} × ${m} = ${Array(t).fill(m).join(" + ")} = <b>${t * m}</b>.`,
  filas_q: "Combien y a-t-il de figures ? (Regarde combien il y a de rangées et combien il y en a dans chaque rangée.)",
  filas_s: (k, n, sum, r) => `Il y a ${k} rangées de ${n} : ${k} × ${n} = ${sum} = <b>${r}</b>.`,
  quesuma_q: (k, n) => `Quelle addition est égale à <b>${k} × ${n}</b> ?`,
  quesuma_s: (k, n, s, r) => `${k} × ${n} veut dire « ${k} fois ${n} » : on additionne ${k} fois le nombre ${n}. <b>${s}</b> = ${r}.`,
  // m2.reparto ([choses, féminin] : en français, « combien » et « les » ne changent pas)
  objs: [["bonbons", 0], ["billes", 1], ["vignettes", 1], ["biscuits", 0], ["autocollants", 0], ["crayons", 0]],
  rep2_q: (n, obj, k, fem) => `On partage ${n} ${obj} entre ${k} amis, en parts égales. Combien ${de2(obj)} aura chacun ?`,
  rep2_s: (n, k, r) => `${k} fois quel nombre font ${n} ? On récite la table de ${k} : ${Array.from({ length: r }, (_, i) => `${k} × ${i + 1} = ${k * (i + 1)}`).join(", ")}. Chacun en aura <b>${r}</b> (on le trouve aussi en donnant un objet à chaque ami, tour après tour : ${r} tours).`,
  rep3_q: (n, obj, k, fem) => `On partage ${n} ${obj} entre ${k} amis, en parts égales. Combien ${de2(obj)} aura chacun ? Combien en restera-t-il ?`,
  rep3_f: ["Pour chacun", "Il reste"],
  rep3_s: (n, k, e, r) => `On récite la table de ${k} sans dépasser ${n} : …, ${k} × ${e} = ${k * e}, et ${k} × ${e + 1} = ${k * (e + 1)}, c’est trop. Chacun en aura <b>${e}</b> et il en restera ${n} − ${k * e} = <b>${r}</b>.`,
  grp_q: (n, obj, g, fem) => `On a ${n} ${obj} et on les met dans des sachets de ${g}. Combien de sachets peut-on remplir ?`,
  grp_s: (n, g, k) => `On compte de ${g} en ${g} jusqu’à ${n} : ${Array.from({ length: k }, (_, i) => g * (i + 1)).join(", ")}. Cela fait <b>${k}</b> sachets, car ${k} × ${g} = ${n}.`,
  // m2.fraccion
  fr_pl: ["demis", "tiers", "quarts"],
  fr_igual: "Elles sont pareilles",
  friq_q: w => `Cette barre est-elle partagée en <b>${w}</b> ?`,
  friq_s: (ok, d, w) => ok ? `Elle a ${d} parts et elles sont toutes égales : <b>oui</b>, ce sont des ${w}.` : `Elle a ${d} parts, mais elles ne sont pas égales (il y en a une plus grande) : <b>non</b>, ce ne sont pas des ${w}.`,
  frcmp_q: (a, b) => `Deux pizzas pareilles : l’une est partagée en ${a} parts égales et l’autre en ${b}. Quelle part est la plus grande ?`,
  frcmp_s: (big, small) => `Moins il y a de parts, plus chaque part est grande : <b>${big.toLowerCase()}</b>, c’est plus grand ${que2(small.toLowerCase())}.`,
  fr_q: "Quelle partie de la figure est coloriée ?",
  fr_o: ["Un demi", "Un tiers", "Un quart"],
  fr_s: (d, w) => `La figure est partagée en ${d} parts égales et 1 part est coloriée : <b>${w.toLowerCase()}</b>.`,
  frc_w: ["la moitié", "le tiers", "le quart"],
  frc_q: (w, n) => `Combien vaut <b>${w}</b> de ${n} ?`,
  frc_s: (n, d, r) => `On partage ${n} en ${d} parts égales : dans chaque part, il y a <b>${r}</b>, car ${d} × ${r} = ${n}. Donc ${S.frc_w[d - 2]} de ${n}, c’est ${r}.`,
  // m2.metro
  regla_q: st => st ? "Combien de centimètres mesure la bande ? (Attention : elle ne commence pas à 0 !)" : "Combien de centimètres mesure la bande ?",
  regla_s: (a, b, r) => a ? `Elle commence à ${a} et s’arrête à ${b} : ${b} − ${a} = <b>${r} cm</b>.` : `Elle commence à 0 et s’arrête à ${b} : elle mesure <b>${r} cm</b>.`,
  mcm_q: m => `Combien de centimètres font <b>${m} m</b> ?`,
  mcm_s: (m, r) => `1 mètre = 100 centimètres, donc ${m} m = <b>${r} cm</b>.`,
  mcm2_q: (m, c) => `Combien de centimètres font <b>${m} m et ${c} cm</b> ?`,
  mcm2_s: (m, c, r) => `${m} m = ${m * 100} cm, et ${m * 100} + ${c} = <b>${r} cm</b>.`,
  cmm_q: n => `Combien de mètres et de centimètres font <b>${n} cm</b> ?`,
  cmm_s: (n, m, c) => `100 cm font 1 mètre. ${n} = ${m * 100} + ${c} : ${m * 100} cm, c’est ${m} m, et il reste ${c} cm. Cela fait <b>${m} m et ${c} cm</b>.`,
  // m2.unidad
  medir_cosas: [["la hauteur d’une porte", 0], ["la longueur d’une piscine", 0], ["la hauteur d’un arbre", 0], ["la masse d’une pastèque", 1], ["la masse d’un chien", 1], ["ce que pèse un sac de pommes de terre", 1], ["l’eau d’une baignoire", 2], ["le lait d’une bouteille", 2], ["le jus de fruits d’une carafe", 2]],
  unid_q: w => `Quelle unité utiliserais-tu pour mesurer ${w} ?`,
  unid_o: ["Mètres", "Kilogrammes", "Litres"],
  unid_s: (w, u, k) => [`C’est une longueur (combien ça mesure) : on la mesure en <b>mètres</b>.`, `C’est une masse (combien ça pèse) : on la mesure en <b>kilogrammes</b>.`, `C’est une contenance (combien de liquide on peut y mettre) : on la mesure en <b>litres</b>.`][k],
  // m2.kilolitro
  pesos: [["pommes de terre"], ["oranges"], ["pommes"], ["riz"]],
  kg_q: (a, b, o) => `Un sac ${de2(o)} pèse ${a} kg et un autre sac pèse ${b} kg. Combien de kilos pèsent les deux sacs ensemble ?`,
  kg_s: (a, b, r) => `${a} kg + ${b} kg = <b>${r} kg</b>.`,
  medios_q: n => `Combien de bouteilles d’un demi-litre faut-il pour remplir un bidon de ${n} litres ?`,
  medios_s: (n, r) => `Avec 2 bouteilles d’un demi-litre, on remplit 1 litre. Pour ${n} litres : ${n} × 2 = <b>${r}</b> bouteilles.`,
  litros_q: (a, b) => `Dans un seau, il y avait ${a} litres d’eau, et on en utilise ${b === 1 ? "1 litre" : `${b} litres`} pour arroser. Combien de litres reste-t-il ?`,
  litros_s: (a, b, r) => `${a} − ${b} = <b>${r} ${r === 1 ? "litre" : "litres"}</b>.`,
  // m2.reloj et m2.relojdig : l’horloge à aiguilles (grande aiguille, petite aiguille)
  hr_punto: h => cap2(`${hw2(h)} pile`),
  hr_media: h => cap2(h === 12 ? "midi et demi" : `${hw2(h)} et demie`),
  hr_cuarto: h => cap2(`${hw2(h)} et quart`),
  hr_menos: h => cap2(`${hw2(h)} moins le quart`),
  reloj_q: "Quelle heure indique l’horloge ?",
  // la grande aiguille dit « pile, et quart, et demie ou moins le quart » ; la petite, l’heure
  reloj_s: [
    (r, h) => `La grande aiguille est sur le 12 : c’est l’heure pile. La petite aiguille est juste sur le ${h} : il est <b>${r.toLowerCase()}</b>.`,
    (r, h, nh) => `La grande aiguille est sur le 6 (un demi-tour, 30 minutes) : et demie. La petite aiguille est entre le ${h} et le ${nh} : elle a déjà dépassé le ${h}. Il est <b>${r.toLowerCase()}</b>.`,
    (r, h) => `La grande aiguille est sur le 3 (un quart de tour, 15 minutes) : et quart. La petite aiguille a juste un peu dépassé le ${h} : il est <b>${r.toLowerCase()}</b>.`,
    (r, h, nh) => `La grande aiguille est sur le 9 (45 minutes) : moins le quart. La petite aiguille est presque sur le ${nh} : il manque un quart d’heure pour arriver à ${hw2(nh)}. Il est <b>${r.toLowerCase()}</b>.`],
  // chaque nombre de l’horloge vaut 5 minutes pour la grande aiguille : la table de 5
  min_q: n => `La grande aiguille est sur le <b>${n}</b>. Combien de minutes se sont écoulées depuis l’heure pile ?`,
  min_h: "Écris seulement le nombre de minutes",
  min_s: n => `Chaque nombre de l’horloge vaut 5 minutes. On compte de 5 en 5 du 12 jusqu’au ${n} : ${Array.from({ length: n }, (_, i) => 5 * (i + 1)).join(", ")}. Cela fait <b>${5 * n}</b> minutes : ${n} × 5 = ${5 * n}.`,
  adig_q: "Qu’afficherait une horloge numérique à cette heure-ci ?",
  adig_s: (t, h, m, n) => `La grande aiguille est sur le ${n} : ${m === 0 ? "c’est l’heure pile, 0 minute (sur une horloge numérique, on écrit deux zéros, 00)" : `${n} × 5 = ${m} minutes`}. La petite aiguille ${m === 0 ? `est juste sur le ${h} : l’heure est ${h}` : m === 45 ? `est presque sur le ${h % 12 + 1}, mais elle n’y est pas encore : l’heure est encore ${h}` : `a déjà dépassé le ${h} : l’heure est ${h}`}. On écrit d’abord l’heure puis, après les deux-points, les minutes : <b>${t}</b>.`,
  digw_s: (t, h, m, r) => (m === 45 ? `« Moins le quart » veut dire qu’il n’est pas encore ${hw2(h % 12 + 1)} : l’heure est encore ${h}, et 45 minutes se sont écoulées. ` : "")
    + `On écrit d’abord l’heure, ${h} ; puis, après les deux-points, les minutes : ${["l’heure pile, c’est 0 minute, et on écrit deux zéros, 00", "et quart, c’est 15", "et demie, c’est 30", "moins le quart, c’est 45"][m / 15]}. On écrit <b>${t}</b>.`,
  desp_q: (t, d) => `Une horloge numérique affiche <b>${t}</b>. Qu’affichera-t-elle dans ${d === 15 ? "un quart d’heure" : "une demi-heure"} ?`,
  desp_s: (m0, d, e, t) => `${d === 15 ? "Un quart d’heure, c’est 15 minutes" : "Une demi-heure, c’est 30 minutes"}. J’ajoute les minutes : ${m0} + ${d} = ${e}. L’heure ne change pas : <b>${t}</b>.`,
  dig_q: t => `Une horloge numérique affiche <b>${t}</b>. Quelle heure est-il ?`,
  dur_q: (w, d) => `Un dessin animé commence à ${w} et dure ${d === 15 ? "un quart d’heure" : "une demi-heure"}. À quelle heure se termine-t-il ?`,
  dur_s: (w, d, m, e, end) => `${d === 15 ? "Un quart d’heure, c’est 15 minutes : la grande aiguille avance d’un quart de tour" : "Une demi-heure, c’est 30 minutes : la grande aiguille fait un demi-tour"}, du ${[12, 3, 6, 9][m / 15]} au ${[12, 3, 6, 9][e / 15]}. Il se termine à <b>${end.toLowerCase()}</b>.`,
  digw_q: w => `Comment s’écrit « <b>${w}</b> » sur une horloge numérique ?`,
  dig_s: (t, h, m, r) => `Sur une horloge numérique, on lit d’abord l’heure puis, après les deux-points, les minutes écoulées. Pour ${t}, l’heure est ${h} et les minutes, ${m === 0 ? "00" : m}. `
    + [`0 minute : c’est l’heure pile.`, `15 minutes, c’est un quart d’heure : et quart.`, `30 minutes, c’est une demi-heure : et demie.`, `45 minutes : il manque un quart d’heure pour arriver à ${hw2(h % 12 + 1)}, c’est moins le quart.`][m / 15] + ` Il est <b>${r.toLowerCase()}</b>.`,
  // m2.calendario (semaine du lundi au dimanche, comme en Espagne : le réglage par défaut du générateur)
  cal_tit: (M, y) => `${cap2(M)} ${y}`,   // titre de la page du mois (année sans séparateur de milliers)
  cal_l: ["L", "M", "M", "J", "V", "S", "D"],
  cal_pl: ["lundis", "mardis", "mercredis", "jeudis", "vendredis", "samedis", "dimanches"],
  calw_q: (d, M) => `Regarde la page du mois ${de2(M)}. Quel jour de la semaine est le <b>${jr(d)}</b> ?`,
  // en français, mardi et mercredi commencent tous les deux par M : on dit lequel des deux
  calw_s: (d, l, w) => `Je cherche le ${jr(d)} sur la page et je remonte sa colonne jusqu’à la lettre : c’est ${l === "M" ? `le ${w === "mardi" ? "premier" : "deuxième"} M de la semaine` : `le ${l}`}. Le ${jr(d)} est un <b>${w}</b>.`,
  cal7_q: (w, d, M) => `Aujourd’hui, nous sommes le ${w} ${jr(d)} ${M}. Quel jour du mois serons-nous le ${w} suivant ?`,
  cal7_s: (d, w) => `Une semaine plus tard, c’est de nouveau ${w} : 7 jours de plus. ${d} + 7 = <b>${d + 7}</b>. Sur la page, il est juste en dessous du ${jr(d)}, dans la même colonne.`,
  caln_q: w => `Regarde la page du mois. Combien y a-t-il de <b>${w}</b> dans ce mois ?`,
  caln_s: (w, ds) => `Je cherche la colonne des ${w} et je compte ses nombres : ${ds.join(", ")}. Il y en a <b>${ds.length}</b>.`,
  calf_q: (d1, M, d2) => `Aujourd’hui, nous sommes le ${jr(d1)} ${M}. Dans combien de jours serons-nous le ${d2} ?`,
  calf_s: (d1, d2) => `Je compte sur le calendrier du ${d1 + 1} jusqu’au ${d2} : ${Array.from({ length: d2 - d1 }, (_, i) => d1 + 1 + i).join(", ")}. C’est dans <b>${d2 - d1}</b> jours. (Ou bien : ${d2} − ${d1} = ${d2 - d1}.)`,
  // m2.euros
  din_q: "Combien d’argent y a-t-il ? Écris les euros et les centimes.",
  eur_f: "€",   // étiquette de la case des euros
  cent: "centimes",
  din_s: (e, c) => `On additionne les billets et les pièces en euros (${e} €), puis les pièces en centimes (${c} centimes) : <b>${e} € et ${c} centimes</b>.`,
  // [chose, prix minimum et maximum en centimes]
  tienda: [["Un chewing-gum", 10, 30], ["Un bonbon", 10, 25], ["Une sucette", 30, 60], ["Un crayon", 40, 90], ["Une gomme", 30, 80],
    ["Une pochette de vignettes", 50, 100], ["Une petite brique de jus de fruits", 60, 120], ["Une glace", 120, 190], ["Un petit cahier", 110, 190], ["Une baguette", 60, 120]],
  precio: p => p < 100 ? `${p} centimes` : p % 100 ? `1 € et ${p % 100} centimes` : "1 €",
  cambio_q: (t, p, e) => `${t} coûte ${S.precio(p)} et tu paies avec une pièce de ${e} €. Combien de centimes doit-on te rendre ?`,
  cambio2_q: (t, p, e) => `${t} coûte ${S.precio(p)} et tu paies avec une pièce de ${e} €. Combien doit-on te rendre ? Écris les euros et les centimes.`,
  cambio_s: (pay, p, r) => `${pay / 100} € = ${pay} centimes${p >= 100 ? ` et ${S.precio(p)} = ${p} centimes` : ""}. ${pay} − ${p} = ${r} centimes` + (r >= 100 ? `, c’est-à-dire <b>${S.precio(r)}</b> (100 centimes = 1 €).` : ` : on te rend <b>${r} centimes</b>.`),
  // m2.lineas, m2.poligono
  lin_q: "Quelle sorte de ligne est-ce ?",
  lin_o: ["Droite", "Courbe", "Brisée", "Mixte"],
  lin_s: ["Elle ne tourne jamais : c’est une ligne <b>droite</b>.", "Elle tourne doucement, sans faire de coins : c’est une ligne <b>courbe</b>.", "Elle est faite de morceaux droits mis bout à bout : c’est une ligne <b>brisée</b>.", "Elle a un morceau droit et un morceau courbe : c’est une ligne <b>mixte</b>."],
  lados_q: "Combien de côtés a ce polygone ?",
  lados_s: n => `On compte les côtés un par un, sans en compter un deux fois : ${Array.from({ length: n }, (_, i) => i + 1).join(", ")}. Il en a <b>${n}</b>.`,
  abce_q: "Cette ligne est-elle ouverte ou fermée ?",
  abce_o: ["Ouverte", "Fermée"],
  abce_s: ["Elle a un trou : elle ne se termine pas là où elle commence. Elle est <b>ouverte</b>.", "Si tu la suis avec le doigt, tu reviens au point de départ : elle est <b>fermée</b>."],
  pol_q: "Comment s’appelle ce polygone ?",
  pol_o: ["Triangle", "Quadrilatère", "Pentagone", "Hexagone", "Heptagone", "Octogone"],
  pol_s: (n, w) => `Je compte les côtés : ${Array.from({ length: n }, (_, i) => i + 1).join(", ")}. Il en a ${n} : c’est un <b>${w.toLowerCase()}</b>.`,
  // m2.barras (noms courts : les étiquettes de SVG.bars font 56 px)
  cats: ["football", "danse", "natation", "tennis", "vélo"],
  bar_q: c => `Le diagramme montre le sport préféré des élèves d’une classe. Combien d’élèves ont choisi <b>« ${c} »</b> ?`,
  bar_s: (c, n) => `La barre « ${c} » monte jusqu’à <b>${n}</b>.`,
  barmas_q: "Le diagramme montre le sport préféré des élèves d’une classe. Quel sport a été choisi le <b>plus</b> souvent ?",
  barmenos_q: "Le diagramme montre le sport préféré des élèves d’une classe. Quel sport a été choisi le <b>moins</b> souvent ?",
  barmas_s: (c, big) => `La barre la plus ${big ? "haute" : "basse"} est celle de <b>« ${c} »</b>.`,
  bartot_q: "Le diagramme montre le sport préféré des élèves d’une classe. Combien y a-t-il d’élèves en tout ?",
  bartot_s: (sum, r) => `On additionne toutes les barres : ${sum} = <b>${r}</b>.`,
  bardif_q: (a, b) => `Le diagramme montre le sport préféré des élèves d’une classe. Combien d’élèves de plus ont choisi <b>« ${a} »</b> plutôt que <b>« ${b} »</b> ?`,
  bardif_s: (a, va, b, vb) => `La barre « ${a} » monte jusqu’à ${va} et celle de « ${b} », jusqu’à ${vb}. On compare en soustrayant : ${va} − ${vb} = <b>${va - vb}</b> de plus.`,
  // m2.palotes : dépouillement avec des bâtons (groupes complets de 5, le 5e en travers)
  colores: ["rouge", "bleu", "vert", "jaune", "orange", "violet"],
  pal_q: "Combien de voix ces bâtons indiquent-ils ?",
  pal_s: n => n < 5 ? `On compte les bâtons un par un : <b>${n}</b>.` : n < 10 ? `Il y a un groupe complet, qui vaut 5.` + (n % 5 ? ` Ensuite, ${n % 5} ${pl2(n % 5, "bâton seul", "bâtons seuls")} : 5 + ${n % 5} = <b>${n}</b>.` : ` Il n’y a pas de bâton seul : cela fait <b>${n}</b>.`) : `Chaque groupe complet vaut 5 : ${Array.from({ length: Math.floor(n / 5) }, (_, i) => 5 * (i + 1)).join(", ")}.` + (n % 5 ? ` Ensuite, ${n % 5} ${pl2(n % 5, "bâton seul", "bâtons seuls")} : ${5 * Math.floor(n / 5)} + ${n % 5} = <b>${n}</b>.` : ` Il n’y a pas de bâton seul : cela fait <b>${n}</b>.`),
  paltot_q: "Voici comment une classe a voté pour sa couleur préférée. Combien d’enfants ont voté en tout ?",
  // la liste arrive du générateur sous la forme « rouge, 7; bleu, 9 » : typographie française « rouge : 7 ; bleu : 9 »
  paltot_s: (rows, sum, r) => `D’abord, on transforme les bâtons en nombres (de 5 en 5, puis les bâtons seuls), ce qui donne ${rows.replace(/, /g, " : ").replace(/; /g, " ; ")}. Ensuite, on additionne : ${sum} = <b>${r}</b>.`,
  paldif_s: (a, na, b, nb) => `On compte les bâtons de 5 en 5 : ${leC(a)} en a ${na} et ${leC(b)}, ${nb}. On compare en soustrayant : ${na} − ${nb} = <b>${na - nb}</b> de plus.`,
});
// m2.palotes : « le » / « l’ » devant la couleur, le nom de la couleur en gras (le <b>rouge</b>, l’<b>orange</b>)
S.paluno_q = c => `Voici comment une classe a voté pour sa couleur préférée. Combien de voix a obtenu ${leC(c).replace(c, `<b>${c}</b>`)} ?`;
S.paldif_q = (a, b) => `Voici comment une classe a voté pour sa couleur préférée. Combien de voix de plus a obtenu ${leC(a).replace(a, `<b>${a}</b>`)} que ${leC(b).replace(b, `<b>${b}</b>`)} ?`;
// Réglage : horloge numérique sans a.m./p.m. (l’écran affiche « 4:15 »)
S.ampm = false;
// m2.dospasos : prénoms des problèmes (les féminins sont dans FEM2)
S.dp_nombres = ["Lucie", "Hugo", "Sarah", "Léo", "Nora", "Mathis", "Alice", "Omar", "Ilona", "Baptiste", "Aya", "Isaac", "Mei", "Sacha"];
// m2.dospasos, « faire des achats » : [chose, prix minimum et maximum en euros]
S.compras = [["un album", 6, 12], ["un ballon", 8, 15], ["un puzzle", 5, 12], ["un tee-shirt", 8, 16], ["une trousse", 4, 9], ["un livre", 7, 14], ["un cerf-volant", 9, 18], ["des feutres", 3, 8]];
S.dp_compra_q = (N, c1, a, c2, b, p) => `${N} achète ${c1} à ${a} € et ${c2} à ${b} €, et paie avec un billet de ${p} €. Combien d’euros doit-on lui rendre ?`;
S.dp_compra_s = (a, b, p) => `D’abord, le prix total : ${a} + ${b} = ${a + b} €. Ensuite, la monnaie : ${p} − ${a + b} = <b>${p - a - b} €</b>.`;
// m2.prob : « j’additionne ou je soustrais ? », avec les étapes de la leçon (je comprends, je cherche, je calcule, je vérifie)
S.PB = {
  nombres: [["Lucie", 1], ["Hugo", 0], ["Sarah", 1], ["Léo", 0], ["Nora", 1], ["Mathis", 0], ["Alice", 1], ["Omar", 0], ["Ilona", 1], ["Baptiste", 0], ["Aya", 1], ["Isaac", 0]],
  objs: [["vignettes", 1, 600], ["autocollants", 0, 400], ["billes", 1, 300], ["points", 0, 950]],   // [chose, féminin, maximum crédible]
  q: [
    (N, fN, M, fM, a, b, o, fo) => `${N} a ${a} ${o} et ${M} en a ${b}. Combien ${de2(o)} ont-${fN && fM ? "elles" : "ils"} en tout ?`,
    (N, fN, M, fM, a, b, o, fo) => `${N} avait ${a} ${o} et en donne ${b} à ${M}. Combien lui en reste-t-il ?`,
    (N, fN, M, fM, a, b, o, fo) => `${N} a ${a} ${o} et ${M}, ${b}. Combien ${de2(o)} de plus ${N} a-t-${fN ? "elle" : "il"} ?`,
    (N, fN, M, fM, a, b, o, fo) => `Un album a ${a} emplacements pour des ${o}. ${N} en a déjà collé ${b}. Combien lui en manque-t-il pour le remplir ?`,
    (N, fN, M, fM, a, b, o, fo) => `${N} a ${a} ${o} et ${M} en a ${b} de plus ${fN ? "qu’elle" : "que lui"}. Combien ${de2(o)} ${M} a-t-${fM ? "elle" : "il"} ?`],
  s: [
    (a, b, r, o) => `Je cherche : on réunit, donc j’additionne. Je calcule : ${a} + ${b} = ${r}. En tout, cela fait <b>${r}</b> ${o}.`,
    (a, b, r, o) => `Je cherche : on en donne, donc il en reste moins : je soustrais. Je calcule : ${a} − ${b} = ${r}. Je vérifie : ${r} + ${b} = ${a}. Il en reste <b>${r}</b>.`,
    (a, b, r, o) => `Je cherche : je compare, donc je soustrais le plus petit nombre du plus grand. Je calcule : ${a} − ${b} = ${r}. Je vérifie : ${r} + ${b} = ${a}. Cela fait <b>${r}</b> de plus.`,
    (a, b, r, o) => `Je cherche : combien en manque-t-il ? Donc je soustrais. Je calcule : ${a} − ${b} = ${r}. Je vérifie : ${b} + ${r} = ${a}. Il en manque <b>${r}</b>.`,
    (a, b, r, o, M) => `Je cherche : ${M} en a plus, donc j’additionne (je cherche le nombre le plus grand). Je calcule : ${a} + ${b} = ${r}. ${M} a <b>${r}</b> ${o}.`],
};
// m2.cuerpo (dans l’ordre de SOLIDS de gen/mat2.js ; la sphère pleine est une boule, comme au CE2)
S.cue_o = ["Cube", "Prisme", "Pyramide", "Cylindre", "Cône", "Boule"];
S.cue_why = ["il a 6 faces carrées, toutes pareilles", "il est comme une boîte, avec deux bases pareilles et des faces rectangulaires sur les côtés", "elle a une base et des faces en forme de triangle qui se terminent en pointe",
  "il a deux bases rondes et une partie courbe", "il a une base ronde et il se termine en pointe", "elle est ronde de tous les côtés"];
const fem2 = w => w === "pyramide" || w === "boule";
S.cue_q = "Quel est ce solide ?";
S.cue_s = (w, why) => `C’est ${fem2(w) ? "une" : "un"} <b>${w}</b> : ${why}.`;
S.cue_cosas = [["un dé", 0], ["un glaçon", 0], ["une brique", 1], ["une brique de lait", 1], ["une boîte de céréales", 1], ["une pyramide d’Égypte", 2], ["une boîte de conserve", 3], ["un bâton de colle", 3], ["un cornet de glace", 4], ["un entonnoir retourné", 4], ["un ballon", 5], ["une bille", 5], ["une orange", 5]];
S.cuecosa_q = w => `Quelle forme a ${w} ?`;
S.cuecosa_s = (w, c, why) => `${w} a la forme ${fem2(c) ? "d’une" : "d’un"} <b>${c}</b> : ${why}.`;
S.rueda_q = "Ce solide peut-il rouler ?";
S.rueda_s = (w, rolls, k) => rolls ? `${w === "boule" ? "La boule" : w === "cône" ? "Le cône" : "Le cylindre"} a une partie courbe : <b>oui</b>, ${w === "boule" ? "elle" : "il"} peut rouler${k === 5 ? "" : " (si on le couche)"}.` : `${w === "pyramide" ? "La pyramide" : w === "prisme" ? "Le prisme" : "Le cube"} n’a que des faces planes : <b>non</b>, ${w === "pyramide" ? "elle" : "il"} ne roule pas ; ${w === "pyramide" ? "elle" : "il"} glisse ou reste sur place.`;
// m2.simpareja
S.izq = "à gauche"; S.der = "à droite";
S.sp_q = "Le carré bleu a un symétrique de l’autre côté de la ligne rouge (l’axe). Où se trouve son symétrique ?";
S.sp_o = (n, side) => `${n} ${pl2(n, "carreau", "carreaux")} ${side} de l’axe`;
S.sp_s = (d, from, to) => `On compte les carreaux à partir de l’axe : le carré bleu est à ${d} ${pl2(d, "carreau", "carreaux")}, ${from}. Son symétrique est à la même distance, mais de l’autre côté : <b>${d} ${pl2(d, "carreau", "carreaux")} ${to} de l’axe</b>.`;
// m2.camino
S.cam_h = (n, right) => `${n} ${pl2(n, "carreau", "carreaux")} vers la ${right ? "droite" : "gauche"}`;
S.cam_v = (n, up) => `${n} vers le ${up ? "haut" : "bas"}`;
S.cam_o = (h, v) => `${cap2(h)} et ${v}`;
S.cam_q = "Le robot vert (R) veut aller jusqu’à l’étoile. Quel chemin doit-il suivre ?";
S.cam_s = (h, v) => `À partir du robot, je compte les carreaux jusqu’à la colonne de l’étoile, sans compter celui de départ : ${h}. Ensuite, jusqu’à sa ligne : ${v}. Le chemin est <b>${h} et ${v}</b>.`;
S.camn_q = "Le robot vert (R) va jusqu’à l’étoile : d’abord sur le côté, puis vers le haut ou vers le bas. Combien de carreaux parcourt-il en tout ?";
S.camn_s = (h, v, a, b) => `Sans compter le carreau de départ : ${h} et ${v}. En tout, ${a} + ${b} = <b>${a + b}</b> carreaux.`;
S.camlet_q = (h, v) => `Le robot vert (R) va ${h}, puis ${v}. À quelle lettre arrive-t-il ?`;
S.camlet_s = (h, v, l) => `À partir du robot, sans compter son carreau : ${h}, puis ${v}. Il arrive à la lettre <b>${l}</b>.`;

// m2.ordinal (1er / 1re, 2e… avec H.ord ; « deuxième » est pareil au masculin et au féminin)
const ela2 = f => f ? "la" : "le";
const ilelle = f => f ? "elle" : "il";
S.OD = {
  ordM: ["premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième"],
  ordF: ["première", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième"],
  fig: [["le cercle", 0], ["le carré", 0], ["le triangle", 0], ["l’étoile", 1], ["le cœur", 0], ["le rectangle", 0]],
  col: [["rouge", "rouge"], ["bleu", "bleue"], ["vert", "verte"], ["jaune", "jaune"], ["violet", "violette"]],
  nom: (fig, col) => `${fig} ${col}`,   // « le cercle rouge »
  delante: "toboggan",
  cola_q: (x, back) => `Les figures font la queue pour descendre le toboggan. Quelle place occupe <b>${x}</b> en partant de <b>${back ? "l’arrière" : "l’avant"}</b> ?`,
  cola_s: (x, before, pos, w, back, f) => `${back ? "Derrière" : "Devant"} ${x}, ${before === 0 ? "il n’y a aucune figure" : before === 1 ? "il y a 1 figure" : `il y a ${before} figures`} : en partant de ${back ? "l’arrière" : "l’avant"}, ${ilelle(f)} occupe la place numéro ${pos}. ${cap2(ilelle(f))} est <b>${w}</b>.`,
  lee_q: a => `Comment se lit <b>${a}</b> ?`,
  lee_s: (a, n, f, w) => n === 1 ? `${a}, c’est la place numéro 1 ; les petites lettres « ${f ? "re" : "er"} » en haut sont la fin de « ${w} » : <b>${w}</b>.` : `${a}, c’est la place numéro ${n} ; le petit « e » en haut veut dire « -ième » : <b>${w}</b>.`,
  esc_q: w => `Comment s’écrit en chiffres l’ordinal « <b>${w}</b> » ?`,
  esc_s: (w, n, f, a) => `${cap2(w)}, c’est la place numéro ${n}. On écrit le nombre, puis ${n === 1 ? `les petites lettres « ${f ? "re" : "er"} » en haut, car on dit « ${ela2(f)} ${w} »` : "un petit « e » en haut"} : <b>${a}</b>.`,
  nombres: [["Paul", 0], ["Anna", 1], ["Lucie", 1], ["Hugo", 0], ["Sarah", 1], ["Léo", 0], ["Nora", 1], ["Isaac", 0]],
  delante_q: (x, f, a) => `Dans la file de la cantine, ${x} est ${ela2(f)} ${a}. Combien d’enfants y a-t-il devant ${f ? "elle" : "lui"} ?`,
  delante_s: (p, f) => p === 2 ? `Devant ${f ? "elle" : "lui"}, il n’y a que le 1<sup>er</sup> : <b>1</b> enfant.` : `Devant ${f ? "elle" : "lui"}, il y a les places du 1<sup>er</sup> au ${p - 1}<sup>e</sup> : <b>${p - 1}</b> enfants.`,
  detras_q: (x, f, N, a) => `Dans la file, il y a ${N} enfants et ${x} est ${ela2(f)} ${a} en partant de l’avant. Combien d’enfants y a-t-il derrière ${f ? "elle" : "lui"} ?`,
  detras_s: (N, p, f) => `Il y a ${N} enfants dans la file : ${f ? "elle" : "lui"} et ${p - 1 === 1 ? "celui de devant" : `les ${p - 1} de devant`}, cela fait ${p}. Derrière, il en reste ${N} − ${p} = <b>${N - p}</b>.`,
  desde_q: (x, f, N, a) => `Dans la file, il y a ${N} enfants et ${x} est ${ela2(f)} ${a} en partant de l’avant. Quelle place occupe-t-${ilelle(f)} en partant de l’arrière ?`,
  desde_s: (x, N, p, back, w) => `Derrière ${x}, il y a ${N} − ${p} = ${N - p} ${N - p === 1 ? "enfant" : "enfants"}. En partant de l’arrière, ${x} vient juste après ${N - p === 1 ? "lui" : "eux"} : c’est la place numéro ${back}, <b>${w}</b>.`,
  dias: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  dia_q: w => `En commençant par le lundi, quel est le <b>${w}</b> jour de la semaine ?`,
  dia_s: (list, d, w) => `On compte à partir du lundi : ${list}. Le ${w} jour, c’est le <b>${d}</b>.`,
  meses: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  mes_q: w => `Quel est le <b>${w}</b> mois de l’année ?`,
  mesl_q: m => `Dans l’année, quelle place occupe <b>${m}</b> ?`,
  mes_s: (list, m, w) => `On compte à partir de janvier : ${list}. ${cap2(m)} est le <b>${w}</b> mois de l’année.`,
  ult_q: N => `Dans une course, ${N} coureurs arrivent. Quelle est la place du dernier ?`,
  ult_s: (N, w) => `S’il y a ${N} coureurs, le dernier arrive à la place numéro ${N} : il est <b>${w}</b>.`,
  desp_q: w => `Quel ordinal vient juste <b>après</b> « ${w} » ?`,
  ant_q: w => `Quel ordinal vient juste <b>avant</b> « ${w} » ?`,
  sig_s: (w, a, r, ar, after) => `${cap2(w)}, c’est ${a} ; juste ${after ? "après" : "avant"}, il y a ${ar} : <b>${r}</b>.`,
};

// m2.medirojo (mesurer à vue d’œil : pas, empan, verres, paquets de riz de 1 kg, bouteilles de 1 litre)
S.MO = {
  nombres: [["Sarah", 1], ["Léo", 0], ["Anna", 1], ["Hugo", 0], ["Nora", 1], ["Omar", 0]],
  // [endroit, mètres (min., max.)]
  sitios: [["sa chambre", 3, 5], ["le couloir", 4, 9], ["la cuisine", 3, 5], ["le salon", 4, 7], ["la classe", 6, 9]],
  pasos_q: (x, w, n) => `${x} traverse ${w} en ${n} pas. Si 2 pas font à peu près 1 mètre, combien mesure ${w}, à peu près ?`,
  pasos_s: (n, m, w) => `${n} pas, c’est ${m} paires de pas, et chaque paire fait à peu près 1 mètre : ${w} mesure environ <b>${m}</b> mètres.`,
  // [chose, empans (min., max.)]
  palmos: [["un cahier", 2, 2], ["un coussin", 2, 3], ["une table", 4, 6], ["une étagère", 4, 6], ["un petit tapis", 5, 6], ["la fenêtre", 4, 6]],
  palmo_q: (w, n) => `Ton empan mesure environ 15 cm. ${cap2(w)} mesure ${n} empans de long. Combien de centimètres cela fait-il, à peu près ?`,
  palmo_s: (n, w) => `On ajoute 15 cm pour chaque empan : ${Array(n).fill(15).join(" + ")} = ${15 * n}. ${cap2(w.replace(/^une /, "la ").replace(/^un /, "le "))} mesure environ <b>${15 * n}</b> cm.`,
  vasos_q: l => `Un verre d’eau, c’est à peu près un quart de litre. Combien de verres faut-il pour remplir ${l === 1 ? "une bouteille de 1 litre" : `${l} bouteilles de 1 litre`} ?`,
  vasos_s: l => `Un litre, c’est quatre quarts : chaque bouteille remplit environ 4 verres.${l > 1 ? ` ${Array(l).fill(4).join(" + ")} = ${4 * l}.` : ""} Il faut environ <b>${4 * l}</b> verres.`,
  litros_q: v => `Un verre d’eau, c’est à peu près un quart de litre. Avec une carafe, tu remplis ${v} verres. Combien de litres contient la carafe, à peu près ?`,
  litros_s: v => `4 verres font à peu près 1 litre, et ${v} verres, c’est ${v / 4} ${v / 4 === 1 ? "groupe" : "groupes"} de 4 : ${v / 4 === 1 ? "à peu près <b>1</b> litre" : `environ <b>${v / 4}</b> litres`}.`,
  bank_q: [w => `Quelle est la hauteur ${deA(w)}, à peu près ?`, w => `Quelle est la longueur ${deA(w)}, à peu près ?`, w => `Combien pèse ${w}, à peu près ?`, w => `Combien d’eau peut contenir ${w}, à peu près ?`],
  // [quoi, 0 hauteur · 1 longueur · 2 masse · 3 contenance, options (la bonne d’abord), explication]
  bank: [
    ["la porte de ta classe", 0, ["Environ 2 mètres", "Environ 20 centimètres", "Environ 20 mètres"], "Un adulte passe par la porte sans se baisser : la porte est un peu plus haute que lui, <b>environ 2 mètres</b>."],
    ["ton lit", 1, ["Environ 2 mètres", "Environ 20 centimètres", "Environ 20 mètres"], "Un adulte peut s’allonger dans ton lit : il mesure <b>environ 2 mètres</b>, à peu près 4 pas."],
    ["un crayon neuf", 1, ["Environ 15 centimètres", "Environ 15 mètres", "Environ 2 centimètres"], "Un crayon neuf est à peu près aussi long que ton empan : <b>environ 15 centimètres</b>."],
    ["un bus", 1, ["Environ 12 mètres", "Environ 12 centimètres", "Environ 120 mètres"], "Pour aller d’un bout à l’autre d’un bus, tu fais environ 24 pas, soit 12 paires : <b>environ 12 mètres</b>."],
    ["ta table d’école", 1, ["Environ 60 centimètres", "Environ 6 centimètres", "Environ 6 mètres"], "Elle mesure environ 4 empans : 15 + 15 + 15 + 15 = 60, <b>environ 60 centimètres</b>."],
    ["un manuel scolaire", 1, ["Environ 30 centimètres", "Environ 3 centimètres", "Environ 3 mètres"], "Il mesure environ 2 empans : 15 + 15 = 30, <b>environ 30 centimètres</b>."],
    ["le tableau de ta classe", 1, ["Environ 3 mètres", "Environ 30 centimètres", "Environ 30 mètres"], "Tu le longes en environ 6 pas, soit 3 paires : <b>environ 3 mètres</b>."],
    ["un chat", 2, ["Environ 4 kg", "Environ 40 kg", "Environ 400 kg"], "Un chat pèse autant que quelques paquets de riz de 1 kg : <b>environ 4 kg</b>. 40 kg, c’est ce que pèse un grand enfant."],
    ["une grosse pastèque", 2, ["Environ 5 kg", "Environ 50 kg", "Environ 500 kg"], "Elle pèse autant que 5 paquets de riz : <b>environ 5 kg</b>. 50 kg, c’est ce que peut peser un adulte !"],
    ["ton cartable", 2, ["Environ 3 kg", "Environ 30 kg", "Environ 300 kg"], "Il pèse autant que 3 paquets de riz de 1 kg : <b>environ 3 kg</b>. Avec 30 kg, tu ne pourrais même pas le soulever !"],
    ["un enfant de CE1", 2, ["Environ 25 kg", "Environ 2 kg", "Environ 250 kg"], "Un enfant de 7 ou 8 ans pèse autant que 25 paquets de riz : <b>environ 25 kg</b>. 2 kg, c’est moins qu’un bébé qui vient de naître."],
    ["un adulte", 2, ["Environ 70 kg", "Environ 7 kg", "Environ 700 kg"], "Un adulte pèse <b>environ 70 kg</b>. 7 kg, c’est ce que pèse un gros chat, et 700 kg, un cheval !"],
    ["un seau de ménage", 3, ["Environ 6 litres", "Environ 60 litres", "Environ 600 litres"], "Si tu imagines des bouteilles de 1 litre dans le seau, il en tient environ 6 : <b>environ 6 litres</b>."],
    ["un seau de plage", 3, ["Environ 2 litres", "Environ 20 litres", "Environ 200 litres"], "Il contient autant que 2 grandes bouteilles d’eau : <b>environ 2 litres</b>. 200 litres, ça ne tiendrait même pas dans une petite baignoire !"],
    ["un bidon d’eau", 3, ["Environ 5 litres", "Environ 50 litres", "Environ 500 litres"], "Un bidon contient autant que 5 grandes bouteilles d’eau : <b>environ 5 litres</b>."],
    ["une baignoire", 3, ["Environ 200 litres", "Environ 2 litres", "Environ 20 litres"], "Dans une baignoire, on peut verser énormément de bouteilles d’eau : <b>environ 200 litres</b>. 2 litres, ce n’est que 2 bouteilles."],
  ],
  pesados: ["le cartable", "le sac de courses", "la caisse de jouets", "le panier de fruits"],
  kg_q: (x, a, y, b) => `${cap2(x)} pèse autant que ${a === 1 ? "1 paquet" : `${a} paquets`} de riz de 1 kg, et ${y}, autant que ${b === 1 ? "1 paquet" : `${b} paquets`}. Combien de kilos pèsent-ils ensemble, à peu près ?`,
  kg_s: (a, b) => `Chaque paquet de riz pèse 1 kg : ${a} + ${b} = ${a + b}. Ensemble, ils pèsent environ <b>${a + b}</b> kg.`,
  cubos: ["un seau de ménage", "une grande marmite", "un grand arrosoir"],
  bot_q: (w, n, u) => `${cap2(w)} peut contenir environ ${n} bouteilles de 1 litre. Tu y as déjà versé ${u === 1 ? "1 bouteille" : `${u} bouteilles`}. Combien de litres peux-tu encore verser, à peu près ?`,
  bot_s: (n, u) => `Chaque bouteille, c’est 1 litre : on peut y mettre ${n} litres et il y en a déjà ${u}. ${n} − ${u} = <b>${n - u}</b> ${n - u === 1 ? "litre" : "litres"} de plus.`,
  quien_q: (a, e1, b, e2, w, m, cm) => `${a} dit ${que2(w)} mesure environ ${e1} mètres, et ${b}, environ ${e2} mètres. On mesure avec le mètre ruban : ${w} mesure ${m} m et ${cm} cm. Qui a fait la meilleure estimation ?`,
  quien_s: (m, cm, g, b, who) => `${m} m et ${cm} cm, c’est très près de ${g} m et très loin de ${b} m : c’est <b>${who}</b> qui a fait la meilleure estimation. Une bonne estimation est proche de la vraie mesure.`,
};
})();
