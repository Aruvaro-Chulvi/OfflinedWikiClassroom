/* WikiAula — Texte und Banken von gen/quim11.js (Chemie, Klasse 11), auf Deutsch.
   Formelzeichen wie in den Lektionen: (n; l; mₗ; mₛ); p, V, T, ϑ, ρ, p_ges, p_O₂, x_O₂; c, w, b; n = m/M, k = M/M_emp;
   ΔT_kr, K_kr, ΔT_eb, K_eb, i, Π; η = tatsächliche / theoretische Masse · 100 %. Cl₂O, Dichloroxid; Ethansäureethylester.
   Leerzeichen vor Einheiten, Ziffernlücken und weitere richtige Antworten: S.post am Dateiende. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.quim11 = G.quim11 || {};
const DE = window.WA.I18N.de.gram;
const { qty, cap } = DE;
const MK = "\u2063";                                        // Marke von gen/quim11.js für gerundete Werte
const ohne = s => String(s).split(MK).join("");
const [TKR, KKR] = ["ΔT", "K"].map(x => `${x}<sub>kr</sub>`), [TEB, KEB] = ["ΔT", "K"].map(x => `${x}<sub>eb</sub>`);
const VE = n => qty(n, "Valenzelektron|n|Valenzelektronen").replace(/^\S+/, "<b>$&</b>");
const ID = { Sauerstoff: "oxid", Schwefel: "sulfid", Stickstoff: "nitrid", Fluor: "fluorid", Chlor: "chlorid", Brom: "bromid" };
const ION = { Chlor: "Chlorid", Natrium: "Natrium", Calcium: "Calcium" };       // Chloridionen, Natriumionen
const SF = { "Schwefelsäure": "H₂SO₄", "Salzsäure": "HCl", "Salpetersäure": "HNO₃", "Ammoniaklösung": "NH₃" };   // gelöster Stoff
const dat = s => s.replace(/ige Säure$/, "iger Säure");                          // von Schwefliger Säure, von Schwefelsäure
const lsg = f => /^(?:Glucose|Harnstoff)$/.test(f) ? f + "lösung" : f + "-Lösung";   // Glucoselösung, NaCl-Lösung
Object.assign(S, {
  familia: {
    q: x => `Zu welcher Elementgruppe gehört ${x}?`,
    cats: ["Alkalimetalle (Gruppe 1)", "Erdalkalimetalle (Gruppe 2)", "Übergangsmetalle (Gruppen 3 bis 12)", "Halogene (Gruppe 17)", "Edelgase (Gruppe 18)", "Chalkogene (Gruppe 16)"],
    why: ["Ein Valenzelektron: sehr reaktionsfreudige Metalle.", "Zwei Valenzelektronen.", "d-Block: Gruppen 3 bis 12.", "Sieben Valenzelektronen: sehr reaktionsfreudige Nichtmetalle.", "Die Valenzschale ist voll besetzt: Diese Elemente reagieren fast nie.", "Sechs Valenzelektronen."],
    items: [["Natrium", 0], ["Kalium", 0], ["Lithium", 0], ["Magnesium", 1], ["Calcium", 1], ["Barium", 1], ["Eisen", 2], ["Kupfer", 2], ["Zink", 2], ["Gold", 2],
      ["Chlor", 3], ["Fluor", 3], ["Iod", 3], ["Brom", 3], ["Neon", 4], ["Argon", 4], ["Helium", 4], ["Sauerstoff", 5], ["Schwefel", 5], ["Selen", 5],
      ["Rubidium", 0], ["Strontium", 1], ["Silber", 2], ["Krypton", 4], ["Tellur", 5]],
    find: null,
  },
  geometria: {
    // Ionen heißen Ionen; jedes Teilchen mit den Schritten der Lektion: Lewis-Formel → Elektronengruppen am Zentralatom → Form nach den Atomen
    q: x => /-Ion /.test(x) ? `Welche Geometrie hat das ${x}?` : `Welche Geometrie hat das Molekül ${x}?`,
    cats: ["Linear", "Trigonal eben", "Tetraedrisch", "Trigonal-pyramidal", "Gewinkelt"],
    why: ["2 Elektronengruppen am Zentralatom und kein freies Elektronenpaar.", "3 Elektronengruppen am Zentralatom und kein freies Elektronenpaar.", "4 Bindungen am Zentralatom und kein freies Elektronenpaar.",
      "3 Bindungen und 1 freies Elektronenpaar am Zentralatom.", "2 Bindungen und 2 freie Elektronenpaare am Zentralatom."],
    items: [["CO₂", 0, "Zentralatom C mit zwei Doppelbindungen C=O und ohne freies Elektronenpaar: 2 Gruppen (jede Doppelbindung zählt als eine) → linear, 180°."],
      ["BeCl₂", 0, "Zentralatom Be mit zwei Bindungen Be–Cl und ohne freies Elektronenpaar (Be hat nur 4 Elektronen, eine Ausnahme von der Oktettregel): 2 Gruppen → linear."],
      ["HCN", 0, "Zentralatom C mit einer Bindung C–H und einer Dreifachbindung C≡N, ohne freies Elektronenpaar: 2 Gruppen → linear."],
      ["BF₃", 1, "Zentralatom B mit drei Bindungen B–F und ohne freies Elektronenpaar (B hat nur 6 Elektronen): 3 Gruppen → trigonal eben, 120°."],
      ["HCHO (Methanal)", 1, "Zentralatom C mit zwei Bindungen C–H und einer Doppelbindung C=O, ohne freies Elektronenpaar: 3 Gruppen (die Doppelbindung zählt als eine) → trigonal eben."],
      ["BCl₃", 1, "Zentralatom B mit drei Bindungen B–Cl und ohne freies Elektronenpaar: 3 Gruppen → trigonal eben, 120°."],
      ["CH₄", 2, "Zentralatom C mit vier Bindungen C–H und ohne freies Elektronenpaar: 4 Gruppen → tetraedrisch, 109,5°."],
      ["CCl₄", 2, "Zentralatom C mit vier Bindungen C–Cl und ohne freies Elektronenpaar: 4 Gruppen → tetraedrisch."],
      ["Ammonium-Ion NH₄⁺", 2, "Elektronen: 5 + 4 · 1 − 1 = 8 (wegen der Ladung + zieht man eines ab). Zentralatom N mit vier Bindungen N–H, die alle 8 verbrauchen: kein freies Elektronenpaar → 4 Gruppen → tetraedrisch."],
      ["SiH₄", 2, "Zentralatom Si mit vier Bindungen Si–H und ohne freies Elektronenpaar: 4 Gruppen → tetraedrisch."],
      ["NH₃", 3, "Zentralatom N mit drei Bindungen N–H und 1 freien Elektronenpaar: 4 Gruppen, tetraedrisch angeordnet; die Atome bilden eine Pyramide mit dem N an der Spitze → trigonal-pyramidal, 107°."],
      ["PCl₃", 3, "Zentralatom P mit drei Bindungen P–Cl und 1 freien Elektronenpaar: 4 Gruppen; die Atome bilden eine Pyramide → trigonal-pyramidal."],
      ["Oxonium-Ion H₃O⁺", 3, "Elektronen: 3 · 1 + 6 − 1 = 8. Zentralatom O mit drei Bindungen O–H und 1 freien Elektronenpaar: 4 Gruppen; die Atome bilden eine Pyramide → trigonal-pyramidal."],
      ["H₂O", 4, "Zentralatom O mit zwei Bindungen O–H und 2 freien Elektronenpaaren: 4 Gruppen, tetraedrisch angeordnet, aber die drei Atome bilden ein V → gewinkelt, 104,5°."],
      ["H₂S", 4, "Zentralatom S mit zwei Bindungen S–H und 2 freien Elektronenpaaren: 4 Gruppen; die Atome bilden ein V → gewinkelt."],
      ["OF₂", 4, "Zentralatom O mit zwei Bindungen O–F und 2 freien Elektronenpaaren: 4 Gruppen; die Atome bilden ein V → gewinkelt."]],
    find: null,
  },
  sustancia: {
    q: x => `${cap(x)}: Was für ein Stoff ist das?`,
    cats: ["Eine Ionenverbindung", "Ein Molekülstoff", "Ein Stoff mit Atomgitter", "Ein Metall oder eine Legierung"],
    why: ["Ionengitter: hart und spröde; der Stoff leitet den Strom geschmolzen oder gelöst.", "Moleküle, zwischen denen nur schwache zwischenmolekulare Kräfte wirken.", "Riesiges Gitter aus Atomen, die durch Atombindungen verbunden sind: extrem hart, sehr hohe Schmelztemperatur.", "Kationen in einem Elektronengas: Der Stoff leitet den Strom und ist verformbar."],
    // Stoffe, die in der Lektion nicht vorkommen, mit Hinweis; mehr Gewicht auf den Aufgaben mit Eigenschaften
    items: [["Kaliumbromid", 0], ["Calciumoxid", 0], ["ein Feststoff, der bei 800 °C schmilzt und den Strom nur geschmolzen leitet, nicht als Feststoff", 0], ["Kupfer(II)-sulfat (CuSO₄, ein Salz aus Cu²⁺ und SO₄²⁻)", 0],
      ["ein spröder Feststoff, der sich in Wasser löst; die Lösung leitet den Strom", 0],
      ["Kohlenstoffdioxid", 1], ["Glucose", 1], ["Iod (I₂)", 1], ["Ammoniak", 1], ["ein Stoff, der schon bei −50 °C schmilzt und den Strom nicht leitet", 1],
      ["eine Flüssigkeit, die bei 78 °C siedet und den Strom nicht leitet", 1], ["ein Gas aus zweiatomigen Teilchen", 1],
      ["Diamant", 2], ["Quarz (SiO₂)", 2], ["Siliciumcarbid (SiC, das extrem harte Schleifmittel im Schleifpapier)", 2], ["ein extrem harter Feststoff, der bis 3500 °C fest bleibt und den Strom nicht leitet", 2],
      ["ein extrem harter Feststoff, der erst bei etwa 1700 °C schmilzt und den Strom auch geschmolzen nicht leitet", 2],
      ["Aluminium", 3], ["Bronze (aus Kupfer und Zinn)", 3], ["ein glänzender Feststoff, der den Strom leitet und sich zu Drähten ziehen lässt", 3], ["ein Feststoff, der den Strom leitet, ohne geschmolzen zu sein, und sich zu Blechen walzen lässt", 3]],
    find: null,
  },
  tiporeac: {
    q: x => `${x}: Welcher Reaktionstyp ist das?`,
    cats: ["Synthese", "Zersetzung", "Austausch (Verdrängung)", "Fällung (doppelter Austausch, bei dem ein Feststoff entsteht)", "Verbrennung", "Neutralisation"],
    why: ["Aus zwei Stoffen entsteht einer.", "Ein Stoff zerfällt in mehrere.", "Ein Element verdrängt ein anderes aus einer Verbindung.", "Zwei Lösungen tauschen Ionen aus, und es bildet sich ein schwer löslicher Feststoff.", "Ein Brennstoff reagiert mit O₂.",
      "Säure + Base → Salz + Wasser. (Vom Schema her ist es auch ein doppelter Austausch, aber typisch ist, dass Wasser entsteht und kein Niederschlag.)"],
    items: [["2 Na + Cl₂ → 2 NaCl", 0], ["N₂ + 3 H₂ → 2 NH₃", 0], ["CaO + H₂O → Ca(OH)₂", 0], ["CaCO₃ → CaO + CO₂", 1], ["2 H₂O₂ → 2 H₂O + O₂", 1], ["2 KClO₃ → 2 KCl + 3 O₂", 1],
      ["Zn + 2 HCl → ZnCl₂ + H₂", 2], ["Fe + CuSO₄ → FeSO₄ + Cu", 2], ["AgNO₃ + KCl → AgCl + KNO₃", 3], ["Pb(NO₃)₂ + 2 KI → PbI₂ + 2 KNO₃", 3],
      ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", 4], ["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", 4], ["HCl + NaOH → NaCl + H₂O", 5], ["H₂SO₄ + 2 KOH → K₂SO₄ + 2 H₂O", 5]],
    find: null,
  },
  isomero: {
    q: x => `${x}: Welche Art von Isomerie ist das?`,
    cats: ["Gerüstisomerie", "Stellungsisomerie", "Funktionsisomerie"],
    why: ["Das Kohlenstoffgerüst ist verschieden.", "Die Mehrfachbindung oder die funktionelle Gruppe ist dieselbe, aber an einer anderen Stelle.", "Die funktionelle Gruppe ist verschieden."],
    items: [["Butan und Methylpropan", 0], ["Pentan und 2,2-Dimethylpropan", 0], ["Hexan und 2-Methylpentan", 0],
      ["Propan-1-ol und Propan-2-ol", 1], ["But-1-en und But-2-en", 1], ["Pentan-2-on und Pentan-3-on", 1],
      ["Ethanol und Methoxymethan (Dimethylether)", 2], ["Propanal und Propanon", 2], ["Propansäure und Ethansäuremethylester", 2]],
    find: null,
  },
  // Isomere zählen wie in der Lektion (die Kette Schritt für Schritt verkürzen)
  is_cnt: [["Wie viele Gerüstisomere gibt es mit der Summenformel C₄H₁₀? Zähle Butan mit.", 2, "Butan und Methylpropan."],
    ["Wie viele Gerüstisomere gibt es mit der Summenformel C₅H₁₂? Zähle Pentan mit.", 3, "Kette mit 5 C, Pentan; mit 4 C und einer Methylgruppe, 2-Methylbutan; mit 3 C und zwei Methylgruppen, 2,2-Dimethylpropan."],
    ["Wie viele Gerüstisomere gibt es mit der Summenformel C₆H₁₄? Zähle Hexan mit.", 5, "Kette mit 6 C, Hexan; mit 5 C und einer Methylgruppe, 2-Methylpentan und 3-Methylpentan; mit 4 C und zwei Methylgruppen, 2,2-Dimethylbutan und 2,3-Dimethylbutan."],
    ["Wie viele Alkohole mit unverzweigter Kette haben die Summenformel C₅H₁₂O?", 3, "Pentan-1-ol, Pentan-2-ol und Pentan-3-ol (das OH am C4 ist, vom anderen Ende aus gezählt, das am C2). Es sind Stellungsisomere."],
    ["Wie viele Alkohole mit unverzweigter Kette haben die Summenformel C₄H₁₀O?", 2, "Butan-1-ol und Butan-2-ol (das OH am C3 ist, vom anderen Ende aus gezählt, das am C2). Es sind Stellungsisomere."],
    ["Wie viele Alkene mit unverzweigter Kette haben die Summenformel C₅H₁₀? (Ohne die räumliche Isomerie, die du in Klasse 12 kennenlernst.)", 2, "Pent-1-en und Pent-2-en (die Doppelbindung ab C3 ist, vom anderen Ende aus gezählt, die ab C2)."]],
  is_q: q => q,
  is_s: (k, list) => `<b>${k}</b>: ${list}`,
  co_q: n => `Welche Elektronenkonfiguration hat ${n}?`,
  co_left: n => `${n === 1 ? "es bleibt" : "es bleiben"} ${n}`,
  co_s: (c, steps, sum, Z) => `Folge den Diagonalen des Diagonalschemas und ziehe jedes Mal die Elektronen ab, die du einträgst: ${steps}. Probe: ${sum} = ${Z}. <b>${c}</b>`,
  co_q2: (n, Z) => `Wie viele ungepaarte Elektronen hat ein ${n}atom (Z = ${Z}) im Grundzustand?`,
  co_s2: (c, r, last, box) => `${c}. Kästchen der letzten Unterschale, ${last}: ${box} (ein Pfeil pro Elektron; nach der Hund’schen Regel zuerst einer in jedes Kästchen): <b>${r}</b> ${r === 1 ? "ungepaartes Elektron" : "ungepaarte Elektronen"}.`,
  co_q3: q => `Sind die Quantenzahlen (n; l; mₗ; mₛ) = (${q.replace(/, /g, "; ")}) möglich?`,
  co_o: ["Ja", "Nein"],
  co_s3: (ok, why) => ok ? `<b>Ja</b>: ${why}` : `<b>Nein</b>: ${why}`,
  pe_q: (prop, a, b) => `Welches Element hat ${prop === S.pe_prop[0] ? "den größeren" : "die größere"} ${prop}: ${a} oder ${b}?`,
  pe_s: (w, why) => `<b>${w}</b>. ${why}`,
  pe_per: (p, right) => `Beide Elemente stehen in Periode ${p}; ${right} steht weiter rechts.`,
  pe_gru: (up) => `Beide Elemente stehen in derselben Gruppe; ${up} steht weiter oben.`,
  // die drei Eigenschaften in dieser Reihenfolge (der Generator wählt nach der Nummer)
  pe_prop: ["Atomradius", "Ionisierungsenergie", "Elektronegativität"],
  pe_why: ["Der Atomradius nimmt nach unten (mehr Schalen) und nach links (kleinere effektive Kernladung) zu.", "Die Ionisierungsenergie nimmt nach oben (die Elektronen sind näher am Kern) und nach rechts (größere effektive Kernladung) zu.", "Die Elektronegativität nimmt nach oben und nach rechts zu."],
  // Ausnahmen bei der Ionisierungsenergie (Symbolpaare alphabetisch): wer wirklich gewinnt und warum
  pe_anom: {
    "Al|Mg": ["Mg", "Das ist eine Ausnahme: Aluminium gibt ein 3p-Elektron ab, das eine höhere Energie hat und von den 3s-Elektronen abgeschirmt wird (Mg 738 > Al 578 kJ/mol)."],
    "N|O": ["N", "Das ist eine Ausnahme: Beim Sauerstoff teilt sich das vierte 2p-Elektron ein Orbital mit einem anderen, und weil sich die beiden abstoßen, lässt es sich leichter abtrennen (N 1402 > O 1314 kJ/mol)."],
    "P|S": ["P", "Das ist eine Ausnahme, wie bei N und O: Schwefel (3p⁴) hat ein gepaartes p-Elektron, das sich leichter abtrennen lässt (P 1012 > S 1000 kJ/mol)."],
  },
  pe_q2: (ei) => `Ein Element hat die aufeinanderfolgenden Ionisierungsenergien ${ei} (in kJ/mol). Wie viele Valenzelektronen hat es?`,
  pe_s2: (k, a, b) => `Der große Sprung liegt zwischen der ${k}. (${a}) und der ${k + 1}. (${b}): Ab da trennt man Elektronen aus einer inneren Schale ab. Das Element hat ${VE(k)}.`,
  // mit dem Namen: So sind Peroxide und Azide (NaO₂, BaO₂, LiN₃) sicher falsch, und AlCl₃ heißt nicht „Ionenverbindung“
  io_q: (c, a) => `Welche Formel hat ${c}${ID[a]}, die Verbindung aus ${c} und ${a}?`,
  io_w: (c, a) => `Schreibe die Formel von ${c}${ID[a]}, der Verbindung aus ${c} und ${a}, auf (die Indizes als normale Ziffern, zum Beispiel Fe2O3).`,
  io_s: (c, gc, ic, a, ga, ia, nc, na, tot, f, unsimp) => `${c} (Gruppe ${gc}) bildet ${ic}; ${a} (Gruppe ${ga}) bildet ${ia}. Damit die Gesamtladung null ist, braucht man ${nc} ${ic} und ${na} ${ia} (+${tot} und −${tot}): <b>${f}</b>`
    + (unsimp ? ` (über Kreuz geschrieben ergibt sich ${unsimp}; das kürzt man).` : "."),
  io_q2: (a, b) => `Welche Verbindung hat die größere Gitterenergie (dem Betrag nach): ${a} oder ${b}?`,
  io_s2: (w, why) => `<b>${w}</b>: ${why}`,
  fo_q: n => `Welche Formel hat ${n}?`, fo_q2: f => `Welcher Name ist für ${f} richtig?`,
  // Mn2O3 und Zn(OH)2 kommen in den Listen nicht vor: Das Beispiel verrät keine Antwort
  fo_w: n => `Schreibe die Formel von ${dat(n)} auf. (Die Indizes als normale Ziffern, zum Beispiel Mn2O3; wenn nötig mit Klammern: Zn(OH)2.)`,
  fo_s: (f, n, why) => `<b>${f}</b> = <b>${n}</b>. ${why}`,
  // [Formel, Name, Begründung, fast richtige Formeln, fast richtige Namen]: Kein falscher Name ist ein zugelassener Name derselben Verbindung
  bin: [["CaO", "Calciumoxid", "Ca +2 und O −2: eins zu eins. Calcium hat nur +2: keine römische Zahl.", ["CaO2", "Ca2O", "Ca2O2"], ["Calciumdioxid", "Dicalciumoxid", "Calciumperoxid"]],
    ["Fe2O3", "Eisen(III)-oxid", "O −2: 2x + 3 · (−2) = 0, also x = +3: Eisen(III) (auch Dieisentrioxid).", ["FeO", "Fe3O2", "FeO3"], ["Eisen(II)-oxid", "Eisentrioxid", "Trieisendioxid"]],
    ["FeO", "Eisen(II)-oxid", "O −2: x − 2 = 0, also x = +2: Eisen(II).", ["Fe2O3", "Fe2O", "FeO2"], ["Eisen(III)-oxid", "Eisendioxid", "Eisen(I)-oxid"]],
    ["Cu2O", "Kupfer(I)-oxid", "O −2: 2x − 2 = 0, also x = +1: Kupfer(I) (auch Dikupferoxid).", ["CuO", "CuO2", "Cu2O2"], ["Kupfer(II)-oxid", "Kupferdioxid", "Kupferperoxid"]],
    ["CO2", "Kohlenstoffdioxid", "C +4 und O −2: ein C und zwei O → di-oxid (auch Kohlenstoff(IV)-oxid).", ["CO", "C2O", "CO4"], ["Kohlenstoffmonoxid", "Dikohlenstoffdioxid", "Kohlenstoff(II)-oxid"]],
    ["CO", "Kohlenstoffmonoxid", "C +2 und O −2: eins zu eins → mon-oxid (auch Kohlenstoff(II)-oxid).", ["CO2", "C2O", "CO3"], ["Kohlenstoffdioxid", "Kohlenstoff(IV)-oxid", "Sauerstoffcarbid"]],
    ["SO3", "Schwefeltrioxid", "O −2: x + 3 · (−2) = 0, also S +6; ein S und drei O → tri-oxid (auch Schwefel(VI)-oxid).", ["SO2", "S3O", "S2O3"], ["Schwefeldioxid", "Schwefel(III)-oxid", "Sauerstofftrisulfid"]],
    ["N2O5", "Distickstoffpentaoxid", "O −2: 2x + 5 · (−2) = 0, also N +5; zwei N und fünf O → Di-stickstoff-penta-oxid.", ["NO5", "N5O2", "N2O3"], ["Distickstofftrioxid", "Stickstoffpentaoxid", "Pentastickstoffdioxid"]],
    ["Cl2O7", "Dichlorheptaoxid", "O −2: 2x + 7 · (−2) = 0, also Cl +7 (auch Chlor(VII)-oxid). In diesem Kurs steht O bei Chlor rechts, wie bei jedem Oxid; nur bei Fluor steht es links.", ["ClO7", "Cl7O2", "Cl2O5"], ["Disauerstoffheptachlorid", "Dichlorpentaoxid", "Chlorheptaoxid"]],
    ["PbO2", "Blei(IV)-oxid", "O −2: x + 2 · (−2) = 0, also Pb +4 (auch Bleidioxid). Es ist kein Peroxid: Jedes O hat −2.", ["PbO", "Pb2O", "Pb2O4"], ["Blei(II)-oxid", "Dibleioxid", "Dibleidioxid"]],
    ["H2O2", "Wasserstoffperoxid", "Peroxid: Die Gruppe O₂²⁻ bleibt als Ganzes erhalten (jedes O hat −1), man kürzt sie nicht; zwei H⁺ gleichen sie aus.", ["HO", "H2O", "HO2"], ["Wasserstoffoxid", "Diwasserstoffoxid", "Wasserstoffhydroxid"]],
    ["Na2O2", "Natriumperoxid", "Peroxid O₂²⁻ (zusammen −2) und Na +1: zwei Na. Die Gruppe O₂ kürzt man nicht.", ["NaO", "Na2O", "NaO2"], ["Natriumoxid", "Natriumdioxid", "Natriumhydroxid"]],
    ["NaH", "Natriumhydrid", "Mit einem Metall hat H −1 (Hydrid) und steht rechts; Na +1: eins zu eins.", ["NaH2", "Na2H", "HNa"], ["Natriumhydroxid", "Natriumdihydrid", "Dinatriumhydrid"]],
    ["CaH2", "Calciumhydrid", "Mit einem Metall hat H −1; Ca +2: zwei H für jedes Ca (auch Calciumdihydrid).", ["CaH", "Ca2H", "H2Ca"], ["Calciumhydroxid", "Dicalciumhydrid", "Calciumtrihydrid"]],
    ["Cl2O", "Dichloroxid", "Cl +1 und O −2: zwei Cl und ein O. (Die IUPAC empfiehlt seit 2005 die Schreibweise OCl₂, Sauerstoffdichlorid; das ist derselbe Stoff.)", ["ClO", "ClO2", "Cl2O2"], ["Chlordioxid", "Dichlordioxid", "Dichlortrioxid"]],
    ["HCl", "Chlorwasserstoff", "H +1 und Cl −1: eins zu eins; das elektronegativere Cl steht in der Formel rechts (systematisch Hydrogenchlorid; in Wasser gelöst: Salzsäure).", ["H2Cl", "HCl2", "ClH"], ["Hydrogenchlorat", "Chlorsäure", "Dichlorwasserstoff"]],
    ["H2S", "Schwefelwasserstoff", "H +1 und S −2: zwei H für jedes S; das elektronegativere S steht in der Formel rechts (systematisch Dihydrogensulfid).", ["HS", "HS2", "SH2"], ["Schwefelsäure", "Dihydrogensulfat", "Schweflige Säure"]],
    ["NaCl", "Natriumchlorid", "Na +1 und Cl −1: eins zu eins; das Nichtmetall steht rechts, und der Name endet auf -id.", ["NaCl2", "Na2Cl", "ClNa"], ["Natriumchlorat", "Dinatriumchlorid", "Natriumdichlorid"]],
    ["FeCl3", "Eisen(III)-chlorid", "Cl −1: x + 3 · (−1) = 0, also Fe +3: Eisen(III) (auch Eisentrichlorid).", ["FeCl2", "Fe3Cl", "FeCl"], ["Eisen(II)-chlorid", "Trieisenchlorid", "Eisen(III)-chlorat"]],
    ["Al2S3", "Aluminiumsulfid", "Al +3 und S −2: über Kreuz → Al₂S₃ (2 · 3 = 6 und 3 · 2 = 6). Aluminium hat nur +3: keine römische Zahl.", ["Al3S2", "AlS", "Al2S"], ["Aluminiumtrisulfid", "Dialuminiumsulfid", "Aluminiumsulfit"]],
    ["CaF2", "Calciumfluorid", "Ca +2 und F −1: zwei F für jedes Ca (auch Calciumdifluorid).", ["CaF", "Ca2F", "F2Ca"], ["Dicalciumfluorid", "Dicalciumdifluorid", "Calciumtrifluorid"]],
    ["KBr", "Kaliumbromid", "K +1 und Br −1: eins zu eins.", ["KBr2", "K2Br", "BrK"], ["Kaliumbromat", "Kaliumdibromid", "Dikaliumbromid"]],
    ["CCl4", "Kohlenstofftetrachlorid", "Cl −1: x + 4 · (−1) = 0, also C +4; ein C und vier Cl → tetra-chlorid (auch Kohlenstoff(IV)-chlorid oder Tetrachlormethan).", ["CCl2", "C4Cl", "CCl3"], ["Kohlenstofftrichlorid", "Chlortetracarbid", "Tetrakohlenstoffchlorid"]],
    ["PCl5", "Phosphorpentachlorid", "Cl −1: x + 5 · (−1) = 0, also P +5; ein P und fünf Cl → penta-chlorid.", ["PCl3", "P5Cl", "P2Cl5"], ["Phosphortrichlorid", "Chlorpentaphosphid", "Pentaphosphorchlorid"]],
    ["CuCl2", "Kupfer(II)-chlorid", "Cl −1: x + 2 · (−1) = 0, also Cu +2: Kupfer(II) (auch Kupferdichlorid).", ["CuCl", "Cu2Cl", "CuCl3"], ["Kupfer(I)-chlorid", "Dikupferchlorid", "Kupfer(II)-chlorat"]],
    ["Cr2O3", "Chrom(III)-oxid", "O −2: 2x + 3 · (−2) = 0, also Cr +3: Chrom(III).", ["CrO3", "Cr3O2", "CrO"], ["Chrom(VI)-oxid", "Chromtrioxid", "Chrom(II)-oxid"]],
    ["Mg3N2", "Magnesiumnitrid", "Mg +2 und N −3 (Gruppe 15): über Kreuz → Mg₃N₂ (3 · 2 = 6 und 2 · 3 = 6).", ["Mg2N3", "MgN", "Mg3N"], ["Magnesiumnitrat", "Magnesiumnitrit", "Dimagnesiumtrinitrid"]],
    ["PH3", "Phosphan", "Wasserstoffverbindung eines Nichtmetalls der Gruppe 15 mit einem eigenen Namen, den die IUPAC zulässt (früher „Phosphin“), wie NH₃, Ammoniak.", ["PH", "PH5", "P3H"], ["Phosphorpentahydrid", "Phosphorsäure", "Phosphorhydroxid"]],
    ["O3", "Trisauerstoff (Ozon)", "Elementarer Stoff: drei Sauerstoffatome in jedem Molekül → Tri-sauerstoff.", ["O2", "O", "O6"], ["Disauerstoff", "Trioxid", "Sauerstoff(III)"]],
    ["P4", "Tetraphosphor", "Elementarer Stoff: Moleküle aus vier Phosphoratomen → Tetra-phosphor.", ["P", "P2", "P5"], ["Diphosphor", "Phosphor(IV)", "Tetraphosphid"]]],
  ter: [["NaOH", "Natriumhydroxid", "Na +1 und die Gruppe Hydroxid OH⁻ (−1): eins zu eins.", ["Na(OH)2", "Na2OH", "NaH"], ["Natriumhydrid", "Natriumoxid", "Natriumdihydroxid"]],
    ["Ca(OH)2", "Calciumhydroxid", "Ca +2: Man braucht zwei OH⁻, in Klammern → Ca(OH)₂ (nicht CaOH₂).", ["CaOH", "CaOH2", "Ca2OH"], ["Calciumhydrid", "Calciumoxid", "Dicalciumdihydroxid"]],
    ["Fe(OH)3", "Eisen(III)-hydroxid", "Drei OH⁻ (zusammen −3) gleichen ein Fe +3 aus: Eisen(III).", ["FeOH3", "Fe3OH", "Fe(OH)2"], ["Eisen(II)-hydroxid", "Trieisenhydroxid", "Eisen(III)-oxid"]],
    ["Al(OH)3", "Aluminiumhydroxid", "Al +3: drei OH⁻ in Klammern; Aluminium hat nur +3, also keine römische Zahl.", ["AlOH", "Al(OH)2", "Al3OH"], ["Aluminiumoxid", "Aluminiumhydrid", "Trialuminiumhydroxid"]],
    ["H2SO4", "Schwefelsäure", "…säure (ohne „-ige“): S hat +6, die höchste Oxidationszahl (gerade → 2 H); Zahl der O-Atome: (2 + 6) / 2 = 4.", ["H2SO3", "HSO4", "H2S"], ["Schweflige Säure", "Thioschwefelsäure", "Schwefelwasserstoffsäure"]],
    ["H2SO3", "Schweflige Säure", "…ige Säure: S hat +4 (gerade → 2 H); Zahl der O-Atome: (2 + 4) / 2 = 3.", ["H2SO4", "HSO3", "H2S"], ["Schwefelsäure", "Thioschwefelsäure", "Schwefelwasserstoffsäure"]],
    ["HNO3", "Salpetersäure", "…säure (ohne „-ige“): N hat +5 (ungerade → 1 H); Zahl der O-Atome: (1 + 5) / 2 = 3.", ["HNO2", "H2NO3", "HNO"], ["Salpetrige Säure", "Hyposalpetrige Säure", "Persalpetersäure"]],
    ["HNO2", "Salpetrige Säure", "…ige Säure: N hat +3 (ungerade → 1 H); Zahl der O-Atome: (1 + 3) / 2 = 2.", ["HNO3", "H2NO2", "HNO"], ["Salpetersäure", "Hyposalpetrige Säure", "Persalpetersäure"]],
    ["HClO", "Hypochlorige Säure", "Hypo…ige Säure: Cl hat +1, die kleinste positive Oxidationszahl (ungerade → 1 H); Zahl der O-Atome: (1 + 1) / 2 = 1.", ["HClO2", "HClO3", "HClO4"], ["Chlorige Säure", "Chlorsäure", "Perchlorsäure"]],
    ["HClO3", "Chlorsäure", "…säure: Cl hat +5 (ungerade → 1 H); Zahl der O-Atome: (1 + 5) / 2 = 3.", ["HClO", "HClO2", "HClO4"], ["Hypochlorige Säure", "Chlorige Säure", "Perchlorsäure"]],
    ["HClO4", "Perchlorsäure", "Per…säure: Cl hat +7, die höchste Oxidationszahl (ungerade → 1 H); Zahl der O-Atome: (1 + 7) / 2 = 4.", ["HClO", "HClO2", "HClO3"], ["Hypochlorige Säure", "Chlorige Säure", "Chlorsäure"]],
    ["H2CO3", "Kohlensäure", "…säure: C hat +4 (gerade → 2 H); Zahl der O-Atome: (2 + 4) / 2 = 3.", ["HCO3", "H2CO4", "H3CO3"], ["Kohlige Säure", "Hypokohlige Säure", "Perkohlensäure"]],
    ["H3PO4", "Phosphorsäure", "P hat +5: Die Schritte führen zu HPO₃, aber die übliche Säure enthält ein Wassermolekül mehr: HPO₃ + H₂O → H₃PO₄ (die Ausnahme aus der Lektion).", ["HPO3", "H3PO3", "H2PO4"], ["Phosphorige Säure", "Hypophosphorige Säure", "Phosphan"]],
    ["HMnO4", "Permangansäure", "Per…säure: Mn hat +7 (ungerade → 1 H); Zahl der O-Atome: (1 + 7) / 2 = 4.", ["H2MnO4", "HMnO3", "H2MnO3"], ["Mangansäure", "Manganige Säure", "Hypomanganige Säure"]],
    ["CuSO4", "Kupfer(II)-sulfat", "Sulfat SO₄²⁻ (aus der Schwefelsäure: …säure → …at); ein SO₄²⁻ gleicht ein Cu²⁺ aus: Kupfer(II).", ["Cu2SO4", "CuSO3", "Cu(SO4)2"], ["Kupfer(I)-sulfat", "Kupfer(II)-sulfit", "Kupfer(II)-sulfid"]],
    ["KNO2", "Kaliumnitrit", "Nitrit NO₂⁻ (aus der Salpetrigen Säure: …ige Säure → …it); mit K⁺ eins zu eins.", ["KNO3", "K2NO2", "KNO"], ["Kaliumnitrat", "Kaliumhyponitrit", "Kaliumnitrid"]],
    ["NaClO", "Natriumhypochlorit", "Hypochlorit ClO⁻ (aus der Hypochlorigen Säure, Cl +1); mit Na⁺ eins zu eins.", ["NaClO2", "NaClO3", "NaCl"], ["Natriumchlorit", "Natriumchlorat", "Natriumchlorid"]],
    ["Ca3(PO4)2", "Calciumphosphat", "Phosphat PO₄³⁻ (aus der Phosphorsäure, H₃PO₄); Ca²⁺ und PO₄³⁻ über Kreuz: 3 Ca und 2 PO₄ (3 · 2 = 6 und 2 · 3 = 6).", ["CaPO4", "Ca2(PO4)3", "Ca3PO4"], ["Calciumphosphit", "Calciumphosphid", "Calciumhypophosphit"]],
    ["KMnO4", "Kaliumpermanganat", "Permanganat MnO₄⁻ (aus der Permangansäure, Mn +7); mit K⁺ eins zu eins.", ["K2MnO4", "KMnO3", "K(MnO4)2"], ["Kaliummanganat", "Kaliummanganit", "Kaliumpermanganit"]],
    ["Na2SO3", "Natriumsulfit", "Sulfit SO₃²⁻ (aus der Schwefligen Säure, S +4); zwei Na⁺ gleichen die Ladung 2− aus.", ["Na2SO4", "Na2S", "NaSO3"], ["Natriumsulfat", "Natriumsulfid", "Natriumthiosulfat"]],
    ["AgNO3", "Silbernitrat", "Nitrat NO₃⁻ (aus der Salpetersäure); Silber hat hier nur +1: eins zu eins, ohne römische Zahl.", ["AgNO2", "Ag2NO3", "Ag(NO3)2"], ["Silbernitrit", "Silbernitrid", "Silber(II)-nitrat"]],
    ["NaHCO3", "Natriumhydrogencarbonat", "Die Kohlensäure (H₂CO₃) gibt nur ein H⁺ ab: HCO₃⁻, Hydrogencarbonat; mit Na⁺ eins zu eins.", ["Na2CO3", "NaCO3", "NaH2CO3"], ["Natriumcarbonat", "Natriumhydrogencarbonit", "Natriumdihydrogencarbonat"]],
    ["(NH4)2SO4", "Ammoniumsulfat", "Ammonium NH₄⁺ (+1) und Sulfat SO₄²⁻: Man braucht zwei NH₄⁺, in Klammern.", ["NH4SO4", "(NH4)2SO3", "NH4(SO4)2"], ["Ammoniumsulfit", "Ammoniumsulfid", "Ammoniumhydrogensulfat"]],
    ["K2Cr2O7", "Kaliumdichromat", "Dichromat Cr₂O₇²⁻ (aus der Dichromsäure, Cr +6); zwei K⁺ gleichen die Ladung 2− aus.", ["K2CrO4", "KCr2O7", "K2Cr2O4"], ["Kaliumchromat", "Kaliumdichromit", "Kaliumchromit"]],
    ["CaCO3", "Calciumcarbonat", "Carbonat CO₃²⁻ (aus der Kohlensäure); Ca²⁺ und CO₃²⁻: eins zu eins.", ["Ca2CO3", "Ca(CO3)2", "CaCO2"], ["Calciumhydrogencarbonat", "Calciumcarbid", "Calciumcarbonit"]],
    ["KClO3", "Kaliumchlorat", "Chlorat ClO₃⁻ (aus der Chlorsäure, Cl +5); mit K⁺ eins zu eins.", ["KClO2", "KClO4", "K2ClO3"], ["Kaliumchlorit", "Kaliumperchlorat", "Kaliumchlorid"]],
    ["Fe2(SO4)3", "Eisen(III)-sulfat", "Sulfat SO₄²⁻: Drei liefern 3 · (−2) = −6, also haben die zwei Fe zusammen +6: jedes +3, Eisen(III).", ["FeSO4", "Fe3(SO4)2", "Fe2SO4"], ["Eisen(II)-sulfat", "Eisen(III)-sulfit", "Eisen(III)-sulfid"]],
    ["Cu(NO3)2", "Kupfer(II)-nitrat", "Nitrat NO₃⁻: Zwei liefern −2, also hat Cu +2: Kupfer(II).", ["CuNO3", "Cu2NO3", "Cu(NO2)2"], ["Kupfer(I)-nitrat", "Kupfer(II)-nitrit", "Kupfer(II)-nitrid"]]],
  le_q: [(a, b, A, B, m) => `In einer Verbindung kommen auf ${a} g ${A} immer ${b} g ${B}. Wie viel Gramm ${B} verbinden sich mit ${m} g ${A}?`,
    (eq, v, A, B) => `${eq}<br>Wie viel Liter ${B} entstehen aus ${v} L ${A}, wenn vom anderen Edukt genug da ist? (Druck und Temperatur sind gleich.)`],
  le_s: [(m, b, a, A, B, r) => `Konstantes Massenverhältnis (Proust): ${m} g ${A} · (${b} g ${B} / ${a} g ${A}) = <b>${r} g</b> ${B}.`,
    (v, ca, cb, A, B, r) => `Die Volumen stehen im Verhältnis der Koeffizienten (Volumengesetz von Gay-Lussac): ${v} L ${A} · (${cb} L ${B} / ${ca} L ${A}) = <b>${r} L</b> ${B}.`],
  mo_q: [(m, f, M) => `Wie viel Mol sind ${m} g ${f} (M = ${M} g/mol)?`,
    // 15,06 kommt als Ergebnis nicht vor: Das Beispiel verrät keine Antwort
    (m, f, M, at, k, ion) => `Wie viele ${ion ? `${ION[at] || at}ionen` : `${at}atome`} sind in ${m} g ${f} (M = ${M} g/mol) enthalten? Gib die Zahl als Vielfaches von 10²³ an (zum Beispiel für 15,06 · 10²³ nur 15,06).`,
    (f, M, el, part) => `Wie groß ist der Massenanteil w von ${el} in ${f} (M = ${M} g/mol) in Prozent?`],
  mo_s: [(r) => `n = m/M = <b>${r} mol</b>`,
    (m, M, n, k, r, ion) => `n = m/M = ${m}/${M} = ${n} mol; ${M === "58,5" || M === "100" ? "jede Formeleinheit" : "jedes Molekül"} enthält ${k} ${ion ? (k === 1 ? "solches Ion" : "solche Ionen") : (k === 1 ? "solches Atom" : "solche Atome")}: N = ${n} · ${k} · 6,022 · 10²³ = <b>${r}</b> · 10²³`,
    (part, M, r) => `w = Masse des Elements in 1 mol / M · 100 % = ${part} / ${M} · 100 % = <b>${r} %</b>`],
  em_q: (pc) => `Eine Verbindung enthält ${pc} (Massenanteile). Welche Verhältnisformel hat sie? (C = 12; H = 1; O = 16; N = 14; S = 32; Cl = 35,5)`,
  em_pc: (els) => { const t = els.map(([e, p]) => `${p} % ${e}`); return t.slice(0, -1).join(", ") + " und " + t[t.length - 1]; },
  em_s: (rows, mn, mult, f) => `In 100 g: ${rows.map(([e, p, A, n]) => `${e}: ${p}/${A} = ${n} mol`).join("; ")}. Wir dividieren durch den kleinsten Wert (${mn}): ${rows.map(([e, , , , r]) => `${e} ${r}`).join("; ")}.`
    + (mult > 1 ? ` Das sind nicht nur ganze Zahlen, also multiplizieren wir alle mit ${mult}: ${rows.map(([e, , , , , k]) => `${e} ${k}`).join("; ")}.`
      : rows.some(([, , , , r, k]) => ohne(r) !== String(k)) ? ` Gerundet: ${rows.map(([e, , , , , k]) => `${e} ${k}`).join("; ")}.` : "") + ` Verhältnisformel: <b>${f}</b>`,
  em_q2: (fe, Me, M) => `Eine Verbindung hat die Verhältnisformel ${fe} (M<sub>emp</sub> = ${Me} g/mol) und die molare Masse M = ${M} g/mol. Mit welcher Zahl muss man die Indizes der Verhältnisformel multiplizieren, um die Summenformel zu erhalten?`,
  em_s2: (k, M, Me, fe, fm, name) => `k = M / M<sub>emp</sub> = ${M}/${Me} = <b>${k}</b>. Aus ${fe} wird die Summenformel ${fm}${name ? ` (zum Beispiel ${name})` : ""}.`,
  ga_q: [(m, f, M, t, P) => `Welches Volumen (in L) nehmen ${m} g ${f} (M = ${M} g/mol) bei ${t} °C und ${P} atm ein? (R = 0,082 atm·L/(mol·K))`,
    (d) => `Ein Gas hat bei Normbedingungen (0 °C, 1 atm) eine Dichte von ${d} g/L. Wie groß ist seine molare Masse (in g/mol)? (R = 0,082 atm·L/(mol·K))`,
    (M, t, P) => `Welche Dichte (in g/L) hat ein Gas mit der molaren Masse ${M} g/mol bei ${t} °C und ${P} atm? (R = 0,082 atm·L/(mol·K))`,
    (na, nb, V, T) => `Ein Behälter mit ${V} L Volumen enthält bei ${T} K ${na} mol N₂ und ${nb} mol O₂. Wie groß ist der Partialdruck von O₂ (in atm)? (R = 0,082 atm·L/(mol·K))`],
  ga_s: [(n, r) => `n = m/M = ${n} mol; V = nRT/p = <b>${r} L</b> (T in Kelvin)`, (r) => `M = ρRT/p = <b>${r} g/mol</b> (T = 0 + 273 = 273 K)`, (r) => `ρ = pM/(RT) = <b>${r} g/L</b> (T in Kelvin)`, (pt, x, r) => `p<sub>ges</sub> = nRT/V = ${pt} atm; x<sub>O₂</sub> = ${x}; p<sub>O₂</sub> = x<sub>O₂</sub> · p<sub>ges</sub> = <b>${r} atm</b>`],
  cn_q: [(p, d, f, M) => `Handelsübliche konzentrierte ${f} enthält ${p} % ${SF[f] || f} (Massenanteil) und hat die Dichte ${d} g/mL (M(${SF[f] || f}) = ${M} g/mol). Wie groß ist die Stoffmengenkonzentration c (in mol/L)?`,
    (V, c, f, M) => `Wie viel Gramm ${f} (M = ${M} g/mol) braucht man, um ${V} mL einer Lösung mit der Konzentration ${c} mol/L herzustellen?`,
    (c1, c2, V2) => `Welches Volumen (in mL) einer Lösung mit ${c1} mol/L braucht man, um durch Verdünnen ${V2} mL einer Lösung mit ${c2} mol/L herzustellen?`,
    (m, f, M, kg) => `Man löst ${m} g ${f} (M = ${M} g/mol) in ${kg} kg Wasser. Wie groß ist die Molalität b (in mol/kg)?`],
  cn_s: [(d, md, p, g, M, r) => `Wir betrachten 1 L = 1000 mL Lösung. Ihre Masse: 1000 mL · ${d} g/mL = ${md} g; davon sind ${p} % gelöster Stoff: ${g} g; n = ${g}/${M} = ${r} mol in 1 L, also c = <b>${r} mol/L</b>`,
    (V, VL, c, n, M, r) => `${V} mL = ${VL} L; n = c · V = ${c} · ${VL} = ${n} mol; m = n · M = ${n} · ${M} = <b>${r} g</b>`,
    (c1, c2, V2, n, r) => `c₁ · V₁ = c₂ · V₂: ${c1} · V₁ = ${c2} · ${V2} = ${n}, also V₁ = ${n}/${c1} = <b>${r} mL</b>`,
    (m, M, n, kg, r) => `n = ${m}/${M} = ${n} mol; b = n / m<sub>LM</sub> = ${n}/${kg} = <b>${r} mol/kg</b> (Masse des Lösungsmittels in kg)`],
  cl_q: [(m, f, i) => `Bei welcher Temperatur (in °C) gefriert eine wässrige ${lsg(f)} mit der Molalität ${m} mol/kg? (${KKR} = 1,86 °C·kg/mol${i > 1 ? `; ${f} zerfällt in ${i} Ionen` : ""})`,
    (m, f, i) => `Bei welcher Temperatur (in °C) siedet eine wässrige ${lsg(f)} mit der Molalität ${m} mol/kg? (${KEB} = 0,52 °C·kg/mol${i > 1 ? `; ${f} zerfällt in ${i} Ionen` : ""})`,
    (c, t) => `Welchen osmotischen Druck Π (in atm) hat eine Glucoselösung mit der Konzentration ${c} mol/L bei ${t} °C? (R = 0,082 atm·L/(mol·K))`],
  cl_s: [(b, i, dt, r) => `${TKR} = ${KKR} · b · i = 1,86 · ${b} · ${i} = ${dt} °C; die Lösung gefriert also bei 0 − ${dt} = <b>${r} °C</b>`,
    (b, i, dt, r) => `${TEB} = ${KEB} · b · i = 0,52 · ${b} · ${i} = ${dt} °C; die Lösung siedet also bei 100 + ${dt} = <b>${r} °C</b>`,
    (c, T, r) => `Π = c · R · T · i = ${c} · 0,082 · ${T} · 1 = <b>${r} atm</b> (T in Kelvin; Glucose bildet keine Ionen, i = 1)`],
  es_q: [(eq, ma, A, mb, B, P, MA, MB, MP) => `${eq}<br>Man mischt ${ma} g ${A} und ${mb} g ${B}. Wie viel Gramm ${P} entstehen höchstens? (M in g/mol: ${A} ${MA}; ${B} ${MB}; ${P} ${MP})`,
    (m, p, eq, P, MP) => `${eq}<br>Man brennt ${m} g Kalkstein mit ${p} % CaCO₃. Wie viel Gramm ${P} entstehen höchstens? (M in g/mol: CaCO₃ 100; ${P} ${MP})`,
    (real, teo) => `Bei einer Reaktion müssten theoretisch ${teo} g Produkt entstehen. Tatsächlich erhält man ${real} g. Wie groß ist die Ausbeute η (in %)?`,
    (V, c, t) => `Zn + 2 HCl → ZnCl₂ + H₂<br>Wie viel Liter H₂ (bei ${t} °C und 1 atm) entstehen aus ${V} mL Salzsäure mit ${c} mol/L HCl und Zink im Überschuss? (R = 0,082 atm·L/(mol·K))`,
    (m) => `CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O<br>Wie viel Liter CO₂ (bei 0 °C und 1 atm) entstehen aus ${m} g CaCO₃ (M = 100 g/mol) und Salzsäure im Überschuss? (R = 0,082 atm·L/(mol·K))`],
  es_s: [([A, ma, MA, na, ca, qa], [B, mb, MB, nb, cb, qb], lim, P, [nl, cl], cp, np, MP, r) =>
      `Stoffmengen und Quotienten Stoffmenge / Koeffizient: n(${A}) = ${ma}/${MA} = ${na} mol → ${na}/${ca} = ${qa}; n(${B}) = ${mb}/${MB} = ${nb} mol → ${nb}/${cb} = ${qb}. `
      + (lim ? `Der Quotient von ${lim} ist kleiner: ${lim} ist der limitierende Stoff. ` : `Die Quotienten sind gleich: Das Verhältnis passt genau, und nichts bleibt übrig. `)
      + `n(${P}) = ${nl} · ${cp}/${cl} = ${np} mol; m = ${np} · ${MP} = <b>${r} g</b>`,
    (m, p, mp, n, P, MP, r) => `Reines CaCO₃: ${m} · ${p}/100 = ${mp} g → n = ${mp}/100 = ${n} mol. Aus 1 mol CaCO₃ entsteht 1 mol ${P}: m = ${n} · ${MP} = <b>${r} g</b>`,
    (real, teo, r) => `η = tatsächliche Masse / theoretische Masse · 100 % = ${real}/${teo} · 100 % = <b>${r} %</b>`,
    (V, VL, c, n, n2, t, Tk, r) => `${V} mL = ${VL} L; n(HCl) = c · V = ${c} · ${VL} = ${n} mol. Verhältnis der Koeffizienten: ${n} mol HCl · (1 mol H₂ / 2 mol HCl) = ${n2} mol H₂. T = ${t} + 273 = ${Tk} K; V = nRT/p = ${n2} · 0,082 · ${Tk} / 1 = <b>${r} L</b>`,
    (m, n, r) => `n(CaCO₃) = ${m}/100 = ${n} mol. Verhältnis 1 : 1, also ${n} mol CO₂. T = 0 + 273 = 273 K; V = nRT/p = ${n} · 0,082 · 273 / 1 = <b>${r} L</b>`],
  aj_q: (eq, s) => `Gleiche die Reaktionsgleichung mit den kleinstmöglichen ganzen Zahlen aus: ${eq}<br>Welcher Koeffizient steht vor ${s}? (Schreibe 1, wenn keiner nötig ist.)`,
  aj_s: (steps, bal, check, s, k) => `${steps} Ausgeglichen: ${bal}. Probe (Atome links = Atome rechts): ${check}. Der Koeffizient von ${s} ist <b>${k}</b>.`,
  // [Gleichung ohne Koeffizienten, Koeffizienten, Weg der Lektion: zuerst das Element, das in den wenigsten Stoffen vorkommt; H und O am Schluss]
  ajuste: [["Al + O₂ → Al₂O₃", [4, 3, 2], "O: 2 links und 3 rechts; das kleinste gemeinsame Vielfache ist 6: 3 O₂ und 2 Al₂O₃. Al: 2 · 2 = 4 Al."],
    ["Fe + Cl₂ → FeCl₃", [2, 3, 2], "Cl: 2 und 3; das kleinste gemeinsame Vielfache ist 6: 3 Cl₂ und 2 FeCl₃. Fe: 2 Fe."],
    ["Na + H₂O → NaOH + H₂", [2, 2, 2, 1], "O: ein NaOH für jedes H₂O. H: Mit 1 H₂O sind es 2 H links und 1 + 2 = 3 rechts (ungerade); mit 2 H₂O und 2 NaOH sind es auf jeder Seite 4 H (rechts 2 + 2). Na: 2 Na."],
    ["KClO₃ → KCl + O₂", [2, 2, 3], "O: 3 und 2; das kleinste gemeinsame Vielfache ist 6: 2 KClO₃ und 3 O₂. K und Cl: 2 KCl."],
    ["C₂H₆ + O₂ → CO₂ + H₂O", [2, 7, 4, 6], "C: 2 CO₂. H: 6 → 3 H₂O. O: 2 · 2 + 3 = 7 → 7/2 O₂. Halbe Moleküle gibt es nicht: alles mal 2."],
    ["C₄H₁₀ + O₂ → CO₂ + H₂O", [2, 13, 8, 10], "C: 4 CO₂. H: 10 → 5 H₂O. O: 4 · 2 + 5 = 13 → 13/2 O₂. Alles mal 2."],
    ["NH₃ + O₂ → NO + H₂O", [4, 5, 4, 6], "N: 1 NO. H: 3 → 3/2 H₂O. O: 1 + 3/2 = 5/2 → 5/4 O₂. Alles mal 4."],
    ["Fe₂O₃ + CO → Fe + CO₂", [1, 3, 2, 3], "Fe: 2 Fe. Jedes CO nimmt ein O vom Fe₂O₃ auf und wird zu CO₂: 3 O → 3 CO und 3 CO₂."],
    ["Al + HCl → AlCl₃ + H₂", [2, 6, 2, 3], "Cl: 3 HCl für jedes AlCl₃. H: 3 → 3/2 H₂. Alles mal 2."],
    ["CH₄ + O₂ → CO₂ + H₂O", [1, 2, 1, 2], "C: 1 CO₂. H: 4 → 2 H₂O. O: 2 + 2 = 4 → 2 O₂."],
    ["N₂ + H₂ → NH₃", [1, 3, 2], "N: 2 NH₃. H: 2 · 3 = 6 → 3 H₂."],
    ["H₂ + O₂ → H₂O", [2, 1, 2], "O: 2 → 2 H₂O. H: 4 → 2 H₂."],
    ["Mg + HCl → MgCl₂ + H₂", [1, 2, 1, 1], "Cl: 2 HCl. H: 2 → 1 H₂."],
    ["CaCO₃ + HCl → CaCl₂ + CO₂ + H₂O", [1, 2, 1, 1, 1], "Cl: 2 HCl. H: 2 → 1 H₂O. C und O stimmen schon."],
    ["Fe + O₂ → Fe₂O₃", [4, 3, 2], "O: 2 und 3; das kleinste gemeinsame Vielfache ist 6: 3 O₂ und 2 Fe₂O₃. Fe: 4 Fe."],
    ["C₂H₅OH + O₂ → CO₂ + H₂O", [1, 3, 2, 3], "C: 2 CO₂. H: 6 → 3 H₂O. O: 4 + 3 = 7, und das Ethanol bringt schon 1 mit: Es fehlen 6 → 3 O₂."],
    ["C₆H₁₂O₆ + O₂ → CO₂ + H₂O", [1, 6, 6, 6], "C: 6 CO₂. H: 12 → 6 H₂O. O: 12 + 6 = 18, und die Glucose bringt schon 6 mit: Es fehlen 12 → 6 O₂."],
    ["SO₂ + O₂ → SO₃", [2, 1, 2], "S: 1 und 1. O: 3 rechts und 2 im SO₂: Es fehlt 1 → 1/2 O₂. Alles mal 2."],
    ["P₄ + O₂ → P₄O₁₀", [1, 5, 1], "P: 1 P₄O₁₀. O: 10 → 5 O₂."],
    ["H₂O₂ → H₂O + O₂", [2, 2, 1], "H: 1 H₂O. O: 2 links und 1 im Wasser: Es fehlt 1 → 1/2 O₂. Alles mal 2."],
    ["C₂H₂ + O₂ → CO₂ + H₂O", [2, 5, 4, 2], "C: 2 CO₂. H: 2 → 1 H₂O. O: 2 · 2 + 1 = 5 → 5/2 O₂. Alles mal 2."],
    ["Fe₃O₄ + H₂ → Fe + H₂O", [1, 4, 3, 4], "Fe: 3 Fe. O: 4 → 4 H₂O. H: 8 → 4 H₂."],
    ["Pb(NO₃)₂ + KI → PbI₂ + KNO₃", [1, 2, 1, 2], "I: 2 KI. K: 2 KNO₃. Die Gruppe NO₃ (sie bleibt als Ganzes erhalten): 2 auf jeder Seite."],
    ["AgNO₃ + CaCl₂ → AgCl + Ca(NO₃)₂", [2, 1, 2, 1], "NO₃ (bleibt als Ganzes erhalten): 2 → 2 AgNO₃. Ag: 2 AgCl. Cl: 2 = 2."],
    ["Na + Cl₂ → NaCl", [2, 1, 2], "Cl: 2 → 2 NaCl. Na: 2 Na."],
    ["Al + Fe₂O₃ → Al₂O₃ + Fe", [2, 1, 1, 2], "O: 3 auf jeder Seite. Al: 2 Al. Fe: 2 Fe."],
    ["NO + O₂ → NO₂", [2, 1, 2], "N: 1 und 1. O: 2 rechts und 1 im NO: Es fehlt 1 → 1/2 O₂. Alles mal 2."],
    ["CS₂ + O₂ → CO₂ + SO₂", [1, 3, 1, 2], "C: 1 CO₂. S: 2 SO₂. O: 2 + 2 · 2 = 6 → 3 O₂."]],
  in_q: [(m, p) => `Wie viele Tonnen Eisen kann man höchstens aus ${m} t Erz mit ${p} % Fe₂O₃ gewinnen? (Fe = 56; O = 16)`,
    (m) => `N₂ + 3 H₂ → 2 NH₃<br>Wie viel Kilogramm NH₃ entstehen höchstens aus ${m} kg N₂? (N = 14; H = 1)`,
    (desc, mp, mr) => `${desc} Wie groß ist die Atomökonomie (in %)? (Molare Massen mal Koeffizienten: gewünschtes Produkt ${mp} g; alle Edukte zusammen ${mr} g)`],
  in_s: [(m, p, mox, r) => `Reines Fe₂O₃: ${m} · ${p}/100 = ${mox} t. Je 160 t Fe₂O₃ liefern 2 · 56 = 112 t Fe (Fe₂O₃ → 2 Fe), also ${mox} · 112/160 = <b>${r} t</b>`,
    (m, g, n, n2, g2, r) => `${m} kg = ${g} g; n(N₂) = ${g}/28 = ${n} mol; aus 1 mol N₂ entstehen 2 mol NH₃: ${n2} mol; m = ${n2} · 17 = ${g2} g = <b>${r} kg</b>`,
    (r) => `Atomökonomie = Masse des gewünschten Produkts / Masse aller Edukte · 100 % = <b>${r} %</b>`],
  tb_q: (a, ma, b, c, mc) => `Döbereiner fasste ${a}, ${b} und ${c} zu einer Triade zusammen. Atommassen: ${a} ${ma} u, ${c} ${mc} u. Welche Atommasse (in u) sagt seine Regel für ${b} voraus?`,
  tb_s: (ma, mc, x, b, mb) => `In einer Triade ist die Atommasse des mittleren Elements ungefähr der Mittelwert der beiden anderen: (${ma} + ${mc}) / 2 = <b>${x} u</b>. Der wirkliche Wert von ${b} ist ${mb} u: Die Regel stimmt ungefähr.`,
  tb_q2: (a, ma, b, mb) => `Im heutigen Periodensystem steht ${a} (Atommasse ${ma} u) vor ${b} (${mb} u), obwohl die Atommasse von ${a} größer ist. Warum?`,
  tb_o: a => [`Weil man nach der Ordnungszahl Z ordnet und die von ${a} kleiner ist`, "Weil man nach der Atommasse ordnet", `Weil man ${a} früher entdeckt hat`, `Weil ein ${a}atom mehr Elektronen hat`],
  tb_s2: (a, za, b, zb) => `<b>Wegen der Ordnungszahl</b>: Die Reihenfolge legt Z fest, die Zahl der Protonen (Moseley). ${a} hat Z = ${za} und ${b} Z = ${zb}; die Atommasse von ${a} ist größer, weil seine Atome im Durchschnitt mehr Neutronen haben. Das ist eine „Umkehrung“ wie bei Argon und Kalium.`,
  or_q: f => `Wie heißt ${f}?`,
  or_q2: n => `Welche Formel hat ${n}?`,
  or_w: f => `Schreibe den Namen von ${f} auf (mit Bindestrichen und Kommas wie in der Lektion, zum Beispiel 2,2-Dimethylbutan).`,
  or_s: (f, n, why) => `${f} = <b>${n}</b>. ${why}`,
  // [Formel, Name, Begründung, fast richtige Formeln, fast richtige Namen, weitere Namen, die beim Schreiben gelten]
  hc: [["CH₃–CH₂–CH₂–CH₃", "Butan", "Kette mit 4 C und nur Einfachbindungen: But- + -an.", ["CH₃–CH(CH₃)–CH₃", "CH₃–CH₂–CH₃", "CH₂=CH–CH₂–CH₃"], ["Propan", "1-Methylpropan", "But-1-en"], ["n-Butan"]],
    ["CH₃–CH(CH₃)–CH₃", "Methylpropan", "Hauptkette mit 3 C und einer Methylgruppe am C2. Beim Propan kann die Methylgruppe nur am C2 sitzen, deshalb braucht man keinen Lokanten.", ["CH₃–CH₂–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₃", "CH₃–CH(CH₃)–CH₂–CH₃"], ["Butan", "1-Methylpropan", "Dimethylethan"], ["2-Methylpropan", "Isobutan", "i-Butan"]],
    ["CH₃–CH(CH₃)–CH₂–CH₃", "2-Methylbutan", "Kette mit 4 C; man zählt von dem Ende aus, das näher an der Methylgruppe liegt: Sie sitzt am C2.", ["CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₃", "CH₃–CH₂–CH₂–CH₂–CH₃"], ["3-Methylbutan", "2-Ethylpropan", "1,1-Dimethylpropan"], ["Methylbutan", "Isopentan", "i-Pentan"]],
    ["CH₃–C(CH₃)₂–CH₃", "2,2-Dimethylpropan", "Kette mit 3 C und zwei Methylgruppen am C2: Die „₂“ hinter der Klammer bedeutet zwei gleiche Seitenketten → Di- und zwei Lokanten.", ["CH₃–CH(CH₃)–CH₃", "CH₃–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₃)–CH₃"], ["2-Methylpropan", "2-Dimethylpropan", "2-Methylbutan"], ["Dimethylpropan", "Neopentan"]],
    ["CH₃–CH₂–C(CH₃)₂–CH₂–CH₃", "3,3-Dimethylpentan", "Kette mit 5 C; die beiden Methylgruppen sitzen am C3, egal von welchem Ende aus man zählt.", ["CH₃–C(CH₃)₂–CH₂–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₃)–CH₂–CH₃"], ["3-Dimethylpentan", "2,2-Diethylpropan", "3,3-Methylpentan"]],
    ["CH₃–CH(CH₃)–CH₂–CH(CH₂CH₃)–CH₂–CH₃", "4-Ethyl-2-methylhexan", "Hauptkette mit 6 C; von links aus sitzen die Substituenten an 2 und 4 (von rechts aus an 3 und 5); „Ethyl“ steht vor „Methyl“, weil man alphabetisch ordnet.", ["CH₃–CH(CH₃)–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₂CH₃)–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₂–CH₃"], ["2-Methyl-4-ethylhexan", "3-Ethyl-5-methylhexan", "4-Ethyl-2-methylpentan"]],
    ["CH₂=CH–CH₂–CH₃", "But-1-en", "4 C mit einer Doppelbindung; man zählt von dem Ende aus, das näher an ihr liegt: Sie beginnt am C1.", ["CH₃–CH=CH–CH₃", "CH≡C–CH₂–CH₃", "CH₃–CH₂–CH₂–CH₃"], ["But-3-en", "But-2-en", "Butan"], ["1-Buten"]],
    ["CH₃–CH=CH–CH₃", "But-2-en", "4 C, und die Doppelbindung beginnt am C2, egal von welchem Ende aus man zählt.", ["CH₂=CH–CH₂–CH₃", "CH₃–C≡C–CH₃", "CH₂=CH–CH=CH₂"], ["But-1-en", "But-3-en", "But-2-in"], ["2-Buten"]],
    ["CH₂=CH–CH=CH₂", "Buta-1,3-dien", "4 C mit zwei Doppelbindungen, am C1 und am C3: „-dien“, und an „But“ hängt man ein „a“ an.", ["CH₂=CH–CH₂–CH₃", "CH₂=C=CH–CH₃", "CH₃–CH=CH–CH₃"], ["But-1,3-en", "Buta-2,4-dien", "But-1-en"], ["1,3-Butadien"]],
    ["CH≡C–CH₃", "Propin", "3 C mit einer Dreifachbindung (-in); beim Propin kann sie nur am C1 beginnen, deshalb braucht man keinen Lokanten.", ["CH₂=CH–CH₃", "CH₃–CH₂–CH₃", "CH≡C–CH₂–CH₃"], ["Propen", "Propan", "Prop-2-in"], ["Prop-1-in", "1-Propin"]],
    ["CH₃–C≡C–CH₃", "But-2-in", "4 C mit einer Dreifachbindung, die am C2 beginnt.", ["CH≡C–CH₂–CH₃", "CH₃–CH=CH–CH₃", "CH≡C–C≡CH"], ["But-1-in", "But-2-en", "But-3-in"], ["2-Butin"]],
    ["CH₃–CH=CH–CH(CH₃)–CH₃", "4-Methylpent-2-en", "Kette mit 5 C und einer Doppelbindung; man zählt so, dass die Doppelbindung die kleinste Zahl bekommt (C2), und die Methylgruppe sitzt dann am C4.", ["CH₂=CH–CH(CH₃)–CH₂–CH₃", "CH₃–CH₂–CH=CH–CH₃", "CH₃–CH=C(CH₃)–CH₂–CH₃"], ["2-Methylpent-3-en", "4-Methylpent-3-en", "2-Methylpent-2-en"], ["4-Methyl-2-penten"]],
    ["C₆H₅–CH₃", "Methylbenzol (Toluol)", "Ein Benzolring (C₆H₅–) mit einer Methylgruppe: Methylbenzol; der Trivialname ist Toluol.", ["C₆H₆", "C₆H₅–CH₂–CH₃", "C₆H₁₁–CH₃"], ["Methylcyclohexan", "Ethylbenzol", "Hexylmethan"], ["Methylbenzol", "Toluol", "Methylbenzen", "Toluen"]],
    ["CH₃–CH₂–CH(CH₃)–CH₂–CH₂–CH₃", "3-Methylhexan", "Kette mit 6 C; vom näheren Ende aus sitzt die Methylgruppe am C3 (vom anderen Ende aus am C4).", ["CH₃–CH(CH₃)–CH₂–CH₂–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH₂–CH(CH₂CH₃)–CH₂–CH₃"], ["4-Methylhexan", "2-Ethylpentan", "3-Methylheptan"]],
    ["CH₃–CH(CH₂–CH₃)–CH₂–CH₃", "3-Methylpentan", "Die Hauptkette biegt in die Ethylgruppe ab: 5 C, mit der Methylgruppe am C3.", ["CH₃–CH(CH₃)–CH₂–CH₂–CH₃", "CH₃–CH₂–CH₂–CH₂–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₂–CH₃"], ["2-Ethylbutan", "3-Methylbutan", "2-Methylpentan"]]],
  fu: [["CH₃–CH(OH)–CH₃", "Propan-2-ol", "3 C mit –OH (Alkohol, -ol) am C2.", ["CH₃–CH₂–CH₂OH", "CH₃–CO–CH₃", "CH₃–O–CH₂–CH₃"], ["Propan-1-ol", "Propanon", "Propanal"], ["2-Propanol", "Isopropanol", "Isopropylalkohol"]],
    ["CH₃–CH₂–CH₂OH", "Propan-1-ol", "–OH an einem Ende der Kette mit 3 C: C1.", ["CH₃–CH(OH)–CH₃", "CH₃–CH₂–CHO", "CH₃–O–CH₂–CH₃"], ["Propan-2-ol", "Propanal", "Propan-3-ol"], ["1-Propanol", "n-Propanol"]],
    ["CH₃–CH₂–CHO", "Propanal", "–CHO: C=O am Ende der Kette mit einem H, ein Aldehyd (-al); 3 C, das der CHO-Gruppe zählt mit.", ["CH₃–CO–CH₃", "CH₃–CH₂–CH₂OH", "CH₃–CH₂–COOH"], ["Propanon", "Propan-1-ol", "Ethanal"], ["Propionaldehyd"]],
    ["CH₃–CO–CH₃", "Propanon", "C=O am mittleren Kohlenstoffatom (–CO–): ein Keton, -on.", ["CH₃–CH₂–CHO", "CH₃–CH(OH)–CH₃", "CH₃–CH₂–CO–CH₃"], ["Propanal", "Propan-2-ol", "Propan-1-on"], ["Propan-2-on", "2-Propanon", "Aceton", "Dimethylketon"]],
    ["CH₃–CH₂–CO–CH₃", "Butanon", "4 C mit C=O an einem Kohlenstoffatom im Inneren der Kette: ein Keton. Es kann nur am C2 sitzen (auch Butan-2-on).", ["CH₃–CH₂–CH₂–CHO", "CH₃–CO–CH₃", "CH₃–CH₂–CH(OH)–CH₃"], ["Butanal", "Butan-3-on", "Propanon"], ["Butan-2-on", "2-Butanon", "Ethylmethylketon", "Methylethylketon"]],
    ["CH₃–COOH", "Ethansäure", "–COOH: Carbonsäure, „…säure“; 2 C, das der COOH-Gruppe zählt mit (Trivialname Essigsäure).", ["HCOOH", "CH₃–CH₂–COOH", "CH₃–COO–CH₃"], ["Methansäure", "Ethanal", "Ethanol"], ["Essigsäure"]],
    ["CH₃–CH(CH₃)–CH₂–COOH", "3-Methylbutansäure", "Kette mit 4 C; das C der COOH-Gruppe ist immer C1, also sitzt die Methylgruppe am C3.", ["CH₃–CH₂–CH(CH₃)–COOH", "CH₃–CH(CH₃)–COOH", "CH₃–CH(CH₃)–CH₂–CHO"], ["2-Methylbutansäure", "Pentansäure", "3-Methylbutanal"], ["Isovaleriansäure"]],
    ["CH₃–COO–CH₂–CH₃", "Ethansäureethylester", "Ester: Der Teil mit C=O (CH₃–CO–, 2 C) stammt aus der Säure → Ethansäure; der Rest am anderen O (–CH₂CH₃) → Ethyl (auch Ethylethanoat).", ["CH₃–CH₂–COO–CH₃", "CH₃–COO–CH₃", "CH₃–CH₂–COOH"], ["Ethansäuremethylester", "Propansäuremethylester", "Methansäurepropylester"], ["Ethylethanoat", "Essigsäureethylester", "Ethylacetat", "Essigester"]],
    ["HCOO–CH₃", "Methansäuremethylester", "Der Teil aus der Säure ist nur H–CO– (1 C): Methansäure; der Rest aus dem Alkohol, –CH₃: Methyl (auch Methylmethanoat).", ["CH₃–COO–CH₃", "CH₃–COOH", "HCOO–CH₂–CH₃"], ["Ethansäuremethylester", "Methansäureethylester", "Ethansäure"], ["Methylmethanoat", "Ameisensäuremethylester", "Methylformiat"]],
    ["CH₃–CH₂–NH₂", "Ethanamin", "–NH₂ an einer Kette mit 2 C: ein Amin, Ethan- + -amin (auch Ethylamin).", ["CH₃–CONH₂", "CH₃–NH₂", "CH₃–CN"], ["Ethanamid", "Methanamin", "Ethannitril"], ["Ethylamin", "Aminoethan"]],
    ["CH₃–CONH₂", "Ethanamid", "–CONH₂ (C=O an NH₂ gebunden): ein Amid, -amid; 2 C, das der Gruppe zählt mit.", ["CH₃–CH₂–NH₂", "CH₃–COOH", "HCONH₂"], ["Ethanamin", "Methanamid", "Ethansäure"], ["Acetamid", "Essigsäureamid", "Ethansäureamid"]],
    ["CH₃–CN", "Ethannitril", "–C≡N: ein Nitril; das C der Gruppe zählt mit: 2 C → Ethan + nitril.", ["CH₃–CH₂–CN", "CH₃–NH₂", "CH₃–CONH₂"], ["Methannitril", "Ethanamin", "Ethanamid"], ["Acetonitril", "Methylcyanid"]],
    ["CH₃–O–CH₃", "Methoxymethan", "Ether: kleinerer Rest + „oxy“ + Alkan des größeren: Methoxy + methan (auch Dimethylether).", ["CH₃–CH₂OH", "CH₃–O–CH₂–CH₃", "CH₃–CHO"], ["Ethanol", "Methoxyethan", "Dimethoxymethan"], ["Dimethylether"]],
    ["CH₃–CH(OH)–COOH", "2-Hydroxypropansäure", "Die COOH-Gruppe ist die ranghöchste (C1, der Name endet auf „…säure“); die OH-Gruppe hat einen niedrigeren Rang und steht als Vorsilbe Hydroxy- mit dem Lokanten 2 davor (Trivialname Milchsäure).", ["HO–CH₂–CH₂–COOH", "CH₃–CH(OH)–CHO", "CH₃–CO–COOH"], ["3-Hydroxypropansäure", "2-Hydroxypropanal", "Propan-2-ol"], ["Milchsäure"]],
    ["CH₃–CH₂–CH₂–CHO", "Butanal", "–CHO am Ende der Kette; 4 C, das der CHO-Gruppe zählt mit: Butanal.", ["CH₃–CH₂–CO–CH₃", "CH₃–CH₂–CHO", "CH₃–CH₂–CH₂–CH₂OH"], ["Butanon", "Propanal", "Butan-1-ol"], ["Butyraldehyd"]],
    ["CH₃–CH₂Br", "Bromethan", "Halogenkohlenwasserstoff: Br steht als Vorsilbe Brom- vor Ethan (ein Lokant ist nicht nötig).", ["CH₃Br", "CH₃–CH₂–CH₂Br", "CH₂Br–CH₂Br"], ["Brommethan", "1-Brompropan", "1,2-Dibromethan"], ["1-Bromethan", "Ethylbromid"]],
    ["CH₃–CHCl–CH₃", "2-Chlorpropan", "Halogenkohlenwasserstoff: Chlor- als Vorsilbe, am C2 des Propans.", ["CH₃–CH₂–CH₂Cl", "CH₃–CHCl–CH₂–CH₃", "CH₂Cl–CHCl–CH₃"], ["1-Chlorpropan", "3-Chlorpropan", "2-Chlorbutan"], ["Isopropylchlorid"]]],
  // Namen der Elemente nach ihrem Symbol (der Code setzt sie so ein)
  el: { H: "Wasserstoff", Li: "Lithium", Be: "Beryllium", C: "Kohlenstoff", N: "Stickstoff", O: "Sauerstoff", F: "Fluor", Na: "Natrium", Mg: "Magnesium", Al: "Aluminium", Si: "Silicium",
    P: "Phosphor", S: "Schwefel", Cl: "Chlor", K: "Kalium", Ca: "Calcium", Ti: "Titan", Mn: "Mangan", Fe: "Eisen", Co: "Cobalt", Ni: "Nickel", Zn: "Zink", As: "Arsen",
    Se: "Selen", Br: "Brom", Rb: "Rubidium", Sr: "Strontium", Te: "Tellur", I: "Iod", Ba: "Barium", Th: "Thorium", Pa: "Protactinium", U: "Uran", Np: "Neptunium" },
  // quim11.config: warum die Quantenzahlen möglich sind oder nicht (gleiche Reihenfolge wie im Code)
  co_why: ["n = 2 ist erlaubt; l = 1 liegt zwischen 0 und n − 1 = 1; mₗ = 0 liegt zwischen −1 und +1; mₛ = +½ ist erlaubt.", "l = 2 (ein d-Orbital) liegt zwischen 0 und n − 1 = 2; mₗ geht von −2 bis +2; mₛ = −½ ist erlaubt.", "Bei n = 2 kann l nur 0 oder 1 sein.",
    "Bei l = 0 kann mₗ nur 0 sein.", "l = 3 (ein 4f-Orbital) liegt zwischen 0 und n − 1 = 3; mₗ = −3 liegt zwischen −3 und +3; mₛ = +½ ist erlaubt.", "Bei l = 1 geht mₗ nur von −1 bis +1.", "n beginnt bei 1."],
  // quim11.ionico: warum die Verbindung gewinnt (NaF/NaI, MgO/NaCl, CaO/KCl, LiF/CsF, Al₂O₃/Na₂O)
  io_why: ["F⁻ ist kleiner als I⁻.", "Die Ionen haben doppelt so große Ladungen.", "Die Ladungen sind 2+ und 2− statt 1+ und 1−.", "Li⁺ ist viel kleiner als Cs⁺.", "Al³⁺ hat eine größere Ladung und einen kleineren Radius als Na⁺."],
  le_vap: eq => `${eq} (Wasserdampf)`,   // quim11.leyes: Das Wasser entsteht gasförmig
  // quim11.empirica: Name zu jeder Summenformel
  em_nm: { "C₂H₄O₂": "Ethansäure", "C₃H₆O₃": "Milchsäure", "C₆H₁₂O₆": "Glucose", "C₂H₄": "Ethen", "C₃H₆": "Propen", "C₄H₈": "But-1-en", "C₅H₁₀": "Pent-1-en", "C₆H₁₂": "Cyclohexan",
    "C₂H₂": "Ethin", "C₆H₆": "Benzol", "C₈H₈": "Styrol", "C₄H₁₀": "Butan", "N₂O₄": "Distickstofftetraoxid", "C₄H₈O₂": "Butansäure" },
  // quim11.concentracion und quim11.coligativa: Stoffe mit Namen (die anderen schreibt man mit ihrer Formel)
  sus: { H2SO4: "Schwefelsäure", HCl: "Salzsäure", HNO3: "Salpetersäure", NH3: "Ammoniaklösung", glc: "Glucose", urea: "Harnstoff", eg: "Ethylenglykol" },
  // quim11.industria: die Reaktion und das gewünschte Produkt
  in_desc: ["Bei CaCO₃ → CaO + CO₂ braucht man nur den Branntkalk (CaO).", "Bei N₂ + 3 H₂ → 2 NH₃ landen alle Atome im Ammoniak.", "Bei C₂H₄ + H₂O → C₂H₅OH ist Ethanol das gewünschte Produkt.", "Bei 2 NaCl + 2 H₂O → 2 NaOH + H₂ + Cl₂ ist NaOH das gewünschte Produkt."],
});
// ── Letzter Schliff der ganzen Aufgabe (gen/quim11.js ruft S.quim11.post nach dem Runden auf) ──
// Kein DE.wrap(S): fin sucht die Zahlen in der Lösung, und dort dürfen vorher weder U+00A0 noch Ziffernlücken stehen.
// DE.tidy: 12 500 und U+00A0 vor g, kg, mL, L, t, mol, °C, %…; UNIT: atm und u, die dort fehlen.
const UNIT = /(\d(?:<\/b>)?) (?=(?:atm|u)(?![\p{L}\d]))/gu;
const fx = s => DE.tidy(s).replace(UNIT, "$1\u00a0");
const TIEF = "₀₁₂₃₄₅₆₇₈₉", tief = s => s.replace(/\d/g, c => TIEF[c]), flach = s => s.replace(/<[^>]*>/g, "").replace(/[₀-₉]/g, c => TIEF.indexOf(c));
// gleichwertige Schreibweisen der Einheit, die in der Lösung steht
const SAME = { "mol/L": ["M", "mol·L⁻¹", "molar"], "mol/kg": ["mol·kg⁻¹", "molal"], "g/mol": ["u", "g·mol⁻¹"], "g/L": ["kg/m³", "g·L⁻¹"], u: ["g/mol"] };
const MASS = { Gramm: ["g", "Gramm"], Kilogramm: ["kg", "Kilogramm"], Tonnen: ["t", "Tonnen"], Liter: ["L", "l", "Liter"], Mol: ["mol", "Mol"] };
// Einheiten, die man nach dieser Frage auch schreiben würde: «88 g CO2», «6 L NH3», «42 t Eisen», «2 mol H2O»
const alias = it => {
  if (it.kind !== "num") return [];
  const b = [...String(it.sol).matchAll(/<b>[^<]*?\d ?([^<\d]*)<\/b>/g)].pop(), u = [...(SAME[b ? b[1] : ""] || [])];
  const st = /Wie viel (Gramm|Kilogramm|Tonnen|Liter) ([^\s,?(]+)/.exec(it.q) || (/Wie viel (Mol) sind [\d.,]+ g (\S+)/.exec(it.q));
  if (st) { const x = flach(st[2]); for (const e of MASS[st[1]]) for (const z of new Set([x, tief(x)])) u.push(`${e} ${z}`); }
  return u;
};
S.post = it => {
  // periodica: Kalium und Rubidium haben in den Tabellen dieselbe Elektronegativität (0,8); gefragt wird dann nach dem Atomradius
  const kr = /Elektronegativität: (Kalium|Rubidium) oder (Kalium|Rubidium)\?/.exec(it.q);
  if (kr) {
    it.q = S.pe_q(S.pe_prop[0], kr[1], kr[2]); it.correct = kr[1] === "Rubidium" ? 0 : 1;
    it.sol = S.pe_s("Rubidium", `${S.pe_gru("Kalium")} ${S.pe_why[0]}`);
  }
  if (it.kind === "text") {
    const a = [].concat(it.ans), more = [];
    for (const n of a) if (/säure\p{L}+ester$/u.test(n)) more.push(n.replace(/säure(?=\p{L}+ester$)/u, "säure-"));   // Essigsäure-ethylester
    it.ans = [...a, ...more];
  }
  const more = alias(it);
  if (more.length) it.unit = [].concat(it.unit || [], more);
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  // esteq: m ≈ 2,667 · 133,5 = 356 → ≈ 356 (ein Faktor ist gerundet; fin setzt vor ein genaues Ergebnis immer «=»)
  if (typeof it.sol === "string") it.sol = it.sol.replace(/(m ≈ [\d,]+ · [\d,]+) = (?=<b>)/, "$1 ≈ ");
  // coligativa: 103,12 wird als 103,1 gezeigt, aber tol = 0,02 nimmt das nicht an. Die gezeigte Antwort gilt immer.
  if (it.kind === "num" && it.tol != null) {
    const v = window.WA.parseNum(window.WA.answerHtml(it).replace(/<[^>]+>/g, "")), d = Math.abs(v - it.ans);
    if (v !== null && d > it.tol) it.tol = d + 1e-9;
  }
  return it;
};
})();
