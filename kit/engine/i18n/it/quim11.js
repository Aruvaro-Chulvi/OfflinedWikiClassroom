/* WikiAula — testi e banche di gen/quim11.js (Chimica, 3ª superiore), in italiano.
   Simboli come nelle lezioni: (n; l; mₗ; mₛ); p, V, T, d, p_totale, p_O₂, x_O₂; c, b; n = m/M, k = M/M_minima;
   ΔT_c, K_c, ΔT_e, K_e, i, π; la resa si scrive a parole (niente η). Passaggi in «noi».
   Niente IT.wrap(S): fin (gen/quim11.js) cerca i numeri nella soluzione prima di arrotondare; spazi unificatori,
   punto delle migliaia e % li mette S.post, in fondo al file. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const S = G.quim11 = G.quim11 || {};
const IT = window.WA.I18N.it.gram;
const { il, cap } = IT;
const nudo = s => String(s).replace(/\u2063/g, "");              // U+2063: segno di gen/quim11.js per i valori arrotondati
const uno = n => nudo(n) === "1";
const conc = (n, sing, plur) => uno(n) ? sing : plur;            // 1 elettrone, 2 elettroni
const min = s => s.charAt(0).toLowerCase() + s.slice(1);         // «Sodio» → «sodio»
const di = x => il(x, { p: "di" });                              // del sodio, dello iodio, dell’ossigeno
const ANIONE = { ossigeno: "ossido", zolfo: "solfuro", azoto: "nitruro", fluoro: "fluoruro", cloro: "cloruro", bromo: "bromuro" };
const composto = (c, a) => `${ANIONE[a]} di ${c}`;
const IONE = { cloro: "cloruro" };                               // ioni cloruro, ioni sodio, ioni calcio
const RGAS = "R = 0,082 atm·L/(mol·K)";
const MMIN = "M<sub>minima</sub>", [TC, KC, TE, KE] = [["ΔT", "c"], ["K", "c"], ["ΔT", "e"], ["K", "e"]].map(([x, i]) => `${x}<sub>${i}</sub>`);
const ioni = (f, i) => i > 1 ? `; ${f.startsWith("Na") ? "l’" : "il "}${f} dà ${i} ioni` : "";
Object.assign(S, {
  familia: {
    q: x => `A quale famiglia della tavola periodica appartiene ${x}?`,
    cats: ["Metalli alcalini (gruppo 1)", "Metalli alcalino-terrosi (gruppo 2)", "Metalli di transizione", "Alogeni (gruppo 17)", "Gas nobili (gruppo 18)", "Calcogeni (gruppo 16)"],
    why: ["Un elettrone di valenza: metalli molto reattivi.", "Due elettroni di valenza.", "Blocco d: gruppi da 3 a 12.", "Sette elettroni di valenza: non metalli molto reattivi.", "Strato di valenza completo: quasi inerti.", "Sei elettroni di valenza."],
    items: [["il sodio", 0], ["il potassio", 0], ["il litio", 0], ["il magnesio", 1], ["il calcio", 1], ["il bario", 1], ["il ferro", 2], ["il rame", 2], ["lo zinco", 2], ["l’oro", 2],
      ["il cloro", 3], ["il fluoro", 3], ["lo iodio", 3], ["il bromo", 3], ["il neon", 4], ["l’argon", 4], ["l’elio", 4], ["l’ossigeno", 5], ["lo zolfo", 5], ["il selenio", 5],
      ["il rubidio", 0], ["lo stronzio", 1], ["l’argento", 2], ["il kripton", 4], ["il tellurio", 5]],
    find: null,
  },
  geometria: {
    // gli ioni si chiamano ioni; ogni specie porta i passaggi della lezione: Lewis → gruppi dell’atomo centrale → forma degli atomi
    q: x => /^lo ione /.test(x) ? `Quale geometria ha ${x}?` : `Quale geometria ha la molecola di ${x}?`,
    cats: ["Lineare", "Trigonale planare", "Tetraedrica", "Piramidale trigonale", "Angolare"],
    why: ["2 gruppi intorno all’atomo centrale e nessuna coppia solitaria.", "3 gruppi intorno all’atomo centrale e nessuna coppia solitaria.", "4 legami intorno all’atomo centrale e nessuna coppia solitaria.",
      "3 legami e 1 coppia solitaria intorno all’atomo centrale.", "2 legami e 2 coppie solitarie intorno all’atomo centrale."],
    items: [["CO₂", 0, "C centrale con due doppi legami C=O e nessuna coppia solitaria: 2 gruppi (ogni doppio legame conta come uno) → lineare, 180°."],
      ["BeCl₂", 0, "Be centrale con due legami Be–Cl e nessuna coppia solitaria (il Be resta con 4 elettroni, un’eccezione alla regola dell’ottetto): 2 gruppi → lineare."],
      ["HCN", 0, "C centrale con un legame C–H e un triplo legame C≡N, senza coppie solitarie: 2 gruppi → lineare."],
      ["BF₃", 1, "B centrale con tre legami B–F e nessuna coppia solitaria (il B resta con 6 elettroni): 3 gruppi → trigonale planare, 120°."],
      ["HCHO (metanale)", 1, "C centrale con due legami C–H e un doppio legame C=O, senza coppie solitarie: 3 gruppi (il doppio legame conta come uno) → trigonale planare."],
      ["BCl₃", 1, "B centrale con tre legami B–Cl e nessuna coppia solitaria: 3 gruppi → trigonale planare, 120°."],
      ["CH₄", 2, "C centrale con quattro legami C–H e nessuna coppia solitaria: 4 gruppi → tetraedrica, 109,5°."],
      ["CCl₄", 2, "C centrale con quattro legami C–Cl e nessuna coppia solitaria: 4 gruppi → tetraedrica."],
      ["lo ione ammonio NH₄⁺", 2, "Elettroni: 5 + 4 · 1 − 1 = 8 (se ne toglie uno per la carica +). N centrale con quattro legami N–H, che usano tutti e 8 gli elettroni: nessuna coppia solitaria → 4 gruppi → tetraedrica."],
      ["SiH₄", 2, "Si centrale con quattro legami Si–H e nessuna coppia solitaria: 4 gruppi → tetraedrica."],
      ["NH₃", 3, "N centrale con tre legami N–H e 1 coppia solitaria: 4 gruppi disposti a tetraedro; gli atomi formano una piramide con l’N in cima → piramidale trigonale, 107°."],
      ["PCl₃", 3, "P centrale con tre legami P–Cl e 1 coppia solitaria: 4 gruppi; gli atomi formano una piramide → piramidale trigonale."],
      ["lo ione ossonio H₃O⁺", 3, "Elettroni: 3 · 1 + 6 − 1 = 8. O centrale con tre legami O–H e 1 coppia solitaria: 4 gruppi; gli atomi formano una piramide → piramidale trigonale."],
      ["H₂O", 4, "O centrale con due legami O–H e 2 coppie solitarie: 4 gruppi disposti a tetraedro, ma i tre atomi formano una V → angolare, 104,5°."],
      ["H₂S", 4, "S centrale con due legami S–H e 2 coppie solitarie: 4 gruppi; gli atomi formano una V → angolare."],
      ["OF₂", 4, "O centrale con due legami O–F e 2 coppie solitarie: 4 gruppi; gli atomi formano una V → angolare."]],
    find: null,
  },
  sustancia: {
    q: x => `${cap(x)}: che tipo di sostanza è?`,
    cats: ["Ionica", "Covalente molecolare", "Covalente reticolare", "Metallica"],
    why: ["Reticolo di ioni: dura, fragile, conduce la corrente se è fusa o sciolta in acqua.", "Molecole unite da forze intermolecolari deboli.", "Reticolo gigante di legami covalenti: durissima e con una temperatura di fusione altissima.", "Cationi in un mare di elettroni: conduce la corrente ed è duttile."],
    // le sostanze che la lezione non nomina portano il loro indizio; più peso alle domande con le proprietà
    items: [["il bromuro di potassio", 0], ["l’ossido di calcio", 0], ["un solido che fonde a 800 °C e conduce la corrente solo quando è fuso", 0], ["il solfato di rame(II) (CuSO₄, un sale formato da ioni Cu²⁺ e SO₄²⁻)", 0],
      ["un solido fragile che si scioglie in acqua; la soluzione conduce la corrente", 0],
      ["il diossido di carbonio", 1], ["il glucosio", 1], ["lo iodio (I₂)", 1], ["l’ammoniaca", 1], ["una sostanza che fonde a −50 °C e non conduce la corrente", 1],
      ["un liquido che bolle a 78 °C e non conduce la corrente", 1], ["un gas formato da molecole di due atomi", 1],
      ["il diamante", 2], ["il quarzo (SiO₂)", 2], ["il carburo di silicio (SiC, i granelli durissimi della carta abrasiva)", 2], ["un solido che fonde a 3500 °C e non conduce la corrente", 2],
      ["un solido durissimo che fonde a circa 1700 °C e non conduce la corrente nemmeno da fuso", 2],
      ["l’alluminio", 3], ["il bronzo (una lega di rame e stagno)", 3], ["un solido lucente che conduce la corrente e si può tirare in fili", 3], ["un solido che conduce la corrente senza essere fuso e si può ridurre in lamine", 3]],
    find: null,
  },
  tiporeac: {
    q: x => `${x}: che tipo di reazione è?`,
    cats: ["Sintesi", "Decomposizione", "Scambio semplice", "Precipitazione (doppio scambio con un solido)", "Combustione", "Neutralizzazione"],
    why: ["Due sostanze ne formano una sola.", "Una sostanza si divide in più sostanze.", "Un elemento ne sposta un altro da un composto.", "Due soluzioni si scambiano gli ioni e si forma un solido insolubile.", "Un combustibile reagisce con l’O₂.",
      "Acido + base → sale + acqua. (Per lo schema è anche un doppio scambio, ma ciò che la caratterizza è che si forma acqua, senza precipitato.)"],
    items: [["2 Na + Cl₂ → 2 NaCl", 0], ["N₂ + 3 H₂ → 2 NH₃", 0], ["CaO + H₂O → Ca(OH)₂", 0], ["CaCO₃ → CaO + CO₂", 1], ["2 H₂O₂ → 2 H₂O + O₂", 1], ["2 KClO₃ → 2 KCl + 3 O₂", 1],
      ["Zn + 2 HCl → ZnCl₂ + H₂", 2], ["Fe + CuSO₄ → FeSO₄ + Cu", 2], ["AgNO₃ + KCl → AgCl + KNO₃", 3], ["Pb(NO₃)₂ + 2 KI → PbI₂ + 2 KNO₃", 3],
      ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", 4], ["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", 4], ["HCl + NaOH → NaCl + H₂O", 5], ["H₂SO₄ + 2 KOH → K₂SO₄ + 2 H₂O", 5]],
    find: null,
  },
  isomero: {
    q: x => `${x}: che tipo di isomeria presentano?`,
    cats: ["Di catena", "Di posizione", "Di gruppo funzionale"],
    why: ["Lo scheletro di atomi di carbonio è diverso.", "Il gruppo (o il legame multiplo) è lo stesso, ma in un’altra posizione.", "Il gruppo funzionale è diverso."],
    items: [["Butano e metilpropano", 0], ["Pentano e 2,2-dimetilpropano", 0], ["Esano e 2-metilpentano", 0],
      ["Propan-1-olo e propan-2-olo", 1], ["But-1-ene e but-2-ene", 1], ["Pentan-2-one e pentan-3-one", 1],
      ["Etanolo e metossimetano (etere dimetilico)", 2], ["Propanale e propanone", 2], ["Acido propanoico ed etanoato di metile", 2]],
    find: null,
  },
  // contare gli isomeri con il metodo della lezione (accorciare via via la catena)
  is_cnt: [["Quanti isomeri di catena hanno la formula C₄H₁₀, contando anche il butano?", 2, "butano e metilpropano."],
    ["Quanti isomeri di catena hanno la formula C₅H₁₂, contando anche il pentano?", 3, "catena di 5 C, pentano; di 4 C con un metile, 2-metilbutano; di 3 C con due metili, 2,2-dimetilpropano."],
    ["Quanti isomeri di catena hanno la formula C₆H₁₄, contando anche l’esano?", 5, "catena di 6 C, esano; di 5 C con un metile, 2-metilpentano e 3-metilpentano; di 4 C con due metili, 2,2-dimetilbutano e 2,3-dimetilbutano."],
    ["Quanti alcoli a catena lineare (senza ramificazioni) hanno la formula C₅H₁₂O?", 3, "pentan-1-olo, pentan-2-olo e pentan-3-olo (l’OH sul C4 è quello sul C2 contato dall’altra estremità). Sono isomeri di posizione."],
    ["Quanti alcoli a catena lineare (senza ramificazioni) hanno la formula C₄H₁₀O?", 2, "butan-1-olo e butan-2-olo (l’OH sul C3 è quello sul C2 contato dall’altra estremità). Sono isomeri di posizione."],
    ["Quanti alcheni a catena lineare (senza ramificazioni) hanno la formula C₅H₁₀? (Senza contare l’isomeria spaziale, che vedrai in 4ª superiore.)", 2, "pent-1-ene e pent-2-ene (il doppio legame sul C3 è quello sul C2 contato dall’altra estremità)."]],
  is_q: q => q,
  is_s: (k, list) => `<b>${k}</b>: ${list}`,
  co_q: n => `Qual è la configurazione elettronica ${di(n)}?`,
  co_left: n => `${conc(n, "ne resta", "ne restano")} ${n}`,
  co_s: (c, steps, sum, Z) => `Seguiamo lo schema delle diagonali e sottraiamo via via gli elettroni sistemati: ${steps}. Controllo: ${sum} = ${Z}. <b>${c}</b>`,
  co_q2: (n, Z) => `Quanti elettroni spaiati ha ${il(n)} (Z = ${Z}) nello stato fondamentale?`,
  co_s2: (c, r, last, box) => `${c}. Caselle dell’ultimo sottolivello, ${last}: ${box} (una freccia per elettrone; prima una in ogni casella, regola di Hund): <b>${r}</b> ${conc(r, "elettrone spaiato", "elettroni spaiati")}.`,
  co_q3: q => `È possibile la serie di numeri quantici (n; l; mₗ; mₛ) = (${q.replace(/, /g, "; ")})?`,
  co_o: ["Sì", "No"],
  co_s3: (ok, why) => ok ? `<b>Sì</b>: ${why}` : `<b>No</b>: ${why}`,
  pe_q: (prop, a, b) => `Quale elemento ha ${il(prop, { g: prop === S.pe_prop[0] ? "m" : "f" })} maggiore: ${il(a)} o ${il(b)}?`,
  pe_s: (w, why) => `<b>${w}</b>. ${why}`,
  pe_per: (p, right) => `I due elementi sono nel periodo ${p}; ${il(min(right))} è più a destra.`,
  pe_gru: (up) => `I due elementi sono nello stesso gruppo; ${il(min(up))} è più in alto.`,
  // le tre proprietà, in quest’ordine (il generatore le sceglie per numero)
  pe_prop: ["raggio atomico", "energia di ionizzazione", "elettronegatività"],
  pe_why: ["Il raggio cresce verso il basso (più strati) e verso sinistra (carica nucleare efficace minore).", "L’energia di ionizzazione cresce verso l’alto (elettroni più vicini al nucleo) e verso destra (carica nucleare efficace maggiore).", "L’elettronegatività cresce verso l’alto e verso destra."],
  // eccezioni dell’energia di ionizzazione (coppie di simboli in ordine alfabetico): chi vince davvero e perché
  pe_anom: {
    "Al|Mg": ["Mg", "È un’eccezione: l’elettrone che l’alluminio perde è un 3p, con più energia e schermato dai 3s (Mg 738 > Al 578 kJ/mol)."],
    "N|O": ["N", "È un’eccezione: nell’ossigeno il quarto elettrone 2p condivide l’orbitale con un altro e, per la repulsione, è più facile strapparlo (N 1402 > O 1314 kJ/mol)."],
    "P|S": ["P", "È un’eccezione, come quella di N e O: lo zolfo (3p⁴) ha un elettrone p appaiato, più facile da strappare (P 1012 > S 1000 kJ/mol)."],
  },
  pe_q2: (ei) => `Un elemento ha queste energie di ionizzazione successive (kJ/mol): ${ei.replace(/, /g, "; ")}. Quanti elettroni di valenza ha?`,
  pe_s2: (k, a, b) => `Il grande salto è fra ${il(`${k}ª`, { g: "f" })} (${a}) e ${il(`${k + 1}ª`, { g: "f" })} (${b}): da lì in poi si strappano elettroni di uno strato interno. L’elemento ha <b>${k}</b> ${conc(k, "elettrone", "elettroni")} di valenza.`,
  // con il nome del composto: perossidi e azoturi (NaO₂, BaO₂, LiN₃) sono sicuramente sbagliati, e AlCl₃ non passa per «ionico»
  io_q: (c, a) => `Quale formula ha ${il(composto(c, a))}, il composto formato da ${c} e ${a}?`,
  io_w: (c, a) => `Scrivi la formula ${di(composto(c, a))}, il composto formato da ${c} e ${a} (gli indici, in cifre normali: Fe2O3).`,
  io_s: (c, gc, ic, a, ga, ia, nc, na, tot, f, unsimp) => `${cap(il(c))} (gruppo ${gc}) forma ${ic}; ${il(a)} (gruppo ${ga}) forma ${ia}. Perché la carica totale sia zero servono ${nc} ${ic} e ${na} ${ia} (in tutto, ${tot}+ e ${tot}−): <b>${f}</b>`
    + (unsimp ? ` (incrociando le cariche, senza semplificare, si ottiene ${unsimp}).` : "."),
  io_q2: (a, b) => `Quale composto ha l’energia reticolare maggiore (in valore assoluto): ${a} o ${b}?`,
  io_s2: (w, why) => `<b>${w}</b>: ${why}`,
  fo_q: n => `Quale formula ha ${il(n)}?`, fo_q2: f => `Quale nome è corretto per ${f}?`,
  // Mn2O3 e Zn(OH)2 non sono negli elenchi: l’esempio non svela nessuna risposta
  fo_w: n => `Scrivi la formula ${di(n)}. (Gli indici, in cifre normali: Mn2O3; con le parentesi, se servono: Zn(OH)2.)`,
  fo_s: (f, n, why) => `<b>${f}</b> = <b>${n}</b>. ${why}`,
  // [formula, nome, ragionamento, formule quasi giuste, nomi quasi giusti]: nessun nome sbagliato è un altro nome ammesso (o tradizionale) dello stesso composto
  bin: [["CaO", "ossido di calcio", "Ca +2 e O −2: uno a uno. Il calcio ha solo +2: niente numero romano.", ["CaO2", "Ca2O", "Ca2O2"], ["diossido di calcio", "ossido di dicalcio", "perossido di calcio"]],
    ["Fe2O3", "ossido di ferro(III)", "O −2: 2x + 3 · (−2) = 0, quindi x = +3: ferro(III) (o triossido di diferro).", ["FeO", "Fe3O2", "FeO3"], ["ossido di ferro(II)", "triossido di ferro", "diossido di triferro"]],
    ["FeO", "ossido di ferro(II)", "O −2: x − 2 = 0, quindi x = +2: ferro(II).", ["Fe2O3", "Fe2O", "FeO2"], ["ossido di ferro(III)", "diossido di ferro", "ossido di ferro(I)"]],
    ["Cu2O", "ossido di rame(I)", "O −2: 2x − 2 = 0, quindi x = +1: rame(I) (o ossido di dirame).", ["CuO", "CuO2", "Cu2O2"], ["ossido di rame(II)", "diossido di rame", "perossido di rame"]],
    ["CO2", "diossido di carbonio", "C +4 e O −2: un C ogni due O → di-ossido (anche ossido di carbonio(IV)).", ["CO", "C2O", "CO4"], ["monossido di carbonio", "diossido di dicarbonio", "ossido di carbonio(II)"]],
    ["CO", "monossido di carbonio", "C +2 e O −2: uno a uno → mon-ossido (anche ossido di carbonio(II)).", ["CO2", "C2O", "CO3"], ["diossido di carbonio", "ossido di carbonio(IV)", "carburo di ossigeno"]],
    ["SO3", "triossido di zolfo", "O −2: x + 3 · (−2) = 0, quindi S +6; un S e tre O → tri-ossido (o ossido di zolfo(VI)).", ["SO2", "S3O", "S2O3"], ["diossido di zolfo", "ossido di zolfo(III)", "trisolfuro di ossigeno"]],
    ["N2O5", "pentaossido di diazoto", "O −2: 2x + 5 · (−2) = 0, quindi N +5; due N e cinque O → penta-ossido di di-azoto.", ["NO5", "N5O2", "N2O3"], ["triossido di diazoto", "tetraossido di diazoto", "diossido di pentaazoto"]],
    ["Cl2O7", "eptaossido di dicloro", "O −2: 2x + 7 · (−2) = 0, quindi Cl +7. In questo corso, con il cloro l’O si scrive a destra (solo con il fluoro va a sinistra).", ["ClO7", "Cl7O2", "Cl2O5"], ["eptacloruro di diossigeno", "pentaossido di dicloro", "triossido di dicloro"]],
    ["PbO2", "ossido di piombo(IV)", "O −2: x + 2 · (−2) = 0, quindi Pb +4 (anche diossido di piombo). Non è un perossido: ogni O ha −2.", ["PbO", "Pb2O", "Pb2O4"], ["ossido di piombo(II)", "ossido di dipiombo", "diossido di dipiombo"]],
    ["H2O2", "perossido di idrogeno", "Perossido: il gruppo O₂²⁻ resta intero (ogni O, −1) e non si semplifica; lo compensano due H⁺. È l’acqua ossigenata.", ["HO", "H2O", "HO2"], ["ossido di idrogeno", "ossido di diidrogeno", "idrossido di idrogeno"]],
    ["Na2O2", "perossido di sodio", "Perossido O₂²⁻ (in tutto −2) e Na +1: due Na. Il gruppo O₂ non si semplifica.", ["NaO", "Na2O", "NaO2"], ["ossido di sodio", "ossido di disodio", "idrossido di sodio"]],
    ["NaH", "idruro di sodio", "Con un metallo l’H ha −1 (idruro) e si scrive a destra; Na +1: uno a uno.", ["NaH2", "Na2H", "HNa"], ["idrossido di sodio", "diidruro di sodio", "idruro di disodio"]],
    ["CaH2", "idruro di calcio", "Con un metallo l’H ha −1; Ca +2: due H per ogni Ca (anche diidruro di calcio).", ["CaH", "Ca2H", "H2Ca"], ["idrossido di calcio", "idruro di dicalcio", "triidruro di calcio"]],
    ["Cl2O", "ossido di dicloro", "In questo corso, con il cloro l’O si scrive a destra (solo con il fluoro va a sinistra): Cl +1 e O −2 → due Cl e un O. (Secondo la IUPAC, dal 2005, OCl₂, dicloruro di ossigeno: è la stessa sostanza.)", ["Cl2O2", "ClO", "ClO2"], ["diossido di dicloro", "diossido di cloro", "triossido di dicloro"]],
    ["HCl", "cloruro di idrogeno", "H +1 e Cl −1: uno a uno; il Cl, più elettronegativo, si scrive a destra e nel nome prende -uro (sciolto in acqua, acido cloridrico).", ["H2Cl", "HCl2", "ClH"], ["clorato di idrogeno", "acido clorico", "dicloruro di idrogeno"]],
    ["H2S", "solfuro di idrogeno", "H +1 e S −2: due H per ogni S; l’S si scrive a destra e nel nome prende -uro (anche solfuro di diidrogeno).", ["HS", "HS2", "SH2"], ["solfato di idrogeno", "solfito di idrogeno", "acido solforico"]],
    ["NaCl", "cloruro di sodio", "Na +1 e Cl −1: uno a uno; il non metallo si scrive a destra e nel nome prende -uro.", ["NaCl2", "Na2Cl", "ClNa"], ["clorato di sodio", "cloruro di disodio", "dicloruro di sodio"]],
    ["FeCl3", "cloruro di ferro(III)", "Cl −1: x + 3 · (−1) = 0, quindi Fe +3: ferro(III) (o tricloruro di ferro).", ["FeCl2", "Fe3Cl", "FeCl"], ["cloruro di ferro(II)", "cloruro di triferro", "clorato di ferro(III)"]],
    ["Al2S3", "solfuro di alluminio", "Al +3 e S −2: si incrociano → Al₂S₃ (2 · 3 = 6 e 3 · 2 = 6). L’alluminio ha solo +3: niente numero romano.", ["Al3S2", "AlS", "Al2S"], ["trisolfuro di alluminio", "solfuro di dialluminio", "solfito di alluminio"]],
    ["CaF2", "fluoruro di calcio", "Ca +2 e F −1: due F per ogni Ca (anche difluoruro di calcio).", ["CaF", "Ca2F", "F2Ca"], ["fluoruro di dicalcio", "difluoruro di dicalcio", "trifluoruro di calcio"]],
    ["KBr", "bromuro di potassio", "K +1 e Br −1: uno a uno.", ["KBr2", "K2Br", "BrK"], ["bromato di potassio", "dibromuro di potassio", "bromuro di dipotassio"]],
    ["CCl4", "tetracloruro di carbonio", "Cl −1: x + 4 · (−1) = 0, quindi C +4; un C e quattro Cl → tetra-cloruro (o cloruro di carbonio(IV)).", ["CCl2", "C4Cl", "CCl3"], ["tricloruro di carbonio", "tetracarburo di cloro", "cloruro di tetracarbonio"]],
    ["PCl5", "pentacloruro di fosforo", "Cl −1: x + 5 · (−1) = 0, quindi P +5; un P e cinque Cl → penta-cloruro.", ["PCl3", "P5Cl", "P2Cl5"], ["tricloruro di fosforo", "pentafosfuro di cloro", "cloruro di pentafosforo"]],
    ["CuCl2", "cloruro di rame(II)", "Cl −1: x + 2 · (−1) = 0, quindi Cu +2: rame(II) (o dicloruro di rame).", ["CuCl", "Cu2Cl", "CuCl3"], ["cloruro di rame(I)", "cloruro di dirame", "clorato di rame(II)"]],
    ["Cr2O3", "ossido di cromo(III)", "O −2: 2x + 3 · (−2) = 0, quindi Cr +3.", ["CrO3", "Cr3O2", "CrO"], ["ossido di cromo(VI)", "triossido di cromo", "ossido di cromo(II)"]],
    ["Mg3N2", "nitruro di magnesio", "Mg +2 e N −3 (gruppo 15): si incrociano → Mg₃N₂ (3 · 2 = 6 e 2 · 3 = 6).", ["Mg2N3", "MgN", "Mg3N"], ["nitrato di magnesio", "nitrito di magnesio", "trinitruro di dimagnesio"]],
    ["PH3", "fosfano", "Composto con l’idrogeno di un non metallo del gruppo 15, con un nome proprio ammesso dalla IUPAC (prima, «fosfina»), come NH₃, ammoniaca.", ["PH", "PH5", "P3H"], ["pentaidruro di fosforo", "fosfato di idrogeno", "idrossido di fosforo"]],
    ["O3", "triossigeno (ozono)", "Sostanza semplice: tre atomi di ossigeno in ogni molecola → tri-ossigeno.", ["O2", "O", "O6"], ["diossigeno", "triossido", "ossigeno(III)"]],
    ["P4", "tetrafosforo", "Sostanza semplice: molecole di quattro atomi di fosforo → tetra-fosforo.", ["P", "P2", "P5"], ["difosforo", "fosforo(IV)", "tetrafosfuro"]]],
  ter: [["NaOH", "idrossido di sodio", "Na +1 e lo ione idrossido OH⁻ (carica 1−): uno a uno.", ["Na(OH)2", "Na2OH", "NaH"], ["idruro di sodio", "ossido di sodio", "diidrossido di sodio"]],
    ["Ca(OH)2", "idrossido di calcio", "Ca +2: servono due OH⁻, fra parentesi → Ca(OH)₂ (non CaOH₂).", ["CaOH", "CaOH2", "Ca2OH"], ["idruro di calcio", "ossido di calcio", "diidrossido di dicalcio"]],
    ["Fe(OH)3", "idrossido di ferro(III)", "Tre OH⁻ (in tutto 3−) compensano un Fe +3: ferro(III).", ["FeOH3", "Fe3OH", "Fe(OH)2"], ["idrossido di ferro(II)", "idrossido di triferro", "ossido di ferro(III)"]],
    ["Al(OH)3", "idrossido di alluminio", "Al +3: tre OH⁻ fra parentesi; l’alluminio ha solo +3, niente numero romano.", ["AlOH", "Al(OH)2", "Al3OH"], ["ossido di alluminio", "idruro di alluminio", "idrossido di trialluminio"]],
    ["H2SO4", "acido solforico", "-ico: il numero di ossidazione più alto dell’S, +6 (pari → 2 H); O = (2 + 6)/2 = 4.", ["H2SO3", "HSO4", "H2S"], ["acido solforoso", "acido iposolforoso", "acido solfidrico"]],
    ["H2SO3", "acido solforoso", "-oso: S con +4 (pari → 2 H); O = (2 + 4)/2 = 3.", ["H2SO4", "HSO3", "H2S"], ["acido solforico", "acido iposolforoso", "acido solfidrico"]],
    ["HNO3", "acido nitrico", "-ico: N +5 (dispari → 1 H); O = (1 + 5)/2 = 3.", ["HNO2", "H2NO3", "HNO"], ["acido nitroso", "acido iponitroso", "nitruro di idrogeno"]],
    ["HNO2", "acido nitroso", "-oso: N +3 (dispari → 1 H); O = (1 + 3)/2 = 2.", ["HNO3", "H2NO2", "HNO"], ["acido nitrico", "acido iponitroso", "nitruro di idrogeno"]],
    ["HClO", "acido ipocloroso", "ipo-…-oso: il numero di ossidazione positivo più basso del Cl, +1 (dispari → 1 H); O = (1 + 1)/2 = 1.", ["HClO2", "HClO3", "HClO4"], ["acido cloroso", "acido clorico", "acido perclorico"]],
    ["HClO3", "acido clorico", "-ico: Cl +5 (dispari → 1 H); O = (1 + 5)/2 = 3.", ["HClO", "HClO2", "HClO4"], ["acido ipocloroso", "acido cloroso", "acido perclorico"]],
    ["HClO4", "acido perclorico", "per-…-ico: Cl +7 (dispari → 1 H); O = (1 + 7)/2 = 4.", ["HClO", "HClO2", "HClO3"], ["acido ipocloroso", "acido cloroso", "acido clorico"]],
    ["H2CO3", "acido carbonico", "-ico: C +4 (pari → 2 H); O = (2 + 4)/2 = 3.", ["HCO3", "H2CO4", "H3CO3"], ["acido carbonoso", "acido ipocarbonoso", "carburo di idrogeno"]],
    ["H3PO4", "acido fosforico", "P +5: i passaggi danno HPO₃, ma il fosforo prende una molecola d’acqua in più: HPO₃ + H₂O → H₃PO₄ (l’eccezione della lezione).", ["HPO3", "H3PO3", "H2PO4"], ["acido fosforoso", "acido ipofosforoso", "fosfano"]],
    ["HMnO4", "acido permanganico", "per-…-ico: Mn +7 (dispari → 1 H); O = (1 + 7)/2 = 4.", ["H2MnO4", "HMnO3", "H2MnO3"], ["acido manganico", "acido manganoso", "acido ipomanganoso"]],
    ["CuSO4", "solfato di rame(II)", "Solfato SO₄²⁻ (dal solforico: -ico → -ato); un SO₄²⁻ compensa un Cu²⁺: rame(II).", ["Cu2SO4", "CuSO3", "Cu(SO4)2"], ["solfato di rame(I)", "solfito di rame(II)", "solfuro di rame(II)"]],
    ["KNO2", "nitrito di potassio", "Nitrito NO₂⁻ (dal nitroso: -oso → -ito); con K⁺, uno a uno.", ["KNO3", "K2NO2", "KNO"], ["nitrato di potassio", "iponitrito di potassio", "nitruro di potassio"]],
    ["NaClO", "ipoclorito di sodio", "Ipoclorito ClO⁻ (dall’ipocloroso, Cl +1); con Na⁺, uno a uno.", ["NaClO2", "NaClO3", "NaCl"], ["clorito di sodio", "clorato di sodio", "cloruro di sodio"]],
    ["Ca3(PO4)2", "fosfato di calcio", "Fosfato PO₄³⁻ (dal fosforico, H₃PO₄); Ca²⁺ e PO₄³⁻ si incrociano: 3 Ca e 2 PO₄ (3 · 2 = 6 e 2 · 3 = 6).", ["CaPO4", "Ca2(PO4)3", "Ca3PO4"], ["fosfito di calcio", "fosfuro di calcio", "ipofosfito di calcio"]],
    ["KMnO4", "permanganato di potassio", "Permanganato MnO₄⁻ (dal permanganico, Mn +7); con K⁺, uno a uno.", ["K2MnO4", "KMnO3", "K(MnO4)2"], ["manganato di potassio", "manganito di potassio", "permanganito di potassio"]],
    ["Na2SO3", "solfito di sodio", "Solfito SO₃²⁻ (dal solforoso, S +4); due Na⁺ compensano la carica 2−.", ["Na2SO4", "Na2S", "NaSO3"], ["solfato di sodio", "solfuro di sodio", "iposolfito di sodio"]],
    ["AgNO3", "nitrato di argento", "Nitrato NO₃⁻ (dal nitrico); in questo corso l’argento ha solo +1: uno a uno, senza numero romano.", ["AgNO2", "Ag2NO3", "Ag(NO3)2"], ["nitrito di argento", "nitruro di argento", "nitrato di argento(II)"]],
    ["NaHCO3", "idrogenocarbonato di sodio", "L’acido carbonico (H₂CO₃) perde un solo H⁺: HCO₃⁻, idrogenocarbonato; con Na⁺, uno a uno. È il bicarbonato.", ["Na2CO3", "NaCO3", "NaH2CO3"], ["carbonato di sodio", "idrogenocarbonito di sodio", "diidrogenocarbonato di sodio"]],
    ["(NH4)2SO4", "solfato di ammonio", "Ammonio NH₄⁺ (1+) e solfato SO₄²⁻: servono due NH₄⁺, fra parentesi.", ["NH4SO4", "(NH4)2SO3", "NH4(SO4)2"], ["solfito di ammonio", "solfuro di ammonio", "idrogenosolfato di ammonio"]],
    ["K2Cr2O7", "dicromato di potassio", "Dicromato Cr₂O₇²⁻ (dal dicromico, Cr +6); due K⁺ compensano la carica 2−.", ["K2CrO4", "KCr2O7", "K2Cr2O4"], ["cromato di potassio", "dicromito di potassio", "cromito di potassio"]],
    ["CaCO3", "carbonato di calcio", "Carbonato CO₃²⁻ (dal carbonico); Ca²⁺ e CO₃²⁻: uno a uno.", ["Ca2CO3", "Ca(CO3)2", "CaCO2"], ["idrogenocarbonato di calcio", "carburo di calcio", "carbonito di calcio"]],
    ["KClO3", "clorato di potassio", "Clorato ClO₃⁻ (dal clorico, Cl +5); con K⁺, uno a uno.", ["KClO2", "KClO4", "K2ClO3"], ["clorito di potassio", "perclorato di potassio", "cloruro di potassio"]],
    ["Fe2(SO4)3", "solfato di ferro(III)", "Solfato SO₄²⁻: tre portano 3 · (−2) = −6, quindi i due Fe danno in tutto +6: ciascuno +3, ferro(III).", ["FeSO4", "Fe3(SO4)2", "Fe2SO4"], ["solfato di ferro(II)", "solfito di ferro(III)", "solfuro di ferro(III)"]],
    ["Cu(NO3)2", "nitrato di rame(II)", "Nitrato NO₃⁻: due portano −2, quindi il Cu ha +2: rame(II).", ["CuNO3", "Cu2NO3", "Cu(NO2)2"], ["nitrato di rame(I)", "nitrito di rame(II)", "nitruro di rame(II)"]]],
  le_q: [(a, b, A, B, m) => `In un composto, ${a} g di ${A} si ${conc(a, "combina", "combinano")} con ${b} g di ${B}. Quanti grammi di ${B} si combinano con ${m} g di ${A}?`,
    (eq, v, A, B) => `${eq}. Quale volume (L) di ${B} si ottiene da ${v} L di ${A}, se l’altro reagente è sufficiente? (Stesse condizioni di temperatura e pressione.)`],
  le_s: [(m, b, a, A, B, r) => `Proporzione costante (Proust): ${m} g di ${A} · (${b} g di ${B} / ${a} g di ${A}) = <b>${r} g</b> di ${B}.`,
    (v, ca, cb, A, B, r) => `I volumi stanno fra loro come i coefficienti (Gay-Lussac): ${v} L di ${A} · (${cb} L di ${B} / ${ca} L di ${A}) = <b>${r} L</b> di ${B}.`],
  mo_q: [(m, f, M) => `Quante moli ci sono in ${m} g di ${f} (M = ${M} g/mol)?`,
    // 15,06 non esce mai come risultato: l’esempio non svela nessuna risposta
    (m, f, M, at, k, ion) => `Quanti ${ion ? `ioni ${IONE[at] || at}` : `atomi di ${at}`} ci sono in ${m} g di ${f} (M = ${M} g/mol)? Scrivi il numero in unità di 10²³ (per esempio, se trovi 15,06 · 10²³, scrivi 15,06).`,
    (f, M, el, part) => `Qual è la percentuale in massa di ${el} in ${f} (M = ${M} g/mol)?`],
  mo_s: [(r) => `n = m/M = <b>${r} mol</b>`,
    (m, M, n, k, r, ion) => `n = m/M = ${m}/${M} = ${n} mol; ogni ${/^(58|100)/.test(nudo(M)) ? "unità formula" : "molecola"} contiene ${k} di questi ${ion ? "ioni" : "atomi"}: ${n} · ${k} · 6,022 · 10²³ = <b>${r}</b> · 10²³`,
    (part, M, r) => `% = massa dell’elemento in 1 mol / M · 100% = ${part}/${M} · 100% = <b>${r}%</b>`],
  em_q: (pc) => `Un composto contiene ${pc} (in massa). Qual è la sua formula minima? (C = 12; H = 1; O = 16; N = 14; S = 32; Cl = 35,5)`,
  em_pc: (els) => { const t = els.map(([e, p]) => `${il(p + "%")} di ${e}`); return t.slice(0, -1).join(", ") + " e " + t[t.length - 1]; },
  em_s: (rows, mn, mult, f) => `In 100 g: ${rows.map(([e, p, A, n]) => `${e} ${p}/${A} = ${n} mol`).join("; ")}. Dividiamo per il valore minore (${mn}): ${rows.map(([e, , , , r]) => `${e} ${r}`).join("; ")}.`
    + (mult > 1 ? ` Non sono tutti numeri interi: moltiplichiamo tutto per ${mult}: ${rows.map(([e, , , , , k]) => `${e} ${k}`).join("; ")}.`
      : rows.some(([, , , , r, k]) => nudo(r) !== String(k)) ? ` Arrotondando: ${rows.map(([e, , , , , k]) => `${e} ${k}`).join("; ")}.` : "") + ` Formula minima: <b>${f}</b>`,
  em_q2: (fe, Me, M) => `La formula minima di un composto è ${fe} (${MMIN} = ${Me} g/mol) e la sua massa molare è ${M} g/mol. Per quale numero bisogna moltiplicare la formula minima per ottenere quella molecolare?`,
  em_s2: (k, M, Me, fe, fm, name) => `k = M / ${MMIN} = ${M}/${Me} = <b>${k}</b>: moltiplicando per ${k} gli indici di ${fe} si ottiene ${fm}${name ? ` (per esempio, ${name})` : ""}.`,
  ga_q: [(m, f, M, t, P) => `Quale volume (L) occupano ${m} g di ${f} (M = ${M} g/mol) a ${t} °C e ${P} atm? (${RGAS})`,
    (d) => `Un gas ha una densità di ${d} g/L in condizioni normali (0 °C, 1 atm). Qual è la sua massa molare (g/mol)? (${RGAS})`,
    (M, t, P) => `Qual è la densità (g/L) di un gas di massa molare ${M} g/mol a ${t} °C e ${P} atm? (${RGAS})`,
    (na, nb, V, T) => `Un recipiente da ${V} L a ${T} K contiene ${na} mol di N₂ e ${nb} mol di O₂. Qual è la pressione parziale dell’O₂ (atm)? (${RGAS})`],
  ga_s: [(n, r) => `n = m/M = ${n} mol; V = nRT/p = <b>${r} L</b> (T in kelvin)`, (r) => `M = dRT/p = <b>${r} g/mol</b> (T = 0 + 273 = 273 K)`, (r) => `d = pM/(RT) = <b>${r} g/L</b> (T in kelvin)`,
    (pt, x, r) => `p<sub>totale</sub> = nRT/V = ${pt} atm; x<sub>O₂</sub> = ${x}; p<sub>O₂</sub> = x<sub>O₂</sub> · p<sub>totale</sub> = <b>${r} atm</b>`],
  cn_q: [(p, d, f, M) => `Una soluzione commerciale di ${f} è ${il(p + "%", { p: "a" })} in massa e ha densità ${d} g/mL (M = ${M} g/mol). Qual è la sua molarità (mol/L)?`,
    (V, c, f, M) => `Quale massa (g) di ${f} (M = ${M} g/mol) serve per preparare ${V} mL di una soluzione di concentrazione ${c} mol/L?`,
    (c1, c2, V2) => `Quale volume (mL) di una soluzione ${c1} mol/L serve per preparare, per diluizione, ${V2} mL di una soluzione ${c2} mol/L?`,
    (m, f, M, kg) => `Si sciolgono ${m} g di ${f} (M = ${M} g/mol) in ${kg} kg di acqua. Qual è la molalità (mol/kg)?`],
  cn_s: [(d, md, p, g, M, r) => `Consideriamo 1 L = 1000 mL di soluzione. La sua massa: 1000 mL · ${d} g/mL = ${md} g; ${il(p + "%")} è soluto: ${g} g; n = ${g}/${M} = ${r} mol in 1 L, quindi c = <b>${r} mol/L</b>`,
    (V, VL, c, n, M, r) => `${V} mL = ${VL} L; n = c · V = ${c} · ${VL} = ${n} mol; m = n · M = ${n} · ${M} = <b>${r} g</b>`,
    (c1, c2, V2, n, r) => `c₁V₁ = c₂V₂: ${c1} · V₁ = ${c2} · ${V2} = ${n}, quindi V₁ = ${n}/${c1} = <b>${r} mL</b>`,
    (m, M, n, kg, r) => `n = ${m}/${M} = ${n} mol; b = n / kg di solvente = ${n}/${kg} = <b>${r} mol/kg</b>`],
  cl_q: [(m, f, i) => `A quale temperatura (°C) congela una soluzione acquosa ${m} mol/kg di ${f}? (${KC} = 1,86 °C·kg/mol${ioni(f, i)})`,
    (m, f, i) => `A quale temperatura (°C) bolle una soluzione acquosa ${m} mol/kg di ${f}? (${KE} = 0,52 °C·kg/mol${ioni(f, i)})`,
    (c, t) => `Quale pressione osmotica (atm) ha una soluzione di glucosio di concentrazione ${c} mol/L a ${t} °C? (${RGAS})`],
  cl_s: [(b, i, dt, r) => `${TC} = ${KC} · b · i = 1,86 · ${b} · ${i} = ${dt} °C, quindi congela a 0 − ${dt} = <b>${r} °C</b>`,
    (b, i, dt, r) => `${TE} = ${KE} · b · i = 0,52 · ${b} · ${i} = ${dt} °C, quindi bolle a 100 + ${dt} = <b>${r} °C</b>`,
    (c, T, r) => `π = c · R · T · i = ${c} · 0,082 · ${T} · 1 = <b>${r} atm</b> (T in kelvin; il glucosio non dà ioni, i = 1)`],
  es_q: [(eq, ma, A, mb, B, P, MA, MB, MP) => `${eq}. Si mescolano ${ma} g di ${A} e ${mb} g di ${B}. Quale massa (g) di ${P} si ottiene al massimo? (M in g/mol: ${A} = ${MA}; ${B} = ${MB}; ${P} = ${MP})`,
    (m, p, eq, P, MP) => `Si riscaldano ad alta temperatura ${m} g di un calcare con ${il(p + "%")} di CaCO₃ (${eq}). Quale massa (g) di ${P} si ottiene al massimo? (M in g/mol: CaCO₃ = 100; ${P} = ${MP})`,
    (real, teo) => `Una reazione dovrebbe dare ${teo} g di prodotto, ma se ne ottengono ${real} g. Qual è la resa (%)?`,
    (V, c, t) => `Zn + 2 HCl → ZnCl₂ + H₂. Quale volume (L) di H₂ a ${t} °C e 1 atm si ottiene con ${V} mL di HCl di concentrazione ${c} mol/L e zinco in eccesso? (${RGAS})`,
    (m) => `CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O. Quale volume (L) di CO₂ a 0 °C e 1 atm si ottiene con ${m} g di CaCO₃ (M = 100 g/mol) e acido in eccesso? (${RGAS})`],
  es_s: [([A, ma, MA, na, ca, qa], [B, mb, MB, nb, cb, qb], lim, P, [nl, cl], cp, np, MP, r) =>
      `Moli e quozienti moli/coefficiente: n(${A}) = ${ma}/${MA} = ${na} mol → ${na}/${ca} = ${qa}; n(${B}) = ${mb}/${MB} = ${nb} mol → ${nb}/${cb} = ${qb}. `
      + (lim ? `Quoziente minore: ${lim} è il reagente limitante. ` : `I quozienti sono uguali: i reagenti sono nella proporzione esatta e non avanza niente. `)
      + `n(${P}) = ${nl} · ${cp}/${cl} = ${np} mol; m = ${np} · ${MP} = <b>${r} g</b>`,
    (m, p, mp, n, P, MP, r) => `CaCO₃ puro: ${m} · ${p}/100 = ${mp} g → n = ${mp}/100 = ${n} mol. Da 1 mol di CaCO₃ si ottiene 1 mol di ${P}: m = ${n} · ${MP} = <b>${r} g</b>`,
    (real, teo, r) => `resa = reale/teorico · 100% = ${real}/${teo} · 100% = <b>${r}%</b>`,
    (V, VL, c, n, n2, t, Tk, r) => `${V} mL = ${VL} L; n(HCl) = c · V = ${c} · ${VL} = ${n} mol. Proporzione: ${n} mol di HCl · (1 mol di H₂ / 2 mol di HCl) = ${n2} mol di H₂. T = ${t} + 273 = ${Tk} K; V = nRT/p = ${n2} · 0,082 · ${Tk} / 1 = <b>${r} L</b>`,
    (m, n, r) => `n(CaCO₃) = ${m}/100 = ${n} mol. Rapporto 1 : 1, quindi ${n} mol di CO₂. T = 0 + 273 = 273 K; V = nRT/p = ${n} · 0,082 · 273 / 1 = <b>${r} L</b>`],
  aj_q: (eq, s) => `Bilancia con i numeri interi più piccoli possibile: ${eq}. Quale coefficiente ha ${s}? (Scrivi 1 se non serve.)`,
  aj_s: (steps, bal, check, s, k) => `${steps} Bilanciata: ${bal}. Controllo degli atomi (a sinistra = a destra): ${check}. Il coefficiente di ${s} è <b>${k}</b>.`,
  // [equazione da bilanciare, coefficienti, passaggi con il metodo della lezione: prima l’elemento presente in meno sostanze; H e O alla fine]
  ajuste: [["Al + O₂ → Al₂O₃", [4, 3, 2], "O: 2 a sinistra e 3 a destra; il minimo comune multiplo è 6: 3 O₂ e 2 Al₂O₃. Al: 2 · 2 = 4 Al."],
    ["Fe + Cl₂ → FeCl₃", [2, 3, 2], "Cl: 2 e 3; il minimo comune multiplo è 6: 3 Cl₂ e 2 FeCl₃. Fe: 2 Fe."],
    ["Na + H₂O → NaOH + H₂", [2, 2, 2, 1], "O: un NaOH per ogni H₂O. H: con 1 H₂O ci sono 2 H a sinistra e 1 + 2 = 3 a destra (dispari); con 2 H₂O e 2 NaOH ci sono 4 H per parte (2 + 2 a destra). Na: 2 Na."],
    ["KClO₃ → KCl + O₂", [2, 2, 3], "O: 3 e 2; il minimo comune multiplo è 6: 2 KClO₃ e 3 O₂. K e Cl: 2 KCl."],
    ["C₂H₆ + O₂ → CO₂ + H₂O", [2, 7, 4, 6], "C: 2 CO₂. H: 6 → 3 H₂O. O: 2 · 2 + 3 = 7 → 7/2 O₂. Non esistono mezze molecole: tutto per 2."],
    ["C₄H₁₀ + O₂ → CO₂ + H₂O", [2, 13, 8, 10], "C: 4 CO₂. H: 10 → 5 H₂O. O: 4 · 2 + 5 = 13 → 13/2 O₂. Tutto per 2."],
    ["NH₃ + O₂ → NO + H₂O", [4, 5, 4, 6], "N: 1 NO. H: 3 → 3/2 H₂O. O: 1 + 3/2 = 5/2 → 5/4 O₂. Tutto per 4."],
    ["Fe₂O₃ + CO → Fe + CO₂", [1, 3, 2, 3], "Fe: 2 Fe. Ogni CO prende un O dal Fe₂O₃ e diventa CO₂: 3 O → 3 CO e 3 CO₂."],
    ["Al + HCl → AlCl₃ + H₂", [2, 6, 2, 3], "Cl: 3 HCl per ogni AlCl₃. H: 3 → 3/2 H₂. Tutto per 2."],
    ["CH₄ + O₂ → CO₂ + H₂O", [1, 2, 1, 2], "C: 1 CO₂. H: 4 → 2 H₂O. O: 2 + 2 = 4 → 2 O₂."],
    ["N₂ + H₂ → NH₃", [1, 3, 2], "N: 2 NH₃. H: 2 · 3 = 6 → 3 H₂."],
    ["H₂ + O₂ → H₂O", [2, 1, 2], "O: 2 → 2 H₂O. H: 4 → 2 H₂."],
    ["Mg + HCl → MgCl₂ + H₂", [1, 2, 1, 1], "Cl: 2 HCl. H: 2 → 1 H₂."],
    ["CaCO₃ + HCl → CaCl₂ + CO₂ + H₂O", [1, 2, 1, 1, 1], "Cl: 2 HCl. H: 2 → 1 H₂O. C e O tornano già."],
    ["Fe + O₂ → Fe₂O₃", [4, 3, 2], "O: 2 e 3; il minimo comune multiplo è 6: 3 O₂ e 2 Fe₂O₃. Fe: 4 Fe."],
    ["C₂H₅OH + O₂ → CO₂ + H₂O", [1, 3, 2, 3], "C: 2 CO₂. H: 6 → 3 H₂O. O: 4 + 3 = 7, e l’etanolo ne porta già 1: ne mancano 6 → 3 O₂."],
    ["C₆H₁₂O₆ + O₂ → CO₂ + H₂O", [1, 6, 6, 6], "C: 6 CO₂. H: 12 → 6 H₂O. O: 12 + 6 = 18, e il glucosio ne porta già 6: ne mancano 12 → 6 O₂."],
    ["SO₂ + O₂ → SO₃", [2, 1, 2], "S: 1 e 1. O: 3 a destra e 2 nell’SO₂: ne manca 1 → 1/2 O₂. Tutto per 2."],
    ["P₄ + O₂ → P₄O₁₀", [1, 5, 1], "P: 1 P₄O₁₀. O: 10 → 5 O₂."],
    ["H₂O₂ → H₂O + O₂", [2, 2, 1], "H: 1 H₂O. O: 2 a sinistra e 1 nell’acqua: ne manca 1 → 1/2 O₂. Tutto per 2."],
    ["C₂H₂ + O₂ → CO₂ + H₂O", [2, 5, 4, 2], "C: 2 CO₂. H: 2 → 1 H₂O. O: 2 · 2 + 1 = 5 → 5/2 O₂. Tutto per 2."],
    ["Fe₃O₄ + H₂ → Fe + H₂O", [1, 4, 3, 4], "Fe: 3 Fe. O: 4 → 4 H₂O. H: 8 → 4 H₂."],
    ["Pb(NO₃)₂ + KI → PbI₂ + KNO₃", [1, 2, 1, 2], "I: 2 KI. K: 2 KNO₃. Il gruppo NO₃ (resta intero): 2 per parte."],
    ["AgNO₃ + CaCl₂ → AgCl + Ca(NO₃)₂", [2, 1, 2, 1], "NO₃ (resta intero): 2 → 2 AgNO₃. Ag: 2 AgCl. Cl: 2 = 2."],
    ["Na + Cl₂ → NaCl", [2, 1, 2], "Cl: 2 → 2 NaCl. Na: 2 Na."],
    ["Al + Fe₂O₃ → Al₂O₃ + Fe", [2, 1, 1, 2], "O: 3 per parte. Al: 2 Al. Fe: 2 Fe."],
    ["NO + O₂ → NO₂", [2, 1, 2], "N: 1 e 1. O: 2 a destra e 1 nell’NO: ne manca 1 → 1/2 O₂. Tutto per 2."],
    ["CS₂ + O₂ → CO₂ + SO₂", [1, 3, 1, 2], "C: 1 CO₂. S: 2 SO₂. O: 2 + 2 · 2 = 6 → 3 O₂."]],
  in_q: [(m, p) => `Quante tonnellate di ferro si ottengono al massimo da ${m} t di minerale con ${il(p + "%")} di Fe₂O₃? (Fe = 56; O = 16)`,
    (m) => `Quanti kg di NH₃ si ottengono al massimo da ${m} kg di N₂? (N₂ + 3 H₂ → 2 NH₃; N = 14; H = 1)`,
    (desc, mp, mr) => `${desc} Qual è l’economia atomica (%)? (Masse molari per i coefficienti: prodotto desiderato, ${mp} g; tutti i reagenti insieme, ${mr} g)`],
  in_s: [(m, p, mox, r) => `Fe₂O₃ puro: ${m} · ${p}/100 = ${mox} t. Ogni 160 t di Fe₂O₃ danno 2 · 56 = 112 t di Fe (Fe₂O₃ → 2 Fe), quindi ${mox} · 112/160 = <b>${r} t</b>`,
    (m, g, n, n2, g2, r) => `${m} kg = ${g} g; n(N₂) = ${g}/28 = ${n} mol; da 1 mol di N₂ si ottengono 2 mol di NH₃: ${n2} mol; m = ${n2} · 17 = ${g2} g = <b>${r} kg</b>`,
    (r) => `Economia atomica = massa del prodotto desiderato / massa di tutti i reagenti · 100% = <b>${r}%</b>`],
  tb_q: (a, ma, b, c, mc) => `Döbereiner riunì ${il(a)}, ${il(b)} e ${il(c)} in una triade. Con le masse atomiche ${di(a)} (${ma} u) e ${di(c)} (${mc} u), quale massa atomica (u) prevede la sua regola per ${il(b)}?`,
  tb_s: (ma, mc, x, b, mb) => `In una triade, la massa atomica dell’elemento centrale è circa la media delle altre due: (${ma} + ${mc}) / 2 = <b>${x} u</b>. Il valore reale ${di(b)} è ${mb} u: la regola funziona, in modo approssimato.`,
  tb_q2: (a, ma, b, mb) => `Nella tavola attuale ${il(a)} (massa atomica ${ma} u) viene prima ${di(b)} (${mb} u), anche se la sua massa atomica è maggiore. Perché?`,
  tb_o: a => [`Perché la tavola è ordinata secondo il numero atomico Z, e quello ${di(a)} è minore`, "Perché la tavola è ordinata secondo la massa atomica", `Perché ${il(a)} è stato scoperto prima`, `Perché ${il(a)} ha più elettroni`],
  tb_s2: (a, za, b, zb) => `<b>Per il numero atomico</b>: l’ordine è dato da Z, il numero di protoni (Moseley). ${cap(il(a))} ha Z = ${za} e ${il(b)}, Z = ${zb}; la massa atomica ${di(a)} è maggiore perché i suoi atomi hanno in media più neutroni. È un’«inversione», come quella di argon e potassio.`,
  or_q: f => `Come si chiama ${f}?`,
  or_q2: n => `Qual è la formula di questo composto: ${n}?`,
  or_w: f => `Scrivi il nome di ${f} (con i trattini e le virgole della lezione, per esempio: 2,2-dimetilbutano).`,
  or_s: (f, n, why) => `${f} = <b>${n}</b>. ${why}`,
  // [formula, nome, ragionamento, formule quasi giuste, nomi quasi giusti, altri nomi accettati quando si scrive]
  hc: [["CH₃–CH₂–CH₂–CH₃", "butano", "Catena di 4 C con soli legami singoli: but- + -ano.", ["CH₃–CH(CH₃)–CH₃", "CH₃–CH₂–CH₃", "CH₂=CH–CH₂–CH₃"], ["propano", "1-metilpropano", "but-1-ene"], ["n-butano"]],
    ["CH₃–CH(CH₃)–CH₃", "metilpropano", "Catena più lunga di 3 C con un metile sul C2. Nel propano il metile può stare solo sul C2, quindi il numero non serve.", ["CH₃–CH₂–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₃", "CH₃–CH(CH₃)–CH₂–CH₃"], ["butano", "1-metilpropano", "dimetiletano"], ["2-metilpropano", "isobutano"]],
    ["CH₃–CH(CH₃)–CH₂–CH₃", "2-metilbutano", "Catena di 4 C; numerando dall’estremità più vicina al metile, questo è sul C2.", ["CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₃", "CH₃–CH₂–CH₂–CH₂–CH₃"], ["3-metilbutano", "2-etilpropano", "1,1-dimetilpropano"], ["metilbutano", "isopentano"]],
    ["CH₃–C(CH₃)₂–CH₃", "2,2-dimetilpropano", "Catena di 3 C con due metili sul C2: il «₂» della parentesi indica due ramificazioni uguali → di- e due numeri.", ["CH₃–CH(CH₃)–CH₃", "CH₃–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₃)–CH₃"], ["2-metilpropano", "2-dimetilpropano", "2-metilbutano"], ["dimetilpropano", "neopentano"]],
    ["CH₃–CH₂–C(CH₃)₂–CH₂–CH₃", "3,3-dimetilpentano", "Catena di 5 C; i due metili sono sul C3, da qualunque estremità si numeri.", ["CH₃–C(CH₃)₂–CH₂–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₃)–CH₂–CH₃"], ["3-dimetilpentano", "2,2-dietilpropano", "3,3-metilpentano"]],
    ["CH₃–CH(CH₃)–CH₂–CH(CH₂CH₃)–CH₂–CH₃", "4-etil-2-metilesano", "Catena più lunga di 6 C; da sinistra i sostituenti sono in 2 e 4 (da destra, in 3 e 5); «etil» prima di «metil» per l’ordine alfabetico.", ["CH₃–CH(CH₃)–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH(CH₃)–CH(CH₂CH₃)–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₂–CH₃"], ["2-metil-4-etilesano", "3-etil-5-metilesano", "4-etil-2-metilpentano"]],
    ["CH₂=CH–CH₂–CH₃", "but-1-ene", "4 C con un doppio legame; si numera dall’estremità più vicina al doppio legame: comincia dal C1.", ["CH₃–CH=CH–CH₃", "CH≡C–CH₂–CH₃", "CH₃–CH₂–CH₂–CH₃"], ["but-3-ene", "but-2-ene", "butano"], ["1-butene"]],
    ["CH₃–CH=CH–CH₃", "but-2-ene", "4 C e il doppio legame comincia dal C2, da qualunque estremità si numeri.", ["CH₂=CH–CH₂–CH₃", "CH₃–C≡C–CH₃", "CH₂=CH–CH=CH₂"], ["but-1-ene", "but-3-ene", "but-2-ino"], ["2-butene"]],
    ["CH₂=CH–CH=CH₂", "buta-1,3-diene", "4 C con due doppi legami, sul C1 e sul C3: «-diene», e a «but» si aggiunge una «a».", ["CH₂=CH–CH₂–CH₃", "CH₂=C=CH–CH₃", "CH₃–CH=CH–CH₃"], ["but-1,3-ene", "buta-2,4-diene", "but-1-ene"], ["1,3-butadiene"]],
    ["CH≡C–CH₃", "propino", "3 C con un triplo legame (-ino); nel propino può cominciare solo dal C1, quindi il numero non serve.", ["CH₂=CH–CH₃", "CH₃–CH₂–CH₃", "CH≡C–CH₂–CH₃"], ["propene", "propano", "prop-2-ino"], ["prop-1-ino", "1-propino", "metilacetilene"]],
    ["CH₃–C≡C–CH₃", "but-2-ino", "4 C con un triplo legame che comincia dal C2.", ["CH≡C–CH₂–CH₃", "CH₃–CH=CH–CH₃", "CH≡C–C≡CH"], ["but-1-ino", "but-2-ene", "but-3-ino"], ["2-butino", "dimetilacetilene"]],
    ["CH₃–CH=CH–CH(CH₃)–CH₃", "4-metilpent-2-ene", "Catena di 5 C con il doppio legame; si numera in modo che il doppio legame abbia il numero più basso (C2), e il metile è sul C4.", ["CH₂=CH–CH(CH₃)–CH₂–CH₃", "CH₃–CH₂–CH=CH–CH₃", "CH₃–CH=C(CH₃)–CH₂–CH₃"], ["2-metilpent-3-ene", "4-metilpent-3-ene", "2-metilpent-2-ene"], ["4-metil-2-pentene"]],
    ["C₆H₅–CH₃", "metilbenzene (toluene)", "Un anello di benzene (C₆H₅–) con un metile: metilbenzene; il nome comune è toluene.", ["C₆H₆", "C₆H₅–CH₂–CH₃", "C₆H₁₁–CH₃"], ["metilcicloesano", "etilbenzene", "esilmetano"], ["metilbenzene", "toluene", "toluolo"]],
    ["CH₃–CH₂–CH(CH₃)–CH₂–CH₂–CH₃", "3-metilesano", "Catena di 6 C; dall’estremità più vicina, il metile è sul C3 (dall’altra, sul C4).", ["CH₃–CH(CH₃)–CH₂–CH₂–CH₂–CH₃", "CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "CH₃–CH₂–CH(CH₂CH₃)–CH₂–CH₃"], ["4-metilesano", "2-etilpentano", "3-metileptano"]],
    ["CH₃–CH(CH₂–CH₃)–CH₂–CH₃", "3-metilpentano", "La catena più lunga gira nell’etile: 5 C, con il metile sul C3.", ["CH₃–CH(CH₃)–CH₂–CH₂–CH₃", "CH₃–CH₂–CH₂–CH₂–CH₂–CH₃", "CH₃–C(CH₃)₂–CH₂–CH₃"], ["2-etilbutano", "3-metilbutano", "2-metilpentano"]]],
  fu: [["CH₃–CH(OH)–CH₃", "propan-2-olo", "3 C con –OH (alcol, -olo) sul C2.", ["CH₃–CH₂–CH₂OH", "CH₃–CO–CH₃", "CH₃–O–CH₂–CH₃"], ["propan-1-olo", "propanone", "propanale"], ["2-propanolo", "isopropanolo", "alcol isopropilico"]],
    ["CH₃–CH₂–CH₂OH", "propan-1-olo", "–OH a un’estremità della catena di 3 C: C1.", ["CH₃–CH(OH)–CH₃", "CH₃–CH₂–CHO", "CH₃–O–CH₂–CH₃"], ["propan-2-olo", "propanale", "propan-3-olo"], ["1-propanolo", "n-propanolo", "alcol propilico"]],
    ["CH₃–CH₂–CHO", "propanale", "–CHO: C=O a un’estremità con un H, aldeide (-ale); 3 C contando quello del CHO.", ["CH₃–CO–CH₃", "CH₃–CH₂–CH₂OH", "CH₃–CH₂–COOH"], ["propanone", "propan-1-olo", "etanale"], ["propionaldeide", "aldeide propionica"]],
    ["CH₃–CO–CH₃", "propanone", "C=O sul carbonio centrale (–CO–): chetone, -one.", ["CH₃–CH₂–CHO", "CH₃–CH(OH)–CH₃", "CH₃–CH₂–CO–CH₃"], ["propanale", "propan-2-olo", "propan-1-one"], ["propan-2-one", "2-propanone", "acetone", "dimetilchetone"]],
    ["CH₃–CH₂–CO–CH₃", "butanone", "4 C con il C=O su un carbonio interno: chetone. Può stare solo sul C2 (anche butan-2-one).", ["CH₃–CH₂–CH₂–CHO", "CH₃–CO–CH₃", "CH₃–CH₂–CH(OH)–CH₃"], ["butanale", "butan-3-one", "propanone"], ["butan-2-one", "2-butanone", "metiletilchetone", "etilmetilchetone", "metil etil chetone", "metil-etil-chetone"]],
    ["CH₃–COOH", "acido etanoico", "–COOH: acido carbossilico, «acido …-oico»; 2 C contando quello del COOH (nome comune, acido acetico).", ["HCOOH", "CH₃–CH₂–COOH", "CH₃–COO–CH₃"], ["acido metanoico", "etanale", "etanolo"], ["acido acetico"]],
    ["CH₃–CH(CH₃)–CH₂–COOH", "acido 3-metilbutanoico", "Catena di 4 C; il C del –COOH è sempre il C1, quindi il metile è sul C3.", ["CH₃–CH₂–CH(CH₃)–COOH", "CH₃–CH(CH₃)–COOH", "CH₃–CH(CH₃)–CH₂–CHO"], ["acido 2-metilbutanoico", "acido pentanoico", "3-metilbutanale"], ["acido isovalerico"]],
    ["CH₃–COO–CH₂–CH₃", "etanoato di etile", "Estere: il pezzo con il C=O (CH₃–CO–, 2 C) è quello dell’acido → etanoato; quello legato all’altro O (–CH₂CH₃) → etile.", ["CH₃–CH₂–COO–CH₃", "CH₃–COO–CH₃", "CH₃–CH₂–COOH"], ["etanoato di metile", "propanoato di metile", "metanoato di propile"], ["acetato di etile", "etil acetato", "etilacetato", "etil etanoato"]],
    ["HCOO–CH₃", "metanoato di metile", "Il pezzo dell’acido è solo H–CO– (1 C): metanoato; quello dell’alcol, –CH₃: metile.", ["CH₃–COO–CH₃", "CH₃–COOH", "HCOO–CH₂–CH₃"], ["etanoato di metile", "metanoato di etile", "acido etanoico"], ["formiato di metile", "metil formiato", "metil metanoato"]],
    ["CH₃–CH₂–NH₂", "etanammina", "–NH₂ su una catena di 2 C: ammina, etan- + -ammina (anche etilammina).", ["CH₃–CONH₂", "CH₃–NH₂", "CH₃–CN"], ["etanammide", "metanammina", "etanonitrile"], ["etilammina", "etanamina", "etilamina"]],
    ["CH₃–CONH₂", "etanammide", "–CONH₂ (C=O unito a NH₂): ammide, -ammide; 2 C contando quello del gruppo.", ["CH₃–CH₂–NH₂", "CH₃–COOH", "HCONH₂"], ["etanammina", "metanammide", "acido etanoico"], ["acetammide", "etanamide", "acetamide"]],
    ["CH₃–CN", "etanonitrile", "–C≡N: nitrile; il C del gruppo conta: 2 C → etano + nitrile.", ["CH₃–CH₂–CN", "CH₃–NH₂", "CH₃–CONH₂"], ["metanonitrile", "etanammina", "etanammide"], ["acetonitrile"]],
    ["CH₃–O–CH₃", "metossimetano", "Etere: gruppo più piccolo + «ossi» + alcano del più grande: metossi + metano (o etere dimetilico).", ["CH₃–CH₂OH", "CH₃–O–CH₂–CH₃", "CH₃–CHO"], ["etanolo", "metossietano", "dimetossimetano"], ["etere dimetilico", "dimetiletere", "dimetil etere", "etere metilico"]],
    ["CH₃–CH(OH)–COOH", "acido 2-idrossipropanoico", "Il –COOH ha la priorità (C1, nome di acido); l’–OH, che ha una priorità minore, va come prefisso idrossi- sul C2 (nome comune, acido lattico).", ["HO–CH₂–CH₂–COOH", "CH₃–CH(OH)–CHO", "CH₃–CO–COOH"], ["acido 3-idrossipropanoico", "2-idrossipropanale", "propan-2-olo"], ["acido lattico"]],
    ["CH₃–CH₂–CH₂–CHO", "butanale", "–CHO a un’estremità; 4 C contando quello del CHO: butanale.", ["CH₃–CH₂–CO–CH₃", "CH₃–CH₂–CHO", "CH₃–CH₂–CH₂–CH₂OH"], ["butanone", "propanale", "butan-1-olo"], ["butirraldeide", "aldeide butirrica"]],
    ["CH₃–CH₂Br", "bromoetano", "Derivato alogenato: il Br si indica con il prefisso bromo-, davanti a etano (il numero non serve).", ["CH₃Br", "CH₃–CH₂–CH₂Br", "CH₂Br–CH₂Br"], ["bromometano", "1-bromopropano", "1,2-dibromoetano"], ["1-bromoetano", "bromuro di etile"]],
    ["CH₃–CHCl–CH₃", "2-cloropropano", "Derivato alogenato: cloro- come prefisso, sul C2 del propano.", ["CH₃–CH₂–CH₂Cl", "CH₃–CHCl–CH₂–CH₃", "CH₂Cl–CHCl–CH₃"], ["1-cloropropano", "3-cloropropano", "2-clorobutano"], ["cloruro di isopropile"]]],
  // nomi degli elementi secondo il simbolo (il codice li usa così)
  el: { H: "idrogeno", Li: "litio", Be: "berillio", C: "carbonio", N: "azoto", O: "ossigeno", F: "fluoro", Na: "sodio", Mg: "magnesio", Al: "alluminio", Si: "silicio",
    P: "fosforo", S: "zolfo", Cl: "cloro", K: "potassio", Ca: "calcio", Ti: "titanio", Mn: "manganese", Fe: "ferro", Co: "cobalto", Ni: "nichel", Zn: "zinco", As: "arsenico",
    Se: "selenio", Br: "bromo", Rb: "rubidio", Sr: "stronzio", Te: "tellurio", I: "iodio", Ba: "bario", Th: "torio", Pa: "protoattinio", U: "uranio", Np: "nettunio" },
  // quim11.config: perché ogni serie di numeri quantici è possibile o no (stesso ordine del codice)
  co_why: ["n = 2 va bene; l = 1 è compreso fra 0 e n − 1 = 1; mₗ = 0 è compreso fra −1 e +1; mₛ = +½ va bene.", "l = 2 (un orbitale d) è compreso fra 0 e n − 1 = 2; mₗ va da −2 a +2; mₛ = −½ va bene.", "con n = 2, l può essere solo 0 o 1.",
    "con l = 0, mₗ può essere solo 0.", "l = 3 (un orbitale 4f) è compreso fra 0 e n − 1 = 3; mₗ = −3 è compreso fra −3 e +3; mₛ = +½ va bene.", "con l = 1, mₗ va da −1 a +1.", "n comincia da 1."],
  // quim11.ionico: perché vince ogni composto (NaF/NaI, MgO/NaCl, CaO/KCl, LiF/CsF, Al₂O₃/Na₂O)
  io_why: ["lo ione F⁻ è più piccolo dello ione I⁻.", "i suoi ioni hanno carica doppia.", "cariche 2+ e 2− contro 1+ e 1−.", "lo ione Li⁺ è molto più piccolo dello ione Cs⁺.", "lo ione Al³⁺ ha una carica maggiore e un raggio minore dello ione Na⁺."],
  le_vap: eq => `${eq} (vapore)`,   // quim11.leyes: l’acqua si forma come gas
  // quim11.empirica: nome di ogni formula molecolare
  em_nm: { "C₂H₄O₂": "acido etanoico", "C₃H₆O₃": "acido lattico", "C₆H₁₂O₆": "glucosio", "C₂H₄": "etene", "C₃H₆": "propene", "C₄H₈": "but-1-ene", "C₅H₁₀": "pent-1-ene", "C₆H₁₂": "cicloesano",
    "C₂H₂": "etino", "C₆H₆": "benzene", "C₈H₈": "stirene", "C₄H₁₀": "butano", "N₂O₄": "tetraossido di diazoto", "C₄H₈O₂": "acido butanoico" },
  // quim11.concentracion e quim11.coligativa: sostanze con il nome (le altre si scrivono con la formula)
  sus: { H2SO4: "acido solforico", HCl: "acido cloridrico", HNO3: "acido nitrico", NH3: "ammoniaca", glc: "glucosio", urea: "urea", eg: "glicole etilenico" },
  // quim11.industria: la reazione e il prodotto che interessa
  in_desc: ["In CaCO₃ → CaO + CO₂ interessa solo la calce viva (CaO).", "In N₂ + 3 H₂ → 2 NH₃ tutto finisce nell’ammoniaca.", "In C₂H₄ + H₂O → C₂H₅OH si ottiene etanolo.", "In 2 NaCl + 2 H₂O → 2 NaOH + H₂ + Cl₂ interessa l’NaOH."],
});
// ── Ultimo ritocco dell’esercizio intero (gen/quim11.js chiama S.quim11.post dopo gli arrotondamenti) ──
// Niente IT.wrap(S): fin cerca i numeri nella soluzione, e lì prima non ci devono essere né U+00A0 né punti delle migliaia.
// IT.tidy: 12.500 e U+00A0 davanti a g, kg, mL, L, t, mol, °C, K…; UNIT: atm e u, che lì mancano.
const UNIT = /(\d(?:<\/b>)?) (?=(?:atm|u)(?![\p{L}\d]))/gu;
const fx = s => IT.tidy(s).replace(UNIT, "$1\u00a0");
const PED = "₀₁₂₃₄₅₆₇₈₉", inBasso = s => s.replace(/\d/g, c => PED[c]), piano = s => s.replace(/<[^>]*>/g, "").replace(/[₀-₉]/g, c => PED.indexOf(c));
// altri modi di scrivere l’unità che compare nella soluzione, oltre a quelli che il motore riconosce da solo
const SAME = { "mol/L": ["M", "mol·L⁻¹", "molare"], "mol/kg": ["mol·kg⁻¹", "molale"], "g/mol": ["u", "g·mol⁻¹"], "g/L": ["kg/m³", "kg/m3", "g·L⁻¹"], u: ["g/mol", "uma"], L: ["dm³", "dm3", "dm^3"], mL: ["cm³", "cm3", "cm^3"] };
const MASSA = { g: ["g", "grammi"], kg: ["kg", "chilogrammi", "chili"], t: ["t", "tonnellate"], L: ["L", "l", "litri"], mol: ["mol", "moli"] };
// unità con la sostanza, come si scriverebbero dopo la domanda: «88 g di CO₂», «6 L NH3», «42 t di ferro», «2 mol di H2O»; «3 elettroni», «5 isomeri»
const alias = it => {
  if (it.kind === "int") return /elettroni di valenza/.test(it.q) ? ["elettrone", "elettroni", "elettrone di valenza", "elettroni di valenza"]
    : /elettroni spaiati/.test(it.q) ? ["elettrone", "elettroni", "elettrone spaiato", "elettroni spaiati"]
    : /^Quanti (isomeri|alcoli|alcheni)/.test(it.q) ? [/^Quanti (\p{L}+)/u.exec(it.q)[1], "isomeri", "isomeri di catena"] : [];
  if (it.kind !== "num") return [];
  const b = [...String(it.sol).matchAll(/<b>[^<]*?\d ?([^<\d]*)<\/b>/g)].pop(), u = [...(SAME[b ? b[1] : ""] || [])];
  const st = /(?:Quant[ei] (grammi|kg|tonnellate)|Quale massa \((g)\)|Quale volume \((L)\)) di ([^\s,?(]+)/.exec(it.q), mo = /Quante moli ci sono in [\d.,]+ g di (\S+)/.exec(it.q);
  const e0 = st ? { grammi: "g", tonnellate: "t" }[st[1]] || st[1] || st[2] || st[3] : "mol", x0 = st ? st[4] : mo && mo[1];
  if (x0) { const x = piano(x0); for (const e of MASSA[e0]) for (const z of new Set([x, inBasso(x)])) u.push(`${e} ${z}`, `${e} di ${z}`); }
  return u;
};
S.post = it => {
  const more = alias(it);
  if (more.length) it.unit = [].concat(it.unit || [], more);
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  // esteq: m ≈ 2,667 · 133,5 = 356 → ≈ 356 (un fattore è arrotondato; davanti a un risultato esatto fin mette sempre «=»)
  if (typeof it.sol === "string") it.sol = it.sol.replace(/(m ≈ [\d,]+ · [\d,]+) = (?=<b>)/, "$1 ≈ ");
  // la risposta mostrata vale sempre: se è arrotondata oltre la tolleranza (coligativa: 103,12 → 103,1), la tolleranza si allarga quanto basta
  if (it.kind === "num" && it.tol != null) {
    const v = window.WA.parseNum(window.WA.answerHtml(it).replace(/<[^>]+>/g, "")), d = Math.abs(v - it.ans);
    if (v !== null && d > it.tol) it.tol = d + 1e-9;
  }
  return it;
};
})();
