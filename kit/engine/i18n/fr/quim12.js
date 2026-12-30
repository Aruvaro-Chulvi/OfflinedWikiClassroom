/* WikiAula — textes et banques de gen/quim12.js (Chimie, Terminale), en français de France.
   Traduit par le GF de Terminale (chimie, 2026-12-12). Lycée : consignes à l’infinitif (« Calculer… »,
   « Déterminer… »), questions directes sans « tu » (« Quel est… ? », « Que vaut… ? »), « on » dans les solutions.
   Notations (coordinacion_quim11.md L.1 et coordinacion_quim12.md L.1) : unités avec exposants (kJ·mol⁻¹, J·K⁻¹,
   mol·L⁻¹, mol·L⁻¹·s⁻¹, g·mol⁻¹, C·mol⁻¹, atm·L·mol⁻¹·K⁻¹) ; C (concentration), p (pression), ΔH, ΔS, ΔG gardés
   (pas de Δ_r) ; ΔH°_f pour la formation (comme les leçons) ; Q_r (quotient de réaction) ; K_c, K_p, K_s, K_a, K_b ; K_e (produit
   ionique de l’eau) ; HO⁻ ; Z* ; taux de dissociation α ; Δt (électrolyse) ; f.é.m. ; « × » entre nombres,
   juxtaposition entre concentrations ([H₂][I₂]). Nomenclature IUPAC française (but-2-ène, propan-2-ol, éthanoate
   d’éthyle), règles de Markovnikov et de Zaïtsev, principe de Le Chatelier, sens direct / inverse.
   Typographie : l’enveloppement final met l’espace fine insécable avant ; : ! ? et %, l’espace insécable entre un
   nombre et son unité, groupe les entiers de 4 chiffres et plus (1 000 ; aucun texte ne porte d’année) et remplace
   par « × » le « · » des chaînes écrites par le code (2·(−393,5), [H₂]·[I₂]). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.quim12 = G.quim12 || {};
const NB = " ", NF = " ", SC = NF + "; ";        // insécable, fine insécable, « ; » entre nombres
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const par = s => String(s).startsWith("−") ? `(${s})` : String(s);   // (−2,48) entre parenthèses ; 2,48 sans
const pz = s => /10<sup>/.test(String(s)) ? `(${s})` : String(s);   // (2,5 × 10⁻³) × 40,0
const pl = (n, a, b) => (Math.abs(n) < 2 ? a : b);
const VOW = /^[aeiouyàâéèêëîïôûüœh]/i;
const de = x => (VOW.test(x) ? "d’" : "de ") + x;
const le = x => (VOW.test(x) ? "l’" : "le ") + x;
const duL = x => (VOW.test(x) ? "de l’" : "du ") + x;
const ordF = n => n === 1 ? "1<sup>re</sup>" : `${n}<sup>e</sup>`;
const sg = o => (o > 0 ? "+" : o < 0 ? "−" : "") + Math.abs(o);
const supD = t => String(t).split("").map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("");
// chaînes écrites par le code : « · » → « × » entre nombres ou facteurs, juxtaposition entre deux concentrations
const xx = s => String(s).replace(/([\]²³])·\[/g, "$1[").replace(/·/g, " × ");
const molL = s => String(s).replace(/ M\b/g, " mol·L⁻¹");        // « 0,08 M » du code → « 0,08 mol·L⁻¹ »
const mL = s => String(s).replace(/\(mol\/L\)/g, "(mol·L⁻¹)");    // en-têtes du tableau de quim12.orden
const HO = s => (s === "OH⁻" ? "HO⁻" : s);
const T = {
  hibrido: {
    q: x => `${cap(x)}: quelle hybridation?`,
    cats: ["sp", "sp²", "sp³"],
    why: ["2 groupes d’électrons: disposition linéaire.", "3 groupes d’électrons: disposition triangulaire plane.", "4 groupes d’électrons (liaisons + doublets non liants): disposition tétraédrique."],
    items: [["le carbone de CO₂", 0], ["les carbones de l’éthyne (HC≡CH)", 0], ["le béryllium de BeCl₂", 0], ["le carbone de HCN", 0],
      ["le bore de BF₃", 1], ["les carbones de l’éthène", 1], ["les carbones du benzène", 1], ["le carbone du méthanal (H₂C=O)", 1],
      ["le carbone du méthane", 2], ["l’azote de NH₃", 2], ["l’oxygène de H₂O", 2], ["les carbones de l’éthane", 2], ["le carbone de CCl₄", 2]],
    find: null,
  },
  geometria: {
    q: x => `${cap(x)}: quelle est sa géométrie?`,
    cats: ["Linéaire", "Triangulaire plane", "Coudée", "Tétraédrique", "Pyramidale"],
    why: ["", "", "", "", ""],
    items: [["la molécule CO₂", 0, "O=C=O: l’atome central C a 2 groupes (deux doubles liaisons) et aucun doublet non liant: linéaire, 180°."], ["la molécule BeCl₂", 0, "L’atome central Be a 2 groupes (deux liaisons) et aucun doublet non liant: linéaire, 180°."],
      ["la molécule HCN", 0, "H–C≡N: l’atome central C a 2 groupes (vers H et vers N) et aucun doublet non liant: linéaire."], ["la molécule BF₃", 1, "L’atome central B a 3 groupes (trois liaisons) et aucun doublet non liant: triangulaire plane, 120°."],
      ["le méthanal (H₂C=O)", 1, "L’atome central C a 3 groupes (deux H et le O) et aucun doublet non liant: triangulaire plane."], ["la molécule SO₂", 2, "O=S→O: l’atome central S a 3 groupes, dont un doublet non liant: coudée (environ 119°)."],
      ["la molécule H₂O", 2, "L’atome central O a 4 groupes: deux liaisons et deux doublets non liants. Les atomes forment un V: coudée, 104,5°."], ["la molécule H₂S", 2, "Comme pour l’eau: l’atome central S a deux liaisons et deux doublets non liants: coudée."],
      ["la molécule CH₄", 3, "L’atome central C a 4 groupes (quatre liaisons) et aucun doublet non liant: tétraédrique, 109,5°."], ["la molécule CCl₄", 3, "L’atome central C a 4 liaisons et aucun doublet non liant: tétraédrique."],
      ["l’ion NH₄⁺", 3, "L’atome central N a 4 liaisons (dont une de coordination) et aucun doublet non liant: tétraédrique."], ["la molécule NH₃", 4, "L’atome central N a 4 groupes: trois liaisons et un doublet non liant. Les atomes forment une pyramide: pyramidale, 107°."],
      ["la molécule PCl₃", 4, "L’atome central P a trois liaisons et un doublet non liant: pyramidale."], ["l’ion H₃O⁺", 4, "L’atome central O a trois liaisons (dont une de coordination) et un doublet non liant: pyramidale."]],
    find: null,
  },
  polaridad: {
    q: x => `${cap(x)}: molécule polaire ou apolaire?`,
    cats: ["Polaire", "Apolaire"],
    why: ["", ""],
    items: [["CO₂", 1, "Linéaire: les deux liaisons C=O, polarisées, tirent en sens opposés et se compensent: apolaire."], ["BF₃", 1, "Triangulaire plane, sans doublet non liant et avec trois F identiques: les trois liaisons polarisées se compensent."],
      ["CH₄", 1, "Tétraédrique avec quatre H identiques: les moments dipolaires des liaisons se compensent."], ["CCl₄", 1, "Tétraédrique avec quatre Cl identiques: les quatre liaisons C–Cl, polarisées, se compensent."],
      ["BeCl₂", 1, "Linéaire avec deux Cl identiques: les deux liaisons se compensent."], ["H₂O", 0, "Coudée: les deux liaisons O–H, polarisées, ne se compensent pas (μ = 1,85 D)."],
      ["NH₃", 0, "Pyramidale, avec un doublet non liant: les trois liaisons N–H ne se compensent pas."], ["SO₂", 0, "Coudée: les deux liaisons S–O ne se compensent pas (μ = 1,6 D)."],
      ["CHCl₃", 0, "Tétraédrique, mais avec des substituants différents (un H et trois Cl): les moments ne se compensent pas."], ["CH₂Cl₂", 0, "Tétraédrique avec deux H et deux Cl: les moments ne se compensent pas."],
      ["HCN", 0, "Linéaire, mais avec des extrémités différentes (H et N): les moments ne se compensent pas."], ["PCl₃", 0, "Pyramidale, avec un doublet non liant: les liaisons P–Cl ne se compensent pas."]],
    find: null,
  },
  bandas: {
    q: x => `${cap(x)}: conducteur, semi-conducteur ou isolant?`,
    cats: ["Conducteur", "Semi-conducteur", "Isolant"],
    why: ["Bandes qui se recouvrent ou bande de valence à moitié remplie.", "Bande interdite étroite (≈ 1 eV): il conduit mieux quand on le chauffe.", "Bande interdite large: les électrons ne peuvent pas la franchir."],
    items: [["le cuivre", 0], ["le sodium", 0], ["l’aluminium", 0], ["le magnésium", 0], ["le silicium pur", 1], ["le germanium", 1], ["le silicium dopé au phosphore", 1],
      ["l’arséniure de gallium", 1], ["le diamant", 2], ["le verre", 2], ["le quartz", 2], ["le polyéthylène", 2]],
    find: null,
  },
  fuerzas: {
    q: x => `${cap(x)}: en plus des interactions de London (dispersion), quelle interaction intermoléculaire caractéristique intervient?`,
    cats: ["Aucune autre: seulement London", "Dipôle-dipôle (Keesom)", "Liaison hydrogène"],
    why: ["Molécule apolaire: seulement des interactions de London (dispersion).", "Molécule polaire sans H lié à F, O ou N: interactions dipôle-dipôle (et de London).", "H lié à F, O ou N: liaisons hydrogène (et interactions de London)."],
    items: [["CH₄", 0], ["CO₂", 0], ["Cl₂", 0], ["l’hexane", 0], ["CCl₄", 0], ["HCl", 1], ["la propanone", 1], ["CH₃Cl", 1], ["H₂S", 1],
      ["H₂O", 2], ["NH₃", 2], ["HF", 2], ["le méthanol", 2], ["l’acide éthanoïque", 2]],
    find: null,
  },
  fu_q: (a, b) => `Quelle espèce a la température d’ébullition la plus élevée: ${a} ou ${b}?`,
  fu_s: (r, why) => `<b>${cap(r)}</b>. ${why}`,
  // [espèce 1, espèce 2, celle qui bout le plus haut (0 ou 1), l’étape qui décide]
  fu_par: [["l’éthanol", "le méthoxyméthane", 0, "Même masse molaire (46 g·mol⁻¹): c’est le type d’interaction qui décide. Seul l’éthanol a un H lié à O et forme des liaisons hydrogène (78 °C contre −24 °C)."],
    ["HF", "HCl", 0, "HF forme des liaisons hydrogène (H lié à F); HCl, bien qu’il ait plus d’électrons, n’a que des interactions dipôle-dipôle et de London (20 °C contre −85 °C)."],
    ["le pentane", "le 2,2-diméthylpropane", 0, "Même nombre d’électrons et seulement des interactions de London: c’est la forme qui décide. La chaîne linéaire offre plus de surface de contact que la molécule presque sphérique (36 °C contre 9,5 °C)."],
    ["Br₂", "Cl₂", 0, "Les deux sont apolaires: seulement des interactions de London, qui augmentent avec le nombre d’électrons (70 contre 34): 59 °C contre −34 °C."],
    ["la propanone", "le butane", 0, "Même masse molaire (58 g·mol⁻¹): la propanone est polaire (dipôle-dipôle) et le butane apolaire (56 °C contre −0,5 °C)."],
    ["H₂O", "H₂S", 0, "L’eau forme des liaisons hydrogène (H lié à O); H₂S non, bien qu’il ait plus d’électrons (100 °C contre −60 °C)."],
    ["CH₃OH", "CH₃Cl", 0, "Le méthanol forme des liaisons hydrogène; le chlorométhane n’a que des interactions dipôle-dipôle (65 °C contre −24 °C)."],
    ["I₂", "F₂", 0, "Tous deux apolaires: I₂ a beaucoup plus d’électrons (106 contre 18), donc des interactions de London plus fortes: c’est un solide (ébullition à 184 °C) et F₂ un gaz (−188 °C)."],
    ["NH₃", "PH₃", 0, "NH₃ forme des liaisons hydrogène (H lié à N); PH₃ non (−33 °C contre −88 °C)."],
    ["le butan-1-ol", "l’éthoxyéthane", 0, "Même formule brute, C₄H₁₀O: l’alcool forme des liaisons hydrogène, l’étheroxyde non (118 °C contre 35 °C)."],
    ["NaCl", "HCl", 0, "NaCl est un solide ionique: pour le fondre puis le vaporiser, il faut séparer des ions, pas des molécules (ébullition à 1413 °C; HCl, à −85 °C)."],
    ["CH₄", "CCl₄", 1, "Les deux sont apolaires: CCl₄ a beaucoup plus d’électrons, donc des interactions de London plus fortes (77 °C contre −162 °C)."]],
  chatelier: {
    q: x => `${x}. Dans quel sens l’équilibre se déplace-t-il?`,
    cats: ["Sens direct (vers les produits)", "Sens inverse (vers les réactifs)", "Pas de déplacement"],
    why: ["Le système s’oppose à la perturbation en formant des produits.", "Le système s’oppose à la perturbation en formant des réactifs.", "La perturbation ne modifie pas le quotient de réaction."],
    items: [["N₂ + 3 H₂ ⇌ 2 NH₃ (ΔH &lt; 0): on augmente la pression", 0, "Quand la pression augmente, le système évolue vers moins de moles de gaz: de 4 à 2, vers NH₃."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃ (ΔH &lt; 0): on augmente la température", 1, "La réaction est exothermique: chauffer favorise le sens endothermique, le sens inverse (et K diminue)."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: on retire NH₃", 0, "Quand on retire un produit, Q<sub>r</sub> devient inférieur à K: il se forme davantage de NH₃."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: on ajoute un catalyseur", 2, "Le catalyseur accélère autant la réaction directe que la réaction inverse: l’équilibre est seulement atteint plus vite."],
      ["H₂ + I₂ ⇌ 2 HI: on augmente la pression", 2, "Il y a 2 moles de gaz de chaque côté (Δn = 0): la pression ne déplace pas l’équilibre."],
      ["CaCO₃(s) ⇌ CaO(s) + CO₂(g): on retire du CO₂", 0, "K<sub>c</sub> = [CO₂]: quand on en retire, Q<sub>r</sub> &lt; K et davantage de CaCO₃ se décompose."],
      ["CaCO₃(s) ⇌ CaO(s) + CO₂(g): on ajoute du CaCO₃ solide", 2, "CaCO₃ est solide: il n’apparaît pas dans K<sub>c</sub> = [CO₂], donc Q<sub>r</sub> ne change pas."],
      ["N₂O₄ ⇌ 2 NO₂ (ΔH &gt; 0): on chauffe", 0, "La réaction est endothermique: chauffer favorise le sens direct (et K augmente)."],
      ["N₂O₄ ⇌ 2 NO₂: on diminue le volume", 1, "Quand on comprime, le système évolue vers moins de moles de gaz: de 2 NO₂ à 1 N₂O₄."],
      ["PCl₅ ⇌ PCl₃ + Cl₂: on ajoute du Cl₂", 1, "Quand on ajoute un produit, Q<sub>r</sub> devient supérieur à K: Cl₂ est consommé et PCl₅ se forme."],
      ["2 SO₂ + O₂ ⇌ 2 SO₃ (ΔH &lt; 0): on refroidit", 0, "La réaction est exothermique: refroidir favorise le sens qui libère de l’énergie thermique, le sens direct (et K augmente)."],
      ["2 SO₂ + O₂ ⇌ 2 SO₃: on ajoute un gaz inerte à volume constant", 2, "À volume constant, le gaz inerte ne modifie aucune concentration ni aucune pression partielle."],
      ["N₂O₄ ⇌ 2 NO₂: on ajoute de l’argon à pression totale constante", 0, "À pression totale constante, le volume du récipient augmente: les pressions partielles diminuent, comme lors d’une détente, et le système évolue vers plus de moles de gaz (2 NO₂)."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: on ajoute de l’argon à pression totale constante", 1, "À pression totale constante, le volume du récipient augmente: les pressions partielles diminuent, comme lors d’une détente, et le système évolue vers plus de moles de gaz (4 de réactifs contre 2)."]],
    find: null,
  },
  isomeria: {
    q: x => `${cap(x)}: quel type de stéréoisomérie?`,
    cats: ["Cis-trans (Z/E)", "Énantiomérie (carbone asymétrique)", "Aucune"],
    why: ["Double liaison C=C avec deux groupes différents sur chaque carbone.", "Un carbone lié à quatre groupes différents.", "Aucune des deux conditions n’est remplie."],
    items: [["le but-2-ène", 0], ["le 1,2-dichloroéthène", 0], ["le pent-2-ène", 0], ["le butan-2-ol", 1], ["l’acide lactique (acide 2-hydroxypropanoïque)", 1],
      ["le 2-chlorobutane", 1], ["l’alanine (acide 2-aminopropanoïque)", 1], ["le propène", 2], ["le but-1-ène", 2], ["le propan-2-ol", 2], ["l’éthanol", 2]],
    find: null,
  },
  isomeria_est: {
    q: x => `${cap(x)}: de quel type d’isomérie de constitution s’agit-il?`,
    cats: ["De chaîne", "De position", "De fonction"],
    why: ["", "", ""],
    items: [["le butane et le méthylpropane", 0, "C₄H₁₀: chaîne linéaire contre chaîne ramifiée; aucun des deux n’a de groupe caractéristique."],
      ["le pentane et le 2,2-diméthylpropane", 0, "C₅H₁₂: le squelette carboné change (linéaire et très ramifié)."],
      ["l’hexane et le 2-méthylpentane", 0, "C₆H₁₄: le squelette carboné change."],
      ["le propan-1-ol et le propan-2-ol", 1, "C₃H₈O: le même groupe OH, sur le carbone 1 ou sur le carbone 2."],
      ["le but-1-ène et le but-2-ène", 1, "C₄H₈: la même double liaison, à une autre position de la chaîne."],
      ["le 1-chloropropane et le 2-chloropropane", 1, "C₃H₇Cl: le même Cl, sur un autre carbone."],
      ["la pentan-2-one et la pentan-3-one", 1, "C₅H₁₀O: le même groupe carbonyle de cétone, sur le carbone 2 ou sur le carbone 3."],
      ["l’éthanol et le méthoxyméthane", 2, "C₂H₆O: un alcool (–OH) et un étheroxyde (–O–): groupe caractéristique différent."],
      ["le propanal et la propanone", 2, "C₃H₆O: un aldéhyde (–CHO) et une cétone (–CO–)."],
      ["l’acide propanoïque et l’éthanoate de méthyle", 2, "C₃H₆O₂: un acide carboxylique (–COOH) et un ester (–COO–)."],
      ["le butan-1-ol et l’éthoxyéthane", 2, "C₄H₁₀O: un alcool et un étheroxyde."],
      ["l’acide éthanoïque et le méthanoate de méthyle", 2, "C₂H₄O₂: un acide carboxylique et un ester."]],
    find: null,
  },
  reacorg: {
    q: x => `${x}: de quel type de réaction s’agit-il?`,
    cats: ["Substitution", "Addition", "Élimination", "Condensation", "Oxydation"],
    why: ["Un atome ou un groupe est remplacé par un autre et la chaîne carbonée ne s’allonge pas (même s’il se forme de l’eau, comme dans la nitration, où NO₂ prend la place d’un H).", "Une liaison multiple s’ouvre et des atomes s’ajoutent.", "Une petite molécule est éliminée et une liaison multiple apparaît.", "Deux molécules organiques s’unissent en une plus grande (par un pont –COO– ou –CONH–) avec perte d’eau.", "Le nombre d’oxydation du carbone augmente."],
    items: [["CH₄ + Cl₂ → CH₃Cl + HCl", 0], ["C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (nitration du benzène)", 0], ["CH₃CH₂Br + HO⁻ → CH₃CH₂OH + Br⁻", 0],
      ["CH₂=CH₂ + H₂ → CH₃–CH₃", 1], ["CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br", 1], ["CH₂=CH–CH₃ + HBr → CH₃–CHBr–CH₃", 1],
      ["CH₃–CH₂OH → CH₂=CH₂ + H₂O", 2], ["CH₃–CHBr–CH₃ → CH₂=CH–CH₃ + HBr", 2],
      ["CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O", 3], ["Formation d’une liaison peptidique entre deux acides aminés", 3],
      ["CH₃–CH₂OH → CH₃–CHO", 4], ["CH₃–CH(OH)–CH₃ → CH₃–CO–CH₃", 4]],
    find: null,
  },
  re_q: (re) => `Compléter la réaction: ${re} → … Quel produit organique majoritaire obtient-on?`,
  re_s: (re, ok, why) => `${re} → <b>${ok}</b>. ${why}`,
  // [réactifs et conditions, bon produit, deux distracteurs du même type, la règle appliquée]
  re_pr: [["CH₂=CH–CH₃ (propène) + HBr", "2-bromopropane", "1-bromopropane", "1,2-dibromopropane", "Addition sur un alcène dissymétrique: H se fixe sur le carbone qui porte déjà le plus de H (règle de Markovnikov) et Br sur le carbone central."],
    ["CH₂=CH–CH₃ (propène) + H₂O, en présence de H⁺", "propan-2-ol", "propan-1-ol", "propanal", "Hydratation (addition) selon la règle de Markovnikov: OH se fixe sur le carbone central."],
    ["CH₂=CH–CH₂–CH₃ (but-1-ène) + HCl", "2-chlorobutane", "1-chlorobutane", "1,2-dichlorobutane", "Addition selon la règle de Markovnikov: H sur C1, qui porte déjà deux H; Cl sur C2."],
    ["CH₃–CH(OH)–CH₂–CH₃ (butan-2-ol) + H₂SO₄ concentré, à chaud", "but-2-ène", "but-1-ène", "butanone", "Élimination (déshydratation): on obtient surtout l’alcène le plus substitué (règle de Zaïtsev)."],
    ["CH₃–CH(OH)–CH₃ (propan-2-ol) + K₂Cr₂O₇ en milieu acide", "propanone", "propanal", "acide propanoïque", "Oxydation d’un alcool secondaire: elle donne une cétone, et s’arrête là."],
    ["CH₃–CH₂–CH₂OH (propan-1-ol) + K₂Cr₂O₇ en milieu acide, en excès", "acide propanoïque", "propanone", "propène", "Oxydation d’un alcool primaire: aldéhyde puis, avec un excès d’oxydant, acide carboxylique."],
    ["CH₃–CH₂OH (éthanol) + CH₃–COOH (acide éthanoïque), avec H₂SO₄", "éthanoate d’éthyle (et eau)", "éthanal", "éthoxyéthane", "Estérification (condensation): acide + alcool → ester + eau."],
    ["CH₃–CH=CH–CH₃ (but-2-ène) + H₂, avec Ni", "butane", "but-1-ène", "butan-2-ol", "Hydrogénation (addition): la double liaison est saturée."],
    ["CH₃–CH₂Br (bromoéthane) + KOH dans l’eau", "éthanol", "éthène", "éthanal", "Substitution: dans l’eau, HO⁻ prend la place de Br et on obtient un alcool."],
    ["CH₃–CH₂Br (bromoéthane) + KOH dans l’éthanol, à chaud", "éthène", "éthanol", "éthane", "Élimination: dans l’alcool et à chaud, la base arrache HBr et on obtient un alcène."],
    ["CH₂=CH₂ (éthène) + Br₂", "1,2-dibromoéthane", "bromoéthane", "1,1-dibromoéthane", "Addition d’un dihalogène: un Br sur chaque carbone de la double liaison."],
    ["CH₃–COOH (acide éthanoïque) + NaOH", "éthanoate de sodium (et eau)", "éthanol", "éthanoate d’éthyle", "Réaction acide-base: l’acide carboxylique cède son H⁺ et il reste le sel, un carboxylate."]],
  // deux critères dans deux questions : comment il se forme (addition / condensation) et d’où il vient (naturel / synthétique)
  polimero: {
    q: x => `${cap(x)}: polymère d’addition ou de condensation?`,
    cats: ["Polymère d’addition", "Polymère de condensation"],
    why: ["Monomères à double liaison qui s’unissent sans perdre d’atomes.", "Monomères à deux groupes caractéristiques qui s’unissent en perdant de l’eau (c’est aussi le cas des polymères naturels: protéines, cellulose, amidon et ADN)."],
    items: [["le polyéthylène", 0], ["le PVC", 0], ["le polystyrène", 0], ["le PTFE (Téflon)", 0], ["le polypropylène", 0], ["le caoutchouc naturel (polyisoprène)", 0],
      ["le PET (polyester)", 1], ["le nylon", 1], ["la bakélite", 1], ["la cellulose", 1], ["l’amidon", 1], ["les protéines", 1], ["l’ADN", 1]],
    find: null,
  },
  po_q: (pol) => `De quel(s) monomère(s) provient le polymère ${pol}?`,
  po_s: (pol, ok, why) => `${pol}: <b>${ok}</b>. ${why}`,
  // [polymère (motif), monomère(s), deux distracteurs du même type, comment on retrouve le monomère]
  po_mon: [["[–CH₂–CH₂–]ₙ (polyéthylène)", "éthène, CH₂=CH₂", "éthane, CH₃–CH₃", "éthyne, CH≡CH", "Polymère d’addition: on rétablit la double liaison entre les deux carbones du motif."],
    ["[–CH₂–CHCl–]ₙ (PVC)", "chloroéthène, CH₂=CHCl", "chloroéthane, CH₃–CH₂Cl", "1,2-dichloroéthène, CHCl=CHCl", "Addition: on rétablit la double liaison; le Cl reste sur l’un des carbones."],
    ["[–CF₂–CF₂–]ₙ (PTFE)", "tétrafluoroéthène, CF₂=CF₂", "tétrafluoroéthane, CHF₂–CHF₂", "1,1-difluoroéthène, CH₂=CF₂", "Addition: on rétablit la double liaison entre les deux carbones."],
    ["[–CH₂–CH(CH₃)–]ₙ (polypropylène)", "propène, CH₂=CH–CH₃", "propane, CH₃–CH₂–CH₃", "propyne, CH≡C–CH₃", "Addition: la double liaison était entre les deux carbones de la chaîne; le CH₃ reste en ramification."],
    ["[–CH₂–CH(C₆H₅)–]ₙ (polystyrène)", "styrène, CH₂=CH–C₆H₅", "benzène, C₆H₆", "éthylbenzène, CH₃–CH₂–C₆H₅", "Addition: on rétablit la double liaison dans la chaîne; le cycle reste en ramification."],
    ["[–CO–(CH₂)₄–CO–NH–(CH₂)₆–NH–]ₙ (nylon 6,6)", "acide hexanedioïque et hexane-1,6-diamine", "acide hexanoïque et hexylamine", "hexane et ammoniac", "Condensation: on coupe chaque liaison amide –CO–NH– et on rend le –OH au CO (on obtient le diacide) et le –H au NH (on obtient la diamine)."],
    ["[–CO–C₆H₄–CO–O–CH₂–CH₂–O–]ₙ (PET)", "acide benzène-1,4-dicarboxylique (téréphtalique) et éthane-1,2-diol", "acide benzoïque et éthanol", "benzène et éthane-1,2-diol", "Condensation: on coupe chaque liaison ester –CO–O– et on rend le –OH au CO (diacide) et le –H au O (diol)."],
    ["[–NH–CH(CH₃)–CO–]ₙ (un polypeptide)", "alanine (acide 2-aminopropanoïque)", "propanamide", "acide propanoïque", "Condensation: on coupe chaque liaison peptidique –CO–NH– et on rend le –OH et le –H: on obtient un acide aminé."]],
  polimero_origen: {
    q: x => `${cap(x)}: polymère naturel ou synthétique?`,
    cats: ["Naturel", "Synthétique"],
    why: ["Polymère produit par les êtres vivants.", "Polymère fabriqué dans l’industrie à partir de monomères, presque toujours issus du pétrole."],
    items: [["la cellulose", 0], ["l’amidon", 0], ["les protéines", 0], ["l’ADN", 0], ["le caoutchouc naturel", 0],
      ["le polyéthylène", 1], ["le PVC", 1], ["le nylon", 1], ["le PET", 1], ["le PTFE (Téflon)", 1], ["la bakélite", 1]],
    find: null,
  },
  bo_q: [(n2, n1) => `Quelle longueur d’onde (nm) l’atome d’hydrogène émet-il lors de la transition du niveau n = ${n2} au niveau n = ${n1}? (R<sub>H</sub> = 1,097 × 10⁷ m⁻¹)`,
    (n2, n1) => `Quelle énergie (eV) a le photon émis par l’atome d’hydrogène lors de la transition du niveau n = ${n2} au niveau n = ${n1}? (E<sub>n</sub> = −13,6/n² eV)`,
    (n) => `Quelle énergie (eV) faut-il fournir pour ioniser un atome d’hydrogène à partir du niveau n = ${n}?`],
  bo_s: [(n2, n1, inv, lm, r) => `n₁ = ${n1} (niveau d’arrivée), n₂ = ${n2} (niveau de départ). 1/λ = 1,097 × 10⁷ × (1/${n1}² − 1/${n2}²) = ${inv} m⁻¹, donc λ = 1/(${inv}) = ${lm} m = <b>${r} nm</b>`,
    (n2, n1, d, r) => `ΔE = 13,6 × (1/${n1}² − 1/${n2}²) = 13,6 × ${d} = <b>${r} eV</b>`,
    (n, r) => `Il faut amener l’électron de E = −13,6/${n}² eV jusqu’à E = 0 (électron libre): E = 0 − (−13,6/${n * n}) = <b>${r} eV</b>`],
  cu_q: [(q) => `Le quadruplet de nombres quantiques (n${SC}l${SC}m<sub>l</sub>${SC}m<sub>s</sub>) = (${String(q).split(", ").join(SC)}) est-il possible?`, (n) => `Combien d’électrons le niveau n = ${n} peut-il contenir au maximum?`, (ion, Z) => `Combien d’électrons célibataires l’ion ${ion} (Z = ${Z}) possède-t-il?`],
  cu_o: ["Oui", "Non"],
  cu_s: [(ok, why) => `<b>${ok ? "Oui" : "Non"}</b>: ${why}`, (n, r) => `2n² = 2 × ${n}² = <b>${r}</b>`, (at, Z, ca, ion, s4, lost, c, dk, r) => `${at} (Z = ${Z}): ${ca}. L’ion ${ion} perd d’abord ${s4 === 1 ? "l’électron 4s" : "les deux électrons 4s"}${lost ? ` puis ${lost === 1 ? "un" : "deux"} des électrons 3d` : ""}: ${c}. ` +
    (dk <= 5 ? `${dk} ${pl(dk, "électron", "électrons")} dans cinq cases d, un par case (règle de Hund)` : dk === 10 ? "10 électrons dans cinq cases d: toutes pleines, chaque électron est apparié" : `${dk} électrons dans cinq cases d: ${dk - 5} ${pl(dk - 5, "case avec deux électrons", "cases avec deux électrons")} et ${10 - dk} avec un seul électron`) + `: <b>${r}</b> ${pl(r, "électron célibataire", "électrons célibataires")}`],
  pe_q: (list, w) => `Parmi les espèces isoélectroniques ${list}, laquelle a le ${w} rayon?`,
  pe_s: (s, r, big) => `Les quatre ont le même nombre d’électrons (isoélectroniques): c’est le nombre de protons qui décide, ${s.map(([x, z]) => `${x} (Z = ${z})`).join(", ")}. Plus il y a de protons, plus le nuage électronique est attiré et plus le rayon est petit: ${big ? "le plus grand est celui qui a le moins de protons" : "le plus petit est celui qui a le plus de protons"}, <b>${r}</b>`,
  pe_q2: (a, b) => `Quel élément a la plus grande énergie de première ionisation: ${a} ou ${b}?`,
  pe_s2: (r, why) => `${cap(why)} C’est donc <b>${r}</b> qui a la plus grande.`,
  // [élément 1, élément 2, celui qui l’emporte (0 ou 1), pourquoi]
  pe_ei: [["N", "O", 0, "N: 2p³, un électron dans chaque orbitale 2p; dans O (2p⁴), deux électrons partagent une orbitale, se repoussent et l’un d’eux part plus facilement (anomalie du groupe 15 au groupe 16)."],
    ["Be", "B", 0, "Be: on arrache un électron 2s; dans B, un électron 2p, d’énergie plus élevée et écranté par les électrons 2s (anomalie du groupe 2 au groupe 13)."],
    ["P", "S", 0, "P: 3p³, un électron dans chaque orbitale 3p; dans S (3p⁴), deux électrons partagent une orbitale et se repoussent (anomalie du groupe 15 au groupe 16)."],
    ["Mg", "Al", 0, "Mg: on arrache un électron 3s; dans Al, un électron 3p, d’énergie plus élevée et écranté par les électrons 3s (anomalie du groupe 2 au groupe 13)."],
    ["Na", "K", 0, "même groupe: l’électron de K est sur le niveau 4, plus loin du noyau que l’électron 3s de Na."],
    ["F", "Cl", 0, "même groupe: l’électron de F est sur le niveau 2, beaucoup plus près du noyau."],
    ["Mg", "Ca", 0, "même groupe: Ca a un niveau de plus (4s) et son électron est plus loin."],
    ["C", "N", 1, "même période et pas d’anomalie: N a un proton de plus sur le même niveau, donc une charge nucléaire effective Z* plus grande."],
    ["O", "F", 1, "même période et pas d’anomalie: F a une charge nucléaire effective Z* plus grande sur les électrons 2p."],
    ["Si", "P", 1, "même période et pas d’anomalie: P a une charge nucléaire effective Z* plus grande sur les électrons 3p."],
    ["Li", "Be", 1, "même période: Be a une charge nucléaire effective Z* plus grande et son électron 2s est plus attiré."],
    ["Ne", "Na", 0, "Ne a sa couche 2 complète; l’électron de Na est seul sur un nouveau niveau (3s) et part facilement."]],
  pe_q3: (list) => `Voici les énergies d’ionisation successives (kJ·mol⁻¹) d’un élément: ${list}. Combien d’électrons de valence possède-t-il?`,
  pe_s3: (v, a, b, f, g, el) => `On cherche le saut énorme: de la ${ordF(v)} (${a}) à la ${ordF(v + 1)} (${b}), l’énergie est multipliée par ${String(f).replace(".", ",")}. À partir de là, on arrache des électrons d’une couche interne complète. Il a <b>${v}</b> ${pl(v, "électron", "électrons")} de valence (groupe ${g}: c’est l’élément ${el})`,
  pe_q4: (c) => `Dans quel groupe du tableau périodique se trouve l’élément de configuration ${c}?`,
  pe_s4: (p, bl, val, g) => `Période ${p} (le n le plus élevé); bloc ${bl} (la dernière sous-couche qui se remplit). Électrons de valence: ${val}, donc ` +
    (bl === "s" ? `groupe <b>${g}</b>` : bl === "p" ? `groupe 12 + ${g - 12} = <b>${g}</b>` : `groupe 2 + ${g - 2} = <b>${g}</b>`),
  bh_q: (s, d) => `Calculer l’énergie réticulaire (kJ·mol⁻¹) de ${s} à partir des données (kJ·mol⁻¹): ${d}.`,
  bh_d: (hf, sub, dis, ei, ae, liq) => `ΔH°<sub>f</sub> = ${hf}; sublimation du métal = +${sub}; ${liq ? "½ (vaporisation + dissociation) de Br₂" : "½ dissociation du dihalogène"} = +${dis}; ionisation du métal = +${ei}; affinité électronique A<sub>e</sub> = ${ae}`,
  bh_s: (sub, dis, ei, ae, hf, sum, r) => `La somme des étapes est égale à l’enthalpie de formation: ${sub} + ${dis} + ${ei} + (${ae}) + U = ${hf}. En additionnant les termes connus, ${sum} + U = ${hf}, donc U = ${hf} − ${sum} = <b>${r} kJ·mol⁻¹</b>`,
  // [sel, métal, ΔH°_f, sublimation, nom et valeur de l’étape du non-métal, Ei₁, Ei₂, nom de l’affinité, somme des affinités, comment elle s’écrit dans la somme]
  bh_x: [["CaCl₂", "Ca", -796, 178, "dissociation de Cl₂ (entière: il y a deux Cl)", 243, 590, 1145, "affinité électronique de Cl: A<sub>e</sub> = −349 (par atome)", -698, "2 × (−349)"],
    ["MgF₂", "Mg", -1124, 148, "dissociation de F₂ (entière: il y a deux F)", 158, 738, 1451, "affinité électronique de F: A<sub>e</sub> = −328 (par atome)", -656, "2 × (−328)"],
    ["CaO", "Ca", -635, 178, "½ dissociation de O₂", 249, 590, 1145, "première affinité électronique de O = −141; deuxième affinité électronique de O = +798", 657, "[(−141) + 798]"]],
  bh_d2: (hf, met, sub, dl, dis, e1, e2, al) => `ΔH°<sub>f</sub> = ${hf}; sublimation de ${met} = +${sub}; ${dl} = +${dis}; première et deuxième ionisations de ${met} = +${e1} et +${e2}; ${al}`,
  bh_s2: (sub, dis, e1, e2, aes, hf, sum, r) => `Le métal perd deux électrons (deux ionisations) et il y a deux anions ou un anion 2−. La somme des étapes est égale à l’enthalpie de formation: ${sub} + ${dis} + (${e1} + ${e2}) + ${aes} + U = ${hf}. En additionnant les termes connus, ${sum} + U = ${hf}, donc U = ${hf} − ${sum} = <b>${r} kJ·mol⁻¹</b>`,
  hi_q: (m) => `Combien de liaisons σ et π la molécule ${m} possède-t-elle?`, hi_f: ["σ", "π"], hi_s: (w, a, b) => `${w}: <b>${a} σ</b> et <b>${b} π</b>`,
  hi_w: ["CH₄: 4 liaisons C–H, toutes simples (4 σ)", "CH₂=CH₂: 4 C–H (4 σ) et la liaison C=C (1 σ + 1 π)", "H–C≡C–H: 2 C–H (2 σ) et la liaison C≡C (1 σ + 2 π)", "O=C=O: deux doubles liaisons, chacune 1 σ + 1 π",
    "N≡N: une triple liaison, 1 σ + 2 π", "H–C≡N: la liaison H–C (1 σ) et la liaison C≡N (1 σ + 2 π)", "H–O–H: 2 liaisons O–H simples (2 σ)", "H₂C=O: 2 C–H (2 σ) et la liaison C=O (1 σ + 1 π)",
    "CH₂=CH–CH₃: 6 C–H (6 σ), la liaison C–C (1 σ) et la liaison C=C (1 σ + 1 π)", "O=O: une double liaison, 1 σ + 1 π"],
  en_q: [(m, f, M, dh) => `La combustion ${duL(f)} a ΔH = ${dh} kJ·mol⁻¹. Quelle énergie (kJ) la combustion de ${m} g libère-t-elle? (M = ${M} g·mol⁻¹)`,
    (dh, dn, T) => `Une réaction a ΔH = ${dh} kJ et Δn(gaz) = ${dn}. Que vaut ΔU (kJ) à ${T} K? (R = 8,314 J·mol⁻¹·K⁻¹)`,
    (m, dT, n) => `Quand on dissout ${n} mol d’un sel dans ${m} g d’eau, la température augmente de ${dT} °C. Que vaut l’enthalpie de dissolution ΔH (kJ·mol⁻¹)? (c = 4,18 J·g⁻¹·°C⁻¹; prendre comme masse celle de l’eau)`],
  en_s: [(m, M, n, dh, r) => `n = m/M = ${m}/${M} = ${n} mol; Q = n × |ΔH| = ${n} × ${dh} = <b>${r} kJ</b>`,
    (dn, T, x, dh, r) => `R = 8,314 × 10⁻³ kJ·mol⁻¹·K⁻¹. Δn RT = ${par(dn)} × 8,314 × 10⁻³ × ${T} = ${x} kJ; ΔU = ΔH − Δn RT = ${dh} − ${par(x)} = <b>${r} kJ</b>`,
    (m, dT, q, qk, n, r) => `Q = m c ΔT = ${m} × 4,18 × ${dT} = ${q} J = ${qk} kJ, reçus par l’eau; la réaction les cède: ΔH = −Q/n = −${qk}/${n} = <b>${r} kJ·mol⁻¹</b>`],
  he_q: [(eq, d) => `${eq}. Calculer ΔH (kJ) à partir des enthalpies standard de formation (kJ·mol⁻¹): ${d}.`, (eq, d) => `${eq}. Estimer ΔH (kJ) à partir des énergies de liaison (kJ·mol⁻¹): ${d}.`,
    (eq, d, form) => `Calculer ΔH (kJ) de la réaction ${form ? "de formation " : ""}${eq} en combinant ces enthalpies de combustion (kJ·mol⁻¹): ${d}.`],
  he_s: [(sp, P, sr, Rr, r) => `ΔH = Σ n ΔH°<sub>f</sub>(produits) − Σ n ΔH°<sub>f</sub>(réactifs) = [${xx(sp)}] − [${xx(sr)}] = ${P} − (${Rr}) = <b>${r} kJ</b> (les corps simples comptent pour 0)`,
    (ro, Ro, fo, Fo, r) => `Liaisons rompues: ${xx(ro)} = ${Ro} kJ. Liaisons formées: ${xx(fo)} = ${Fo} kJ. ΔH ≈ rompues − formées = ${Ro} − ${Fo} = <b>${r} kJ</b>`,
    (re, pr, comb, subs, r) => `Les réactifs de la réaction cherchée (${re}) brûlent tels quels: on additionne leurs combustions, multipliées par leur nombre stœchiométrique. Le produit (${pr}) se forme: sa combustion est inversée (elle change de signe). O₂, CO₂ et H₂O en trop se simplifient. ΔH = ${xx(comb)} = ${xx(subs)} = <b>${r} kJ</b>`],
  gi_q: [(dh, ds, T) => `Une réaction a ΔH = ${dh} kJ et ΔS = ${ds} J·K⁻¹. Que vaut ΔG (kJ) à ${T} K?`,
    (dh, ds) => `Une réaction a ΔH = ${dh} kJ et ΔS = ${ds} J·K⁻¹. À quelle température (K) sa spontanéité change-t-elle?`,
    (dh, ds) => `Une réaction a ΔH ${dh} 0 et ΔS ${ds} 0. Quand est-elle spontanée?`],
  gi_o: ["Toujours", "Jamais", "À basse température", "À haute température"],
  gi_s: [(ds, dsk, dh, T, tds, r, rs) => `On convertit ΔS en kJ·K⁻¹: ${ds} J·K⁻¹ = ${dsk} kJ·K⁻¹. ΔG = ΔH − TΔS = ${dh} − ${T} × ${par(dsk)} = ${dh} − ${par(tds)} = <b>${rs != null ? rs : String(r).replace(".", ",").replace("-", "−")} kJ</b> ${r < 0 ? "(spontanée)" : "(non spontanée)"}`,
    (dhj, ds, r, low) => `Elle change quand ΔG = 0: T = ΔH/ΔS, avec ΔH en J: T = ${dhj} J / (${ds} J·K⁻¹) = <b>${r} K</b> (${low ? "spontanée en dessous" : "spontanée au-dessus"})`, (k, o) => `ΔG = ΔH − TΔS: <b>${o[k].toLowerCase()}</b>`],
  or_q: (tab, which) => `Pour la réaction A + B → produits, on a mesuré ces vitesses initiales:<br>${mL(tab)}Quel est l’ordre partiel par rapport à ${which}?`,
  or_h: ["Exp."],
  or_x: { 2: "double", 3: "triple" },
  or_s: (x, w, e2, v1, v2, f, r, o, fa) => `On compare les expériences 1 et ${e2}: seule [${w}] change, et elle ${x}. v₀ passe de ${v1} à ${v2}: ${f === 1 ? "elle ne change pas" : `elle est multipliée par ${f}`}. Donc ${x === "double" ? 2 : 3}<sup>${o}</sup> = ${f}, d’où ${o} = <b>${r}</b>`,
  or_q3: (tab) => `Pour la réaction A + B → produits, on a mesuré ces vitesses initiales:<br>${mL(tab)}Déterminer l’ordre partiel par rapport à A (m), l’ordre partiel par rapport à B (n) et la constante de vitesse k (écrire k sans unité).`,
  or_f: ["m (ordre par rapport à A)", "n (ordre par rapport à B)", "k"],
  // unités de k selon l’ordre global, pour que v soit en mol·L⁻¹·s⁻¹
  or_u: ["mol·L⁻¹·s⁻¹", "s⁻¹", "L·mol⁻¹·s⁻¹", "L²·mol⁻²·s⁻¹", "L³·mol⁻³·s⁻¹"],
  or_s3: (m, n, g, v1, k, un) => { const pw = (b, e) => e === 0 ? "" : e === 1 ? b : `${b}<sup>${e}</sup>`, pr = (a, b, j) => [pw(a, m), pw(b, n)].filter(x => x).join(j) || "1";
    return `Loi de vitesse: v = k${m || n ? pr("[A]", "[B]", "") : ""}, d’ordre global ${m} + ${n} = ${g}. Avec l’expérience 1: k = ${m || n ? `v₀/(${pr("[A]", "[B]", "")}) = ${v1}/(${pr("0,1", "0,1", " × ")})` : "v₀"} = <b>${k}</b> ${un} (unité qui donne v en mol·L⁻¹·s⁻¹)`; },
  or_q2: (k, a, m, b, n, A, Bc) => `La loi de vitesse est v = ${k} × [A]${m > 1 ? `<sup>${m}</sup>` : ""}${n > 0 ? `[B]${n > 1 ? `<sup>${n}</sup>` : ""}` : ""}. Quelle est la vitesse (mol·L⁻¹·s⁻¹) pour [A] = ${A} mol·L⁻¹ et [B] = ${Bc} mol·L⁻¹?`,
  or_s2: (k, A, m, Bc, n, r) => `v = ${k} × ${A}${m > 1 ? `<sup>${m}</sup>` : ""}${n > 0 ? ` × ${Bc}${n > 1 ? `<sup>${n}</sup>` : ""}` : ""} = <b>${r} mol·L⁻¹·s⁻¹</b>`,
  ar_q: (ea, t1, t2) => `Une réaction a une énergie d’activation E<sub>a</sub> = ${ea} kJ·mol⁻¹. Par combien la constante de vitesse k est-elle multipliée quand on passe de ${t1} K à ${t2} K? (R = 8,314 J·mol⁻¹·K⁻¹)`,
  ar_s: (t1, t2, d, eaj, l, r) => `E<sub>a</sub> en J·mol⁻¹: ${eaj}. 1/T₁ − 1/T₂ = 1/${t1} − 1/${t2} = ${d} K⁻¹. ln(k₂/k₁) = (${eaj}/8,314) × ${pz(d)} = ${l}, donc k₂/k₁ = e<sup>${l}</sup> = <b>${r}</b>`,
  kc_q: [(eq, conc) => `Le système ${eq} est à l’équilibre, avec ${molL(conc)}. Que vaut K<sub>c</sub>?`,
    (eq, kc, T, dn) => `Pour ${eq}, K<sub>c</sub> = ${kc} à ${T} K (Δn = ${dn}). Que vaut K<sub>p</sub>? (R = 0,082 atm·L·mol⁻¹·K⁻¹)`,
    (k, n0) => `Pour H₂ + I₂ ⇌ 2 HI, K<sub>c</sub> = ${k}. On introduit ${n0} mol de H₂ et ${n0} mol de I₂ dans un récipient de 1 L. Quelle est la concentration (mol·L⁻¹) de HI à l’équilibre?`,
    (n0, V, K) => `On place ${n0} mol de PCl₅ dans un récipient de ${V} L et on chauffe: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), avec K<sub>c</sub> = ${K} à cette température. Quel est le taux de dissociation α de PCl₅, en %?`,
    (two, P, a) => `À une certaine température et sous une pression totale de ${P} atm, ${two ? "N₂O₄ est dissocié à " + a + " % (N₂O₄ ⇌ 2 NO₂)" : "PCl₅ est dissocié à " + a + " % (PCl₅ ⇌ PCl₃ + Cl₂)"}. Que vaut K<sub>p</sub>?`],
  kc_u: (t) => ` Le résultat est de l’ordre de 10<sup>−${t}</sup>: écrire seulement le nombre placé devant × 10<sup>−${t}</sup> (si l’on trouve 7,25 × 10<sup>−${t}</sup>, écrire 7,25).`,
  kc_h: (t) => `Seulement le nombre placé devant × 10⁻${supD(t)}, avec une virgule décimale. Exemple: 7,25`,
  kc_s: [(sub, r) => `K<sub>c</sub> = ${xx(sub)} = <b>${r}</b>`,
    (kc, T, rt, dn, v, r) => `K<sub>p</sub> = K<sub>c</sub> × (RT)<sup>Δn</sup> = ${kc} × (0,082 × ${T})${dn === "1" ? "" : `<sup>${dn}</sup>`} = ${kc} × ${rt}${dn === "1" ? "" : `<sup>${dn}</sup>`} = ${r ? `${v}: écrire <b>${r}</b>` : `<b>${v}</b>`}`,
    (n0, sq, x, r) => `Tableau d’avancement (en mol·L⁻¹, pour H₂, I₂ et HI): état initial (${n0}${SC}${n0}${SC}0), variation (−x${SC}−x${SC}+2x), équilibre (${n0} − x${SC}${n0} − x${SC}2x). K<sub>c</sub> = (2x)²/(${n0} − x)²: les deux membres sont des carrés, donc 2x/(${n0} − x) = √K<sub>c</sub> = ${sq}. Par produit en croix, 2x = ${sq} × ${n0} − ${sq}x, donc x = ${sq} × ${n0}/(2 + ${sq}) = ${x}; [HI] = 2x = <b>${r} mol·L⁻¹</b>`,
    (n0, V, c0, K, disc, sq, d2, al, r) => { const k = c0 === "1" ? "" : c0; return `Concentration initiale: C₀ = n₀/V = ${n0}/${V} = ${c0} mol·L⁻¹. Tableau d’avancement (en mol·L⁻¹), avec x = C₀α: état initial (${c0}${SC}0${SC}0), variation (−${k}α${SC}+${k}α${SC}+${k}α), équilibre (${k ? `${k}(1 − α)` : "1 − α"}${SC}${k}α${SC}${k}α). K<sub>c</sub> = ${k ? `(${k}α)²/[${k}(1 − α)] = ` : ""}${k}α²/(1 − α) = ${K}. Par produit en croix, en regroupant tout dans un membre: ${k}α² + ${K}α − ${K} = 0. α = [−${K} + √(${K}² + 4 × ${c0} × ${K})]/(2 × ${c0}) = (−${K} + √${disc})/${d2} = (−${K} + ${sq})/${d2} = ${al} (la racine négative ne convient pas): <b>${r} %</b>`; },
    (two, a, ra, pa, tot, xr, xp, P, pr, pp, r) => `On part de n₀ mol, avec α = ${a}. À l’équilibre: ${two ? "N₂O₄" : "PCl₅"}, n₀(1 − α) = ${ra}n₀; ${two ? `NO₂, 2n₀α = ${pa}n₀` : `PCl₃ et Cl₂, n₀α = ${pa}n₀ chacun`}; total n₀(1 + α) = ${tot}n₀. Fractions molaires: ${ra}/${tot} = ${xr} et ${pa}/${tot} = ${xp}. Pressions partielles (p<sub>i</sub> = x<sub>i</sub> p, avec p = ${P} atm): ${pr} atm et ${pp} atm. ` +
      (two ? `K<sub>p</sub> = p(NO₂)²/p(N₂O₄) = ${pp}²/${pr} = <b>${r}</b>` : `K<sub>p</sub> = p(PCl₃) × p(Cl₂)/p(PCl₅) = ${pp} × ${pp}/${pr} = <b>${r}</b>`)],
  ks_q: [(f, ks, t) => `${f} a pour produit de solubilité K<sub>s</sub> = ${ks}. Quelle est sa solubilité s? Le résultat est de l’ordre de 10<sup>−${t}</sup> mol·L⁻¹: écrire seulement le nombre placé devant × 10<sup>−${t}</sup> (si l’on trouve s = 7,25 × 10<sup>−${t}</sup> mol·L⁻¹, écrire 7,25).`,
    (f, ks, V1, r1, c1, V2, r2, c2) => `On mélange ${V1} mL d’une solution de ${r1} à ${c1} mol·L⁻¹ avec ${V2} mL d’une solution de ${r2} à ${c2} mol·L⁻¹. Un précipité de ${f} (K<sub>s</sub> = ${ks}) se forme-t-il?`],
  ks_o: ["Oui, il se forme un précipité", "Non, pas de précipité"],
  ks_s: [(kind, ks, k4, r, t) => (kind === 2 ? `Sel de type AB: K<sub>s</sub> = s × s = s², donc s = √(${ks})` : `Sel de type AB₂: K<sub>s</sub> = s × (2s)² = 4s³, donc s = ∛(K<sub>s</sub>/4) = ∛(${k4})`) + ` = ${r} × 10<sup>−${t}</sup> mol·L⁻¹: écrire <b>${r}</b>`,
    (V1, V2, V, i1, c1, a, i2, c2, b, n, q, ks, ok) => `Volume total: ${V1} + ${V2} = ${V} mL. Après le mélange, chaque concentration est diluée: [${i1}] = ${pz(c1)} × ${V1}/${V} = ${a} mol·L⁻¹; [${i2}] = ${pz(c2)} × ${V2}/${V} = ${b} mol·L⁻¹. Q<sub>r</sub> = [${i1}][${i2}]${n === 2 ? "²" : ""} = ${pz(a)} × ${n === 2 ? `(${b})²` : pz(b)} = ${q}; ${ok ? `Q<sub>r</sub> > K<sub>s</sub> = ${ks}: <b>il se forme un précipité</b>` : `Q<sub>r</sub> &lt; K<sub>s</sub> = ${ks}: <b>pas de précipité</b>`}`],
  ph_q: [(f, c) => `Quel est le pH d’une solution de ${f} à ${c} mol·L⁻¹?`, (va, ca, vb, cb) => `On mélange ${va} mL d’acide chlorhydrique à ${ca} mol·L⁻¹ avec ${vb} mL de soude (NaOH) à ${cb} mol·L⁻¹. Quel est le pH du mélange?`],
  ph_s: [(kind, f, z, c, x, p, r) => kind === "a" ? `Acide fort: [H₃O⁺] = ${c} mol·L⁻¹; pH = −log ${x} = <b>${r}</b>`
      : `Base forte${z === 2 ? `: chaque ${f} libère 2 HO⁻, donc [HO⁻] = 2 × ${c} = ${x} mol·L⁻¹` : `: [HO⁻] = ${x} mol·L⁻¹`}; pOH = −log ${x} = ${p}; pH = 14 − ${p} = <b>${r}</b>`,
    (va, ca, na, vb, cb, nb, d, ion, V, conc, p, r) => { ion = HO(ion); return `n(H₃O⁺) = ${va} × ${ca} = ${na} mmol; n(HO⁻) = ${vb} × ${cb} = ${nb} mmol. ` +
      (d ? `Ils réagissent mole à mole et il reste ${d} mmol de ${ion} dans ${va} + ${vb} = ${V} mL: [${ion}] = ${d}/${V} = ${conc} mol·L⁻¹; ` +
        (ion === "HO⁻" ? `pOH = ${p}; pH = 14 − ${p} = <b>${r}</b>` : `pH = −log [H₃O⁺] = <b>${r}</b>`)
        : `Neutralisation exacte: il ne reste que NaCl, qui ne s’hydrolyse pas: pH = <b>${r}</b>`); }],
  db_q: [(f, ka, c) => `Quel est le pH d’une solution ${de(f)} à ${c} mol·L⁻¹ (K<sub>a</sub> = ${ka})?`, (c, ph) => `Une solution d’un acide faible HA à ${c} mol·L⁻¹ a pour pH ${ph}. Quel est son taux d’ionisation (ou de dissociation), en %?`,
    (c, kb) => `Quel est le pH d’une solution d’ammoniac à ${c} mol·L⁻¹ (K<sub>b</sub> = ${kb})?`,
    (c, ph, t) => `Une solution d’un acide faible HA à ${c} mol·L⁻¹ a pour pH ${ph}. Que vaut K<sub>a</sub>? Le résultat est de l’ordre de 10<sup>−${t}</sup>: écrire seulement le nombre placé devant × 10<sup>−${t}</sup>.`],
  db_s: [(ka, c, xa, pc, ok, x, r) => `K<sub>a</sub> = x²/(${c} − x). Avec l’approximation, x ≈ √(K<sub>a</sub> × C) = √(${ka} × ${c}) = ${xa} mol·L⁻¹, soit ${pc} % de C: ` +
      (ok ? `moins de 5 %, l’approximation est valable. [H₃O⁺] = ${xa} mol·L⁻¹` : `plus de 5 %, elle n’est pas valable. Équation du second degré: x² + ${ka} x − ${ka} × ${c} = 0, dont la racine positive est x = ${x} mol·L⁻¹ = [H₃O⁺]`) + `; pH = −log [H₃O⁺] = <b>${r}</b>`,
    (ph, x, c, r) => `[H₃O⁺] = 10<sup>−${ph}</sup> = ${x} mol·L⁻¹ = x; α = x/C = ${pz(x)}/${c} = <b>${r} %</b>`,
    (c, x, p, r) => `Base faible: [HO⁻] = x ≈ √(K<sub>b</sub> × C) = √(1,8 × 10<sup>−5</sup> × ${c}) = ${x} mol·L⁻¹; pOH = ${p}; pH = 14 − ${p} = <b>${r}</b>`,
    (ph, x, c, cx, ka, r, t, pc) => `C’est le problème inverse: cette fois, on connaît x. [H₃O⁺] = 10<sup>−${ph}</sup> = ${x} mol·L⁻¹ = x. D’après le tableau d’avancement, [A⁻] = [H₃O⁺] = x et [HA] = C − x = ${c} − ${x} = ${cx} mol·L⁻¹. K<sub>a</sub> = x²/(C − x) = (${x})²/${cx} = ${ka}: écrire <b>${r}</b> (l’acide est ionisé à ${pc} %)`],
  va_q: [(va, cb, vb, f, p) => `On titre ${va} mL d’une solution de ${f} par de la soude à ${cb} mol·L⁻¹; l’équivalence est atteinte pour ${vb} mL versés. Quelle est la concentration (mol·L⁻¹) de l’acide?`,
    (s) => `Une solution aqueuse de ${s} est-elle acide, neutre ou basique?`, (pka, b, a) => `Une solution tampon a pK<sub>a</sub> = ${pka}, [base] = ${b} mol·L⁻¹ et [acide] = ${a} mol·L⁻¹. Quel est son pH?`,
    (va, ca, cb, vb) => `On titre ${va} mL d’acide chlorhydrique à ${ca} mol·L⁻¹ par de la soude à ${cb} mol·L⁻¹. Quel est le pH après l’ajout de ${vb} mL de soude?`,
    (m, c, v) => `On dissout ${m} g de soude commerciale (NaOH contenant des impuretés) dans de l’eau et on titre la solution par de l’acide chlorhydrique à ${c} mol·L⁻¹: l’équivalence est atteinte pour ${v} mL versés. Quelle est la pureté en NaOH (%) de la soude commerciale? (M(NaOH) = 40,0 g·mol⁻¹)`],
  va_o: ["Acide", "Neutre", "Basique"],
  va_s: [(f, p, cb, vb, nb, na, va, r) => `n(HO⁻) = C × V = ${cb} × ${vb} = ${nb} mol. ${p === 2 ? `Chaque ${f} cède 2 H⁺: n(${f}) = n(HO⁻)/2 = ${na} mol` : `Chaque ${f} cède 1 H⁺: n(${f}) = ${na} mol`}; C = n/V = ${na}/${va} = <b>${r} mol·L⁻¹</b>`,
    (k, why) => `<b>${["Acide", "Neutre", "Basique"][k]}</b>: ${why}`,
    (pka, b, a, lg, r) => `pH = pK<sub>a</sub> + log([base]/[acide]) = ${pka} + log(${b}/${a}) ${b === a ? "=" : "≈"} ${pka} + ${par(lg)} = <b>${r}</b>`,
    (va, ca, na, vb, cb, nb, d, ion, V, conc, p, r) => { ion = HO(ion); return `n(H₃O⁺) = ${va} × ${ca} = ${na} mmol; n(HO⁻) = ${vb} × ${cb} = ${nb} mmol. ` +
      (d ? `Ils réagissent mole à mole et il reste ${d} mmol de ${ion} dans ${va} + ${vb} = ${V} mL: [${ion}] = ${d}/${V} = ${conc} mol·L⁻¹; ` + (ion === "HO⁻" ? `pOH = ${p}; pH = 14 − ${p} = <b>${r}</b>` : `pH = −log [H₃O⁺] = <b>${r}</b>`)
        : `C’est l’équivalence: il ne reste que NaCl, qui ne s’hydrolyse pas: pH = <b>${r}</b>`); },
    (c, v, n, mm, m, r) => `n(HCl) = C × V = ${c} × ${v} = ${n} mol = n(NaOH) (ils réagissent mole à mole). m(NaOH) = n × M = ${pz(n)} × 40,0 = ${mm} g. Pureté = ${mm}/${m} × 100 % = <b>${r} %</b>`],
  hi_sal: [["NaCl", 1, "sel d’un acide fort et d’une base forte: pas d’hydrolyse."], ["CH₃COONa (acétate de sodium)", 2, "l’ion acétate s’hydrolyse et donne HO⁻."], ["NH₄Cl", 0, "l’ion NH₄⁺ s’hydrolyse et donne H₃O⁺."],
    ["KNO₃", 1, "sel d’un acide fort et d’une base forte."], ["Na₂CO₃", 2, "l’ion carbonate s’hydrolyse et donne HO⁻."], ["NaClO (eau de Javel)", 2, "l’ion hypochlorite s’hydrolyse et donne HO⁻."],
    ["NH₄NO₃", 0, "l’ion NH₄⁺ s’hydrolyse et donne H₃O⁺; NO₃⁻ provient d’un acide fort."], ["KCN", 2, "CN⁻, base conjuguée de l’acide faible HCN, s’hydrolyse et donne HO⁻."], ["NaF", 2, "F⁻, base conjuguée de HF, s’hydrolyse et donne HO⁻."],
    ["K₂SO₄", 1, "sel d’un acide fort et d’une base forte: ni K⁺ ni SO₄²⁻ ne s’hydrolysent."], ["CaCl₂", 1, "sel d’un acide fort et d’une base forte."], ["NaHCO₃ (hydrogénocarbonate de sodium)", 2, "HCO₃⁻ se comporte comme une base et donne HO⁻ (pH ≈ 8,3)."]],
  hl_q: (s, c, par_, k, bas) => `Quel est le pH d’une solution de ${s} à ${c} mol·L⁻¹? (${bas ? "K<sub>a</sub>" : "K<sub>b</sub>"} de ${par_} = ${k}; K<sub>e</sub> = 10<sup>−14</sup>)`,
  hl_s: (ion, esp, bas, par_, k, K, c, x, p, r) => `L’ion ${esp} ne s’hydrolyse pas; l’ion ${ion}, si: c’est ${bas ? "une base faible" : "un acide faible"}. ${bas ? `K<sub>b</sub> = K<sub>e</sub>/K<sub>a</sub>` : `K<sub>a</sub> = K<sub>e</sub>/K<sub>b</sub>`} = 10<sup>−14</sup>/${pz(k)} = ${K}. ` +
    `On procède comme pour ${bas ? "une base faible" : "un acide faible"}: ${bas ? "[HO⁻]" : "[H₃O⁺]"} = √(${K} × ${c}) = ${x} mol·L⁻¹; ` + (bas ? `pOH = ${p}; pH = 14 − ${p} = <b>${r}</b> (basique)` : `pH = <b>${r}</b> (acide)`),
  rx_q: [(el, sp) => `Quel est le nombre d’oxydation ${duL(el)} dans ${sp}? (s’il est négatif, écrire le signe moins; s’il est positif, le nombre suffit)`, (a, b) => `Dans la demi-équation ${a} → ${b}, combien d’électrons chaque atome de l’élément qui change de nombre d’oxydation échange-t-il?`,
    (sk, med, sp) => `Ajuster par la méthode des demi-équations électroniques, en milieu ${med}: ${sk}. Dans l’équation ajustée, avec les plus petits nombres stœchiométriques entiers, quel est le nombre stœchiométrique de ${sp}?`,
    (V, vd, vt, c, v) => `On titre ${V} mL d’une solution de ${vd} par une solution de ${vt} à ${c} mol·L⁻¹ en milieu acide; l’équivalence est atteinte pour ${v} mL versés. Quelle est la concentration (mol·L⁻¹) en ${vd}?`],
  rx_s: [(sp, eq, r) => `Dans ${sp}, la somme des nombres d’oxydation est égale à la charge de l’espèce (0): ${xx(eq)}, donc x = <b>${sg(r)}</b>`,
    (a, b, el, o1, o2, r) => `L’élément ${el} passe de ${sg(o1)} dans ${a} à ${sg(o2)} dans ${b}: son nombre d’oxydation ${o2 < o1 ? "diminue" : "augmente"} de ${r} ${pl(r, "unité", "unités")}, donc il ${o2 < o1 ? "gagne" : "perd"} <b>${r} ${pl(r, "électron", "électrons")}</b> (${o2 < o1 ? "il est réduit" : "il est oxydé"})`,
    (red, ox, eq, sp, n) => `Réduction: ${red}. Oxydation: ${ox}. En additionnant (les électrons se simplifient) et en simplifiant ce qui apparaît des deux côtés: ${eq}. Le nombre stœchiométrique de ${sp} est <b>${n}</b>`,
    (eq, vt, vd, rt, c, v, nt, nd, V, r) => `Équation de la réaction de titrage: ${eq}. n(${vt}) = C × V = ${c} × ${v} = ${nt} mol; pour 1 mol de ${vt}, ${rt} mol de ${vd} réagissent: n(${vd}) = ${rt} × (${nt}) = ${nd} mol; C = n/V = ${nd}/${V} = <b>${r} mol·L⁻¹</b>`],
  // [équation non ajustée, milieu, demi-équation de réduction (avec le facteur), d’oxydation (avec le facteur), équation ajustée, [[espèce, nombre stœchiométrique], …]]
  rx_aj: [["MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺", "acide", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (×1)", "Fe²⁺ → Fe³⁺ + e⁻ (×5)", "MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O", [["H⁺", 8], ["Fe²⁺", 5], ["H₂O", 4]]],
    ["Cr₂O₇²⁻ + I⁻ → Cr³⁺ + I₂", "acide", "Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O (×1)", "2 I⁻ → I₂ + 2 e⁻ (×3)", "Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O", [["H₂O", 7], ["H⁺", 14], ["I⁻", 6], ["I₂", 3]]],
    ["Cu + NO₃⁻ → Cu²⁺ + NO", "acide", "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O (×2)", "Cu → Cu²⁺ + 2 e⁻ (×3)", "3 Cu + 2 NO₃⁻ + 8 H⁺ → 3 Cu²⁺ + 2 NO + 4 H₂O", [["H⁺", 8], ["H₂O", 4], ["Cu", 3]]],
    ["MnO₄⁻ + H₂O₂ → Mn²⁺ + O₂", "acide", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (×2)", "H₂O₂ → O₂ + 2 H⁺ + 2 e⁻ (×5)", "2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O (sur les 16 H⁺, on simplifie les 10 qui apparaissent à droite)", [["O₂", 5], ["H⁺", 6], ["H₂O", 8]]],
    ["MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ + CO₂", "acide", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (×2)", "C₂O₄²⁻ → 2 CO₂ + 2 e⁻ (×5)", "2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O", [["CO₂", 10], ["H⁺", 16], ["H₂O", 8]]],
    ["MnO₄⁻ + Cl⁻ → Mn²⁺ + Cl₂", "acide", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (×2)", "2 Cl⁻ → Cl₂ + 2 e⁻ (×5)", "2 MnO₄⁻ + 10 Cl⁻ + 16 H⁺ → 2 Mn²⁺ + 5 Cl₂ + 8 H₂O", [["Cl₂", 5], ["Cl⁻", 10], ["H₂O", 8]]],
    ["Ag + NO₃⁻ → Ag⁺ + NO", "acide", "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O (×1)", "Ag → Ag⁺ + e⁻ (×3)", "3 Ag + NO₃⁻ + 4 H⁺ → 3 Ag⁺ + NO + 2 H₂O", [["H⁺", 4], ["Ag", 3], ["H₂O", 2]]],
    ["MnO₄⁻ + SO₃²⁻ → MnO₂ + SO₄²⁻", "basique", "MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 HO⁻ (×2)", "SO₃²⁻ + 2 HO⁻ → SO₄²⁻ + H₂O + 2 e⁻ (×3)", "2 MnO₄⁻ + 3 SO₃²⁻ + H₂O → 2 MnO₂ + 3 SO₄²⁻ + 2 HO⁻ (on simplifie 3 H₂O et 6 HO⁻ de chaque côté)", [["HO⁻", 2], ["SO₃²⁻", 3], ["H₂O", 1]]],
    ["Cl₂ → Cl⁻ + ClO₃⁻ (dismutation)", "basique", "Cl₂ + 2 e⁻ → 2 Cl⁻ (×5)", "Cl₂ + 12 HO⁻ → 2 ClO₃⁻ + 6 H₂O + 10 e⁻ (×1)", "6 Cl₂ + 12 HO⁻ → 10 Cl⁻ + 2 ClO₃⁻ + 6 H₂O; en divisant par 2, 3 Cl₂ + 6 HO⁻ → 5 Cl⁻ + ClO₃⁻ + 3 H₂O", [["Cl⁻", 5], ["HO⁻", 6], ["Cl₂", 3]]]],
  pi_q: [(c, a) => `Calculer la f.é.m. standard (V) d’une pile formée à partir des couples ${c} et ${a} (le premier constitue la cathode).`,
    (m, ion) => `${cap(le(m))} réagit-il spontanément avec une solution contenant des ions ${ion} dans les conditions standard?`,
    (rx, n, e) => `La pile fondée sur la réaction ${rx} a E° = ${e} V et échange ${n} électrons par mole de réaction. Que vaut ΔG° (kJ)? (F = 96485 C·mol⁻¹)`,
    (c, ec, a, ea) => `On réalise une pile dans les conditions standard avec les couples ${c} (E° = ${ec} V) et ${a} (E° = ${ea} V). Quel est son schéma conventionnel?`],
  pi_e: (list) => ` (E°: ${list})`,   // crochet de gen/quim12.js : la liste des potentiels ajoutée à pi_q[0] et pi_q[1]
  pi_n: (red, ox, n) => `. Demi-équations: à la cathode, ${red}; à l’anode, ${ox}. Schéma conventionnel: ${n}`,
  pi_o: ["Oui", "Non"],
  pi_s: [(c, ec, a, ea, r) => `Cathode (E° le plus élevé, réduction): ${c}, ${ec} V. Anode (oxydation): ${a}, ${ea} V. E°<sub>pile</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = ${ec} − (${ea}) = <b>${r} V</b>`,
    (pc, ec, pa, ea, e, ok) => `Il faudrait que le couple ${pc} soit le siège de la réduction (cathode, ${ec} V) et le couple ${pa} celui de l’oxydation (anode, ${ea} V): E° = ${ec} − (${ea}) = ${e} V, ${ok ? "positive" : "négative"}: <b>${ok ? "oui" : "non"}</b>, la réaction ${ok ? "est" : "n’est pas"} spontanée`,
    (n, e, j, r) => `ΔG° = −n F E° = −${n} × 96485 × ${e} = ${j} J = <b>${r} kJ</b> (en divisant par 1000)`,
    (a, ea, c, ec, ox, red, n) => `Le couple de plus petit E°, ${a} (${ea} V), est le siège de l’oxydation: c’est l’anode (${ox}), placée à gauche. Le couple de plus grand E°, ${c} (${ec} V), est le siège de la réduction: c’est la cathode (${red}), à droite. Une barre verticale sépare chaque métal de son ion et la double barre (‖) représente le pont salin: <b>${n}</b>`],
  fa_q: [(m, z, I, t, fund, M) => `Quelle masse (g) ${de(m)} ${fund ? "obtient-on par électrolyse de son sel fondu" : "se dépose"} avec un courant de ${I} A pendant ${t} min, à partir d’ions de charge +${z}? (M = ${M} g·mol⁻¹; F = 96485 C·mol⁻¹)`,
    (m, z, g, I, fund, M) => `Combien de minutes faut-il pour ${fund ? "obtenir, par électrolyse de son sel fondu," : "déposer"} ${g} g ${de(m)} (ions de charge +${z}) avec un courant de ${I} A? (M = ${M} g·mol⁻¹; F = 96485 C·mol⁻¹)`, (n) => `Quelle charge électrique (C) faut-il pour obtenir ${n} mol de H₂ par électrolyse de l’eau? (F = 96485 C·mol⁻¹)`,
    (h2, I, t) => `Lors de l’électrolyse de l’eau, un courant de ${I} A circule pendant ${t} min. Quel volume (L) de ${h2 ? "H₂ recueille-t-on à la cathode" : "O₂ recueille-t-on à l’anode"}, mesuré à 25 °C et sous 1 atm? (F = 96485 C·mol⁻¹; R = 0,082 atm·L·mol⁻¹·K⁻¹)`,
    (i1, i2, g, m1, m2, M1, M2) => `Deux électrolyseurs montés en série contiennent, l’un, des ions ${i1} et, l’autre, des ions ${i2}. S’il se dépose ${g} g ${de(m1)} dans le premier, combien de grammes ${de(m2)} se déposent dans le second? (M: ${m1} ${M1}; ${m2} ${M2} g·mol⁻¹)`],
  fa_s: [(t, ts, I, Q, ne, z, nm, M, r) => `Δt = ${t} min = ${ts} s. Q = I × Δt = ${I} × ${ts} = ${Q} C; n(e⁻) = Q/F = ${Q}/96485 = ${ne} mol; chaque ion gagne ${z} e⁻: n(métal) = ${ne}/${z} = ${nm} mol; m = n × M = ${pz(nm)} × ${M} = <b>${r} g</b>`,
    (g, M, nm, z, ne, Q, I, ts, r) => `n(métal) = m/M = ${g}/${M} = ${nm} mol; n(e⁻) = ${z} × ${pz(nm)} = ${ne} mol; Q = n(e⁻) × F = ${Q} C; Δt = Q/I = ${Q}/${I} = ${ts} s = <b>${r} min</b>`,
    (n, ne, r) => `Cathode: 2 H₂O + 2 e⁻ → H₂ + 2 HO⁻, donc il faut 2 mol d’électrons par mole de H₂: n(e⁻) = 2 × ${n} = ${ne} mol; Q = n(e⁻) × F = ${ne} × 96485 = <b>${r} C</b>`,
    (h2, t, ts, I, Q, ne, e, ng, r) => `Δt = ${t} min = ${ts} s. Q = I × Δt = ${I} × ${ts} = ${Q} C; n(e⁻) = Q/F = ${Q}/96485 = ${ne} mol. ${h2 ? "Cathode: 2 H₂O + 2 e⁻ → H₂ + 2 HO⁻, soit 2 e⁻ par H₂" : "Anode: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻, soit 4 e⁻ par O₂"}: n = ${ne}/${e} = ${ng} mol. V = nRT/p = ${pz(ng)} × 0,082 × 298/1 = <b>${r} L</b>`,
    (g, M1, n1, z1, ne, z2, n2, M2, r) => `Les deux électrolyseurs sont traversés par la même charge, c’est-à-dire par la même quantité d’électrons. Premier électrolyseur: n = ${g}/${M1} = ${n1} mol; chaque ion gagne ${z1} e⁻: n(e⁻) = ${z1} × ${pz(n1)} = ${ne} mol. Second électrolyseur: chaque ion gagne ${z2} e⁻: n = ${ne}/${z2} = ${n2} mol; m = n × M = ${pz(n2)} × ${M2} = <b>${r} g</b>`],
  // Sorti du code de gen/quim12.js (2026-11-17) : le code passe par l’indice ou par le symbole
  // quim12.cuanticos : pourquoi chaque quadruplet est possible ou non (même ordre que dans le code)
  cu_why: ["l &lt; n et |m<sub>l</sub>| ≤ l.", "l doit être inférieur à n.", "pour l = 2, m<sub>l</sub> va de −2 à +2.", "orbitale 5s.", "orbitale 3d.", "m<sub>s</sub> ne peut valoir que ±½.", "orbitale 4f."],
  pe_w: ["plus grand", "plus petit"],   // quim12.periodica : « laquelle a le plus grand / le plus petit rayon ? »
  // quim12.hibrido (σ et π) : comment s’écrit chaque molécule (même ordre que hi_w)
  hi_m: ["CH₄", "C₂H₄ (éthène)", "C₂H₂ (éthyne)", "CO₂", "N₂", "HCN", "H₂O", "CH₂O (méthanal)", "C₃H₆ (propène)", "O₂"],
  en_f: ["méthane", "propane", "éthanol", "butane", "glucose"],   // quim12.entalpia : combustibles
  // quim12.hess : le graphite dans les équations, « et » entre les réactifs et l’éthanol du tableau de formation
  he_gr: "C(graphite)", he_y: " et ", he_et: "éthanol",
  // quim12.kc : ce qui relie les concentrations de l’énoncé ([2] = avant la dernière de trois) et le K de CaCO₃
  kc_y: [" et ", ", ", " et "], kc_sol: "(les solides n’apparaissent pas)",
  db_f: ["acide acétique", "acide fluorhydrique", "acide hypochloreux", "acide benzoïque"],   // quim12.debil
  rx_ox: "(oxalate)", rx_per: "(c’est un peroxyde)",   // quim12.redox
  pi_hcl: "(acide chlorhydrique)", pi_dan: "(pile Daniell)",   // quim12.pila
  // noms des éléments par symbole (quim12.redox, quim12.pila, quim12.faraday)
  el: { Mn: "manganèse", Cr: "chrome", S: "soufre", N: "azote", Cl: "chlore", O: "oxygène", C: "carbone", Fe: "fer", Zn: "zinc", Cu: "cuivre", Ag: "argent", Mg: "magnésium", Pb: "plomb",
    Ni: "nickel", Au: "or", Al: "aluminium" },
};
// solution des banques (WA.BANK) : « : » avec l’espace fine, comme le reste
for (const k of ["hibrido", "geometria", "polaridad", "bandas", "fuerzas", "chatelier", "isomeria", "isomeria_est", "reacorg", "polimero", "polimero_origen"])
  T[k].sol = (x, c, w) => `${x}: <b>${c}</b>. ${w}`;

// ── Mise en forme de tout ce qui sort de ces textes, hors balises HTML (sauf <b>) ──
// Entiers de 4 chiffres et plus → 1 000 (aucun texte ne porte d’année) ; espace insécable entre un nombre et son
// unité ; « × » à la place du « · » espacé ; espace fine insécable avant ; : ? ! et % collés ; insécable dans « ».
// Même enveloppement que fr/fq10.js (unités de chimie en plus : mol, eV, D).
const UNITS = "(?:[kmµnc]?(?:m|g|L|s|W|J|N|Pa|V|A|C|Hz|mol|eV)|h|min|atm|Ω|°C|K|D)(?![\\wÀ-ÿ’'₀-₉]|<(?!\\/))";   // sans M ni G : « 2 Mg », « 2 Mn²⁺ »
const UNIT = new RegExp("([\\dπ²³⁰¹⁴⁵⁶⁷⁸⁹](?:</?b>)?) (?=" + UNITS + ")", "g");
const g4 = s => s.replace(/(?<![\d,.]|[,.]<b>)\d{4,}(?!\d)/g, n => n.replace(/\B(?=(\d{3})+$)/g, NF));   // comme H.n (WA.H n’existe pas encore au chargement)
const typo = s => g4(s).replace(UNIT, "$1" + NB).replace(/ · /g, " × ")
  .replace(/(?<=\S)(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, NF + ";")
  .replace(/(?<=\S)([:?!])(?=[\s<)]|$)/g, NF + "$1")
  .replace(/(\d)[   ]?%/g, "$1" + NF + "%")
  .replace(/«[   ]?/g, "«" + NB).replace(/[   ]?»/g, NB + "»");
const fx = s => {
  if (Array.isArray(s)) return s.map(fx);
  if (typeof s !== "string") return s;
  return s.replace(new RegExp("(</su[pb]>) (?=" + UNITS + ")", "g"), "$1" + NB).replace(/(<\/(?:sup|sub)>)([;:?])(?=[\s<]|$)/g, "$1" + NF + "$2")
    .split(/(<(?!\/?b>)[\/a-zA-Z!][^>]*>)/).map((p, i) => i % 2 ? p : typo(p)).join("");
};
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
