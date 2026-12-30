/* WikiAula — Texte und Banken von gen/quim12.js (Chemie, Klasse 12), auf Deutsch.
   Formelzeichen wie in den Lektionen: c(X), c₀, K_c, K_p, p_ges, K_L, K_S, K_B, K_W, lg; E_Gitter (negativ), E_I, E_EA, Z_eff, E_A;
   ΔE° = E°(Kathode) − E°(Anode), ΔG° = −z·F·ΔE°; mol/L statt M; Protolysegrad α.
   Leerzeichen, c(X) statt [X] in den festen Texten des Codes und weitere richtige Einheiten: S.post am Dateiende. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.quim12 = G.quim12 || {};
const DE = window.WA.I18N.de.gram;
const { cap, qty } = DE;
const par = s => String(s).startsWith("−") ? `(${s})` : String(s);             // (−2,48) in Klammern; 2,48 ohne
const zp = s => /10<sup>/.test(String(s)) ? `(${s})` : String(s);              // (6,2 · 10⁻³) als Faktor oder Divisor in Klammern
const MK = "\u2063";                                                            // Marke von gen/quim12.js für gerundete Werte
// gerundete Zwischenwerte mit ihren Endnullen: sig(…, 3) auf 3 geltende Ziffern (9,3 → 9,30), dez(…, 3) auf 3 Dezimalstellen (1,31 → 1,310)
const nullen = (s, wie) => String(s).replace(new RegExp(`^([−-]?${MK})(\\d+)(?:,(\\d+))?`), (m, v, a, b = "") => { const f = wie(a, b); return v + a + (b || f > 0 ? "," + b + "0".repeat(Math.max(0, f)) : ""); });
const sig = (s, k) => nullen(s, (a, b) => k - (a + b).replace(/^0+/, "").length), dez = (s, k) => nullen(s, (a, b) => k - b.length);
// pH und pOH stehen mit zwei Dezimalstellen da, ohne Marke: gl(x, p) gibt «=», wenn p = −lg x genau ist (0,01 → 2,00), sonst «≈»
const wert = s => { const m = /([−-]?[\d,]+)(?: ?· ?10<sup>(−?\d+)<\/sup>)?/.exec(String(s).split(MK).join("")); return +m[1].replace("−", "-").replace(",", ".") * 10 ** +(m[2] || "0").replace("−", "-"); };
const gl = (x, p) => !String(x).includes(MK) && Math.abs(10 ** -wert(p) / wert(x) - 1) < 1e-9 ? "=" : "≈";
const vz = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n);                // Oxidationszahl mit Vorzeichen
const E = (k, wo) => `E${wo ? `<sub>${k}</sub>` : k}`;
const GIT = E("Gitter", 1), EA = E("A", 1), DFH = "Δ<sub>f</sub>H°";
const [KC, KP, KL, KS, KB, KW] = ["c", "p", "L", "S", "B", "W"].map(x => `K<sub>${x}</sub>`), PKS = `p${KS}`;
const OX = "c(H₃O⁺)", HY = "c(OH⁻)";
const zehn = t => `10<sup>−${t}</sup>`;
const cX = s => String(s).replace(/\[([^\]]+)\]/g, "c($1)").replace(/(\d) M(?!\p{L})/gu, "$1 mol/L");   // [NO₂] = 0,04 M → c(NO₂) = 0,04 mol/L
const dat = s => s.replace(/ige Säure$/, "iger Säure");                        // von Hypochloriger Säure
const MOL = { Kupfer: "63,5", Silber: "107,9", Nickel: "58,7", Gold: "197", Zink: "65,4", Aluminium: "27" };   // wie im Code
const teil = (paar, i) => String(paar).split("/")[i];                           // Cu²⁺/Cu: 0 = oxidierte Form, 1 = reduzierte Form
const FC = "F = 96 485 C/mol";
// pH beim Mischen von HCl und NaOH (quim12.ph, quim12.valoracion)
const misch = genau => (va, ca, na, vb, cb, nb, d, ion, V, conc, p, r) => `n(H₃O⁺) = ${va} · ${ca} = ${na} mmol; n(OH⁻) = ${vb} · ${cb} = ${nb} mmol. ` +
  (d ? `Sie reagieren im Verhältnis 1 : 1, übrig ${String(d) === "1" ? "bleibt" : "bleiben"} ${d} mmol ${ion} in ${va} + ${vb} = ${V} mL: c(${ion}) = ${d}/${V} = ${sig(conc, 3)} mol/L; ` +
    (ion === "OH⁻" ? `pOH ${gl(conc, p)} ${p}; pH = 14 − ${p} = <b>${r}</b>` : `pH = −lg ${OX} ${gl(conc, r)} <b>${r}</b>`)
    : `${genau}: Übrig bleibt nur NaCl, dessen Ionen nicht mit Wasser reagieren: pH = <b>${r}</b>`);
Object.assign(S, {
  hibrido: {
    q: x => `Welche Hybridisierung ${/^die /.test(x) ? "haben" : "hat"} ${x}?`,
    cats: ["sp", "sp²", "sp³"],
    why: ["2 Elektronengruppen: lineare Anordnung.", "3 Elektronengruppen: trigonal ebene Anordnung.", "4 Elektronengruppen (Bindungen + freie Elektronenpaare): tetraedrische Anordnung."],
    items: [["das C-Atom im CO₂", 0], ["die C-Atome im Ethin (HC≡CH)", 0], ["das Be-Atom im BeCl₂", 0], ["das C-Atom im HCN", 0],
      ["das B-Atom im BF₃", 1], ["die C-Atome im Ethen", 1], ["die C-Atome im Benzol", 1], ["das C-Atom im Methanal (H₂C=O)", 1],
      ["das C-Atom im Methan", 2], ["das N-Atom im NH₃", 2], ["das O-Atom im H₂O", 2], ["die C-Atome im Ethan", 2], ["das C-Atom im CCl₄", 2]],
    find: null,
  },
  geometria: {
    q: x => `Welche Molekülgeometrie hat ${x}?`,
    cats: ["Linear", "Trigonal eben", "Gewinkelt", "Tetraedrisch", "Trigonal-pyramidal"],
    why: ["", "", "", "", ""],
    items: [["CO₂", 0, "O=C=O: Das C-Atom hat 2 Elektronengruppen (zwei Doppelbindungen) und kein freies Elektronenpaar: linear, 180°."], ["BeCl₂", 0, "Das Be-Atom hat 2 Elektronengruppen (zwei Bindungen) und kein freies Elektronenpaar: linear, 180°."],
      ["HCN", 0, "H–C≡N: Das C-Atom hat 2 Elektronengruppen (zum H und zum N) und kein freies Elektronenpaar: linear."], ["BF₃", 1, "Das B-Atom hat 3 Elektronengruppen (drei Bindungen) und kein freies Elektronenpaar: trigonal eben, 120°."],
      ["Methanal (H₂C=O)", 1, "Das C-Atom hat 3 Elektronengruppen (zu zwei H und zum O) und kein freies Elektronenpaar: trigonal eben."], ["SO₂", 2, "O=S→O: Das S-Atom hat 3 Elektronengruppen, eine davon ist ein freies Elektronenpaar: gewinkelt (etwa 119°)."],
      ["H₂O", 2, "Das O-Atom hat 4 Elektronengruppen: zwei Bindungen und zwei freie Elektronenpaare. Die Atome bilden ein V: gewinkelt, 104,5°."], ["H₂S", 2, "Wie beim Wasser: Das S-Atom hat zwei Bindungen und zwei freie Elektronenpaare: gewinkelt."],
      ["CH₄", 3, "Das C-Atom hat 4 Elektronengruppen (vier Bindungen) und kein freies Elektronenpaar: tetraedrisch, 109,5°."], ["CCl₄", 3, "Das C-Atom hat 4 Bindungen und kein freies Elektronenpaar: tetraedrisch."],
      ["das Ion NH₄⁺", 3, "Das N-Atom hat 4 Bindungen (eine davon dativ) und kein freies Elektronenpaar: tetraedrisch."], ["NH₃", 4, "Das N-Atom hat 4 Elektronengruppen: drei Bindungen und ein freies Elektronenpaar. Die Atome bilden eine Pyramide: trigonal-pyramidal, 107°."],
      ["PCl₃", 4, "Das P-Atom hat drei Bindungen und ein freies Elektronenpaar: trigonal-pyramidal."], ["das Ion H₃O⁺", 4, "Das O-Atom hat drei Bindungen (eine davon dativ) und ein freies Elektronenpaar: trigonal-pyramidal."]],
    find: null,
  },
  polaridad: {
    q: x => `Ist das Molekül ${x} polar oder unpolar?`,
    cats: ["Polar", "Unpolar"],
    why: ["", ""],
    items: [["CO₂", 1, "Linear: Die beiden C=O-Bindungen sind polar, ziehen aber in entgegengesetzte Richtungen und heben sich auf: unpolar."], ["BF₃", 1, "Trigonal eben, ohne freies Elektronenpaar und mit drei gleichen F-Atomen: Die drei polaren Bindungen heben sich auf."],
      ["CH₄", 1, "Tetraedrisch mit vier gleichen H-Atomen: Die Dipolmomente der Bindungen heben sich auf."], ["CCl₄", 1, "Tetraedrisch mit vier gleichen Cl-Atomen: Die vier polaren C–Cl-Bindungen heben sich auf."],
      ["BeCl₂", 1, "Linear mit zwei gleichen Cl-Atomen: Die beiden Bindungen heben sich auf."], ["H₂O", 0, "Gewinkelt: Die beiden polaren O–H-Bindungen heben sich nicht auf (μ = 1,85 D)."],
      ["NH₃", 0, "Trigonal-pyramidal, mit einem freien Elektronenpaar: Die drei N–H-Bindungen heben sich nicht auf."], ["SO₂", 0, "Gewinkelt: Die beiden S–O-Bindungen heben sich nicht auf (μ = 1,6 D)."],
      ["CHCl₃", 0, "Tetraedrisch, aber mit verschiedenen Atomen (ein H und drei Cl): Die Dipolmomente heben sich nicht auf."], ["CH₂Cl₂", 0, "Tetraedrisch mit zwei H und zwei Cl: Die Dipolmomente heben sich nicht auf."],
      ["HCN", 0, "Linear, aber mit verschiedenen Enden (H und N): Die Dipolmomente heben sich nicht auf."], ["PCl₃", 0, "Trigonal-pyramidal, mit einem freien Elektronenpaar: Die P–Cl-Bindungen heben sich nicht auf."]],
    find: null,
  },
  bandas: {
    q: x => `Wie verhält sich ${x}: als Leiter, als Halbleiter oder als Isolator?`,
    cats: ["Leiter", "Halbleiter", "Isolator"],
    why: ["Das Valenzband ist nur halb gefüllt, oder die Bänder überlappen sich.", "Die Bandlücke ist klein (etwa 1 eV): Beim Erwärmen leitet der Stoff besser.", "Die Bandlücke ist groß: Die Elektronen können sie nicht überspringen."],
    items: [["Kupfer", 0], ["Natrium", 0], ["Aluminium", 0], ["Magnesium", 0], ["reines Silicium", 1], ["Germanium", 1], ["mit Phosphor dotiertes Silicium", 1],
      ["Galliumarsenid", 1], ["Diamant", 2], ["Glas", 2], ["Quarz", 2], ["Polyethylen", 2]],
    find: null,
  },
  fuerzas: {
    q: x => `Welche zwischenmolekularen Kräfte sind neben den London-Kräften typisch für ${x}?`,
    cats: ["Keine weiteren: nur London-Kräfte", "Dipol-Dipol-Kräfte", "Wasserstoffbrücken"],
    why: ["Unpolares Molekül: Es wirken nur London-Kräfte.", "Polares Molekül ohne H-Atom an F, O oder N: Dipol-Dipol-Kräfte (und London-Kräfte).", "Ein H-Atom ist an F, O oder N gebunden: Wasserstoffbrücken (und London-Kräfte)."],
    items: [["CH₄", 0], ["CO₂", 0], ["Cl₂", 0], ["Hexan", 0], ["CCl₄", 0], ["HCl", 1], ["Propanon", 1], ["CH₃Cl", 1], ["H₂S", 1],
      ["H₂O", 2], ["NH₃", 2], ["HF", 2], ["Methanol", 2], ["Essigsäure", 2]],
    find: null,
  },
  fu_q: (a, b) => `Welcher Stoff hat die höhere Siedetemperatur: ${a} oder ${b}?`,
  fu_s: (r, why) => `<b>${cap(r)}</b>. ${why}`,
  // [Stoff 1, Stoff 2, welcher höher siedet (0 oder 1), der entscheidende Schritt]
  fu_par: [["Ethanol", "Dimethylether", 0, "Gleiche molare Masse (46 g/mol): Die Art der Kräfte entscheidet. Nur Ethanol hat ein H-Atom an O und bildet Wasserstoffbrücken (78 °C gegenüber −24 °C)."],
    ["HF", "HCl", 0, "HF bildet Wasserstoffbrücken (H an F). HCl hat zwar mehr Elektronen, aber nur Dipol-Dipol- und London-Kräfte (20 °C gegenüber −85 °C)."],
    ["Pentan", "2,2-Dimethylpropan", 0, "Gleich viele Elektronen und nur London-Kräfte: Die Form entscheidet. Die unverzweigte Kette hat mehr Berührungsfläche als das fast kugelförmige Molekül (36 °C gegenüber 9,5 °C)."],
    ["Br₂", "Cl₂", 0, "Beide sind unpolar: Es wirken nur London-Kräfte, und die werden mit der Zahl der Elektronen stärker (70 gegenüber 34): 59 °C gegenüber −34 °C."],
    ["Propanon", "Butan", 0, "Gleiche molare Masse (58 g/mol): Propanon ist polar (Dipol-Dipol-Kräfte), Butan unpolar (56 °C gegenüber −0,5 °C)."],
    ["H₂O", "H₂S", 0, "Wasser bildet Wasserstoffbrücken (H an O); H₂S nicht, obwohl es mehr Elektronen hat (100 °C gegenüber −60 °C)."],
    ["CH₃OH", "CH₃Cl", 0, "Methanol bildet Wasserstoffbrücken; bei Chlormethan wirken nur Dipol-Dipol- und London-Kräfte (65 °C gegenüber −24 °C)."],
    ["I₂", "F₂", 0, "Beide sind unpolar: I₂ hat viel mehr Elektronen (106 gegenüber 18) und deshalb stärkere London-Kräfte. Es ist bei Raumtemperatur fest (und siedet bei 184 °C), F₂ ist ein Gas (−188 °C)."],
    ["NH₃", "PH₃", 0, "NH₃ bildet Wasserstoffbrücken (H an N), PH₃ nicht (−33 °C gegenüber −88 °C)."],
    ["Butan-1-ol", "Diethylether", 0, "Gleiche Summenformel, C₄H₁₀O: Der Alkohol bildet Wasserstoffbrücken, der Ether nicht (118 °C gegenüber 35 °C)."],
    ["NaCl", "HCl", 0, "NaCl ist ein Ionenkristall: Zum Schmelzen und Sieden muss man Ionen trennen, nicht Moleküle (NaCl siedet bei 1413 °C, HCl bei −85 °C)."],
    ["CH₄", "CCl₄", 1, "Beide sind unpolar: CCl₄ hat viel mehr Elektronen und deshalb stärkere London-Kräfte (77 °C gegenüber −162 °C)."]],
  chatelier: {
    q: x => `${x}. In welche Richtung verschiebt sich das Gleichgewicht?`,
    cats: ["Auf die Seite der Produkte", "Auf die Seite der Edukte", "Es verschiebt sich nicht"],
    why: ["Das System wirkt der Störung entgegen und bildet Produkte.", "Das System wirkt der Störung entgegen und bildet Edukte.", "Die Störung ändert den Reaktionsquotienten nicht."],
    items: [["N₂ + 3 H₂ ⇌ 2 NH₃ (ΔH &lt; 0): Man erhöht den Druck", 0, "Bei höherem Druck verschiebt sich das Gleichgewicht auf die Seite mit weniger Gasteilchen: von 4 auf 2, also zum NH₃."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃ (ΔH &lt; 0): Man erhöht die Temperatur", 1, "Die Reaktion ist exotherm: Beim Erwärmen wird die endotherme Richtung begünstigt, also die Rückreaktion (und K wird kleiner)."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: Man entfernt NH₃", 0, "Entfernt man ein Produkt, wird Q kleiner als K: Es entsteht mehr NH₃."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: Man gibt einen Katalysator zu", 2, "Der Katalysator beschleunigt Hin- und Rückreaktion gleich stark: Das Gleichgewicht stellt sich nur schneller ein."],
      ["H₂ + I₂ ⇌ 2 HI (alles gasförmig): Man erhöht den Druck", 2, "Auf jeder Seite stehen 2 mol Gas (Δn = 0): Der Druck verschiebt das Gleichgewicht nicht."],
      ["CaCO₃(s) ⇌ CaO(s) + CO₂(g): Man entfernt CO₂", 0, `${KC} = c(CO₂): Entfernt man CO₂, ist Q &lt; K, und es zerfällt mehr CaCO₃.`],
      ["CaCO₃(s) ⇌ CaO(s) + CO₂(g): Man gibt festes CaCO₃ zu", 2, `CaCO₃ ist ein Feststoff und kommt in ${KC} = c(CO₂) nicht vor: Q ändert sich nicht.`],
      ["N₂O₄ ⇌ 2 NO₂ (ΔH &gt; 0): Man erwärmt", 0, "Die Reaktion ist endotherm: Beim Erwärmen wird die Hinreaktion begünstigt (und K wird größer)."],
      ["N₂O₄ ⇌ 2 NO₂: Man verkleinert das Volumen", 1, "Beim Zusammendrücken verschiebt sich das Gleichgewicht auf die Seite mit weniger Gasteilchen: von 2 NO₂ zu 1 N₂O₄."],
      ["PCl₅ ⇌ PCl₃ + Cl₂: Man gibt Cl₂ zu", 1, "Gibt man ein Produkt zu, wird Q größer als K: Cl₂ wird verbraucht, und es entsteht PCl₅."],
      ["2 SO₂ + O₂ ⇌ 2 SO₃ (ΔH &lt; 0): Man kühlt ab", 0, "Die Reaktion ist exotherm: Beim Abkühlen wird die Richtung begünstigt, die Wärme abgibt, also die Hinreaktion (und K wird größer)."],
      ["2 SO₂ + O₂ ⇌ 2 SO₃: Man gibt bei konstantem Volumen ein inertes Gas zu", 2, "Bei konstantem Volumen ändert das inerte Gas weder die Konzentrationen noch die Partialdrücke der Reaktionspartner."],
      ["N₂O₄ ⇌ 2 NO₂: Man gibt bei konstantem Gesamtdruck Argon zu", 0, "Bei konstantem Gesamtdruck wird das Volumen größer: Die Partialdrücke sinken wie bei einer Ausdehnung, und das Gleichgewicht verschiebt sich auf die Seite mit mehr Gasteilchen (2 NO₂)."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: Man gibt bei konstantem Gesamtdruck Argon zu", 1, "Bei konstantem Gesamtdruck wird das Volumen größer: Die Partialdrücke sinken wie bei einer Ausdehnung, und das Gleichgewicht verschiebt sich auf die Seite mit mehr Gasteilchen (4 bei den Edukten, 2 bei den Produkten)."]],
    find: null,
  },
  isomeria: {
    q: x => `Welche Stereoisomerie (räumliche Isomerie) tritt bei ${x} auf?`,
    cats: ["cis-trans-Isomerie", "Optische Isomerie (asymmetrisches C-Atom)", "Keine von beiden"],
    why: ["Doppelbindung, und jedes ihrer C-Atome trägt zwei verschiedene Gruppen.", "Ein C-Atom ist mit vier verschiedenen Gruppen verbunden.", "Keine der beiden Bedingungen ist erfüllt."],
    items: [["But-2-en", 0], ["1,2-Dichlorethen", 0], ["Pent-2-en", 0], ["Butan-2-ol", 1], ["Milchsäure (2-Hydroxypropansäure)", 1],
      ["2-Chlorbutan", 1], ["Alanin (2-Aminopropansäure)", 1], ["Propen", 2], ["But-1-en", 2], ["Propan-2-ol", 2], ["Ethanol", 2]],
    find: null,
  },
  isomeria_est: {
    q: x => `Welche Art von Konstitutionsisomeren sind ${x}?`,
    cats: ["Gerüstisomere", "Stellungsisomere", "Funktionsisomere"],
    why: ["", "", ""],
    items: [["Butan und Methylpropan", 0, "C₄H₁₀: unverzweigte und verzweigte Kette; beide haben keine funktionelle Gruppe."],
      ["Pentan und 2,2-Dimethylpropan", 0, "C₅H₁₂: Das Kohlenstoffgerüst ist verschieden (unverzweigt und stark verzweigt)."],
      ["Hexan und 2-Methylpentan", 0, "C₆H₁₄: Das Kohlenstoffgerüst ist verschieden."],
      ["Propan-1-ol und Propan-2-ol", 1, "C₃H₈O: die gleiche OH-Gruppe, am C1 oder am C2."],
      ["But-1-en und But-2-en", 1, "C₄H₈: die gleiche Doppelbindung, an einer anderen Stelle der Kette."],
      ["1-Chlorpropan und 2-Chlorpropan", 1, "C₃H₇Cl: das gleiche Cl-Atom, an einem anderen C-Atom."],
      ["Pentan-2-on und Pentan-3-on", 1, "C₅H₁₀O: die gleiche Carbonylgruppe (Keton), am C2 oder am C3."],
      ["Ethanol und Methoxymethan", 2, "C₂H₆O: ein Alkohol (–OH) und ein Ether (–O–), also verschiedene funktionelle Gruppen."],
      ["Propanal und Propanon", 2, "C₃H₆O: ein Aldehyd (–CHO) und ein Keton (–CO–)."],
      ["Propansäure und Ethansäuremethylester", 2, "C₃H₆O₂: eine Carbonsäure (–COOH) und ein Ester (–COO–)."],
      ["Butan-1-ol und Ethoxyethan", 2, "C₄H₁₀O: ein Alkohol und ein Ether."],
      ["Ethansäure und Methansäuremethylester", 2, "C₂H₄O₂: eine Carbonsäure und ein Ester."]],
    find: null,
  },
  reacorg: {
    q: x => `${x}. Welche Art von Reaktion ist das?`,
    cats: ["Substitution", "Addition", "Eliminierung", "Kondensation", "Oxidation"],
    why: ["Ein Atom oder eine Gruppe wird durch andere ersetzt, und die Kohlenstoffkette wird nicht länger (auch wenn Wasser entsteht wie bei der Nitrierung: Dort nimmt NO₂ den Platz eines H-Atoms ein).", "Eine Mehrfachbindung wird aufgebrochen, und Atome kommen hinzu.", "Ein kleines Molekül wird abgespalten, und eine Mehrfachbindung entsteht.", "Zwei organische Moleküle verbinden sich zu einem größeren (über –COO– oder –CONH–), und Wasser wird abgespalten.", "Die Oxidationszahl des Kohlenstoffs steigt."],
    items: [["CH₄ + Cl₂ → CH₃Cl + HCl", 0], ["C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (Nitrierung von Benzol)", 0], ["CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻", 0],
      ["CH₂=CH₂ + H₂ → CH₃–CH₃", 1], ["CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br", 1], ["CH₂=CH–CH₃ + HBr → CH₃–CHBr–CH₃", 1],
      ["CH₃–CH₂OH → CH₂=CH₂ + H₂O", 2], ["CH₃–CHBr–CH₃ → CH₂=CH–CH₃ + HBr", 2],
      ["CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O", 3], ["Zwei Aminosäuren bilden eine Peptidbindung", 3],
      ["CH₃–CH₂OH → CH₃–CHO", 4], ["CH₃–CH(OH)–CH₃ → CH₃–CO–CH₃", 4]],
    find: null,
  },
  re_q: (re) => `Vervollständige die Reaktion: ${re} → … Welches organische Hauptprodukt entsteht?`,
  re_s: (re, ok, why) => `${re} → <b>${ok}</b>. ${why}`,
  // [Edukte und Bedingungen, richtiges Produkt, zwei falsche der gleichen Art, die angewandte Regel]
  re_pr: [["CH₂=CH–CH₃ (Propen) + HBr", "2-Brompropan", "1-Brompropan", "1,2-Dibrompropan", "Addition an ein unsymmetrisches Alken: H geht an das C-Atom, das schon mehr H-Atome hat (Markownikow-Regel), Br an das mittlere."],
    ["CH₂=CH–CH₃ (Propen) + H₂O, mit H⁺", "Propan-2-ol", "Propan-1-ol", "Propanal", "Hydratisierung (Addition) nach der Markownikow-Regel: Die OH-Gruppe geht an das mittlere C-Atom."],
    ["CH₂=CH–CH₂–CH₃ (But-1-en) + HCl", "2-Chlorbutan", "1-Chlorbutan", "1,2-Dichlorbutan", "Addition nach der Markownikow-Regel: H geht an C1, das schon zwei H-Atome hat, Cl an C2."],
    ["CH₃–CH(OH)–CH₂–CH₃ (Butan-2-ol) + konzentrierte H₂SO₄, Hitze", "But-2-en", "But-1-en", "Butanon", "Eliminierung (Dehydratisierung): Es entsteht vor allem das höher substituierte Alken (Saytzeff-Regel)."],
    ["CH₃–CH(OH)–CH₃ (Propan-2-ol) + K₂Cr₂O₇ in saurer Lösung", "Propanon", "Propanal", "Propansäure", "Oxidation eines sekundären Alkohols: Es entsteht ein Keton, und dabei bleibt es."],
    ["CH₃–CH₂–CH₂OH (Propan-1-ol) + K₂Cr₂O₇ im Überschuss, in saurer Lösung", "Propansäure", "Propanon", "Propen", "Oxidation eines primären Alkohols: zuerst zum Aldehyd und, wenn das Oxidationsmittel im Überschuss da ist, weiter zur Carbonsäure."],
    ["CH₃–CH₂OH (Ethanol) + CH₃–COOH (Ethansäure), mit H₂SO₄", "Ethansäureethylester (und Wasser)", "Ethanal", "Ethoxyethan", "Veresterung (Kondensation): Säure + Alkohol → Ester + Wasser."],
    ["CH₃–CH=CH–CH₃ (But-2-en) + H₂, mit Ni", "Butan", "But-1-en", "Butan-2-ol", "Hydrierung (Addition): Aus der Doppelbindung wird eine Einfachbindung."],
    ["CH₃–CH₂Br (Bromethan) + KOH in Wasser", "Ethanol", "Ethen", "Ethanal", "Substitution: In Wasser nimmt OH⁻ den Platz des Br-Atoms ein, und es entsteht ein Alkohol."],
    ["CH₃–CH₂Br (Bromethan) + KOH in Ethanol, Hitze", "Ethen", "Ethanol", "Ethan", "Eliminierung: In Alkohol und bei Hitze spaltet die Base HBr ab, und es entsteht ein Alken."],
    ["CH₂=CH₂ (Ethen) + Br₂", "1,2-Dibromethan", "Bromethan", "1,1-Dibromethan", "Addition eines Halogens: je ein Br-Atom an jedes C-Atom der Doppelbindung."],
    ["CH₃–COOH (Ethansäure) + NaOH", "Natriumethanoat (und Wasser)", "Ethanol", "Ethansäureethylester", "Säure-Base-Reaktion: Die Carbonsäure gibt ihr H⁺ ab, und es bleibt das Salz, ein Carboxylat."]],
  polimero: {
    q: x => `${cap(x)}: Entsteht dieses Polymer durch Polymerisation oder durch Polykondensation?`,
    cats: ["Durch Polymerisation", "Durch Polykondensation"],
    why: ["Monomere mit Doppelbindung verbinden sich, ohne Atome abzuspalten.", "Monomere mit zwei funktionellen Gruppen verbinden sich und spalten dabei Wasser ab (auch bei den natürlichen: Proteine, Cellulose, Stärke und DNA)."],
    items: [["Polyethylen", 0], ["PVC", 0], ["Polystyrol", 0], ["Teflon", 0], ["Polypropylen", 0], ["Naturkautschuk (Polyisopren)", 0],
      ["PET (ein Polyester)", 1], ["Nylon", 1], ["Bakelit", 1], ["Cellulose", 1], ["Stärke", 1], ["Protein", 1], ["DNA", 1]],
    find: null,
  },
  po_q: (pol) => `Aus welchem Monomer oder welchen Monomeren entsteht das Polymer ${pol}?`,
  po_s: (pol, ok, why) => `${pol}: <b>${ok}</b>. ${why}`,
  // [Polymer (Wiederholungseinheit), Monomer(e), zwei falsche der gleichen Art, wie man das Monomer findet]
  po_mon: [["[–CH₂–CH₂–]ₙ (Polyethylen)", "Ethen, CH₂=CH₂", "Ethan, CH₃–CH₃", "Ethin, CH≡CH", "Polymerisation: Setze die Doppelbindung zwischen den beiden C-Atomen der Wiederholungseinheit wieder ein."],
    ["[–CH₂–CHCl–]ₙ (PVC)", "Chlorethen, CH₂=CHCl", "Chlorethan, CH₃–CH₂Cl", "1,2-Dichlorethen, CHCl=CHCl", "Polymerisation: Setze die Doppelbindung wieder ein; das Cl-Atom bleibt an einem der C-Atome."],
    ["[–CF₂–CF₂–]ₙ (Teflon)", "Tetrafluorethen, CF₂=CF₂", "1,1,2,2-Tetrafluorethan, CHF₂–CHF₂", "1,1-Difluorethen, CH₂=CF₂", "Polymerisation: Setze die Doppelbindung zwischen den beiden C-Atomen wieder ein."],
    ["[–CH₂–CH(CH₃)–]ₙ (Polypropylen)", "Propen, CH₂=CH–CH₃", "Propan, CH₃–CH₂–CH₃", "Propin, CH≡C–CH₃", "Polymerisation: Die Doppelbindung war zwischen den beiden C-Atomen der Kette; die CH₃-Gruppe hängt an der Seite."],
    ["[–CH₂–CH(C₆H₅)–]ₙ (Polystyrol)", "Styrol, CH₂=CH–C₆H₅", "Benzol, C₆H₆", "Ethylbenzol, CH₃–CH₂–C₆H₅", "Polymerisation: Setze die Doppelbindung in der Kette wieder ein; der Ring hängt an der Seite."],
    ["[–CO–(CH₂)₄–CO–NH–(CH₂)₆–NH–]ₙ (Nylon 6,6)", "Hexandisäure und Hexan-1,6-diamin", "Hexansäure und Hexan-1-amin", "Hexan und Ammoniak", "Polykondensation: Trenne jede Amidbindung –CO–NH– und gib –OH an CO zurück (das ergibt die Dicarbonsäure) und –H an NH (das ergibt das Diamin)."],
    ["[–CO–C₆H₄–CO–O–CH₂–CH₂–O–]ₙ (PET)", "Benzol-1,4-dicarbonsäure (Terephthalsäure) und Ethan-1,2-diol", "Benzoesäure und Ethanol", "Benzol und Ethan-1,2-diol", "Polykondensation: Trenne jede Esterbindung –CO–O– und gib –OH an CO zurück (Dicarbonsäure) und –H an O (Diol)."],
    ["[–NH–CH(CH₃)–CO–]ₙ (ein Polypeptid)", "Alanin (2-Aminopropansäure)", "Propanamid", "Propansäure", "Polykondensation: Trenne jede Peptidbindung –CO–NH– und gib –OH und –H zurück: Es ergibt sich eine Aminosäure."]],
  polimero_origen: {
    q: x => `${cap(x)}: Ist dieses Polymer natürlich oder synthetisch?`,
    cats: ["Natürlich", "Synthetisch"],
    why: ["Lebewesen stellen es her.", "Die Industrie stellt es aus Monomeren her, die fast immer aus Erdöl stammen."],
    items: [["Cellulose", 0], ["Stärke", 0], ["Protein", 0], ["DNA", 0], ["Naturkautschuk", 0],
      ["Polyethylen", 1], ["PVC", 1], ["Nylon", 1], ["PET", 1], ["Teflon", 1], ["Bakelit", 1]],
    find: null,
  },
  bo_q: [(n2, n1) => `Welche Wellenlänge (in nm) hat das Licht, das Wasserstoff beim Übergang von n = ${n2} nach n = ${n1} aussendet? (R<sub>H</sub> = 1,097 · 10⁷ m⁻¹)`,
    (n2, n1) => `Welche Energie (in eV) hat das Photon, das Wasserstoff beim Übergang von n = ${n2} nach n = ${n1} aussendet? (E<sub>n</sub> = −13,6/n² eV)`,
    (n) => `Wie viel Energie (in eV) braucht man, um ein Wasserstoffatom vom Niveau n = ${n} aus zu ionisieren? (E<sub>n</sub> = −13,6/n² eV)`],
  bo_s: [(n2, n1, inv, lm, r) => (inv = sig(inv, 4), lm = sig(lm, 4), `n₁ = ${n1} (Endniveau), n₂ = ${n2} (Ausgangsniveau). 1/λ = 1,097 · 10⁷ · (1/${n1}² − 1/${n2}²) = ${inv} m⁻¹, also λ = 1/(${inv}) = ${lm} m = <b>${r} nm</b>`),
    (n2, n1, d, r) => `ΔE = 13,6 · (1/${n1}² − 1/${n2}²) = 13,6 · ${d} = <b>${r} eV</b>`,
    (n, r) => `Das Elektron muss von E = −13,6/${n}² eV auf E = 0 (freies Elektron): E = 0 − (−13,6/${n * n}) = <b>${r} eV</b>`],
  cu_q: [(q) => `Ist die Kombination der Quantenzahlen (n; l; m<sub>l</sub>; m<sub>s</sub>) = (${q.replace(/, /g, "; ")}) möglich?`, (n) => `Wie viele Elektronen passen höchstens in das Niveau n = ${n}?`, (ion, Z) => `Wie viele ungepaarte Elektronen hat ${ion} (Z = ${Z})?`],
  cu_o: ["Ja", "Nein"],
  cu_s: [(ok, why) => `<b>${ok ? "Ja" : "Nein"}</b>: ${why}`, (n, r) => `2n² = 2 · ${n}² = <b>${r}</b>`, (at, Z, ca, ion, s4, lost, c, dk, r) => `${at} (Z = ${Z}): ${ca}. Bei der Bildung von ${ion} gibt das Atom zuerst ${s4 === 1 ? "das 4s-Elektron" : "die zwei 4s-Elektronen"} ab${lost ? ` und dann ${lost === 1 ? "ein 3d-Elektron" : "zwei 3d-Elektronen"}` : ""}: ${c}. ` +
    (dk <= 5 ? `${dk} Elektronen in fünf d-Kästchen, jedes in einem eigenen (Hund’sche Regel)` : dk === 10 ? "10 Elektronen in fünf d-Kästchen: alle voll, mit je einem Elektronenpaar" : `${dk} Elektronen in fünf d-Kästchen: ${dk - 5} Kästchen mit einem Elektronenpaar und ${10 - dk} mit einem einzelnen Elektron`) + `: <b>${r}</b> ${r === 1 ? "ungepaartes Elektron" : "ungepaarte Elektronen"}`],
  pe_q: (list, w) => `Welches der isoelektronischen Ionen ${list} hat den ${w} Radius?`,
  pe_s: (s, r, big) => `Alle vier haben gleich viele Elektronen (isoelektronisch): Die Zahl der Protonen entscheidet, ${s.map(([x, z]) => `${x} ${z}`).join(", ")}. Je mehr Protonen, desto stärker wird die Elektronenhülle angezogen und desto kleiner ist der Radius: ${big ? "Den größten Radius hat das Ion mit den wenigsten Protonen" : "Den kleinsten Radius hat das Ion mit den meisten Protonen"}, <b>${r}</b>`,
  pe_q2: (a, b) => `Welches Element hat die größere erste Ionisierungsenergie: ${a} oder ${b}?`,
  pe_s2: (r, why) => `${why} Also hat <b>${r}</b> die größere erste Ionisierungsenergie.`,
  // [Element 1, Element 2, welches gewinnt (0 oder 1), warum]
  pe_ei: [["N", "O", 0, "N: 2p³, ein Elektron in jedem 2p-Orbital; bei O (2p⁴) teilen sich zwei Elektronen ein Orbital, stoßen sich ab, und eines lässt sich leichter abspalten (Ausnahme von Gruppe 15 zu 16)."],
    ["Be", "B", 0, "Bei Be spaltet man ein 2s-Elektron ab, bei B ein 2p-Elektron; dieses hat eine höhere Energie und wird von den 2s-Elektronen abgeschirmt (Ausnahme von Gruppe 2 zu 13)."],
    ["P", "S", 0, "P: 3p³, ein Elektron in jedem 3p-Orbital; bei S (3p⁴) teilen sich zwei ein Orbital und stoßen sich ab (Ausnahme von Gruppe 15 zu 16)."],
    ["Mg", "Al", 0, "Bei Mg spaltet man ein 3s-Elektron ab, bei Al ein 3p-Elektron; dieses hat eine höhere Energie und wird von den 3s-Elektronen abgeschirmt (Ausnahme von Gruppe 2 zu 13)."],
    ["Na", "K", 0, "Gleiche Gruppe: Das äußere Elektron von K ist im Niveau 4, weiter weg vom Kern als das 3s-Elektron von Na."],
    ["F", "Cl", 0, "Gleiche Gruppe: Das äußere Elektron von F ist im Niveau 2, viel näher am Kern."],
    ["Mg", "Ca", 0, "Gleiche Gruppe: Ca hat ein Niveau mehr (4s), und sein äußeres Elektron ist weiter weg vom Kern."],
    ["C", "N", 1, "Gleiche Periode, keine Ausnahme: N hat im gleichen Niveau ein Proton mehr, also ein größeres Z<sub>eff</sub>."],
    ["O", "F", 1, "Gleiche Periode, keine Ausnahme: Auf die 2p-Elektronen von F wirkt ein größeres Z<sub>eff</sub>."],
    ["Si", "P", 1, "Gleiche Periode, keine Ausnahme: Auf die 3p-Elektronen von P wirkt ein größeres Z<sub>eff</sub>."],
    ["Li", "Be", 1, "Gleiche Periode: Be hat ein größeres Z<sub>eff</sub>, und sein 2s-Elektron wird stärker angezogen."],
    ["Ne", "Na", 0, "Bei Ne ist die zweite Schale voll besetzt; das äußere Elektron von Na ist allein in einem neuen Niveau (3s) und lässt sich leicht abspalten."]],
  pe_q3: (list) => `Das sind die aufeinanderfolgenden Ionisierungsenergien (in kJ/mol) eines Elements: ${list}. Wie viele Valenzelektronen hat es?`,
  pe_s3: (v, a, b, f, g, el) => `Suche den großen Sprung: Von der ${v}. (${a}) zur ${v + 1}. (${b}) Ionisierungsenergie steigt der Wert auf etwa das ${window.WA.H.dec(f)}-Fache. Ab da werden Elektronen aus einer voll besetzten inneren Schale abgespalten. Das Element hat ${v === 1 ? "<b>1</b> Valenzelektron" : `<b>${v}</b> Valenzelektronen`} (Gruppe ${g}: Es ist ${el})`,
  pe_q4: (c) => `In welcher Gruppe des Periodensystems steht das Element mit der Elektronenkonfiguration ${c}?`,
  pe_s4: (p, bl, val, g) => `Periode ${p} (das größte n); ${bl}-Block (das Unterniveau, das zuletzt aufgefüllt wird). ${bl === "d" ? "Elektronen in s und d" : "Valenzelektronen"}: ${val}, also ` +
    (bl === "s" ? `Gruppe <b>${g}</b>` : bl === "p" ? `Gruppe 12 + ${g - 12} = <b>${g}</b>` : `Gruppe 2 + ${g - 2} = <b>${g}</b>`),
  bh_q: (s, d) => `Berechne die Gitterenergie ${GIT} (in kJ/mol) von ${s} aus diesen Daten in kJ/mol: ${d}. (${GIT} gehört wie in der Lektion zum Schritt „gasförmige Ionen → Kristall“; gib sie mit Vorzeichen an.)`,
  bh_d: (hf, sub, dis, ei, ae, liq) => `${DFH} = ${hf}; Sublimation des Metalls = +${sub}; ${liq ? "½ (Verdampfung + Dissoziation) von Br₂" : "½ Dissoziation des Halogens"} = +${dis}; Ionisierung des Metalls = +${ei}; Elektronenaffinität = ${ae}`,
  bh_s: (sub, dis, ei, ae, hf, sum, r) => `Die Summe der Schritte ist gleich der Bildungsenthalpie: ${sub} + ${dis} + ${ei} + (${ae}) + ${GIT} = ${hf}. Die bekannten Werte ergeben zusammen ${sum}: ${sum} + ${GIT} = ${hf}, also ${GIT} = ${hf} − ${par(sum)} = <b>${r} kJ/mol</b>`,
  // [Salz, Metall, Δ_fH°, Sublimation, Text und Wert des Nichtmetall-Schritts, E_I,1, E_I,2, Text der Elektronenaffinität, Summe der Affinitäten, wie sie in der Summe steht]
  bh_x: [["CaCl₂", "Ca", -796, 178, "Dissoziation von Cl₂ (ganz: Es sind zwei Cl)", 243, 590, 1145, "Elektronenaffinität von Cl = −349 (pro Atom)", -698, "2 · (−349)"],
    ["MgF₂", "Mg", -1124, 148, "Dissoziation von F₂ (ganz: Es sind zwei F)", 158, 738, 1451, "Elektronenaffinität von F = −328 (pro Atom)", -656, "2 · (−328)"],
    ["CaO", "Ca", -635, 178, "½ Dissoziation von O₂", 249, 590, 1145, "1. Elektronenaffinität von O = −141; 2. Elektronenaffinität von O = +798", 657, "[(−141) + 798]"]],
  bh_d2: (hf, met, sub, dl, dis, e1, e2, al) => `${DFH} = ${hf}; Sublimation von ${met} = +${sub}; ${dl} = +${dis}; 1. und 2. Ionisierungsenergie von ${met} = +${e1} und +${e2}; ${al}`,
  bh_s2: (sub, dis, e1, e2, aes, hf, sum, r) => `Das Metall gibt zwei Elektronen ab (zwei Ionisierungen), und es entstehen zwei Anionen oder ein Anion mit der Ladung 2−. Die Summe der Schritte ist gleich der Bildungsenthalpie: ${sub} + ${dis} + (${e1} + ${e2}) + ${aes} + ${GIT} = ${hf}. Die bekannten Werte ergeben zusammen ${sum}: ${sum} + ${GIT} = ${hf}, also ${GIT} = ${hf} − ${par(sum)} = <b>${r} kJ/mol</b>`,
  hi_q: (m) => `Wie viele σ- und π-Bindungen hat das Molekül ${m}?`, hi_f: ["σ", "π"], hi_s: (w, a, b) => `${w}; insgesamt <b>${a} σ</b> und <b>${b} π</b>`,
  hi_w: ["CH₄: 4 C–H-Bindungen, alle Einfachbindungen (4 σ)", "CH₂=CH₂: 4 C–H (4 σ) und C=C (1 σ + 1 π)", "H–C≡C–H: 2 C–H (2 σ) und C≡C (1 σ + 2 π)", "O=C=O: zwei Doppelbindungen, jede 1 σ + 1 π",
    "N≡N: eine Dreifachbindung, 1 σ + 2 π", "H–C≡N: H–C (1 σ) und C≡N (1 σ + 2 π)", "H–O–H: 2 O–H-Einfachbindungen (2 σ)", "H₂C=O: 2 C–H (2 σ) und C=O (1 σ + 1 π)",
    "CH₂=CH–CH₃: 6 C–H (6 σ), C–C (1 σ) und C=C (1 σ + 1 π)", "O=O: eine Doppelbindung, 1 σ + 1 π"],
  en_q: [(m, f, M, dh) => `Die Verbrennung von ${f} hat ΔH = ${dh} kJ/mol. Wie viel Wärme (in kJ) wird frei, wenn ${m} g davon verbrennen? (M = ${M} g/mol)`,
    (dh, dn, T) => `Eine Reaktion hat ΔH = ${dh} kJ und Δn<sub>Gas</sub> = ${dn}. Wie groß ist ΔU (in kJ) bei ${T} K? (R = 8,314 J/(mol·K))`,
    (m, dT, n) => `Löst man ${n} mol eines Salzes in ${m} g Wasser, steigt die Temperatur um ${dT} °C. Wie groß ist die Lösungsenthalpie ΔH (in kJ/mol)? (c = 4,18 J/(g·°C); rechne nur mit der Masse des Wassers)`],
  en_s: [(m, M, n, dh, r) => `n = m/M = ${m}/${M} = ${n} mol; Q = n · |ΔH| = ${n} · ${dh} = <b>${r} kJ</b>`,
    (dn, T, x, dh, r) => `R = 8,314 · 10⁻³ kJ/(mol·K). Δn<sub>Gas</sub> · R · T = ${par(dn)} · 8,314 · 10⁻³ · ${T} = ${x} kJ; ΔU = ΔH − Δn<sub>Gas</sub> · R · T = ${dh} − ${par(x)} = <b>${r} kJ</b>`,
    (m, dT, q, qk, n, r) => `Q = m · c · ΔT = ${m} · 4,18 · ${dT} = ${q} J = ${qk} kJ. Diese Wärme nimmt das Wasser auf, das Salz gibt sie beim Lösen ab: ΔH = −Q/n = −${qk}/${n} = <b>${r} kJ/mol</b>`],
  he_q: [(eq, d) => `${eq}. Berechne ΔH (in kJ) aus den Bildungsenthalpien (in kJ/mol): ${d}.`, (eq, d) => `${eq}. Schätze ΔH (in kJ) mit den Bindungsenthalpien (in kJ/mol) ab: ${d}.`,
    (eq, d, form) => `Berechne ΔH (in kJ) der ${form ? "Bildungsreaktion" : "Reaktion"} ${eq} aus diesen Verbrennungsenthalpien (in kJ/mol): ${d}.`],
  he_s: [(sp, P, sr, Rr, r) => `ΔH = Σ n · ${DFH}(Produkte) − Σ n · ${DFH}(Edukte) = [${sp}] − [${sr}] = ${P} − (${Rr}) = <b>${r} kJ</b> (die Elemente zählen null)`,
    (ro, Ro, fo, Fo, r) => `Gespalten: ${ro} = ${Ro} kJ. Gebildet: ${fo} = ${Fo} kJ. ΔH ≈ gespaltene − gebildete Bindungen = ${Ro} − ${Fo} = <b>${r} kJ</b>`,
    (re, pr, comb, subs, r) => `Die Edukte der gesuchten Reaktion (${re}) verbrennen so, wie es angegeben ist: Ihre Verbrennungsenthalpien werden mit dem Koeffizienten multipliziert und addiert. Das Produkt (${pr}) entsteht, also wird seine Verbrennung umgekehrt (das Vorzeichen wechselt). Überzähliges O₂, CO₂ und H₂O hebt sich auf. ΔH = ${comb} = ${subs} = <b>${r} kJ</b>`],
  gi_q: [(dh, ds, T) => `Eine Reaktion hat ΔH = ${dh} kJ und ΔS = ${ds} J/K. Wie groß ist ΔG (in kJ) bei ${T} K?`,
    (dh, ds) => `Eine Reaktion hat ΔH = ${dh} kJ und ΔS = ${ds} J/K. Bei welcher Temperatur (in K) wechselt sie zwischen spontan und nicht spontan?`,
    (dh, ds) => { const e = { "<": "&lt;", ">": "&gt;" }; return `Eine Reaktion hat ΔH ${e[dh]} 0 und ΔS ${e[ds]} 0. Wann ist sie spontan?`; }],
  gi_o: ["Immer", "Nie", "Bei niedrigen Temperaturen", "Bei hohen Temperaturen"],
  gi_s: [(ds, dsk, dh, T, tds, r, rs) => `Rechne ΔS in kJ/K um: ${ds} J/K = ${dsk} kJ/K. ΔG = ΔH − T · ΔS = ${dh} − ${T} · ${par(dsk)} = ${dh} − ${par(tds)} ${String(tds).includes(MK) ? "≈" : "="} <b>${rs} kJ</b> ${r < 0 ? "(spontan)" : "(nicht spontan)"}`,
    (dhj, ds, r, low) => `Der Wechsel liegt bei ΔG = 0: T = ΔH/ΔS, mit ΔH in J: T = ${dhj} J / (${ds} J/K) = <b>${r} K</b> (${low ? "unterhalb davon spontan" : "oberhalb davon spontan"})`,
    (k, o) => `ΔG = ΔH − T · ΔS. <b>${o[k]}</b>${[": ΔH und −T · ΔS sind beide negativ", ": ΔH und −T · ΔS sind beide positiv", ": Dann ist der positive Term −T · ΔS klein", ": Dann überwiegt der negative Term −T · ΔS"][k]}`],
  or_q: (tab, which) => `Für A + B → Produkte hat man diese Anfangsgeschwindigkeiten gemessen:<br>${tab}Wie groß ist die Ordnung bezüglich ${which}?`,
  or_h: ["Versuch"],
  or_x: { 2: "verdoppelt sich", 3: "verdreifacht sich" },
  or_s: (x, w, e2, v1, v2, f, r, o) => `Vergleiche die Versuche 1 und ${e2}: Nur c(${w}) ändert sich, und zwar ${x === S.or_x[2] ? "verdoppelt" : "verdreifacht"} sie sich. ${f === 1 ? `v₀ bleibt gleich (${v1})` : `v₀ steigt von ${v1} auf ${v2}, also auf das ${f}-Fache`}. Daraus folgt ${x === S.or_x[2] ? 2 : 3}<sup>${o}</sup> = ${f}, also ${o} = <b>${r}</b>`,
  or_q3: (tab) => `Für A + B → Produkte hat man diese Anfangsgeschwindigkeiten gemessen:<br>${tab}Bestimme die Ordnung bezüglich A (m), die Ordnung bezüglich B (n) und die Geschwindigkeitskonstante k (schreibe k ohne Einheit).`,
  or_f: ["m (Ordnung bezüglich A)", "n (Ordnung bezüglich B)", "k"],
  or_u: ["mol/(L·s)", "s⁻¹", "L/(mol·s)", "L²/(mol²·s)", "L³/(mol³·s)"],
  or_s3: (m, n, g, v1, k, un) => { const pw = (b, e) => e === 0 ? "" : e === 1 ? b : `${b}<sup>${e}</sup>`, pr = (a, b) => [pw(a, m), pw(b, n)].filter(x => x).join(" · ") || "1", kl = s => m && n ? `(${s})` : s;
    return `Geschwindigkeitsgesetz: v = k${m || n ? " · " + pr("c(A)", "c(B)") : ""}, Gesamtordnung ${m} + ${n} = ${g}. Mit Versuch 1: k = ${m || n ? `v₀/${kl(pr("c(A)", "c(B)"))} = ${zp(v1)}/${kl(pr("0,1", "0,1"))}` : "v₀"} = <b>${k}</b> ${un} (mit dieser Einheit kommt v in mol/(L·s) heraus)`; },
  or_q2: (k, a, m, b, n, A, Bc) => `Das Geschwindigkeitsgesetz lautet v = ${k} · c(A)${m > 1 ? `<sup>${m}</sup>` : ""}${n > 0 ? ` · c(B)${n > 1 ? `<sup>${n}</sup>` : ""}` : ""}. Wie groß ist die Geschwindigkeit (in mol/(L·s)) bei c(A) = ${A} mol/L und c(B) = ${Bc} mol/L?`,
  or_s2: (k, A, m, Bc, n, r) => `v = ${k} · ${A}${m > 1 ? `<sup>${m}</sup>` : ""}${n > 0 ? ` · ${Bc}${n > 1 ? `<sup>${n}</sup>` : ""}` : ""} = <b>${r} mol/(L·s)</b>${n > 0 ? "" : " (c(B) kommt im Gesetz nicht vor: Ordnung 0)"}`,
  ar_q: (ea, t1, t2) => `Eine Reaktion hat ${EA} = ${ea} kJ/mol. Auf das Wievielfache steigt k, wenn man von ${t1} K auf ${t2} K erwärmt? (R = 8,314 J/(mol·K))`,
  ar_s: (t1, t2, d, eaj, l, r) => (d = sig(d, 4), l = dez(l, 3), `${EA} in J/mol: ${eaj}. 1/T₁ − 1/T₂ = 1/${t1} − 1/${t2} = ${d} K⁻¹. ln(k₂/k₁) = (${eaj}/8,314) · ${zp(d)} = ${l}, also k₂/k₁ = e<sup>${l}</sup> = <b>${r}</b>`),
  kc_q: [(eq, conc) => `${eq} ist im Gleichgewicht mit ${cX(conc)}. Wie groß ist ${KC}?`,
    (eq, kc, T, dn) => `Für ${eq} ist ${KC} = ${kc} bei ${T} K (Δn = ${dn}). Wie groß ist ${KP} (Drücke in atm)? (R = 0,082 atm·L/(mol·K))`,
    (k, n0) => `Für H₂ + I₂ ⇌ 2 HI ist ${KC} = ${k}. Man gibt ${n0} mol H₂ und ${n0} mol I₂ in ein Gefäß mit 1 L. Wie groß ist die Konzentration von HI (in mol/L) im Gleichgewicht?`,
    (n0, V, K) => `Man gibt ${n0} mol PCl₅ in ein Gefäß mit ${V} L und erwärmt: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), mit ${KC} = ${K} bei dieser Temperatur. Wie groß ist der Dissoziationsgrad α von PCl₅ (in %)?`,
    (two, P, a) => `Bei einer bestimmten Temperatur und einem Gesamtdruck von ${P} atm ist ${two ? `N₂O₄ zu ${a} % dissoziiert (N₂O₄ ⇌ 2 NO₂)` : `PCl₅ zu ${a} % dissoziiert (PCl₅ ⇌ PCl₃ + Cl₂)`}. Wie groß ist ${KP} (Drücke in atm)?`],
  // 7,25 kann in keinem dieser Generatoren (kc, ks, debil) herauskommen
  kc_u: (t) => ` Das Ergebnis liegt in der Größenordnung ${zehn(t)}: Schreibe nur die Zahl vor · ${zehn(t)} (für 7,25 · ${zehn(t)} schreibst du 7,25).`,
  kc_h: (t) => `Nur die Zahl vor · 10⁻${String(t).split("").map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("")}, mit Dezimalkomma. Beispiel: 7,25`,
  kc_s: [(sub, r) => `${KC} = ${cX(sub)} = <b>${r}</b>`,
    (kc, T, rt, dn, v, r) => `${KP} = ${KC} · (RT)<sup>Δn</sup> = ${kc} · (0,082 · ${T})${dn === "1" ? "" : `<sup>${dn}</sup>`} = ${kc} · ${rt}${dn === "1" ? "" : `<sup>${dn}</sup>`} = ${r ? `${sig(v, 3)}: Schreibe <b>${r}</b>` : `<b>${v}</b>`}`,
    (n0, sq, x, r) => `Tabelle (mol/L): Anfang ${n0}; ${n0}; 0. Änderung −x; −x; +2x. Gleichgewicht ${n0} − x; ${n0} − x; 2x. ${KC} = (2x)²/(${n0} − x)²: Beide Seiten sind Quadrate, also 2x/(${n0} − x) = √${KC} = ${sq}. Multipliziere mit dem Nenner: 2x = ${sq} · ${n0} − ${sq}x, also x = ${sq} · ${n0}/(2 + ${sq}) = ${dez(x, 3)}; c(HI) = 2x = <b>${r} mol/L</b>`,
    (n0, V, c0, K, disc, sq, d2, al, r) => { disc = sig(disc, 4); sq = sig(sq, 4); al = sig(al, 3); const k = c0 === "1" ? "" : c0; return `Anfangskonzentration: c₀ = n₀/V = ${n0}/${V} = ${c0} mol/L. Tabelle (mol/L), mit x = c₀ · α: Anfang ${c0}; 0; 0. Änderung −${k}α; +${k}α; +${k}α. Gleichgewicht ${k ? `${k}(1 − α)` : "1 − α"}; ${k}α; ${k}α. ${KC} = ${k ? `(${k}α)²/[${k}(1 − α)] = ` : ""}${k}α²/(1 − α) = ${K}. Multipliziere mit dem Nenner und bringe alles auf eine Seite: ${k}α² + ${K}α − ${K} = 0. α = [−${K} + √(${K}² + 4 · ${c0} · ${K})]/(2 · ${c0}) = (−${K} + √${disc})/${d2} = (−${K} + ${sq})/${d2} = ${al} (die negative Lösung ist nicht sinnvoll): <b>${r} %</b>`; },
    (two, a, ra, pa, tot, xr, xp, P, pr, pp, r) => ([xr, xp, pr, pp] = [xr, xp, pr, pp].map(x => sig(x, 3)), `Am Anfang sind es n₀ mol, mit α = ${a}. Im Gleichgewicht: ${two ? "N₂O₄" : "PCl₅"}, n₀(1 − α) = ${ra}n₀; ${two ? `NO₂, 2n₀α = ${pa}n₀` : `PCl₃ und Cl₂, je n₀α = ${pa}n₀`}; insgesamt n₀(1 + α) = ${tot}n₀. Stoffmengenanteile: ${ra}/${tot} = ${xr} und ${pa}/${tot} = ${xp}. Partialdrücke (p = x · p<sub>ges</sub>, mit p<sub>ges</sub> = ${P} atm): ${pr} atm und ${pp} atm. ` +
      (two ? `${KP} = p(NO₂)²/p(N₂O₄) = ${pp}²/${pr} = <b>${r}</b>` : `${KP} = p(PCl₃) · p(Cl₂)/p(PCl₅) = ${pp} · ${pp}/${pr} = <b>${r}</b>`))],
  ks_q: [(f, ks, t) => `${f} hat ${KL} = ${ks}. Wie groß ist die molare Löslichkeit s? Das Ergebnis liegt in der Größenordnung ${zehn(t)} mol/L: Schreibe nur die Zahl vor · ${zehn(t)} (für s = 7,25 · ${zehn(t)} mol/L schreibst du 7,25).`,
    (f, ks, V1, r1, c1, V2, r2, c2) => `Man mischt ${V1} mL ${r1}-Lösung (${c1} mol/L) mit ${V2} mL ${r2}-Lösung (${c2} mol/L). Fällt ${f} aus (${KL} = ${ks})?`],
  ks_o: ["Ja, es fällt aus", "Nein, es fällt nichts aus"],
  ks_s: [(kind, ks, k4, r, t) => (kind === 2 ? `Salz vom Typ AB: ${KL} = s · s = s², also s = √(${ks})` : `Salz vom Typ AB₂: ${KL} = s · (2s)² = 4s³, also s = ∛(${KL}/4) = ∛(${k4})`) + ` = ${r} · ${zehn(t)} mol/L: Schreibe <b>${r}</b>`,
    (V1, V2, V, i1, c1, a, i2, c2, b, n, q, ks, ok) => ([a, b, q] = [a, b, q].map(x => sig(x, 2)), `Gesamtvolumen: ${V1} + ${V2} = ${V} mL. Beim Mischen wird jede Lösung verdünnt: c(${i1}) = ${zp(c1)} · ${V1}/${V} = ${a} mol/L; c(${i2}) = ${zp(c2)} · ${V2}/${V} = ${b} mol/L. Q = c(${i1}) · c(${i2})${n === 2 ? "²" : ""} = ${zp(a)} · ${n === 2 ? `(${b})²` : zp(b)} = ${q}; ${ok ? `Q &gt; ${KL} = ${ks}: <b>Es fällt aus</b>` : `Q &lt; ${KL} = ${ks}: <b>Es fällt nichts aus</b>`}`)],
  ph_q: [(f, c) => `Welchen pH-Wert hat eine ${f}-Lösung mit ${c} mol/L?`, (va, ca, vb, cb) => `Man mischt ${va} mL Salzsäure (HCl, ${ca} mol/L) mit ${vb} mL Natronlauge (NaOH, ${cb} mol/L). Welchen pH-Wert hat die Mischung?`],
  ph_s: [(kind, f, z, c, x, p, r) => kind === "a" ? `Starke Säure: ${OX} = ${c} mol/L; pH = −lg ${x} ${gl(x, r)} <b>${r}</b>`
      : `Starke Base${z === 2 ? `: Jede Formeleinheit ${f} liefert 2 OH⁻, also ${HY} = 2 · ${c} = ${x} mol/L` : `: ${HY} = ${x} mol/L`}; pOH = −lg ${x} ${gl(x, p)} ${p}; pH = 14 − ${p} = <b>${r}</b>`,
    misch("Säure und Base neutralisieren sich genau")],
  db_q: [(f, ka, c) => `Welchen pH-Wert hat eine Lösung von ${dat(f)} mit c₀ = ${c} mol/L (${KS} = ${ka})?`, (c, ph) => `Eine schwache Säure HA mit c₀ = ${c} mol/L hat pH = ${ph}. Wie groß ist ihr Protolysegrad α (in %)?`,
    (c, kb) => `Welchen pH-Wert hat eine Ammoniaklösung mit c₀ = ${c} mol/L (${KB} = ${kb})?`,
    (c, ph, t) => `Die Lösung einer schwachen Säure HA mit c₀ = ${c} mol/L hat pH = ${ph}. Wie groß ist ${KS}? Das Ergebnis liegt in der Größenordnung ${zehn(t)}: Schreibe nur die Zahl vor · ${zehn(t)}.`],
  db_s: [(ka, c, xa, pc, ok, x, r) => (xa = sig(xa, 2), pc = sig(pc, 2), x = sig(x, 2), `${KS} = x²/(${c} − x). Mit der Näherung ist x ≈ √(${KS} · c₀) = √(${ka} · ${c}) = ${xa} mol/L, das sind etwa ${pc} % von c₀: ` +
      (ok ? `Das ist kleiner als 5 %, die Näherung ist erlaubt. ${OX} = ${xa} mol/L` : `Das ist größer als 5 %, die Näherung ist nicht erlaubt. Quadratische Gleichung: x² + ${ka} · x − ${ka} · ${c} = 0; ihre positive Lösung ist x = ${x} mol/L = ${OX}`) + `; pH = −lg ${OX} ${gl(ok ? xa : x, r)} <b>${r}</b>`),
    (ph, x, c, r) => (x = sig(x, 3), `${OX} = 10<sup>−${ph}</sup> = ${x} mol/L = x; α = x/c₀ = ${zp(x)}/${c} = <b>${r} %</b>`),
    (c, x, p, r) => `Schwache Base: ${HY} = x ≈ √(${KB} · c₀) = √(1,8 · 10<sup>−5</sup> · ${c}) = ${sig(x, 3)} mol/L; pOH ${gl(x, p)} ${p}; pH = 14 − ${p} = <b>${r}</b>`,
    (ph, x, c, cx, ka, r, t, pc) => ([x, cx, ka] = [x, cx, ka].map(y => sig(y, 3)), pc = sig(pc, 2), `Hier rechnet man umgekehrt: Jetzt ist x bekannt. ${OX} = 10<sup>−${ph}</sup> = ${x} mol/L = x. Nach der Tabelle ist c(A⁻) = ${OX} = x und c(HA) = c₀ − x = ${c} − ${zp(x)} = ${cx} mol/L. ${KS} = x²/(c₀ − x) = (${x})²/${cx} = ${ka}: Schreibe <b>${r}</b> (die Säure ist zu etwa ${pc} % protolysiert)`)],
  va_q: [(va, cb, vb, f, p) => `${va} mL einer ${f}-Lösung werden mit ${vb} mL Natronlauge (NaOH, ${cb} mol/L) genau neutralisiert. Wie groß ist die Konzentration der Säure (in mol/L)?`,
    (s) => `Reagiert eine wässrige Lösung von ${s} sauer, neutral oder basisch?`, (pka, b, a) => `Ein Puffer hat ${PKS} = ${pka}, c(Base) = ${b} mol/L und c(Säure) = ${a} mol/L. Welchen pH-Wert hat er?`,
    (va, ca, cb, vb) => `Man titriert ${va} mL Salzsäure (HCl, ${ca} mol/L) mit Natronlauge (NaOH, ${cb} mol/L). Welchen pH-Wert hat die Lösung, nachdem man ${vb} mL Natronlauge zugegeben hat?`,
    (m, c, v) => `Man löst ${m} g technisches Natriumhydroxid (NaOH mit Verunreinigungen) in Wasser und titriert mit Salzsäure (HCl, ${c} mol/L): Man verbraucht ${v} mL. Wie groß ist die Reinheit (Massenanteil von NaOH, in %)? (M(NaOH) = 40,0 g/mol)`],
  va_o: ["Sauer", "Neutral", "Basisch"],
  va_s: [(f, p, cb, vb, nb, na, va, r) => `n(OH⁻) = c · V = ${cb} · ${vb} = ${nb} mol. ${p === 2 ? `Jedes Molekül ${f} gibt 2 H⁺ ab: n(${f}) = n(OH⁻)/2 = ${na} mol` : `Jedes Molekül ${f} gibt 1 H⁺ ab: n(${f}) = n(OH⁻) = ${na} mol`}; c = n/V = ${zp(na)}/${va} = <b>${r} mol/L</b>`,
    (k, why) => `<b>${S.va_o[k]}</b>: ${why}`,
    (pka, b, a, lg, r) => `pH = ${PKS} + lg(c(Base)/c(Säure)) = ${pka} + lg(${b}/${a}) ${b === a ? "=" : "≈"} ${pka} + ${par(lg)} = <b>${r}</b>`,
    misch("Das ist der Äquivalenzpunkt"),
    (c, v, n, mm, m, r) => `n(HCl) = c · V = ${c} · ${v} = ${n} mol = n(NaOH) (sie reagieren im Verhältnis 1 : 1). m(NaOH) = n · M = ${zp(n)} · 40,0 = ${mm} g. Reinheit = ${mm}/${m} · 100 % = <b>${r} %</b>`],
  hi_sal: [["NaCl", 1, "Salz aus einer starken Säure und einer starken Base: Seine Ionen reagieren nicht mit Wasser."], ["CH₃COONa (Natriumacetat)", 2, "Das Acetat-Ion reagiert mit Wasser und bildet OH⁻."], ["NH₄Cl", 0, "NH₄⁺ reagiert mit Wasser und bildet H₃O⁺."],
    ["KNO₃", 1, "Salz aus einer starken Säure und einer starken Base."], ["Na₂CO₃", 2, "Das Carbonat-Ion reagiert mit Wasser und bildet OH⁻."], ["NaClO (Natriumhypochlorit, im Chlorreiniger)", 2, "Das Hypochlorit-Ion reagiert mit Wasser und bildet OH⁻."],
    ["NH₄NO₃", 0, "NH₄⁺ reagiert mit Wasser und bildet H₃O⁺; NO₃⁻ stammt aus einer starken Säure."], ["KCN", 2, "CN⁻, die korrespondierende Base der schwachen Säure HCN, reagiert mit Wasser und bildet OH⁻."], ["NaF", 2, "F⁻, die korrespondierende Base von HF, reagiert mit Wasser und bildet OH⁻."],
    ["K₂SO₄", 1, "Salz aus einer starken Säure und einer starken Base: Weder K⁺ noch SO₄²⁻ reagiert merklich mit Wasser."], ["CaCl₂", 1, "Salz aus einer starken Säure und einer starken Base."], ["NaHCO₃ (Natron, Natriumhydrogencarbonat)", 2, "HCO₃⁻ verhält sich als Base und bildet OH⁻ (pH ≈ 8,3)."]],
  hl_q: (s, c, par_, k, bas) => `Welchen pH-Wert hat eine ${s}-Lösung mit ${c} mol/L? (${bas ? KS : KB}(${par_}) = ${k}; ${KW} = ${zehn(14)})`,
  hl_s: (ion, esp, bas, par_, k, K, c, x, p, r) => (K = sig(K, 2), x = sig(x, 2), `${esp} reagiert nicht mit Wasser, ${ion} schon: Es ist eine schwache ${bas ? "Base" : "Säure"}. ${bas ? `${KB} = ${KW}/${KS}` : `${KS} = ${KW}/${KB}`} = ${zehn(14)}/(${k}) = ${K}. ` +
    `Man rechnet wie bei einer schwachen ${bas ? "Base" : "Säure"}: ${bas ? HY : OX} ≈ √(${K} · ${c}) = ${x} mol/L; ` + (bas ? `pOH ${gl(x, p)} ${p}; pH = 14 − ${p} = <b>${r}</b> (basisch)` : `pH ${gl(x, r)} <b>${r}</b> (sauer)`)),
  rx_q: [(el, sp) => `Welche Oxidationszahl hat ${el} in ${sp}? (Schreibe sie mit arabischen Ziffern: bei negativen Zahlen mit Minuszeichen, bei positiven genügt die Zahl.)`, (a, b) => `Teilgleichung ${a} → ${b}: Wie viele Elektronen werden pro Atom des Elements, dessen Oxidationszahl sich ändert, aufgenommen oder abgegeben?`,
    (sk, med, sp) => `Gleiche mit Teilgleichungen in ${med} Lösung aus: ${sk}. Welchen Koeffizienten hat ${sp} in der ausgeglichenen Ionengleichung mit den kleinsten ganzen Zahlen?`,
    (V, vd, vt, c, v) => `Man titriert ${V} mL einer Lösung von ${vd} in saurer Lösung mit ${vt} (${c} mol/L) und verbraucht ${v} mL. Wie groß ist die Konzentration von ${vd} (in mol/L)?`],
  rx_s: [(sp, eq, r) => `In ${sp} ist die Summe der Oxidationszahlen gleich der Ladung des Teilchens (0): ${eq}, also x = <b>${vz(r)}</b>`,
    (a, b, el, o1, o2, r) => `Die Oxidationszahl von ${el} ${o2 < o1 ? "sinkt" : "steigt"} von ${vz(o1)} in ${a} auf ${vz(o2)} in ${b}, also um ${r}: Jedes ${el}-Atom ${o2 < o1 ? "nimmt" : "gibt"} <b>${r} ${r === 1 ? "Elektron" : "Elektronen"}</b> ${o2 < o1 ? "auf" : "ab"} (es wird ${o2 < o1 ? "reduziert" : "oxidiert"})`,
    (red, ox, eq, sp, n) => `Reduktion: ${red}. Oxidation: ${ox}. Addiere beide (die Elektronen heben sich auf) und kürze, was auf beiden Seiten steht: ${eq}. Der Koeffizient von ${sp} ist <b>${n}</b>`,
    (eq, vt, vd, rt, c, v, nt, nd, V, r) => `Ausgeglichene Gleichung: ${eq}. n(${vt}) = c · V = ${c} · ${v} = ${nt} mol; mit 1 mol ${vt} reagieren ${rt} mol ${vd}: n(${vd}) = ${rt} · ${zp(nt)} = ${nd} mol; c = n/V = ${zp(nd)}/${V} = <b>${r} mol/L</b>`],
  // [Reaktionsschema, Lösung, Teilgleichung der Reduktion (mit Faktor), der Oxidation (mit Faktor), ausgeglichene Gleichung, [[Teilchen, Koeffizient], …]]
  rx_aj: [["MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺", "saurer", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (mal 1)", "Fe²⁺ → Fe³⁺ + e⁻ (mal 5)", "MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O", [["H⁺", 8], ["Fe²⁺", 5], ["H₂O", 4]]],
    ["Cr₂O₇²⁻ + I⁻ → Cr³⁺ + I₂", "saurer", "Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O (mal 1)", "2 I⁻ → I₂ + 2 e⁻ (mal 3)", "Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O", [["H₂O", 7], ["H⁺", 14], ["I⁻", 6], ["I₂", 3]]],
    ["Cu + NO₃⁻ → Cu²⁺ + NO", "saurer", "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O (mal 2)", "Cu → Cu²⁺ + 2 e⁻ (mal 3)", "3 Cu + 2 NO₃⁻ + 8 H⁺ → 3 Cu²⁺ + 2 NO + 4 H₂O", [["H⁺", 8], ["H₂O", 4], ["Cu", 3]]],
    ["MnO₄⁻ + H₂O₂ → Mn²⁺ + O₂", "saurer", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (mal 2)", "H₂O₂ → O₂ + 2 H⁺ + 2 e⁻ (mal 5)", "2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O (von den 16 H⁺ kürzt man die 10, die entstehen)", [["O₂", 5], ["H⁺", 6], ["H₂O", 8]]],
    ["MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ + CO₂", "saurer", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (mal 2)", "C₂O₄²⁻ → 2 CO₂ + 2 e⁻ (mal 5)", "2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O", [["CO₂", 10], ["H⁺", 16], ["H₂O", 8]]],
    ["MnO₄⁻ + Cl⁻ → Mn²⁺ + Cl₂", "saurer", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (mal 2)", "2 Cl⁻ → Cl₂ + 2 e⁻ (mal 5)", "2 MnO₄⁻ + 10 Cl⁻ + 16 H⁺ → 2 Mn²⁺ + 5 Cl₂ + 8 H₂O", [["Cl₂", 5], ["Cl⁻", 10], ["H₂O", 8]]],
    ["Ag + NO₃⁻ → Ag⁺ + NO", "saurer", "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O (mal 1)", "Ag → Ag⁺ + e⁻ (mal 3)", "3 Ag + NO₃⁻ + 4 H⁺ → 3 Ag⁺ + NO + 2 H₂O", [["H⁺", 4], ["Ag", 3], ["H₂O", 2]]],
    ["MnO₄⁻ + SO₃²⁻ → MnO₂ + SO₄²⁻", "basischer", "MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 OH⁻ (mal 2)", "SO₃²⁻ + 2 OH⁻ → SO₄²⁻ + H₂O + 2 e⁻ (mal 3)", "2 MnO₄⁻ + 3 SO₃²⁻ + H₂O → 2 MnO₂ + 3 SO₄²⁻ + 2 OH⁻ (man kürzt auf jeder Seite 3 H₂O und 6 OH⁻)", [["OH⁻", 2], ["SO₃²⁻", 3], ["H₂O", 1]]],
    ["Cl₂ → Cl⁻ + ClO₃⁻ (Disproportionierung)", "basischer", "Cl₂ + 2 e⁻ → 2 Cl⁻ (mal 5)", "Cl₂ + 12 OH⁻ → 2 ClO₃⁻ + 6 H₂O + 10 e⁻ (mal 1)", "6 Cl₂ + 12 OH⁻ → 10 Cl⁻ + 2 ClO₃⁻ + 6 H₂O; geteilt durch 2: 3 Cl₂ + 6 OH⁻ → 5 Cl⁻ + ClO₃⁻ + 3 H₂O", [["Cl⁻", 5], ["OH⁻", 6], ["Cl₂", 3]]]],
  pi_q: [(c, a) => `Berechne die Zellspannung ΔE° (in V) der galvanischen Zelle aus den Elektroden ${c} und ${a} (die erste ist die Kathode).`,
    (m, ion) => `Reagiert ${m} unter Standardbedingungen spontan mit ${ion.startsWith("H⁺ ") ? "Salzsäure (sie enthält H⁺)" : `einer Lösung, die ${ion} enthält`}?`,
    (rx, n, e) => `Die galvanische Zelle mit der Reaktion ${rx} hat ΔE° = ${e} V; pro Formelumsatz gehen ${n} Elektronen über. Wie groß ist ΔG° (in kJ)? (${FC})`,
    (c, ec, a, ea) => `Man baut unter Standardbedingungen eine galvanische Zelle aus den Elektroden ${c} (E° = ${ec} V) und ${a} (E° = ${ea} V). Wie lautet ihr Zelldiagramm?`],
  pi_n: (red, ox, n) => `. Teilgleichungen: Kathode, ${red}; Anode, ${ox}. Zelldiagramm: ${n}`,
  pi_o: ["Ja", "Nein"],
  pi_s: [(c, ec, a, ea, r) => `Kathode (größeres E°, Reduktion): ${c}, ${ec} V. Anode (Oxidation): ${a}, ${ea} V. ΔE° = E°(Kathode) − E°(Anode) = ${ec} − (${ea}) = <b>${r} V</b>`,
    (pc, ec, pa, ea, e, ok) => `Bei dieser Reaktion würde ${teil(pc, 0)} reduziert (Kathode, E°(${pc}) = ${ec} V) und ${teil(pa, 1)} oxidiert (Anode, E°(${pa}) = ${ea} V): ΔE° = ${ec} − (${ea}) = ${e} V, ${ok ? "positiv" : "negativ"}: <b>${ok ? "Ja" : "Nein"}</b>, die Reaktion ist ${ok ? "" : "nicht "}spontan`,
    (n, e, j, r) => `ΔG° = −z · F · ΔE° = −${n} · 96 485 · ${e} = ${j} J = <b>${r} kJ</b> (geteilt durch 1000)`,
    (a, ea, c, ec, ox, red, n) => `Das Redoxpaar mit dem kleineren E°, ${a} (${ea} V), ist die Anode: Dort läuft die Oxidation ab (${ox}); sie steht links. Das mit dem größeren E°, ${c} (${ec} V), ist die Kathode: Dort läuft die Reduktion ab (${red}); sie steht rechts. Ein Strich trennt jedes Metall von seinem Ion, und der Doppelstrich (‖) ist die Salzbrücke: <b>${n}</b>`],
  fa_q: [(m, z, I, t, fund) => `Welche Masse ${m} (in g) ${fund ? "gewinnt man bei der Elektrolyse einer Salzschmelze" : "scheidet sich ab"}, wenn ${t} min lang ein Strom von ${I} A fließt? Die Ionen haben die Ladung ${z}+. (M = ${MOL[m]} g/mol; ${FC})`,
    (m, z, g, I, fund) => `Wie viele Minuten braucht man bei ${I} A, um ${fund ? "durch Elektrolyse einer Salzschmelze " : ""}${g} g ${m} ${fund ? "zu gewinnen" : "abzuscheiden"}? Die Ionen haben die Ladung ${z}+. (M = ${MOL[m]} g/mol; ${FC})`, (n) => `Welche Ladung (in C) braucht man, um durch Elektrolyse von Wasser ${n} mol H₂ herzustellen? (${FC})`,
    (h2, I, t) => `Bei der Elektrolyse von Wasser fließt ${t} min lang ein Strom von ${I} A. Welches Volumen (in L) ${h2 ? "H₂ entsteht an der Kathode" : "O₂ entsteht an der Anode"}, gemessen bei 25 °C und 1 atm? (${FC}; R = 0,082 atm·L/(mol·K))`,
    (i1, i2, g, m1, m2, M1, M2) => `Zwei Elektrolysezellen sind in Reihe geschaltet: Die erste enthält ${i1}, die zweite ${i2}. In der ersten scheiden sich ${g} g ${m1} ab. Wie viel Gramm ${m2} scheiden sich in der zweiten ab? (M: ${m1} ${M1} g/mol; ${m2} ${M2} g/mol)`],
  fa_s: [(t, ts, I, Q, ne, z, nm, M, r) => ([ne, nm] = [ne, nm].map(x => sig(x, 3)), `t = ${t} min = ${ts} s. Q = I · t = ${I} · ${ts} = ${Q} C; n(e⁻) = Q/F = ${Q}/96 485 = ${ne} mol; jedes Ion nimmt ${z} e⁻ auf: n(Metall) = ${zp(ne)}/${z} = ${nm} mol; m = n · M = ${zp(nm)} · ${M} = <b>${r} g</b>`),
    (g, M, nm, z, ne, Q, I, ts, r) => ([ne, nm] = [ne, nm].map(x => sig(x, 3)), `n(Metall) = m/M = ${g}/${M} = ${nm} mol; n(e⁻) = ${z} · ${zp(nm)} = ${ne} mol; Q = n(e⁻) · F = ${Q} C; t = Q/I = ${Q}/${I} = ${ts} s = <b>${r} min</b>`),
    (n, ne, r) => `Kathode: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻. Für 1 mol H₂ braucht man also 2 mol e⁻: n(e⁻) = 2 · ${n} = ${ne} mol; Q = n(e⁻) · F = ${ne} · 96 485 = <b>${r} C</b>`,
    (h2, t, ts, I, Q, ne, e, ng, r) => ([ne, ng] = [ne, ng].map(x => sig(x, 3)), `t = ${t} min = ${ts} s. Q = I · t = ${I} · ${ts} = ${Q} C; n(e⁻) = Q/F = ${Q}/96 485 = ${ne} mol. ${h2 ? "Kathode: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻, 2 e⁻ pro H₂" : "Anode: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻, 4 e⁻ pro O₂"}: n = ${zp(ne)}/${e} = ${ng} mol. V = nRT/p = ${zp(ng)} · 0,082 · 298/1 = <b>${r} L</b>`),
    (g, M1, n1, z1, ne, z2, n2, M2, r) => ([n1, ne, n2] = [n1, ne, n2].map(x => sig(x, 3)), `Durch beide Zellen fließt die gleiche Ladung, also die gleiche Stoffmenge an Elektronen. Erste Zelle: n = ${g}/${M1} = ${n1} mol; jedes Ion nimmt ${z1} e⁻ auf: n(e⁻) = ${z1} · ${zp(n1)} = ${ne} mol. Zweite Zelle: Jedes Ion nimmt ${z2} e⁻ auf: n = ${zp(ne)}/${z2} = ${n2} mol; m = n · M = ${zp(n2)} · ${M2} = <b>${r} g</b>`)],
  // quim12.cuanticos: warum die Kombination möglich ist oder nicht (gleiche Reihenfolge wie im Code)
  cu_why: ["l &lt; n und |m<sub>l</sub>| ≤ l; es ist ein 2p-Orbital.", "l muss kleiner als n sein.", "Bei l = 2 geht m<sub>l</sub> nur von −2 bis +2.", "Es ist das 5s-Orbital.", "Es ist ein 3d-Orbital.", "m<sub>s</sub> kann nur +½ oder −½ sein.", "Es ist ein 4f-Orbital."],
  pe_w: ["größten", "kleinsten"],
  hi_m: ["CH₄", "C₂H₄ (Ethen)", "C₂H₂ (Ethin)", "CO₂", "N₂", "HCN", "H₂O", "CH₂O (Methanal)", "C₃H₆ (Propen)", "O₂"],
  en_f: ["Methan", "Propan", "Ethanol", "Butan", "Glucose"],
  he_gr: "C(Graphit)", he_y: " und ", he_et: "Ethanol",
  kc_y: [" und ", ", ", " und "], kc_sol: "(Feststoffe kommen nicht vor)",
  db_f: ["Essigsäure", "Flusssäure", "Hypochlorige Säure", "Benzoesäure"],
  rx_ox: "(Oxalat)", rx_per: "(es ist ein Peroxid)",
  pi_hcl: "(Salzsäure)", pi_dan: "(Daniell-Element)",
  el: { Mn: "Mangan", Cr: "Chrom", S: "Schwefel", N: "Stickstoff", Cl: "Chlor", O: "Sauerstoff", C: "Kohlenstoff", Fe: "Eisen", Zn: "Zink", Cu: "Kupfer", Ag: "Silber", Mg: "Magnesium", Pb: "Blei",
    Ni: "Nickel", Au: "Gold", Al: "Aluminium" },
});
// ── Letzter Schliff der ganzen Aufgabe (gen/quim12.js ruft S.quim12.post nach dem Runden auf) ──
// Kein DE.wrap(S): fin sucht die Zahlen in der Lösung, und dort dürfen vorher weder U+00A0 noch Ziffernlücken stehen.
const UNIT = /(\d(?:<\/b>)?) (?=(?:atm|eV|nm|V|A|C|D)(?![\p{L}\d]))/gu;
const MAL = /(?<=[\d)½²³]|<\/sup>)·(?=[\d(√])/g;                                 // 2·(−285,8) aus dem Code → 2 · (−285,8)
const fx = s => DE.tidy(s.replace(MAL, " · ").replace(/96 485/g, "96\u202f485")).replace(UNIT, "$1\u00a0");
S.post = it => {
  // orden: Die Tabelle des Codes hat die Köpfe [A], [B] und v₀ (mol·L⁻¹·s⁻¹)
  it.q = it.q.replace(/>\[([AB])\] \(mol\/L\)</g, ">c($1) (mol/L)<").replace("v₀ (mol·L⁻¹·s⁻¹)", "v₀ (mol/(L·s))");
  if (it.kind === "num") {
    const s = String(it.sol), b = [...s.matchAll(/<b>([^<]*?\d)( ?[^<\d]*)<\/b>/g)].pop();
    // gleichwertige Schreibweise der Einheit: 0,05 M
    if (b && b[2].trim() === "mol/L") it.unit = [].concat(it.unit || [], "M", "molar");
    // die Antwort steht wie in der Lösung da: pH = 2,70, ΔE° = +1,10 V
    if (b && it.ansHtml == null) { const v = window.WA.parseNum(b[1]); if (v !== null && Math.abs(v - it.ans) < 1e-9) it.ansHtml = b[1]; }
  }
  // fin schreibt 14 − 3,02 = 10,98 als «≈ 11,0»; pH-Werte stehen in den Lektionen mit zwei Dezimalstellen
  if (it.kind === "num" && /pH = 14 − [\d,]+ [=≈] <b>/.test(it.sol)) {
    const ph = it.ans.toFixed(2).replace(".", ",");
    it.sol = it.sol.replace(/(pH = 14 − [\d,]+) [=≈] <b>[\d,]+<\/b>/, `$1 = <b>${ph}</b>`); it.ansHtml = ph;
  }
  if (typeof it.sol === "string") it.sol = it.sol.replace("− (0,00)", "− 0,00").replace(/(= |[^\d,])1n₀/g, "$1n₀");
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  // die gezeigte Antwort gilt immer
  if (it.kind === "num" && it.tol != null) {
    const v = window.WA.parseNum(window.WA.answerHtml(it).replace(/<[^>]+>/g, "")), d = Math.abs(v - it.ans);
    if (v !== null && d > it.tol) it.tol = d + 1e-9;
  }
  return it;
};
})();
