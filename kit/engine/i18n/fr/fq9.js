/* WikiAula — textes et banques de gen/fq9.js (Physique-chimie, 3e), en français de France.
   Traduit par le G de 3e (2026-12-11). Collège : tutoiement et impératif dans les consignes, « on » dans les
   solutions. Notations des manuels français (glossaire de sciences, coordination de 4e) : p (pression), θ (°C),
   C_m (g/L), U (tension, U = R × I), k (Coulomb), E_c, E_pp, R_N (réaction du support), somme des forces ΣF,
   Q = I × Δt, E = P × Δt ; unités avec barre (m/s, N/kg) ; « × » entre nombres et grandeurs, « · » seulement dans
   les unités composées (N·m²/C², J/(kg·°C)). Nomenclature de Stock pour les composés ioniques, préfixes pour les
   moléculaires, ion HO⁻. Les trois générateurs cités en 2de (fq9.mrua, fq9.leynewton, fq9.calor) écrivent sur une
   page de lycée (data-course fq10, fis11, fis12, quim11, quim12) les unités avec exposants (m·s⁻¹…) et « On lance ».
   Typographie : l’enveloppement final met l’espace fine insécable avant ; : ! ? et %, l’espace insécable dans « »
   et entre un nombre et son unité, groupe les entiers de 4 chiffres et plus (1 000, mais pas les années) et remplace
   par « × » le « · » espacé du code. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.fq9 = G.fq9 || {};
const NB = " ", NF = " ";
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const sg = n => (n < 0 ? "−" + -n : String(n));          // −3 avec le signe moins typographique
const par = n => (n < 0 ? `(${sg(n)})` : sg(n));          // entre parenthèses s’il est négatif
const sub = f => f.replace(/(\d+)/g, "<sub>$1</sub>");
const pl = (n, a, b) => (Math.abs(n) < 2 ? a : b);
// élision : d’hydrogène, l’oxygène, de l’eau
const VOW = /^[aeiouyàâéèêëîïôûüœh]/i;
const de = x => (VOW.test(x) ? "d’" : "de ") + x;
const le = x => (VOW.test(x) ? "l’" : "le ") + x;
const duL = x => (VOW.test(x) ? "de l’" : "du ") + x;
// lycée : la page de 2de (ou plus) qui cite fq9.mrua, fq9.leynewton ou fq9.calor
const LYC = () => { try { return /^(fq10|fis1[12]|quim1[12])$/.test((document.body && document.body.dataset && document.body.dataset.course) || ""); } catch (e) { return false; } };
const V = (imp, inf) => LYC() ? inf : imp;
const liste = d => d.split(", ").join(NF + "; ");          // répartition « 2 ; 8 ; 1 »
const verif = c => c.split(" · ").map(x => x.replace(/^(\S+) /, "$1" + NF + ": ")).join(NF + "; ");   // « H : 4 = 4 ; O : 2 = 2 »
const T = {
  mant: "Mantisse",
  expo: "Exposant",

  // ── Unité 1 ──
  un: {
    cosas: [["une longueur", "m"], ["une masse", "g"], ["une durée", "s"], ["une distance", "km"], ["un volume", "L"], ["une masse", "kg"]],
    q0: (what, val, u) => `Écris en écriture scientifique ${what}: ${val} ${u}.`,
    s0: (val, m, e, se, u) => `On déplace la virgule de ${Math.abs(e)} ${pl(Math.abs(e), "rang", "rangs")} vers la ${e < 0 ? "droite" : "gauche"} pour ne garder qu’un seul chiffre avant la virgule (${m}): l’exposant est ${e < 0 ? "négatif" : "positif"}. ${val} ${u} = <b>${m} × 10${se} ${u}</b>.`,
    q1m: (a, sp, b, sq) => `Calcule et donne le résultat en écriture scientifique: (${a} × 10${sp}) × (${b} × 10${sq}).`,
    s1m: (a, b, prod, p, q, ss, m, se, reaj) => `Nombres: ${a} × ${b} = ${prod}. Puissances: on additionne les exposants, ${sg(p)} + ${par(q)} = ${sg(p + q)}. ${reaj ? `On obtient ${prod} × 10${ss}; comme ${prod} n’est pas compris entre 1 et 10, on écrit ${prod} = ${m} × 10 et on ajoute 1 à l’exposant: <b>${m} × 10${se}</b>` : `Résultat: <b>${m} × 10${se}</b>`}.`,
    q1d: (a, sp, b, sq) => `Calcule et donne le résultat en écriture scientifique: (${a} × 10${sp}) : (${b} × 10${sq}).`,
    s1d: (a, b, quo, p, q, ss, m, se, reaj) => `Nombres: ${a} : ${b} = ${quo}. Puissances: on soustrait les exposants, ${sg(p)} − ${par(q)} = ${sg(p - q)}. ${reaj ? `On obtient ${quo} × 10${ss}; comme ${quo} est inférieur à 1, on déplace la virgule vers la droite et on retire 1 à l’exposant: <b>${m} × 10${se}</b>` : `Résultat: <b>${m} × 10${se}</b>`}.`,
    // [préfixe, exposant, unité, nom de l’unité, unité dans la solution]
    pref: [["µ", -6, "m", "mètres", "m"], ["n", -9, "m", "mètres", "m"], ["k", 3, "m", "mètres", "m"], ["M", 6, "W", "watts", "W"], ["G", 9, "o", "octets", "octets"], ["m", -3, "g", "grammes", "g"],
      ["µ", -6, "s", "secondes", "s"], ["G", 9, "W", "watts", "W"], ["n", -9, "s", "secondes", "s"], ["µ", -6, "g", "grammes", "g"]],
    q2: (tgt, v, pu, un) => `Exprime ${v} ${pu} en ${un}, en écriture scientifique.`,
    s2: (pu, spe, v, u, un, vm, sve, hasVe, m, se) => { const w = u === "o" ? "octets" : u; return `1 ${pu} = 10${spe} ${w}, donc ${v} ${pu} = ${hasVe ? `${v} × 10${spe} ${w} = ${vm} × 10${sve} × 10${spe} ${w} = <b>${m} × 10${se} ${w}</b> (on additionne les exposants)` : `<b>${m} × 10${se} ${w}</b>`}.`; },
    q3: [v => `Une voiture roule à ${v} km/h. Quelle est sa vitesse en mètres par seconde?`, v => `Un animal court à ${v} m/s. Combien cela fait-il en km/h?`,
      (mat, d) => `La masse volumique ${mat} est de ${d} g/cm³. Combien vaut-elle en kg/m³?`, (mat, d) => `La masse volumique ${mat} est de ${d} kg/m³. Combien vaut-elle en g/cm³?`],
    s3: [(v, m, r) => `${v} km/h × (1000 m / 1 km) × (1 h / 3600 s) = ${m} / 3600 = <b>${r} m/s</b> (ou, avec le raccourci, ${v} : 3,6).`,
      (v, s, r) => `${v} m/s × (1 km / 1000 m) × (3600 s / 1 h) = ${s} / 1000 = <b>${r} km/h</b> (ou ${v} × 3,6).`,
      (d, r) => `${d} g/cm³ × (1 kg / 1000 g) × (10⁶ cm³ / 1 m³) = ${d} × 1000 = <b>${r} kg/m³</b>.`,
      (D, r) => `${D} kg/m³ × (1000 g / 1 kg) × (1 m³ / 10⁶ cm³) = ${D} / 1000 = <b>${r} g/cm³</b>.`],
    // « La masse volumique … » : le complément avec son article
    dens: [["de l’huile", 0.92], ["de l’aluminium", 2.7], ["du fer", 7.9], ["de l’eau de mer", 1.03], ["de l’alcool", 0.79], ["de l’or", 19.3], ["du plomb", 11.3], ["du cuivre", 8.96], ["de la glace", 0.917]],
  },
  er_q: (xs) => `Cinq mesures d’une durée: ${xs.join(NB + "s" + NF + "; ")} s. Calcule la valeur moyenne (s), arrondie au centième comme les données, et l’erreur relative (%) de la première mesure, avec une décimale.`,
  er_f: ["Moyenne (s)", "Erreur relative (%)"],
  er_s: (xs, sum, m, m2, rounded, ea, er, erExacto) => `Moyenne: (${xs.join(" + ")}) / 5 = ${sum} / 5 = ${rounded ? `${m} ≈ <b>${m2} s</b> (arrondie au centième, comme les données)` : `<b>${m2} s</b>`}. E<sub>a</sub> = |${xs[0]} − ${m2}| = ${ea} s. E<sub>r</sub> = ${ea} / ${m2} × 100 % ${erExacto ? "=" : "≈"} <b>${er} %</b>`,
  ci_q: x => `Combien de chiffres significatifs le nombre ${x} comporte-t-il?`,
  ci_s: (marked, sig, n, lead, mid, trail) => {
    const notes = [];
    if (lead) notes.push(lead === 1 ? "le zéro de gauche ne compte pas" : `les ${lead} zéros de gauche ne comptent pas`);
    if (mid) notes.push(mid === 1 ? "le zéro du milieu compte" : "les zéros du milieu comptent");
    if (trail) notes.push(trail === 1 ? "le zéro final, après la virgule, compte" : "les zéros finaux, après la virgule, comptent");
    return `${marked} → on compte ${sig.join(", ")}: <b>${n}</b> ${pl(n, "chiffre significatif", "chiffres significatifs")}${notes.length ? ` (${notes.join(NF + "; ")})` : ""}.`;
  },
  prop: {
    ctx: [{ q: (y1, x1, y2, x2, x3) => `Un ressort s’allonge de ${y1} cm avec ${x1} g et de ${y2} cm avec ${x2} g (les points sont sur une droite qui passe par l’origine). Calcule le coefficient directeur (cm/g) et l’allongement avec ${x3} g.`,
      f: ["Coefficient directeur (cm/g)", "Allongement (cm)"], ux: "g", uy: "cm", what: "Δℓ", s: [0.02, 0.04, 0.05, 0.1], x1: [20, 40, 50, 60] },
    { q: (y1, x1, y2, x2, x3) => `Un robinet remplit un réservoir: au bout de ${x1} min, il contient ${y1} L et au bout de ${x2} min, ${y2} L (droite qui passe par l’origine). Calcule le coefficient directeur (L/min) et le volume au bout de ${x3} min.`,
      f: ["Coefficient directeur (L/min)", "Volume (L)"], ux: "min", uy: "L", what: "V", s: [0.5, 2, 4, 5], x1: [2, 4, 5, 6] }],
    sp: (y2, y1, x2, x1, dy, dx, s, x3, y3, ux, uy, what) => `Coefficient directeur = (${y2} − ${y1}) / (${x2} − ${x1}) = ${dy} / ${dx} = <b>${s} ${uy}/${ux}</b>. Avec ${x3} ${ux}: ${what} = ${s} × ${x3} = <b>${y3} ${uy}</b> (c’est une interpolation: la valeur est entre les données).`,
    qi: (a, b, x) => `Tu as mesuré l’allongement d’un ressort en y suspendant des masses de ${a} g à ${b} g. Calculer avec la droite l’allongement pour ${x} g, est-ce interpoler ou extrapoler?`,
    oi: ["Interpoler", "Extrapoler"],
    si: (x, a, b, inside) => inside ? `${x} g est dans l’intervalle mesuré (de ${a} à ${b} g): c’est <b>interpoler</b>, assez sûr.` : `${x} g est en dehors de l’intervalle mesuré (de ${a} à ${b} g): c’est <b>extrapoler</b>, et il faut être prudent (le ressort pourrait se déformer).`,
    opts: ["Proportionnelle", "Affine (droite qui ne passe pas par l’origine)", "Inversement proportionnelle"],
    q: tbl => `Quelle relation y a-t-il entre x et y?<br>${tbl.split(" · ").join(NF + "; ")}`,
    s: [(xv, ys, c) => `y / x est constant: ${xv.map((x, i) => `${ys[i]} / ${x}`).join(" = ")} = ${c}: <b>proportionnelle</b>.`,
      (xv, ys, c, cs) => `y augmente toujours de la même quantité (${cs} à chaque fois), mais y / x n’est pas constant (${ys[0]} / ${xv[0]} et ${ys[1]} / ${xv[1]} ne donnent pas la même chose): <b>affine</b> (droite qui ne passe pas par l’origine).`,
      (xv, ys, c, cs, k) => `x × y est constant: ${xv.map((x, i) => `${x} × ${ys[i]}`).join(" = ")} = ${k}: <b>inversement proportionnelle</b>.`],
  },

  // ── Unité 2 ──
  ga_q: [(P1, V1, P2, u) => `Un gaz occupe ${V1} L à ${P1} ${u}. Quel volume (L) occupera-t-il à ${P2} ${u}, sans changer la température?`,
    (V1, t1, t2) => `Un gaz occupe ${V1} L à ${t1} °C. Quel volume (L) occupera-t-il à ${t2} °C, à pression constante?`,
    (P1, t1, t2) => `Un récipient rigide contient un gaz à ${P1} atm et ${t1} °C. Quelle sera sa pression (atm) à ${t2} °C?`,
    (P1, V1, T1, P2, T2) => `Un gaz occupe ${V1} L à ${P1} atm et ${T1} K. Quel volume (L) occupera-t-il à ${P2} atm et ${T2} K?`],
  ga_s: [(P1, V1, P2, r, u) => `${u !== "atm" ? `Les deux pressions sont en ${u}: inutile de les convertir en atm. ` : ""}Loi de Boyle-Mariotte: V₂ = p₁V₁ / p₂ = ${P1} × ${V1} / ${P2} = <b>${r} L</b>`, (V1, T1, T2, r) => `Loi de Charles (en kelvins): V₂ = V₁ × T₂ / T₁ = ${V1} × ${T2} / ${T1} = <b>${r} L</b>`,
    (P1, T1, T2, r) => `Loi de Gay-Lussac (en kelvins): p₂ = p₁ × T₂ / T₁ = ${P1} × ${T2} / ${T1} = <b>${r} atm</b>`, (P1, V1, T1, P2, T2, r) => `On remplace dans p₁V₁ / T₁ = p₂V₂ / T₂: ${P1} × ${V1} / ${T1} = ${P2} × V₂ / ${T2}. On isole V₂ (on multiplie les deux membres par ${T2}${P2 === 1 ? "" : ` et on les divise par ${P2}`}): V₂ = ${P1} × ${V1} × ${T2} / (${T1} × ${P2}) = <b>${r} L</b>`],
  di_q: [(c, V) => `Quelle masse de soluté (g) faut-il pour préparer ${V} mL d’une solution de concentration en masse ${c} g/L?`,
    (c1, V1, V2) => `On dilue ${V1} mL d’une solution à ${c1} g/L jusqu’à ${V2} mL. Quelle est la nouvelle concentration en masse (g/L)?`,
    (c1, c2, V2) => `Quel volume (mL) d’une solution à ${c1} g/L te faut-il pour préparer ${V2} mL d’une solution à ${c2} g/L?`,
    (g, L) => `Une eau contient ${g} g de nitrates dans ${L} L. Combien cela fait-il de ppm (mg/L)?`,
    (ms, md, so) => `On dissout ${ms} g ${de(so)} dans ${md} g d’eau. Quel est le pourcentage en masse ${de(so)}?`],
  di_s: [(c, V, L, r) => `On convertit le volume en litres: ${V} mL = ${L} L. m = C<sub>m</sub> × V = ${c} × ${L} = <b>${r} g</b>`, (c1, V1, V2, r) => `C<sub>m2</sub> = C<sub>m1</sub> × V₁ / V₂ = ${c1} × ${V1} / ${V2} = <b>${r} g/L</b> (les deux volumes sont en mL: leurs unités se simplifient)`, (c2, V2, c1, r) => `V₁ = C<sub>m2</sub> × V₂ / C<sub>m1</sub> = ${c2} × ${V2} / ${c1} = <b>${r} mL</b>`,
    (g, mg, L, r) => `On convertit en milligrammes: ${g} g = ${mg} mg. ${mg} mg / ${L} L = <b>${r} ppm</b>`,
    (ms, md, tot, r) => `Masse de la solution = soluté + solvant = ${ms} + ${md} = ${tot} g. % = ${ms} / ${tot} × 100 % = <b>${r} %</b>`],
  solutos: ["glucose", "sucre", "acide citrique"],

  // ── Unité 3 ──
  za_q: (iso) => `Indique le nombre de protons, de neutrons et d’électrons de ${iso}.`,
  za_f: ["Protons", "Neutrons", "Électrons"],
  za_s: (Z, A, N, e, ch) => `Protons = Z = <b>${Z}</b>; neutrons = A − Z = ${A} − ${Z} = <b>${N}</b>; électrons: ${ch === 0 ? `atome neutre, autant que de protons, <b>${e}</b>` : ch > 0 ? `il en a perdu ${ch}, ${Z} − ${ch} = <b>${e}</b>` : `il en a gagné ${-ch}, ${Z} + ${-ch} = <b>${e}</b>`}.`,
  sv_q: [(m0, T, t) => `Un isotope a une demi-vie de ${T} jours. À partir de ${m0} mg, combien de milligrammes en reste-t-il au bout de ${t} jours?`, (T, k) => `Un isotope a une demi-vie de ${T} ans. Combien d’années faut-il attendre pour qu’il ne reste que 1/${2 ** k} de l’échantillon?`],
  sv_s: [(t, T, n, chain, m0, r) => `${t} : ${T} = ${n} ${pl(n, "demi-vie", "demi-vies")}. À chaque demi-vie, il en reste la moitié: ${chain.join(" → ")} mg. Il reste <b>${r} mg</b>${n > 1 ? ` (ou, en un seul calcul, ${m0} / 2<sup>${n}</sup> = ${r})` : ""}.`,
    (k, T, r) => `À chaque demi-vie, il en reste la moitié: ${["1", "1/2", "1/4", "1/8", "1/16"].slice(0, k + 1).join(" → ")}. Pour qu’il ne reste que 1/${2 ** k}, il faut ${k} ${pl(k, "demi-vie", "demi-vies")}: ${k} × ${T} = <b>${r} ans</b>`],

  // ── Unité 4 ──
  // noms des éléments de Z = 1 à 20, dans l’ordre (fq9.capas)
  els_n: ["hydrogène", "hélium", "lithium", "béryllium", "bore", "carbone", "azote", "oxygène", "fluor", "néon", "sodium", "magnésium", "aluminium", "silicium", "phosphore", "soufre", "chlore", "argon", "potassium", "calcium"],
  ca_q: (n, Z) => `Combien d’électrons ${le(n)} (Z = ${Z}) possède-t-il sur sa couche externe?`,
  ca_s: (dist, r) => `Répartition électronique: ${liste(dist)}. Sur la couche externe, il y en a <b>${r}</b>.`,
  ca_gp_q: (n, Z) => `${cap(le(n))} a pour numéro atomique Z = ${Z}. Dans quel groupe (colonne) et dans quelle période (ligne) du tableau périodique se trouve-t-il?`,
  ca_gp_f: ["Groupe (colonne)", "Période (ligne)"],
  ca_gp_s: (dist, nc, v, g, he) => `Répartition électronique: (${liste(dist)}). ${nc} ${pl(nc, "couche", "couches")} → <b>période ${nc}</b>. ${he ? "Son unique couche est pleine avec 2 électrons: c’est un gaz noble, du <b>groupe 18</b>." : `${v} ${pl(v, "électron", "électrons")} sur la couche externe → <b>groupe ${g}</b>${g >= 13 ? ` (parmi les groupes 13 à 18, celui dont le numéro se termine par ${v === 8 ? 8 : v})` : ""}.`}`,
  ca_io_q: (n, Z) => `Quel ion ${le(n)} (Z = ${Z}) a-t-il tendance à former?`,
  ca_io_s: (dist, v, c, io) => c > 0 ? `(${liste(dist)}): il a ${v} ${pl(v, "électron", "électrons")} sur sa couche externe et il lui est plus facile de ${pl(v, "le", "les")} perdre → il en perd ${c} → <b>${io}</b>.`
    : `(${liste(dist)}): il a ${v} électrons sur sa couche externe; il lui en manque ${-c} pour en avoir 8 → il en gagne ${-c} → <b>${io}</b>.`,
  mm_q: (f, ionic) => `Calcule la ${ionic ? "masse formulaire du composé ionique" : "masse moléculaire de"} ${f} (H = 1; C = 12; N = 14; O = 16; Na = 23; Mg = 24; Al = 27; S = 32; Cl = 35,5; K = 39; Ca = 40; Fe = 56; Cu = 63,5).`,
  mm_s: (sum, r) => `${sum} = <b>${r} u</b>`,
  ce_q: (f, el) => `Quel est le pourcentage en masse ${de(el)} dans ${f}? (H = 1; C = 12; N = 14; O = 16; Na = 23; S = 32; Cl = 35,5; Ca = 40; Fe = 56)`,
  ce_names: { H: "hydrogène", C: "carbone", N: "azote", O: "oxygène", Na: "sodium", S: "soufre", Cl: "chlore", Ca: "calcium", Fe: "fer" },
  ce_s: (msum, M, el, pe, part, r, multi, ionic) => `${ionic ? "Masse formulaire" : "Masse moléculaire"}: M = ${msum} = ${M} u. ${cap(le(el))} apporte ${multi ? `${pe} = ` : ""}${part} u: % = ${part} / ${M} × 100 % = <b>${r} %</b>`,
  fo_q: [n => `Quelle est la formule ${duL(n)}?`, f => `Comment s’appelle ${f}?`],
  fo_s: (f, n, how) => `${f} = <b>${n}</b>. ${how}`,
  // [formule, nom, raisonnement, formules mal écrites, noms erronés] (distracteurs avec les mêmes éléments)
  // Composés ioniques : nomenclature de Stock ; deux non-métaux : préfixes.
  NOMS: [
    ["CaO", "oxyde de calcium", "Ca (+2) et O (−2): on croise, Ca₂O₂, puis on simplifie: CaO. Le calcium n’a qu’un seul nombre d’oxydation: pas de chiffre romain.", ["Ca2O2", "CaO2", "OCa"], ["dioxyde de calcium", "oxyde de calcium(II)", "calciure d’oxygène"]],
    ["CO2", "dioxyde de carbone", "Un C et deux O, deux non-métaux: avec les préfixes, dioxyde de carbone.", ["CO", "C2O", "O2C"], ["monoxyde de carbone", "dicarbure d’oxygène", "oxyde de dicarbone"]],
    ["CO", "monoxyde de carbone", "Un C et un O: on utilise mono- pour le distinguer du CO₂.", ["CO2", "C2O", "OC"], ["dioxyde de carbone", "carbure d’oxygène", "oxyde de dicarbone"]],
    ["Fe2O3", "oxyde de fer(III)", "Fe (+3) et O (−2): on croise, Fe₂O₃. Vérification: 2 × (+3) + 3 × (−2) = 0. Le fer a deux nombres d’oxydation: on écrit le chiffre romain.", ["FeO", "Fe3O2", "FeO3"], ["oxyde de fer(II)", "trioxyde de fer", "oxyde de trifer"]],
    ["FeO", "oxyde de fer(II)", "Fe (+2) et O (−2): on croise, Fe₂O₂, puis on simplifie: FeO. Le fer a deux nombres d’oxydation: on écrit le chiffre romain.", ["Fe2O3", "Fe2O2", "OFe"], ["oxyde de fer(III)", "dioxyde de fer", "oxyde de difer"]],
    ["SO3", "trioxyde de soufre", "Un S et trois O, deux non-métaux: avec les préfixes, trioxyde de soufre.", ["SO2", "S3O", "O3S"], ["dioxyde de soufre", "sulfure de trioxygène", "oxyde de trisoufre"]],
    ["Al2O3", "oxyde d’aluminium", "Al (+3) et O (−2): on croise, Al₂O₃. Vérification: 2 × (+3) + 3 × (−2) = 0. L’aluminium n’a qu’un seul nombre d’oxydation: pas de chiffre romain.", ["AlO", "Al3O2", "AlO3"], ["oxyde d’aluminium(III)", "trioxyde d’aluminium", "oxyde de trialuminium"]],
    ["Na2O", "oxyde de sodium", "Na (+1) et O (−2): on croise, Na₂O. Vérification: 2 × (+1) + (−2) = 0.", ["NaO", "NaO2", "ONa2"], ["dioxyde de sodium", "oxyde de sodium(II)", "sodiure d’oxygène"]],
    ["N2O5", "pentaoxyde de diazote", "Deux N et cinq O, deux non-métaux: avec les préfixes, pentaoxyde de diazote.", ["N5O2", "NO5", "N2O3"], ["dinitrure de pentaoxygène", "pentaoxyde d’azote", "trioxyde de diazote"]],
    ["NaH", "hydrure de sodium", "Avec un métal, l’hydrogène a le nombre d’oxydation −1 et se place à droite: Na (+1) et H (−1), NaH.", ["HNa", "NaH2", "Na2H"], ["sodiure d’hydrogène", "dihydrure de sodium", "hydrure de disodium"]],
    ["CaH2", "hydrure de calcium", "Ca (+2) et H (−1): on croise, CaH₂. Le calcium n’a qu’un seul nombre d’oxydation: hydrure de calcium, sans chiffre romain.", ["CaH", "H2Ca", "Ca2H"], ["hydrure de dicalcium", "calciure de dihydrogène", "trihydrure de calcium"]],
    ["NH3", "ammoniac", "C’est un nom admis par l’UICPA: un N et trois H.", ["NH4", "N3H", "NH2"], ["méthane", "eau", "nitrure de dihydrogène"]],
    ["CH4", "méthane", "C’est un nom admis par l’UICPA: un C et quatre H.", ["CH2", "C4H", "CH3"], ["ammoniac", "eau", "carbure de dihydrogène"]],
    ["HCl", "chlorure d’hydrogène", "Avec les halogènes, l’hydrogène a le nombre d’oxydation +1 et se place à gauche: H (+1) et Cl (−1), HCl.", ["ClH", "HCl2", "H2Cl"], ["hydrure de chlore", "dichlorure d’hydrogène", "chlorure de dihydrogène"]],
    ["NaCl", "chlorure de sodium", "Na (+1) et Cl (−1): un ion de chaque, NaCl. Le sodium n’a qu’un seul nombre d’oxydation: pas de chiffre romain.", ["NaCl2", "Na2Cl", "ClNa"], ["chlorure de sodium(I)", "sodiure de chlore", "dichlorure de sodium"]],
    ["KBr", "bromure de potassium", "K (+1) et Br (−1): un ion de chaque, KBr. Le non-métal se place à droite, avec la terminaison -ure.", ["KBr2", "K2Br", "BrK"], ["potassiure de brome", "bromure de potassium(I)", "dibromure de potassium"]],
    ["CaF2", "fluorure de calcium", "Ca (+2) et F (−1): on croise, CaF₂. Vérification: (+2) + 2 × (−1) = 0.", ["CaF", "Ca2F", "F2Ca"], ["fluorure de calcium(II)", "calciure de fluor", "fluorure de dicalcium"]],
    ["FeS", "sulfure de fer(II)", "Fe (+2) et S (−2): on croise, Fe₂S₂, puis on simplifie: FeS.", ["Fe2S2", "Fe2S3", "SFe"], ["sulfure de fer(III)", "disulfure de fer", "sulfure de difer"]],
    ["CuCl2", "chlorure de cuivre(II)", "Deux Cl à −1 font −2: le cuivre est à +2. Le cuivre a deux nombres d’oxydation: chlorure de cuivre(II).", ["CuCl", "Cu2Cl", "Cl2Cu"], ["chlorure de cuivre(I)", "chlorure de cuivre", "chlorure de dicuivre"]],
    ["MgCl2", "chlorure de magnésium", "Mg (+2) et Cl (−1): on croise, MgCl₂. Vérification: (+2) + 2 × (−1) = 0.", ["MgCl", "Mg2Cl", "Cl2Mg"], ["chlorure de magnésium(II)", "magnésiure de chlore", "chlorure de dimagnésium"]],
    ["Al2S3", "sulfure d’aluminium", "Al (+3) et S (−2): on croise, Al₂S₃. Vérification: 2 × (+3) + 3 × (−2) = 0.", ["AlS", "Al3S2", "S3Al2"], ["sulfure d’aluminium(III)", "trisulfure d’aluminium", "aluminiure de soufre"]],
    ["K2S", "sulfure de potassium", "K (+1) et S (−2): on croise, K₂S. Vérification: 2 × (+1) + (−2) = 0.", ["KS", "KS2", "SK2"], ["sulfure de potassium(I)", "disulfure de potassium", "potassiure de soufre"]],
    ["PCl3", "trichlorure de phosphore", "Un P et trois Cl, deux non-métaux: avec les préfixes. Le chlore, plus électronégatif, se place à droite: trichlorure de phosphore.", ["PCl", "P3Cl", "Cl3P"], ["phosphure de trichlore", "chlorure de phosphore", "triphosphure de chlore"]],
    ["CCl4", "tétrachlorure de carbone", "Un C et quatre Cl, deux non-métaux: avec les préfixes, tétrachlorure de carbone.", ["CCl", "C4Cl", "Cl4C"], ["carbure de tétrachlore", "chlorure de carbone", "tétracarbure de chlore"]],
    ["PbO2", "oxyde de plomb(IV)", "Deux O à −2 font −4: le plomb est à +4. Le plomb a deux nombres d’oxydation: oxyde de plomb(IV).", ["PbO", "Pb2O", "O2Pb"], ["oxyde de plomb(II)", "oxyde de plomb", "plombure d’oxygène"]],
  ],

  // ── Unité 5 ──
  aj_q: (eq, name) => `Ajuste l’équation avec les plus petits nombres stœchiométriques entiers (écris 1 s’il n’y en a pas): ${eq}${name ? ` (${name})` : ""}`,
  aj_s: (steps, eq, check) => `${steps} Équation ajustée: <b>${eq}</b>. Vérification: ${verif(check)}.`,
  // [réactifs, produits, nombres stœchiométriques, comment on ajuste (ordre de la leçon), nom]
  EQS: [
    [["H2", "O2"], ["H2O"], [2, 1, 2], "O: 2 à gauche et 1 à droite → 2 H₂O. H: il y en a maintenant 4 à droite → 2 H₂.", ""],
    [["N2", "H2"], ["NH3"], [1, 3, 2], "N: 2 à gauche → 2 NH₃. H: 6 à droite → 3 H₂.", "synthèse de l’ammoniac"],
    [["CH4", "O2"], ["CO2", "H2O"], [1, 2, 1, 2], "C: 1 = 1. H: 4 à gauche → 2 H₂O. O: à droite, 2 + 2 = 4 → 2 O₂.", "combustion du méthane"],
    [["Fe", "O2"], ["Fe2O3"], [4, 3, 2], "O: 2 à gauche et 3 à droite; plus petit multiple commun, 6 → 3 O₂ et 2 Fe₂O₃. Fe: 4 à droite → 4 Fe.", "oxydation du fer"],
    [["Mg", "O2"], ["MgO"], [2, 1, 2], "O: 2 à gauche → 2 MgO. Mg: 2 à droite → 2 Mg.", ""],
    [["C3H8", "O2"], ["CO2", "H2O"], [1, 5, 3, 4], "C: 3 → 3 CO₂. H: 8 → 4 H₂O. O: à droite, 3 × 2 + 4 = 10 → 5 O₂.", "combustion du propane"],
    [["Zn", "HCl"], ["ZnCl2", "H2"], [1, 2, 1, 1], "Cl: 2 à droite → 2 HCl. H: 2 = 2. Zn: 1 = 1.", ""],
    [["Na", "Cl2"], ["NaCl"], [2, 1, 2], "Cl: 2 à gauche → 2 NaCl. Na: 2 à droite → 2 Na.", ""],
    [["Al", "O2"], ["Al2O3"], [4, 3, 2], "O: 2 et 3; plus petit multiple commun, 6 → 3 O₂ et 2 Al₂O₃. Al: 4 à droite → 4 Al.", ""],
    [["H2O2"], ["H2O", "O2"], [2, 2, 1], "O: 2 à gauche et 3 à droite. Avec 2 H₂O₂, il y a 4 O et 4 H: 2 H₂O (2 O et 4 H) et 1 O₂ (2 O).", "décomposition de l’eau oxygénée"],
    [["C", "O2"], ["CO"], [2, 1, 2], "O: 2 à gauche → 2 CO. C: 2 à droite → 2 C.", ""],
    [["CaCO3"], ["CaO", "CO2"], [1, 1, 1], "Ca: 1 = 1; C: 1 = 1; O: 3 = 1 + 2. Elle est déjà ajustée: tous les nombres stœchiométriques valent 1.", "décomposition du calcaire"],
    [["C2H6O", "O2"], ["CO2", "H2O"], [1, 3, 2, 3], "C: 2 → 2 CO₂. H: 6 → 3 H₂O. O: à droite, 2 × 2 + 3 = 7; l’éthanol en apporte déjà 1, il en manque 6 → 3 O₂.", "combustion de l’éthanol"],
    [["C4H10", "O2"], ["CO2", "H2O"], [2, 13, 8, 10], "C: 4 → 4 CO₂. H: 10 → 5 H₂O. O: à droite, 4 × 2 + 5 = 13 → 13/2 O₂. Pour supprimer la fraction, on multiplie tout par 2: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.", "combustion du butane"],
    [["Mg", "HCl"], ["MgCl2", "H2"], [1, 2, 1, 1], "Cl: 2 à droite → 2 HCl. H: 2 = 2. Mg: 1 = 1.", ""],
    [["Na", "H2O"], ["NaOH", "H2"], [2, 2, 2, 1], "H: 2 à gauche et 1 + 2 = 3 à droite. Avec 2 H₂O, il y a 4 H: 2 NaOH (2 H) et 1 H₂ (2 H). Na: 2 → 2 Na. O: 2 = 2.", ""],
    [["KClO3"], ["KCl", "O2"], [2, 2, 3], "O: 3 à gauche et 2 à droite; plus petit multiple commun, 6 → 2 KClO₃ et 3 O₂. K et Cl: 2 → 2 KCl.", ""],
    [["CuO", "H2"], ["Cu", "H2O"], [1, 1, 1, 1], "Cu: 1 = 1; O: 1 = 1; H: 2 = 2. Elle est déjà ajustée.", ""],
    [["Ca", "O2"], ["CaO"], [2, 1, 2], "O: 2 à gauche → 2 CaO. Ca: 2 à droite → 2 Ca.", ""],
    [["SO2", "O2"], ["SO3"], [2, 1, 2], "S: 1 = 1. O: 4 à gauche et 3 à droite. Avec 2 SO₂ et 2 SO₃: S, 2 = 2; O, 4 + 2 = 6 → 1 O₂.", "pluies acides"],
  ],
  // [élément A, élément B, composé] des 6 couples de fq9.proust (1:8, 7:4, 3:2, 3:8, 23:35,5, 2:1 ; les proportions sont dans le code)
  pr_n: [["hydrogène", "oxygène", "l’eau"], ["fer", "soufre", "le sulfure de fer"], ["magnésium", "oxygène", "l’oxyde de magnésium"], ["carbone", "oxygène", "le dioxyde de carbone"], ["sodium", "chlore", "le chlorure de sodium"], ["cuivre", "soufre", "le sulfure de cuivre(II)"]],
  pr_q: [(a, b, A, B, m, C) => `Dans ${C}, ${a} g ${de(A)} se ${a === 1 ? "combine" : "combinent"} avec ${b} g ${de(B)}. Combien de grammes ${de(B)} réagissent avec ${m} g ${de(A)}?`,
    (a, b, A, B, m, C) => `Dans ${C}, ${a} g ${de(A)} se ${a === 1 ? "combine" : "combinent"} avec ${b} g ${de(B)}. Combien de grammes ${de(C.replace(/^(l’|le |la )/, ""))} se forment avec ${m} g ${de(A)}?`,
    (mA, A, mB, B, C, a, b) => `Tu mélanges ${mA} g ${de(A)} avec ${mB} g ${de(B)}. Dans ${C}, ${a} g ${de(A)} se ${a === 1 ? "combine" : "combinent"} avec ${b} g ${de(B)}. Reste-t-il quelque chose?`],
  pr_s: [(m, a, b, r, A, B) => `Produit en croix: ${a} g ${de(A)} → ${b} g ${de(B)}; ${m} g ${de(A)} → x. x = ${m} × ${b} / ${a} = <b>${r} g</b> ${de(B)}.`,
    (m, a, b, x, r, A, B) => `Produit en croix: ${a} g ${de(A)} → ${b} g ${de(B)}; ${m} g ${de(A)} → x. x = ${m} × ${b} / ${a} = ${x} g ${de(B)}. Composé (conservation de la masse): ${m} + ${x} = <b>${r} g</b>`,
    (a, b, A, B, mA, mB, need, useA, sA, sB, Asobra) => `Produit en croix: ${a} g ${de(A)} → ${b} g ${de(B)}; ${mA} g ${de(A)} → x. x = ${mA} × ${b} / ${a} = ${need} g ${de(B)}. ` + (Asobra
      ? `Il n’y en a que ${mB} g: tout ${le(B)} est consommé et réagit avec ${mB} × ${a} / ${b} = ${useA} g ${de(A)}. Il reste ${mA} − ${useA} = <b>${sA} g ${de(A)}</b>.`
      : `Il y en a ${mB} g: il reste ${mB} − ${need} = <b>${sB} g ${de(B)}</b>, et ${le(A)} est entièrement consommé.`)],
  pr_sobra: (x, el) => `Il reste ${x} g ${de(el)}`,
  pr_nada: "Il ne reste rien",
  ph_q: (acid, pa, pb) => `Combien de fois une solution de pH ${pa} est-elle plus ${acid ? "acide" : "basique"} qu’une solution de pH ${pb}?`,
  ph_s: (acid, pa, pb, d, f) => `Écart: ${acid ? `${pb} − ${pa}` : `${pa} − ${pb}`} = ${d} ${pl(d, "unité", "unités")} de pH. Chaque unité correspond à un facteur 10${d > 1 ? `: ${Array(d).fill(10).join(" × ")} = ` : ": "}<b>${f}</b> fois.`,
  // [acide, anion, nom de l’anion] et [base, métal, charge, nom du métal]
  ACIDOS: [["HCl", "Cl", "chlorure"], ["HBr", "Br", "bromure"], ["HNO3", "NO3", "nitrate"]],
  BASES: [["NaOH", "Na", 1, "sodium"], ["KOH", "K", 1, "potassium"], ["LiOH", "Li", 1, "lithium"], ["Mg(OH)2", "Mg", 2, "magnésium"], ["Ca(OH)2", "Ca", 2, "calcium"]],
  neu_q: (ha, mo, c) => `Complète la neutralisation: ${c === 1 ? "" : "2 "}${ha} + ${mo} → … + ${c === 1 ? "" : "2 "}H<sub>2</sub>O. Quel sel se forme-t-il?`,
  neu_s: (ha, mo, M, c, X, good, mn, xn) => `Les ions H⁺ de l’acide et les ions HO⁻ de la base forment de l’eau. Il reste les ions ${M}${c === 1 ? "⁺" : "²⁺"} et ${sub(X)}⁻, qui forment le sel: <b>${good}</b> (${xn} ${de(mn)})${c === 2 ? `; l’ion ${M}²⁺ porte deux charges, il faut donc deux ions ${sub(X)}⁻` : ""}.`,
  em: {
    comb: ["essence", "gazole"],
    gases: ["méthane", "butane"],
    q0: (L100, comb, km, f, truck) => `${truck ? "Un camion" : "Une voiture"} consomme ${L100} L ${de(comb)} aux 100 km, et chaque litre produit ${f} kg de CO₂. Combien de kilogrammes de CO₂ ${truck ? "le camion émet-il" : "la voiture émet-elle"} sur ${km} km?`,
    s0: (km, L100, L, f, r) => `Litres: ${km} × ${L100} / 100 = ${L} L. CO₂: ${L} × ${f} = <b>${r} kg</b>`,
    q1: kg => `Quand on brûle 12 g de carbone, il se forme 44 g de CO₂. Combien de kilogrammes de CO₂ se forment quand on brûle ${kg} kg de charbon (suppose que c’est du carbone pur)?`,
    s1: (kg, r) => `La proportion est la même en grammes et en kilogrammes (c’est l’équation ajustée qui la fixe). Produit en croix: 12 kg de C → 44 kg de CO₂; ${kg} kg → x. x = ${kg} × 44 / 12 = <b>${r} kg</b> de CO₂.`,
    q2: (gas, kg, a, b) => `D’après son équation ajustée, ${a} g ${de(gas)} produisent ${b} g de CO₂ en brûlant. Combien de kilogrammes de CO₂ se forment quand on brûle ${kg} kg ${de(gas)}?`,
    s2: (a, b, kg, r) => `Même proportion en kilogrammes. Produit en croix: ${a} kg → ${b} kg; ${kg} kg → x. x = ${kg} × ${b} / ${a} = <b>${r} kg</b> de CO₂.`,
    q3: (y1, p1, y2, p2) => `D’après la courbe de Keeling, l’air contenait ${p1} ppm de CO₂ en ${y1} et ${p2} ppm en ${y2}. De quel pourcentage la teneur en CO₂ a-t-elle augmenté?`,
    s3: (p2, p1, d, r) => `Augmentation: ${p2} − ${p1} = ${d} ppm. Pourcentage: ${d} / ${p1} × 100 % = <b>${r} %</b>`,
  },

  // ── Unité 6 ──
  mr_q: [(v0, a, t) => `${v0 === 0 ? "Un mobile part du repos" : `Un mobile roule à ${v0} m/s`} et accélère pendant ${t} s, avec une accélération de ${a} m/s². Quelle distance (m) parcourt-il?`,
    (v0, a) => `Une voiture roule à ${v0} m/s et freine avec une accélération de −${a} m/s². Quelle distance (m) parcourt-elle avant de s’arrêter?`,
    t => `On lâche une pierre, qui met ${t} s pour atteindre le sol. De quelle hauteur (m) tombe-t-elle? (g = 9,8 m/s²)`,
    (v0, v, t) => `Un train passe de ${v0} m/s à ${v} m/s en ${t} s. Quelle est son accélération (m/s²)?`,
    (v0, a) => `Une voiture roule à ${v0} m/s et freine avec une accélération de −${a} m/s². Combien de temps (s) met-elle pour s’arrêter?`,
    h => `On lâche une pierre d’une hauteur de ${h} m. Combien de temps (s) met-elle pour atteindre le sol? (g = 9,8 m/s²)`,
    h => `On lâche une pierre d’une hauteur de ${h} m. À quelle vitesse (m/s) arrive-t-elle au sol? (g = 9,8 m/s²)`,
    v0 => `${V("Tu lances", "On lance")} une balle verticalement vers le haut à ${v0} m/s. Quelle hauteur maximale (m) atteint-elle? (g = 9,8 m/s²)`],
  mr_s: [(v0, t, a, r) => `x = v₀t + ½at² = ${v0} × ${t} + ½ × ${a} × ${t}² = <b>${r} m</b>`, (v0, a, r, exact) => `À l’arrêt, v = 0: 0 = ${v0}² − 2 × ${a} × Δx, c’est-à-dire ${2 * a} × Δx = ${v0 * v0}, et Δx = ${v0 * v0} / ${2 * a} ${exact ? "=" : "≈"} <b>${r} m</b>`, (t, r) => `Elle tombe sans vitesse initiale; on oriente l’axe vers le bas: h = ½ g t² = ½ × 9,8 × ${t}² = <b>${r} m</b>`, (v, v0, t, r) => `a = (${v} − ${v0}) / ${t} = <b>${r} m/s²</b>`,
    (v0, a, r, exact) => `À l’arrêt, v = 0: 0 = ${v0} − ${a} × t, donc ${a} × t = ${v0} et t = ${v0} / ${a} ${exact ? "=" : "≈"} <b>${r} s</b>`,
    (h, t2, r) => `Elle tombe sans vitesse initiale; on oriente l’axe vers le bas: h = ½ × 9,8 × t², c’est-à-dire ${h} = 4,9 × t². On divise par 4,9: t² = ${h} / 4,9 ≈ ${t2}. Pour enlever le carré, on prend la racine carrée: t = √${t2} ≈ <b>${r} s</b>`,
    (h, n, v) => `Elle tombe sans vitesse initiale; on oriente l’axe vers le bas. D’abord la durée de la chute, avec h = ½ g t²: ${h} = 4,9 × t², donc t² = ${h} / 4,9 = ${n * n} et t = √${n * n} = ${n} s. Vitesse: v = g × t = 9,8 × ${n} = <b>${v} m/s</b>`,
    (v0, v02, r, exact) => `On oriente l’axe vers le haut: a = −9,8 m/s². Au point le plus haut, v = 0: 0 = ${v0}² − 2 × 9,8 × h, c’est-à-dire 19,6 × h = ${v02}, et h = ${v02} / 19,6 ${exact ? "=" : "≈"} <b>${r} m</b>`],
  fm_q: [(m, a) => `Quelle doit être la somme des forces (N) exercées sur un corps de ${m} kg pour qu’il ait une accélération de ${a} m/s²?`, (F, m) => `Un corps de ${m} kg est soumis à des forces dont la somme vaut ${F} N. Quelle accélération (m/s²) prend-il?`,
    (F, R, m) => `Tu pousses un chariot de ${m} kg avec une force de ${F} N, et les frottements valent ${R} N. Quelle est son accélération (m/s²)?`],
  fm_s: [(m, a, r) => `ΣF = m × a = ${m} × ${a} = <b>${r} N</b>`, (F, m, r) => `a = ΣF / m = ${F} / ${m} = <b>${r} m/s²</b>`, (F, R, m, r) => `Somme des forces: F − f = ${F} − ${R} = ${F - R} N; a = ${F - R} / ${m} = <b>${r} m/s²</b>`],
  rs: {
    ctx0: [["Deux personnes poussent une voiture en panne dans le même sens", true], ["Deux chiens tirent sur leur laisse du même côté", true], ["Un remorqueur et une vedette tirent un bateau dans la même direction et le même sens", true],
      ["Au tir à la corde, une équipe tire vers la droite et l’autre vers la gauche", false], ["Une barque avance, poussée par son moteur, et le vent la pousse en sens inverse", false], ["Tu pousses une caisse sur le sol et les frottements s’opposent au mouvement", false]],
    q0: (ctx, F1, F2) => `${ctx}, avec des forces de ${F1} N et de ${F2} N. Quelle est la valeur ΣF (N) de la somme des deux forces?`,
    s0: (same, F1, F2, r) => same ? `Même direction et même sens: on additionne, ΣF = ${F1} + ${F2} = <b>${r} N</b>.` : `Sens opposés: on soustrait, ΣF = ${Math.max(F1, F2)} − ${Math.min(F1, F2)} = <b>${r} N</b>, dans le sens de la plus grande.`,
    ctx1: ["Deux vedettes tirent un bateau, l’une vers l’est et l’autre vers le nord", "Deux personnes tirent une caisse dans deux directions perpendiculaires", "Deux enfants tirent une luge avec des cordes qui forment un angle droit"],
    q1: (ctx, F1, F2) => `${ctx}, avec des forces de ${F1} N et de ${F2} N. Quelle est la valeur ΣF (N) de la somme des deux forces?`,
    s1: (F1, F2, sum, c) => `Elles sont perpendiculaires: théorème de Pythagore. ΣF = √(${F1}² + ${F2}²) = √${sum} = <b>${c} N</b>`,
    ctx2: ["Une lampe", "Un pot de fleurs", "Un sac de frappe", "Une balançoire vide"],
    q2: (obj, m) => `${obj} de ${m} kg pend au plafond au bout d’un câble et reste immobile. Quelle force (N) le câble exerce-t-il? (g = 9,8 N/kg)`,
    s2: (m, P) => `Il y a équilibre: la force exercée par le câble compense le poids. T = P = m × g = ${m} × 9,8 = <b>${P} N</b>, vers le haut.`,
    ctx3: ["Un livre", "Un sac à dos", "Une caisse", "Un ordinateur portable"],
    q3: (obj, m) => `${obj} de ${m} kg repose immobile sur une table. Quelle est la valeur de la réaction R<sub>N</sub> du support (en newtons)? (g = 9,8 N/kg)`,
    s3: (m, P) => `L’objet est immobile: les forces se compensent, donc la réaction du support compense le poids. R<sub>N</sub> = P = m × g = ${m} × 9,8 = <b>${P} N</b>.`,
  },
  // [véhicule, vitesses en km/h avec des m/s exacts, décélérations en m/s²]
  de_veh: [["Une voiture", [36, 54, 72, 90, 108], [4, 5, 6, 7, 8]], ["Une voiture", [45, 72, 90, 108], [5, 6, 7]], ["Une moto", [36, 45, 54, 72], [5, 6, 7]], ["Un vélo", [18, 27], [3, 4]], ["Une trottinette électrique", [18], [3]]],
  de_q: (veh, v, tr, a) => `${veh} roule à ${v} km/h. La personne qui conduit met ${tr} s à réagir, puis freine avec une décélération de ${a} m/s². Quelle est la distance d’arrêt (m)?`,
  de_s: (v, ms, tr, a, dr, df, r) => `On convertit en m/s: ${v} : 3,6 = ${ms} m/s. Distance de réaction: ${ms} × ${tr} = ${dr} m. Distance de freinage: ${ms}² / (2 × ${a}) = ${df} m. Distance d’arrêt: ${dr} + ${df} = <b>${r} m</b>`,

  // ── Unité 7 ──
  gr_q: [(F, k) => `Deux corps s’attirent avec une force de ${F} N. Quelle sera la force (N) si la distance qui les sépare est multipliée par ${k}?`, (F, a, b) => `Deux corps s’attirent avec une force de ${F} N. Quelle sera la force (N) si l’une des masses est multipliée par ${a} et l’autre par ${b}?`,
    (m, g) => `Quel est le poids (N) d’un astronaute de ${m} kg en un lieu où g = ${g} N/kg?`],
  gr_s: [(F, k, r) => `F / ${k}² = ${F} / ${k * k} = <b>${r} N</b>`, (F, a, b, r) => `${F} × ${a} × ${b} = <b>${r} N</b>`, (m, g, r) => `P = m × g = ${m} × ${g} = <b>${r} N</b>`],
  co: {
    q: (q1, q2, d) => `Calcule la valeur de la force (N) qui s’exerce entre deux charges de ${q1} µC et ${q2} µC séparées de ${d}. (k = 9 × 10⁹ N·m²/C²)`,
    qc: (q1, q2, d) => `Deux charges de ${q1} µC et ${q2} µC sont séparées de ${d}. Quelle force s’exerce entre elles? (k = 9 × 10⁹ N·m²/C²)`,
    rep: "elles se repoussent", atr: "elles s’attirent",
    opt: (v, s) => `${v} N, ${s ? "répulsive" : "attractive"}`,   // options de fq9.coulomb (crochet de gen/fq9.js)
    s: (q1, q2, a1, a2, cm, dm, r, p, pn, d2, exact, same) => `${cm !== null ? `On convertit la distance en mètres: ${cm} cm = ${dm} m. ` : ""}On calcule la valeur avec les charges sans leur signe, en coulombs: ${a1} µC = ${a1} × 10⁻⁶ C et ${a2} µC = ${a2} × 10⁻⁶ C. F = 9 × 10⁹ × ${a1} × 10⁻⁶ × ${a2} × 10⁻⁶ / ${dm}². On regroupe les nombres et les puissances: 9 × ${a1} × ${a2} = ${p} et 10⁹ × 10⁻⁶ × 10⁻⁶ = 10⁻³, donc le numérateur vaut ${p} × 10⁻³ = ${pn}. On divise par ${dm}² = ${d2}: F = ${pn} / ${d2} ${exact ? "=" : "≈"} <b>${r} N</b>. Charges de ${same ? "même signe: elles se <b>repoussent</b>" : "signes contraires: elles s’<b>attirent</b>"}.`,
    qe: (neg, q, u, spe) => `Un corps porte une charge de ${neg ? "−" : "+"}${q} ${u} (1 ${u} = 10${spe} C). Combien d’électrons a-t-il ${neg ? "gagnés" : "perdus"}? Donne le résultat en écriture scientifique (e = 1,6 × 10⁻¹⁹ C).`,
    se: (neg, q, u, spe, quo, sn, m, se, reaj) => `${q} ${u} = ${q} × 10${spe} C. n = ${q} × 10${spe} / (1,6 × 10⁻¹⁹): nombres, ${q} : 1,6 = ${quo}; puissances, on soustrait les exposants, 10${spe} : 10⁻¹⁹ = 10${sn}. n = ${reaj ? `${quo} × 10${sn} = ` : ""}<b>${m} × 10${se}</b> électrons. Il les a ${neg ? "gagnés, car la charge est négative" : "perdus, car la charge est positive"}.`,
    // [ce qui change, facteur, pourquoi]
    prop: [["la distance est divisée par deux", 4, "Distance divisée par deux: la force est multipliée par 2² = 4."], ["la distance double", 0.25, "Distance doublée: la force est divisée par 2² = 4."],
      ["l’une des charges double", 2, "Charge doublée: force doublée."], ["l’une des charges triple", 3, "Charge triplée: force triplée."], ["les deux charges doublent", 4, "Les deux doublent: 2 × 2 = 4 fois plus de force."],
      ["une charge double et la distance aussi", 0.5, "Charge doublée, × 2; distance doublée, ÷ 4. Au total, 2 / 4: la moitié."]],
    qp: (F, rep, txt) => `Deux charges ${rep ? "se repoussent" : "s’attirent"} avec une force de ${F} N. Quelle sera la force (N) si ${txt}?`,
    sp: (why, F, f, r) => `${why} ${F} × ${f} = <b>${r} N</b>.`,
  },
  ci2: {
    q0: (R1, R2, V) => `Deux résistances de ${R1} Ω et ${R2} Ω sont branchées en série avec une pile de ${V} V. Calcule l’intensité du courant et la tension aux bornes de chaque résistance.`,
    f0: ["I (A)", "U₁ (V)", "U₂ (V)"],
    s0: (R1, R2, Rt, V, I, V1, V2) => `Données: R₁ = ${R1} Ω, R₂ = ${R2} Ω, U = ${V} V. Résistance totale: R = ${R1} + ${R2} = ${Rt} Ω. Intensité, la même dans tout le circuit en série: I = U / R = ${V} / ${Rt} = <b>${I} A</b>. Tensions (loi d’Ohm): U₁ = R₁ × I = ${R1} × ${I} = <b>${V1} V</b>; U₂ = R₂ × I = ${R2} × ${I} = <b>${V2} V</b>. Vérification (additivité des tensions): ${V1} + ${V2} = ${V} V.`,
    q1: (R1, R2) => `Deux résistances de ${R1} Ω et ${R2} Ω sont branchées en dérivation. Quelle est la valeur de la résistance équivalente (Ω)?`,
    s1: (R1, R2, L, n1, n2, ns, Req, exact) => `1/R = 1/${R1} + 1/${R2} = ${n1}/${L} + ${n2}/${L} = ${ns}/${L} (même dénominateur pour additionner). C’est 1/R: on prend l’inverse, R = ${L}/${ns} ${exact ? "=" : "≈"} <b>${Req} Ω</b>, moins que la plus petite des deux.`,
    q2: (R1, R2, V) => `Deux résistances de ${R1} Ω et ${R2} Ω sont branchées en dérivation aux bornes d’une pile de ${V} V. Quelle est l’intensité du courant dans chacune, et celle du courant débité par la pile?`,
    f2: ["I₁ (A)", "I₂ (A)", "I totale (A)"],
    s2: (V, R1, R2, I1, I2, I) => `En dérivation, les deux résistances sont soumises à la même tension, ${V} V. I₁ = U / R₁ = ${V} / ${R1} = <b>${I1} A</b>; I₂ = U / R₂ = ${V} / ${R2} = <b>${I2} A</b>. Loi des nœuds: I = ${I1} + ${I2} = <b>${I} A</b>.`,
    q3: (I, min) => `Une lampe est traversée par un courant d’intensité ${I} A pendant ${min} ${pl(min, "minute", "minutes")}. Quelle charge électrique (C) la traverse?`,
    s3: (min, s, I, r) => `On convertit en secondes: ${min} min = ${s} s. Q = I × Δt = ${I} × ${s} = <b>${r} C</b>`,
  },
  po_q: [(V, I) => `Un appareil branché sous ${V} V est traversé par un courant d’intensité ${I} A. Quelle est sa puissance (W)?`,
    (ap, W, t, mins, d) => `${cap(ap)} de ${W} W fonctionne ${t} ${mins ? "minutes" : pl(t, "heure", "heures")} par jour pendant ${d} jours. Quelle est sa consommation, en kWh?`,
    (kwh, pr) => `Tu as consommé ${kwh} kWh. Combien paies-tu (€) à ${pr} €/kWh?`, R0 => `Un radiateur électrique de résistance ${R0} Ω est branché sur le secteur, en 230 V. Quelle est sa puissance (W)?`,
    (R0, I) => `Une résistance de ${R0} Ω est traversée par un courant d’intensité ${I} A. Quelle puissance (W) est convertie en chaleur?`],
  po_s: [(V, I, r) => `P = U × I = ${V} × ${I} = <b>${r} W</b>`,
    (W, kW, t, h, mins, d, r) => `On convertit en kW: ${W} W = ${kW} kW.${mins ? ` On convertit en heures: ${t} min = ${h} h.` : ""} E = P × Δt = ${kW} × ${h} × ${d} = <b>${r} kWh</b>`,
    (k, p, r) => `${k} × ${p} = <b>${r} €</b>`, (R0, I, r) => `Loi d’Ohm: I = U / R = 230 / ${R0} = ${I} A. Puissance: P = U × I = 230 × ${I} = <b>${r} W</b> (ou, avec l’effet Joule, P = R × I² = ${R0} × ${I}², ce qui donne la même chose).`,
    (I, R0, r) => `Effet Joule: P = R × I² = ${R0} × ${I}² = <b>${r} W</b>`],
  po_red: 230,   // tension du secteur (V) : fq9.potencia
  po_R0: [23, 46, 92, 115, 230],   // radiateurs branchés sur le secteur (Ω) : l’intensité est exacte
  aparatos: [["un téléviseur", 100], ["un sèche-cheveux", 1800], ["une ampoule LED", 10], ["un ordinateur", 200], ["un four", 2000], ["une console de jeux", 150], ["un radiateur électrique", 1500], ["un fer à repasser", 2300], ["un chargeur de téléphone", 5]],

  // ── Unité 8 ──
  me_q: [(m, v) => `Quelle est l’énergie cinétique (J) d’un corps de ${m} kg qui se déplace à ${v} m/s?`, (m, h) => `Quelle est l’énergie potentielle de pesanteur (J) d’un corps de ${m} kg situé à ${h} m de hauteur? (g = 9,8 N/kg)`,
    h => `Un objet tombe de ${h} m sans vitesse initiale. À quelle vitesse (m/s) arrive-t-il au sol, sans frottements? (g = 9,8 N/kg)`,
    (h1, h2) => `Un wagonnet de montagnes russes part du repos à ${h1} m de hauteur. Sans frottements, à quelle vitesse (m/s) passe-t-il en un point situé à ${h2} m de hauteur? (g = 9,8 N/kg)`,
    v => `Un patineur roule à ${v} m/s et monte une rampe sans frottements. Quelle hauteur (m) atteint-il? (g = 9,8 N/kg)`],
  me_s: [(m, v, r) => `E<sub>c</sub> = ½ × m × v² = ½ × ${m} × ${v}² = <b>${r} J</b>`, (m, h, r) => `E<sub>pp</sub> = m × g × h = ${m} × 9,8 × ${h} = <b>${r} J</b>`, (h, r, v2, exact) => `L’énergie mécanique se conserve: en haut, elle est entièrement potentielle et en bas, entièrement cinétique, m × g × h = ½ × m × v². La masse est dans les deux membres et se simplifie: ½ × v² = 9,8 × ${h}, c’est-à-dire v² = 2 × 9,8 × ${h} = ${v2}. Pour enlever le carré, on prend la racine carrée: v = √${v2} ${exact ? "=" : "≈"} <b>${r} m/s</b>`,
    (h1, h2, dh, half, v2, r, exact) => `L’énergie mécanique se conserve: m × g × ${h1} = ½ × m × v² + m × g × ${h2}. La masse est dans tous les termes et se simplifie: ½ × v² = 9,8 × ${h1} − 9,8 × ${h2} = 9,8 × ${dh} = ${half}. Donc v² = 2 × ${half} = ${v2}. Pour enlever le carré, on prend la racine carrée: v = √${v2} ${exact ? "=" : "≈"} <b>${r} m/s</b>`,
    (v, hv, r, exact) => `En bas, toute l’énergie est cinétique et en haut, potentielle: ½ × m × ${v}² = m × 9,8 × h. La masse se simplifie: ${hv} = 9,8 × h, et h = ${hv} / 9,8 ${exact ? "=" : "≈"} <b>${r} m</b>`],
  cl_sus: ["eau", "huile", "aluminium", "fer", "cuivre"],   // capacités thermiques massiques 4180, 2000, 900, 450, 385 (dans le code ; la première, l’eau)
  cl_q: [(m, sus, c, t1, t2) => `Quelle énergie (J) faut-il pour chauffer ${m} kg ${de(sus)} (c = ${c} J/(kg·°C)) de ${t1} °C à ${t2} °C?`, (m1, t1, m2, t2) => `On mélange ${m1} kg d’eau à ${t1} °C avec ${m2} kg d’eau à ${t2} °C. Quelle est la température finale (°C)?`],
  cl_s: [(m, c, d, r) => `Q = m × c × Δθ = ${m} × ${c} × ${d} = <b>${r} J</b>`, (m1, t1, m2, t2, r, exact) => `On note θ<sub>f</sub> la température finale. Énergie cédée = énergie reçue: ${m2} × 4180 × (${t2} − θ<sub>f</sub>) = ${m1} × 4180 × (θ<sub>f</sub> − ${t1}). On simplifie par 4180 et on développe: ${m2 * t2} − ${m2 === 1 ? "" : m2 + " "}θ<sub>f</sub> = ${m1 === 1 ? "" : m1 + " "}θ<sub>f</sub> − ${m1 * t1}. On regroupe les θ<sub>f</sub> d’un côté et les nombres de l’autre: ${m2 * t2} + ${m1 * t1} = ${m1 + m2} θ<sub>f</sub>, c’est-à-dire ${m1 * t1 + m2 * t2} = ${m1 + m2} θ<sub>f</sub>. Donc θ<sub>f</sub> = ${m1 * t1 + m2 * t2} / ${m1 + m2} ${exact ? "=" : "≈"} <b>${r} °C</b>`],
  re_q: (u, c) => `Une machine consomme ${c} J et fournit ${u} J d’énergie utile. Quel est son rendement (%)?`,
  re_s: (u, c, r) => `η = ${u} / ${c} × 100 % = <b>${r} %</b>`,
  re_q1: (u, p) => `Une centrale produit ${u} MJ d’électricité avec un rendement de ${p} %. Quelle énergie (MJ) a-t-elle consommée?`,
  re_s1: (u, pd, c) => `η = E<sub>utile</sub> / E<sub>consommée</sub>, donc E<sub>consommée</sub> = E<sub>utile</sub> / η = ${u} / ${pd} = <b>${c} MJ</b>`,
  re_q2: (p1, p2) => `Une centrale a un rendement de ${p1} % et le transport fait perdre ${p2} % de l’électricité produite. Quel pourcentage de l’énergie du combustible arrive aux prises?`,
  re_s2: (p1, keep, kd, r) => `Pour 100 J de combustible, la centrale produit ${p1} J d’électricité. Il en arrive ${keep} %: ${p1} × ${kd} = ${r} J. Rendement global: <b>${r} %</b>`,
  re_q3: (V, h, p) => `${V === 1 ? "Un mètre cube" : `${V} mètres cubes`} d’eau (${V * 1000} kg) ${V === 1 ? "tombe" : "tombent"} de ${h} m dans une centrale hydroélectrique dont le rendement est de ${p} %. Quelle énergie électrique est produite, en kWh? (g = 9,8 N/kg; 1 kWh = 3${NF}600${NF}000 J)`,
  re_s3: (m, h, Ep, pd, El, r) => `Énergie potentielle de pesanteur: E<sub>pp</sub> = m × g × h = ${m} × 9,8 × ${h} = ${Ep} J. Électricité: ${Ep} × ${pd} = ${El} J. En kWh: ${El} / 3${NF}600${NF}000 = <b>${r} kWh</b>`,
  cadenas: [["thermique", "chimique → thermique → cinétique → électrique"], ["nucléaire", "nucléaire → thermique → cinétique → électrique"], ["hydroélectrique", "potentielle (eau de la retenue) → cinétique → électrique"], ["éolienne", "cinétique (du vent) → électrique"], ["solaire photovoltaïque", "lumineuse (la lumière) → électrique"]],
  cad_q: c => `Quelle chaîne de conversions d’énergie y a-t-il dans une centrale ${c}?`,
  cad_s: (c, g) => `Centrale ${c}: <b>${g}</b>. À chaque étape, une partie de l’énergie est perdue sous forme de chaleur.`,

  // ── banques ──
  cientifico: {
    q: x => `Qui ${x}?`,
    cats: ["Marie-Anne Paulze", "Marie Curie", "Lise Meitner", "Rosalind Franklin", "Dorothy Hodgkin", "Margarita Salas"],
    why: ["Elle a traduit, dessiné les appareils et noté les expériences de Lavoisier.", "Elle a découvert le polonium et le radium, et a reçu le prix Nobel de physique (1903) et celui de chimie (1911).", "Elle a expliqué avec Otto Frisch la fission nucléaire (1938–1939); le prix Nobel de 1944 a été attribué au seul Otto Hahn.", "Elle a obtenu aux rayons X, avec Raymond Gosling, la « photo 51 » de l’ADN.", "Elle a découvert aux rayons X la structure de la pénicilline, de la vitamine B12 et de l’insuline.", "Biochimiste espagnole (asturienne): elle a découvert l’ADN polymérase du virus phi29, qui sert à copier l’ADN."],
    items: [["a dessiné les appareils et noté les expériences de Lavoisier", 0], ["a traduit en français, pour Lavoisier, les travaux d’autres chimistes", 0],
      ["a découvert le polonium et le radium", 1], ["a reçu des prix Nobel dans deux sciences différentes", 1],
      ["a expliqué la fission nucléaire avec son neveu Otto Frisch", 2], ["n’a pas reçu le prix Nobel de chimie de 1944, attribué au seul Otto Hahn, son collègue", 2],
      ["a obtenu la « photo 51 », clé de la découverte de la double hélice de l’ADN", 3], ["a photographié l’ADN aux rayons X avec son étudiant Raymond Gosling", 3],
      ["a découvert aux rayons X la structure de la pénicilline", 4], ["a découvert la structure de la vitamine B12 puis, des années plus tard, celle de l’insuline", 4],
      ["a découvert l’ADN polymérase du virus phi29", 5], ["était une biochimiste espagnole dont la découverte sert aujourd’hui à copier l’ADN", 5]],
    find: null,
  },
  modelo: {
    q: x => `« ${cap(x)} ». À quel modèle de l’atome cela correspond-il?`,
    cats: ["Dalton", "Thomson", "Rutherford", "Bohr"],
    why: ["Des atomes indivisibles et identiques pour chaque élément.", "Une sphère positive avec des électrons incrustés.", "Un noyau petit, dense et positif; le reste presque vide.", "Des électrons sur des orbites d’énergie fixe."],
    items: [["l’atome est indivisible", 0], ["les atomes d’un même élément sont identiques", 0], ["l’atome est une sphère pleine, comme une boule de billard", 0], ["dans une réaction, les atomes ne font que se réarranger", 0],
      ["le modèle du pain aux raisins (plum-pudding)", 1], ["le premier modèle avec des électrons", 1], ["une sphère positive avec des électrons incrustés", 1], ["il est né de l’étude des rayons cathodiques", 1],
      ["il découvre le noyau grâce à une feuille d’or", 2], ["il a été le premier à dire que l’atome est presque vide", 2], ["certaines particules alpha rebondissaient sur la feuille d’or", 2], ["presque toute la masse est dans un noyau minuscule", 2],
      ["les électrons sont sur des niveaux d’énergie", 3], ["il explique les couleurs émises par les éléments", 3], ["sur son orbite, l’électron ne perd pas d’énergie", 3], ["en changeant de niveau, l’électron émet une lumière d’une couleur précise", 3]],
    find: ["Quelle phrase correspond au modèle de Dalton?", "Quelle phrase correspond au modèle de Thomson?", "Quelle phrase correspond au modèle de Rutherford?", "Quelle phrase correspond au modèle de Bohr?"],
  },
  radiacion: {
    q: x => `« ${cap(x)} ». De quel rayonnement s’agit-il?`,
    cats: ["Alpha", "Bêta", "Gamma"],
    why: ["Ce sont 2 protons et 2 neutrons: une feuille de papier les arrête.", "Ce sont des électrons rapides: une feuille d’aluminium les arrête.", "C’est une onde électromagnétique très pénétrante: il faut du plomb ou du béton."],
    items: [["une feuille de papier l’arrête", 0], ["sa charge est +2", 0], ["ce sont des noyaux d’hélium", 0], ["c’est le moins pénétrant", 0], ["en l’émettant, le noyau perd 2 protons et 2 neutrons", 0], ["entre deux plaques chargées, il est dévié vers la plaque négative", 0],
      ["il traverse le papier, mais une feuille d’aluminium l’arrête", 1], ["ce sont des électrons", 1], ["sa charge est −1", 1], ["en l’émettant, Z augmente de 1 et A ne change pas", 1], ["il est émis quand un neutron du noyau se transforme en proton", 1], ["entre deux plaques chargées, il est dévié vers la plaque positive", 1],
      ["il faut une épaisse couche de plomb pour l’arrêter", 2], ["il n’a ni charge ni masse", 2], ["c’est le plus pénétrant", 2], ["il est de la même famille que la lumière et les rayons X", 2], ["entre deux plaques chargées, il n’est pas dévié", 2]],
    find: ["Quelle phrase décrit le rayonnement alpha?", "Quelle phrase décrit le rayonnement bêta?", "Quelle phrase décrit le rayonnement gamma?"],
  },
  elemento: {
    q: x => `${cap(x)}: de quel type d’élément s’agit-il?`,
    cats: ["Métal", "Non-métal (hors gaz nobles)", "Gaz noble"],
    why: ["Brillant, conducteur, il a tendance à perdre des électrons.", "Mauvais conducteur, il a tendance à gagner des électrons.", "Groupe 18: couche externe complète, il ne réagit presque pas."],
    items: [["le sodium", 0], ["le fer", 0], ["le calcium", 0], ["l’aluminium", 0], ["le cuivre", 0], ["le potassium", 0], ["le magnésium", 0], ["l’argent", 0], ["l’or", 0], ["le plomb", 0], ["le zinc", 0], ["le lithium", 0],
      ["le mercure", 0, "C’est un métal, le seul liquide à température ambiante."],
      ["l’oxygène", 1], ["le chlore", 1], ["le soufre", 1], ["le carbone", 1], ["l’azote", 1], ["le phosphore", 1], ["le fluor", 1], ["l’iode", 1], ["le brome", 1],
      ["l’hydrogène", 1, "Il est dans le groupe 1, mais c’est un non-métal: un gaz formé de molécules H₂."],
      ["l’hélium", 2], ["le néon", 2], ["l’argon", 2], ["le krypton", 2], ["le xénon", 2]],
    find: ["Lequel de ces éléments est un métal?", "Lequel de ces éléments est un non-métal, mais pas un gaz noble?", "Lequel de ces éléments est un gaz noble?"],
  },
  enlace: {
    q: x => `${cap(x)}: quel type de liaison y trouve-t-on?`,
    cats: ["Ionique", "Covalente", "Métallique"],
    why: ["Un métal et un non-métal: le métal cède des électrons.", "Des non-métaux qui mettent en commun des électrons.", "Des cations métalliques dans une mer d’électrons."],
    items: [["le chlorure de sodium (NaCl)", 0], ["l’oxyde de calcium (CaO)", 0], ["le fluorure de potassium (KF)", 0], ["le chlorure de magnésium (MgCl₂)", 0], ["le bromure de potassium (KBr)", 0], ["une substance qui ne conduit le courant qu’une fois dissoute ou fondue", 0],
      ["un solide dur et cassant qui fond à 800 °C et conduit le courant une fois dissous dans l’eau", 0],
      ["l’eau (H₂O)", 1], ["le dioxyde de carbone (CO₂)", 1], ["le méthane (CH₄)", 1], ["le dioxygène (O₂)", 1], ["le diamant (C)", 1], ["l’ammoniac (NH₃)", 1], ["le dichlore (Cl₂)", 1], ["le diazote (N₂)", 1],
      ["le cuivre", 2], ["le fer", 2], ["l’or", 2], ["l’aluminium", 2], ["l’argent", 2], ["une substance solide qui conduit le courant et qui est ductile", 2]],
    find: ["Laquelle de ces substances présente une liaison ionique?", "Laquelle de ces substances présente une liaison covalente?", "Laquelle de ces substances présente une liaison métallique?"],
  },
  factor: {
    q: x => `${cap(x)}. Quel facteur cinétique intervient?`,
    cats: ["Température", "Concentration", "Surface de contact", "Catalyseur"],
    why: ["Plus la température est élevée, plus il y a de chocs efficaces.", "Plus il y a de particules par volume, plus il y a de chocs.", "Plus c’est divisé, plus la surface exposée est grande.", "Il abaisse l’énergie nécessaire sans être consommé."],
    items: [["garder le lait au réfrigérateur", 0], ["cuisiner à l’autocuiseur", 0, "Dans l’autocuiseur, l’eau bout vers 120 °C: la température est plus élevée et les aliments cuisent plus vite."], ["congeler le pain pour qu’il se conserve des semaines", 0],
      ["un comprimé effervescent se dissout plus vite dans l’eau chaude que dans l’eau froide", 0], ["les fruits mûrissent plus vite en été qu’en hiver", 0],
      ["souffler sur les braises pour raviver le feu", 1], ["une bûchette brûle mieux dans le dioxygène pur", 1], ["le vinaigre concentré attaque le calcaire plus vite que le vinaigre dilué", 1],
      ["un feu s’éteint si on le couvre d’une couverture", 1, "En le couvrant, il arrive moins de dioxygène: moins de concentration, moins de chocs, et la combustion s’arrête."],
      ["un comprimé effervescent écrasé réagit plus vite qu’un comprimé entier", 2], ["la sciure brûle plus vite qu’une bûche", 2], ["les pommes de terre coupées très finement frient plus vite", 2],
      ["pour allumer un feu de cheminée, on utilise du petit bois, pas des bûches entières", 2], ["le fer en poudre rouille plus vite qu’un clou", 2],
      ["les enzymes de la salive", 3], ["le pot catalytique d’une voiture", 3], ["la levure fait mousser l’eau oxygénée", 3], ["les enzymes de certaines lessives enlèvent les taches à l’eau froide", 3]],
    find: ["Laquelle de ces situations est un exemple de l’effet de la température?", "Laquelle de ces situations est un exemple de l’effet de la concentration?", "Laquelle de ces situations est un exemple de l’effet de la surface de contact?", "Laquelle de ces situations est un exemple de catalyseur?"],
  },
  ph: {
    q: x => `${cap(x)}: est-ce acide, neutre ou basique?`,
    cats: ["Acide", "Neutre", "Basique"],
    why: ["pH inférieur à 7.", "pH égal à 7.", "pH supérieur à 7."],
    items: [["le jus de citron", 0], ["le vinaigre", 0], ["le suc gastrique", 0], ["un soda au cola", 0], ["une solution de pH 3", 0], ["le café", 0], ["le yaourt", 0], ["la pluie acide", 0],
      ["l’eau pure", 1], ["une solution de pH 7", 1], ["l’eau distillée", 1], ["l’eau dans laquelle on a dissous du sel de cuisine", 1, "Le sel de cuisine provient d’un acide et d’une base qui se neutralisent: sa solution est neutre, de pH 7."],
      ["l’eau de Javel", 2], ["l’ammoniaque (produit ménager)", 2], ["le bicarbonate de soude dissous", 2], ["le savon", 2], ["une solution de pH 11", 2], ["le déboucheur", 2], ["le dentifrice", 2]],
    find: ["Laquelle de ces substances est acide?", "Laquelle de ces substances est neutre?", "Laquelle de ces substances est basique?"],
  },
  leynewton: {
    q: x => `${cap(x)}. Quelle loi de Newton l’explique le mieux?`,
    cats: ["Principe d’inertie (première loi)", "Deuxième loi de Newton (ΣF = m × a)", "Principe des actions réciproques (troisième loi)"],
    why: ["Si les forces se compensent, l’état de mouvement ne change pas.", "L’accélération est proportionnelle à la force et inversement proportionnelle à la masse.", "Les forces apparaissent par paires, de même valeur et de sens opposés."],
    items: [["quand le bus freine, les passagers continuent d’avancer", 0], ["un palet de hockey glisse sur la glace presque sans ralentir", 0], ["on peut retirer une nappe d’un coup sec sans faire tomber les assiettes", 0],
      ["quand on secoue un tapis, la poussière se détache", 0], ["quand la voiture démarre, ta tête reste en arrière contre l’appui-tête", 0], ["une sonde spatiale, loin de tout, continue d’avancer sans moteur", 0],
      ["un camion chargé accélère moins qu’à vide", 1], ["si tu pousses plus fort, le chariot accélère davantage", 1], ["une trottinette électrique accélère moins avec deux personnes qu’avec une seule", 1],
      ["avec le même coup de pied, un ballon normal part plus vite qu’un médecine-ball", 1], ["une voiture légère et très puissante accélère énormément", 1],
      ["une fusée s’élève en éjectant des gaz vers le bas", 2], ["quand on rame, l’eau pousse la barque vers l’avant", 2], ["quand on tire, le fusil recule", 2],
      ["quand on saute d’une barque sur la rive, la barque s’éloigne", 2], ["en nageant, tu pousses l’eau vers l’arrière et tu avances", 2], ["en marchant, tu pousses le sol vers l’arrière et le sol te pousse vers l’avant", 2]],
    find: ["Laquelle de ces situations s’explique par le principe d’inertie?", "Laquelle de ces situations s’explique par la deuxième loi de Newton (ΣF = m × a)?", "Laquelle de ces situations s’explique par le principe des actions réciproques?"],
  },
  induccion: {
    q: x => `${cap(x)}. Un courant apparaît-il dans la bobine?`,
    cats: ["Oui, un courant apparaît", "Non, aucun courant n’apparaît"],
    why: ["Le champ magnétique qui traverse la bobine varie: il y a induction.", "Le champ magnétique qui traverse la bobine ne varie pas: il n’y a pas d’induction."],
    items: [["tu approches un aimant d’une bobine", 0], ["tu retires un aimant d’une bobine", 0, "Le champ varie: il y a induction. Le courant circule dans le sens contraire de celui obtenu en l’introduisant."], ["tu déplaces la bobine vers un aimant immobile", 0],
      ["tu fais tourner une spire entre les pôles d’un aimant", 0], ["tu fais tourner la roue qui entraîne la dynamo d’un vélo", 0], ["tu branches une pile sur une autre bobine placée à côté", 0, "Au branchement, le champ de l’autre bobine passe de zéro à sa valeur: il varie, et il y a induction tant qu’il varie."],
      ["un aimant est immobile à l’intérieur d’une bobine", 1], ["la bobine et l’aimant se déplacent ensemble, à la même vitesse", 1, "Ils ne bougent pas l’un par rapport à l’autre: le champ qui traverse la bobine ne varie pas."],
      ["un courant continu constant circule dans la bobine voisine", 1], ["un aimant très puissant est immobile près de la bobine", 1], ["la bobine est immobile, loin de tout aimant", 1]],
    find: ["Dans laquelle de ces situations un courant apparaît-il dans la bobine?", "Dans laquelle de ces situations aucun courant n’apparaît-il dans la bobine?"],
  },
  motorgen: {
    q: x => `${cap(x)}: s’agit-il d’un moteur ou d’un générateur?`,
    cats: ["Moteur (électrique → mouvement)", "Générateur (mouvement → électrique)"],
    why: ["Il convertit l’énergie électrique en mouvement (Œrsted: le courant crée des forces magnétiques).", "Il convertit le mouvement en énergie électrique, par induction (Faraday)."],
    items: [["le ventilateur", 0], ["le mixeur", 0], ["la perceuse", 0], ["le lave-linge pendant l’essorage", 0], ["une voiture électrique qui accélère", 0], ["la brosse à dents électrique", 0], ["une trottinette électrique en marche", 0],
      ["la dynamo du vélo", 1], ["l’alternateur d’une centrale", 1], ["une éolienne", 1], ["une voiture électrique qui freine en rechargeant sa batterie", 1], ["une lampe à manivelle", 1], ["l’alternateur d’une voiture à essence", 1]],
    find: ["Lequel de ces appareils fonctionne comme un moteur?", "Lequel de ces appareils fonctionne comme un générateur?"],
  },
  central: {
    q: x => `${cap(x)}: de quelle centrale électrique s’agit-il?`,
    cats: ["Thermique au charbon ou au gaz", "Nucléaire", "Hydraulique", "Éolienne", "Solaire photovoltaïque"],
    why: ["Elle brûle un combustible pour produire de la vapeur.", "Elle utilise la fission de l’uranium pour produire de la vapeur.", "Elle utilise l’eau d’une retenue.", "Elle utilise le vent.", "Elle convertit directement la lumière en électricité."],
    items: [["elle brûle du gaz naturel", 0], ["elle a une grande cheminée et brûle du charbon", 0], ["elle chauffe de l’eau en brûlant un combustible fossile", 0],
      ["elle utilise de l’uranium", 1], ["elle a des tours aéroréfrigérantes et un réacteur", 1], ["elle casse des noyaux d’atomes pour chauffer de l’eau", 1], ["elle produit des déchets radioactifs", 1],
      ["elle a un barrage", 2], ["elle utilise une chute d’eau", 2], ["elle peut remonter de l’eau dans sa retenue par pompage pour stocker de l’énergie", 2],
      ["ses pales tournent avec le vent", 3], ["on l’installe sur les hauteurs et en mer, là où le vent souffle fort", 3],
      ["elle n’a pas de turbine: des panneaux au soleil", 4], ["elle convertit la lumière en électricité sans pièces qui tournent", 4], ["elle ne produit plus rien la nuit", 4]],
    find: ["Quelle caractéristique est celle d’une centrale thermique au charbon ou au gaz?", "Quelle caractéristique est celle d’une centrale nucléaire?", "Quelle caractéristique est celle d’une centrale hydraulique?", "Quelle caractéristique est celle d’un parc éolien?", "Quelle caractéristique est celle d’une centrale solaire photovoltaïque?"],
  },
  renovable: {
    q: x => `${cap(x)}: est-ce une source d’énergie renouvelable ou non renouvelable?`,
    cats: ["Renouvelable", "Non renouvelable"],
    why: ["Cette source ne s’épuise pas: elle se renouvelle naturellement.", "Cette source s’épuise: il y en a une quantité limitée sur la Terre."],
    items: [["le vent", 0], ["le soleil", 0], ["l’eau d’une rivière", 0], ["la biomasse (bois, résidus de récolte)", 0], ["la chaleur de l’intérieur de la Terre (géothermie)", 0], ["les vagues", 0],
      ["le charbon", 1], ["le pétrole", 1], ["le gaz naturel", 1], ["l’uranium", 1]],
    find: ["Laquelle de ces sources est renouvelable?", "Laquelle de ces sources est non renouvelable?"],
  },
};
// solution des banques (WA.BANK, crochet de gen/_common.js) : « Le sodium : <b>Métal</b>. … »
for (const k of ["cientifico", "modelo", "radiacion", "elemento", "enlace", "factor", "ph", "leynewton", "induccion", "motorgen", "central", "renovable"])
  T[k].sol = (x, c, w) => `${x}: <b>${c}</b>. ${w}`;
// « Qui a découvert… ? » : la réponse se lit comme une phrase, « <b>Marie Curie</b> a découvert… »
T.cientifico.sol = (x, c, w) => `<b>${c}</b> ${x.charAt(0).toLowerCase() + x.slice(1)}. ${w}`;

// ── Mise en forme de tout ce qui sort de ces textes, hors balises HTML (sauf <b>) ──
// Entiers de 4 chiffres et plus → 1 000 (pas les années : « en 1960 », « (1903) », « 1938–1939 », « de 1944 ») ;
// espace insécable entre un nombre et son unité ; « × » à la place du « · » espacé du code (2 · 16) ; espace fine
// insécable avant ; : ? ! et % collés ; insécable dans « ». En 2de et après : unités avec exposants.
const UNITS = "(?:[kMGmµnc]?(?:m|g|L|s|W|J|N|Pa|V|A|C|o)|kWh|h|min|hPa|atm|mmHg|Ω|°C|K|u|ppm|€|mol)(?![\\wÀ-ÿ’'])";
const UNIT = new RegExp("([\\dπ²³⁰¹⁴⁵⁶⁷⁸⁹](?:</?b>)?) (?=" + UNITS + ")", "g");
const QTE = new RegExp("^(?:</b>)?[ \\u00A0\\u202F](?:</?b>)?(?:" + UNITS + "|ans\\b|jours\\b|années\\b)");
const g4 = s => s.replace(/(?<![\d,.]|[,.]<b>)\d{4,}(?!\d)/g, (n, i, str) =>
  +n >= 1000 && +n < 2100 && /(?:\ben |\(|–|\bde )$/.test(str.slice(Math.max(0, i - 3), i)) && !QTE.test(str.slice(i + n.length)) ? n : window.WA.H.n(+n));
const lyc = s => s.replace(/(?<![\wµ])m\/s²/g, "m·s⁻²").replace(/(?<![\wµ])m\/s(?![²\w])/g, "m·s⁻¹").replace(/N\/kg/g, "N·kg⁻¹").replace(/J\/\(kg·°C\)/g, "J·kg⁻¹·°C⁻¹");
const typo = s => g4(s).replace(UNIT, "$1" + NB).replace(/ · /g, " × ")
  .replace(/(?<=\S)(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, NF + ";")
  .replace(/(?<=\S)([:?!])(?=[\s<)]|$)/g, NF + "$1")
  .replace(/(\d)[   ]?%/g, "$1" + NF + "%")
  .replace(/«[   ]?/g, "«" + NB).replace(/[   ]?»/g, NB + "»");
const fx = s => {
  if (Array.isArray(s)) return s.map(fx);
  if (typeof s !== "string") return s;
  s = s.replace(new RegExp("(</su[pb]>) (?=" + UNITS + ")", "g"), "$1" + NB).replace(/(<\/(?:sup|sub)>)([;:?])(?=[\s<]|$)/g, "$1" + NF + "$2")
    .split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : typo(p)).join("");
  return LYC() ? lyc(s) : s;
};
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
