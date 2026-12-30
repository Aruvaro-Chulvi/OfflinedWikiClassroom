/* WikiAula — textes de gen/mat4.js (Mathématiques, CM1 ; certains servent aussi au CM2 et à la 6e), en français de France.
   Typographie : voir i18n/fr/mat5.js (espace fine insécable avant ; : ! ? %, « : » de la division entouré d’espaces
   normales, entiers de 4 chiffres et plus groupés, espace insécable avant les unités ; ces deux derniers points sont
   faits à la fin par l’enveloppe fx, sauf pour le calendrier, où les années ne doivent pas être groupées).
   Classement inclusif des quadrilatères et des triangles (décision de l’auteur) : un carré est aussi un rectangle et
   un losange ; trapèze = au moins une paire de côtés parallèles ; romboide → parallélogramme ; trapezoide →
   quadrilatère quelconque ; triangle escaleno → quelconque. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m4 = G.m4 || {};
const WH = () => window.WA.H;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pl4 = (n, a, b) => n < 2 ? a : b;
const nw = (n, a, b) => `${n} ${n < 2 ? a : b}`;
// « de » élidé : d’arêtes, d’élèves, d’euros ; de faces, de livres
const de4 = s => /^[aeiouyéèêâîôh]/i.test(s) ? "d’" + s : "de " + s;
// de + article : de la fontaine, du kiosque ; à + article : à la fontaine, au kiosque
const deArt = s => s.startsWith("le ") ? "du " + s.slice(3) : "de " + s;
const aArt = s => s.startsWith("le ") ? "au " + s.slice(3) : "à " + s;
// « que » élidé devant une voyelle : qu’Alice
const que4 = s => /^[AEIOUYÉÈÂÎH]/.test(s) ? "qu’" + s : "que " + s;
// une fraction : « 1/3 de 60 » mais « les 2/3 de 60 »
const lesF = (n, d) => n === 1 ? `${n}/${d}` : `les ${n}/${d}`;
// le jour du mois : le 1er mars, le 15 mars
const jr = d => d === 1 ? "1<sup>er</sup>" : `${d}`;
// heure : 8 h 15 (fr.js)
const hm = (h, m) => WH().time(h, m);
// Division avec reste, sans « = » (75 : 12 n’est pas égal à 6) : « 75 : 12, cela donne 6 et il reste 3 » (comme la leçon) ; exacte : « 72 : 12 = 6 »
const divr = (n, c, q, r) => r ? `${n} : ${c}, cela donne ${q} et il reste ${r}` : `${n} : ${c} = ${q}`;
const lst = xs => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} et ${xs[xs.length - 1]}`;
const SG = [">", "&lt;", "="];
Object.assign(S, {
  // rangs (sans article) : « le chiffre des centaines »
  pos: ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille", "centaines de mille", "unités de millions"],
  // prénoms de m4.combinados et m4.dospasos (fr/nombres.json)
  nombres: ["Lucie", "Hugo", "Sarah", "Léo", "Nora", "Mathis", "Alice", "Omar", "Ilona", "Baptiste", "Aya", "Isaac", "Mei", "Sacha"],
  valor_q: (n, d) => `Dans le nombre <b>${n}</b>, combien vaut le chiffre <b>${d}</b> ?`,
  valor_s: (d, pos, v) => `Le chiffre ${d} est au rang des ${pos}, donc il vaut <b>${v}</b>.`,
  letras_q: w => `Écris en chiffres : <b>${w}</b>.`,
  letras2_q: n => `Comment se lit le nombre <b>${n}</b> ?`,
  letras_s: (w, n) => `<b>${n}</b> se lit <b>${w}</b>.`,
  desc_q: p => `Quel nombre est égal à <b>${p}</b> ?`,
  desc_s: n => `On additionne les valeurs de chaque chiffre : <b>${n}</b>.`,
  desc2_q: (n, pos) => `Quel est le chiffre des ${pos} dans le nombre <b>${n}</b> ?`,
  desc2_s: (n, pos, d, v) => `En comptant à partir de la droite, au rang des ${pos} de ${n}, il y a le <b>${d}</b> (il vaut ${v}).`,
  redp: ["", "", "", "au millier", "à la dizaine de mille", "à la centaine de mille"],
  red_q: (n, p) => `Arrondis <b>${n}</b> ${p}.`,
  red_s: (pos, look, up, r) => `On regarde le chiffre des ${pos} : c’est ${look}. ${up ? "Comme il vaut 5 ou plus, on ajoute 1 au rang de l’arrondi" : "Comme il est plus petit que 5, ce rang ne change pas"} et les chiffres à sa droite deviennent des zéros : <b>${r}</b>.`,
  rom_q: r => `Quel nombre s’écrit <b>${r}</b> en chiffres romains ?`,
  rom2_q: n => `Écris <b>${n}</b> en chiffres romains.`,
  rom_hint: "Utilise les lettres I, V, X, L, C, D et M.",
  // parts : [[valeur, romain, soustraction ?], …] par rangs (milliers, centaines, dizaines, unités)
  rom_s: (r, n, parts) => {
    const sub = parts.filter(p => p[2]).map(([v, ro]) => { const u = 10 ** (String(v).length - 1); return `${ro} = ${v / u === 4 ? 5 * u : 10 * u} − ${u} = ${v}`; });
    if (parts.length === 1) return sub.length ? `Une lettre plus petite placée devant une plus grande se soustrait : ${sub[0]}. <b>${r} = ${n}</b>.` : `<b>${r} = ${n}</b>.`;
    return `Je sépare par rangs : ${parts.map(p => p[1]).join(" + ")} = ${parts.map(p => p[0]).join(" + ")} = <b>${n}</b>.${sub.length ? ` (Si une lettre plus petite est placée devant une plus grande, on la soustrait : ${sub.join(" ; ")}.)` : ""}`;
  },
  rom2_s: (r, n, parts) => {
    const piece = ([v, ro, s]) => { if (!s) return `${v} = ${ro}`; const u = 10 ** (String(v).length - 1); return `${v} = ${v / u === 4 ? 5 * u : 10 * u} − ${u} = ${ro}`; };
    return parts.length === 1 ? `${piece(parts[0]).slice(0, -r.length)}<b>${r}</b>.` : `Je sépare par rangs : ${n} = ${parts.map(p => p[0]).join(" + ")}.<br>${parts.map(piece).join(" ; ")}.<br>J’assemble les morceaux : <b>${r}</b>.`;
  },
  op_q: e => `Calcule <b>${e}</b>.`,
  // rows : [chiffre du bas, rang (0 unités, 1 dizaines, 2 centaines), produit déjà placé]
  mult_s: (top, bot, rows, r, sw, N) => {
    const ord = ["unités", "dizaines", "centaines"], dec = ["", "je décale d’un rang", "je décale de deux rangs"];
    const ln = rows.map(([c, i, p]) => !c ? `${N(top)} × 0 = 0 : je saute la ligne des ${ord[i]}` : i === 0 ? `${N(top)} × ${c} = ${N(p)} (je commence aux unités)` : `${N(top)} × ${c} = ${N(p / 10 ** i)} (chiffre des ${ord[i]} : ${dec[i]}, cela fait ${N(p)})`);
    const sum = rows.filter(x => x[0]).map(x => N(x[2]));
    return `${sw ? `Je mets en haut le nombre qui a le plus de chiffres : ${N(top)} × ${N(bot)}.<br>` : ""}${ln.join("<br>")}<br>${sum.length > 1 ? `J’additionne : ${sum.join(" + ")} = <b>${N(r)}</b>.` : `Résultat : <b>${N(r)}</b>.`}`;
  },
  jer_q: e => `Calcule <b>${e}</b>.`,
  jer_s: (pasos, r, par) => `${par ? "D’abord les parenthèses" : "D’abord les multiplications et les divisions, puis les additions et les soustractions"} : ${pasos} = <b>${r}</b>.`,
  cb_q: [
    (N, n, p, m, q) => `${N} achète ${n} livres à ${p} € l’un et ${m} cahiers à ${q} € l’un. Combien cela coûte-t-il en tout ?`,
    (c, per, v) => `Un magasin reçoit ${c} cartons de ${per} bouteilles et vend ${v} bouteilles. Combien de bouteilles lui reste-t-il ?`,
    (N, d, s) => `${N} lit ${d} minutes chaque jour. Combien de minutes de lecture cela fait-il en ${s} semaines ?`,
    (t, p, e) => `Un groupe a ${t} € pour une sortie. Les billets d’entrée de ${p} personnes coûtent ${e} € chacun. Combien d’argent reste-t-il au groupe ?`],
  cb_s: [
    (n, p, m, q, a, b, t) => `Livres : ${n} × ${p} = ${a} €. Cahiers : ${m} × ${q} = ${b} €. Total : ${a} + ${b} = <b>${t} €</b>.`,
    (c, per, t, v, r) => `Bouteilles : ${c} × ${per} = ${t}. Il en reste ${t} − ${v} = <b>${r}</b>.`,
    (d, w, s, r) => `En une semaine : ${d} × 7 = ${w} minutes. En ${s} semaines : ${w} × ${s} = <b>${r} minutes</b>.`,
    (p, e, g, t, r) => `Le groupe dépense ${p} × ${e} = ${g} €. Il reste ${t} − ${g} = <b>${r} €</b>.`],
  div_q: (D, d) => `Pose la division <b>${D} : ${d}</b>.`,
  div_f: ["Quotient", "Reste"],
  // steps : les étapes de longDiv (gen/mat4.js), avec la méthode de la leçon (je prends, j’estime en cachant les unités, je multiplie, je soustrais, j’abaisse)
  div_s: (D, d, q, r, steps, N) => {
    const ln = steps.map((s, j) => {
      const head = s.k === "toma" ? `Je prends ${N(s.cur)}${s.short !== null ? ` (${N(s.short)} ne suffit pas, c’est plus petit que ${d})` : ""}.` : `J’abaisse le ${steps[j - 1].next} : ${N(s.cur)}.`;
      if (s.cero) return `${head} En ${N(s.cur)}, combien de fois ${d} ? 0 fois : j’écris <b>0</b> au quotient.`;
      const t = `J’estime en cachant les unités (le ${d % 10} et le ${s.cur % 10}) : ${N(s.hi)} : ${s.lo} donne ${s.t0}${s.t0 >= 10 ? ", c’est 10 ou plus : je commence par 9" : ""}`;
      const mul = `${d} × ${s.q} = ${N(s.p)} ; ${N(s.cur)} − ${N(s.p)} = ${s.rest}.`;
      if (s.start === s.q) return `${head} ${t}. ${mul}`;
      const over = `, mais ${d} × ${s.start} = ${N(d * s.start)}, c’est trop.`;
      if (s.start - s.q === 1) return `${head} ${t}${over} J’essaie ${s.q} : ${mul}`;
      return `${head} ${t}${over} Je diminue jusqu’à ${s.q} (avec ${s.q + 1}, ${d} × ${s.q + 1} = ${N(d * (s.q + 1))}, c’est encore trop) : ${mul}`;
    });
    return `${ln.join("<br>")}<br>Quotient <b>${q}</b>, reste <b>${r}</b>. Je vérifie : ${d} × ${q}${r ? ` + ${r}` : ""} = ${N(D)}.`;
  },
  pd_q0: (D, d, q, D2, d2) => `Sachant que ${D} : ${d} = ${q}, combien fait <b>${D2} : ${d2}</b> ?`,
  pd_s0: (m, q) => `On a multiplié le dividende et le diviseur par ${m} : le quotient ne change pas. <b>${q}</b>.`,
  pd_s1: (f, r) => `Pour diviser par ${f}, on ${f === 10 ? "enlève un zéro" : "enlève deux zéros"} à la fin du nombre : <b>${r}</b>.`,
  pd_q2: (d, q, r) => `Quel est le dividende d’une division dont le diviseur est ${d}, le quotient ${q} et le reste ${r} ?`,
  pd_s2: (d, q, r, D) => `Avec la preuve de la division : dividende = diviseur × quotient + reste = ${d} × ${q} + ${r} = ${d * q} + ${r} = <b>${D}</b>.`,
  bus_q: (n, c) => `${n} élèves partent en sortie dans des cars de ${c} places. Combien de cars faut-il au minimum ?`,
  bus_s: (n, c, q, r, b) => `${divr(n, c, q, r)}. ${r ? `Avec ${nw(q, "car", "cars")}, ${r === 1 ? "1 élève resterait" : `${r} élèves resteraient`} sur le trottoir : il en faut un de plus, <b>${b}</b>.` : `Tout le monde a juste sa place : <b>${b}</b>.`}`,
  cajas_q: (n, per) => `On a ${n} œufs et on les range dans des boîtes de ${per}. Combien de boîtes sont complètement remplies ?`,
  cajas_s: (n, per, q, r) => `${divr(n, per, q, r)}. On remplit <b>${q}</b> boîtes${r ? ` et il reste ${nw(r, "œuf", "œufs")}` : ""}.`,
  precio_q: (t, p) => `Avec ${t} €, on achète des tee-shirts à ${p} € pièce, et il ne reste pas d’argent. Combien de tee-shirts achète-t-on ?`,
  precio_s: (t, p, r) => `${t} : ${p} = <b>${r}</b>.`,
  eq_q: e => `Complète pour que les fractions soient égales : <b>${e}</b>`,
  eq_s: (a, b, k) => `On multiplie le numérateur et le dénominateur par ${k} : ${a}/${b} = ${a * k}/${b * k}.`,
  eq2_s: (a, b, k) => `On divise le numérateur et le dénominateur par ${k} : ${a}/${b} = ${a / k}/${b / k}.`,
  eq3_q: f => `Quelle fraction est égale à <b>${f}</b> ?`,
  cf_q: (a, b, c, d) => `Complète avec >, &lt; ou = : <b>${a}/${b} ☐ ${c}/${d}</b>`,
  cf_s1: (a, b, c, k) => `Même dénominateur : on compare les numérateurs. <b>${a}/${b} ${SG[k]} ${c}/${b}</b>.`,
  cf_s2: (a, b, c, d, m, l, r, k) => `On les réduit au même dénominateur ${m} : ${a}/${b} = ${l}/${m} et ${c}/${d} = ${r}/${m}. Comme ${l} ${SG[k]} ${r} : <b>${a}/${b} ${SG[k]} ${c}/${d}</b>.`,
  frac_hint: "Écris la fraction avec une barre, par exemple 7/5.",
  sf_s: (a, b, d, n, add) => `Avec le même dénominateur, on ${add ? "additionne" : "soustrait"} les numérateurs et on garde le dénominateur : ${a} ${add ? "+" : "−"} ${b} = ${n}. Résultat : <b>${n}/${d}</b>.`,
  objs: [["élèves"], ["livres"], ["euros"], ["kilomètres"]],
  fn_q: (n, d, N) => `Calcule <b>${n === 1 ? "" : "les "}${n}/${d} de ${N}</b>.`,
  fn2_q: (N, obj, n, d) => `Combien ${de4(obj)} font ${n === 1 ? "" : "les "}${n}/${d} de ${N} ${obj} ?`,
  fn_s: (N, d, p, n, r) => n === 1 ? `${N} : ${d} = <b>${r}</b>.` : `${N} : ${d} = ${p} ; ${p} × ${n} = <b>${r}</b>.`,
  // nombre mixte → « partie entière + fraction » (1 + 2/5), comme en France
  mx_q: (n, d) => `Écris <b>${n}/${d}</b> sous la forme d’un nombre entier + une fraction plus petite que 1 (de dénominateur ${d}).`,
  mx_f: ["Partie entière", "Numérateur"],
  mx_s: (n, d, e, r) => `${divr(n, d, e, r)} : le quotient donne la partie entière et le reste, le numérateur. Donc ${n}/${d} = <b>${e} + ${r}/${d}</b>.`,
  mx2_q: (e, r, d) => `Écris <b>${e} + ${r}/${d}</b> sous la forme d’une seule fraction.`,
  mx2_s: (e, d, r, n) => `Chaque unité, c’est ${d}/${d} : ${e} × ${d} + ${r} = ${n}. Résultat : <b>${n}/${d}</b>.`,
  grid_q: "Le quadrillage a 100 petits carreaux. Quel nombre décimal représente la partie coloriée ?",
  grid_s: (n, x) => n === 1 ? `Il y a 1 petit carreau sur 100 : 1 centième = <b>${x}</b>.` : `Il y a ${n} petits carreaux sur 100 : ${n} centièmes = <b>${x}</b>.`,
  fd_q: (n, d) => `Écris sous la forme d’un nombre décimal : <b>${n}/${d}</b>.`,
  fd_s: (n, d, x) => `${d === 10 ? "Des dixièmes : un chiffre" : "Des centièmes : deux chiffres"} après la virgule. ${n}/${d} = <b>${x}</b>.`,
  df_q: x => `Écris <b>${x}</b> sous la forme d’une fraction de dénominateur 100.`,
  df_s: (x, n) => `${x}, c’est ${n} ${pl4(n, "centième", "centièmes")} : <b>${n}/100</b>.`,
  decp: ["dixièmes", "centièmes"],
  decp_o: ["Unités", "Dixièmes", "Centièmes"],
  dv_q: (x, d) => `Dans le nombre <b>${x}</b>, quel est le rang du chiffre <b>${d}</b> ?`,
  dv_s: (d, p) => `Après la virgule, le premier chiffre est celui des dixièmes et le deuxième, celui des centièmes. Le ${d} est au rang des <b>${p}</b>.`,
  dw_q: x => `Écris le nombre <b>${x}</b> (tu peux utiliser la virgule).`,
  dw_s: x => `C’est <b>${x}</b>.`,
  dw2_q: (e, c) => `Écris en chiffres : <b>${e} ${pl4(e, "unité", "unités")} et ${c} ${pl4(c, "centième", "centièmes")}</b>.`,
  dc_q: (a, b) => `Complète avec >, &lt; ou = : <b>${a} ☐ ${b}</b>`,
  dc_s: (a, b, k) => `On compare d’abord la partie entière, puis les dixièmes et les centièmes (tu peux ajouter des zéros : 3,5 = 3,50). <b>${a} ${SG[k]} ${b}</b>.`,
  sd_s: (add, r) => `On pose les nombres en alignant les virgules (unités sous unités, dixièmes sous dixièmes…), on ${add ? "additionne" : "soustrait"} comme d’habitude et on place la virgule au même endroit : <b>${r}</b>.`,
  ti_q: (a, b, c) => `À la papeterie, on achète un sac à dos à ${a} €, une trousse à ${b} € et un cahier à ${c} €. Combien paie-t-on ?`,
  ti_s: t => `On additionne en alignant les virgules : <b>${t} €</b>.`,
  vu_q: (p, pay) => `Un jeu coûte ${p} € et on paie avec un billet de ${pay} €. Combien doit-on nous rendre ?`,
  vu_s: (pay, p, r) => `${pay} − ${p} = <b>${r} €</b>.`,
  ud_q: (n, p) => `Une place de cinéma coûte ${p} €. Combien coûtent ${n} places ?`,
  ud_s: (n, p, r) => `${n} × ${p} = <b>${r} €</b>.`,
  cv_q: (v, a, b) => `Convertis <b>${v} ${a}</b> en <b>${b}</b>.`,
  cv_s: (a, b, f, mul, v, r) => `Des ${a} aux ${b}, il faut ${mul ? "multiplier" : "diviser"} par ${f} (chaque marche, c’est × 10) : ${v} ${a} = <b>${r} ${b}</b>.`,
  tmin_q: (h, m) => `Combien de minutes y a-t-il dans <b>${h} h ${m} min</b> ?`,
  tmin_s: (h, m, r) => `${h} × 60 + ${m} = <b>${r} minutes</b>.`,
  tseg_q: (m, s) => `Combien de secondes y a-t-il dans <b>${m} min ${s} s</b> ?`,
  tseg_s: (m, s, r) => `${m} × 60 + ${s} = <b>${r} secondes</b>.`,
  thm_q: t => `Exprime <b>${t} minutes</b> en heures et minutes.`,
  hm_f: ["Heures", "Minutes"],
  thm_s: (t, h, m) => `Une heure, c’est 60 minutes : ${divr(t, 60, h, m)}. Cela fait <b>${m ? `${h} h ${m} min` : `${h} h`}</b>.`,
  tdur_q: (h1, m1, h2, m2) => `Un train part à ${hm(h1, m1)} et arrive à ${hm(h2, m2)}. Combien de temps dure le trajet ?`,
  // par bonds, comme la leçon : jusqu’à l’heure pile, les heures entières et les minutes qui restent
  tdur_s: (h, m, h1, m1, h2, m2) => {
    const s = m1 ? h1 + 1 : h1, a = m1 ? 60 - m1 : 0, Hh = h2 - s, L = [];
    if (a) L.push(`De ${hm(h1, m1)} à ${hm(s, 0)} : ${a} min`);
    if (Hh) L.push(`De ${hm(s, 0)} à ${hm(h2, 0)} : ${Hh} h`);
    if (m2) L.push(`De ${hm(h2, 0)} à ${hm(h2, m2)} : ${m2} min`);
    const T = (x, y) => x && y ? `${x} h ${y} min` : x ? `${x} h` : `${y} min`;   // ni « 0 min » ni « 0 h »
    if (a && m2) L.push(a + m2 >= 60 ? `Minutes : ${a} + ${m2} = ${a + m2} min = ${T(1, a + m2 - 60)}` : `Minutes : ${a} + ${m2} = ${a + m2} min`);
    const mix = a && m2 && a + m2 >= 60 && Hh ? `${Hh} h + ${T(1, a + m2 - 60)} = ` : "";
    return `${L.join("<br>")}<br>Total : ${mix}<b>${T(h, m)}</b>.`;
  },
  ang_q: d => `Comment s’appelle un angle de <b>${d}°</b> ?`,
  ang_o: ["Aigu", "Droit", "Obtus", "Plat"],
  ang_s: [d => `Il mesure moins de 90° : il est <b>aigu</b>.`, d => `Il mesure exactement 90° : il est <b>droit</b>.`, d => `Il mesure plus de 90° et moins de 180° : il est <b>obtus</b>.`, d => `Il mesure 180°, un demi-tour : il est <b>plat</b>.`],
  comp_q: a => `Combien de degrés manque-t-il à un angle de ${a}° pour faire un angle droit ?`,
  comp_s: (a, r) => `Un angle droit mesure 90° : 90 − ${a} = <b>${r}°</b>.`,
  supl_q: a => `Combien de degrés manque-t-il à un angle de ${a}° pour faire un angle plat ?`,
  supl_s: (a, r) => `Un angle plat mesure 180° : 180 − ${a} = <b>${r}°</b>.`,
  tri3_q: (a, b) => `Deux angles d’un triangle mesurent ${a}° et ${b}°. Combien mesure le troisième ?`,
  tri3_s: (a, b, r) => `Les trois angles d’un triangle font 180° en tout : 180 − ${a} − ${b} = <b>${r}°</b>.`,
  tri_q: a => `Les angles d’un triangle mesurent ${a}. Comment est ce triangle d’après ses angles ?`,
  tri_o: ["Acutangle", "Rectangle", "Obtusangle"],
  tri_s: ["Ses trois angles sont aigus : il est <b>acutangle</b>.", "Il a un angle droit : c’est un triangle <b>rectangle</b>.", "Il a un angle obtus : il est <b>obtusangle</b>."],
  cu_q: "Quel est le nom <b>le plus précis</b> de ce quadrilatère ?",
  cu_o: ["Carré", "Rectangle", "Losange", "Parallélogramme", "Trapèze", "Quadrilatère quelconque"],
  cu_s: ["4 côtés égaux et 4 angles droits : c’est un <b>carré</b>. (C’est aussi un rectangle, un losange et un parallélogramme, mais « carré » est le nom le plus précis.)",
    "4 angles droits, mais ses côtés ne sont pas tous égaux : c’est un <b>rectangle</b>. (C’est aussi un parallélogramme.)",
    "4 côtés égaux, mais ses angles ne sont pas droits : c’est un <b>losange</b>. (C’est aussi un parallélogramme.)",
    "Ses côtés opposés sont parallèles et de même longueur, mais ses 4 côtés ne sont pas égaux et il n’a pas d’angle droit : c’est un <b>parallélogramme</b> (quelconque : ni rectangle ni losange).",
    "Une seule paire de côtés parallèles : c’est un <b>trapèze</b>.",
    "Aucun côté n’est parallèle à un autre : c’est un <b>quadrilatère quelconque</b>."],
  // classement inclusif : un parallélogramme est aussi un trapèze, donc on demande le nombre de paires de côtés parallèles
  cu2_q: "Combien de paires de côtés parallèles a ce quadrilatère ?",
  cu2_o: ["2 paires (parallélogramme)", "1 seule paire (trapèze)", "Aucune (quadrilatère quelconque)"],
  cu2_s: ["Ses côtés opposés sont parallèles deux à deux : <b>2 paires</b>, c’est un <b>parallélogramme</b> (et donc aussi un trapèze).", "Il n’a qu’<b>une paire</b> de côtés parallèles : c’est un <b>trapèze</b>, mais pas un parallélogramme.", "Il n’a <b>aucun</b> côté parallèle à un autre : c’est un <b>quadrilatère quelconque</b>."],
  ar_q: "Chaque petit carreau mesure 1 cm². Quelle est l’aire de la figure coloriée, en cm² ?",
  ar_s: (n, m) => m ? `C’est un rectangle : ${m} = <b>${n} cm²</b>. (On peut aussi compter les petits carreaux.)` : `On compte les petits carreaux coloriés : <b>${n} cm²</b>.`,
  arr_q: (l, w) => `Quelle est l’aire d’un rectangle de ${l} cm de long et ${w} cm de large, en cm² ?`,
  arr_s: (l, w, r) => `Aire = longueur × largeur = ${l} × ${w} = <b>${r} cm²</b>.`,
  cp_w: ["faces", "sommets", "arêtes"],
  // noms des solides de m4.cuerpos (même ordre que BODIES dans gen/mat4.js)
  cp_nom: ["un cube", "un prisme à base triangulaire", "un prisme à base carrée", "une pyramide à base carrée", "une pyramide à base triangulaire", "un prisme à base hexagonale", "une pyramide à base hexagonale"],
  cp_q: (w, n) => `Combien <b>${de4(w)}</b> a ${n} ?`,
  cp_s: (n, v) => `${cap(n)} a <b>${v[0]} faces, ${v[1]} sommets et ${v[2]} arêtes</b>.`,
  // tipo : identifiants internes du générateur (« cubo », « prisma », « piramide »)
  cp_s2: (name, k, tipo, n, v) => {
    const base = { 3: "un triangle", 4: "un carré", 6: "un hexagone" }[n], pre = tipo === "cubo" ? "Le cube est un prisme dont les bases sont des carrés (4 côtés)." : `La base est ${base} (${n} côtés).`;
    const w = ["faces", "sommets", "arêtes"][k], r = `<b>${v[k]} ${w}</b>`;
    const P = [`2 bases et ${n} faces sur les côtés : 2 + ${n} = ${r}`, `${n} sommets sur chaque base : ${n} + ${n} = ${r}`, `${n} arêtes sur chaque base et ${n} qui les relient : ${n} + ${n} + ${n} = ${r}`];
    const Y = [`1 base et ${n} triangles : 1 + ${n} = ${r}`, `${n} sommets sur la base, plus le sommet de la pyramide : ${n} + 1 = ${r}`, `${n} arêtes sur la base et ${n} qui montent jusqu’au sommet de la pyramide : ${n} + ${n} = ${r}`];
    return `${pre} ${(tipo === "piramide" ? Y : P)[k]}.`;
  },
  // cuerpo redondo : « solide arrondi », comme la leçon de CM1 et le titre fixé du CE2 « Polyèdres et solides arrondis »
  cr_q: "Est-ce un polyèdre ou un solide arrondi ?",
  cr_o: ["Polyèdre", "Solide arrondi"],
  cr_s: ["Toutes ses faces sont des polygones (planes) : c’est un <b>polyèdre</b>.", "Il a au moins une surface courbe (il peut rouler) : c’est un <b>solide arrondi</b>."],
  colores: ["rouge", "bleu", "vert", "jaune", "orange"],
  fr_q: (d, c) => `Voici les couleurs préférées des élèves d’une classe : ${d}. Quel est l’effectif de la réponse « <b>${c}</b> » ?`,
  fr_s: (c, f) => `On compte combien de fois « ${c} » apparaît : <b>${f}</b>.`,
  frt_q: d => `Voici les couleurs préférées des élèves d’une classe : ${d}. Combien d’élèves ont répondu ?`,
  frt_s: n => `On compte toutes les réponses : <b>${n}</b>.`,
  moda_q: d => `Voici les couleurs préférées des élèves d’une classe : ${d}. Quelle couleur a été choisie le plus souvent ?`,
  moda_s: (c, f) => `C’est celle qui a le plus grand effectif : <b>${c}</b> (${f} fois).`,
  // [contexte, valeur minimale, valeur maximale] (selon la grandeur ; notes sur 10 à l’école élémentaire)
  media_ctx: [["Les notes d’un élève à plusieurs contrôles (sur 10) sont", 3, 10, ["points", "point"]], ["Les buts marqués par une équipe de football en plusieurs matchs sont", 0, 6, ["buts", "but"]],
    ["Les nombres de livres lus cette année par quelques amis sont", 1, 15, ["livres", "livre"]], ["Les températures maximales (°C) de quelques jours de printemps sont", 12, 28, ["°C"]],
    ["Les points marqués par une équipe de basket en plusieurs matchs sont", 50, 95, ["points"]], ["Les âges de quelques cousins sont", 2, 14, ["ans"]]],
  media_q: (c, d) => `${c} : ${d}. Quelle est la moyenne ?`,
  media_s: (sum, t, n, m, u) => `On additionne toutes les données et on divise par leur nombre : (${sum}) : ${n} = ${t} : ${n} = <b>${m}</b> ${m === 1 && u[1] || u[0]}.`,
  dado: [["un nombre pair", 3], ["un 6", 1], ["un nombre plus grand que 4", 2], ["un nombre plus petit que 3", 2], ["un multiple de 3", 2], ["un nombre impair", 3], ["un nombre plus grand que 2", 4], ["un nombre différent de 1", 5]],
  pd_q: d => `On lance un dé. Quelle est la probabilité d’obtenir ${d} ? (Écris-la sous forme de fraction.)`,
  pb_q: (r, a, v) => `Dans un sac, il y a ${r === 1 ? "1 boule rouge" : `${r} boules rouges`}${v ? ", " : " et "}${a === 1 ? "1 bleue" : `${a} bleues`}${v ? ` et ${v === 1 ? "1 verte" : `${v} vertes`}` : ""}. On en tire une sans regarder. Quelle est la probabilité qu’elle soit rouge ?`,
  rul_q: "On fait tourner la roue. Quelle est la probabilité qu’elle s’arrête sur le rouge ? (Toutes les parts sont égales.)",
  pdj_s: (f, t) => `Probabilité = nombre de cas favorables / nombre de cas possibles = <b>${f}/${t}</b>.`,
  // m4.convlong / m4.convmasa (CM1 : sans décimaux ; en comptant les marches)
  cv4_s: (a, b, k, down, chain, f, v, r) => `Des ${a} aux ${b}, je ${down ? "descends" : "monte"} ${k === 1 ? "1 marche" : `${k} marches`} (${chain}) : je ${down ? "multiplie" : "divise"} par ${k > 1 ? `${Array(k).fill(10).join(" × ")} = ` : ""}${f}. ${v} ${down ? "×" : ":"} ${f} = <b>${r} ${b}</b>.`,
  dos_q: (a, big, b, small) => `Combien de <b>${small}</b> y a-t-il dans <b>${a} ${big} ${b} ${small}</b> ?`,
  dos_s: (a, big, b, small, f, A, r) => `Je convertis la grande unité en petite : ${a} ${big} = ${a} × ${f} = ${A} ${small}. J’ajoute : ${A} + ${b} = <b>${r} ${small}</b>.`,
  tkg_s: (down, a, A) => down ? `1 t = 1000 kg : je multiplie par 1000. ${a} × 1000 = <b>${A} kg</b>.` : `1 t = 1000 kg : je divise par 1000. ${A} : 1000 = <b>${a} t</b>.`,
});
// m4.fracdec (CM1 : fractions plus petites que 1)
S.FD = {
  grid_s: (n, col, su, x) => col ? `Il y a ${col === 1 ? "1 colonne" : `${col} colonnes`} de 10 (${col === 1 ? "1 dixième" : `${col} dixièmes`})${su ? ` et ${su === 1 ? "1 petit carreau seul (1 centième)" : `${su} petits carreaux seuls (${su} centièmes)`}` : ""} : ${n} ${pl4(n, "centième", "centièmes")} = <b>${x}</b>.` : `Il y a ${su === 1 ? "1 petit carreau seul : 1 centième" : `${su} petits carreaux seuls : ${su} centièmes`}, et aucune colonne entière (0 dixième) = <b>${x}</b>.`,
  dec_s: (n, x) => `${n}/10, c’est ${n === 1 ? "1 dixième" : `${n} dixièmes`} : le chiffre ${n} se place juste après la virgule. <b>${x}</b>.`,
  cent_s: (n, d, c, x) => `${n}/100, c’est ${n === 1 ? "1 centième" : `${n} centièmes`}, c’est-à-dire ${nw(d, "dixième", "dixièmes")} et ${nw(c, "centième", "centièmes")}. Après la virgule, d’abord les dixièmes (${d}), puis les centièmes (${c}) : <b>${x}</b>.`,
  df_s: (x, d, c, n) => `Dans ${x}, il y a ${nw(d, "dixième", "dixièmes")} et ${nw(c, "centième", "centièmes")}. Chaque dixième, c’est 10 centièmes : ${d} × 10 + ${c} = ${n} ${pl4(n, "centième", "centièmes")}. <b>${n}/100</b>.`,
};
// m4.euros (CM1)
S.EU = {
  ti_s: (a, b, c, ab, t) => `En alignant les virgules : ${a} + ${b} = ${ab} ; ${ab} + ${c} = <b>${t} €</b>.`,
  // J : bonds [de, à, centimes, montant]
  vu_s: (J, r, pay, p) => `Je compte à partir du prix jusqu’à ${pay} € :<br>${J.map(([u, v, c, e]) => `De ${u} à ${v} : ${c < 100 ? `${c} centimes` : `${e} €`}`).join("<br>")}<br>On me rend ${J.map(j => j[3]).join(" + ")} = <b>${r} €</b>.`,
  ud_s: (n, p, c, t, e, ct, r) => `Je convertis en centimes : ${p} € = ${c} centimes. ${c} × ${n} = ${t} centimes = ${e} ${pl4(e, "euro", "euros")}${ct ? ` et ${ct} centimes` : ""} = <b>${r} €</b>.`,
};
// m4.probfrac (CM1 : « cas favorables », en disant lesquels)
S.PF = {
  // [description, faces gagnantes]
  dado: [["un nombre pair", [2, 4, 6]], ["un 6", [6]], ["un nombre plus grand que 4", [5, 6]], ["un nombre plus petit que 3", [1, 2]], ["un 3 ou un 6", [3, 6]], ["un nombre impair", [1, 3, 5]], ["un nombre plus grand que 2", [3, 4, 5, 6]], ["un nombre différent de 1", [2, 3, 4, 5, 6]]],
  dado_s: c => `Cas favorables : ${c.length === 1 ? `le ${c[0]}, 1 cas` : `${c.slice(0, -1).map(x => "le " + x).join(", ")} et le ${c[c.length - 1]}, ${c.length} cas`}. Cas possibles : les 6 faces du dé. Probabilité = cas favorables / cas possibles = <b>${c.length}/6</b>.`,
  bolsa_s: (r, a, v, t) => `Cas favorables : ${r === 1 ? "la boule rouge, 1 cas" : `les ${r} boules rouges`}. Cas possibles : toutes les boules, ${v ? `${r} + ${a} + ${v}` : `${r} + ${a}`} = ${t}. Probabilité = <b>${r}/${t}</b>.`,
  rul_s: (c, n) => `Cas favorables : ${c === 1 ? "la part rouge, 1 cas" : `les ${c} parts rouges`}. Cas possibles : les ${n} parts de la roue. Probabilité = <b>${c}/${n}</b>.`,
};

// m4.calendario (les années ne passent pas par l’enveloppe qui groupe les nombres : voir la fin)
const CL = {
  dias: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  letras: ["L", "M", "M", "J", "V", "S", "D"],
  inicio: 0,   // la page du calendrier commence le lundi (indice dans « dias »)
  meses: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  dentro_q: (w, n) => `Aujourd’hui, nous sommes ${w}. Quel jour de la semaine serons-nous dans ${n} jours ?`,
  dentro_s: (w, n, q, r, w2) => `${n} = ${q} × 7${r ? ` + ${r}` : ""}. Dans ${q === 1 ? "7 jours" : `${7 * q} jours (${q} semaines)`}, nous serons de nouveau ${w}${r ? `, et ${r === 1 ? "1 jour de plus donne" : `${r} jours de plus donnent`} <b>${w2}</b>` : ` : ce sera <b>${w2}</b>`}.`,
  entre_q: (d1, m1, d2, m2, y, feb) => `Nous sommes le ${jr(d1)} ${m1}${feb ? ` ${y}` : ""}. Combien de jours reste-t-il jusqu’au ${jr(d2)} ${m2} ?`,
  entre_s: (m1, L, d1, d2, m2, bis) => `${cap(m1)} a ${L} jours${m1 === "février" ? (bis ? " (c’est une année bissextile)" : " (ce n’est pas une année bissextile)") : ""} : après aujourd’hui, ${L - d1 === 1 ? `il reste 1 jour ${de4(m1)} (le ${L})` : `il reste ${L} − ${d1} = ${L - d1} jours ${de4(m1)} (du ${d1 + 1} au ${L})`}. Ensuite, ${nw(d2, "jour", "jours")} ${de4(m2)} : ${L - d1} + ${d2} = <b>${L - d1 + d2}</b> jours.`,
  entre2_s: (m1, L, d1, m2, L2, bis2, d2, m3, bis1) => `${cap(m1)} a ${L} jours${bis1 === null ? "" : bis1 ? " (année bissextile)" : " (année non bissextile)"} : après aujourd’hui, ${L - d1 === 1 ? "il reste 1 jour" : `il reste ${L} − ${d1} = ${L - d1} jours`} ${de4(m1)}.<br>${cap(m2)} en entier : ${L2} jours${bis2 === null ? "" : bis2 ? " (année bissextile)" : " (année non bissextile)"}.<br>Et ${nw(d2, "jour", "jours")} ${de4(m3)}.<br>${L - d1} + ${L2} + ${d2} = <b>${L - d1 + L2 + d2}</b> jours.`,
  bis_q: "Laquelle de ces années est bissextile ?",
  bis_s: y => `Les années bissextiles reviennent tous les 4 ans : ${[y - 8, y - 4, y, y + 4].join(", ")}… Dans la liste, il n’y a que <b>${y}</b>.`,
  sera_q: y => `L’année ${y} est-elle bissextile ?`,
  sino: ["Oui", "Non"],
  sera_s: (y, b, list) => b ? `Les années bissextiles vont de 4 en 4 (…, ${list}, …) et ${y} en fait partie : <b>oui</b>, elle est bissextile ; son mois de février a 29 jours.` : `Les années bissextiles vont de 4 en 4 (…, ${list}, …) et ${y} n’en fait pas partie : <b>non</b>, elle n’est pas bissextile ; son mois de février a 28 jours.`,
  trim_q: n => `Combien de mois y a-t-il dans ${n} trimestres ?`,
  trim_s: n => `Un trimestre, c’est 3 mois : ${n} × 3 = <b>${3 * n}</b> mois.`,
  sem_q: n => `Combien de mois y a-t-il dans ${n} semestres ?`,
  sem_s: n => `Un semestre, c’est une demi-année, 6 mois : ${n} × 6 = <b>${6 * n}</b> mois.`,
  quin_q: n => `Combien de jours y a-t-il dans ${n} quinzaines ?`,
  quin_s: n => `Une quinzaine, c’est 15 jours : ${n} × 15 = <b>${15 * n}</b> jours.`,
  medio_q: n => `Combien de mois y a-t-il dans ${n} ans et demi ?`,
  medio_s: n => `${n} ans, c’est ${n} × 12 = ${12 * n} mois, et une demi-année, 6 mois : ${12 * n} + 6 = <b>${12 * n + 6}</b> mois.`,
  dec_q: n => `Combien de décennies y a-t-il dans ${n} siècles ?`,
  dec_s: n => `Un siècle, c’est 100 ans, c’est-à-dire 10 décennies : ${n} × 10 = <b>${10 * n}</b> décennies.`,
  sig_q: n => `Combien d’années y a-t-il dans ${n} siècles ?`,
  sig_s: n => `Un siècle, c’est 100 ans : ${n} × 100 = <b>${100 * n}</b> ans.`,
  ordT: ["premier", "deuxième", "troisième", "quatrième"],
  trimd_q: (t, y) => `Combien de jours compte le ${t} trimestre de ${y} ?`,
  trimd_s: (ms, ds, tot, bis, y) => `Ce trimestre, ce sont les mois ${de4(ms[0])}, ${ms[1]} et ${ms[2]}.${bis === null ? "" : ` ${y} ${bis ? "est une année bissextile : février a 29 jours" : "n’est pas une année bissextile : février a 28 jours"}.`} ${ds.join(" + ")} = <b>${tot}</b> jours.`,
  hoja_q: (d, w, d2, m) => `Sur la page du calendrier, le ${jr(d)} ${m} (entouré) est un ${w}. Quel jour de la semaine est le ${jr(d2)} ?`,
  hoja_s: (d, d2, add, w) => `${d2} − ${d} = ${add} : ${add === 7 ? "exactement une semaine" : `exactement ${add / 7} semaines`} plus tard. Ajouter 7 ramène au même jour de la semaine (la case juste en dessous) : c’est un <b>${w}</b>.`,
  cuantos_q: (d, w, m, y) => `Le ${jr(d)} ${m} ${y} est un ${w}. Combien de ${w}s y a-t-il dans ce mois ?`,
  cuantos_s: (w, list, n, L) => `Le mois a ${L} jours. En ajoutant et en enlevant 7, on trouve tous les ${w}s : ${list}. Il y en a <b>${n}</b>.`,
};

// m4.circulares (cercle = la ligne, disque = la surface)
S.CI = {
  nombre_q: "Comment s’appelle ce qui est dessiné en rouge ?",
  lineas: ["Rayon", "Diamètre", "Corde", "Arc"],
  figuras: ["Demi-disque", "Secteur circulaire", "Arc"],
  nombre_s: ["C’est un segment qui va du centre O jusqu’au cercle : c’est un <b>rayon</b>.", "C’est une corde qui passe par le centre O, la plus longue de toutes : c’est un <b>diamètre</b>.",
    "C’est un segment qui relie deux points du cercle sans passer par le centre : c’est une <b>corde</b>.", "C’est un morceau du cercle, une ligne courbe : c’est un <b>arc</b>.",
    "C’est la moitié d’un disque, limitée par un diamètre et la moitié du cercle : c’est un <b>demi-disque</b>.", "C’est la partie du disque comprise entre deux rayons et l’arc qui les relie, comme une part de gâteau : c’est un <b>secteur circulaire</b>."],
  cosas: ["une pizza", "un gâteau d’anniversaire", "un camembert", "une galette des rois"],
  partes_q: (w, n) => `On coupe ${w} en ${n} parts égales à partir du centre. Combien de degrés mesure l’angle de chaque part ?`,
  partes_s: (n, a) => `Le tour complet fait 360° : 360 : ${n} = <b>${a}</b>°.`,
  parte: n => ({ 2: "La moitié", 3: "Un tiers", 4: "Un quart", 5: "Un cinquième", 6: "Un sixième", 8: "Un huitième", 10: "Un dixième", 12: "Un douzième" })[n],
  cual_q: a => `Quelle fraction du disque représente un secteur de ${a}° ?`,
  cual_s: (a, n, p) => `${a}° tient ${n} fois dans 360° (360 : ${a} = ${n}) : le secteur représente <b>${p}</b> du disque.`,
  cuerda_q: r => `Un cercle a un rayon de ${r} cm. Combien de centimètres mesure sa plus longue corde ?`,
  cuerda_s: r => `La plus longue corde est le diamètre, qui mesure deux rayons : ${r} × 2 = <b>${2 * r}</b> cm.`,
  puede_q: (d, x) => `Dans un cercle de ${d} cm de diamètre, tu traces plusieurs cordes. L’une d’elles peut-elle mesurer ${x} cm ?`,
  puede_o: ["Oui", "Non"],
  puede_s: (d, x) => x < d ? `<b>Oui</b> : la plus longue corde est le diamètre, ${d} cm, et ${x} cm, c’est moins. Ce sera une corde qui ne passe pas par le centre.` : `<b>Non</b> : la plus longue corde est le diamètre, qui mesure ${d} cm, et ${x} cm, c’est plus.`,
  cuantas_q: a => `On coupe une galette ronde à partir du centre en parts égales de ${a}°. Combien de parts obtient-on ?`,
  cuantas_s: (a, n) => `Le tour complet fait 360° : 360 : ${a} = <b>${n}</b> parts.`,
};

// m4.coordenadas
S.CO = {
  // le couple s’écrit avec un point-virgule : (2 ; 3) (aussi dans les options)
  pt: (x, y) => `(${x} ; ${y})`,
  sitios: ["la fontaine", "le kiosque", "le trésor", "le grand arbre", "le banc"],
  coord_q: s => `Regarde le plan du parc. Quelles sont les coordonnées ${deArt(s)} ?`,
  coord_s: (s, x, y) => `En partant de (0 ; 0), pour aller ${aArt(s)}, j’avance de ${x} vers la droite et je monte de ${y} : c’est le point <b>(${x} ; ${y})</b>. On dit d’abord de combien on avance vers la droite, puis de combien on monte.`,
  hay_q: p => `Regarde le plan du parc. Qu’y a-t-il au point <b>${p}</b> ?`,
  hay_s: (x, y, s) => `En partant de (0 ; 0), j’avance de ${x} vers la droite et je monte de ${y} : au point (${x} ; ${y}), il y a <b>${s}</b>. Attention : (${y} ; ${x}) est un autre point !`,
  mueve_q: (x, y, p, q) => `Tu es au point (${x} ; ${y}). Tu avances de ${p} ${pl4(p, "pas", "pas")} vers la droite et tu montes de ${q}. En quel point es-tu maintenant ?`,
  mueve_s: (x, y, p, q, ex, ey) => `Ce que tu avances vers la droite s’ajoute au premier nombre : ${x} + ${p} = ${ex}. Ce que tu montes s’ajoute au second : ${y} + ${q} = ${ey}. Tu es en <b>(${ex} ; ${ey})</b>.`,
};

// m4.escala
const deL = s => s.startsWith("le ") ? "du " + s.slice(3) : "de " + s;
const aL = s => s.startsWith("le ") ? "au " + s.slice(3) : "à " + s;
S.ES = {
  metros: "mètres",
  sitios: ["la maison", "l’école", "la bibliothèque", "le gymnase", "la place"],
  camino_q: (a, b) => `Sur le plan, le chemin rouge va ${deL(a)} ${aL(b)} par les rues. Utilise l’échelle graphique : combien de mètres mesure le chemin en réalité ?`,
  camino_s: (v, h, w, r) => `L’échelle graphique indique que chaque carreau vaut ${v} m. Le chemin occupe ${nw(h, "carreau", "carreaux")} à l’horizontale et ${w} à la verticale : ${h} + ${w} = ${h + w} carreaux. ${h + w} × ${v} = <b>${r}</b> m.`,
  calle_q: (v, n) => `Sur un plan, chaque carreau représente ${v} m. Une rue droite occupe ${n} carreaux. Combien de mètres mesure-t-elle en réalité ?`,
  calle_s: (n, v, r) => `Distance réelle = nombre de carreaux × valeur d’un carreau : ${n} × ${v} = <b>${r}</b> m.`,
  km_q: (v, n) => `Sur un plan, chaque carreau vaut ${v} m. Un chemin occupe ${n} carreaux. Combien de kilomètres mesure-t-il en réalité ?`,
  km_s: (n, v, m, k) => `${n} × ${v} = ${m} m. Comme 1 km = 1000 m : ${m} : 1000 = <b>${k}</b> km.`,
  pueblos: ["Villehaute", "Villebasse", "Fontsoleil", "Valmont-sur-Rivière", "Clairmont"],
  mapa_q: (e, a, b, d) => `Sur une carte, 1 cm représente ${e} km. Avec la règle, on mesure ${d} cm entre ${a} et ${b}. Quelle distance sépare ces deux villages en réalité, en kilomètres ?`,
  mapa_s: (d, e) => `Chaque centimètre de la carte représente ${e} km : ${d} × ${e} = <b>${d * e}</b> km.`,
  // [quoi, longueur maximale en mètres]
  largos: [["un parc", 1500], ["une avenue", 3000], ["un pont", 1000], ["la promenade du bord de mer", 3000], ["une rue", 1200]],
  plano_q: (e, w, r) => `Sur un plan, 1 cm représente ${e} m. ${cap(w)} mesure ${r} m de long. Quelle longueur occupe-t-${/^(une|la) /.test(w) ? "elle" : "il"} sur le plan, en centimètres ?`,
  plano_s: (r, e, cm) => `Sur le plan, 1 cm représente ${e} m : ${r} : ${e} = <b>${cm}</b> cm.`,
};

Object.assign(S, {
  // m4.jerarquia (priorités opératoires)
  JE: {
    lead: { md: "D’abord les multiplications et les divisions, puis les additions et les soustractions", par: "D’abord les parenthèses", lr: "Il n’y a que des additions et des soustractions, donc on calcule de gauche à droite",
      mdlr: "D’abord la multiplication, puis l’addition et la soustraction, de gauche à droite", pmd: "D’abord les parenthèses, puis la multiplication et, à la fin, la soustraction", mdiz: "La division et la multiplication ont la même priorité, donc on calcule de gauche à droite" },
    s: (k, st) => `${S.JE.lead[k]} :<br>${st.slice(0, -1).join("<br>")}${st.length > 1 ? "<br>" : ""}${st[st.length - 1].replace(/= (\d+)$/, "= <b>$1</b>")}.`,
  },
  // m4.propdiv : barrer les zéros
  pd_s3: (z, D2, b, r, d, D) => `${D} et ${d} se terminent par des zéros : je barre ${z === 1 ? "un zéro" : "deux zéros"} dans chacun (c’est diviser les deux par ${z === 1 ? 10 : 100}). Il reste ${D2} : ${b} = <b>${r}</b>.`,
  // m4.probdiv
  PV: {
    precio_s: (t, p, m) => `C’est un groupement : combien de fois ${p} € dans ${t} € ? ${t} : ${p} = <b>${m}</b> tee-shirts (${p} × ${m} = ${t}).`,
    max_q: (t, p) => `Tu as ${t} € et tu achètes autant de tee-shirts à ${p} € que possible. Combien de tee-shirts achètes-tu ?`,
    max_s: (t, p, m, r) => `${t} : ${p}, cela donne ${m} et il reste ${r} €. Avec ${r} €, on ne peut pas acheter un autre tee-shirt : le reste n’est pas dépensé et tu achètes <b>${m}</b> tee-shirts.`,
    cuerda_q: (n, t) => `On a ${n} m de corde et on coupe des morceaux de ${t} m. Combien de mètres de corde reste-t-il ?`,
    cuerda_s: (n, t, q, r) => `${divr(n, t, q, r)}. On obtient ${q} morceaux, mais la question porte sur ce qui reste : le reste, <b>${r} m</b>. Je vérifie : ${t} × ${q} + ${r} = ${n}.`,
    // [ce qu’on partage, entre qui, (inutilisé en français)]
    rep: [["vignettes", "amis", true], ["billes", "enfants", true], ["autocollants", "camarades", false], ["bonbons", "cousins", false]],
    rep_q: (n, c, k, w) => `On partage ${n} ${c} en parts égales entre ${k} ${w}. Combien ${de4(c)} reçoit chacun ?`,
    rep_s: (n, k, q, r, c) => `C’est un partage : je cherche la part de chacun. ${divr(n, k, q, r)}. Chacun reçoit <b>${q}</b> ${c}${r ? ` (et ${r === 1 ? "il en reste 1, qui ne suffit pas" : `il en reste ${r}, qui ne suffisent pas`} pour tout le monde)` : ""}.`,
  },
  // m4.sumadec : l’opération posée en colonnes, comme la leçon (A, B, Rr en centièmes)
  SD: {
    s: (add, A, B, Rr, pad) => {
      const f = v => `${Math.floor(v / 100)},${String(v % 100).padStart(2, "0")}`, dg = (v, i) => Math.floor(v / 10 ** i) % 10;
      const nom = ["Centièmes", "Dixièmes", "Unités", "Dizaines", "Centaines"], L = [`${pad ? "J’ajoute des zéros et je pose" : "Je pose"} l’opération en alignant les virgules : ${f(A)} ${add ? "+" : "−"} ${f(B)}`];
      const ncol = Math.max(String(Math.max(A, B)).length, 3);
      let c = 0;
      for (let i = 0; i < ncol; i++) {
        const a = dg(A, i), b = dg(B, i);
        if (add) { const s = a + b + c; L.push(`${nom[i]} : ${a} + ${b}${c ? " + 1" : ""} = ${s}${s >= 10 ? ` : je pose ${s - 10} et je retiens 1` : ""}`); c = s >= 10 ? 1 : 0; }
        else {
          if (i >= String(A).length && !c) break;
          const bb = b + c, pre = c ? `en bas, ${b} + 1 = ${bb}. ` : "";
          if (a < bb) { L.push(`${nom[i]} : ${pre}${a} − ${bb}, c’est impossible : ${a + 10} − ${bb} = ${a + 10 - bb} et je retiens 1`); c = 1; }
          else { L.push(`${nom[i]} : ${pre}${a} − ${bb} = ${a - bb}`); c = 0; }
        }
      }
      if (add && c) L.push(`${nom[ncol]} : la retenue, 1`);
      return `${L.join("<br>")}<br>Je descends la virgule : <b>${f(Rr)}</b>.`;
    },
  },
  // m4.convlong / m4.convmasa : écrire avec deux unités et le problème des verres
  par_q: (n, small, big) => `Écris <b>${n} ${small}</b> en ${big} et ${small}.`,
  par_s: (n, small, big, f, q, qf, r) => `1 ${big} = ${f} ${small}. ${n} ${small} = ${qf} ${small} + ${r} ${small} = <b>${q} ${big} ${r} ${small}</b>.`,
  recip: [["Une bouteille"], ["Une carafe"], ["Un bidon"]],
  vasos_q: (rec, l, v) => `${rec} contient ${l === 1 ? "1 litre" : `${l} litres`} d’eau. Combien de verres de ${v} mL peut-on remplir ?`,
  vasos_s: (l, ml, v, n) => `Je convertis les litres en millilitres : ${l} L = ${l} × 1000 = ${ml} mL. ${ml} : ${v} = <b>${n}</b> verres.`,
  // m4.triangulos : d’après les côtés (un triangle équilatéral est aussi isocèle : on demande le nom le plus précis)
  trl_q: l => `Un triangle a des côtés de ${lst(l)}. Quel est son nom le plus précis d’après ses côtés ?`,
  trl_o: ["Équilatéral", "Isocèle", "Quelconque"],
  trl_s: [L => `Je compare les côtés : les trois mesurent ${L[0]} cm. Ils sont égaux, donc il est <b>équilatéral</b> (c’est un triangle isocèle particulier).`,
    L => { const s = L.slice().sort((p, q) => p - q), eq = s[0] === s[1] ? s[0] : s[2], ot = s[0] === s[1] ? s[2] : s[0]; return `Je compare les côtés : deux sont égaux (${eq} cm) et le troisième est différent (${ot} cm), donc il est <b>isocèle</b>.`; },
    L => `Je compare les côtés : ${lst(L.map(v => v + " cm"))}, les trois sont différents, donc il est <b>quelconque</b>.`],
});

// m4.grandes (classes des millions, des mille et des unités)
const GA = g => `la classe des ${g.toLowerCase()}`;
S.GR = {
  gnom: ["Millions", "Mille", "Unités"],
  valor_s: (g, d, pos, v) => `Je sépare les classes : ${g}. Le chiffre ${d} est au rang des ${pos}, donc il vaut <b>${v}</b>.`,
  escr_s: (parts, n) => `${parts.map(([nm, w, c]) => `${nm} : ${w ? `« ${w} »` : "on ne dit rien"} → ${c}`).join("<br>")}<br>Nombre : <b>${n}</b>.`,
  leer_s: (g, parts, w) => `Je sépare les chiffres par groupes de trois à partir de la droite : ${g}.<br>${parts.map(([nm, ww, c]) => `${nm} (${c}) : ${ww ? `« ${ww} »` : "on ne dit rien"}`).join("<br>")}<br>On lit <b>${w}</b>.`,
  cmp_q: (a, b) => `Complète avec >, &lt; ou = : <b>${a} ☐ ${b}</b>`,
  cmp1_s: (a, la, b, lb, cr) => `${a} a ${la} chiffres et ${b} en a ${lb}. Celui qui a le plus de chiffres est le plus grand : <b>${a} ${cr ? "&lt;" : ">"} ${b}</b>.`,
  cmp2_s: (len, eqs, nm, va, vb, a, b, cr) => `Les deux ont ${len} chiffres. Je compare classe par classe à partir de la gauche : ${eqs.map(([g, v]) => `${GA(g)} est la même (${v}) ; `).join("")}dans ${GA(nm)}, ${va} ${cr ? "&lt;" : ">"} ${vb}. Donc <b>${a} ${cr ? "&lt;" : ">"} ${b}</b>.`,
};
// m4.ordenes
S.OR = {
  ordp: ["unités", "dizaines", "centaines", "milliers", "dizaines de mille", "centaines de mille", "unités de millions"],
  ordq: ["unités", "dizaines", "centaines", "milliers", "dizaines de mille", "centaines de mille", "millions"],
  ab: ["U", "D", "C", "UM", "DM", "CM"], ab1: ["U", "D", "C", "UM", "DM", "CM", "million"], abv: ["U", "D", "C", "UM", "DM", "CM", "millions"],
  tapa: ["", "les unités", "les dizaines et les unités", "les centaines, les dizaines et les unités"],
  cuantas_q: (o, n) => `Combien y a-t-il ${de4(o)} en tout dans <b>${n}</b> ?`,
  bill_q: (n, b) => `Tu veux payer ${n} € seulement avec des billets de ${b} €. Combien de billets te faut-il ?`,
  cuantas_s: (o, tapa, q, ceros, qs, n, f, bill) => `${bill ? `Je cherche combien il y a ${de4(o)} dans ${n}. ` : ""}Je cache ${tapa} : ${q}|${ceros}. Il y a <b>${qs}</b> ${o}${bill ? ` : il faut ${qs} billets de ${f} €` : ""} (${qs} × ${f} = ${n}).`,
  comp_s: (lista, n) => `Je place chaque chiffre à son rang ; les rangs qui n’apparaissent pas reçoivent un 0 : ${lista} → <b>${n}</b>.`,
  cifra_s: (g, pos, d, v) => `Je sépare les classes : ${g}. En comptant à partir de la droite (unités, dizaines, centaines…), au rang des ${pos}, il y a le <b>${d}</b>${d ? ` (il vaut ${v})` : " (il ne vaut rien, mais il garde la place)"}.`,
  conv_q: (o, v, oq) => `Combien ${de4(o)} font ${v} ${oq} ?`,
  conv_s: (chain, v, ab, f, r, abb, saltos) => `${chain}${saltos > 1 ? " (chaque saut multiplie par 10)" : ""}. Donc ${v} ${ab} = ${v} × ${f} = <b>${r}</b> ${abb}.`,
};
// m4.redondeo (pos : « arrondir à la centaine » ; RK : « le chiffre des centaines »)
const RK = ["unités", "dizaines", "centaines", "milliers", "dizaines de mille", "centaines de mille", "millions"];
S.RD = {
  pos: ["à l’unité", "à la dizaine", "à la centaine", "au millier", "à la dizaine de mille", "à la centaine de mille", "au million"],
  red_q: (n, p) => `Arrondis <b>${n}</b> ${p}.`,
  // carry : [[rang, chiffre], …] à partir de celui qui augmente
  red_s: (pos, p, look, up, c, carry, r) => {
    const head = `Je regarde le chiffre voisin, celui des ${RK[p - 1]} (juste à droite) : c’est ${look}. `;
    if (!up) return `${head}Comme il est plus petit que 5, le chiffre des ${RK[p]} reste ${c} et les chiffres à sa droite deviennent des zéros : <b>${r}</b>.`;
    if (c < 9) return `${head}Comme il vaut 5 ou plus, le chiffre des ${RK[p]} augmente de 1 : il passe de ${c} à ${c + 1}, et les chiffres à sa droite deviennent des zéros : <b>${r}</b>.`;
    const [q, d] = carry[carry.length - 1], mid = carry.slice(1, -1).map(([qq]) => ` ; le chiffre des ${RK[qq]} est aussi un 9 : j’écris 0 et je retiens 1 pour les ${RK[qq + 1]}`).join("");
    return `${head}Comme il vaut 5 ou plus, le chiffre des ${RK[p]} augmente de 1, mais c’est un 9 : il devient 10, donc j’écris 0 et je retiens 1 pour les ${RK[p + 1]}${mid} ; ${d ? `le chiffre des ${RK[q]} passe de ${d} à ${d + 1}` : `au rang des ${RK[q]}, il apparaît un 1`}. Les chiffres à droite deviennent des zéros : <b>${r}</b>.`;
  },
  est_q: (p, e) => `Cherche un ordre de grandeur en arrondissant chaque nombre ${p} : <b>${e}</b>.`,
  est_s: (a, A, la, b, B, lb, add, r, ex) => `${a} ≈ ${A} (le chiffre voisin est ${la}) et ${b} ≈ ${B} (le chiffre voisin est ${lb}). Ordre de grandeur : ${A} ${add ? "+" : "−"} ${B} = <b>${r}</b>. (Le calcul exact donne ${ex} : l’ordre de grandeur est cohérent.)`,
};
// m4.mental
S.ME = {
  q: e => `Calcule de tête : <b>${e}</b>.`,
  suma_s: (a, up, e, b, r) => `J’ajoute ${up} et j’enlève ${e} : ${a} + ${up} = ${b} ; j’ai ajouté ${e} de trop : ${b} − ${e} = <b>${r}</b>.`,
  resta_s: (a, up, e, b, r) => `J’enlève ${up} et je rajoute ${e} : ${a} − ${up} = ${b} ; j’ai enlevé ${e} de trop : ${b} + ${e} = <b>${r}</b>.`,
  por5_s: (n, t, r) => `Multiplier par 5, c’est multiplier par 10 puis diviser par 2 : ${n} × 10 = ${t} ; ${t} : 2 = <b>${r}</b>.`,
  por9_s: (n, t, r) => `Multiplier par 9, c’est multiplier par 10 puis enlever le nombre une fois : ${n} × 10 = ${t} ; ${t} − ${n} = <b>${r}</b>.`,
  parm_s: (x, y, p, m, r) => `Je regroupe d’abord la paire amie, qui donne un nombre rond : ${x} × ${y} = ${p}. Ensuite, ${p} × ${m} = <b>${r}</b>.`,
  pars_s: (a, c, b, r) => `Je cherche la paire amie qui fait 100 : ${a} + ${c} = 100. J’ajoute le nombre qui reste : 100 + ${b} = <b>${r}</b>.`,
  desc_s: (a, n, t, u, p1, p2, r) => `Je décompose ${n} = ${t} + ${u} : ${a} × ${t} + ${a} × ${u} = ${p1} + ${p2} = <b>${r}</b>.`,
};
// m4.series
S.SE = {
  sig_q: s => `Quel nombre vient ensuite dans la suite <b>${s}, …</b> ?`,
  falta_q: s => `Quel nombre manque dans la suite <b>${s}</b> ?`,
  regla_q: s => `Quelle est la règle de la suite <b>${s}, …</b> ?`,
  ar_s: (s, d, last, r) => `De ${s[0]} à ${s[1]}, il y a ${Math.abs(d)} ; de ${s[1]} à ${s[2]}, il y a ${Math.abs(d)} ; de ${s[2]} à ${s[3]}, il y a encore ${Math.abs(d)}. La règle est ${d > 0 ? "d’ajouter" : "d’enlever"} ${Math.abs(d)} : ${last} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = <b>${r}</b>.`,
  mul_s: (s, m, last, r) => `On n’ajoute pas toujours le même nombre. J’essaie de multiplier : ${s[0]} × ${m} = ${s[1]}, ${s[1]} × ${m} = ${s[2]}, ${s[2]} × ${m} = ${s[3]}. La règle est de multiplier par ${m} : ${last} × ${m} = <b>${r}</b>.`,
  falta_s: (s, j, d) => { const ref = j === 1 ? `de ${s[2]} à ${s[3]}` : `de ${s[j - 2]} à ${s[j - 1]}`; return `${cap(ref)}, il y a ${Math.abs(d)} : la règle est ${d > 0 ? "d’ajouter" : "d’enlever"} ${Math.abs(d)}. ${s[j - 1]} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = <b>${s[j]}</b>. Je vérifie : ${s[j]} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = ${s[j + 1]}.`; },
  rsum: d => `Ajouter ${d}`, rres: d => `Enlever ${d}`, rmul: m => `Multiplier par ${m}`,
  rsum_s: (s, d) => `De ${s[0]} à ${s[1]}, il y a ${Math.abs(d)}, et de ${s[1]} à ${s[2]} aussi : la suite ${d > 0 ? "monte" : "descend"} toujours de la même quantité. La règle : <b>${d > 0 ? "ajouter" : "enlever"} ${Math.abs(d)}</b>.`,
  rmul_s: (s, m) => `De ${s[0]} à ${s[1]}, l’écart n’est pas le même que de ${s[1]} à ${s[2]} : on n’ajoute pas toujours le même nombre. Mais ${s[0]} × ${m} = ${s[1]} et ${s[1]} × ${m} = ${s[2]} : la règle est de <b>multiplier par ${m}</b>.`,
  // [un objet, plusieurs, ce qu’on compte, objet féminin, (inutilisé en français)], le premier, ce qu’ajoute chacun
  crece: [[["table", "tables", "chaises", true, true], 4, 2], [["triangle", "triangles", "allumettes", false, true], 3, 2], [["carré", "carrés", "allumettes", false, true], 4, 3], [["wagon", "wagons", "roues", false, true], 6, 4]],
  crece_q: ([u, v, c], f, s, n) => `Avec 1 ${u}, il y a ${f} ${c} ; avec 2 ${v}, il y en a ${f + s} et avec 3 ${v}, il y en a ${f + 2 * s}. Si on continue de la même façon, combien y aura-t-il ${de4(c)} avec ${n} ${v} ?`,
  crece_s: ([u, v, c, fem], f, s, n) => `Chaque ${fem ? "nouvelle" : "nouveau"} ${u} ajoute ${s} ${c}. ${fem ? "La première" : "Le premier"} en a ${f}, et les ${n - 1} autres (${n} − 1) en ajoutent ${s} chacun${fem ? "e" : ""} : ${f} + ${n - 1} × ${s} = ${f} + ${(n - 1) * s} = <b>${f + (n - 1) * s}</b> ${c}.`,
};
// m4.hueco (égalités à compléter : l’opération inverse)
S.HU = {
  q: e => `Quel nombre faut-il écrire dans la case vide ? <b>${e}</b>`,
  s_suma: (c, a, x, comp) => `La soustraction est l’opération inverse de l’addition : ${c} − ${a} = <b>${x}</b>. Je vérifie : ${comp}.`,
  s_ini: (a, b, c) => `J’avais un nombre, j’ai enlevé ${b} et il me reste ${a} : l’addition est l’opération inverse de la soustraction. ${a} + ${b} = <b>${c}</b>. Je vérifie : ${c} − ${b} = ${a}.`,
  s_quita: (c, a, x) => `La case vide, c’est ce qu’on enlève ! J’avais ${c} et il me reste ${a} : ce que j’ai enlevé, c’est l’écart entre ${a} et ${c}. ${c} − ${a} = <b>${x}</b>. Je vérifie : ${c} − ${x} = ${a}.`,
  s_mul: (c, a, x, comp) => `La division est l’opération inverse de la multiplication : ${c} : ${a} = <b>${x}</b>. Je vérifie : ${comp}.`,
  s_div: (a, b, c) => `J’ai partagé un nombre en ${b} parts égales et chaque part vaut ${a} : la multiplication est l’opération inverse de la division. ${a} × ${b} = <b>${c}</b>. Je vérifie : ${c} : ${b} = ${a}.`,
  s_entre: (c, a, x) => `Je cherche en combien de parts il faut partager ${c} pour que chaque part vaille ${a} : ${c} : ${a} = <b>${x}</b>. Je vérifie : ${c} : ${x} = ${a}.`,
};
// m4.dospasos
S.DP = {
  // [objets, féminin]
  objs: [["vignettes", true], ["billes", true], ["autocollants", false], ["points", false]],
  comp_q: (N1, a, o, N2, d, mas, fem) => `${N1} a ${a} ${o} et ${N2} en a ${d} de ${mas ? "plus" : "moins"} ${que4(N1)}. Combien ${de4(o)} les deux enfants ont-ils en tout ?`,
  comp_s: (N1, N2, a, d, b, t, mas, o, fem) => `D’abord, je cherche ${fem ? "celles" : "ceux"} ${de4(N2)} : ${a} ${mas ? "+" : "−"} ${d} = ${b} ${o}.<br>Ensuite, j’additionne les deux : ${a} + ${b} = <b>${t}</b> ${o}.<br>(Attention : ${b}, ce sont seulement ${fem ? "celles" : "ceux"} ${de4(N2)}.)`,
  // [contenant, objets, entre qui, (inutilisé en français)]
  rep: [["boîtes", "biscuits", "amis", false], ["paquets", "feutres", "tables", false], ["pochettes", "vignettes", "enfants", true]],
  rep_q: (c, caja, p, cosa, n, q) => `On achète ${c} ${caja} de ${p} ${cosa} et on les partage en parts égales entre ${n} ${q}. Combien ${de4(cosa)} ${q === "tables" ? "reçoit chaque table" : "reçoit chacun"} ?`,
  rep_s: (c, p, t, n, r, cosa, q) => `${cap(cosa)} en tout : ${c} × ${p} = ${t}.<br>${q === "tables" ? "Pour chaque table" : "Pour chacun"} : ${t} : ${n} = <b>${r}</b>.<br>En une seule expression : ${c} × ${p} : ${n} = ${t} : ${n} = ${r}.`,
};
// m4.fraccomp
S.FC = {
  q: (l, r) => `Complète avec >, &lt; ou = : <b>${l} ☐ ${r}</b>`,
  eq_s: (a, b, c, d, k, s1, L, Rr, s) => `De ${b} à ${d}, on multiplie par ${k} : ${a}/${b} = ${a * k}/${d}. Maintenant, les parts ont la même taille : ${a * k} ${s1} ${c}. Donc <b>${L} ${s} ${Rr}</b>.`,
  uni_s: (n, d, rel, L, Rr, s) => `${rel === 1 ? `Dans ${n}/${d}, le numérateur est plus petit que le dénominateur : on n’arrive pas à une unité entière (il ${d - n === 1 ? "manque 1 part" : `manque ${d - n} parts`}).` : rel === 2 ? `Dans ${n}/${d}, le numérateur et le dénominateur sont égaux : c’est exactement une unité.` : `Dans ${n}/${d}, le numérateur est plus grand que le dénominateur : il faut des parts d’une autre unité.`} Donc <b>${L} ${s} ${Rr}</b>.`,
  medio: h => `${nw(h, "part", "parts")} et demie`, trozos: h => `${h} parts`,
  mit1_s: (n, d, h, s1, L, Rr, s) => `La moitié de ${d}, c’est ${h} : 1/2 = ${h}/${d}. Comme ${n} ${s1} ${h}, <b>${L} ${s} ${Rr}</b>.`,
  mit2_s: (x, d1, h1, y, d2, h2, L, Rr, s) => `Je compare chacune avec la moitié. La moitié de ${d1} parts, c’est ${h1} : ${x === 1 ? "1 n’y arrive pas" : `${x} n’y arrivent pas`}, donc ${x}/${d1} est moins de la moitié. La moitié de ${d2} parts, c’est ${h2} : ${y} la dépassent, donc ${y}/${d2} est plus de la moitié. C’est pourquoi <b>${L} ${s} ${Rr}</b>.`,
};
// m4.equivfr (fractions égales)
S.EQ = {
  mul_s: (a, b, k) => `De ${b} à ${b * k}, on multiplie par ${k}. On fait de même pour le numérateur : ${a} × ${k} = <b>${a * k}</b>. Ainsi, ${a}/${b} = ${a * k}/${b * k}.`,
  div_s: (a, b, k) => `De ${a * k} à ${a}, on divise par ${k}. On fait de même pour le dénominateur : ${b * k} : ${k} = <b>${b}</b>. Ainsi, ${a * k}/${b * k} = ${a}/${b}.`,
  opt_s: (a, b, k) => `Je multiplie le numérateur et le dénominateur par le même nombre, ${k} : ${a} × ${k} = ${a * k} et ${b} × ${k} = ${b * k}. C’est <b>${a * k}/${b * k}</b>. (Ajouter le même nombre en haut et en bas, ça ne marche pas.)`,
  son_q: (f, g) => `Les fractions <b>${f}</b> et <b>${g}</b> sont-elles égales ?`,
  sino: ["Oui", "Non"],
  son_s: (a, b, c, k, yes) => `De ${b} à ${b * k}, on multiplie par ${k}. Je fais de même en haut : ${a} × ${k} = ${a * k}${yes ? `, c’est justement l’autre numérateur : <b>oui</b>, elles sont égales.` : `, mais l’autre numérateur est ${c} : <b>non</b>, elles ne sont pas égales.`}`,
};
// m4.sumfr
S.SF = {
  uno_s: (b, d) => `J’écris l’unité avec le même dénominateur : 1 = ${d}/${d}. ${d}/${d} − ${b}/${d} = <b>${d - b}/${d}</b> (${d} − ${b} = ${d - b}).`,
  llenos: [["Une bouteille est pleine d’eau", "on en boit"], ["Une carafe est pleine de jus", "vous en buvez"], ["Un gâteau est entier", "on en mange"], ["Un réservoir est plein d’eau", "on en utilise"]],
  queda_q: (c, v, b, d) => `${c} et ${v} ${lesF(b, d)}. Quelle fraction reste-t-il ?`,
  queda_s: (c, b, d) => `Au début, il y avait ${d}/${d}. Il reste ${d}/${d} − ${b}/${d} = <b>${d - b}/${d}</b>.`,
  obras: [["une clôture", "tu peins"], ["une fresque", "tu peins"], ["un puzzle", "tu fais"], ["un livre", "tu lis"]],
  falta_q: (o, v, a, b, d) => `Lundi, ${v} ${lesF(a, d)} d’${o} et mardi, ${lesF(b, d)}. Quelle fraction te reste-t-il pour finir ?`,
  falta_s: (o, a, b, d) => `J’en ai fait ${a}/${d} + ${b}/${d} = ${a + b}/${d}. Finir, c’est arriver à ${d}/${d} : il me manque ${d}/${d} − ${a + b}/${d} = <b>${d - a - b}/${d}</b>.`,
};
// m4.fracde
const FRN = { 2: ["demi", "demis"], 3: ["tiers", "tiers"], 4: ["quart", "quarts"], 5: ["cinquième", "cinquièmes"], 6: ["sixième", "sixièmes"], 7: ["septième", "septièmes"], 8: ["huitième", "huitièmes"], 9: ["neuvième", "neuvièmes"], 10: ["dixième", "dixièmes"], 11: ["onzième", "onzièmes"], 12: ["douzième", "douzièmes"] };
const frw = (n, d, L) => n === 1 ? (d === 2 ? "La moitié" : `Un ${FRN[d][0]}`) : `${cap(L.words(n))} ${FRN[d][1]}`;
S.FN = {
  s: (N, n, d, p, r, L, obj) => n === 1 ? `${frw(1, d, L)} de ${N}, c’est ${N} : ${d} = <b>${p}</b>.` : `${frw(1, d, L)} de ${N}, c’est ${N} : ${d} = ${p}. ${frw(n, d, L)}, c’est ${p} × ${n} = <b>${r}</b>${obj ? ` ${obj}` : ""}.`,
  // [unité, combien de la petite, petite unité, dénominateurs]
  med: [["heure", 60, "minutes", [2, 3, 4, 5, 6, 10, 12]], ["kilogramme", 1000, "grammes", [2, 4, 5, 10]], ["litre", 1000, "millilitres", [2, 4, 5, 10]]],
  med_q: (u, n, d, w) => `Combien de ${u} y a-t-il dans <b>${n}/${d} ${de4(w)}</b> ?`,
  med_s: (w, tot, u, n, d, p, r, L) => { const pre = `${w === "heure" ? "Une" : "Un"} ${w}, c’est ${tot} ${u}. ${frw(1, d, L)}, c’est ${tot} : ${d} = `; return n === 1 ? `${pre}<b>${p} ${u}</b>.` : `${pre}${p} ${u}. ${frw(n, d, L)}, c’est ${p} × ${n} = <b>${r} ${u}</b>.`; },
  queda: [[(N, n, d) => `Un livre a ${N} pages et tu en as déjà lu ${lesF(n, d)}. Combien de pages te reste-t-il à lire ?`, "pages"],
    [(N, n, d) => `Tu as ${N} € d’économies et tu en dépenses ${lesF(n, d)} pour un cadeau. Combien d’euros te reste-t-il ?`, "€"],
    [(N, n, d) => `Une randonnée fait ${N} km et vous avez déjà parcouru ${lesF(n, d)} du chemin. Combien de kilomètres vous reste-t-il ?`, "km"]],
  queda_s: (N, n, d, p, r, u, L) => `${frw(1, d, L)}, c’est ${N} : ${d} = ${p} ${u}. ${n === 1 ? `On a déjà fait ${n}/${d}` : `On a déjà fait les ${n}/${d}`} : il reste ${d - n === 1 ? `${d - n}/${d}` : `les ${d - n}/${d}`} (ce qui manque pour arriver à ${d}/${d}) : ${p} × ${d - n} = <b>${r} ${u}</b>.`,
};
// m4.decleer (comme m4.leerdec, mais en comparant : 4,6 = 4,60 et parties entières différentes)
S.DL = {
  dw_s: (e, c, d, u, x) => `Les unités (${e}) se placent avant la virgule. ${c} ${pl4(c, "centième", "centièmes")}, c’est ${d} ${pl4(d, "dixième", "dixièmes")} et ${u} ${pl4(u, "centième", "centièmes")} : après la virgule, d’abord les dixièmes (${d}), puis les centièmes (${u}). <b>${x}</b>.`,
  igual_s: (a, b, t) => `${a} et ${b} ont la même partie entière et ${t} ${pl4(t, "dixième", "dixièmes")} ; ${t} ${pl4(t, "dixième", "dixièmes")}, c’est ${t}0 centièmes. Un zéro à la fin de la partie décimale ne change pas le nombre : <b>${a} = ${b}</b>.`,
  ent_s: (a, b, ea, eb, s) => `Je compare d’abord la partie entière : ${ea} ${s} ${eb}. C’est fini, pas besoin de regarder plus loin (même si l’un des deux a plus de chiffres) : <b>${a} ${s} ${b}</b>.`,
  dec_s: (e, da, db, a, b, s) => `La partie entière est la même (${e}). Je compare les dixièmes : ${da[0]} et ${db[0]}.${da[0] !== db[0] ? "" : ` Ils sont égaux : je compare les centièmes, ${da[1]} et ${db[1]}.`} Donc <b>${a} ${s} ${b}</b>. (Si ça t’aide, écris les deux nombres avec deux chiffres après la virgule.)`,
};
// m4.medirang
S.MA = {
  tr_q: "Combien mesure l’angle rouge ? Le centre du rapporteur est placé sur le sommet.",
  tr_s: (th, left) => `Un côté passe par le 0 de ${left ? "gauche, celui de la graduation intérieure (en bleu)" : "droite, celui de la graduation extérieure (en noir)"}. Je compte à partir de ce 0 : l’autre côté indique <b>${th}°</b>. (Sur l’autre graduation, on lit ${180 - th}, mais elle commence au 0 de l’autre côté.)`,
  rel_q: h => `Quel angle forment les aiguilles à ${h === 1 ? "1 heure" : `${h} heures`} pile, du côté le plus petit ? (En degrés.)`,
  rel_s: (h, e, r) => `Le tour complet fait 360° et l’horloge a 12 nombres : entre deux nombres voisins, il y a 360 : 12 = 30°. ${h <= 6 ? `Du 12 au ${h}` : `Du côté le plus petit, du ${h} au 12`}, il y a ${e === 1 ? "1 intervalle" : `${e} intervalles`} : ${e} × 30 = <b>${r}°</b>.`,
};
// m4.areacuad
S.AQ = {
  fil_s: (w, h, n) => `C’est un rectangle : ${h} rangées de ${w} petits carreaux. ${w} × ${h} = <b>${n} cm²</b>.`,
  cnt_s: (n, w, h, c) => `S’il était complet, il y aurait ${w} × ${h} = ${w * h} petits carreaux, mais il ${c === 1 ? "manque 1 petit carreau" : `manque ${c} petits carreaux`} dans un coin : ${w * h} − ${c} = <b>${n} cm²</b>. (On peut aussi les compter un par un.)`,
  arr_s: (l, w, r) => `On peut placer ${w} rangées de ${l} carrés de 1 cm de côté : ${l} × ${w} = <b>${r} cm²</b>.`,
  med_q: "Quelle est l’aire de la figure, en petits carreaux ? Les triangles jaunes sont des demi-carreaux.",
  med_s: (e, m, q, r) => `Je compte les carreaux entiers (bleus) : ${e}. Les demi-carreaux (jaunes) : ${m}, qui font ${m} : 2 = ${q} ${pl4(q, "carreau entier", "carreaux entiers")}. Aire : ${e} + ${q} = <b>${r}</b> carreaux.`,
  ap_q: "Chaque petit carreau mesure 1 cm de côté. Quels sont l’aire et le périmètre du rectangle bleu ?",
  ap_f: ["Aire (cm²)", "Périmètre (cm)"],
  ap_s: (l, h, A, P) => `Aire (l’intérieur) : ${h} rangées de ${l} petits carreaux, ${l} × ${h} = <b>${A} cm²</b>.<br>Périmètre (le tour) : ${l} + ${h} + ${l} + ${h} = <b>${P} cm</b>.`,
};
// m4.simetria (classement inclusif, comme i18n/fr/mat3.js : « un rectangle qui n’est pas un carré »)
S.SM = {
  // [nom, axes, dessin, pourquoi]
  figs: [["un carré", 4, "sq", "se plie en deux moitiés qui se superposent le long de la ligne verticale du milieu, de la ligne horizontale du milieu et des deux diagonales"], ["un rectangle qui n’est pas un carré", 2, "rect", "se plie bien le long de la ligne verticale du milieu et de la ligne horizontale du milieu ; le long des diagonales, non"],
    ["un triangle équilatéral", 3, "eq", "se plie bien le long de la droite qui va de chaque sommet au milieu du côté opposé"], ["un triangle isocèle qui n’est pas équilatéral", 1, "iso", "ne se plie bien que le long de la droite qui va du sommet du haut au milieu de la base"],
    ["un triangle quelconque", 0, "esc", "a ses trois côtés différents et aucun pliage ne fait coïncider les deux moitiés"], ["un losange qui n’est pas un carré", 2, "rombo", "se plie bien le long de ses deux diagonales"],
    ["un trapèze dont les deux côtés obliques ont la même longueur", 1, "trap", "ne se plie bien que le long de la droite qui passe par le milieu des deux bases"], ["un pentagone régulier", 5, "pent", "est un polygone régulier, donc il a autant d’axes que de côtés"],
    ["un hexagone régulier", 6, "hex", "est un polygone régulier, donc il a autant d’axes que de côtés"], ["la lettre H", 2, "H", "se plie bien le long d’une ligne verticale et d’une ligne horizontale"],
    ["la lettre A", 1, "A", "ne se plie bien que le long d’une ligne verticale"], ["la lettre E", 1, "E", "ne se plie bien que le long d’une ligne horizontale"], ["la lettre F", 0, "F", "ne se plie bien le long d’aucune ligne (aucun pliage ne fait coïncider ses deux moitiés)"],
    ["la lettre X", 2, "X", "se plie bien le long d’une ligne verticale et d’une ligne horizontale"], ["la lettre N", 0, "N", "ne se plie bien le long d’aucune ligne (aucun pliage ne fait coïncider ses deux moitiés)"]],
  ejes_q: n => `Combien d’axes de symétrie a ${n} ?`,
  ejes_s: (n, e, why) => `${cap(n)} ${why} : ${e ? `<b>${e}</b> ${pl4(e, "axe", "axes")}` : "<b>0</b> axe (aucun)"}.`,
  pun_q: (c, e) => `L’axe de symétrie (en rouge) est sur la ligne verticale ${e} et le point bleu, sur la ligne ${c}. Sur quelle ligne verticale se trouve son symétrique ?`,
  pun_s: (c, e, d, r, izq) => `Le point est à ${nw(d, "carreau", "carreaux")} de l’axe (de la ligne ${c} à la ligne ${e}). Son symétrique est à la même distance, de l’autre côté : ${e} ${izq ? "+" : "−"} ${d} = <b>${r}</b>.`,
  tra_q: (x, y, p, der, q, arr) => `Un point est au croisement de la ligne ${x} (en comptant vers la droite) et de la ligne ${y} (en comptant vers le haut). Tu le déplaces de ${nw(p, "carreau", "carreaux")} vers la ${der ? "droite" : "gauche"} et de ${q} vers le ${arr ? "haut" : "bas"}. Où arrive-t-il ?`,
  tra_f: ["Ligne (vers la droite)", "Ligne (vers le haut)"],
  tra_s: (x, y, p, der, q, arr, X, Y) => `Vers la droite : ${x} ${der ? "+" : "−"} ${p} = <b>${X}</b>. Vers le haut : ${y} ${arr ? "+" : "−"} ${q} = <b>${Y}</b>. Il arrive au croisement de la ligne ${X} et de la ligne ${Y}.`,
};
// m4.recuento (bâtons, tableau d’effectifs, mode, pictogramme)
const palotes = f => (`<s>||||</s> `.repeat(Math.floor(f / 5)) + "|".repeat(f % 5)).trim();
S.RC = {
  fr_s: (c, f) => f ? `Je trace un bâton pour chaque « ${c} » : ${palotes(f)} → ${f > 5 ? `${Math.floor(f / 5) === 1 ? "5" : `${Math.floor(f / 5)} × 5`}${f % 5 ? ` + ${f % 5}` : ""} = ` : ""}<b>${f}</b>.` : `« ${c} » n’apparaît jamais : <b>0</b>.`,
  tot_s: (tb0, n) => { const tb = tb0.filter(p => p[1]); return `Je fais le tableau d’effectifs : ${tb.map(([c, f]) => `${c} ${f}`).join(", ")}. J’additionne tous les effectifs : ${tb.map(p => p[1]).join(" + ")} = <b>${n}</b>.`; },
  moda_s: (tb, c, f) => `Je fais le tableau d’effectifs : ${tb.filter(p => p[1]).map(([cc, ff]) => `${cc} ${ff}`).join(", ")}. La couleur qui revient le plus souvent, c’est <b>${c}</b> (${f} fois) : c’est le mode.`,
  frutas: ["Pomme", "Banane", "Orange", "Fraise", "Poire", "Raisin"],
  ley: ["Chaque", v => `= ${v} votes`],
  pic_q: f => `Dans le pictogramme, combien de votes a la ligne « ${f} » ? Regarde la légende.`,
  pic_s: (f, v, w, half, N) => `La légende indique que chaque dessin vaut ${v} votes. ${f} : ${w === 1 ? "1 dessin" : `${w} dessins`} (${w} × ${v} = ${w * v})${half ? ` et un demi-dessin (la moitié de ${v} = ${v / 2}) → ${w * v} + ${v / 2} = ` : " → "}<b>${N}</b> votes.`,
  dib: (n, half) => `${n === 1 ? "1 dessin" : `${n} dessins`}${half ? " et demi" : ""}`,
  con_q: (v, f, N) => `Dans un pictogramme, chaque dessin vaut ${v} votes. La ligne « ${f} » a ${N} votes. Combien de dessins faut-il mettre ?`,
  con_s: (N, v, w, half) => half ? `${N} : ${v}, cela donne ${w} et ${v / 2 === 1 ? "il reste 1" : `il reste ${v / 2}`}, c’est un demi-dessin (la moitié de ${v}) : <b>${w === 1 ? "1 dessin" : `${w} dessins`} et demi</b>.` : `${N} : ${v} = ${w} : <b>${w === 1 ? "1 dessin" : `${w} dessins`}</b>.`,
};

// ── Mise en forme : entiers de 4 chiffres et plus sans H.n → 1 000 ; espace insécable entre un nombre et son unité.
// Seulement sur les textes de ce fichier. Le calendrier (CL) ne reçoit que l’espace des unités : ses années restent 2026.
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => WH().n(+n));
const UNIT = /(\d(?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|s(?![\wÀ-ÿ’'])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const mk = grp => { const fx = s => typeof s === "string" ? s.split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : (grp ? g4(p) : p).replace(UNIT, "$1 ")).join("") : Array.isArray(s) ? s.map(fx) : s; return fx; };
const wrapWith = fx => { const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => fx(v(...a)); else if (v && typeof v === "object") wrap(v); } }; return wrap; };
wrapWith(mk(true))(S);
wrapWith(mk(false))(CL);
S.CL = CL;
})();
