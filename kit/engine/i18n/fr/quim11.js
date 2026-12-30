/* WikiAula — textes et banques de gen/quim11.js (Chimie, 1re), en français de France.
   Traduit par le GF de Chimie 1re (2026-12-12). Lycée : consignes à l’infinitif (« Écrire la formule… », « Ajuster… »),
   questions directes sans « tu » (« Quelle est… ? », « Combien d’électrons célibataires… possède-t-il ? »), « on » dans
   les solutions. Notations des manuels de lycée (glossaire de sciences, tableau L5) : unités avec exposants (g·mol⁻¹,
   mol·L⁻¹, g·L⁻¹, g·mL⁻¹, mol·kg⁻¹, kJ·mol⁻¹, °C·kg·mol⁻¹, atm·L·mol⁻¹·K⁻¹), C (concentration en quantité de matière,
   C₁V₁ = C₂V₂), p (pression, V = nRT/p), ρ (masse volumique d’un gaz, M = ρRT/p), b (molalité), K_cr et K_éb
   (constantes cryoscopique et ébullioscopique), Π (pression osmotique), η (rendement), l, mₗ, mₛ (nombres quantiques),
   CNTP, règle de Klechkowski, schéma de Lewis, doublets liants et non liants, ion hydroxyde HO⁻. Nomenclature : Stock
   pour les composés ioniques (un seul nom), préfixes pour les composés de deux non-métaux, noms traditionnels des
   oxoacides (-eux/-ique, -ite/-ate), IUPAC française en chimie organique (but-1-ène, propan-2-ol, acide éthanoïque,
   éthanoate d’éthyle).
   Typographie : l’enveloppement final met l’espace fine insécable avant ; : ! ? et %, l’espace insécable dans « »
   et entre un nombre et son unité, groupe les entiers de 4 chiffres et plus (1 000) et remplace par « × » le « · »
   espacé. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.quim11 = G.quim11 || {};
const NB = " ", NF = " ";        // insécable, fine insécable
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pl = (n, a, b) => (Math.abs(n) < 2 ? a : b);
// élision : d’hydrogène, l’oxygène, de l’hydroxyde
const VOW = /^[aeiouyàâéèêëîïôûüœh]/i;
const de = x => (VOW.test(x) ? "d’" : "de ") + x;
const le = x => (VOW.test(x) ? "l’" : "le ") + x;
const duL = x => (VOW.test(x) ? "de l’" : "du ") + x;
const ord = n => n === 1 ? "1<sup>re</sup>" : n + "<sup>e</sup>";   // la 1re, la 2e (énergie d’ionisation)
const R082 = "R = 0,082 atm·L·mol⁻¹·K⁻¹";
const T = {
  familia: {
    q: x => `${cap(x)}: à quelle famille du tableau périodique appartient-il?`,
    cats: ["Métaux alcalins (groupe 1)", "Métaux alcalino-terreux (groupe 2)", "Métaux de transition", "Halogènes (groupe 17)", "Gaz nobles (groupe 18)", "Chalcogènes (groupe 16)"],
    why: ["Un électron de valence: métaux très réactifs.", "Deux électrons de valence.", "Bloc d: groupes 3 à 12.", "Sept électrons de valence: non-métaux très réactifs.", "Couche de valence complète: presque inertes.", "Six électrons de valence."],
    items: [["le sodium", 0], ["le potassium", 0], ["le lithium", 0], ["le magnésium", 1], ["le calcium", 1], ["le baryum", 1], ["le fer", 2], ["le cuivre", 2], ["le zinc", 2], ["l’or", 2],
      ["le chlore", 3], ["le fluor", 3], ["l’iode", 3], ["le brome", 3], ["le néon", 4], ["l’argon", 4], ["l’hélium", 4], ["l’oxygène", 5], ["le soufre", 5], ["le sélénium", 5],
      ["le rubidium", 0], ["le strontium", 1], ["l’argent", 2], ["le krypton", 4], ["le tellure", 5]],
    find: null,
  },
  geometria: {
    // les ions sont nommés comme ions ; chaque espèce suit les étapes de la leçon : schéma de Lewis → groupes d’électrons de l’atome central → forme des atomes
    q: x => /^l’ion /.test(x) ? `Quelle est la géométrie de ${x}?` : `Quelle est la géométrie de la molécule ${x}?`,
    cats: ["Linéaire", "Triangulaire plane", "Tétraédrique", "Pyramidale", "Coudée"],
    why: ["2 groupes d’électrons autour de l’atome central et aucun doublet non liant.", "3 groupes d’électrons autour de l’atome central et aucun doublet non liant.", "4 liaisons autour de l’atome central et aucun doublet non liant.",
      "3 liaisons et 1 doublet non liant autour de l’atome central.", "2 liaisons et 2 doublets non liants autour de l’atome central."],
    items: [["CO₂", 0, "C central avec deux doubles liaisons C=O et aucun doublet non liant: 2 groupes (chaque double liaison compte pour un) → linéaire, 180°."],
      ["BeCl₂", 0, "Be central avec deux liaisons Be–Cl et aucun doublet non liant (Be n’a que 4 électrons autour de lui, une exception à l’octet): 2 groupes → linéaire."],
      ["HCN", 0, "C central avec une liaison C–H et une triple liaison C≡N, sans doublet non liant: 2 groupes → linéaire."],
      ["BF₃", 1, "B central avec trois liaisons B–F et aucun doublet non liant (B n’a que 6 électrons autour de lui): 3 groupes → triangulaire plane, 120°."],
      ["HCHO (méthanal)", 1, "C central avec deux liaisons C–H et une double liaison C=O, sans doublet non liant: 3 groupes (la double liaison compte pour un) → triangulaire plane."],
      ["BCl₃", 1, "B central avec trois liaisons B–Cl et aucun doublet non liant: 3 groupes → triangulaire plane, 120°."],
      ["CH₄", 2, "C central avec quatre liaisons C–H et aucun doublet non liant: 4 groupes → tétraédrique, 109,5°."],
      ["CCl₄", 2, "C central avec quatre liaisons C–Cl et aucun doublet non liant: 4 groupes → tétraédrique."],
      ["l’ion NH₄⁺", 2, "Électrons: 5 + 4 × 1 − 1 = 8 (on en retire un pour la charge +). N central avec quatre liaisons N–H, qui utilisent les 8: aucun doublet non liant → 4 groupes → tétraédrique."],
      ["SiH₄", 2, "Si central avec quatre liaisons Si–H et aucun doublet non liant: 4 groupes → tétraédrique."],
      ["NH₃", 3, "N central avec trois liaisons N–H et 1 doublet non liant: 4 groupes en tétraèdre; les atomes forment une pyramide avec N au sommet → pyramidale, 107°."],
      ["PCl₃", 3, "P central avec trois liaisons P–Cl et 1 doublet non liant: 4 groupes; les atomes forment une pyramide → pyramidale."],
      ["l’ion H₃O⁺", 3, "Électrons: 3 × 1 + 6 − 1 = 8. O central avec trois liaisons O–H et 1 doublet non liant: 4 groupes; les atomes forment une pyramide → pyramidale."],
      ["H₂O", 4, "O central avec deux liaisons O–H et 2 doublets non liants: 4 groupes en tétraèdre, mais les trois atomes forment un V → coudée, 104,5°."],
      ["H₂S", 4, "S central avec deux liaisons S–H et 2 doublets non liants: 4 groupes; les atomes forment un V → coudée."],
      ["OF₂", 4, "O central avec deux liaisons O–F et 2 doublets non liants: 4 groupes; les atomes forment un V → coudée."]],
    find: null,
  },
  sustancia: {
    q: x => `${cap(x)}: de quel type de substance s’agit-il?`,
    cats: ["Ionique", "Moléculaire (covalente)", "Covalente en réseau", "Métallique"],
    why: ["Réseau d’ions: dure, cassante, conduit à l’état fondu ou en solution.", "Molécules unies par de faibles interactions intermoléculaires.", "Réseau géant de liaisons covalentes: très dure et de température de fusion très élevée.", "Cations baignant dans une « mer » d’électrons: conduit, ductile."],
    // les substances que la leçon ne nomme pas ont leur indice ; plus de poids aux énoncés avec des propriétés
    items: [["le bromure de potassium", 0], ["l’oxyde de calcium", 0], ["un solide qui fond à 800 °C et ne conduit qu’à l’état fondu", 0], ["le sulfate de cuivre(II) (CuSO₄, un sel formé d’ions Cu²⁺ et SO₄²⁻)", 0],
      ["un solide cassant qui se dissout dans l’eau; la solution conduit l’électricité", 0],
      ["le dioxyde de carbone", 1], ["le glucose", 1], ["le diiode (I₂)", 1], ["l’ammoniac", 1], ["une substance qui fond à −50 °C et ne conduit pas", 1],
      ["un liquide qui bout à 78 °C et ne conduit pas", 1], ["un gaz formé de molécules de deux atomes", 1],
      ["le diamant", 2], ["le quartz (SiO₂)", 2], ["le carbure de silicium (SiC, l’abrasif du papier de verre, très dur)", 2], ["un solide qui fond à 3500 °C et ne conduit pas", 2],
      ["un solide très dur qui fond vers 1700 °C et ne conduit pas, même fondu", 2],
      ["l’aluminium", 3], ["le bronze (un alliage de cuivre et d’étain)", 3], ["un solide brillant qui conduit et qu’on peut étirer en fils", 3], ["un solide qui conduit sans fondre et qu’on peut laminer en feuilles", 3]],
    find: null,
  },
  tiporeac: {
    q: x => `${x}: de quel type de réaction s’agit-il?`,
    cats: ["Synthèse", "Décomposition", "Déplacement (substitution)", "Précipitation (double décomposition avec formation d’un solide)", "Combustion", "Neutralisation (acide-base)"],
    why: ["Deux substances en forment une seule.", "Une substance se décompose en plusieurs.", "Un élément en déplace un autre d’un composé.", "Deux solutions échangent des ions et il se forme un solide insoluble (un précipité).", "Un combustible réagit avec O₂.",
      "Acide + base → sel + eau. (D’après son schéma, c’est aussi une double décomposition, mais ce qui la caractérise, c’est la formation d’eau, sans précipité.)"],
    items: [["2 Na + Cl₂ → 2 NaCl", 0], ["N₂ + 3 H₂ → 2 NH₃", 0], ["CaO + H₂O → Ca(OH)₂", 0], ["CaCO₃ → CaO + CO₂", 1], ["2 H₂O₂ → 2 H₂O + O₂", 1], ["2 KClO₃ → 2 KCl + 3 O₂", 1],
      ["Zn + 2 HCl → ZnCl₂ + H₂", 2], ["Fe + CuSO₄ → FeSO₄ + Cu", 2], ["AgNO₃ + KCl → AgCl + KNO₃", 3], ["Pb(NO₃)₂ + 2 KI → PbI₂ + 2 KNO₃", 3],
      ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", 4], ["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", 4], ["HCl + NaOH → NaCl + H₂O", 5], ["H₂SO₄ + 2 KOH → K₂SO₄ + 2 H₂O", 5]],
    find: null,
  },
  isomero: {
    q: x => `${x}: quel type d’isomérie présentent-ils?`,
    cats: ["De chaîne", "De position", "De fonction"],
    why: ["Squelettes carbonés différents.", "Le même groupe à une position différente.", "Groupes caractéristiques différents."],
    items: [["Butane et méthylpropane", 0], ["Pentane et 2,2-diméthylpropane", 0], ["Hexane et 2-méthylpentane", 0],
      ["Propan-1-ol et propan-2-ol", 1], ["But-1-ène et but-2-ène", 1], ["Pentan-2-one et pentan-3-one", 1],
      ["Éthanol et méthoxyméthane (oxyde de diméthyle)", 2], ["Propanal et propanone", 2], ["Acide propanoïque et éthanoate de méthyle", 2]],
    find: null,
  },
  // compter les isomères avec la méthode de la leçon (raccourcir peu à peu la chaîne)
  is_cnt: [["Combien d’isomères de chaîne le butane (C₄H₁₀) possède-t-il, en le comptant lui-même?", 2, "butane et méthylpropane."],
    ["Combien d’isomères de chaîne le pentane (C₅H₁₂) possède-t-il, en le comptant lui-même?", 3, "chaîne de 5, pentane; de 4 avec un méthyle, 2-méthylbutane; de 3 avec deux méthyles, 2,2-diméthylpropane."],
    ["Combien d’isomères de chaîne l’hexane (C₆H₁₄) possède-t-il, en le comptant lui-même?", 5, "chaîne de 6, hexane; de 5 avec un méthyle, 2-méthylpentane et 3-méthylpentane; de 4 avec deux méthyles, 2,2-diméthylbutane et 2,3-diméthylbutane."],
    ["Combien d’alcools à chaîne linéaire (sans ramification) ont pour formule brute C₅H₁₂O?", 3, "pentan-1-ol, pentan-2-ol et pentan-3-ol (le groupe –OH sur le C4, c’est celui du C2 compté depuis l’autre extrémité). Ce sont des isomères de position."],
    ["Combien d’alcools à chaîne linéaire (sans ramification) ont pour formule brute C₄H₁₀O?", 2, "butan-1-ol et butan-2-ol (le groupe –OH sur le C3, c’est celui du C2 compté depuis l’autre extrémité). Ce sont des isomères de position."],
    ["Combien d’alcènes à chaîne linéaire (sans ramification) ont pour formule brute C₅H₁₀? (Sans compter la stéréoisomérie, étudiée en Terminale.)", 2, "pent-1-ène et pent-2-ène (la double liaison en C3, c’est celle du C2 comptée depuis l’autre extrémité)."]],
  is_q: q => q,
  is_s: (k, list) => `<b>${k}</b>: ${list}`,
  co_q: n => `Quelle est la configuration électronique ${duL(n)}?`,
  co_left: n => `il en reste ${n}`,
  co_s: (c, steps, sum, Z) => `On suit les diagonales de la règle de Klechkowski en retirant à chaque fois les électrons placés: ${steps}. Vérification: ${sum} = ${Z}. <b>${c}</b>`,
  co_q2: (n, Z) => `Combien d’électrons célibataires l’atome ${de(n)} (Z = ${Z}) possède-t-il dans son état fondamental?`,
  co_s2: (c, r, last, box) => `${c}. Cases quantiques de la dernière sous-couche, ${last}: ${box} (une flèche par électron; d’abord une dans chaque case, règle de Hund): <b>${r}</b> ${pl(r, "électron célibataire", "électrons célibataires")}.`,
  // le code écrit le jeu avec des virgules (« 2, 1, 0, +½ ») : en français, des points-virgules
  co_q3: q => `Le jeu de nombres quantiques (n; l; mₗ; mₛ) = (${String(q).split(", ").join("; ")}) est-il possible?`,
  co_o: ["Oui", "Non"],
  co_s3: (ok, why) => ok ? `<b>Oui</b>: ${why}` : `<b>Non</b>: ${why}`,
  pe_q: (prop, a, b) => `Lequel a ${prop}: ${le(a)} ou ${le(b)}?`,
  pe_s: (w, why) => `<b>${w}</b>. ${why}`,
  pe_per: (p, right) => `Les deux sont dans la période ${p}; ${le(right.toLowerCase())} est plus à droite.`,
  pe_gru: (up) => `Les deux sont dans la même colonne (groupe); ${le(up.toLowerCase())} est plus haut.`,
  // les trois propriétés, dans cet ordre (le générateur les choisit par leur numéro)
  pe_prop: ["le plus grand rayon atomique", "la plus grande énergie d’ionisation", "la plus grande électronégativité"],
  pe_why: ["Le rayon augmente en descendant dans une colonne (plus de couches) et de droite à gauche dans une période (charge nucléaire effective plus faible).", "L’énergie d’ionisation augmente en remontant une colonne et de gauche à droite dans une période: charge nucléaire effective plus grande et électrons plus proches du noyau.", "L’électronégativité augmente en remontant une colonne et de gauche à droite dans une période."],
  // exceptions de l’énergie d’ionisation (paires de symboles par ordre alphabétique) : vrai gagnant et explication
  pe_anom: {
    "Al|Mg": ["Mg", "C’est une exception: l’électron que perd l’aluminium est un électron 3p, d’énergie plus élevée et écranté par les électrons 3s (Mg 738 > Al 578 kJ·mol⁻¹)."],
    "N|O": ["N", "C’est une exception: dans l’oxygène, le quatrième électron 2p partage une orbitale avec un autre électron, et la répulsion le rend plus facile à arracher (N 1402 > O 1314 kJ·mol⁻¹)."],
    "P|S": ["P", "C’est une exception, comme celle de N et de O: le soufre (3p⁴) a un électron p apparié, plus facile à arracher (P 1012 > S 1000 kJ·mol⁻¹)."],
  },
  // le code écrit les énergies séparées par des virgules : en français, des points-virgules
  pe_q2: (ei) => `Un élément a pour énergies d’ionisation successives (kJ·mol⁻¹): ${String(ei).split(", ").join("; ")}. Combien d’électrons de valence possède-t-il?`,
  pe_s2: (k, a, b) => `Le grand saut se situe entre la ${ord(k)} énergie d’ionisation (${a}) et la ${ord(k + 1)} (${b}): à partir de là, on arrache des électrons d’une couche interne. L’élément possède <b>${k}</b> ${pl(k, "électron", "électrons")} de valence.`,
  io_q: (c, a) => `Quelle est la formule du composé ionique formé par ${le(c)} et ${le(a)}?`,
  io_w: (c, a) => `Écrire la formule du composé ionique formé par ${le(c)} et ${le(a)} (indices en chiffres normaux: par exemple, Fe2O3).`,
  io_s: (c, gc, ic, a, ga, ia, nc, na, tot, f, unsimp) => `${cap(le(c))} (groupe ${gc}) donne l’ion ${ic}; ${le(a)} (groupe ${ga}) donne l’ion ${ia}. Pour que la charge totale soit nulle, il faut ${nc} ${ic} et ${na} ${ia} (+${tot} et −${tot}): <b>${f}</b>`
    + (unsimp ? ` (en croisant les charges, on obtient ${unsimp}, que l’on simplifie).` : "."),
  io_q2: (a, b) => `Lequel a la plus grande énergie réticulaire (en valeur absolue): ${a} ou ${b}?`,
  io_s2: (w, why) => `<b>${w}</b>: ${why}`,
  fo_q: n => `Quelle est la formule ${duL(n)}?`, fo_q2: f => `Quel est le nom de ${f}?`,
  fo_w: n => `Écrire la formule ${duL(n)}. (Indices en chiffres normaux: Mn2O3; avec les parenthèses nécessaires: Zn(OH)2.)`,
  fo_s: (f, n, why) => `<b>${f}</b>: <b>${n}</b>. ${why}`,
  // [formule, nom, raisonnement, formules presque justes, noms presque justes]
  // Stock pour les composés ioniques (un seul nom) ; préfixes pour les composés de deux non-métaux
  bin: [["CaO", "oxyde de calcium", "Ca +2 et O −2: un pour un. Le calcium n’a que le nombre d’oxydation +2: pas de chiffre romain.", ["CaO2", "Ca2O", "Ca2O2"], ["dioxyde de calcium", "oxyde de dicalcium", "peroxyde de calcium"]],
    ["Fe2O3", "oxyde de fer(III)", "O −2: 2x + 3 × (−2) = 0, donc x = +3: fer(III).", ["FeO", "Fe3O2", "FeO3"], ["oxyde de fer(II)", "trioxyde de fer", "oxyde de trifer"]],
    ["FeO", "oxyde de fer(II)", "O −2: x − 2 = 0, donc x = +2: fer(II).", ["Fe2O3", "Fe2O", "FeO2"], ["oxyde de fer(III)", "dioxyde de fer", "oxyde de fer(I)"]],
    ["Cu2O", "oxyde de cuivre(I)", "O −2: 2x − 2 = 0, donc x = +1: cuivre(I).", ["CuO", "CuO2", "Cu2O2"], ["oxyde de cuivre(II)", "dioxyde de cuivre", "peroxyde de cuivre"]],
    ["CO2", "dioxyde de carbone", "C +4 et O −2: un C pour deux O. Deux non-métaux, donc des préfixes: di-oxyde.", ["CO", "C2O", "CO4"], ["monoxyde de carbone", "dioxyde de dicarbone", "oxyde de carbone(II)"]],
    ["CO", "monoxyde de carbone", "C +2 et O −2: un pour un → mon-oxyde.", ["CO2", "C2O", "CO3"], ["dioxyde de carbone", "oxyde de carbone(IV)", "carbure d’oxygène"]],
    ["SO3", "trioxyde de soufre", "O −2: x + 3 × (−2) = 0, donc S +6; un S et trois O → tri-oxyde.", ["SO2", "S3O", "S2O3"], ["dioxyde de soufre", "oxyde de soufre(III)", "trisulfure d’oxygène"]],
    ["N2O5", "pentaoxyde de diazote", "O −2: 2x + 5 × (−2) = 0, donc N +5; deux N et cinq O → penta-oxyde de di-azote.", ["NO5", "N5O2", "N2O3"], ["trioxyde de diazote", "pentaoxyde d’azote", "dioxyde de pentaazote"]],
    ["Cl2O7", "heptaoxyde de dichlore", "O −2: 2x + 7 × (−2) = 0, donc Cl +7. Dans ce cours, avec le chlore, O s’écrit après (il ne s’écrit avant qu’avec le fluor).", ["ClO7", "Cl7O2", "Cl2O5"], ["heptachlorure de dioxygène", "pentaoxyde de dichlore", "heptaoxyde de chlore"]],
    ["PbO2", "oxyde de plomb(IV)", "O −2: x + 2 × (−2) = 0, donc Pb +4. Ce n’est pas un peroxyde: chaque O est à −2.", ["PbO", "Pb2O", "Pb2O4"], ["oxyde de plomb(II)", "peroxyde de plomb", "dioxyde de diplomb"]],
    ["H2O2", "peroxyde d’hydrogène", "Peroxyde: le groupe O₂²⁻ reste entier (chaque O, −1) et ne se simplifie pas; deux H⁺ le compensent.", ["HO", "H2O", "HO2"], ["dioxyde d’hydrogène", "oxyde d’hydrogène", "hydroxyde d’hydrogène"]],
    ["Na2O2", "peroxyde de sodium", "Peroxyde O₂²⁻ (−2 au total) et Na +1: deux Na. Le groupe O₂ ne se simplifie pas.", ["NaO", "Na2O", "NaO2"], ["oxyde de sodium", "dioxyde de sodium", "hydroxyde de sodium"]],
    ["NaH", "hydrure de sodium", "Avec un métal, H est à −1 (hydrure) et s’écrit après; Na +1: un pour un.", ["NaH2", "Na2H", "HNa"], ["hydroxyde de sodium", "dihydrure de sodium", "sodiure d’hydrogène"]],
    ["CaH2", "hydrure de calcium", "Avec un métal, H est à −1; Ca +2: deux H pour un Ca.", ["CaH", "Ca2H", "H2Ca"], ["hydroxyde de calcium", "hydrure de dicalcium", "calciure d’hydrogène"]],
    ["Cl2O", "oxyde de dichlore", "Dans ce cours, avec le chlore, O s’écrit après (il ne s’écrit avant qu’avec le fluor): Cl +1 et O −2 → deux Cl et un O.", ["Cl2O2", "ClO", "ClO2"], ["dioxyde de dichlore", "dioxyde de chlore", "monoxyde de chlore"]],
    ["HCl", "chlorure d’hydrogène", "H +1 et Cl −1: un pour un; Cl, plus électronégatif, s’écrit après, avec la terminaison -ure (dissous dans l’eau, c’est l’acide chlorhydrique).", ["H2Cl", "HCl2", "ClH"], ["hydrure de chlore", "chlorate d’hydrogène", "dichlorure d’hydrogène"]],
    ["H2S", "sulfure d’hydrogène", "H +1 et S −2: deux H pour un S; S s’écrit après, avec -ure.", ["HS", "HS2", "SH2"], ["hydrure de soufre", "sulfate d’hydrogène", "sulfite d’hydrogène"]],
    ["NaCl", "chlorure de sodium", "Na +1 et Cl −1: un pour un; le non-métal s’écrit après, avec -ure.", ["NaCl2", "Na2Cl", "ClNa"], ["chlorate de sodium", "chlorure de disodium", "sodiure de chlore"]],
    ["FeCl3", "chlorure de fer(III)", "Cl −1: x + 3 × (−1) = 0, donc Fe +3: fer(III).", ["FeCl2", "Fe3Cl", "FeCl"], ["chlorure de fer(II)", "chlorure de trifer", "chlorate de fer(III)"]],
    ["Al2S3", "sulfure d’aluminium", "Al +3 et S −2: on croise → Al₂S₃ (2 × 3 = 6 et 3 × 2 = 6). L’aluminium n’a que +3: pas de chiffre romain.", ["Al3S2", "AlS", "Al2S"], ["trisulfure d’aluminium", "sulfure de dialuminium", "sulfite d’aluminium"]],
    ["CaF2", "fluorure de calcium", "Ca +2 et F −1: deux F pour un Ca.", ["CaF", "Ca2F", "F2Ca"], ["fluorure de dicalcium", "difluorure de dicalcium", "calciure de fluor"]],
    ["KBr", "bromure de potassium", "K +1 et Br −1: un pour un.", ["KBr2", "K2Br", "BrK"], ["bromate de potassium", "dibromure de potassium", "potassiure de brome"]],
    ["CCl4", "tétrachlorure de carbone", "Cl −1: x + 4 × (−1) = 0, donc C +4; un C et quatre Cl → tétra-chlorure.", ["CCl2", "C4Cl", "CCl3"], ["trichlorure de carbone", "tétracarbure de chlore", "chlorure de tétracarbone"]],
    ["PCl5", "pentachlorure de phosphore", "Cl −1: x + 5 × (−1) = 0, donc P +5; un P et cinq Cl → penta-chlorure.", ["PCl3", "P5Cl", "P2Cl5"], ["trichlorure de phosphore", "pentaphosphure de chlore", "chlorure de pentaphosphore"]],
    ["CuCl2", "chlorure de cuivre(II)", "Cl −1: x + 2 × (−1) = 0, donc Cu +2: cuivre(II).", ["CuCl", "Cu2Cl", "CuCl3"], ["chlorure de cuivre(I)", "chlorure de dicuivre", "chlorate de cuivre(II)"]],
    ["Cr2O3", "oxyde de chrome(III)", "O −2: 2x + 3 × (−2) = 0, donc Cr +3.", ["CrO3", "Cr3O2", "CrO"], ["oxyde de chrome(VI)", "trioxyde de chrome", "oxyde de chrome(II)"]],
    ["Mg3N2", "nitrure de magnésium", "Mg +2 et N −3 (groupe 15): on croise → Mg₃N₂ (3 × 2 = 6 et 2 × 3 = 6).", ["Mg2N3", "MgN", "Mg3N"], ["nitrate de magnésium", "trinitrure de magnésium", "nitrure de trimagnésium"]],
    ["PH3", "phosphane", "Hydrure d’un non-métal du groupe 15 dont le nom est accepté par l’IUPAC (autrefois « phosphine »), comme NH₃, l’ammoniac.", ["PH", "PH5", "P3H"], ["pentahydrure de phosphore", "phosphate d’hydrogène", "hydroxyde de phosphore"]],
    ["O3", "trioxygène (ozone)", "Corps simple: trois atomes d’oxygène dans chaque molécule → tri-oxygène.", ["O2", "O", "O6"], ["dioxygène", "trioxyde", "oxygène(III)"]],
    ["P4", "tétraphosphore", "Corps simple: molécules de quatre atomes de phosphore → tétra-phosphore.", ["P", "P2", "P5"], ["diphosphore", "phosphore(IV)", "tétraphosphure"]]],
  ter: [["NaOH", "hydroxyde de sodium", "Na +1 et l’ion hydroxyde HO⁻ (−1): un pour un.", ["Na(OH)2", "Na2OH", "NaH"], ["hydrure de sodium", "oxyde de sodium", "dihydroxyde de sodium"]],
    ["Ca(OH)2", "hydroxyde de calcium", "Ca +2: il faut deux HO⁻, entre parenthèses → Ca(OH)₂ (et non CaOH₂).", ["CaOH", "CaOH2", "Ca2OH"], ["hydrure de calcium", "oxyde de calcium", "dihydroxyde de dicalcium"]],
    ["Fe(OH)3", "hydroxyde de fer(III)", "Trois HO⁻ (−3 au total) compensent un Fe +3: fer(III).", ["FeOH3", "Fe3OH", "Fe(OH)2"], ["hydroxyde de fer(II)", "hydroxyde de trifer", "oxyde de fer(III)"]],
    ["Al(OH)3", "hydroxyde d’aluminium", "Al +3: trois HO⁻ entre parenthèses; l’aluminium n’a que +3, pas de chiffre romain.", ["AlOH", "Al(OH)2", "Al3OH"], ["oxyde d’aluminium", "hydrure d’aluminium", "hydroxyde de trialuminium"]],
    ["H2SO4", "acide sulfurique", "-ique: le nombre d’oxydation le plus élevé de S, +6 (pair → 2 H); O = (2 + 6)/2 = 4.", ["H2SO3", "HSO4", "H2S"], ["acide sulfureux", "acide hyposulfureux", "acide sulfhydrique"]],
    ["H2SO3", "acide sulfureux", "-eux: S à +4 (pair → 2 H); O = (2 + 4)/2 = 3.", ["H2SO4", "HSO3", "H2S"], ["acide sulfurique", "acide hyposulfureux", "acide sulfhydrique"]],
    ["HNO3", "acide nitrique", "-ique: N +5 (impair → 1 H); O = (1 + 5)/2 = 3.", ["HNO2", "H2NO3", "HNO"], ["acide nitreux", "acide hyponitreux", "nitrure d’hydrogène"]],
    ["HNO2", "acide nitreux", "-eux: N +3 (impair → 1 H); O = (1 + 3)/2 = 2.", ["HNO3", "H2NO2", "HNO"], ["acide nitrique", "acide hyponitreux", "nitrure d’hydrogène"]],
    ["HClO", "acide hypochloreux", "hypo…eux: le plus petit nombre d’oxydation positif de Cl, +1 (impair → 1 H); O = (1 + 1)/2 = 1.", ["HClO2", "HClO3", "HClO4"], ["acide chloreux", "acide chlorique", "acide perchlorique"]],
    ["HClO3", "acide chlorique", "-ique: Cl +5 (impair → 1 H); O = (1 + 5)/2 = 3.", ["HClO", "HClO2", "HClO4"], ["acide hypochloreux", "acide chloreux", "acide perchlorique"]],
    ["HClO4", "acide perchlorique", "per…ique: Cl +7 (impair → 1 H); O = (1 + 7)/2 = 4.", ["HClO", "HClO2", "HClO3"], ["acide hypochloreux", "acide chloreux", "acide chlorique"]],
    ["H2CO3", "acide carbonique", "-ique: C +4 (pair → 2 H); O = (2 + 4)/2 = 3.", ["HCO3", "H2CO4", "H3CO3"], ["acide carboneux", "acide hypocarboneux", "carbure d’hydrogène"]],
    ["H3PO4", "acide phosphorique", "P +5: les étapes donnent HPO₃, et le phosphore prend une molécule d’eau de plus: HPO₃ + H₂O → H₃PO₄ (l’exception de la leçon).", ["HPO3", "H3PO3", "H2PO4"], ["acide phosphoreux", "acide hypophosphoreux", "phosphane"]],
    ["HMnO4", "acide permanganique", "per…ique: Mn +7 (impair → 1 H); O = (1 + 7)/2 = 4.", ["H2MnO4", "HMnO3", "H2MnO3"], ["acide manganique", "acide manganeux", "acide hypomanganeux"]],
    ["CuSO4", "sulfate de cuivre(II)", "Sulfate SO₄²⁻ (de l’acide sulfurique: -ique → -ate); un SO₄²⁻ compense un Cu²⁺: cuivre(II).", ["Cu2SO4", "CuSO3", "Cu(SO4)2"], ["sulfate de cuivre(I)", "sulfite de cuivre(II)", "sulfure de cuivre(II)"]],
    ["KNO2", "nitrite de potassium", "Nitrite NO₂⁻ (de l’acide nitreux: -eux → -ite); avec K⁺, un pour un.", ["KNO3", "K2NO2", "KNO"], ["nitrate de potassium", "hyponitrite de potassium", "nitrure de potassium"]],
    ["NaClO", "hypochlorite de sodium", "Hypochlorite ClO⁻ (de l’acide hypochloreux, Cl +1); avec Na⁺, un pour un.", ["NaClO2", "NaClO3", "NaCl"], ["chlorite de sodium", "chlorate de sodium", "chlorure de sodium"]],
    ["Ca3(PO4)2", "phosphate de calcium", "Phosphate PO₄³⁻ (de l’acide phosphorique, H₃PO₄); Ca²⁺ et PO₄³⁻ se croisent: 3 Ca et 2 PO₄ (3 × 2 = 6 et 2 × 3 = 6).", ["CaPO4", "Ca2(PO4)3", "Ca3PO4"], ["phosphite de calcium", "phosphure de calcium", "hypophosphite de calcium"]],
    ["KMnO4", "permanganate de potassium", "Permanganate MnO₄⁻ (de l’acide permanganique, Mn +7); avec K⁺, un pour un.", ["K2MnO4", "KMnO3", "K(MnO4)2"], ["manganate de potassium", "manganite de potassium", "permanganite de potassium"]],
    ["Na2SO3", "sulfite de sodium", "Sulfite SO₃²⁻ (de l’acide sulfureux, S +4); deux Na⁺ compensent la charge −2.", ["Na2SO4", "Na2S", "NaSO3"], ["sulfate de sodium", "sulfure de sodium", "hyposulfite de sodium"]],
    ["AgNO3", "nitrate d’argent", "Nitrate NO₃⁻ (de l’acide nitrique); l’argent n’a que +1: un pour un, sans chiffre romain.", ["AgNO2", "Ag2NO3", "Ag(NO3)2"], ["nitrite d’argent", "nitrure d’argent", "nitrate d’argent(II)"]],
    ["NaHCO3", "hydrogénocarbonate de sodium", "L’acide carbonique (H₂CO₃) ne perd qu’un H⁺: HCO₃⁻, hydrogénocarbonate; avec Na⁺, un pour un.", ["Na2CO3", "NaCO3", "NaH2CO3"], ["carbonate de sodium", "hydrogénocarbonite de sodium", "dihydrogénocarbonate de sodium"]],
    ["(NH4)2SO4", "sulfate d’ammonium", "Ammonium NH₄⁺ (+1) et sulfate SO₄²⁻: il faut deux NH₄⁺, entre parenthèses.", ["NH4SO4", "(NH4)2SO3", "NH4(SO4)2"], ["sulfite d’ammonium", "sulfure d’ammonium", "sulfate d’ammoniac"]],
    ["K2Cr2O7", "dichromate de potassium", "Dichromate Cr₂O₇²⁻ (de l’acide dichromique, Cr +6); deux K⁺ compensent la charge −2.", ["K2CrO4", "KCr2O7", "K2Cr2O4"], ["chromate de potassium", "dichromite de potassium", "chromite de potassium"]],
    ["CaCO3", "carbonate de calcium", "Carbonate CO₃²⁻ (de l’acide carbonique); Ca²⁺ et CO₃²⁻: un pour un.", ["Ca2CO3", "Ca(CO3)2", "CaCO2"], ["hydrogénocarbonate de calcium", "carbure de calcium", "carbonite de calcium"]],
    ["KClO3", "chlorate de potassium", "Chlorate ClO₃⁻ (de l’acide chlorique, Cl +5); avec K⁺, un pour un.", ["KClO2", "KClO4", "K2ClO3"], ["chlorite de potassium", "perchlorate de potassium", "chlorure de potassium"]],
    ["Fe2(SO4)3", "sulfate de fer(III)", "Sulfate SO₄²⁻: trois ions apportent 3 × (−2) = −6, donc les deux Fe font +6: chacun +3, fer(III).", ["FeSO4", "Fe3(SO4)2", "Fe2SO4"], ["sulfate de fer(II)", "sulfite de fer(III)", "sulfure de fer(III)"]],
    ["Cu(NO3)2", "nitrate de cuivre(II)", "Nitrate NO₃⁻: deux ions apportent −2, donc Cu est à +2: cuivre(II).", ["CuNO3", "Cu2NO3", "Cu(NO2)2"], ["nitrate de cuivre(I)", "nitrite de cuivre(II)", "nitrure de cuivre(II)"]]],
  le_q: [(a, b, A, B, m) => `Dans un composé, ${a} g ${de(A)} se ${a === 1 ? "combine" : "combinent"} avec ${b} g ${de(B)}. Combien de grammes ${de(B)} se combinent avec ${m} g ${de(A)}?`,
    (eq, v, A, B) => `${eq}. Quel volume (L) de ${B} obtient-on avec ${v} L de ${A}, dans les mêmes conditions?`],
  le_s: [(m, b, a, A, B, r) => `Proportions définies (loi de Proust): ${m} g ${de(A)} × (${b} g ${de(B)} / ${a} g ${de(A)}) = <b>${r} g</b> ${de(B)}.`,
    (v, ca, cb, A, B, r) => `Les volumes sont dans le rapport des nombres stœchiométriques (loi de Gay-Lussac): ${v} L de ${A} × (${cb} L de ${B} / ${ca} L de ${A}) = <b>${r} L</b>.`],
  mo_q: [(m, f, M) => `Quelle quantité de matière (mol) y a-t-il dans ${m} g de ${f} (M = ${M} g·mol⁻¹)?`,
    (m, f, M, at, k, ion) => `Combien ${ion ? `d’ions ${at === "chlore" ? "chlorure" : at}` : `d’atomes ${de(at)}`} y a-t-il dans ${m} g de ${f} (M = ${M} g·mol⁻¹)? Donner le résultat en unités de 10²³ (par exemple, si l’on trouve 15,06 × 10²³, écrire 15,06).`,
    (f, M, el, part) => `Quel est le pourcentage en masse ${de(el)} dans ${f} (M = ${M} g·mol⁻¹)?`],
  mo_s: [(r) => `n = m / M = <b>${r} mol</b>`,
    (m, M, n, k, r, ion) => `n = m / M = ${m} / ${M} = ${n} mol; chaque entité en contient ${k}: ${n} × ${k} × 6,022 × 10²³ = <b>${r}</b> × 10²³`,
    (part, M, r) => `% = ${part} / ${M} × 100 % = <b>${r} %</b>`],
  em_q: (pc) => `Un composé contient ${pc}. Quelle est sa formule empirique? (Masses molaires atomiques en g·mol⁻¹: C = 12; H = 1; O = 16; N = 14; S = 32; Cl = 35,5)`,
  em_pc: (els) => { const t = els.map(([e, p]) => `${p} % de ${e}`); return t.slice(0, -1).join(", ") + " et " + t[t.length - 1]; },
  em_s: (rows, mn, mult, f) => `Dans 100 g: ${rows.map(([e, p, A, n]) => `n(${e}) = ${p} / ${A} = ${n} mol`).join("; ")}. On divise par la plus petite valeur (${mn}): ${rows.map(([e, , , , r]) => `${e} ${r}`).join("; ")}.`
    + (mult > 1 ? ` Ce ne sont pas des entiers: on multiplie tout par ${mult}: ${rows.map(([e, , , , , k]) => `${e} ${k}`).join("; ")}.` : "") + ` Formule empirique: <b>${f}</b>`,
  em_q2: (fe, Me, M) => `La formule empirique d’un composé est ${fe} (M<sub>empirique</sub> = ${Me} g·mol⁻¹) et sa masse molaire est M = ${M} g·mol⁻¹. Par quel nombre faut-il multiplier la formule empirique?`,
  em_s2: (k, M, Me, fe, fm, name) => `k = M / M<sub>empirique</sub> = ${M} / ${Me} = <b>${k}</b>: ${fe} × ${k} = ${fm}${name ? ` (par exemple, ${le(name)})` : ""}.`,
  ga_q: [(m, f, M, t, P) => `Quel volume (L) occupent ${m} g de ${f} (M = ${M} g·mol⁻¹) à ${t} °C et ${P} atm? (${R082})`,
    (d) => `Un gaz a une masse volumique de ${d} g·L⁻¹ dans les conditions normales de température et de pression (CNTP: 0 °C et 1 atm). Quelle est sa masse molaire (g·mol⁻¹)?`,
    (M, t, P) => `Quelle est la masse volumique (g·L⁻¹) d’un gaz de masse molaire ${M} g·mol⁻¹ à ${t} °C et ${P} atm? (${R082})`,
    (na, nb, V, T) => `Un récipient de ${V} L à ${T} K contient ${na} mol de N₂ et ${nb} mol de O₂. Quelle est la pression partielle de O₂ (atm)? (${R082})`],
  ga_s: [(n, r) => `n = ${n} mol; V = nRT / p = <b>${r} L</b>`, (r) => `M = ρRT / p = <b>${r} g·mol⁻¹</b>`, (r) => `ρ = pM / (RT) = <b>${r} g·L⁻¹</b>`, (pt, x, r) => `p<sub>tot</sub> = ${pt} atm; x<sub>O₂</sub> = ${x}; p<sub>O₂</sub> = <b>${r} atm</b>`],
  cn_q: [(p, d, f, M) => `Une solution commerciale ${de(f)} a un pourcentage massique de ${p} % et une masse volumique de ${d} g·mL⁻¹ (M = ${M} g·mol⁻¹). Quelle est sa concentration en quantité de matière (mol·L⁻¹)?`,
    (V, c, f, M) => `Quelle masse (g) ${de(f)} (M = ${M} g·mol⁻¹) faut-il pour préparer ${V} mL de solution de concentration ${c} mol·L⁻¹?`,
    (c1, c2, V2) => `Quel volume (mL) d’une solution de concentration ${c1} mol·L⁻¹ faut-il pour préparer ${V2} mL de solution de concentration ${c2} mol·L⁻¹?`,
    (m, f, M, kg) => `On dissout ${m} g ${de(f)} (M = ${M} g·mol⁻¹) dans ${kg} kg d’eau. Quelle est la molalité (mol·kg⁻¹)?`],
  cn_s: [(d, md, p, g, M, r) => `On choisit 1 L = 1000 mL de solution. Sa masse: 1000 mL × ${d} g·mL⁻¹ = ${md} g; ${p} % de cette masse est du soluté: ${g} g; n = ${g} / ${M} = ${r} mol dans 1 L, donc C = <b>${r} mol·L⁻¹</b>`,
    (V, VL, c, n, M, r) => `${V} mL = ${VL} L; n = C × V = ${c} × ${VL} = ${n} mol; m = n × M = ${n} × ${M} = <b>${r} g</b>`,
    (c1, c2, V2, n, r) => `C₁V₁ = C₂V₂: ${c1} × V₁ = ${c2} × ${V2} = ${n}, donc V₁ = ${n} / ${c1} = <b>${r} mL</b>`,
    (m, M, n, kg, r) => `n = ${m} / ${M} = ${n} mol; b = n / (masse de solvant en kg) = ${n} / ${kg} = <b>${r} mol·kg⁻¹</b>`],
  cl_q: [(m, f, i) => `À quelle température (°C) se solidifie une solution aqueuse ${de(f)} de molalité ${m} mol·kg⁻¹? (K<sub>cr</sub> = 1,86 °C·kg·mol⁻¹${i > 1 ? `; chaque entité ${f} libère ${i} ions` : ""})`,
    (m, f, i) => `À quelle température (°C) bout une solution aqueuse ${de(f)} de molalité ${m} mol·kg⁻¹? (K<sub>éb</sub> = 0,52 °C·kg·mol⁻¹${i > 1 ? `; chaque entité ${f} libère ${i} ions` : ""})`,
    (c, t) => `Quelle est la pression osmotique (atm) d’une solution de glucose de concentration ${c} mol·L⁻¹ à ${t} °C? (${R082})`],
  cl_s: [(b, i, dt, r) => `ΔT<sub>cr</sub> = K<sub>cr</sub> × b × i = 1,86 × ${b} × ${i} = ${dt} °C, donc la solution se solidifie à 0 − ${dt} = <b>${r} °C</b>`,
    (b, i, dt, r) => `ΔT<sub>éb</sub> = K<sub>éb</sub> × b × i = 0,52 × ${b} × ${i} = ${dt} °C, donc la solution bout à 100 + ${dt} = <b>${r} °C</b>`,
    (c, T, r) => `Π = C × R × T = ${c} × 0,082 × ${T} = <b>${r} atm</b> (T en kelvins; le glucose ne libère pas d’ions, i = 1)`],
  es_q: [(eq, ma, A, mb, B, P, MA, MB, MP) => `${eq}. On mélange ${ma} g de ${A} et ${mb} g de ${B}. Quelle masse (g) de ${P} obtient-on? (M en g·mol⁻¹: ${A} = ${MA}; ${B} = ${MB}; ${P} = ${MP})`,
    (m, p, eq, P, MP) => `On calcine ${m} g d’un calcaire contenant ${p} % de CaCO₃ (${eq}). Quelle masse (g) de ${P} obtient-on au maximum? (M en g·mol⁻¹: CaCO₃ = 100; ${P} = ${MP})`,
    (real, teo) => `Une réaction devrait donner ${teo} g de produit et on en obtient ${real} g. Quel est le rendement (%)?`,
    (V, c, t) => `Zn + 2 HCl → ZnCl₂ + H₂. Quel volume (L) de H₂, à ${t} °C et 1 atm, obtient-on avec ${V} mL d’acide chlorhydrique de concentration ${c} mol·L⁻¹ et du zinc en excès? (${R082})`,
    (m) => `CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O. Quel volume (L) de CO₂, à 0 °C et 1 atm, obtient-on avec ${m} g de CaCO₃ (M = 100 g·mol⁻¹) et de l’acide en excès? (${R082})`],
  es_s: [([A, ma, MA, na, ca, qa], [B, mb, MB, nb, cb, qb], lim, P, [nl, cl], cp, np, MP, r) =>
      `n(${A}) = ${ma} / ${MA} = ${na} mol → ${na} / ${ca} = ${qa}; n(${B}) = ${mb} / ${MB} = ${nb} mol → ${nb} / ${cb} = ${qb}. `
      + (lim ? `Le plus petit quotient est celui de ${lim}: c’est le réactif limitant. ` : `Les quotients sont égaux: les réactifs sont dans les proportions stœchiométriques et aucun n’est en excès. `)
      + `n(${P}) = ${nl} × ${cp} / ${cl} = ${np} mol; m = ${np} × ${MP} = <b>${r} g</b>`,
    (m, p, mp, n, P, MP, r) => `CaCO₃ pur: ${m} × ${p} / 100 = ${mp} g → n = ${mp} / 100 = ${n} mol. 1 mol de CaCO₃ donne 1 mol de ${P}: m = ${n} × ${MP} = <b>${r} g</b>`,
    (real, teo, r) => `η = masse obtenue / masse théorique × 100 % = ${real} / ${teo} × 100 % = <b>${r} %</b>`,
    (V, VL, c, n, n2, t, Tk, r) => `${V} mL = ${VL} L; n(HCl) = C × V = ${c} × ${VL} = ${n} mol. Proportions: ${n} mol de HCl × (1 mol de H₂ / 2 mol de HCl) = ${n2} mol de H₂. T = ${t} + 273 = ${Tk} K; V = nRT / p = ${n2} × 0,082 × ${Tk} / 1 = <b>${r} L</b>`,
    (m, n, r) => `n(CaCO₃) = ${m} / 100 = ${n} mol. Proportions 1 pour 1: ${n} mol de CO₂. T = 0 + 273 = 273 K; V = nRT / p = ${n} × 0,082 × 273 / 1 = <b>${r} L</b>`],
  aj_q: (eq, s) => `Ajuster avec les plus petits nombres entiers: ${eq}. Quel nombre stœchiométrique faut-il placer devant ${s}?`,
  aj_s: (steps, bal, check, s, k) => `${steps} Équation ajustée: ${bal}. On vérifie les atomes de chaque côté: ${check}. Le nombre stœchiométrique de ${s} est <b>${k}</b>.`,
  // [équation non ajustée, nombres stœchiométriques, étapes avec la méthode de la leçon : d’abord l’élément présent dans le moins d’espèces ; H et O à la fin]
  ajuste: [["Al + O₂ → Al₂O₃", [4, 3, 2], "O: 2 à gauche et 3 à droite; le plus petit commun multiple est 6: 3 O₂ et 2 Al₂O₃. Al: 2 × 2 = 4 Al."],
    ["Fe + Cl₂ → FeCl₃", [2, 3, 2], "Cl: 2 et 3; le plus petit commun multiple est 6: 3 Cl₂ et 2 FeCl₃. Fe: 2 Fe."],
    ["Na + H₂O → NaOH + H₂", [2, 2, 2, 1], "O: un NaOH pour chaque H₂O. H: avec 1 H₂O, il y a 2 H à gauche et 1 + 2 = 3 à droite (impair); avec 2 H₂O et 2 NaOH, il y a 4 H de chaque côté (2 + 2 à droite). Na: 2 Na."],
    ["KClO₃ → KCl + O₂", [2, 2, 3], "O: 3 et 2; le plus petit commun multiple est 6: 2 KClO₃ et 3 O₂. K et Cl: 2 KCl."],
    ["C₂H₆ + O₂ → CO₂ + H₂O", [2, 7, 4, 6], "C: 2 CO₂. H: 6 → 3 H₂O. O: 2 × 2 + 3 = 7 → 7/2 O₂. Pas de demi-molécules: on multiplie tout par 2."],
    ["C₄H₁₀ + O₂ → CO₂ + H₂O", [2, 13, 8, 10], "C: 4 CO₂. H: 10 → 5 H₂O. O: 4 × 2 + 5 = 13 → 13/2 O₂. On multiplie tout par 2."],
    ["NH₃ + O₂ → NO + H₂O", [4, 5, 4, 6], "N: 1 NO. H: 3 → 3/2 H₂O. O: 1 + 3/2 = 5/2 → 5/4 O₂. On multiplie tout par 4."],
    ["Fe₂O₃ + CO → Fe + CO₂", [1, 3, 2, 3], "Fe: 2 Fe. Chaque CO prend un O à Fe₂O₃ et devient CO₂: 3 O → 3 CO et 3 CO₂."],
    ["Al + HCl → AlCl₃ + H₂", [2, 6, 2, 3], "Cl: 3 HCl pour chaque AlCl₃. H: 3 → 3/2 H₂. On multiplie tout par 2."],
    ["CH₄ + O₂ → CO₂ + H₂O", [1, 2, 1, 2], "C: 1 CO₂. H: 4 → 2 H₂O. O: 2 + 2 = 4 → 2 O₂."],
    ["N₂ + H₂ → NH₃", [1, 3, 2], "N: 2 NH₃. H: 2 × 3 = 6 → 3 H₂."],
    ["H₂ + O₂ → H₂O", [2, 1, 2], "O: 2 → 2 H₂O. H: 4 → 2 H₂."],
    ["Mg + HCl → MgCl₂ + H₂", [1, 2, 1, 1], "Cl: 2 HCl. H: 2 → 1 H₂."],
    ["CaCO₃ + HCl → CaCl₂ + CO₂ + H₂O", [1, 2, 1, 1, 1], "Cl: 2 HCl. H: 2 → 1 H₂O. C et O sont déjà équilibrés."],
    ["Fe + O₂ → Fe₂O₃", [4, 3, 2], "O: 2 et 3; le plus petit commun multiple est 6: 3 O₂ et 2 Fe₂O₃. Fe: 4."],
    ["C₂H₅OH + O₂ → CO₂ + H₂O", [1, 3, 2, 3], "C: 2 CO₂. H: 6 → 3 H₂O. O: 4 + 3 = 7, et l’éthanol en apporte déjà 1: il en manque 6 → 3 O₂."],
    ["C₆H₁₂O₆ + O₂ → CO₂ + H₂O", [1, 6, 6, 6], "C: 6 CO₂. H: 12 → 6 H₂O. O: 12 + 6 = 18, et le glucose en apporte déjà 6: il en manque 12 → 6 O₂."],
    ["SO₂ + O₂ → SO₃", [2, 1, 2], "S: 1 et 1. O: 3 à droite et 2 dans SO₂: il en manque 1 → 1/2 O₂. On multiplie tout par 2."],
    ["P₄ + O₂ → P₄O₁₀", [1, 5, 1], "P: 1 P₄O₁₀. O: 10 → 5 O₂."],
    ["H₂O₂ → H₂O + O₂", [2, 2, 1], "H: 1 H₂O. O: 2 à gauche et 1 dans l’eau: il en manque 1 → 1/2 O₂. On multiplie tout par 2."],
    ["C₂H₂ + O₂ → CO₂ + H₂O", [2, 5, 4, 2], "C: 2 CO₂. H: 2 → 1 H₂O. O: 2 × 2 + 1 = 5 → 5/2 O₂. On multiplie tout par 2."],
    ["Fe₃O₄ + H₂ → Fe + H₂O", [1, 4, 3, 4], "Fe: 3 Fe. O: 4 → 4 H₂O. H: 8 → 4 H₂."],
    ["Pb(NO₃)₂ + KI → PbI₂ + KNO₃", [1, 2, 1, 2], "I: 2 KI. K: 2 KNO₃. Le groupe NO₃ (il reste entier): 2 de chaque côté."],
    ["AgNO₃ + CaCl₂ → AgCl + Ca(NO₃)₂", [2, 1, 2, 1], "NO₃ (il reste entier): 2 → 2 AgNO₃. Ag: 2 AgCl. Cl: 2 = 2."],
    ["Na + Cl₂ → NaCl", [2, 1, 2], "Cl: 2 → 2 NaCl. Na: 2."],
    ["Al + Fe₂O₃ → Al₂O₃ + Fe", [2, 1, 1, 2], "O: 3 de chaque côté. Al: 2 Al. Fe: 2 Fe."],
    ["NO + O₂ → NO₂", [2, 1, 2], "N: 1 et 1. O: 2 à droite et 1 dans NO: il en manque 1 → 1/2 O₂. On multiplie tout par 2."],
    ["CS₂ + O₂ → CO₂ + SO₂", [1, 3, 1, 2], "C: 1 CO₂. S: 2 SO₂. O: 2 + 2 × 2 = 6 → 3 O₂."]],
  in_q: [(m, p) => `Combien de tonnes de fer obtient-on à partir de ${m} t d’un minerai contenant ${p} % de Fe₂O₃? (Fe = 56; O = 16)`,
    (m) => `Combien de kilogrammes de NH₃ obtient-on au maximum avec ${m} kg de N₂? (N₂ + 3 H₂ → 2 NH₃; N = 14; H = 1)`,
    (desc, mp, mr) => `${desc} Quelle est l’économie d’atomes (%)? (M du produit recherché = ${mp}; somme des M des réactifs = ${mr})`],
  in_s: [(m, p, mox, r) => `Fe₂O₃ pur: ${m} × ${p} / 100 = ${mox} t. 160 t de Fe₂O₃ donnent 2 × 56 = 112 t de Fe (Fe₂O₃ → 2 Fe), donc ${mox} × 112 / 160 = <b>${r} t</b>`,
    (m, g, n, n2, g2, r) => `${m} kg = ${g} g; n(N₂) = ${g} / 28 = ${n} mol; 1 mol de N₂ donne 2 mol de NH₃: ${n2} mol; m = ${n2} × 17 = ${g2} g = <b>${r} kg</b>`,
    (r) => `Économie d’atomes = M du produit recherché / somme des M des réactifs × 100 % = <b>${r} %</b>`],
  tb_q: (a, ma, b, c, mc) => `Döbereiner a regroupé ${le(a)}, ${le(b)} et ${le(c)} en une triade. À partir des masses atomiques ${duL(a)} (${ma}) et ${duL(c)} (${mc}), quelle masse atomique prévoit-on pour ${le(b)}?`,
  tb_s: (ma, mc, x, b, mb) => `Dans une triade, la masse de l’élément central est à peu près la moyenne de celles des deux autres: (${ma} + ${mc}) / 2 = <b>${x}</b>. Celle ${duL(b)} vaut ${mb}: la règle fonctionne approximativement.`,
  tb_q2: (a, ma, b, mb) => `Dans le tableau actuel, ${le(a)} (masse atomique ${ma}) est placé avant ${le(b)} (${mb}), bien qu’il soit plus lourd. Pourquoi?`,
  tb_o: a => [`Parce que le tableau est ordonné selon le numéro atomique Z, et celui ${duL(a)} est plus petit`, "Parce que le tableau est ordonné selon la masse atomique", `Parce que ${le(a)} a été découvert avant`, `Parce que ${le(a)} a plus d’électrons`],
  tb_s2: (a, za, b, zb) => `<b>À cause du numéro atomique</b>: l’ordre est fixé par Z, le nombre de protons (Moseley). ${cap(le(a))} a Z = ${za} et ${le(b)}, Z = ${zb}; ${le(a)} est plus lourd parce que ses atomes ont plus de neutrons. C’est une « inversion », comme celle de l’argon et du potassium.`,
  or_q: f => `Quel est le nom de ${f}?`,
  or_q2: n => `Quelle formule correspond au nom « ${n} »?`,
  or_w: f => `Écrire le nom de ${f} (avec les tirets et les virgules de la leçon, par exemple: 2,2-diméthylbutane).`,
  or_s: (f, n, why) => `${f}: <b>${n}</b>. ${why}`,
  // [formule, nom, raisonnement, formules presque justes, noms presque justes, autres noms acceptés à l’écrit]
  hc: [["CH₃–CH₂–CH₂–CH₃", "butane", "Chaîne de 4 C avec uniquement des liaisons simples: but- + -ane.", ["CH₃–CH(CH₃)–CH₃", "CH₃–CH₂–CH₃", "CH₂=CH–CH₂–CH₃"], ["propane", "1-méthylpropane", "but-1-ène"]],
    ["CH₃–CH(CH₃)–CH₃", "méthylpropane", "Chaîne la plus longue de 3 C avec un méthyle sur le C2. Dans le propane, le méthyle ne peut être que sur le C2: l’indice de position est inutile.", ["CH₃–CH₂–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₃", "CH₃–CH(CH₃)–CH₂–CH₃"], ["butane", "1-méthylpropane", "diméthyléthane"], ["2-méthylpropane"]],
    ["CH₃–CH(CH₃)–CH₂–CH₃", "2-méthylbutane", "Chaîne de 4 C; en numérotant depuis l’extrémité la plus proche du méthyle, il est sur le C2.", ["CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₃", "CH₃–CH₂–CH₂–CH₂–CH₃"], ["3-méthylbutane", "2-éthylpropane", "1,1-diméthylpropane"], ["méthylbutane"]],
    ["CH₃–C(CH₃)₂–CH₃", "2,2-diméthylpropane", "Chaîne de 3 C avec deux méthyles sur le C2: le « ₂ » de la parenthèse indique deux ramifications identiques → di- et deux indices de position.", ["CH₃–CH(CH₃)–CH₃", "CH₃–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₃)–CH₃"], ["2-méthylpropane", "2-diméthylpropane", "2-méthylbutane"], ["diméthylpropane"]],
    ["CH₃–CH₂–C(CH₃)₂–CH₂–CH₃", "3,3-diméthylpentane", "Chaîne de 5 C; les deux méthyles sont sur le C3, quel que soit le sens de numérotation.", ["CH₃–C(CH₃)₂–CH₂–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₃)–CH₂–CH₃"], ["3-diméthylpentane", "2,2-diéthylpropane", "3,3-méthylpentane"]],
    ["CH₃–CH(CH₃)–CH₂–CH(CH₂CH₃)–CH₂–CH₃", "4-éthyl-2-méthylhexane", "Chaîne la plus longue de 6 C; depuis la gauche, les substituants sont en 2 et en 4 (depuis la droite, en 3 et en 5); « éthyl » avant « méthyl », par ordre alphabétique.", ["CH₃–CH(CH₃)–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₂CH₃)–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₂–CH₃"], ["2-méthyl-4-éthylhexane", "3-éthyl-5-méthylhexane", "4-éthyl-2-méthylpentane"]],
    ["CH₂=CH–CH₂–CH₃", "but-1-ène", "4 C avec une double liaison; on numérote depuis l’extrémité la plus proche: elle commence au C1.", ["CH₃–CH=CH–CH₃", "CH≡C–CH₂–CH₃", "CH₃–CH₂–CH₂–CH₃"], ["but-3-ène", "but-2-ène", "butane"], ["1-butène"]],
    ["CH₃–CH=CH–CH₃", "but-2-ène", "4 C et la double liaison commence au C2, quel que soit le sens de numérotation.", ["CH₂=CH–CH₂–CH₃", "CH₃–C≡C–CH₃", "CH₂=CH–CH=CH₂"], ["but-1-ène", "but-3-ène", "but-2-yne"], ["2-butène"]],
    ["CH₂=CH–CH=CH₂", "buta-1,3-diène", "4 C avec deux doubles liaisons, en C1 et en C3: « -diène », et on ajoute un « a » à « but ».", ["CH₂=CH–CH₂–CH₃", "CH₂=C=CH–CH₃", "CH₃–CH=CH–CH₃"], ["but-1,3-ène", "buta-2,4-diène", "but-1-ène"], ["1,3-butadiène"]],
    ["CH≡C–CH₃", "propyne", "3 C avec une triple liaison (-yne); dans le propyne, elle ne peut être qu’en C1: pas d’indice de position.", ["CH₂=CH–CH₃", "CH₃–CH₂–CH₃", "CH≡C–CH₂–CH₃"], ["propène", "propane", "prop-2-yne"], ["prop-1-yne"]],
    ["CH₃–C≡C–CH₃", "but-2-yne", "4 C avec une triple liaison qui commence au C2.", ["CH≡C–CH₂–CH₃", "CH₃–CH=CH–CH₃", "CH≡C–C≡CH"], ["but-1-yne", "but-2-ène", "but-3-yne"], ["2-butyne"]],
    ["CH₃–CH=CH–CH(CH₃)–CH₃", "4-méthylpent-2-ène", "Chaîne de 5 C avec la double liaison; on numérote pour que la double liaison ait le plus petit indice (C2), et le méthyle est alors sur le C4.", ["CH₂=CH–CH(CH₃)–CH₂–CH₃", "CH₃–CH₂–CH=CH–CH₃", "CH₃–CH=C(CH₃)–CH₂–CH₃"], ["2-méthylpent-3-ène", "4-méthylpent-3-ène", "2-méthylpent-2-ène"], ["4-méthyl-2-pentène"]],
    ["C₆H₅–CH₃", "méthylbenzène (toluène)", "Un cycle benzénique (C₆H₅–) portant un méthyle: méthylbenzène; son nom usuel est toluène.", ["C₆H₆", "C₆H₅–CH₂–CH₃", "C₆H₁₁–CH₃"], ["méthylcyclohexane", "éthylbenzène", "hexylméthane"], ["méthylbenzène", "toluène"]],
    ["CH₃–CH₂–CH(CH₃)–CH₂–CH₂–CH₃", "3-méthylhexane", "Chaîne de 6 C; depuis l’extrémité la plus proche, le méthyle est sur le C3 (depuis l’autre, sur le C4).", ["CH₃–CH(CH₃)–CH₂–CH₂–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH₂–CH(CH₂CH₃)–CH₂–CH₃"], ["4-méthylhexane", "2-éthylpentane", "3-méthylheptane"]],
    ["CH₃–CH(CH₂–CH₃)–CH₂–CH₃", "3-méthylpentane", "La chaîne la plus longue tourne dans l’éthyle: 5 C, avec le méthyle sur le C3.", ["CH₃–CH(CH₃)–CH₂–CH₂–CH₃", "CH₃–CH₂–CH₂–CH₂–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₂–CH₃"], ["2-éthylbutane", "3-méthylbutane", "2-méthylpentane"]]],
  fu: [["CH₃–CH(OH)–CH₃", "propan-2-ol", "3 C avec –OH (alcool, -ol) sur le C2.", ["CH₃–CH₂–CH₂OH", "CH₃–CO–CH₃", "CH₃–O–CH₂–CH₃"], ["propan-1-ol", "propanone", "propanal"], ["2-propanol"]],
    ["CH₃–CH₂–CH₂OH", "propan-1-ol", "–OH à une extrémité de la chaîne de 3 C: C1.", ["CH₃–CH(OH)–CH₃", "CH₃–CH₂–CHO", "CH₃–O–CH₂–CH₃"], ["propan-2-ol", "propanal", "propan-3-ol"], ["1-propanol"]],
    ["CH₃–CH₂–CHO", "propanal", "–CHO: C=O en bout de chaîne avec un H, aldéhyde (-al); 3 C en comptant celui du CHO.", ["CH₃–CO–CH₃", "CH₃–CH₂–CH₂OH", "CH₃–CH₂–COOH"], ["propanone", "propan-1-ol", "éthanal"]],
    ["CH₃–CO–CH₃", "propanone", "C=O sur le carbone du milieu (–CO–): cétone, -one.", ["CH₃–CH₂–CHO", "CH₃–CH(OH)–CH₃", "CH₃–CH₂–CO–CH₃"], ["propanal", "propan-2-ol", "propan-1-one"], ["propan-2-one", "acétone"]],
    ["CH₃–CH₂–CO–CH₃", "butanone", "4 C avec le C=O sur un carbone intermédiaire: cétone. Il ne peut être que sur le C2 (on dit aussi butan-2-one).", ["CH₃–CH₂–CH₂–CHO", "CH₃–CO–CH₃", "CH₃–CH₂–CH(OH)–CH₃"], ["butanal", "butan-3-one", "propanone"], ["butan-2-one"]],
    ["CH₃–COOH", "acide éthanoïque", "–COOH: acide carboxylique, « acide …-oïque »; 2 C en comptant celui du COOH.", ["HCOOH", "CH₃–CH₂–COOH", "CH₃–COO–CH₃"], ["acide méthanoïque", "éthanal", "éthanol"], ["acide acétique"]],
    ["CH₃–CH(CH₃)–CH₂–COOH", "acide 3-méthylbutanoïque", "Chaîne de 4 C; le C du –COOH est toujours le C1, donc le méthyle est sur le C3.", ["CH₃–CH₂–CH(CH₃)–COOH", "CH₃–CH(CH₃)–COOH", "CH₃–CH(CH₃)–CH₂–CHO"], ["acide 2-méthylbutanoïque", "acide pentanoïque", "3-méthylbutanal"]],
    // nom écrit : on accepte aussi l’apostrophe droite du clavier
    ["CH₃–COO–CH₂–CH₃", "éthanoate d’éthyle", "Ester: la partie qui porte le C=O (CH₃–CO–, 2 C) vient de l’acide → éthanoate; celle qui est liée à l’autre O (–CH₂CH₃) → éthyle.", ["CH₃–CH₂–COO–CH₃", "CH₃–COO–CH₃", "CH₃–CH₂–COOH"], ["éthyle d’éthanoate", "propanoate de méthyle", "méthanoate de propyle"], ["éthanoate d'éthyle"]],
    ["HCOO–CH₃", "méthanoate de méthyle", "La partie de l’acide n’est que H–CO– (1 C): méthanoate; celle de l’alcool, –CH₃: méthyle.", ["CH₃–COO–CH₃", "CH₃–COOH", "HCOO–CH₂–CH₃"], ["éthanoate de méthyle", "méthyle de méthanoate", "acide éthanoïque"]],
    ["CH₃–CH₂–NH₂", "éthanamine", "–NH₂ sur une chaîne de 2 C: amine, éthan- + -amine (on dit aussi éthylamine).", ["CH₃–CONH₂", "CH₃–NH₂", "CH₃–CN"], ["éthanamide", "méthanamine", "éthanenitrile"], ["éthylamine"]],
    ["CH₃–CONH₂", "éthanamide", "–CONH₂ (C=O lié à NH₂): amide, -amide; 2 C en comptant celui du groupe.", ["CH₃–CH₂–NH₂", "CH₃–COOH", "HCONH₂"], ["éthanamine", "méthanamide", "acide éthanoïque"]],
    ["CH₃–CN", "éthanenitrile", "–C≡N: nitrile; le C du groupe compte: 2 C → éthane + nitrile.", ["CH₃–CH₂–CN", "CH₃–NH₂", "CH₃–CONH₂"], ["méthanenitrile", "éthanamine", "éthanamide"]],
    ["CH₃–O–CH₃", "méthoxyméthane", "Étheroxyde: petit groupe + « oxy » + alcane du grand groupe: méthoxy + méthane (ou oxyde de diméthyle).", ["CH₃–CH₂OH", "CH₃–O–CH₂–CH₃", "CH₃–CHO"], ["éthanol", "méthoxyéthane", "diméthoxy"], ["oxyde de diméthyle", "éther diméthylique"]],
    ["CH₃–CH(OH)–COOH", "acide 2-hydroxypropanoïque", "Le –COOH est prioritaire (C1, nom d’acide); le –OH, moins prioritaire, devient le préfixe hydroxy- sur le C2.", ["HO–CH₂–CH₂–COOH", "CH₃–CH(OH)–CHO", "CH₃–CO–COOH"], ["acide 3-hydroxypropanoïque", "2-hydroxypropanal", "propan-2-ol"], ["acide lactique"]],
    ["CH₃–CH₂–CH₂–CHO", "butanal", "–CHO en bout de chaîne; 4 C en comptant celui du CHO: butanal.", ["CH₃–CH₂–CO–CH₃", "CH₃–CH₂–CHO", "CH₃–CH₂–CH₂–CH₂OH"], ["butanone", "propanal", "butan-1-ol"]],
    ["CH₃–CH₂Br", "bromoéthane", "Dérivé halogéné: Br se nomme avec le préfixe bromo-, sur l’éthane (l’indice de position est inutile).", ["CH₃Br", "CH₃–CH₂–CH₂Br", "CH₂Br–CH₂Br"], ["bromométhane", "1-bromopropane", "dibromoéthane"], ["1-bromoéthane"]],
    ["CH₃–CHCl–CH₃", "2-chloropropane", "Dérivé halogéné: préfixe chloro-, sur le C2 du propane.", ["CH₃–CH₂–CH₂Cl", "CH₃–CHCl–CH₂–CH₃", "CH₂Cl–CHCl–CH₃"], ["1-chloropropane", "3-chloropropane", "2-chlorobutane"]]],
  // noms des éléments par leur symbole (le code les utilise ainsi)
  el: { H: "hydrogène", Li: "lithium", Be: "béryllium", C: "carbone", N: "azote", O: "oxygène", F: "fluor", Na: "sodium", Mg: "magnésium", Al: "aluminium", Si: "silicium",
    P: "phosphore", S: "soufre", Cl: "chlore", K: "potassium", Ca: "calcium", Ti: "titane", Mn: "manganèse", Fe: "fer", Co: "cobalt", Ni: "nickel", Zn: "zinc", As: "arsenic",
    Se: "sélénium", Br: "brome", Rb: "rubidium", Sr: "strontium", Te: "tellure", I: "iode", Ba: "baryum", Th: "thorium", Pa: "protactinium", U: "uranium", Np: "neptunium" },
  // quim11.config : pourquoi chaque jeu de nombres quantiques est possible ou non (même ordre que dans le code)
  co_why: ["n = 2 convient; l = 1 est compris entre 0 et n − 1 = 1; mₗ = 0 est compris entre −1 et +1; mₛ = +½ convient.", "l = 2 (une orbitale d) est compris entre 0 et 2; mₗ va de −2 à +2; mₛ = −½ convient.", "avec n = 2, l ne peut valoir que 0 ou 1.",
    "avec l = 0, mₗ ne peut valoir que 0.", "l = 3 (une orbitale 4f) est compris entre 0 et 3; mₗ = −3 est compris entre −3 et +3; mₛ = +½ convient.", "avec l = 1, mₗ va de −1 à +1.", "n commence à 1."],
  // quim11.ionico : pourquoi chaque composé l’emporte (NaF/NaI, MgO/NaCl, CaO/KCl, LiF/CsF, Al₂O₃/Na₂O)
  io_why: ["l’ion F⁻ est plus petit que l’ion I⁻.", "ses ions portent une charge double.", "charges 2+ et 2− contre 1+ et 1−.", "l’ion Li⁺ est beaucoup plus petit que l’ion Cs⁺.", "l’ion Al³⁺ porte une charge plus grande et a un rayon plus petit."],
  le_vap: eq => `${eq} (eau à l’état de vapeur)`,   // quim11.leyes : l’eau est un gaz
  // quim11.empirica : nom de chaque formule brute
  em_nm: { "C₂H₄O₂": "acide éthanoïque", "C₃H₆O₃": "acide lactique", "C₆H₁₂O₆": "glucose", "C₂H₄": "éthène", "C₃H₆": "propène", "C₄H₈": "butène", "C₅H₁₀": "pentène", "C₆H₁₂": "cyclohexane",
    "C₂H₂": "éthyne", "C₆H₆": "benzène", "C₈H₈": "styrène", "C₄H₁₀": "butane", "N₂O₄": "tétraoxyde de diazote", "C₄H₈O₂": "acide butanoïque" },
  // quim11.concentracion et quim11.coligativa : substances qui ont un nom (les autres s’écrivent avec leur formule)
  sus: { H2SO4: "acide sulfurique", HCl: "acide chlorhydrique", HNO3: "acide nitrique", NH3: "ammoniac", glc: "glucose", urea: "urée", eg: "éthylène glycol" },
  // quim11.industria : la réaction et le produit recherché
  in_desc: ["Dans CaCO₃ → CaO + CO₂, seule la chaux vive (CaO) est utile.", "Dans N₂ + 3 H₂ → 2 NH₃, tout finit en ammoniac.", "Dans C₂H₄ + H₂O → C₂H₅OH, on obtient de l’éthanol.", "Dans 2 NaCl + 2 H₂O → 2 NaOH + H₂ + Cl₂, on s’intéresse à NaOH."],
};
// solution des banques (WA.BANK, crochet b.sol de gen/_common.js) : « Le sodium : <b>Métaux alcalins (groupe 1)</b>. … »
for (const k of ["familia", "geometria", "sustancia", "tiporeac", "isomero"])
  T[k].sol = (x, c, w) => `${x}: <b>${c}</b>. ${w}`;

// ── Mise en forme de tout ce qui sort de ces textes, hors balises HTML (sauf <b>) ──
// Entiers de 4 chiffres et plus → 1 000 ; espace insécable entre un nombre et son unité ; « × » à la place d’un « · »
// espacé ; espace fine insécable avant ; : ? ! et % collés ; insécable dans « ». Même enveloppement que fr/fq10.js
// (unités de chimie en plus : t, mol, atm ; pas de M ni de G seuls : « 2 Mg »).
const UNITS = "(?:[kmµnc]?(?:m|g|L|s|W|J|N|Pa|V|A|C|Hz)|kWh|h|min|hPa|atm|mmHg|Ω|°C|K|u|t|ppm|€|mol)(?![\\wÀ-ÿ’']|<(?!\\/))";
const UNIT = new RegExp("([\\dπ²³⁰¹⁴⁵⁶⁷⁸⁹](?:</?b>)?) (?=" + UNITS + ")", "g");
const QTE = new RegExp("^(?:</b>)?[ \\u00A0\\u202F](?:</?b>)?(?:" + UNITS + "|ans\\b|jours\\b|années\\b)");
const g4 = s => s.replace(/(?<![\d,.]|[,.]<b>)\d{4,}(?!\d)/g, (n, i, str) =>
  +n >= 1000 && +n < 2100 && (/\($/.test(str.slice(0, i)) ? str[i + n.length] === ")" : /(?:\ben |–|\bde )$/.test(str.slice(Math.max(0, i - 3), i)) && !QTE.test(str.slice(i + n.length))) ? n : n.replace(/\B(?=(\d{3})+$)/g, NF));   // comme H.n (WA.H n’existe pas encore au chargement)
const typo = s => g4(s).replace(UNIT, "$1" + NB).replace(/ · /g, " × ")
  .replace(/(?<=\S)(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, NF + ";")
  .replace(/(?<=\S)([:?!])(?=[\s<)]|$)/g, NF + "$1")
  .replace(/(\d)[   ]?%/g, "$1" + NF + "%")
  .replace(/«[   ]?/g, "«" + NB).replace(/[   ]?»/g, NB + "»");
const fx = s => {
  if (Array.isArray(s)) return s.map(fx);
  if (typeof s !== "string") return s;
  return s.replace(new RegExp("(</su[pb]>) (?=" + UNITS + ")", "g"), "$1" + NB).replace(/(<\/(?:sup|sub)>)([;:?])(?=[\s<]|$)/g, "$1" + NF + "$2")
    .split(/(<(?!\/?b>)[\/a-zA-Z!][^>]*>)/).map((p, i) => i % 2 ? p : typo(p)).join("")
    .replace(/(\d)\xA0(?=[A-Z][a-z]?<sub>)/g, "$1 ")   // « 2 C<sub>4</sub>H<sub>10</sub> » : un nombre stœchiométrique, pas une unité
    .replace(/(\d)\xA0(?=[A-Z][a-z]?[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻])/g, "$1 ");   // « 3 K⁺ », « 2 N³⁻ » : des ions, pas des unités
};
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
