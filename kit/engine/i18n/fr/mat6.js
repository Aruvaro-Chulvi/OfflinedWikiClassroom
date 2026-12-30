/* WikiAula — textes de gen/mat6.js (Mathématiques, 6e), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales (18 : 3). Les listes de nombres entiers dans le texte
   gardent la virgule (1, 4, 9, 16) ; les coordonnées, les listes de nombres décimaux et les listes que l’élève
   écrit dans sa réponse prennent le point-virgule (P(2 ; 3) ; 0 ; 2 ; 4).
   Données de France : notes sur 20 (m6.media, m6.rango), TVA 20 % / 10 % / 5,5 % (m6.aumento).
   À la fin, un enveloppement met en forme ce qui arrive sans format : entiers de 4 chiffres et plus
   (1 000) et espace insécable avant les unités (5 cm). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m6 = G.m6 || {};
const WH = () => window.WA.H;
const may = s => s[0].toUpperCase() + s.slice(1);
// fraction de numérateur 1 (H.frac) : « 1/3 du gâteau » ; sinon « les 2/3 du gâteau »
const un6 = f => String(f).startsWith('<span class="wa-fr"><span>1</span>') || String(f).startsWith("1/");
const les6 = f => un6(f) ? f : `les ${f}`;
const Les6 = f => un6(f) ? f : `Les ${f}`;
// « de » élidé : d’euros, d’autocollants ; de billes ; d’une boîte, d’un vélo
const de6 = s => /^[aeiouyéèêâîôh]/i.test(s) ? "d’" + s : "de " + s;
// « ; » des listes jointes par le code (sans toucher à &lt; et &gt;)
const L6 = s => String(s).replace(/(?<!&[a-z]{1,6}) ?; /g, " ; ");
// « 1 carré », « 1 page » (une unité en -s au singulier)
const sg6 = (n, u) => n === 1 && /s$/.test(u) ? u.slice(0, -1) : u;
const pl6 = (n, a, b) => Math.abs(+String(n).replace("−", "-").replace(",", ".")) < 2 ? a : b;

// m6.series
S.SE = {
  mas: d => `Ajouter ${d}`,
  menos: d => `Soustraire ${d}`,
  por: r => `Multiplier par ${r}`,
  sig_q: s => `Quel nombre vient ensuite dans la suite <b>${s}, …</b> ?`,
  sig_s: (r, a, b) => `On regarde comment on passe de chaque nombre au suivant : la règle est <b>${r.toLowerCase()}</b>, et elle marche pour tous les écarts. Après ${a} vient <b>${b}</b>.`,
  dos_q: s => `Écris les deux nombres qui suivent dans la suite <b>${s}, …</b>`,
  f: ["Le suivant", "Celui d’après"],
  dos_s: (r, a, b) => `La règle est <b>${r.toLowerCase()}</b> (vérifie-la sur tous les écarts). Ensuite viennent <b>${a}</b> et <b>${b}</b>.`,
  regla_q: s => `Quelle est la règle de la suite <b>${s}</b> ?`,
  regla_s: (t, r, op) => `On vérifie sur tous les écarts : ${t.slice(0, 4).map((x, i) => `${x} ${op} → ${t[i + 1]}`).join(" ; ")}. La règle est <b>${r.toLowerCase()}</b>. Regarder seulement le premier écart peut tromper.`,
  lejos_q: (s, n) => `Dans la suite <b>${s}, …</b>, quel est le ${n}<sup>e</sup> nombre ?`,
  lejos_s: (a, d, n, r) => `Chaque nombre vaut ${d} de plus que le précédent. Du 1<sup>er</sup> au ${n}<sup>e</sup> nombre, il y a ${n - 1} écarts de ${d} : ${a} + ${n - 1} × ${d} = <b>${r}</b>. Pas besoin de tous les écrire.`,
};

// m6.palillos (allumettes)
S.PA = {
  que: ["triangles", "carrés", "maisons"],
  fig: n => `figure ${n}`,
  intro: (q, ps) => `Avec des allumettes, on fait une rangée de ${q} ${q === "maisons" ? "collées" : "collés"} : avec 1, 2 et 3 ${q}, on utilise ${ps} allumettes.`,
  cuantos_q: (n, q) => `Combien faut-il d’allumettes pour une rangée de ${n} ${q} ?`,
  cuantos_s: (f, p, n, r, q) => `La première figure utilise ${f} allumettes et chaque nouvelle figure partage une allumette avec la précédente : elle n’en ajoute que ${p}. Règle : 1 allumette de départ et ${p} par figure, 1 + ${p} × ${n} = <b>${r}</b> allumettes. (Ou bien : ${f} + ${p} × ${n - 1} = ${r}.)`,
  cuantas_q: (P, q) => `Avec ${P} allumettes, combien de ${q} forme-t-on dans la rangée ?`,
  cuantas_s: (p, n, P, q) => `Règle : allumettes = 1 + ${p} × n. On fait les opérations inverses : ${P} − 1 = ${P - 1} et ${P - 1} : ${p} = <b>${n}</b> ${q}. Je vérifie : 1 + ${p} × ${n} = ${P}.`,
  regla: (a, b) => a ? `${a} + ${b} × n` : `${b} × n`,
  regla_q: q => `Si n est le nombre de ${q}, quelle règle donne le nombre d’allumettes ?`,
  regla_s: (f, p, q) => `Chaque nouvelle figure ajoute ${p} allumettes, et il y a 1 allumette de départ : <b>1 + ${p} × n</b>. Je vérifie avec n = 1 : 1 + ${p} = ${f}. (${f} × n compterait deux fois les allumettes partagées.)`,
  tabla_q: (q, ps, n) => `Complète le tableau de la rangée de ${q} : avec 1 | 2 | 3 ${q}, il faut ${ps} allumettes. Combien faut-il d’allumettes avec ${n} ${q} ?`,
};

// m6.desconocido
S.DE = {
  halla_q: (v, e) => `Trouve la valeur de ${v} : <b>${e}</b>`,
  suma_s: (v, a, b, x) => `La soustraction est l’opération inverse de l’addition : ${v} = ${b} − ${a} = <b>${x}</b>. Je vérifie : ${x} + ${a} = ${b}.`,
  resta_s: (v, a, b, x) => `L’addition est l’opération inverse de la soustraction : ${v} = ${b} + ${a} = <b>${x}</b>. Je vérifie : ${x} − ${a} = ${b}.`,
  mult_s: (v, a, b, x) => `La division est l’opération inverse de la multiplication : ${v} = ${b} : ${a} = <b>${x}</b>. Je vérifie : ${a} × ${x} = ${b}.`,
  div_s: (v, a, b, x) => `La multiplication est l’opération inverse de la division : ${v} = ${b} × ${a} = <b>${x}</b>. Je vérifie : ${x} : ${a} = ${b}.`,
  dos_s: (v, a, b, c, x, plus) => `On fait les opérations inverses, dans l’ordre inverse. D’abord, ${plus ? "j’enlève" : "j’ajoute"} ${b} (${plus ? "la soustraction est l’opération inverse de l’addition" : "l’addition est l’opération inverse de la soustraction"}) : ${c} ${plus ? "−" : "+"} ${b} = ${plus ? c - b : c + b}. Ensuite, je divise par ${a} : ${a * x} : ${a} = <b>${x}</b>. Je vérifie : ${a} × ${x} ${plus ? "+" : "−"} ${b} = ${c}.`,
  pienso1_q: (a, c) => `Je pense à un nombre, je le multiplie par ${a} et j’obtiens ${c}. À quel nombre ai-je pensé ?`,
  pienso1_s: (a, c, x) => `${a} × n = ${c}, donc n = ${c} : ${a} = <b>${x}</b>. Je vérifie : ${a} × ${x} = ${c}.`,
  pienso_q: (a, b, plus, c) => `Je pense à un nombre, je le multiplie par ${a} et ${plus ? "j’ajoute" : "je soustrais"} ${b} : j’obtiens ${c}. À quel nombre ai-je pensé ?`,
  pienso_s: (a, b, plus, c, x) => `C’est ${a} × n ${plus ? "+" : "−"} ${b} = ${c}. Je fais les opérations inverses, dans l’ordre inverse : ${c} ${plus ? "−" : "+"} ${b} = ${a * x}, et ${a * x} : ${a} = <b>${x}</b>. Je vérifie : ${a} × ${x} ${plus ? "+" : "−"} ${b} = ${c}.`,
  balanza_q: (a, b) => `La balance est en équilibre : la boîte mystère et une masse de ${a} kg pèsent autant que ${b} kg. Quelle est la masse de la boîte, en kg ?`,
  balanza_s: (a, b, x) => `C’est comme l’égalité □ + ${a} = ${b}. J’enlève ${a} kg sur les deux plateaux : □ = ${b} − ${a} = <b>${x}</b> kg. Je vérifie : ${x} + ${a} = ${b}.`,
};

// m6.signo
S.SG = {
  q: (a, b) => `Quel signe va dans la case ? <b>${a} ☐ ${b}</b>`,
  s: (a, va, b, vb, k) => `${a} = ${va} et ${b} = ${vb}. ${["Comme " + va + " &gt; " + vb + ", on met le signe <b>&gt;</b>.", "Comme " + va + " &lt; " + vb + ", on met le signe <b>&lt;</b>.", "Les deux côtés valent autant : c’est une égalité, on met le signe <b>=</b>."][k]}`,
};
// ═════ Versions « école » des générateurs de 5e (gen/mat6.js) ═════

// m6.raizent
S.RZ = {
  q: n => `Calcule la racine entière de <b>${n}</b> et son reste.`,
  f: ["Racine entière", "Reste"],
  bald_q: n => `Avec ${n} carreaux carrés, tu veux former le plus grand carré possible. Combien de carreaux y aura-t-il sur chaque côté ? Combien en restera-t-il ?`,
  fb: ["Carreaux par côté", "Il en reste"],
  tanteo: (n, d, dd, d1, dd1) => `${n} dépasse la table : j’essaie avec les dizaines. ${d} × ${d} = ${dd} et ${d1} × ${d1} = ${dd1}, donc la racine est comprise entre ${d} et ${d1}. `,
  s: (n, r, q, r1, q1, rest, ctx, big) => `${big ? "J’essaie" : "Je cherche dans la table deux carrés qui se suivent"} : ${r} × ${r} = ${q} ne dépasse pas ${n}, et ${r1} × ${r1} = ${q1} dépasse déjà. Racine entière : <b>${r}</b>. Reste : ${n} − ${q} = <b>${rest}</b>${ctx ? (rest < 2 ? " carreau" : " carreaux") : ""}. Je vérifie : ${q} + ${rest} = ${n}.`,
};

// m6.pot10
S.P10 = {
  calc_q: e => `Calcule <b>${e}</b>.`,
  nat_s: (a, p, k, r) => `${p}, c’est un 1 suivi de ${k} zéros : multiplier par ${p}, c’est écrire ${k} zéros à droite de ${a}. Résultat : <b>${r}</b>.`,
  dec_s: (k, dd, z, r) => `La virgule saute de ${k} rang${k > 1 ? "s" : ""} vers la droite : elle passe ${dd.length === 1 ? "le " + dd[0] : "le " + dd.join(" et le ")}${z ? ` et ${z === 1 ? "j’ajoute un 0" : "j’ajoute " + z + " zéros"}` : ""} → <b>${r}</b>.`,
  abr_q: N => `Comment écrire en abrégé le nombre <b>${N}</b>, avec un nombre compris entre 1 et 10 multiplié par une puissance de 10 ?`,
  abr_s: (sig, m, N, k, good) => sig === 1
    ? `Devant, on met un nombre compris entre 1 et 10 : ${m}. Pour retrouver ${N}, il faut lui ajouter ${k} zéros, c’est-à-dire multiplier par 10<sup>${k}</sup> : <b>${good}</b>.`
    : `Devant, on met un nombre compris entre 1 et 10 : je place la virgule après le premier chiffre → ${m}. Pour retrouver ${N}, la virgule doit sauter de ${k} rangs vers la droite, c’est-à-dire qu’on multiplie par 10<sup>${k}</sup> : <b>${good}</b>.`,
};

// m6.descomp
S.DC = {
  num_q: t => `Quel nombre est égal à <b>${t}</b> ?`,
  num_s: (terms, vals, n) => `Je calcule chaque terme : ${L6(terms)}. J’additionne : ${vals} = <b>${n}</b>.`,
  exp_q: (n, shown) => `Complète la décomposition : <b>${n} = ${shown}</b>. Quel exposant va dans la case ?`,
  pos: { 2: "centaines", 3: "unités de mille", 4: "dizaines de mille", 5: "centaines de mille", 6: "unités de millions" },
  exp_s: (d, pos, v, p10, pw, e) => `Le chiffre ${d} est au rang des ${pos} : il vaut ${v} = ${d} × ${p10}, et ${p10} = ${pw}. Dans la case, on met <b>${e}</b>.`,
};

// m6.combinadas et m6.parentesis
S.CB = {
  q: e => `Calcule : <b>${e}</b>`,
  s: (first, lines, v) => `Je calcule étage par étage, en respectant les priorités opératoires : d’abord ce qui est entre parenthèses et entre crochets (de l’intérieur vers l’extérieur), puis les puissances, ensuite × et :, et enfin + et −, toujours de gauche à droite.<br>${first}${lines.map(l => "<br>= " + l).join("")}<br>= <b>${v}</b>`,
};
S.PA2 = {
  q: (e, t) => `Où faut-il placer les parenthèses pour que <b>${e}</b> soit égal à ${t} ?`,
  ninguno: "Nulle part",
  s: (list, good, t, e, v0) => `Je calcule chaque possibilité (d’abord ce qui est entre parenthèses) : ${L6(list)}. Seule <b>${good}</b> donne ${t}. (Sans parenthèses, ${e} = ${v0}.)`,
  cosas: [["cahiers", "crayons"], ["stylos", "gommes"], ["pochettes de vignettes", "chewing-gums"], ["bouteilles d’eau", "sandwichs"]],
  compra_q: (n1, o1, p1, n2, o2, p2, B) => `Tu achètes ${n1} ${o1} à ${p1} € et ${n2} ${o2} à ${p2} €, et tu paies avec un billet de ${B} €. Quelle expression permet de calculer la monnaie qu’on te rend ?`,
  compra_s: (n1, p1, n2, p2, tot, B, v, wrong, wv, o2) => `D’abord, le prix de tout : ${n1} × ${p1} + ${n2} × ${p2} = ${tot} €. La monnaie, c’est ${B} − ${tot} = ${v} € : il faut soustraire le tout, avec des parenthèses : <b>${B} − (${n1} × ${p1} + ${n2} × ${p2})</b>. Sans parenthèses, ${wrong} = ${wv} : on ajouterait le prix des ${o2} au lieu de le soustraire.`,
  reparto: [["vignettes", "amis"], ["billes", "amis"], ["bonbons", "cousins"]],
  rep_q: (a, b, c, o) => `Tu as ${a} ${o[0]}, on t’en offre ${b} de plus et tu partages le tout équitablement entre ${c} ${o[1]}. Quelle expression permet de calculer combien chacun en reçoit ?`,
  rep_s: (a, b, c, s, q, o) => `D’abord, on réunit tout : ${a} + ${b} = ${s} ; ensuite, on partage : ${s} : ${c} = ${q} ${o[0]} chacun. L’addition passe en premier, entre parenthèses : <b>(${a} + ${b}) : ${c}</b>. (Sans parenthèses, on ne partagerait que les ${b} du cadeau.)`,
};

// m6.enteros
const UG = { u: "degrés", u1: "degré", sube: "je monte", a: "à", v: x => `${x} °C` },
  UP = { u: "niveaux", u1: "niveau", sube: "je monte", a: "au", v: x => String(x) === "0" ? "niveau 0 (le rez-de-chaussée)" : `niveau ${x}` };
const uu6 = (U, n) => pl6(n, U.u1, U.u);
S.EN = {
  grados: UG, plantas: UP,
  temp_q: (s, up, c) => `Tôt le matin, le thermomètre indique ${s} °C, puis la température ${up ? "monte" : "baisse"} de ${c} degrés. Quelle température fait-il maintenant (en °C) ?`,
  asc_q: (s, up, c) => `Tu es au niveau ${s} d’un immeuble et tu ${up ? "montes" : "descends"} de ${c} niveaux en ascenseur. À quel niveau es-tu maintenant ? (Les sous-sols ont des numéros négatifs.)`,
  cruza_up: (s, ds, c, r, U) => `De ${s} à 0, je monte de ${ds} ${uu6(U, ds)} ; il me reste ${c} − ${ds} = ${r} à monter : <b>${U.v(r)}</b>.`,
  noCruza_up: (s, c, r, U) => r === "0" ? `Depuis ${s}, je monte de ${c} ${U.u} et j’arrive juste à 0 : <b>${U.v(r)}</b>.` : `Depuis ${s}, je monte de ${c} ${U.u} et je n’arrive pas encore à 0 : je reste ${r.slice(1)} ${uu6(U, r.slice(1))} en dessous, ${U.a} <b>${U.v(r)}</b>.`,
  cruza_down: (s, c, rest, r, U) => `De ${s} à 0, je descends de ${s} ${uu6(U, s)} ; il me reste ${c} − ${s} = ${rest} à descendre : <b>${U.v(r)}</b>.`,
  noCruza_down: (s, c, r, U) => r === 0 ? `Depuis ${s}, je descends de ${c} ${U.u} et j’arrive juste à 0 : <b>${U.v(r)}</b>.` : `${s} − ${c} = ${r} : je ne descends pas en dessous de 0 et j’arrive ${U.a} <b>${U.v(r)}</b>.`,
  bajo_cero: (s, c, as, ar, r, U) => `Je suis déjà en dessous de 0, ${U.a} ${U.v(s)} : si je descends encore de ${c} ${U.u}, je me retrouve ${as} + ${c} = ${ar} ${U.u} en dessous de 0 : <b>${U.v(r)}</b>.`,
  sitios: ["dans un village de montagne", "dans une ville du Nord", "dans la cour de l’école", "dans un refuge de montagne"],
  dif_q: (sitio, M, m) => `${may(sitio)}, la température maximale d’hier était de ${M} °C et la minimale de ${m} °C. Quel a été l’écart de température, en degrés ?`,
  dif_s: (m, am, M, r) => `De ${m} à 0, il y a ${am} ${pl6(am, "degré", "degrés")}, et de 0 à ${M}, encore ${M} : ${am} + ${M} = <b>${r}</b> degrés.`,
  dif2_s: (m, M, am, aM, r) => `Les deux sont en dessous de zéro : de ${m} à ${M}, on monte de ${am} − ${aM} = <b>${r}</b> ${pl6(r, "degré", "degrés")}.`,
  gasto_q: (a, g) => `Tu as ${a} € et tu achètes quelque chose qui coûte ${g} € (ta sœur te prête ce qui manque). Quel nombre entier indique maintenant ton argent ? (Ce que tu dois est négatif.)`,
  gasto_s: (a, g, d, r) => `Avec tes ${a} €, tu arrives à 0 ; il te manque ${g} − ${a} = ${d} €, que tu dois : ${a} − ${g} = <b>${r}</b> (tu dois ${d} €).`,
  deuda_q: (d, g) => `Tu dois ${d} € à un ami et tu reçois ${g} € d’argent de poche. Après lui avoir rendu ce que tu peux, quel nombre entier indique ton argent ? (Si tu dois encore de l’argent, il est négatif.)`,
  deuda_s: (d, g, r) => `Avec ${d} €, tu paies ta dette et tu arrives à 0 ; il te reste ${g} − ${d} = <b>${r}</b> €.`,
  deuda2_s: (d, g, rest, r) => `Avec les ${g} €, tu paies une partie de ta dette, mais tu dois encore ${d} − ${g} = ${rest} € : <b>${r}</b>.`,
  sub_q: (d, u) => `Un sous-marin est à ${d} m de profondeur et remonte de ${u} m. À quel nombre est-il maintenant, si le niveau de la mer est 0 ? (Écris le nombre entier.)`,
  sub_s: (d, u, rest, r) => `Il est toujours sous l’eau : ${d} − ${u} = ${rest} m de profondeur, c’est-à-dire <b>${r}</b>.`,
  buzo_q: (d, b) => `Une plongeuse est à ${d} m de profondeur et descend encore de ${b} m. À quel nombre est-elle maintenant, si le niveau de la mer est 0 ?`,
  buzo_s: (d, b, t, r) => `Elle était déjà sous le niveau de la mer et elle descend encore : ${d} + ${b} = ${t} m de profondeur, c’est-à-dire <b>${r}</b>.`,
};

// m6.opuesto et m6.entcomp
S.OP = {
  abs_q: n => `Calcule la valeur absolue : <b>|${n}|</b>`,
  abs_s: (n, a) => `La valeur absolue, c’est la distance à 0, sans le signe : ${n} est à ${a} ${pl6(a, "pas", "pas")} de 0, donc |${n}| = <b>${a}</b>.`,
  op_q: n => `Quel est l’opposé de <b>${n}</b> ?`,
  op_s: (n, o, a) => `L’opposé a la même valeur absolue (${a}) et le signe contraire : l’opposé de ${n} est <b>${o}</b>. Ensemble, ils font 0 : si tu montes de ${a} ${pl6(a, "étage", "étages")} puis que tu redescends de ${a}, tu reviens à ton point de départ.`,
  mas_q: (a, b) => `Lequel de ces deux nombres a la plus grande valeur absolue ?`,
  mas_s: (a, aa, b, ab, w) => `|${a}| = ${aa} et |${b}| = ${ab} : le plus loin de 0 est <b>${w}</b>.`,
};
S.EC = {
  q: (a, b) => `Quel signe va dans la case ? <b>${a} ☐ ${b}</b>`,
  s: (big, res, both) => `Sur la droite graduée, ${big} est plus à droite, donc il est plus grand : <b>${res}</b>.${both ? " Entre deux nombres négatifs, le plus grand est le plus proche de 0." : ""}`,
  ext_q: (menor, list) => `Quel est le ${menor ? "plus petit" : "plus grand"} de ces nombres ? <b>${list}</b>`,
  ext_s: (ord, menor, v) => `Sur la droite graduée, de gauche à droite : ${ord}. Le ${menor ? "plus petit est celui qui est le plus à gauche" : "plus grand est celui qui est le plus à droite"} : <b>${v}</b>.`,
};

// m6.barras
S.BA = {
  nombres: ["Léo", "Manon", "Iris", "Hugo", "Sarah", "Paul", "Nora", "Baptiste", "Lucie", "Mathis"],
  cosas: [["vignettes", true], ["billes", true], ["euros", false], ["autocollants", false], ["livres", false]],
  veces: { 2: "deux fois plus", 3: "trois fois plus", 4: "quatre fois plus", 5: "cinq fois plus" },
};
Object.assign(S.BA, {
  veces_q: (p1, p2, tot, [obj], vez, who) => `Ensemble, ${p1} et ${p2} ont ${tot} ${obj}. ${p2} en a ${vez} que ${p1}. Combien ${de6(obj)} a ${who} ?`,
  veces_s: (p1, p2, k, tot, x, kx, c) => `Je dessine les barres : ${p1}, 1 barre ; ${p2}, ${k} barres identiques. En tout, ${k + 1} barres = ${tot} → 1 barre = ${tot} : ${k + 1} = ${x}. ${p1} a <b>${x}</b> ${c[0]} et ${p2}, ${k} × ${x} = <b>${kx}</b> ${c[0]}.`,
  mas_q: (p1, p2, tot, [obj], d, who) => `Ensemble, ${p1} et ${p2} ont ${tot} ${obj}. ${p1} en a ${d} de plus que ${p2}. Combien ${de6(obj)} a ${who} ?`,
  mas_s: (p1, p2, tot, d, x, xd, c) => `Je dessine deux barres identiques et, à celle de ${p1}, j’ajoute un morceau de ${d}. Si j’enlève ce morceau, il reste ${tot} − ${d} = ${tot - d} dans deux barres identiques : ${tot - d} : 2 = ${x}. ${p2} a <b>${x}</b> ${c[0]} et ${p1}, ${x} + ${d} = <b>${xd}</b> ${c[0]}.`,
  dif_q: (p1, p2, [obj], vez, dif) => `${p2} a ${vez} ${de6(obj)} que ${p1}, soit ${dif} de plus. Combien ${de6(obj)} a ${p1} ?`,
  dif_s: (p1, p2, k, dif, x, kx, c) => k === 2 ? `La barre de ${p2}, c’est 2 barres comme celle de ${p1} : la différence, c’est exactement 1 barre, donc la barre de ${p1} vaut ${dif}. ${p1} a <b>${x}</b> ${c[0]} (et ${p2}, 2 × ${x} = ${kx}).` : `La barre de ${p2}, c’est ${k} barres comme celle de ${p1}. La différence, c’est ${k} − 1 = ${k - 1} barres = ${dif} → 1 barre = ${dif} : ${k - 1} = <b>${x}</b> ${c[0]}. (${p2} en a ${k} × ${x} = ${kx}.)`,
});
// « de Iris » → « d’Iris », « que Iris » → « qu’Iris »
const el6 = s => String(s).replace(/\b(de|que) (Iris)\b/g, (m, w, n) => (w === "de" ? "d’" : "qu’") + n);
for (const k of Object.keys(S.BA)) if (typeof S.BA[k] === "function") { const f = S.BA[k]; S.BA[k] = (...a) => el6(f(...a)); }

// m6.grandes (nombres de 9 et 10 chiffres ; L.words va jusqu’à 999 999 999 ; « milliard » est un nom, comme « million »)
const mrd6 = (L, a) => a === 1 ? "un milliard" : L.words(a) + " milliards";
const W6 = (L, n) => {
  if (n < 1e9) return L.words(n);
  const a = Math.floor(n / 1e9), r = n % 1e9;
  return mrd6(L, a) + (r ? " " + L.words(r) : "");
};
S.GR = {
  words: W6,
  // erreur typique : lire « mille » au lieu de « milliard(s) » (2 000 300 000 → « deux-mille trois-cent-mille »)
  sinMill: (L, n) => { const r = n % 1e6; return L.words(Math.floor(n / 1e9) * 1000) + (r ? " " + L.words(r) : ""); },
  cl: ["Milliards", "Millions", "Mille", "Unités"],
  frag: (L, x, i) => i === 0 ? mrd6(L, x) : i === 1 ? L.words(x * 1e6) : i === 2 ? L.words(x * 1000) : L.words(x),
  escr_q: w => `Écris en chiffres : <b>${w}</b>.`,
  escr_s: (parts, n) => parts.map(([c, w, d]) => w ? `${c} : « ${w} » → ${d}` : `${c} : on ne la dit pas → ${d}`).join("<br>") + `<br>Nombre : <b>${n}</b>. (Chaque classe, sauf la première, a ses trois chiffres.)`,
  val_q: (n, d) => `Dans le nombre <b>${n}</b>, combien vaut le chiffre ${d} ?`,
  val_s: (cl, d, pos, v) => `Je sépare les classes en partant de la droite : ${cl}. Le ${d} est au rang des ${pos} : il vaut <b>${v}</b>.`,
  pos: ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille",
    "unités de millions", "dizaines de millions", "centaines de millions", "unités de milliards"],
  lugar: { 6: "au million", 7: "à la dizaine de millions", 8: "à la centaine de millions", 9: "au milliard" },
  red_q: (n, l) => `Arrondis <b>${n}</b> ${l}.`,
  red_s: (l, pn, nd, up, pos, td, r) => `Pour arrondir ${l}, je regarde le chiffre juste à droite, celui des ${pn} : c’est ${nd}${up ? " (5 ou plus)" : " (moins de 5)"}. ${up ? `Le chiffre des ${pos} augmente de 1 (${td} → ${td + 1})` : `Le chiffre des ${pos} (${td}) ne change pas`} et tous les chiffres à sa droite deviennent des zéros : <b>${r}</b>.`,
  leer_q: n => `Comment se lit le nombre <b>${n}</b> ?`,
  leer_s: (cl, w, m0) => `Je sépare les classes en partant de la droite : ${cl}. Je lis chaque tranche et j’ajoute « milliard(s) » après la classe des milliards, « million(s) » après celle des millions et « mille » après celle des mille (rien si la tranche est 000). On lit : <b>${w}</b>.${m0 ? " La classe des millions est 000 : on ne dit pas « millions »." : ""}`,
};

// m6.distancia
S.DS = {
  dist_q: (a, b) => `Combien d’unités y a-t-il entre <b>${a}</b> et <b>${b}</b> sur la droite graduée ?`,
  dist_s: (a, da, b, d) => `${a} et ${b} sont de part et d’autre de 0, donc on additionne leurs distances à 0 : de ${a} à 0, il y a ${da}, et de 0 à ${b}, encore ${b} : ${da} + ${b} = <b>${d}</b> unités.`,
  distN_s: (a, b, da, db, d) => `${a} et ${b} sont tous les deux à gauche de 0, à ${da} et à ${db} de lui : on soustrait, ${da} − ${db} = <b>${d}</b> ${pl6(d, "unité", "unités")}.`,
  distP_s: (a, b, d) => `${a} et ${b} sont tous les deux à droite de 0 : on soustrait, ${b} − ${a} = <b>${d}</b> ${pl6(d, "unité", "unités")}.`,
  rana_q: (s, c, right) => `Une grenouille est sur le ${s} et fait ${c} sauts d’une unité vers la ${right ? "droite" : "gauche"}. Sur quel nombre arrive-t-elle ?`,
  der: "droite", izq: "gauche", sale: "départ",
  cruza: (s, z, c, r, dir) => `De ${s} à 0, il y a ${z === 1 ? "1 saut" : z + " sauts"} vers la ${dir} ; il lui en reste ${c} − ${z} = ${c - z} : elle arrive sur le <b>${r}</b>.`,
  acerca: (s, c, dir, ds, dr, r) => dr === 0 ? `Depuis ${s}, ${c} sauts vers la ${dir} l’amènent juste sur le <b>0</b>.` : `Depuis ${s}, ${c} sauts vers la ${dir} la rapprochent de 0 sans l’atteindre : elle reste à ${ds} − ${c} = ${dr} de 0, sur le <b>${r}</b>.`,
  sigue: (s, c, dir, ds, d, r) => `Depuis ${s}, ${c} sauts vers la ${dir} l’éloignent de 0 : elle est à ${ds} + ${c} = ${d} unités de 0, sur le <b>${r}</b>.`,
};

// m6.criterio
S.CR = {
  multi_q: n => `Par lesquels de ces nombres <b>${n}</b> est-il divisible ? (Coche tous ceux qui conviennent.)`,
  q: (n, d) => `<b>${n}</b> est-il divisible par ${d} ?`,
  sino: ["Oui", "Non"],
  s: {
    2: (n, ok) => `Par 2 : il se termine par ${String(n).slice(-1)}, ${ok ? "qui est pair → <b>oui</b>" : "qui est impair → <b>non</b>"}.`,
    3: (n, ok, st, s) => `Par 3 : la somme de ses chiffres est ${st} = ${s}, ${ok ? "qui est" : "qui n’est pas"} un multiple de 3 → <b>${ok ? "oui" : "non"}</b>.`,
    5: (n, ok) => `Par 5 : il se termine par ${String(n).slice(-1)} → <b>${ok ? "oui" : "non"}</b> (il doit se terminer par 0 ou par 5).`,
    9: (n, ok, st, s) => `Par 9 : la somme de ses chiffres est ${st} = ${s}, ${ok ? "qui est" : "qui n’est pas"} un multiple de 9 → <b>${ok ? "oui" : "non"}</b>.`,
    10: (n, ok) => `Par 10 : il se termine par ${String(n).slice(-1)} → <b>${ok ? "oui" : "non"}</b> (il doit se terminer par 0).`,
  },
  hueco_q: (x, d) => `Quels chiffres peut-on mettre dans la case vide pour que <b>${x.replace("_", "□")}</b> soit divisible par ${d} ? (Écris-les tous, séparés par des points-virgules.)`,
  hueco39_s: (st, s0, d, ans) => `J’additionne les chiffres connus : ${st} = ${s0}. Avec le chiffre de la case, la somme doit être un multiple de ${d} : on peut mettre <b>${String(ans).replace(/, /g, " ; ")}</b>.`,
  hueco_s: { 2: "Pour être divisible par 2, il doit se terminer par un chiffre pair : <b>0 ; 2 ; 4 ; 6 ; 8</b>.", 5: "Pour être divisible par 5, il doit se terminer par 0 ou par 5 : <b>0 ; 5</b>.", 10: "Pour être divisible par 10, il doit se terminer par 0 : <b>0</b>." },
};

// m6.primo
S.PR = {
  q: n => `Le nombre <b>${n}</b> est-il premier ou composé ?`,
  opts: ["Premier", "Composé"],
  paso: (p, n, ok, last, s, q, r) => p === 2 ? `Divisible par 2 ? ${n} se termine par ${last} : ${ok ? "il est pair → oui" : "il est impair → non"}.`
    : p === 3 ? `Divisible par 3 ? La somme de ses chiffres est ${s} : ${ok ? "c’est" : "ce n’est pas"} un multiple de 3 → ${ok ? "oui" : "non"}.`
    : p === 5 ? `Divisible par 5 ? ${ok ? `Il se termine par ${last} → oui` : "Il ne se termine ni par 0 ni par 5 → non"}.`
    : `Divisible par ${p} ? ${n} : ${p} = ${q}${ok ? " et la division tombe juste → oui" : ` et il reste ${r} → non`}.`,
  primo: (p, pp, n) => `Le nombre premier suivant est ${p}, et ${p} × ${p} = ${pp} dépasse déjà ${n} : inutile de continuer. ${n} est <b>premier</b>.`,
  comp: (n, p, q) => `${n} = ${p} × ${q} : il a plus de deux diviseurs, il est <b>composé</b>.`,
};

// m6.factoriza et m6.defact
S.FA = {
  q: n => `Décompose <b>${n}</b> en produit de facteurs premiers. (Sépare les facteurs par × ou x, et écris les puissances avec ^ ; par exemple, 2^3 × 5.)`,
  ch_q: n => `Quelle est la décomposition en produit de facteurs premiers de <b>${n}</b> ?`,
  hint: "Écris les facteurs premiers avec des puissances. Exemple : 2^3 × 5",
  col: st => `En colonne, en divisant toujours par le plus petit nombre premier possible :<br>${st}`,
  paso: (m, p, isP, last, s, q) => `${isP ? `${m} est premier` : p === 2 ? `${m} est pair` : p === 3 ? `la somme des chiffres de ${m} est ${s}, un multiple de 3` : p === 5 ? `${m} se termine par ${last}` : p === 7 ? `${m} n’est divisible ni par 2, ni par 3, ni par 5 ; j’essaie 7` : p === 11 ? `${m} n’est divisible ni par 2, ni par 3, ni par 5, ni par 7 ; j’essaie 11` : `${m} n’est divisible ni par 2, ni par 3, ni par 5, ni par 7, ni par 11 ; j’essaie 13`} → ${m} : ${p} = ${q}`,
  fin: (n, list, good, grouped) => grouped ? `${n} = ${list} = <b>${good}</b>` : `${n} = <b>${list}</b>`,
  ch_no: (alt, x) => `(${alt} ne convient pas : ${x} n’est pas premier.)`,
  def_q: f => `Quel nombre est égal à <b>${f}</b> ?`,
  def_s: (pw, vals, n) => `${pw ? "D’abord les puissances : " + L6(pw) + ". Ensuite, je multiplie" : "Je multiplie"} : ${vals} = <b>${n}</b>.`,
};

// m6.mcd, m6.mcdprob, m6.mcm, m6.mcmprob, m6.mcxtipo (PGCD et PPCM)
S.MD = {
  q: (a, b) => `Calcule le plus grand commun diviseur : <b>PGCD(${a} ; ${b})</b>.`,
  lista_s: (a, da, b, db, c, g) => `Diviseurs de ${a} : ${da}. Diviseurs de ${b} : ${db}. Diviseurs communs : ${c}. Le plus grand : PGCD = <b>${g}</b>.`,
  fac_s: (a, fa, b, fb, ch, g) => g === 1 ? `${a} = ${fa} et ${b} = ${fb}. Ils n’ont aucun facteur premier commun : PGCD = <b>1</b> (ils sont premiers entre eux).` : `${a} = ${fa} et ${b} = ${fb}. Facteurs communs, avec le plus petit exposant : ${ch ? ch + " = " : ""}<b>${g}</b>.`,
  mq: (a, b) => `Calcule le plus petit commun multiple : <b>PPCM(${a} ; ${b})</b>.`,
  mlista_s: (b, list, m, a, k) => `Multiples de ${b} : ${list}. Le premier qui est aussi un multiple de ${a} est ${m} (${m} : ${a} = ${k}) : PPCM = <b>${m}</b>.`,
  mfac_s: (a, fa, b, fb, al, m) => `${a} = ${fa} et ${b} = ${fb}. Tous les facteurs, communs ou non, avec le plus grand exposant : ${al === m ? "" : al + " = "}<b>${m}</b>.`,
  por: {
    grupos: (cosa, a, b) => `Le nombre ${cosa} doit diviser ${a} et ${b} (pour qu’il ne reste rien) et être le plus grand possible : c’est le PGCD.`,
    trozos: (cosa, a, b) => `${may(cosa)} doit diviser ${a} et ${b} (pour qu’il ne reste rien) et être la plus grande possible : c’est le PGCD.`,
  },
  prob: [
    { tipo: "trozos", cosa: "la longueur de chaque morceau", q: (a, b) => `On a deux rubans de ${a} cm et de ${b} cm. On veut les couper en morceaux identiques, les plus longs possible, sans qu’il en reste. Combien mesurera chaque morceau (en cm) ?`, s: g => `Chaque morceau mesurera <b>${g} cm</b>.` },
    { tipo: "trozos", cosa: "la mesure du côté du carreau", q: (a, b) => `Un sol rectangulaire mesure ${a} dm sur ${b} dm. On veut le recouvrir de carreaux carrés identiques, les plus grands possible, sans en couper aucun. Combien mesurera le côté de chaque carreau (en dm) ?`, s: g => `Le côté mesurera <b>${g} dm</b>.` },
    { tipo: "grupos", cosa: "de sachets", q: (a, b) => `On veut faire des sachets identiques avec ${a} bonbons à la fraise et ${b} au citron, sans qu’il en reste et avec le plus grand nombre possible de sachets. Combien de sachets peut-on faire ?`, s: g => `On peut faire <b>${g}</b> sachets.`, per: true, per_q: "Combien de bonbons à la fraise y aura-t-il dans chaque sachet ?", per_s: (g, a, x) => `Il y a ${g} sachets : chacun contient ${a} : ${g} = <b>${x}</b> bonbons à la fraise.` },
    { tipo: "grupos", cosa: "de lots", q: (a, b) => `À la papeterie, il y a ${a} crayons et ${b} gommes. On veut faire des lots identiques, avec le plus grand nombre de lots possible et sans qu’il reste rien. Combien de lots peut-on faire ?`, s: g => `On peut faire <b>${g}</b> lots.`, per: true, per_q: "Combien de crayons y aura-t-il dans chaque lot ?", per_s: (g, a, x) => `Il y a ${g} lots : chacun contient ${a} : ${g} = <b>${x}</b> crayons.` },
    { tipo: "grupos", cosa: "d’équipes", q: (a, b) => `Une colonie de vacances accueille ${a} filles et ${b} garçons. On veut former des équipes identiques (toutes avec le même nombre de filles et le même nombre de garçons), avec le plus grand nombre d’équipes possible. Combien d’équipes peut-on former ?`, s: g => `On peut former <b>${g}</b> équipes.`, per: true, per_q: "Combien de filles y aura-t-il dans chaque équipe ?", per_s: (g, a, x) => `Il y a ${g} équipes : dans chacune, ${a} : ${g} = <b>${x}</b> filles.` },
  ],
  coinc: "Ce sont des choses qui se répètent, et on cherche quand elles coïncideront de nouveau : le premier multiple commun, le PPCM.",
  mprob: [
    { q: (a, b) => `D’une gare routière partent deux bus : l’un toutes les ${a} minutes, l’autre toutes les ${b} minutes. S’ils viennent de partir ensemble, dans combien de minutes repartiront-ils ensemble ?`, s: m => `Ils repartiront ensemble dans <b>${m}</b> minutes.` },
    { q: (a, b) => `Un phare s’allume toutes les ${a} secondes et un autre toutes les ${b} secondes. S’ils viennent de s’allumer en même temps, combien de secondes faudra-t-il attendre pour qu’ils s’allument de nouveau ensemble ?`, s: m => `Ils s’allumeront de nouveau ensemble dans <b>${m}</b> secondes.` },
    { q: (a, b) => `Anna va à la piscine tous les ${a} jours et Martin tous les ${b} jours. Aujourd’hui, ils s’y sont retrouvés. Dans combien de jours s’y retrouveront-ils de nouveau ?`, s: m => `Ils s’y retrouveront de nouveau dans <b>${m}</b> jours.` },
    { q: (a, b) => `Dans le potager de l’école, on arrose les tomates tous les ${a} jours et les salades tous les ${b} jours. Aujourd’hui, on a arrosé les deux. Dans combien de jours les arrosera-t-on de nouveau le même jour ?`, s: m => `On les arrosera de nouveau le même jour dans <b>${m}</b> jours.` },
  ],
  // l’énoncé sans la question finale (m6.mcdprob pose une autre question)
  sinPreg: q => q.slice(0, q.lastIndexOf(". ") + 2),
  x_q: q => `Pour résoudre ce problème, que faut-il calculer ?<br><i>${q}</i>`,
  x_opts: ["Le plus grand commun diviseur (PGCD)", "Le plus petit commun multiple (PPCM)"],
  x_s: {
    grupos: "Il faut faire <b>le plus grand nombre possible de groupes identiques</b> sans qu’il reste rien : c’est un problème de <b>PGCD</b>.",
    trozos: "Il faut couper en <b>morceaux identiques les plus grands possible</b> sans qu’il reste rien : c’est un problème de <b>PGCD</b>.",
    coinc: "Il faut savoir <b>quand des choses qui se répètent coïncident de nouveau</b> : c’est un problème de <b>PPCM</b>.",
  },
};

// m6.esequiv et m6.frfr
S.EQ = {
  q: (f1, f2) => `Les fractions ${f1} et ${f2} sont-elles égales ?`,
  sino: ["Oui", "Non"],
  s: (a, e, b, c, ae, bc, yes) => `Je fais les produits en croix : le numérateur de la première par le dénominateur de la seconde, ${a} × ${e} = ${ae}, et le dénominateur de la première par le numérateur de la seconde, ${b} × ${c} = ${bc}. ${yes ? "Les produits sont égaux : <b>oui</b>, les fractions sont égales." : "Les produits sont différents : <b>non</b>, les fractions ne sont pas égales."}`,
};
S.FF = {
  q: (f1, f2) => `Calcule ${les6(f1)} de ${f2}. (Simplifie le résultat.)`,
  prod: (f1, f2, fp, raw) => `« de » veut dire « multiplié par » : ${les6(f1)} de ${f2} = ${f1} × ${f2} = ${fp} = ${raw}`,
  simp: (g, f) => ` ; je simplifie par ${g} : <b>${f}</b>.`,
  irr: ", qui est déjà irréductible.",
  cant: (fr, tot, r1, each, r0, x, u) => `Et ${les6(fr)} de ${tot} = ${tot} : ${r1} × ${r0} = ${each} × ${r0} = <b>${x}</b> ${u}.`,
  ctx: [
    { q: (cd, ab) => `Dans une classe, ${les6(cd)} des élèves mangent à la cantine et, parmi eux, ${les6(ab)} prennent un fruit au dessert.`, f: "Quelle fraction de toute la classe prend un fruit ?",
      n: (t, cd, ab) => `Dans une ${t > 32 ? "école" : "classe"} de ${t} élèves, ${les6(cd)} mangent à la cantine et, parmi eux, ${les6(ab)} prennent un fruit au dessert. Combien d’élèves prennent un fruit ?`, u: "élèves" },
    { q: (cd, ab) => `Après une fête, il reste ${les6(cd)} du gâteau. Le lendemain, tu manges ${les6(ab)} de ce qui restait.`, f: "Quelle fraction du gâteau entier as-tu mangée ?",
      n: (t, cd, ab) => t > 24 ? `Pour la fête de l’école, on a coupé plusieurs gâteaux en ${t} parts égales. Après la fête, il reste ${les6(cd)} des parts, et le lendemain on mange ${les6(ab)} de ce qui restait. Combien de parts mange-t-on le lendemain ?` : `Un gâteau est coupé en ${t} parts égales. Après une fête, il reste ${les6(cd)} du gâteau, et le lendemain tu manges ${les6(ab)} de ce qui restait. Combien de parts as-tu mangées ?`, u: "parts" },
    { q: (cd, ab) => `Dans un potager, ${les6(cd)} du terrain ${un6(cd) ? "est planté" : "sont plantés"} de tomates, et ${les6(ab)} des pieds de tomates sont des tomates cerises.`, f: "Quelle fraction du potager est plantée de tomates cerises ?",
      n: (t, cd, ab) => `Un potager mesure ${t} m². ${Les6(cd)} du terrain ${un6(cd) ? "est planté" : "sont plantés"} de tomates, et ${les6(ab)} des pieds de tomates sont des tomates cerises. Combien de m² sont plantés de tomates cerises ?`, u: "m²" },
  ],
};

// m6.frcomp
S.FC = {
  q: (a, b) => `Quel signe va dans la case ? <b>${a} ☐ ${b}</b>`,
  den: res => `Elles ont le même dénominateur (des parts de même taille) : la plus grande est celle qui a le plus grand numérateur. <b>${res}</b>`,
  num: res => `Elles ont le même numérateur : la plus grande est celle qui a le plus petit dénominateur, car ses parts sont plus grandes. <b>${res}</b>`,
  mitad: (f, h, n, menos) => `${f} : la moitié de son dénominateur est ${h}, et ${n} est ${menos ? "plus petit" : "plus grand"}, donc ${f} est ${menos ? "plus petite" : "plus grande"} que 1/2.`,
  mitad_fin: res => `Avec l’astuce de la moitié, sans calcul : <b>${res}</b>`,
  mcm: (b, d, m, f1, e1, k1, f2, e2, k2, n1, n2, res) => `Je cherche un dénominateur commun : PPCM(${b} ; ${d}) = ${m}. ${k1 === 1 ? `${f1} a déjà ${m} pour dénominateur` : `${f1} = ${e1} (je multiplie le numérateur et le dénominateur par ${k1})`} et ${k2 === 1 ? `${f2} l’a déjà` : `${f2} = ${e2} (${k1 === 1 ? "je multiplie le numérateur et le dénominateur " : ""}par ${k2})`}. Je compare les numérateurs, ${n1} et ${n2} : <b>${res}</b>`,
};

// m6.frprob
const DEN6 = { 2: ["demi", "demis"], 3: ["tiers", "tiers"], 4: ["quart", "quarts"], 5: ["cinquième", "cinquièmes"], 6: ["sixième", "sixièmes"], 7: ["septième", "septièmes"], 8: ["huitième", "huitièmes"], 9: ["neuvième", "neuvièmes"], 10: ["dixième", "dixièmes"] };
S.FP = {
  nom: (a, b) => `${a === 1 ? "1 " + DEN6[b][0] : a + " " + DEN6[b][1]}`,
  c1: [
    { q: (t, f1, f2) => `Une tablette de chocolat a ${t} carrés. Anna en mange ${les6(f1)} et Léo, ${les6(f2)}.`, u: "carrés", nq: "Combien de carrés reste-t-il ?", fq: "Quelle fraction de la tablette reste-t-il ?" },
    { q: (t, f1, f2) => `Tu as ${t} € d’argent de poche. Tu en dépenses ${les6(f1)} pour un livre et ${les6(f2)} pour le cinéma.`, u: "€", nq: "Combien d’euros te reste-t-il ?", fq: "Quelle fraction de ton argent de poche te reste-t-il ?" },
    { q: (t, f1, f2) => `Une randonnée fait ${t} km. Le premier jour, tu en parcours ${les6(f1)} et le deuxième, ${les6(f2)}.`, u: "km", nq: "Combien de kilomètres te reste-t-il à parcourir ?", fq: "Quelle fraction de la randonnée te reste-t-il à parcourir ?" },
    { q: (t, f1, f2) => `Un album contient ${t} vignettes. Tu en colles ${les6(f1)} en janvier et ${les6(f2)} en février.`, u: "vignettes", nq: "Combien de vignettes te manque-t-il pour le remplir ?", fq: "Quelle fraction de l’album te manque-t-il ?" },
  ],
  t1_s: (f1, t, b, a, x, f2, d, c, y, q, u) => `Les deux fractions portent sur le même total. ${Les6(f1)} de ${t} = ${t} : ${b}${a > 1 ? ` × ${a}` : ""} = ${x} ${sg6(x, u)}. ${Les6(f2)} de ${t} = ${t} : ${d}${c > 1 ? ` × ${c}` : ""} = ${y} ${sg6(y, u)}. Il reste ${t} − ${x} − ${y} = <b>${q}</b> ${sg6(q, u)}.`,
  t1_f: (q, t, f, fs, irr) => `Il reste ${q} sur ${t} : ${irr ? `<b>${f}</b>` : `${f} = <b>${fs}</b> (en simplifiant)`}.`,
  c2: [
    { q: (t, f1, f2) => `Tu as ${t} €. Tu dépenses ${les6(f1)} de ton argent pour une BD, puis ${les6(f2)} de ce qui te reste pour un ballon. Combien d’euros te reste-t-il ?`, u: "€", max: 120 },
    { q: (t, f1, f2) => `Une citerne contient ${t} litres d’eau. On utilise ${les6(f1)} de l’eau, puis ${les6(f2)} de ce qui restait. Combien de litres reste-t-il ?`, u: "L", max: 900 },
    { q: (t, f1, f2) => `Un livre a ${t} pages. Tu en lis ${les6(f1)} le lundi et ${les6(f2)} de ce qui te reste le mardi. Combien de pages te reste-t-il à lire ?`, u: "pages", max: 360 },
  ],
  t2_s: (f1, t, b, a, x, r, f2, d, c, y, q, u) => `D’abord, ${les6(f1)} du total : ${t} : ${b}${a > 1 ? ` × ${a}` : ""} = ${x} ${sg6(x, u)} ; il reste ${t} − ${x} = ${r} ${sg6(r, u)}. Ensuite, ${les6(f2)} <b>de ce qui reste</b> (pas du total) : ${r} : ${d}${c > 1 ? ` × ${c}` : ""} = ${y} ${sg6(y, u)}. Il reste ${r} − ${y} = <b>${q}</b> ${sg6(q, u)}.`,
  c3: [
    { q: (f, p) => `Lors d’une sortie à vélo, tu as parcouru ${les6(f)} du trajet, soit ${p} km. Combien de kilomètres fait le trajet ?`, u: "km", max: 12 },
    { q: (f, p) => `Tu as collé ${p} vignettes, ce qui représente ${les6(f)} de l’album. Combien de vignettes contient l’album complet ?`, u: "vignettes", max: 15 },
    { q: (f, p) => `Tu as dépensé ${les6(f)} de ton argent de poche et il te reste ${p} €. Combien d’euros avais-tu ?`, u: "€", max: 8, queda: true },
    { q: (f, p) => `Tu as déjà lu ${les6(f)} d’un livre et il te reste ${p} pages à lire. Combien de pages a le livre ?`, u: "pages", max: 30, queda: true },
  ],
  t3_queda: (f, fq) => `Ce que je connais, c’est ce qui reste : 1 − ${f} = ${fq} du total. `,
  t3_s: (k, b, p, u, t, un, f, nk, n1, nb) => `${may(nk)} = ${p} ${un} → ${n1} = ${p} : ${k} = ${u} ${un} (je divise par le numérateur) → les ${nb} = ${b} × ${u} = <b>${t}</b> ${un} (je multiplie par le dénominateur). Je vérifie : ${les6(f)} de ${t} = ${t} : ${b} × ${k} = ${p} ✔`,
};

// m6.decdiv
S.DD = {
  q: (D, n) => `Calcule <b>${D} : ${n}</b>.`,
  vasos_q: (d, D) => `Combien de petits verres de ${d} litre peut-on remplir avec ${D} ${pl6(D, "litre", "litres")} de jus ?`,
  caso: ["La division ne tombe pas juste : je mets la virgule au quotient et je continue en ajoutant des zéros au reste.", "Le dividende a une virgule : je mets la virgule au quotient quand j’abaisse le premier chiffre après la virgule.", "Le diviseur a une virgule : je multiplie les deux nombres par 10 ou par 100 pour la faire disparaître."],
  mult: (kd, p, D, Dp, d, n) => `Le diviseur a ${kd} chiffre${kd > 1 ? "s" : ""} après la virgule : je multiplie les deux nombres par ${p} (${D} × ${p} = ${Dp} et ${d} × ${p} = ${n}). Maintenant, je calcule ${Dp} : ${n}.`,
  ds_ent: (ip, n, q, r) => `${ip} : ${n} = ${q}, reste ${r}.`,
  ds_cero: (ip, n) => `En ${ip}, combien de fois ${n} ? 0 fois : j’écris 0 au quotient.`,
  ds_paso: (first, isDec, dig, cur, n, qi, r) => `${isDec ? `J’abaisse le ${dig}${first ? " (le premier chiffre après la virgule) et je mets la virgule au quotient" : ""}` : `${first ? "Je mets la virgule au quotient et j’ajoute" : "J’ajoute"} un 0 au reste`} : ${cur} : ${n} = ${qi}, reste ${r}.`,
  fin: (D, n, q, vasos) => `${D} : ${n} = <b>${q}</b>${vasos ? " verres" : ""}.`,
};

// m6.fdp
S.FD = {
  fd_q: f => `Écris ${f} sous la forme d’un nombre décimal.`,
  fd_s: "Une fraction, c’est une division : je divise le numérateur par le dénominateur.",
  df_q: x => `Écris <b>${x}</b> sous la forme d’une fraction irréductible.`,
  uds: { 1: "dixièmes", 2: "centièmes", 3: "millièmes" },
  df_s: (x, w, u, f, g, fs) => `Je lis le nombre décimal à voix haute : ${x}, c’est « ${w} ${w === "un" ? u.slice(0, -1) : u} » = ${f}. ${g > 1 ? `Je simplifie par ${g} : <b>${fs}</b>.` : `On ne peut pas simplifier : <b>${fs}</b>.`}`,
  vf: (f, a, b, x) => `${f} = ${a} : ${b} = ${x}`,
  pct: p => `${p} %`,
  vp: (p, x) => `${p} % = ${x}`,
  cmp_q: (mayor, list) => `Quel est le ${mayor ? "plus grand" : "plus petit"} de ces nombres : <b>${String(list).split(", ").join(" ; ")}</b> ?`,
  cmp_s: (conv, ord, mayor, w) => `Je les écris tous sous forme décimale : ${L6(conv)}. Dans l’ordre : ${ord}. Le ${mayor ? "plus grand" : "plus petit"} est <b>${w}</b>.`,
};

// m6.redondeo
const RDP6 = { "à l’unité": "des unités", "au dixième": "des dixièmes", "au centième": "des centièmes" };
S.RD = {
  lugar: ["à l’unité", "au dixième", "au centième"],
  q: (x, l) => `Arrondis <b>${x}</b> ${l}.`,
  ctx: [(x, l) => `Le chronomètre indique ${x} ${/^[01](,|$)/.test(String(x)) ? "seconde" : "secondes"}. Arrondis ${l}.`, (x, l) => `Un récipient contient ${x} ${/^[01](,|$)/.test(String(x)) ? "litre" : "litres"} d’eau. Arrondis ${l}.`, (x, l) => `Un colis pèse ${x} kg. Arrondis ${l}.`],
  s: (l, td, nd, res, unid) => `Le chiffre ${RDP6[l]} est ${td} ; je regarde celui qui est à sa droite, ${nd} : ${nd >= 5 ? (td === 9 ? "comme il vaut 5 ou plus, le 9 augmente de 1 : il devient 10 et je retiens 1 à gauche, comme dans une addition" : `comme il vaut 5 ou plus, le ${td} devient ${td + 1}`) : `comme il est plus petit que 5, le ${td} ne change pas`}. Les chiffres à sa droite disparaissent${unid ? " (et la virgule aussi)" : ""} : <b>${res}</b>.`,
};

// m6.razon, m6.cuarto, m6.esprop (rapports)
S.RA = {
  ctx: [
    { q: (a, b) => `Dans un panier, il y a ${a} pommes et ${b} poires. Quel est le rapport entre le nombre de pommes et le nombre de poires ? (Écris-le sous forme de fraction irréductible.)`, inv_q: (r, n) => `Chez le primeur, le rapport entre le nombre de pommes et le nombre de poires est ${r}. S’il y a ${n} poires, combien y a-t-il de pommes ?`, u1: "pommes", u2: "poires", u1s: "pomme", u2s: "poire" },
    { q: (a, b) => `Dans une classe, il y a ${a} filles et ${b} garçons. Quel est le rapport entre le nombre de filles et le nombre de garçons ? (Écris-le sous forme de fraction irréductible.)`, inv_q: (r, n) => `Dans une colonie de vacances, le rapport entre le nombre de filles et le nombre de garçons est ${r}. S’il y a ${n} garçons, combien y a-t-il de filles ?`, u1: "filles", u2: "garçons", u1s: "fille", u2s: "garçon" },
    { q: (a, b) => `Dans un refuge pour animaux, il y a ${a} chats et ${b} chiens. Quel est le rapport entre le nombre de chats et le nombre de chiens ? (Écris-le sous forme de fraction irréductible.)`, inv_q: (r, n) => `Dans un refuge, le rapport entre le nombre de chats et le nombre de chiens est ${r}. S’il y a ${n} chiens, combien y a-t-il de chats ?`, u1: "chats", u2: "chiens", u1s: "chat", u2s: "chien" },
    { q: (a, b) => `Dans une trousse, il y a ${a} crayons et ${b} feutres. Quel est le rapport entre le nombre de crayons et le nombre de feutres ? (Écris-le sous forme de fraction irréductible.)`, inv_q: (r, n) => `En arts plastiques, le rapport entre le nombre de crayons et le nombre de feutres est ${r}. S’il y a ${n} feutres, combien y a-t-il de crayons ?`, u1: "crayons", u2: "feutres", u1s: "crayon", u2s: "feutre" },
    { q: (a, b) => `Pour une citronnade, on mélange ${a} verres de jus de citron et ${b} verres d’eau. Quel est le rapport entre le jus et l’eau ? (Écris-le sous forme de fraction irréductible.)`, inv_q: (r, n) => `Dans une citronnade, le rapport entre les verres de jus et les verres d’eau est ${r}. Si tu utilises ${n} verres d’eau, combien de verres de jus te faut-il ?`, u1: "verres de jus", u2: "verres d’eau", u1s: "verre de jus", u2s: "verre d’eau", max: 12 },
  ],
  s: (a, b, fab, g, fr, ra, rb, C) => (g > 1 ? `Rapport = ${a} : ${b} = ${fab}. Je simplifie par ${g} : <b>${fr}</b>.` : `Rapport = ${a} : ${b} = <b>${fab}</b> (la fraction est déjà irréductible).`) + ` Pour ${ra === 1 ? "1 " + C.u1s : ra + " " + C.u1}, il y a ${rb === 1 ? "1 " + C.u2s : rb + " " + C.u2}.`,
  inv_s: (n, rb, k, ra, x, u1, u2) => `Pour ${rb} ${u2}, il y a ${ra} ${u1}. ${n}, c’est ${k} fois ${rb} (${n} : ${rb} = ${k}), donc il y a ${k} × ${ra} = <b>${x}</b> ${u1}.`,
};
S.CU = {
  q: (f1, f2) => `Trouve x pour que ${f1} = ${f2}.`,
  s: (part, o0, o1, prod, ans, other, k, first) => `Les produits en croix sont égaux : x × ${part} = ${o0} × ${o1} = ${prod}, donc x = ${prod} : ${part} = <b>${ans}</b>. ${first ? `(Autre méthode : on passe de la première fraction à la seconde en multipliant par ${k}, donc x = ${other} : ${k} = ${ans}.)` : `(Autre méthode : on passe de la première fraction à la seconde en multipliant par ${k} : x = ${other} × ${k} = ${ans}.)`}`,
  p_q: (f1, f2) => `Les rapports ${f1} et ${f2} sont-ils égaux ?`,
  p_s: (a, d, b, c, ad, bc, yes) => `Produits en croix : ${a} × ${d} = ${ad} et ${b} × ${c} = ${bc}. ${yes ? "Ils sont égaux : <b>oui</b>, les rapports sont égaux." : "Ils sont différents : <b>non</b>, les rapports ne sont pas égaux."}`,
  sino: ["Oui", "Non"],
};

// m6.directa, m6.inversa, m6.prtipo, m6.prtabla
S.DI = {
  ctx: [
    { q: (a, A, b) => `${a} cahiers identiques coûtent ${A} €. Combien coûtent ${b} cahiers ?`, eur: true, u: [50, 300], u1: "cahier", uu: " €", mas: "plus de cahiers → plus d’argent" },
    { q: (a, A, b) => `${a} kg d’oranges coûtent ${A} €. Combien coûtent ${b} kg ?`, eur: true, u: [120, 350], u1: "kilo", uu: " €", mas: "plus de kilos → plus d’argent" },
    { q: (a, A, b) => `${a} places de cinéma coûtent ${A} €. Combien coûtent ${b} places ?`, eur: true, u: [400, 900], u1: "place", uu: " €", mas: "plus de places → plus d’argent" },
    { q: (a, A, b) => `Une imprimante imprime ${A} pages en ${a} minutes. Combien de pages imprime-t-elle en ${b} minutes ?`, u: [8, 30], u1: "minute", uu: " pages", mas: "plus de minutes → plus de pages" },
    { q: (a, A, b) => `Pour ${a} personnes, on utilise ${A} g de farine. Combien de grammes faut-il pour ${b} personnes ?`, u: [40, 120], u1: "personne", uu: " g", mas: "plus de personnes → plus de farine" },
  ],
  s: (mas, b, fA, bA, a, fr, u1, fu, uu) => `Proportionnalité : ${mas}. En croix : x = ${b} × ${fA} : ${a} = ${bA} : ${a} = <b>${fr}${uu}</b>. (Ou en passant par l’unité : 1 ${u1} → ${fA} : ${a} = ${fu}${uu} ; ${b} → ${b} × ${fu} = ${fr}${uu}.)`,
};
S.IN = {
  ctx: [
    { q: (a, A, b) => `${a} peintres mettent ${A} jours pour peindre une école. Combien de jours mettraient ${b} peintres ?`, a: [2, 8], A: [2, 12], mas: m => m ? "plus de peintres → moins de jours" : "moins de peintres → plus de jours", prod: "journées de travail", u: "jours" },
    { q: (a, A, b) => `Avec ${a} ${a === 1 ? "robinet" : "robinets identiques"}, une citerne se remplit en ${A} heures. Combien d’heures faudrait-il avec ${b} ${b === 1 ? "robinet" : "robinets"} ?`, a: [1, 6], A: [2, 12], half: true, horas: true, mas: m => m ? "plus de robinets → moins de temps" : "moins de robinets → plus de temps", prod: "heures de robinet", u: "heures" },
    { q: (a, A, b) => `En roulant à ${a} km/h, un trajet dure ${A} ${A === 1 ? "heure" : "heures"}. Combien d’heures durerait-il en roulant à ${b} km/h ?`, v: [40, 50, 60, 70, 80, 90, 100, 120], A: [1, 6], half: true, horas: true, mas: m => m ? "plus de vitesse → moins de temps" : "moins de vitesse → plus de temps", prod: "km de trajet", u: "heures" },
    { q: (a, A, b) => `Une cagnotte est partagée équitablement entre ${a} amis et chacun reçoit ${A} €. Combien recevrait chacun s’ils étaient ${b} ?`, a: [2, 8], A: [6, 60], half: true, money: true, mas: m => m ? "plus d’amis → moins d’argent pour chacun" : "moins d’amis → plus d’argent pour chacun", prod: "€ de la cagnotte", u: "€" },
    { q: (a, A, b) => `Dans un refuge, il y a assez de nourriture pour que ${a} personnes mangent pendant ${A} jours. Pour combien de jours y en aurait-il avec ${b} personnes ?`, a: [2, 10], A: [3, 20], mas: m => m ? "plus de personnes → moins de jours" : "moins de personnes → plus de jours", prod: "rations de nourriture", u: "jours" },
  ],
  hmed: (u, h) => ` ${u} (${h} h 30 min)`,
  s: (mas, a, A, P, prod, b, r) => `Proportionnalité inverse : ${mas}. On multiplie en ligne : le produit reste le même,  ${a} × ${A} = ${P} (${prod}). Avec ${b} : ${P} : ${b} = <b>${String(r).replace(/^(1(?:,\d+)?) (heures|jours)\b/, (m, x, u) => x + " " + u.slice(0, -1))}</b>.`,
};
S.PT = {
  q: s => `Quelle relation y a-t-il entre ces grandeurs ?<br><i>${s}</i>`,
  tipos: ["Proportionnelles", "Inversement proportionnelles", "Pas proportionnelles"],
  items: [
    ["Le nombre de places achetées et le prix total", 0], ["La masse de pain achetée et son prix", 0], ["La durée et la distance parcourue par un train qui roule toujours à la même vitesse", 0],
    ["Le côté d’un carré et son périmètre", 0], ["Les litres de peinture et les mètres carrés peints", 0], ["Le nombre de personnes invitées à un repas et le nombre de sandwichs à préparer", 0],
    ["Le nombre de peintres et le nombre de jours pour peindre une école", 1], ["La vitesse d’une voiture et la durée d’un trajet", 1],
    ["Le nombre de personnes qui se partagent une cagnotte et ce que chacune reçoit", 1], ["Les litres que verse un robinet chaque minute et le temps pour remplir une baignoire", 1],
    ["L’âge d’une personne et sa taille", 2], ["Le côté d’un carré et son aire", 2], ["La pointure et l’âge", 2], ["La température et l’heure de la journée", 2],
  ],
  s: [
    "Si l’une double, l’autre double aussi : elles sont <b>proportionnelles</b>.",
    "Si l’une double, l’autre est divisée par deux : elles sont <b>inversement proportionnelles</b>.",
    "Elles sont liées, mais quand l’une double, l’autre ne double pas et n’est pas non plus divisée par deux : elles <b>ne sont pas proportionnelles</b>.",
  ],
};
S.TB = {
  dir: [["Places", "Prix (€)"], ["Heures", "Kilomètres"], ["Paquets", "Biscuits"], ["Boîtes", "Crayons"]],
  inv: [["Peintres", "Jours"], ["Robinets", "Heures"], ["Amis", "€ pour chacun"]],
  dir_q: "Les deux grandeurs sont <b>proportionnelles</b>. Quel nombre va dans la case ?",
  inv_q: "Les deux grandeurs sont <b>inversement</b> proportionnelles. Quel nombre va dans la case ?",
  dir_s: (yj, xj, k, xh, yh) => `Proportionnalité : le coefficient est toujours le même, ${yj} : ${xj} = ${k}. La case vaut ${xh} × ${k} = <b>${yh}</b>.`,
  inv_s: (xj, yj, P, xh, yh) => `Proportionnalité inverse : en ligne, le produit est toujours le même, ${xj} × ${yj} = ${P}. La case vaut ${P} : ${xh} = <b>${yh}</b>.`,
};

// m6.aumento et m6.original (remise, augmentation, TVA de France : 20 %, 10 % restauration, 5,5 % livres)
const tx6 = p => WH().dec(p);
S.AU = {
  objs: [["un sac à dos", 20, 60], ["une paire de baskets", 30, 90], ["un ballon", 10, 40], ["un tee-shirt", 10, 30], ["un jeu vidéo", 30, 70], ["un casque audio", 20, 80], ["un vélo", 100, 300], ["une trottinette", 80, 250]],
  desc_q: (obj, P, p) => `${may(obj)} coûte ${P} € et il y a une remise de ${p} %. Combien paies-tu ?`,
  desc_s: (p, q, pc, P, r, dsc) => `Avec une remise de ${p} %, tu paies 100 − ${p} = ${q} % du prix : ${pc} × ${P} = <b>${r} €</b>. (Ou bien : ${p} % de ${P}, c’est ${dsc} €, et ${P} − ${dsc} = ${r} €.)`,
  subidas: [["l’abonnement à la piscine", 20, 60], ["la place de cinéma", 6, 12], ["la cotisation du club de football", 20, 50], ["la location d’un vélo pour une journée", 8, 20], ["la sortie de fin d’année", 20, 40]],
  aum_q: (obj, P, p) => `${may(obj)} coûtait ${P} € et le prix augmente de ${p} %. Quel est le nouveau prix ?`,
  aum_s: (p, q, pc, P, r, i) => `Si le prix augmente de ${p} %, on paie 100 + ${p} = ${q} % de l’ancien prix : ${pc} × ${P} = <b>${r} €</b>. (Ou bien : ${p} % de ${P}, c’est ${i} €, et ${P} + ${i} = ${r} €.)`,
  iva: [["un vélo", 20, 120, 400], ["une trottinette", 20, 80, 300], ["un casque audio", 20, 20, 90], ["une console", 20, 150, 400], ["un sac à dos", 20, 20, 60], ["un livre", 5.5, 10, 30], ["un repas au restaurant", 10, 20, 80]],
  // les prix de la leçon (150 € et 200 € à 20 %) ; à 5,5 %, un prix pair donne des centimes exacts
  iva_no: (P, p) => ((P === 150 || P === 200) && p === 20) || (p === 5.5 && P % 2 === 1),
  iva_q: (obj, P, p) => `${may(obj)} coûte ${P} € hors taxes (HT). Avec une TVA de ${tx6(p)} %, quel est le prix toutes taxes comprises (TTC) ?`,
  iva_s: (p, pc, P, i, r, pct) => {
    const c1 = Number.isInteger(p) ? pc : tx6(Math.round(p * 10) / 1000), c2 = Number.isInteger(p) ? pct : tx6(Math.round(1000 + p * 10) / 1000);
    return `La TVA est une augmentation : ${tx6(p)} % de ${P}, c’est ${c1} × ${P} = ${i} €. Prix TTC : ${P} + ${i} = <b>${r} €</b>. (Ou bien : ${c2} × ${P} = ${r} €.)`;
  },
};
S.OR = {
  objs: ["un livre", "un jeu de société", "un tee-shirt", "une paire de baskets", "un sac à dos", "un ballon"],
  q: (pay, obj, p) => `J’ai payé ${pay} € pour ${obj} qui avait une remise de ${p} %. Quel était son prix avant la remise ?`,
  s10: (p, q, pay, k, d10, O, dsc) => `J’ai payé 100 − ${p} = ${q} % du prix : ${pay} €, c’est ${q} %. 10 % du prix, c’est ${pay} : ${k} = ${d10} €, et 100 %, c’est 10 × ${d10} = <b>${O} €</b>. Je vérifie : ${p} % de ${O}, c’est ${dsc} €, et ${O} − ${dsc} = ${pay} € ✔`,
  s25: (pay, q4, O, dsc) => `J’ai payé 100 − 25 = 75 %, c’est-à-dire les trois quarts du prix. Un quart (25 %), c’est ${pay} : 3 = ${q4} €, et le prix entier, 4 × ${q4} = <b>${O} €</b>. Je vérifie : ${O} − ${dsc} = ${pay} € ✔`,
  s75: (pay, O, dsc) => `J’ai payé 100 − 75 = 25 %, c’est-à-dire le quart du prix : le prix entier est 4 × ${pay} = <b>${O} €</b>. Je vérifie : 75 % de ${O}, c’est ${dsc} €, et ${O} − ${dsc} = ${pay} € ✔`,
};

// m6.dinero
S.DN = {
  pc: (p, P, v, k, d) => k ? `${p} % de ${P} = ${k === 2 ? "la moitié" : k === 4 ? "le quart" : k === 5 ? "le cinquième" : "le dixième"} : ${P} : ${k} = ${v} €` : `${p} % de ${P} = ${d} × ${P} = ${v} €`,
  para: ["des cadeaux", "des vignettes", "le cinéma", "des bonbons"],
  aho_q: (P, a) => `Tu reçois ${P} € d’argent de poche par mois et tu décides d’en mettre ${a} % de côté dès que tu le reçois. Combien d’euros économises-tu par mois ?`,
  pre_q: (P, a, o, c) => `Ton argent de poche est de ${P} € par mois. D’abord, tu en mets ${a} % de côté, puis tu en dépenses ${o} % en loisirs. Combien d’euros te reste-t-il pour ${c} ?`,
  pre_s: (sa, so, P, va, vo, vr, rest, a, o) => `Économies : ${sa}. Loisirs : ${so}. Il te reste ${P} − ${va} − ${vo} = <b>${vr} €</b> (100 − ${a} − ${o} = ${rest} % de ton argent de poche).`,
  objs: [["un ballon", 15, 35], ["une paire de rollers", 30, 70], ["un jeu de société", 18, 45], ["un casque audio", 20, 60], ["un livre", 12, 25]],
  plan_q: (o, C, h, s) => `Tu veux acheter ${o} à ${C} €. ${h ? `Tu as déjà ${h} € dans ta tirelire et tu économises` : "Tu économises"} ${s} € par semaine. Combien de semaines te faut-il pour réunir la somme ?`,
  falta: (C, h, F) => `Il te manque ${C} − ${h} = ${F} €. `,
  plan_s: (F, s, q, r, qs, q1) => `${F} : ${s} = ${q}, et il reste ${r} : en ${q} semaines, tu aurais ${q} × ${s} = ${qs} €, ce n’est pas assez. Il te faut une semaine de plus : <b>${q1} semaines</b>.`,
  plan_ok: (F, s, q) => `${F} : ${s} = <b>${q} semaines</b> (${q} × ${s} = ${F} €, tout juste).`,
  envases: [["café", [250, 500], 8, 16], ["riz", [500, 1000], 1, 3], ["biscuits", [200, 400, 500], 4, 9], ["céréales", [375, 500, 750], 3, 7], ["fromage", [250, 400, 500], 9, 16]],
  ab: ["A", "B"],
  uni_q: (o, ga, pa, gb, pb) => `${may(o)} : le paquet A, de ${ga} g, coûte ${pa} €, et le paquet B, de ${gb} g, coûte ${pb} €. Lequel revient le moins cher au kilo ?`,
  uni_s: (L, g, k, p, m, pm, km, u) => g === 1000 ? `${L} : 1000 g = 1 kg → <b>${u} € le kilo</b>.` : `${L} : ${g} g = ${k} kg → ${p} : ${k} ; je multiplie les deux nombres par ${m} : ${pm} : ${km} = <b>${u} € le kilo</b>.`,
  uni_fin: (w, d) => `C’est le paquet <b>${w}</b> qui revient le moins cher : tu économises ${d} € par kilo.`,
  int_q: (C, r, n) => `Tu places ${C} € sur un livret d’épargne qui rapporte ${r} % d’intérêts par an. Combien d’euros d’intérêts la banque te verse-t-elle en ${n === 1 ? "un an" : n + " ans"}, si elle te verse la même somme chaque année ?`,
  int_s: (r, C, d, i, n, t, tot) => `Intérêts d’une année : ${r} % de ${C} = ${d} × ${C} = ${n > 1 ? `${i} €. En ${n} ans : ${n} × ${i} = <b>${t} €</b>.` : `<b>${i} €</b>.`} Tu auras ${tot} €.`,
};

// m6.horario (heures du texte avec H.time : 19 h 05 ; l’horloge numérique affiche 19:05)
const hh6 = (h, m) => m === "00" ? `${h} h` : `${h} h ${m}`;
S.HO = {
  f: ["Heures", "Minutes"],
  dur: (h, m) => h ? `${h} h ${m} min` : `${m} min`,
  ctx: [(s, d) => `Un train part à ${s} et le trajet dure ${d}. À quelle heure arrive-t-il ?`, (s, d) => `Un film commence à ${s} et dure ${d}. À quelle heure se termine-t-il ?`,
    (s, d) => `Tu pars de chez toi à ${s} et tu mets ${d} pour arriver chez tes grands-parents. À quelle heure arrives-tu ?`, (s, d) => `Un match commence à ${s} et dure ${d}, mi-temps comprise. À quelle heure se termine-t-il ?`],
  mas_h: (s, h, r) => `${s} + ${h} h = ${r}.`,
  mas_m: (s, m, r) => `${s} + ${m} min = <b>${r}</b>.`,
  mas_m_c: (s, m, h, mm, mr, r) => `${s} + ${m} min = ${h} h ${mm} min, et ${mm} min = 1 h ${mr} min : <b>${r}</b>.`,
  dec_q: x => `Combien de minutes y a-t-il dans <b>${x} h</b> ?`,
  dec_s: (x, w, wm, f, fm, r) => `${w ? `${w} h = ${w} × 60 = ${wm} min. ` : ""}${f === 0.5 ? "0,5 h, c’est une demi-heure" : f === 0.25 ? "0,25 h, c’est un quart d’heure" : "0,75 h, ce sont trois quarts d’heure"} : ${w ? `${fm} min. En tout, ${wm} + ${fm} = <b>${r} min</b>.` : `<b>${r} min</b>.`}${f === 0.5 ? ` (Ce n’est pas ${w ? w + " h " : ""}50 min !)` : ""}`,
  r24_q: s => `Quelle heure affiche une horloge numérique (sur 24 heures) à ${s} ?`,
  dice: { m: (h, m) => `${hh6(h, m)} du matin`, t: (h, m) => `${hh6(h, m)} ${h <= 5 ? "de l’après-midi" : "du soir"}`, n: (h, m) => `${hh6(h, m)} du soir`, md: (h, m) => m === "00" ? "midi pile" : `midi et ${+m} minutes`, mn: (h, m) => m === "00" ? "minuit pile" : `minuit et ${+m} minutes` },
  r24_s: {
    m: g => `Le matin, l’heure ne change pas : <b>${g}</b>.`,
    t: g => `L’après-midi et le soir, on ajoute 12 aux heures : <b>${g}</b>.`,
    n: g => `Le soir, on ajoute 12 aux heures : <b>${g}</b>.`,
    md: g => `À midi, il est 12 heures : <b>${g}</b>. (On n’ajoute 12 qu’à partir de 1 heure de l’après-midi.)`,
    mn: g => `À minuit, l’horloge repart de 0 : <b>${g}</b>. (Une horloge numérique n’affiche jamais « 24:… ».)`,
  },
};

// m6.compleja
S.CX = {
  u: { m: "mètres", kg: "kilogrammes", L: "litres" },
  q: (m, u) => `Exprime <b>${m}</b> en ${u}.`,
  p: (a, op, v, u) => `${a} = ${op} = ${v} ${u}`,
  s: (parts, vals, r, u) => `Je convertis chaque partie en ${u} : ${parts.join(" ; ")}. J’additionne : ${vals.join(" + ")} = <b>${r} ${u}</b>.`,
};

// m6.volumen et m6.capvol
S.VO = {
  cajas: ["une boîte à chaussures", "une trousse", "une boîte de biscuits", "un tiroir", "une boîte de céréales"],
  caja_q: (o, a, b, c) => `Quel est le volume ${de6(o)} qui mesure ${a} cm de long, ${b} cm de large et ${c} cm de haut ? (en cm³)`,
  orto_s: (m, u) => `Volume d’un pavé droit = longueur × largeur × hauteur = ${String(m).replace(/= ([^=]+)$/, `= <b>$1 ${u}</b>`)}.`,
  cubo_q: a => `Quel est le volume d’un cube de ${a} cm d’arête ? (en cm³)`,
  cubo_s: (a, aa, v) => `Volume du cube = arête × arête × arête = ${a} × ${a} × ${a} = ${aa} × ${a} = <b>${v} cm³</b>.`,
  sitios: [["une chambre", [2.5, 3, 2.4]], ["un débarras", [2, 2.5]], ["une petite salle de classe", [3, 2.5]], ["une piscine", [1.5, 2]], ["une piscine gonflable", [0.5, 1]]],
  hab_q: (s, a, b, c) => `${may(s)} mesure ${a} m de long, ${b} m de large et ${c} m de ${/piscine/.test(s) ? "profondeur" : "haut"}. Quel est son volume ? (en m³)`,
  cv_q: (x, a, b) => `Convertis <b>${x} ${a}</b> en ${b}.`,
  cv_s: (a, b, up, x, r) => `Pour les volumes, chaque marche de l’escalier des unités vaut × 1000 (1 dm³ = 1000 cm³, 1 m³ = 1000 dm³). De ${a} à ${b}, on ${up ? "monte d’une marche : on divise par 1000" : "descend d’une marche : on multiplie par 1000"}. ${x} ${up ? ":" : "×"} 1000 = <b>${r} ${b}</b>.`,
};
S.CV = {
  recip: ["un aquarium", "un bocal à poissons", "une boîte en plastique", "un seau rectangulaire"],
  acu_q: (o, a, b, c) => `${may(o)} mesure ${a} cm de long, ${b} cm de large et ${c} cm de haut. Combien de litres d’eau peut-on y mettre ?`,
  acu_s: (a, b, c, da, db, dc, m, v) => `Comme 1 dm³ = 1 L, je convertis les mesures en dm : ${a} cm = ${da} dm, ${b} cm = ${db} dm, ${c} cm = ${dc} dm. Volume = ${m} dm³ = <b>${v} L</b>.`,
  peq: ["une seringue", "un gobelet doseur", "un flacon de parfum", "un tube à essai"],
  ml_q: (o, x) => `${may(o)} peut contenir ${x} cm³ de liquide. Combien de millilitres cela fait-il ?`,
  ml_s: x => `1 cm³ = 1 mL (mille petits cubes de 1 cm³ remplissent 1 dm³, c’est-à-dire 1 L = 1000 mL) : ${x} cm³ = <b>${x} mL</b>.`,
  cml_q: x => `Combien de litres font <b>${x} cm³</b> ?`,
  cml_s: (x, r) => `1000 cm³ = 1 dm³ = 1 L, donc je divise par 1000 : ${x} : 1000 = <b>${r} L</b>.`,
  gran: ["une piscine", "un réservoir d’eau", "une citerne", "un bassin"],
  m3_q: (o, x) => `${may(o)} peut contenir ${x} m³ d’eau. Combien de litres cela fait-il ?`,
  m3_s: (x, r) => `1 m³ = 1000 dm³ = 1000 L, donc je multiplie par 1000 : ${x} × 1000 = <b>${r} L</b>.`,
  dep_q: (a, b, c) => `Un réservoir mesure ${a} m × ${b} m × ${c} m. Combien de litres peut-il contenir ?`,
  dep_s: (m, v, l) => `Volume = ${m} m³. Comme 1 m³ = 1000 L : ${v} × 1000 = <b>${l} L</b>.`,
};

// m6.poligono
S.PO = {
  nom: { 4: "quadrilatère (4 côtés)", 5: "pentagone (5 côtés)", 6: "hexagone (6 côtés)", 7: "heptagone (7 côtés)", 8: "octogone (8 côtés)", 9: "polygone à 9 côtés", 10: "décagone (10 côtés)", 11: "polygone à 11 côtés", 12: "dodécagone (12 côtés)" },
  nomReg: { 3: "triangle équilatéral", 4: "carré", 5: "pentagone régulier (5 côtés)", 6: "hexagone régulier (6 côtés)", 8: "octogone régulier (8 côtés)", 9: "polygone régulier à 9 côtés", 12: "dodécagone régulier (12 côtés)" },
  suma_q: nm => `Quelle est la somme des angles d’un ${nm}, en degrés ?`,
  suma_s: (n, t, s, bold) => `Depuis un sommet, on partage le polygone en ${n} − 2 = ${t} ${t === 1 ? "triangle" : "triangles"}, et chacun apporte 180° : ${t} × 180° = ${bold ? `<b>${s}°</b>` : `${s}°`}.`,
  reg_q: nm => `Combien mesure chaque angle d’un ${nm}, en degrés ? (Tous ses angles sont égaux.)`,
  reg_s: (n, s, a) => `Les ${n} angles sont égaux : ${s}° : ${n} = <b>${a}°</b>.`,
  inv_q: s => `La somme des angles d’un polygone est égale à ${s}°. Combien a-t-il de côtés ?`,
  inv_s: (s, t, n) => `Chaque triangle apporte 180° : ${s} : 180 = ${t} triangles. Le polygone a deux côtés de plus que de triangles : ${t} + 2 = <b>${n}</b> côtés.`,
};

// m6.romboide, m6.compuesta, m6.regular (romboïde → parallélogramme, classification inclusive)
S.AR = {
  q: f => `Calcule l’aire de ${f} (en cm²).`,
  fig: ["ce parallélogramme", "ce losange", "cette figure"],
  romb_s: (b, h, r, side) => `Aire du parallélogramme = base × hauteur = ${b} × ${h} = <b>${r} cm²</b>. (On prend la hauteur, pas le côté penché de ${side} cm !)`,
  rombo_s: (D, d, Dd, r) => `Aire du losange = grande diagonale × petite diagonale : 2 = ${D} × ${d} : 2 = ${Dd} : 2 = <b>${r} cm²</b>.`,
  comp_s: (W, w1, H1, a1, w, h2, a2, r) => `Je la découpe en deux rectangles. Celui de gauche : ${w1} × ${H1} = ${a1} cm². Celui de droite a une largeur de ${W} − ${w1} = ${w} cm et une hauteur de ${h2} cm : ${w} × ${h2} = ${a2} cm². Total : ${a1} + ${a2} = <b>${r} cm²</b>.`,
  nreg: { 5: "pentagone", 6: "hexagone", 8: "octogone" },
  reg_q: nm => `Calcule l’aire de ${nm === "pentagone" ? "ce" : "cet"} ${nm} régulier (en cm²).`,
  reg_s: (n, l, p, a, pa, r) => `Périmètre = ${n} × ${l} = ${p} cm. Aire = périmètre × apothème : 2 = ${p} × ${a} : 2 = ${pa} : 2 = <b>${r} cm²</b>.`,
};

// m6.ciarea et m6.radio
S.CI = {
  objs: [["une assiette", 9, 14], ["une pizza", 12, 20], ["une table ronde", 40, 70], ["une horloge murale", 10, 20], ["un tapis rond", 50, 100], ["un dessous-de-verre", 4, 6]],
  area_q: (obj, v, isD) => `${may(obj)} a ${isD ? "un diamètre" : "un rayon"} de ${v} cm. Quelle est son aire, en cm² ? (Prends π = 3,14.)`,
  rad: (D, r) => `Le rayon est la moitié du diamètre : ${D} : 2 = ${r} cm. `,
  area_s: (r, rr, A) => `Aire du disque = π × rayon × rayon = 3,14 × ${r} × ${r} = 3,14 × ${rr} = <b>${A} cm²</b>.`,
  rad_q: (obj, L) => `Le bord ${de6(obj)} mesure ${L} cm. Combien mesure son rayon, en cm ? (Prends π = 3,14.)`,
  rad_s: (L, L100, r) => `Le périmètre du cercle (sa longueur) est L = 2 × 3,14 × rayon = 6,28 × rayon. Pour trouver le rayon, je fais l’opération inverse, une division : ${L} : 6,28. Je multiplie les deux nombres par 100 pour enlever la virgule du diviseur : ${L100} : 628 = <b>${r} cm</b>.`,
  diam_q: (obj, L) => `Le bord ${de6(obj)} mesure ${L} cm. Combien mesure son diamètre, en cm ? (Prends π = 3,14.)`,
  diam_s: (L, L100, d) => `Le périmètre du cercle (sa longueur) est L = 3,14 × diamètre. Je fais l’opération inverse, une division : ${L} : 3,14. Je multiplie les deux nombres par 100 : ${L100} : 314 = <b>${d} cm</b>.`,
};

// m6.coordenadas
S.CO = {
  q: "Quelles sont les coordonnées du point P ? Écris d’abord l’abscisse x, puis l’ordonnée y.",
  hor: x => x > 0 ? `${x} vers la droite` : x < 0 ? `${-x} vers la gauche` : "rien à l’horizontale",
  ver: y => y > 0 ? `${y} vers le haut` : y < 0 ? `${-y} vers le bas` : "rien à la verticale",
  s: (x, y, hx, vy) => `Depuis l’origine (0 ; 0) : d’abord x (de combien on va à droite ou à gauche), puis y (de combien on monte ou on descend). P = <b>(${x} ; ${y})</b> : ${hx} et ${vy}.`,
};

// m6.redondos (solides de révolution)
S.RE = {
  cuerpos: ["Un cylindre", "Un cône", "Une boule"], prisma: "Un prisme",
  figs: ["un rectangle qui tourne autour de l’un de ses côtés", "un triangle rectangle qui tourne autour de l’un des côtés de l’angle droit", "un demi-disque qui tourne autour de son diamètre"],
  figsC: ["Un rectangle", "Un triangle rectangle", "Un demi-disque"], circ: "Un carré",
  gen_q: f => `Quel solide obtient-on avec ${f} ?`,
  fig_q: c => `Quelle figure plane, en tournant autour d’un axe, forme ${c.toLowerCase()} ?`,
  gen_s: ["Un rectangle qui tourne autour d’un de ses côtés forme un <b>cylindre</b> : le côté de l’axe est la hauteur et l’autre côté, le rayon des bases.",
    "Un triangle rectangle qui tourne autour d’un côté de l’angle droit forme un <b>cône</b> : ce côté est la hauteur, l’autre est le rayon de la base et le côté penché, la génératrice.",
    "Un demi-disque qui tourne autour de son diamètre forme une <b>boule</b> (sa surface est une sphère), de même rayon que le demi-disque."],
  f: ["Rayon de la base (cm)", "Hauteur (cm)"],
  med_q: (tri, a, b) => tri ? `Les côtés de l’angle droit d’un triangle rectangle mesurent ${a} cm et ${b} cm. Il tourne autour du côté de ${b} cm et forme un cône. Combien mesurent le rayon de sa base et sa hauteur ?` : `Un rectangle de ${a} cm sur ${b} cm tourne autour du côté de ${b} cm et forme un cylindre. Combien mesurent le rayon de ses bases et sa hauteur ?`,
  med_s: (tri, a, b) => `Le côté autour duquel il tourne (${b} cm) est l’axe : c’est la <b>hauteur</b> du ${tri ? "cône" : "cylindre"}. L’autre côté (${a} cm) tourne autour et dessine le bord de la base : c’est le <b>rayon</b>. Rayon ${a} cm, hauteur ${b} cm.`,
  botes: ["une boîte de tomates", "une canette de soda", "un tube de chips", "un pot à crayons", "une bougie cylindrique"],
  eti_q: (o, x, diam) => `L’étiquette ${de6(o)} en fait exactement le tour, sans se chevaucher. Sa base a ${diam ? "un diamètre" : "un rayon"} de ${x} cm. Quelle est la longueur de l’étiquette, en cm ? (π = 3,14)`,
  eti_s: (r, L) => `La longueur de l’étiquette est le périmètre du cercle de la base : L = 2 × π × r = 2 × 3,14 × ${r} = 6,28 × ${r} = <b>${L} cm</b>.`,
  eti_d: (d, L) => `La longueur de l’étiquette est le périmètre du cercle de la base. Avec le diamètre : L = π × d = 3,14 × ${d} = <b>${L} cm</b>.`,
  nom: ["La génératrice", "La hauteur", "Le rayon", "Le sommet"],
  elem: [["Dans un cône, comment s’appelle le segment qui va du sommet au centre de la base ?", 1], ["Dans un cylindre, comment s’appelle la distance du centre d’une base à son bord ?", 2],
    ["Dans un cône, comment s’appelle le point du haut, où se termine la surface courbe ?", 3], ["Dans une sphère, comment s’appelle la distance du centre à n’importe quel point de la surface ?", 2],
    ["Dans un cylindre, comment s’appelle la distance entre ses deux bases ?", 1]],
  elem_s: ["C’est la <b>génératrice</b> : elle va sur la surface, du sommet au bord de la base.", "C’est la <b>hauteur</b> : elle va tout droit, perpendiculaire à la base (et non sur la surface, comme la génératrice).", "C’est le <b>rayon</b>.", "C’est le <b>sommet</b> du cône."],
};

// m6.movimientos
S.MV = {
  tras_q: (x, y, dx, der, dy, arr) => `Déplace le point P(${x} ; ${y}) de ${dx} ${dx === 1 ? "carreau" : "carreaux"} vers la ${der ? "droite" : "gauche"} et de ${dy} vers le ${arr ? "haut" : "bas"}. Quelles sont ses nouvelles coordonnées ?`,
  tras_s: (x, dx, nx, y, dy, ny) => `À l’horizontale, c’est x qui change : ${x} ${dx > 0 ? "+" : "−"} ${Math.abs(dx)} = ${nx}. À la verticale, c’est y qui change : ${y} ${dy > 0 ? "+" : "−"} ${Math.abs(dy)} = ${ny}. Nouveau point : <b>(${nx} ; ${ny})</b>.`,
  sim_q: (x, y, vert, e) => `Quel est le symétrique du point P(${x} ; ${y}) par rapport à l’axe ${vert ? `vertical qui passe par ${e} sur l’axe horizontal` : `horizontal qui passe par ${e} sur l’axe vertical`} (la ligne bleue) ?`,
  sim_s: (vert, e, p, d, antes, r, res) => `Le point est à ${antes ? `${e} − ${p}` : `${p} − ${e}`} = ${d} ${d === 1 ? "carreau" : "carreaux"} ${vert ? (antes ? "à gauche" : "à droite") : (antes ? "en dessous" : "au-dessus")} de l’axe. Son symétrique est à la même distance, de l’autre côté : ${antes ? `${e} + ${d}` : `${e} − ${d}`} = ${r}. ${vert ? "L’ordonnée y ne change pas" : "L’abscisse x ne change pas"} : <b>${String(res).replace(", ", " ; ")}</b>.`,
  giro_q: m => `De combien de degrés tourne la grande aiguille d’une horloge en ${m} minutes ?`,
  giro_s: (m, g) => `En 60 minutes, elle fait un tour complet, 360° : chaque minute, elle tourne de 360 : 60 = 6°. En ${m} minutes, ${m} × 6 = <b>${g}°</b>.`,
};

// m6.media, m6.rango, m6.tipovar (notes sur 20 : ×2 par rapport à l’espagnol)
S.ME = {
  ctx: [["Buts marqués par l’équipe à chaque match", 0, 6, " buts"], ["Notes de Lucie aux contrôles (sur 20)", 8, 20, ""], ["Points marqués par une joueuse de basket à chaque match", 2, 24, " points"], ["Minutes que met Hugo pour aller au collège chaque jour", 8, 25, " minutes"], ["Livres lus par chaque élève du groupe ce trimestre", 0, 9, " livres"]],
  q: (c, d) => `${c} : <b>${d}</b>. Quelle est la moyenne ?`,
  s: (sum, s, n, m, u) => `J’additionne toutes les valeurs : ${sum} = ${s}. Je divise par leur nombre (${n}) : ${s} : ${n} = <b>${m}</b>${pl6(m, u.replace(/s$/, ""), u)}.`,
};
S.RG = {
  ctx: [["Buts marqués à chaque match de la récré", 0, 8, " buts"], ["Notes de la classe à un contrôle (sur 20)", 2, 20, ""], ["Tailles d’un groupe d’amis, en cm", 128, 165, " cm"], ["Points d’une équipe à chaque match", 10, 60, " points"]],
  q: (c, d) => `${c} : <b>${d}</b>. Quelle est l’étendue ?`,
  s: (mx, mn, r, u) => `La plus grande valeur est ${mx} et la plus petite, ${mn} : étendue = ${mx} − ${mn} = <b>${r}</b>${u}.`,
  temp_q: d => `Températures minimales d’une semaine dans un village de montagne, en °C : <b>${d}</b>. Quelle est l’étendue ?`,
  temp_s: (mx, mn, amn, r) => `La plus haute est ${mx} °C et la plus basse, ${mn} °C. De ${mn} à 0, il y a ${amn} ${pl6(amn, "degré", "degrés")}, et de 0 à ${mx}, encore ${mx} : étendue = ${amn} + ${mx} = <b>${r}</b> degrés.`,
};
S.TV = {
  q: v => `Quel est le type de la variable statistique « <b>${v}</b> » ?`,
  tipos: ["Qualitative (des mots)", "Quantitative (des nombres)"],
  items: [["la couleur des cheveux", 0], ["le sport préféré", 0], ["le mois de naissance", 0], ["le pays de naissance", 0], ["le fruit préféré", 0], ["le moyen de transport pour aller au collège", 0],
    ["le nombre de frères et sœurs", 1], ["le nombre de livres lus en un an", 1], ["la taille", 1], ["le poids", 1], ["le nombre de buts dans un match", 1], ["le temps mis pour aller au collège", 1], ["la note d’un contrôle", 1]],
  s: ["Ses valeurs sont des mots, pas des nombres : elle est <b>qualitative</b>.", "Ses valeurs sont des nombres (on les compte ou on les mesure) : elle est <b>quantitative</b>."],
};

// m6.frecuencia et m6.esperado (effectif = fréquence absolue ; fréquence = fréquence relative)
S.FR = {
  ctx: [["leur fruit préféré", ["pomme", "banane", "orange", "fraise"]], ["leur sport préféré", ["football", "basket", "natation", "tennis"]],
    ["leur nombre de frères et sœurs", ["aucun", "un", "deux", "trois"]], ["leur animal de compagnie", ["chien", "chat", "poisson", "aucun"]], ["leur couleur préférée", ["bleu", "rouge", "vert", "jaune"]]],
  lista: (c, l) => `On a interrogé des élèves sur ${c}. Voici les réponses : ${l}.`,
  tabla: (c, n, t) => `On a interrogé ${n} personnes sur ${c}. Résultats : ${String(t).replace(/: /g, " : ")}.`,
  abs_q: v => `Quel est l’effectif de « ${v} » ?`,
  abs_s: (v, f) => `L’effectif, c’est le nombre de fois où une valeur apparaît. Je compte les « ${v} » : <b>${f}</b>.`,
  rel_q: v => `Quelle est la fréquence de « ${v} », sous forme décimale ?`,
  rel_s: (v, f, n, r) => `« ${v} » apparaît ${f === 1 ? "1 fois" : f + " fois"} sur ${n}. Fréquence = effectif : effectif total = ${f} : ${n} = <b>${r}</b>.`,
  pc_q: v => `Quel pourcentage des réponses est « ${v} » ? (Écris seulement le nombre.)`,
  pc_s: (r, p) => `En pourcentage : ${r} × 100 = <b>${p} %</b>.`,
};
S.ES = {
  exps: [[N => `Tu lances une pièce ${N} fois`, 1, 2, "face"], [N => `Tu lances un dé ${N} fois`, 1, 6, "un 6"], [N => `Tu lances un dé ${N} fois`, 1, 2, "un nombre pair"],
    [N => `Tu fais tourner ${N} fois une roue partagée en 4 couleurs de même taille`, 1, 4, "le rouge"], [N => `Tu tires ${N} fois une boule d’un sac qui contient 2 boules rouges et 3 bleues (et tu la remets à chaque fois)`, 2, 5, "une boule rouge"],
    [N => `Tu lances un dé ${N} fois`, 1, 3, "un 1 ou un 2"]].map(([a, n, d, w]) => [{ a, w }, n, d]),
  q: (e, N) => `${e.a(N)}. Combien de fois penses-tu obtenir ${e.w}, à peu près ?`,
  s: (p, n, d, N, r) => `D’après la règle de Laplace, la probabilité est ${p} : on l’obtient ${n} fois sur ${d}. Sur ${N} essais : ${N} : ${d}${n > 1 ? ` × ${n}` : ""} = <b>${r}</b>, à peu près. (Ce peut être un peu plus ou un peu moins ; plus tu fais d’essais, plus la fréquence se rapproche de ${p}.)`,
  fr_q: (e, M, o) => `${e.a(M)}, et tu obtiens ${o} fois ${e.w}. Quelle est la fréquence de ce résultat, sous forme décimale ?`,
  fr_s: (o, M, r, p, pd, e) => `Fréquence = ${o} : ${M} = <b>${r}</b>. C’est un nombre proche de la probabilité donnée par la règle de Laplace, ${p} ${e} ${pd} : avec plus d’essais, elle s’en rapprocherait encore.`,
};

// m6.casos et m6.suceso
S.CA = {
  q: e => `Combien y a-t-il de cas possibles dans cette expérience ? <i>${e}</i>`,
  items: [["Lancer une pièce.", 2, "pile et face"], ["Lancer un dé.", 6, "1, 2, 3, 4, 5 et 6"], ["Lancer deux pièces.", 4, "pile-pile, pile-face, face-pile et face-face"],
    ["Lancer une pièce et un dé.", 12, "T2 lignes (pile, face) et 6 colonnes (de 1 à 6) : 2 × 6"], ["Lancer deux dés.", 36, "T6 lignes (dé 1) et 6 colonnes (dé 2) : 6 × 6"],
    ["Choisir au hasard un jour de la semaine.", 7, "les 7 jours"], ["Choisir au hasard un mois de l’année.", 12, "les 12 mois"], ["Faire tourner une roue de 8 secteurs identiques numérotés de 1 à 8.", 8, "les nombres de 1 à 8"],
    ["Tirer au hasard une voyelle dans un sac qui contient les six voyelles.", 6, "a, e, i, o, u et y"]],
  s: (n, how) => how[0] === "T" ? `Je fais un tableau de ${how.slice(1)} = <b>${n}</b> cases : chaque case est un cas possible.` : `Les cas possibles sont ${how} : <b>${n}</b>.`,
  bolas: [n => `Tirer une boule d’un sac qui contient ${n} boules numérotées de 1 à ${n}.`, n => `Choisir au hasard un élève dans une classe de ${n} élèves.`, n => `Tirer une carte d’un paquet de ${n} cartes différentes.`],
  bolas_s: n => `Il y a ${n} résultats, et chacun peut sortir : il y a <b>${n}</b> cas possibles.`,
};
S.SU = {
  q: s => `Cet événement est-il certain, possible ou impossible ? <i>${s}</i>`,
  tipos: ["Certain", "Possible", "Impossible"],
  col: [["rouge", "rouges"], ["bleue", "bleues"], ["verte", "vertes"], ["jaune", "jaunes"]],
  bolsa: (a, c0, b, c1) => `un sac qui contient ${a} ${a === 1 ? "boule " + c0[0] : "boules " + c0[1]} et ${b} ${b === 1 ? "boule " + c1[0] : "boules " + c1[1]}`,
  una: c => `une boule ${c[0]}`,
  oo: (c0, c1) => `une boule ${c0[0]} ou ${c1[0]}`,
  saca: (bolsa, w) => `Tirer ${w} d’${bolsa}.`,
  bs: [
    (c0, c1) => `Dans le sac, il y a des boules ${c0[1]}, mais aussi des ${c1[1]} : elle peut sortir ou non. C’est un événement <b>possible</b>.`,
    (c0, c1, c2) => `Il n’y a aucune boule ${c2[0]} dans le sac : elle ne peut jamais sortir. C’est un événement <b>impossible</b>.`,
    (c0, c1) => `Toutes les boules sont ${c0[1]} ou ${c1[1]} : c’est sûr. C’est un événement <b>certain</b>.`,
  ],
  items: [
    ["Obtenir un nombre inférieur à 7 en lançant un dé.", 0], ["Que demain le soleil se lève à l’est.", 0], ["Obtenir pile ou face en lançant une pièce.", 0],
    ["Obtenir un 6 en lançant un dé.", 1], ["Qu’il pleuve lundi prochain.", 1], ["Obtenir un nombre pair en lançant un dé.", 1],
    ["Obtenir un 7 en lançant un dé normal.", 2], ["Obtenir pile et face en même temps avec une seule pièce.", 2], ["Qu’une journée dure 25 heures.", 2],
  ],
  s: ["Il se produit toujours : c’est un événement <b>certain</b> (probabilité 1).", "Il peut se produire ou non : c’est un événement <b>possible</b> (probabilité comprise entre 0 et 1).", "Il ne peut jamais se produire : c’est un événement <b>impossible</b> (probabilité 0)."],
};
// ── Mise en forme de tout ce qui sort de ces textes (comme le g4 de i18n/en/mat8.js) ──
// Hors balises HTML/SVG (sauf <b>) : entiers de 4 chiffres et plus arrivés sans H.n → 1 000 ; espace
// insécable entre un nombre et son unité (5 cm, 12 m², 2,50 €, 3 h). Ni années ni codes dans ces textes.
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /(\d(?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const fx = s => typeof s === "string" ? s.split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : g4(p).replace(UNIT, "$1 ")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => fx(v(...a)); else if (v && typeof v === "object") wrap(v); } };
wrap(S);
})();
