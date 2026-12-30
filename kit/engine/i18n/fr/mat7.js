/* WikiAula — textes de gen/mat7.js (Mathématiques, 5e · Unités 1–2 : entiers naturels et divisibilité), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales (18 : 3) ; « × » pour multiplier (jamais « · »).
   Les listes de nombres entiers dans le texte gardent la virgule (1, 2, 4) ; les listes que l’élève écrit dans
   sa réponse prennent le point-virgule dans la solution (1 ; 2 ; 4). PGCD(a ; b), PPCM(a ; b).
   Ces clés vont directement dans WA.I18N.fr.gen (comme en espagnol) : l’enveloppement final (entiers de
   4 chiffres et plus sans format → 1 000, espace insécable avant les unités) ne touche que ces clés. */
"use strict";
(function () {
const WA = window.WA = window.WA || {};
const PL = s => String(s).split(", ").join(" ; ");          // liste de la réponse : 1 ; 2 ; 4
const etOu = (a, w) => a.length > 1 ? a.slice(0, -1).join(", ") + " " + w + " " + a[a.length - 1] : String(a[0]);
// « arrondis à la dizaine », « le chiffre des centaines », « au rang des centaines »
const ARR = { "les unités": "à l’unité", "les dizaines": "à la dizaine", "les centaines": "à la centaine", "les unités de mille": "au millier",
  "les dizaines de mille": "à la dizaine de mille", "les centaines de mille": "à la centaine de mille", "les unités de millions": "au million",
  "les dizaines de millions": "à la dizaine de millions", "les centaines de millions": "à la centaine de millions" };
const des = pos => pos.replace(/^les /, "des ");
const T = {
    posNames: ["unités", "dizaines", "centaines", "unités de mille", "dizaines de mille",
      "centaines de mille", "unités de millions", "dizaines de millions", "centaines de millions"],
    posName1: ["les unités", "les dizaines", "les centaines", "les unités de mille",
      "les dizaines de mille", "les centaines de mille", "les unités de millions",
      "les dizaines de millions", "les centaines de millions"],
    // Numération décimale
    posicional_q: (n, d) => `Dans le nombre <b>${n}</b>, quelle est la valeur du chiffre <b>${d}</b> ?`,
    posicional_s: (d, pos, v) => `Le chiffre ${d} est au rang ${des(pos)}, donc il vaut <b>${v}</b>.`,
    orden_q: (n, pos) => `Quel est le chiffre ${des(pos)} dans le nombre <b>${n}</b> ?`,
    orden_s: (n, pos, d, walk) => `En comptant depuis la droite : ${walk.map(([name, x], i) => i === walk.length - 1 ? `${name} <b>${x}</b>` : `${name} ${x}`).join(", ")}. Le chiffre ${des(pos)} de ${n} est le <b>${d}</b>.`,
    redondeo_q: (n, pos) => `Arrondis <b>${n}</b> ${ARR[pos] || pos}.`,
    redondeo_s: (look, up, r) => `Je regarde le chiffre voisin, juste à droite : c’est ${look}. ${up ? "Comme il est supérieur ou égal à 5, j’augmente de 1 le chiffre du rang auquel j’arrondis" : "Comme il est inférieur à 5, je ne change pas le chiffre du rang auquel j’arrondis"} et les chiffres à sa droite deviennent des zéros : <b>${r}</b>.`,
    descomp_q: e => `Quel nombre est égal à <b>${e}</b> ?`,
    descomp_s: (vals, sum, r, zeros, mixed) => {
      const z = zeros.length > 1 ? `Il n’y a ni ${zeros.join(" ni ")}` : `Il n’y a pas ${/^[aeiouyé]/.test(zeros[0] || "") ? "d’" : "de "}${zeros[0]}`;
      return `Je calcule chaque terme : ${vals.join(" ; ")}.<br>${mixed ? "Je les additionne (rangés du plus grand au plus petit) : " : "Je les additionne : "}${sum} = <b>${r}</b>.` +
        (zeros.length ? `<br>${z} : ${zeros.length > 1 ? "à ces rangs" : "à ce rang"}, on écrit un 0.` : ""); },
    letras_q: w => `Écris en chiffres : <i>${w}</i>.`,
    letras_s: (groups, r) => `Je sépare les classes : ${groups.map(x => x.w ? `« ${x.w} » → ${x.g}` : `${["la classe des millions", "la classe des mille", "la classe des unités"][x.cls]} ne se lit pas → ${x.g}`).join(" | ")}. Chaque classe, sauf la première, a trois chiffres : on écrit <b>${r}</b>.`,
    // Opérations
    division_q: (a, b) => `Effectue la division euclidienne <b>${a} : ${b}</b>.`,
    division_f: ["Quotient", "Reste"],
    division_s: (a, b, q, r) => `${a} = ${b} × ${q} + ${r}. Le quotient est <b>${q}</b> et le reste est <b>${r}</b> (le reste est toujours inférieur au diviseur).`,
    dividendo_q: (d, q, r) => `Dans une division euclidienne, le diviseur est <b>${d}</b>, le quotient <b>${q}</b> et le reste <b>${r}</b>. Quel est le dividende ?`,
    dividendo_s: (d, q, r, D) => `Dividende = diviseur × quotient + reste = ${d} × ${q} + ${r} = <b>${D}</b>.`,
    distrib_q: e => `Calcule de la façon la plus rapide : <b>${e}</b>`,
    distrib_s: (a, b, c, s, r) => `Je mets ${a} en facteur : ${a} × (${b} + ${c}) = ${a} × ${s} = <b>${r}</b>.`,
    distrib_s2: (a, b, c, s, r) => `Je mets ${a} en facteur : ${a} × (${b} − ${c}) = ${a} × ${s} = <b>${r}</b>.`,
    problemas: [
      { q: (a, b, c) => `Un théâtre a ${a} rangées de ${b} fauteuils. S’il reste ${c} fauteuils vides, combien de personnes y a-t-il dans le théâtre ?`,
        s: (a, b, c, r) => `Fauteuils : ${a} × ${b} = ${a * b}. Personnes : ${a * b} − ${c} = <b>${r}</b>.`, f: (a, b, c) => a * b - c },
      { q: (a, b, c) => `Une boulangerie fait ${a} baguettes par jour et les range dans des sacs de ${b}. Combien de sacs remplit-elle en ${c} jours ?`,
        s: (a, b, c, r) => `En un jour, elle remplit ${a} : ${b} = ${a / b} sacs. En ${c} jours : ${a / b} × ${c} = <b>${r}</b>.`, f: (a, b, c) => a / b * c, div: true },
      { q: (a, b, c) => `Lucie a ${a} €. Elle achète ${b} cahiers à ${c} € l’un. Combien d’argent lui reste-t-il ?`,
        s: (a, b, c, r) => `Elle dépense ${b} × ${c} = ${b * c} €. Il lui reste ${a} − ${b * c} = <b>${r}</b> €.`, f: (a, b, c) => a - b * c, money: true },
      { q: (a, b, c) => `Un camion transporte ${a} caisses de ${b} bouteilles. En route, ${c} bouteilles se cassent. Combien de bouteilles arrivent intactes ?`,
        s: (a, b, c, r) => `Bouteilles : ${a} × ${b} = ${a * b}. Intactes : ${a * b} − ${c} = <b>${r}</b>.`, f: (a, b, c) => a * b - c },
    ],
    // Priorités opératoires
    jer_q: e => `Calcule : <b>${e}</b>`,
    jer_s_intro: "D’abord les parenthèses et les crochets (de l’intérieur vers l’extérieur), puis les puissances, ensuite les multiplications et les divisions, et enfin les additions et les soustractions, chaque étage de gauche à droite :",
    paren_q: (e, v) => `Où faut-il placer les parenthèses pour que <b>${e}</b> soit égal à <b>${v}</b> ?`,
    paren_none: "Nulle part : on obtient déjà ce résultat",
    paren_s: (e, v) => `${e} = <b>${v}</b>.`,
    paren_s_none: (steps, change, other) => `Sans parenthèses, on fait déjà la multiplication en premier : ${steps.map((s, i) => i === steps.length - 1 ? `<b>${s}</b>` : s).join(" = ")}. Il ne faut aucune parenthèse : avec ${change}, on obtiendrait ${other}.`,
    // Puissances
    potvalor_q: p => `Calcule <b>${p}</b>.`,
    potvalor_s: (prod, r) => `${prod} = <b>${r}</b>.`,
    potpartes_q: (p, what) => `Dans la puissance <b>${p}</b>, ${what === "b" ? "quelle est la base" : "quel est l’exposant"} ?`,
    potpartes_s: (b, e) => `La base est le nombre qui se répète comme facteur (${b}) et l’exposant indique combien de fois il se répète (${e}).`,
    potprod_q: e => `Écris sous la forme d’une seule puissance : <b>${e}</b>`,
    potprod_s: (b, m, n, r) => `Avec la même base, on additionne les exposants : ${b}<sup>${m}+${n}</sup> = <b>${r}</b>.`,
    potcoc_s: (b, m, n, r) => `Avec la même base, on soustrait les exposants : ${b}<sup>${m}−${n}</sup> = <b>${r}</b>.`,
    potpot_s: (b, m, n, r) => `Pour une puissance de puissance, on multiplie les exposants : ${b}<sup>${m}×${n}</sup> = <b>${r}</b>.`,
    potdiez_q: e => `Quel nombre est égal à <b>${e}</b> ?`,
    potdiez_s: (k, r) => `10<sup>${k}</sup> s’écrit avec un 1 suivi de ${k} zéros, donc le résultat est <b>${r}</b>.`,
    potarea_q: (l) => `Une cour carrée mesure ${l} m de côté. Quelle est son aire, en m² ?`,
    potarea_s: (l, r) => `Aire du carré = côté<sup>2</sup> = ${l}<sup>2</sup> = <b>${r}</b> m².`,
    potcubo_q: (l) => `Une boîte en forme de cube a des arêtes de ${l} cm. Quel est son volume, en cm³ ?`,
    potcubo_s: (l, r) => `Volume du cube = arête<sup>3</sup> = ${l}<sup>3</sup> = <b>${r}</b> cm³.`,
    // Racines
    raiz_q: r => `Calcule <b>${r}</b>.`,
    raiz_s: (n, r) => `${r}<sup>2</sup> = ${n}, donc la racine est <b>${r}</b>.`,
    raizent_q: r => `Calcule la racine entière de <b>${r}</b> et son reste.`,
    raizent_f: ["Racine entière", "Reste"],
    raizent_s: (n, r, s) => `${r}<sup>2</sup> = ${r * r} ≤ ${n} &lt; ${(r + 1) * (r + 1)} = ${r + 1}<sup>2</sup>. La racine entière est <b>${r}</b> et le reste est ${n} − ${r * r} = <b>${s}</b>.`,
    raizentre_q: r => `<b>${r}</b> est compris entre deux entiers naturels consécutifs. Lesquels ?`,
    raizentre_f: ["Entre", "et"],
    raizentre_s: (n, a) => `${a}<sup>2</sup> = ${a * a} et ${a + 1}<sup>2</sup> = ${(a + 1) * (a + 1)} ; comme ${a * a} &lt; ${n} &lt; ${(a + 1) * (a + 1)}, la racine est comprise entre <b>${a}</b> et <b>${a + 1}</b>.`,
    raizlado_q: a => `Un potager carré a une aire de ${a} m². Combien mesure son côté ?`,
    raizlado_s: (a, l) => `Le côté est la racine carrée de l’aire : √${a} = <b>${l}</b> m, car ${l}<sup>2</sup> = ${a}.`,
    raizlado_t: (a, tant, l) => `Le côté est la racine carrée de l’aire, √${a}.<br>${tant}<br>Le côté mesure <b>${l}</b> m.`,
    raiz_tant_dec: (r, n) => `Ce nombre n’est pas dans la table des carrés, mais c’est un nombre entier de dizaines : ${r}<sup>2</sup> = ${r} × ${r} = ${n}, donc la racine est <b>${r}</b>.`,
    raiz_tant: (k, k2, K, K2, last, ends, cands, r, n) => {
      const tries = [];
      for (const c of cands) { tries.push(c === r ? `${c}<sup>2</sup> = ${n} ✓` : `${c}<sup>2</sup> = ${c * c}, non`); if (c === r) break; }
      return `Ce nombre n’est pas dans la table : je cherche avec les dizaines. ${k}<sup>2</sup> = ${k2} et ${K}<sup>2</sup> = ${K2}, donc la racine est comprise entre ${k} et ${K}. ` +
        `${n} se termine par ${last}, et seuls les nombres qui se terminent par ${ends.join(" ou par ")} ont un carré qui se termine par ${last}` +
        `${cands.length > 1 ? ` : les candidats sont ${cands.join(" et ")}` : ` : le candidat est ${cands[0]}`}. J’essaie ${tries.join(" ; j’essaie ")}. La racine est <b>${r}</b>.`; },
    raizent_tant: (n, k, K, r, s) => `Je cherche avec les dizaines : ${k}<sup>2</sup> = ${k * k} ≤ ${n} &lt; ${K * K} = ${K}<sup>2</sup>, donc la racine entière est comprise entre ${k} et ${K}. ` +
      `J’affine : ${r}<sup>2</sup> = ${r * r} convient et ${r + 1}<sup>2</sup> = ${(r + 1) * (r + 1)} dépasse. La racine entière est <b>${r}</b> et le reste est ${n} − ${r * r} = <b>${s}</b>.`,
    // Stratégies de résolution (m7.heur)
    heur_pares: [
      // chico : celui qui a le moins de pattes/roues (na) ; grande : celui qui en a le plus (nb) ; fa/fb : féminin
      { lugar: "Dans une ferme", todo: "animaux", pie: "pattes", chico: "poules", grande: "lapins", uno: "une poule", otro: "un lapin", fa: true, fb: false, na: 2, nb: 4 },
      { lugar: "Dans une basse-cour", todo: "animaux", pie: "pattes", chico: "canards", grande: "chèvres", uno: "un canard", otro: "une chèvre", fa: false, fb: true, na: 2, nb: 4 },
      { lugar: "Dans un parking", todo: "véhicules", pie: "roues", chico: "motos", grande: "voitures", uno: "une moto", otro: "une voiture", fa: true, fb: true, na: 2, nb: 4 },
      { lugar: "Dans un magasin de vélos", todo: "véhicules", pie: "roues", chico: "vélos", grande: "tricycles", uno: "un vélo", otro: "un tricycle", fa: false, fb: false, na: 2, nb: 3 },
      { lugar: "Dans une cantine", todo: "sièges", pie: "pieds", chico: "tabourets à 3 pieds", grande: "chaises à 4 pieds", uno: "un tabouret", otro: "une chaise", fa: false, fb: true, na: 3, nb: 4 },
    ],
    heur_patas_q: (P, n, total, askBig) => `${P.lugar}, il y a ${n} ${P.todo}, des ${P.chico} et des ${P.grande}, qui ont en tout ${total} ${P.pie}. Combien y a-t-il de ${(askBig ? P.grande : P.chico).split(" ")[0]} ?`,
    heur_patas_s: (P, n, total, big, small) => { const d = P.nb - P.na, base = n * P.na, w = s => s.split(" ")[0];
      return `Essais-erreurs organisés. Si ${P.fa ? "toutes étaient" : "tous étaient"} des ${w(P.chico)} : ${n} × ${P.na} = ${base} ${P.pie}. Il en manque ${total} − ${base} = ${total - base}.<br>` +
        `Chaque fois que je remplace ${P.uno} par ${P.otro}, il y a ${d} ${d === 1 ? P.pie.slice(0, -1) : P.pie} de plus, donc il faut faire ${d === 1 ? `${big} échanges` : `${total - base} : ${d} = ${big} échanges`}.<br>` +
        `Il y a <b>${big} ${w(P.grande)}</b> et <b>${small} ${w(P.chico)}</b>. Je vérifie : ${small} × ${P.na} + ${big} × ${P.nb} = ${small * P.na} + ${big * P.nb} = ${total} ✓`; },
    heur_num_q: (a, b, plus, c) => `Je pense à un nombre. Je le multiplie par ${a}, ${plus ? `j’ajoute ${b}` : `je soustrais ${b}`} et j’obtiens ${c}. À quel nombre ai-je pensé ?`,
    heur_num_s: (a, b, plus, c, x) => `Je pars de la fin et j’annule chaque étape avec l’opération inverse :<br>` +
      `${plus ? `avant d’ajouter ${b}, j’avais ${c} − ${b} = ${c - b}` : `avant de soustraire ${b}, j’avais ${c} + ${b} = ${c + b}`} ;<br>` +
      `avant de multiplier par ${a}, j’avais ${x * a} : ${a} = <b>${x}</b>.<br>Je vérifie : ${x} × ${a} ${plus ? "+" : "−"} ${b} = ${x * a} ${plus ? "+" : "−"} ${b} = ${c} ✓`,
    heur_apret_q: (n, ctx) => ctx ? `Dans un championnat de ${n} équipes, chaque équipe joue une seule fois contre chacune des autres. Combien de matchs sont joués en tout ?`
      : `À une réunion, il y a ${n} personnes et chacune serre une seule fois la main de chacune des autres. Combien de poignées de main y a-t-il ?`,
    heur_apret_s: (n, ctx, terms, r) => { const nv = (k, f) => `${k} ${f ? "nouvelle" : "nouveau"}${k > 1 ? "s" : ""}`;
      return ctx ? `J’étudie des cas plus simples et je cherche une règle. La première équipe joue contre les ${n - 1} autres ; la deuxième, contre ${nv(n - 2, true)} (elle a déjà joué contre la première) ; la troisième, ${n === 4 ? "qui est l’avant-dernière, seulement contre la dernière" : `contre ${nv(n - 3, true)}… et l’avant-dernière, contre 1`}.<br>Total : ${terms} = <b>${r}</b> matchs.`
      : `J’étudie des cas plus simples et je cherche une règle. La première personne serre la main des ${n - 1} autres ; la deuxième, celle de ${nv(n - 2, true)} (elle a déjà salué la première) ; la troisième, ${n === 4 ? "qui est l’avant-dernière, seulement celle de la dernière" : `celle de ${nv(n - 3, true)}… et l’avant-dernière, celle d’une seule`}.<br>Total : ${terms} = <b>${r}</b> poignées de main.`; },
    heur_animal: ["Un escargot", "Une grenouille", "Un lézard"],
    heur_pozo_q: (who, h, up, down) => { const il = /^Une /.test(who) ? "elle" : "il";
      return `${who} est au fond d’un puits de ${h} m. Chaque jour, ${il} monte de ${up} m et, chaque nuit, ${il} glisse de ${down} m. Quel jour sort-${il} du puits ?`; },
    heur_pozo_s: (h, up, down, g, day, sPrev, s) => `Je fais un tableau. En un jour et une nuit, l’animal gagne ${up} − ${down} = ${g} m : chaque matin, il repart ${g} m plus haut (jour 1 à 0 m, jour 2 à ${g} m, jour 3 à ${2 * g} m…).<br>` +
      `Le jour ${day - 1}, il part de ${sPrev} m et monte jusqu’à ${sPrev + up} m : il n’atteint pas ${h} m et il glisse.<br>` +
      `Le jour ${day}, il part de ${s} m et monte jusqu’à ${s + up} m : il atteint le bord et sort sans glisser. Il sort le <b>jour ${day}</b>.`,
    // Divisibilité
    multiplo_q: (a, b) => `<b>${a}</b> est-il un multiple de <b>${b}</b> ?`,
    multiplo_s: (a, b, ok, q, r) => ok ? `Oui, car ${a} : ${b} = ${q} et la division tombe juste (${a} = ${b} × ${q}).` : `Non : quand on divise ${a} par ${b}, le reste est ${r} ; la division ne tombe pas juste.`,
    divisores_q: n => `Écris tous les diviseurs de <b>${n}</b>.`,
    divisores_s: (n, pairs, list) => `Je cherche les paires de nombres dont le produit est ${n} : ${pairs}. Diviseurs : <b>${PL(list)}</b>.`,
    multrango_q: (n, a, b) => `Écris les multiples de <b>${n}</b> compris entre <b>${a}</b> et <b>${b}</b>.`,
    multrango_s: (n, list) => `Je multiplie ${n} par 1, 2, 3… et je garde ceux qui sont entre les deux nombres : <b>${PL(list)}</b>.`,
    divde_q: n => `Lequel de ces nombres est un diviseur de <b>${n}</b> ?`,
    divde_s: (n, d) => `${n} : ${d} = ${n / d} et la division tombe juste, donc ${d} est un diviseur de ${n}.`,
    crit_q: (n, d) => `<b>${n}</b> est-il divisible par <b>${d}</b> ?`,
    crit_rule: {
      2: (n, ok) => `Un nombre est divisible par 2 s’il se termine par un chiffre pair. ${n} se termine par ${String(n).slice(-1)} : ${ok ? "oui" : "non"}.`,
      3: (n, ok, s) => `Un nombre est divisible par 3 si la somme de ses chiffres est un multiple de 3. Somme : ${s}. ${ok ? "C’est" : "Ce n’est pas"} un multiple de 3 : ${ok ? "oui" : "non"}.`,
      4: (n, ok, s, a, b, raw) => { const dos = raw % 100;
        return `Un nombre est divisible par 4 si le nombre formé par ses deux derniers chiffres est un multiple de 4. ${n} se termine par ${String(dos).padStart(2, "0")}${dos < 10 ? ` (c’est-à-dire ${dos})` : ""} : ${ok ? `${dos} = 4 × ${dos / 4}, donc oui` : `${dos} n’est pas un multiple de 4, donc non`}.`; },
      6: (n, ok, s, a, b, raw) => { const par = raw % 2 === 0, tres = s % 3 === 0;
        return `Un nombre est divisible par 6 s’il est divisible à la fois par 2 et par 3. ${n} se termine par ${raw % 10} (${par ? "pair : divisible par 2" : "impair : pas divisible par 2"}) et la somme de ses chiffres est ${s} (${tres ? "multiple de 3 : divisible par 3" : "pas un multiple de 3 : pas divisible par 3"}). ${ok ? "Oui, il est divisible par 6" : "Non, il n’est pas divisible par 6"}.`; },
      5: (n, ok) => `Un nombre est divisible par 5 s’il se termine par 0 ou par 5. ${n} se termine par ${String(n).slice(-1)} : ${ok ? "oui" : "non"}.`,
      9: (n, ok, s) => `Un nombre est divisible par 9 si la somme de ses chiffres est un multiple de 9. Somme : ${s}. ${ok ? "C’est" : "Ce n’est pas"} un multiple de 9 : ${ok ? "oui" : "non"}.`,
      10: (n, ok) => `Un nombre est divisible par 10 s’il se termine par 0. ${n} se termine par ${String(n).slice(-1)} : ${ok ? "oui" : "non"}.`,
      11: (n, ok, s, a, b) => `Un nombre est divisible par 11 si la différence entre la somme des chiffres de rang impair (${a}) et celle des chiffres de rang pair (${b}) est 0 ou un multiple de 11. La différence est ${Math.abs(a - b)}, donc ${ok ? "oui" : "non"}.`,
    },
    critmulti_q: n => `Par lesquels de ces nombres <b>${n}</b> est-il divisible ?`,
    critmulti_s: (n, list) => list ? `${n} est divisible par <b>${etOu(list.split(", "), "et")}</b>.` : `${n} n’est divisible par aucun de ces nombres.`,
    critcifra_q: (shown, d) => `Quels chiffres peut-on écrire dans la case vide de <b>${shown}</b> pour que le nombre soit divisible par <b>${d}</b> ? Écris-les tous.`,
    critcifra_s: (d, sumTxt, s, sums, ok) => `Somme des chiffres connus : ${sumTxt} = ${s}. Pour que la somme soit un multiple de ${d} (${etOu(sums, "ou")}), il faut ajouter ${etOu(ok, "ou")}. ${ok.length === 1 ? "Le chiffre qui convient" : "Les chiffres qui conviennent"} : <b>${ok.join(" ; ")}</b>.`,
    critcifra_s11: (odd, even, holeOdd, so, se, x, A, B) => `En partant de la droite, chiffres de rang impair : ${odd.concat(holeOdd ? ["□"] : []).join(" + ")} ; chiffres de rang pair : ${even.concat(holeOdd ? [] : ["□"]).join(" + ")}. ` +
      `Sans la case vide, leurs sommes sont ${so} et ${se}. La différence doit être 0 ou un multiple de 11 : avec □ = ${x}, les sommes sont ${A} et ${B} et la différence est ${Math.abs(A - B)}. Le chiffre qui convient : <b>${x}</b>.`,
    critcifra_none: "aucun",
    primo_q: n => `Le nombre <b>${n}</b> est-il premier ou composé ?`,
    primo_opts: ["Premier", "Composé"],
    primo_s_p: (n, tried, q) => `J’essaie de diviser ${n} par les nombres premiers ${etOu(tried, "et")} : aucune division ne tombe juste. Le nombre premier suivant, ${q}, est déjà trop grand (${q} × ${q} = ${q * q}, plus que ${n}) : je peux m’arrêter. ${n} est <b>premier</b>.`,
    primo_s_c: (n, d, before) => `${before.length ? `${n} n’est ${before.length > 1 ? "divisible ni par " + before.join(", ni par ") : "pas divisible par " + before[0]}. ` : ""}Avec ${d}, la division tombe juste (${n} : ${d} = ${n / d}). Comme ${n} = ${d} × ${n / d}, il a d’autres diviseurs que 1 et lui-même : il est <b>composé</b>.`,
    factoriza_q: n => `Décompose <b>${n}</b> en produit de facteurs premiers.`,
    factoriza_s: (steps, veces, f) => { const v = etOu(veces, "et");
      return `Divisions successives, par le plus petit nombre premier possible :<br>${steps}<br>${v[0].toUpperCase() + v.slice(1)} : <b>${f}</b>.`; },
    factoriza_veces: (p, k) => `le ${p} apparaît ${["", "une fois", "deux fois", "trois fois", "quatre fois", "cinq fois", "six fois", "sept fois", "huit fois", "neuf fois"][k] || k + " fois"}`,
    defact_q: f => `Quel nombre a cette décomposition en produit de facteurs premiers : <b>${f}</b> ?`,
    defact_s: (f, r, pows, steps) => `${pows.length ? `D’abord les puissances : ${pows.join(" ; ")}. ` : ""}${steps.length ? `${pows.length ? "Ensuite, je" : "Je"} multiplie étape par étape : ${steps.join(" ; ")}. ` : ""}${f} = <b>${r}</b>.`,
    mcd_q: (a, b) => `Calcule le plus grand commun diviseur : <b>PGCD(${a} ; ${b})</b>.`,
    mcd_s: (fa, fb, res) => `Je décompose : ${fa} et ${fb}. Je prends les facteurs communs avec le plus petit exposant : ${res}.`,
    mcm_q: (a, b) => `Calcule le plus petit commun multiple : <b>PPCM(${a} ; ${b})</b>.`,
    mcm_s: (fa, fb, res) => `Je décompose : ${fa} et ${fb}. Je prends les facteurs communs et non communs avec le plus grand exposant : ${res}.`,
    nocommon: "ils n’ont aucun facteur premier commun, donc le PGCD est <b>1</b>",
    mcdprob: [
      { pista: "couper les deux rubans en morceaux égaux, les plus longs possible", q: (a, b) => `On a deux rubans de ${a} cm et de ${b} cm. On veut les couper en morceaux égaux, les plus longs possible, sans qu’il en reste. Combien mesurera chaque morceau (en cm) ?`,
        s: (a, b, r) => `Je cherche le plus grand nombre qui divise ${a} et ${b} : PGCD(${a} ; ${b}) = <b>${r}</b> cm.` },
      { pista: "répartir les bonbons dans le plus grand nombre possible de sachets identiques", q: (a, b) => `On veut faire des sachets identiques avec ${a} bonbons à la fraise et ${b} bonbons au citron, sans qu’il en reste, et avec le plus grand nombre possible de sachets. Combien de sachets peut-on faire ?`,
        s: (a, b, r) => `Le nombre de sachets doit diviser ${a} et ${b}, et être le plus grand possible : PGCD(${a} ; ${b}) = <b>${r}</b> sachets.` },
      { pista: "partager le sol en carrés identiques, les plus grands possible", q: (a, b) => `Un sol rectangulaire mesure ${a} dm sur ${b} dm. On veut le couvrir avec des carreaux carrés identiques, les plus grands possible, sans en couper aucun. Combien mesurera le côté de chaque carreau (en dm) ?`,
        s: (a, b, r) => `Le côté doit diviser ${a} et ${b}, et être le plus grand possible : PGCD(${a} ; ${b}) = <b>${r}</b> dm.` },
    ],
    mcmprob: [
      { pista: "savoir quand deux bus qui partent à intervalles réguliers repartiront ensemble", q: (a, b) => `Deux bus partent d’une gare : l’un toutes les ${a} minutes et l’autre toutes les ${b} minutes. S’ils viennent de partir ensemble, dans combien de minutes repartiront-ils en même temps ?`,
        s: (a, b, r) => `Je cherche le premier multiple commun de ${a} et de ${b} : PPCM(${a} ; ${b}) = <b>${r}</b> minutes.` },
      { pista: "savoir quand deux phares qui s’allument à intervalles réguliers s’allumeront de nouveau ensemble", q: (a, b) => `Un phare s’allume toutes les ${a} secondes et un autre toutes les ${b} secondes. S’ils viennent de s’allumer en même temps, combien de secondes vont s’écouler avant qu’ils s’allument de nouveau ensemble ?`,
        s: (a, b, r) => `Il faut le plus petit commun multiple de ${a} et de ${b} : PPCM(${a} ; ${b}) = <b>${r}</b> secondes.` },
      { pista: "savoir quand se retrouveront deux personnes qui y vont à intervalles réguliers", q: (a, b) => `Anna va à la piscine tous les ${a} jours et Martin tous les ${b} jours. Aujourd’hui, ils s’y sont retrouvés. Dans combien de jours s’y retrouveront-ils ?`,
        s: (a, b, r) => `C’est le plus petit commun multiple de ${a} et de ${b} : PPCM(${a} ; ${b}) = <b>${r}</b> jours.` },
    ],
    mcx_q: q => `Pour résoudre ce problème, que faut-il calculer ?<br><i>${q}</i>`,
    mcx_opts: ["Le plus grand commun diviseur (PGCD)", "Le plus petit commun multiple (PPCM)"],
    mcx_s_mcd: p => `Il faut ${p}, sans qu’il en reste : on cherche le plus grand nombre qui divise les deux quantités. C’est un problème de <b>PGCD</b> (le résultat est inférieur ou égal aux données).`,
    mcx_s_mcm: p => `Il faut ${p} : on cherche le premier multiple commun des deux nombres. C’est un problème de <b>PPCM</b> (le résultat est supérieur ou égal aux données).`,
    // Pensée informatique (m7.algo)
    algo_euc_q: (a, b) => `Calcule <b>PGCD(${a} ; ${b})</b> avec l’algorithme d’Euclide. Combien de tours fait la boucle ?`,
    algo_euc_f: ["PGCD", "Tours"],
    algo_euc_s: rows => rows.map(([a, b, q, r], i) => `Tour ${i + 1} : a = ${a}, b = ${b}. ${a} = ${q} × ${b} + ${r} : ${r ? `le reste est ${r}, ce n’est pas 0. Maintenant, a = ${b} et b = ${r}.` : `le reste est 0. L’algorithme affiche b = <b>${b}</b>.`}`).join("<br>") +
      `<br>Le PGCD est <b>${rows[rows.length - 1][1]}</b> et la boucle fait <b>${rows.length} tours</b> (un par division).`,
    algo_bucle_q: (n0, mul, k, lim, until) => `Suis cet algorithme : « Commence avec n = ${n0}. Répète : écris n ; n prend la valeur n ${mul ? "×" : "+"} ${k} ; ${until ? `jusqu’à ce que n soit supérieur à ${lim}` : `tant que n est inférieur à ${lim}`}. » Quel est le dernier nombre écrit ?`,
    algo_bucle_s: (out, n, lim, until) => `Je suis l’algorithme pas à pas : il écrit ${out.slice(0, -1).join(", ")} et <b>${out[out.length - 1]}</b>. Ensuite, n vaut ${n}, qui ${until ? `est déjà supérieur à ${lim}` : `n’est plus inférieur à ${lim}`}, et la boucle s’arrête. Le dernier nombre écrit est <b>${out[out.length - 1]}</b>.`,
    algo_cifras_q: n => `Un algorithme additionne les chiffres d’un nombre et recommence avec le résultat jusqu’à ce qu’il ne reste qu’un seul chiffre. Quel chiffre reste-t-il pour <b>${n}</b> ?`,
    algo_cifras_s: (steps, m) => `${steps.join(" ; on recommence : ")}. Il ne reste qu’un seul chiffre : <b>${m}</b>.`,
};
// ── Mise en forme de tout ce qui sort de ces textes (comme i18n/fr/mat6.js), seulement sur T ──
// Hors balises HTML (sauf <b>) : entiers de 4 chiffres et plus arrivés sans H.n → 1 000 ; espace insécable
// entre un nombre et son unité (5 cm, 12 m², 20 €). Ni années ni codes dans ces textes.
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /(\d(?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const fx = s => typeof s === "string" ? s.split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : g4(p).replace(UNIT, "$1 ")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => fx(v(...a)); else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(WA.I18N.fr.gen, T);
})();
