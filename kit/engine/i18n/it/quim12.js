/* WikiAula — testi e banche di gen/quim12.js (Chimica, 4ª superiore), in italiano.
   Simboli come nelle lezioni: (n; l; m_l; m_s); Z_eff; U = energia reticolare (negativa); ΔH°_f; p, p_totale; K_c, K_p, K_ps,
   K_a, K_b, K_w; α = grado di dissociazione o di ionizzazione; log = logaritmo in base 10; E°, f.e.m. Passaggi in «noi».
   Niente IT.wrap(S): fin (gen/quim12.js) cerca i numeri nella soluzione prima di arrotondare; spazi unificatori, punto delle
   migliaia, spazi intorno a «·» e altre unità valide li mette S.post, in fondo al file. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const S = G.quim12 = G.quim12 || {};
const IT = window.WA.I18N.it.gram;
const { il, cap } = IT;
const MK = "\u2063";                                                            // segno di gen/quim12.js per i valori arrotondati
const nudo = s => String(s).split(MK).join("");
const uno = n => nudo(n) === "1";
const conc = (n, sing, plur) => uno(n) ? sing : plur;                           // 1 elettrone, 2 elettroni
const di = x => il(x, { p: "di" });                                             // del rame, dello zinco, dell’argento
const quota = x => il(nudo(x) + "%").replace(nudo(x), () => x);                  // l’8,2%, lo 0,63%: l’articolo si sceglie senza il segno MK
const ord = n => `${n}ª`;                                                       // 3ª, 4ª ionizzazione
const par = s => /^[−-]/.test(nudo(s)) ? `(${s})` : String(s);                  // (−2,48) tra parentesi; 2,48 senza
const zp = s => /10<sup>/.test(String(s)) ? `(${s})` : String(s);               // (6,2 · 10⁻³) come fattore o divisore
// valori arrotondati con i loro zeri finali: sig(…, 3), 3 cifre significative (9,3 → 9,30); dez(…, 3), 3 cifre decimali (1,31 → 1,310)
const zeri = (s, f) => String(s).replace(new RegExp(`^([−-]?${MK})(\\d+)(?:,(\\d+))?`), (m, v, a, b = "") => { const k = f(a, b); return v + a + (b || k > 0 ? "," + b + "0".repeat(Math.max(0, k)) : ""); });
const sig = (s, k) => zeri(s, (a, b) => k - (a + b).replace(/^0+/, "").length), dez = (s, k) => zeri(s, (a, b) => k - b.length);
// pH e pOH hanno due cifre decimali e nessun segno: gl(x, p) dà «=» se p = −log x è esatto (0,01 → 2,00), altrimenti «≈»
const valore = s => { const m = /([−-]?[\d,]+)(?: ?· ?10<sup>(−?\d+)<\/sup>)?/.exec(nudo(s)); return +m[1].replace("−", "-").replace(",", ".") * 10 ** +(m[2] || "0").replace("−", "-"); };
const gl = (x, p) => !String(x).includes(MK) && Math.abs(10 ** -valore(p) / valore(x) - 1) < 1e-9 ? "=" : "≈";
const segno = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n);              // numero di ossidazione con il segno
const [KC, KP, KPS, KA, KB, KW] = ["c", "p", "ps", "a", "b", "w"].map(x => `K<sub>${x}</sub>`);
const DHF = "ΔH°<sub>f</sub>", EA = "E<sub>a</sub>", ZE = "Z<sub>eff</sub>";
const OX = "[H₃O⁺]", HY = "[OH⁻]";
const dieci = t => `10<sup>−${t}</sup>`;
const FC = "F = 96.485 C/mol", R82 = "R = 0,082 atm·L/(mol·K)", R8 = "R = 8,314 J/(mol·K)";
// elementi delle energie di ionizzazione successive (il codice passa il simbolo)
const NOME = { Li: "litio", Be: "berillio", B: "boro", C: "carbonio", Mg: "magnesio", Al: "alluminio", Si: "silicio", P: "fosforo", K: "potassio", Ca: "calcio" };
const pot = (b, e) => e === 0 ? "" : e === 1 ? b : `${b}<sup>${e}</sup>`;
// pH quando si mescolano HCl e NaOH (quim12.ph e quim12.valoracion)
const miscela = esatto => (va, ca, na, vb, cb, nb, d, ion, V, c, p, r) => `n(H₃O⁺) = ${va} · ${ca} = ${na} mmol; n(OH⁻) = ${vb} · ${cb} = ${nb} mmol. ` +
  (d ? `Reagiscono 1 a 1 e ${conc(d, "avanza", "avanzano")} ${d} mmol di ${ion} in ${va} + ${vb} = ${V} mL: [${ion}] = ${d}/${V} = ${sig(c, 3)} M; ` +
    (ion === "OH⁻" ? `pOH ${gl(c, p)} ${p}; pH = 14 − ${p} = <b>${r}</b>` : `pH = −log${OX} ${gl(c, r)} <b>${r}</b>`)
    : `${esatto}: resta solo NaCl, che non si idrolizza: pH = <b>${r}</b>`);
Object.assign(S, {
  hibrido: {
    q: x => `Quale ibridazione ${/^gli /.test(x) ? "hanno" : "ha"} ${x}?`,
    cats: ["sp", "sp²", "sp³"],
    why: ["2 gruppi di elettroni: disposizione lineare.", "3 gruppi di elettroni: disposizione trigonale planare.", "4 gruppi di elettroni (legami + coppie solitarie): disposizione tetraedrica."],
    items: [["l’atomo di carbonio della CO₂", 0], ["gli atomi di carbonio dell’etino (HC≡CH)", 0], ["l’atomo di berillio del BeCl₂", 0], ["l’atomo di carbonio dell’HCN", 0],
      ["l’atomo di boro del BF₃", 1], ["gli atomi di carbonio dell’etene", 1], ["gli atomi di carbonio del benzene", 1], ["l’atomo di carbonio del metanale (H₂C=O)", 1],
      ["l’atomo di carbonio del metano", 2], ["l’atomo di azoto dell’NH₃", 2], ["l’atomo di ossigeno dell’H₂O", 2], ["gli atomi di carbonio dell’etano", 2], ["l’atomo di carbonio del CCl₄", 2]],
    find: null,
  },
  geometria: {
    q: x => `Quale geometria molecolare ha ${x}?`,
    cats: ["Lineare", "Trigonale planare", "Angolare", "Tetraedrica", "Piramidale trigonale"],
    why: ["", "", "", "", ""],
    items: [["la CO₂", 0, "O=C=O: il C ha 2 gruppi (due doppi legami) e nessuna coppia solitaria: lineare, 180°."], ["il BeCl₂", 0, "Il Be ha 2 gruppi (due legami) e nessuna coppia solitaria: lineare, 180°."],
      ["l’HCN", 0, "H–C≡N: il C ha 2 gruppi (l’H e l’N) e nessuna coppia solitaria: lineare."], ["il BF₃", 1, "Il B ha 3 gruppi (tre legami) e nessuna coppia solitaria: trigonale planare, 120°."],
      ["il metanale (H₂C=O)", 1, "Il C ha 3 gruppi (due H e l’O) e nessuna coppia solitaria: trigonale planare."], ["l’SO₂", 2, "O=S→O: l’S ha 3 gruppi, uno dei quali è una coppia solitaria: angolare (circa 119°)."],
      ["l’H₂O", 2, "L’O ha 4 gruppi: due legami e due coppie solitarie. Gli atomi formano una V: angolare, 104,5°."], ["l’H₂S", 2, "Come nell’acqua, l’S ha due legami e due coppie solitarie: angolare."],
      ["il CH₄", 3, "Il C ha 4 gruppi (quattro legami) e nessuna coppia solitaria: tetraedrica, 109,5°."], ["il CCl₄", 3, "Il C ha 4 legami e nessuna coppia solitaria: tetraedrica."],
      ["lo ione NH₄⁺", 3, "L’N ha 4 legami (uno dativo) e nessuna coppia solitaria: tetraedrica."], ["l’NH₃", 4, "L’N ha 4 gruppi: tre legami e una coppia solitaria. Gli atomi formano una piramide: piramidale trigonale, 107°."],
      ["il PCl₃", 4, "Il P ha tre legami e una coppia solitaria: piramidale trigonale."], ["lo ione H₃O⁺", 4, "L’O ha tre legami (uno dativo) e una coppia solitaria: piramidale trigonale."]],
    find: null,
  },
  polaridad: {
    q: x => `La molecola di ${x} è polare o apolare?`,
    cats: ["Polare", "Apolare"],
    why: ["", ""],
    items: [["CO₂", 1, "Lineare: i due legami C=O, polari, tirano in versi opposti e si annullano: apolare."], ["BF₃", 1, "Trigonale planare, senza coppie solitarie e con tre F uguali: i tre legami polari si annullano."],
      ["CH₄", 1, "Tetraedrica con quattro H uguali: i momenti dei legami si annullano."], ["CCl₄", 1, "Tetraedrica con quattro Cl uguali: i quattro legami C–Cl, polari, si annullano."],
      ["BeCl₂", 1, "Lineare con due Cl uguali: i due legami si annullano."], ["H₂O", 0, "Angolare: i due legami O–H, polari, non si annullano (μ = 1,85 D)."],
      ["NH₃", 0, "Piramidale trigonale, con una coppia solitaria: i tre legami N–H non si annullano."], ["SO₂", 0, "Angolare: i due legami S–O non si annullano (μ = 1,6 D)."],
      ["CHCl₃", 0, "Tetraedrica, ma con atomi diversi (un H e tre Cl): i momenti non si annullano."], ["CH₂Cl₂", 0, "Tetraedrica con due H e due Cl: i momenti non si annullano."],
      ["HCN", 0, "Lineare, ma con estremità diverse (H e N): i momenti non si annullano."], ["PCl₃", 0, "Piramidale trigonale, con una coppia solitaria: i legami P–Cl non si annullano."]],
    find: null,
  },
  bandas: {
    q: x => `Come si comporta ${x}?`,
    cats: ["Da conduttore", "Da semiconduttore", "Da isolante"],
    why: ["Bande sovrapposte o banda di valenza semipiena.", "Banda proibita stretta (circa 1 eV): conduce di più quando si riscalda.", "Banda proibita ampia: gli elettroni non riescono a superarla."],
    items: [["il rame", 0], ["il sodio", 0], ["l’alluminio", 0], ["il magnesio", 0], ["il silicio puro", 1], ["il germanio", 1], ["il silicio drogato con fosforo", 1],
      ["l’arseniuro di gallio", 1], ["il diamante", 2], ["il vetro", 2], ["il quarzo", 2], ["il polietilene", 2]],
    find: null,
  },
  fuerzas: {
    q: x => `Oltre alle forze di dispersione, quale interazione intermolecolare caratteristica presenta ${x}?`,
    cats: ["Nessun’altra: solo dispersione", "Dipolo-dipolo", "Legame a idrogeno"],
    why: ["Molecola apolare: ci sono solo forze di dispersione (di London).", "Molecola polare senza H legato a F, O o N: dipolo-dipolo (e dispersione).", "H legato a F, O o N: legami a idrogeno (e dispersione)."],
    items: [["il CH₄", 0], ["la CO₂", 0], ["il Cl₂", 0], ["l’esano", 0], ["il CCl₄", 0], ["l’HCl", 1], ["il propanone", 1], ["il CH₃Cl", 1], ["l’H₂S", 1],
      ["l’H₂O", 2], ["l’NH₃", 2], ["l’HF", 2], ["il metanolo", 2], ["l’acido acetico", 2]],
    find: null,
  },
  fu_q: (a, b) => `Quale sostanza ha la temperatura di ebollizione più alta: ${a} o ${b}?`,
  fu_s: (r, why) => `<b>${cap(r)}</b>. ${why}`,
  // [sostanza 1, sostanza 2, quale bolle a temperatura più alta (0 o 1), il passaggio che decide]
  fu_par: [["l’etanolo", "l’etere dimetilico", 0, "Stessa massa molare (46 g/mol): decide il tipo di forza. Solo l’etanolo ha un H legato all’O e forma legami a idrogeno (78 °C contro −24 °C)."],
    ["l’HF", "l’HCl", 0, "L’HF forma legami a idrogeno (H legato al F); l’HCl ha più elettroni, ma solo dipolo-dipolo e dispersione (20 °C contro −85 °C)."],
    ["il pentano", "il 2,2-dimetilpropano", 0, "Stesso numero di elettroni e solo dispersione: decide la forma. La catena lineare ha più superficie di contatto della molecola quasi sferica (36 °C contro 9,5 °C)."],
    ["il Br₂", "il Cl₂", 0, "Sono apolari tutti e due: solo dispersione, che cresce con il numero di elettroni (70 contro 34): 59 °C contro −34 °C."],
    ["il propanone", "il butano", 0, "Stessa massa molare (58 g/mol): il propanone è polare (dipolo-dipolo) e il butano apolare (56 °C contro −0,5 °C)."],
    ["l’H₂O", "l’H₂S", 0, "L’acqua forma legami a idrogeno (H legato all’O); l’H₂S no, anche se ha più elettroni (100 °C contro −60 °C)."],
    ["il CH₃OH", "il CH₃Cl", 0, "Il metanolo forma legami a idrogeno; il clorometano ha solo dipolo-dipolo e dispersione (65 °C contro −24 °C)."],
    ["l’I₂", "il F₂", 0, "Sono apolari tutti e due: l’I₂ ha molti più elettroni (106 contro 18) e quindi più dispersione. A temperatura ambiente è solido (bolle a 184 °C) e il F₂ è un gas (−188 °C)."],
    ["l’NH₃", "il PH₃", 0, "L’NH₃ forma legami a idrogeno (H legato all’N); il PH₃ no (−33 °C contro −88 °C)."],
    ["il butan-1-olo", "l’etere dietilico", 0, "Stessa formula, C₄H₁₀O: l’alcol forma legami a idrogeno e l’etere no (118 °C contro 35 °C)."],
    ["l’NaCl", "l’HCl", 0, "L’NaCl è un solido ionico: per fonderlo e farlo bollire bisogna separare ioni, non molecole (bolle a 1413 °C; l’HCl, a −85 °C)."],
    ["il CH₄", "il CCl₄", 1, "Sono apolari tutti e due: il CCl₄ ha molti più elettroni e quindi più dispersione (77 °C contro −162 °C)."]],
  chatelier: {
    q: x => `${x}. Da che parte si sposta l’equilibrio?`,
    cats: ["Verso i prodotti", "Verso i reagenti", "Non si sposta"],
    why: ["Il sistema contrasta la perturbazione formando prodotti.", "Il sistema contrasta la perturbazione formando reagenti.", "La perturbazione non cambia il quoziente di reazione."],
    items: [["N₂ + 3 H₂ ⇌ 2 NH₃ (ΔH &lt; 0): si aumenta la pressione", 0, "Quando aumenta la pressione, il sistema si sposta verso il lato con meno moli di gas: da 4 a 2, verso l’NH₃."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃ (ΔH &lt; 0): si aumenta la temperatura", 1, "È esotermica: riscaldando si favorisce il verso endotermico, quello inverso (e K diminuisce)."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: si toglie NH₃", 0, "Se si toglie un prodotto, Q diventa minore di K: si forma altro NH₃."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: si aggiunge un catalizzatore", 2, "Il catalizzatore accelera allo stesso modo la reazione diretta e quella inversa: si arriva solo prima all’equilibrio."],
      ["H₂ + I₂ ⇌ 2 HI (tutti gas): si aumenta la pressione", 2, "Ci sono 2 moli di gas da ogni lato (Δn = 0): la pressione non sposta l’equilibrio."],
      ["CaCO₃(s) ⇌ CaO(s) + CO₂(g): si toglie CO₂", 0, `${KC} = [CO₂]: se si toglie la CO₂, Q &lt; K e si decompone altro CaCO₃.`],
      ["CaCO₃(s) ⇌ CaO(s) + CO₂(g): si aggiunge CaCO₃ solido", 2, `Il CaCO₃ è solido e non compare in ${KC} = [CO₂]: Q non cambia.`],
      ["N₂O₄ ⇌ 2 NO₂ (ΔH &gt; 0): si riscalda", 0, "È endotermica: riscaldando si favorisce il verso diretto (e K aumenta)."],
      ["N₂O₄ ⇌ 2 NO₂: si riduce il volume", 1, "Quando si comprime, il sistema si sposta verso il lato con meno moli di gas: da 2 NO₂ a 1 N₂O₄."],
      ["PCl₅ ⇌ PCl₃ + Cl₂: si aggiunge Cl₂", 1, "Se si aggiunge un prodotto, Q diventa maggiore di K: si consuma Cl₂ e si forma PCl₅."],
      ["2 SO₂ + O₂ ⇌ 2 SO₃ (ΔH &lt; 0): si raffredda", 0, "È esotermica: raffreddando si favorisce il verso che libera calore, quello diretto (e K aumenta)."],
      ["2 SO₂ + O₂ ⇌ 2 SO₃: si aggiunge un gas inerte a volume costante", 2, "A volume costante, il gas inerte non cambia nessuna concentrazione né pressione parziale dei gas che reagiscono."],
      ["N₂O₄ ⇌ 2 NO₂: si aggiunge argon a pressione totale costante", 0, "A pressione totale costante il recipiente si ingrandisce: le pressioni parziali diminuiscono, come in un’espansione, e il sistema si sposta verso il lato con più moli di gas (2 NO₂)."],
      ["N₂ + 3 H₂ ⇌ 2 NH₃: si aggiunge argon a pressione totale costante", 1, "A pressione totale costante il recipiente si ingrandisce: le pressioni parziali diminuiscono, come in un’espansione, e il sistema si sposta verso il lato con più moli di gas (4 di reagenti contro 2 di prodotto)."]],
    find: null,
  },
  isomeria: {
    q: x => `Quale isomeria spaziale presenta ${x}?`,
    cats: ["Cis-trans (geometrica)", "Ottica (carbonio asimmetrico)", "Nessuna delle due"],
    why: ["Doppio legame, con due gruppi diversi su ognuno dei suoi carboni.", "Un carbonio legato a quattro gruppi diversi.", "Non soddisfa nessuna delle due condizioni."],
    items: [["il but-2-ene", 0], ["l’1,2-dicloroetene", 0], ["il pent-2-ene", 0], ["il butan-2-olo", 1], ["l’acido lattico (acido 2-idrossipropanoico)", 1],
      ["il 2-clorobutano", 1], ["l’alanina (acido 2-amminopropanoico)", 1], ["il propene", 2], ["il but-1-ene", 2], ["il propan-2-olo", 2], ["l’etanolo", 2]],
    find: null,
  },
  isomeria_est: {
    q: x => `Che tipo di isomeri di struttura sono ${x}?`,
    cats: ["Di catena", "Di posizione", "Di gruppo funzionale"],
    why: ["", "", ""],
    items: [["il butano e il metilpropano", 0, "C₄H₁₀: catena lineare e catena ramificata; nessuno dei due ha un gruppo funzionale."],
      ["il pentano e il 2,2-dimetilpropano", 0, "C₅H₁₂: cambia lo scheletro di carboni (lineare e molto ramificato)."],
      ["l’esano e il 2-metilpentano", 0, "C₆H₁₄: cambia lo scheletro di carboni."],
      ["il propan-1-olo e il propan-2-olo", 1, "C₃H₈O: lo stesso gruppo –OH, sul carbonio 1 o sul 2."],
      ["il but-1-ene e il but-2-ene", 1, "C₄H₈: lo stesso doppio legame, in un’altra posizione della catena."],
      ["l’1-cloropropano e il 2-cloropropano", 1, "C₃H₇Cl: lo stesso Cl, su un altro carbonio."],
      ["il pentan-2-one e il pentan-3-one", 1, "C₅H₁₀O: lo stesso gruppo carbonile di chetone, sul carbonio 2 o sul 3."],
      ["l’etanolo e il metossimetano", 2, "C₂H₆O: un alcol (–OH) e un etere (–O–), cioè gruppi funzionali diversi."],
      ["il propanale e il propanone", 2, "C₃H₆O: un’aldeide (–CHO) e un chetone (–CO–)."],
      ["l’acido propanoico e l’etanoato di metile", 2, "C₃H₆O₂: un acido carbossilico (–COOH) e un estere (–COO–)."],
      ["il butan-1-olo e l’etossietano", 2, "C₄H₁₀O: un alcol e un etere."],
      ["l’acido etanoico e il metanoato di metile", 2, "C₂H₄O₂: un acido carbossilico e un estere."]],
    find: null,
  },
  reacorg: {
    q: x => `${x}: che tipo di reazione è?`,
    cats: ["Sostituzione", "Addizione", "Eliminazione", "Condensazione", "Ossidazione"],
    why: ["Un atomo o un gruppo prende il posto di un altro e la catena di carboni non si allunga (anche se si forma acqua, come nella nitrazione, dove l’NO₂ prende il posto di un H).", "Si rompe un legame multiplo e si aggiungono atomi.", "Si perde una molecola piccola e si forma un legame multiplo.", "Due molecole organiche si uniscono in una più grande (con un ponte –COO– o –CONH–) e si perde acqua.", "Aumenta il numero di ossidazione del carbonio."],
    items: [["CH₄ + Cl₂ → CH₃Cl + HCl", 0], ["C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (nitrazione del benzene)", 0], ["CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻", 0],
      ["CH₂=CH₂ + H₂ → CH₃–CH₃", 1], ["CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br", 1], ["CH₂=CH–CH₃ + HBr → CH₃–CHBr–CH₃", 1],
      ["CH₃–CH₂OH → CH₂=CH₂ + H₂O", 2], ["CH₃–CHBr–CH₃ → CH₂=CH–CH₃ + HBr", 2],
      ["CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O", 3], ["Formazione di un legame peptidico tra due amminoacidi", 3],
      ["CH₃–CH₂OH → CH₃–CHO", 4], ["CH₃–CH(OH)–CH₃ → CH₃–CO–CH₃", 4]],
    find: null,
  },
  re_q: (re) => `Completa la reazione: ${re} → … Qual è il prodotto organico principale?`,
  re_s: (re, ok, why) => `${re} → <b>${ok}</b>. ${why}`,
  // [reagenti e condizioni, prodotto corretto, due distrattori dello stesso tipo, la regola applicata]
  re_pr: [["CH₂=CH–CH₃ (propene) + HBr", "2-bromopropano", "1-bromopropano", "1,2-dibromopropano", "Addizione a un alchene asimmetrico: l’H va sul carbonio che ha già più H (regola di Markovnikov) e il Br su quello centrale."],
    ["CH₂=CH–CH₃ (propene) + H₂O, con H⁺", "propan-2-olo", "propan-1-olo", "propanale", "Idratazione (addizione) con la regola di Markovnikov: l’OH va sul carbonio centrale."],
    ["CH₂=CH–CH₂–CH₃ (but-1-ene) + HCl", "2-clorobutano", "1-clorobutano", "1,2-diclorobutano", "Addizione con la regola di Markovnikov: l’H sul C1, che ha già due H; il Cl sul C2."],
    ["CH₃–CH(OH)–CH₂–CH₃ (butan-2-olo) + H₂SO₄ concentrato, a caldo", "but-2-ene", "but-1-ene", "butanone", "Eliminazione (disidratazione): si forma soprattutto l’alchene più sostituito (regola di Zaitsev)."],
    ["CH₃–CH(OH)–CH₃ (propan-2-olo) + K₂Cr₂O₇ in ambiente acido", "propanone", "propanale", "acido propanoico", "Ossidazione di un alcol secondario: dà un chetone, e si ferma lì."],
    ["CH₃–CH₂–CH₂OH (propan-1-olo) + K₂Cr₂O₇ in ambiente acido, in eccesso", "acido propanoico", "propanone", "propene", "Ossidazione di un alcol primario: prima l’aldeide e, con l’ossidante in eccesso, l’acido carbossilico."],
    ["CH₃–CH₂OH (etanolo) + CH₃–COOH (acido etanoico), con H₂SO₄", "etanoato di etile (e acqua)", "etanale", "etossietano", "Esterificazione (condensazione): acido + alcol → estere + acqua."],
    ["CH₃–CH=CH–CH₃ (but-2-ene) + H₂, con Ni", "butano", "but-1-ene", "butan-2-olo", "Idrogenazione (addizione): il doppio legame diventa semplice."],
    ["CH₃–CH₂Br (bromoetano) + KOH in acqua", "etanolo", "etene", "etanale", "Sostituzione: in acqua, l’OH⁻ prende il posto del Br e si forma un alcol."],
    ["CH₃–CH₂Br (bromoetano) + KOH in etanolo, a caldo", "etene", "etanolo", "etano", "Eliminazione: in alcol e a caldo, la base strappa HBr e si forma un alchene."],
    ["CH₂=CH₂ (etene) + Br₂", "1,2-dibromoetano", "bromoetano", "1,1-dibromoetano", "Addizione di un alogeno: un Br su ogni carbonio del doppio legame."],
    ["CH₃–COOH (acido etanoico) + NaOH", "etanoato di sodio (e acqua)", "etanolo", "etanoato di etile", "Reazione acido-base: l’acido carbossilico cede il suo H⁺ e resta il sale, un carbossilato."]],
  polimero: {
    q: x => `${cap(x)}: ${/^le /.test(x) ? "sono polimeri" : "è un polimero"} di addizione o di condensazione?`,
    cats: ["Di addizione", "Di condensazione"],
    why: ["Monomeri con un doppio legame che si uniscono senza perdere atomi.", "Monomeri con due gruppi funzionali che si uniscono perdendo acqua (anche quelli naturali: le proteine, la cellulosa, l’amido e il DNA)."],
    items: [["il polietilene", 0], ["il PVC", 0], ["il polistirene", 0], ["il teflon", 0], ["il polipropilene", 0], ["la gomma naturale (poliisoprene)", 0],
      ["il PET (un poliestere)", 1], ["il nylon", 1], ["la bachelite", 1], ["la cellulosa", 1], ["l’amido", 1], ["le proteine", 1], ["il DNA", 1]],
    find: null,
  },
  po_q: (pol) => `Da quale monomero, o da quali monomeri, deriva il polimero ${pol}?`,
  po_s: (pol, ok, why) => `${pol}: <b>${ok}</b>. ${why}`,
  // [polimero (unità ripetitiva), monomero o monomeri, due distrattori dello stesso tipo, come si risale al monomero]
  po_mon: [["[–CH₂–CH₂–]ₙ (polietilene)", "etene, CH₂=CH₂", "etano, CH₃–CH₃", "etino, CH≡CH", "Polimero di addizione: rimettiamo il doppio legame tra i due carboni dell’unità ripetitiva."],
    ["[–CH₂–CHCl–]ₙ (PVC)", "cloroetene, CH₂=CHCl", "cloroetano, CH₃–CH₂Cl", "1,2-dicloroetene, CHCl=CHCl", "Addizione: rimettiamo il doppio legame; il Cl resta su uno dei carboni."],
    ["[–CF₂–CF₂–]ₙ (teflon)", "tetrafluoroetene, CF₂=CF₂", "1,1,2,2-tetrafluoroetano, CHF₂–CHF₂", "1,1-difluoroetene, CH₂=CF₂", "Addizione: rimettiamo il doppio legame tra i due carboni."],
    ["[–CH₂–CH(CH₃)–]ₙ (polipropilene)", "propene, CH₂=CH–CH₃", "propano, CH₃–CH₂–CH₃", "propino, CH≡C–CH₃", "Addizione: il doppio legame era tra i due carboni della catena; il CH₃ resta di lato."],
    ["[–CH₂–CH(C₆H₅)–]ₙ (polistirene)", "stirene, CH₂=CH–C₆H₅", "benzene, C₆H₆", "etilbenzene, CH₃–CH₂–C₆H₅", "Addizione: rimettiamo il doppio legame nella catena; l’anello resta di lato."],
    ["[–CO–(CH₂)₄–CO–NH–(CH₂)₆–NH–]ₙ (nylon 6,6)", "acido esandioico ed esano-1,6-diammina", "acido esanoico ed esan-1-ammina", "esano e ammoniaca", "Condensazione: tagliamo ogni legame ammidico –CO–NH– e restituiamo l’–OH al CO (otteniamo l’acido con due –COOH) e l’–H all’NH (otteniamo la diammina)."],
    ["[–CO–C₆H₄–CO–O–CH₂–CH₂–O–]ₙ (PET)", "acido benzene-1,4-dicarbossilico (tereftalico) ed etano-1,2-diolo", "acido benzoico ed etanolo", "benzene ed etano-1,2-diolo", "Condensazione: tagliamo ogni legame estere –CO–O– e restituiamo l’–OH al CO (acido con due –COOH) e l’–H all’O (diolo)."],
    ["[–NH–CH(CH₃)–CO–]ₙ (un polipeptide)", "alanina (acido 2-amminopropanoico)", "propanammide", "acido propanoico", "Condensazione: tagliamo ogni legame peptidico –CO–NH– e restituiamo l’–OH e l’–H: otteniamo un amminoacido."]],
  polimero_origen: {
    q: x => /^le /.test(x) ? `${cap(x)}: sono polimeri naturali o sintetici?` : `${cap(x)}: è un polimero naturale o sintetico?`,
    cats: ["Naturale", "Sintetico"],
    why: ["Materiale prodotto dagli esseri viventi.", "Materiale prodotto dall’industria a partire da monomeri, che quasi sempre vengono dal petrolio."],
    items: [["la cellulosa", 0], ["l’amido", 0], ["le proteine", 0], ["il DNA", 0], ["la gomma naturale", 0],
      ["il polietilene", 1], ["il PVC", 1], ["il nylon", 1], ["il PET", 1], ["il teflon", 1], ["la bachelite", 1]],
    find: null,
  },
  bo_q: [(n2, n1) => `Quale lunghezza d’onda (nm) emette l’idrogeno nel salto da n = ${n2} a n = ${n1}? (R<sub>H</sub> = 1,097 · 10⁷ m⁻¹)`,
    (n2, n1) => `Quale energia (eV) ha il fotone emesso dall’idrogeno nel salto da n = ${n2} a n = ${n1}? (E<sub>n</sub> = −13,6/n² eV)`,
    (n) => `Quanta energia (eV) serve per ionizzare un atomo di idrogeno dal livello n = ${n}? (E<sub>n</sub> = −13,6/n² eV)`],
  bo_s: [(n2, n1, inv, lm, r) => (inv = sig(inv, 4), lm = sig(lm, 4), `n₁ = ${n1} (arrivo), n₂ = ${n2} (partenza). 1/λ = 1,097 · 10⁷ · (1/${n1}² − 1/${n2}²) = ${inv} m⁻¹, quindi λ = 1/(${inv}) = ${lm} m = <b>${r} nm</b>`),
    (n2, n1, d, r) => `ΔE = 13,6 · (1/${n1}² − 1/${n2}²) = 13,6 · ${d} = <b>${r} eV</b>`,
    (n, r) => `Dobbiamo portare l’elettrone da E = −13,6/${n}² eV fino a E = 0 (elettrone libero): 0 − (−13,6/${n * n}) = <b>${r} eV</b>`],
  // la serie arriva dal codice con le virgole («2, 1, −1, +½»): in italiano, punto e virgola
  cu_q: [(q) => `È possibile la serie di numeri quantici (n; l; m<sub>l</sub>; m<sub>s</sub>) = (${q.replace(/, /g, "; ")})?`, (n) => `Quanti elettroni ci stanno al massimo nel livello n = ${n}?`, (ion, Z) => `Quanti elettroni spaiati ha lo ione ${ion} (Z = ${Z})?`],
  cu_o: ["Sì", "No"],
  cu_s: [(ok, why) => `<b>${ok ? "Sì" : "No"}</b>: ${why}`, (n, r) => `2n² = 2 · ${n}² = <b>${r}</b>`, (at, Z, ca, ion, s4, lost, c, dk, r) => `${at} (Z = ${Z}): ${ca}. Per formare lo ione ${ion}, l’atomo perde prima ${s4 === 1 ? "l’elettrone 4s" : "i due elettroni 4s"}${lost ? ` e poi ${lost === 1 ? "uno" : "due"} dei 3d` : ""}: ${c}. ` +
    (dk <= 5 ? `${dk} ${conc(dk, "elettrone", "elettroni")} in cinque caselle d, uno per casella (regola di Hund)` : dk === 10 ? "10 elettroni in cinque caselle d: tutte piene, con due elettroni accoppiati" : `${dk} elettroni in cinque caselle d: ${dk - 5} ${conc(dk - 5, "casella", "caselle")} con due elettroni accoppiati e ${10 - dk} con un solo elettrone`) + `: <b>${r}</b> ${conc(r, "elettrone spaiato", "elettroni spaiati")}`],
  pe_q: (list, w) => `Quale delle specie isoelettroniche ${list} ha il raggio ${w}?`,
  pe_s: (s, r, big) => `Le quattro specie hanno lo stesso numero di elettroni (isoelettroniche): decide il numero di protoni, ${s.map(([x, z]) => `${x} ${z}`).join(", ")}. Quanti più protoni ci sono, tanto più è attratta la nube elettronica e tanto minore è il raggio: ${big ? "il raggio maggiore è quello della specie con meno protoni" : "il raggio minore è quello della specie con più protoni"}, <b>${r}</b>`,
  pe_q2: (a, b) => `Quale elemento ha l’energia di prima ionizzazione maggiore: ${a} o ${b}?`,
  pe_s2: (r, why) => `${why} Quindi l’elemento con l’energia di prima ionizzazione maggiore è <b>${r}</b>.`,
  // [elemento 1, elemento 2, quale vince (0 o 1), perché]
  pe_ei: [["N", "O", 0, "Azoto: 2p³, un elettrone in ogni orbitale 2p. Nell’ossigeno (2p⁴) due elettroni condividono un orbitale, si respingono e uno si strappa più facilmente (anomalia tra il gruppo 15 e il 16)."],
    ["Be", "B", 0, "Dal berillio si strappa un elettrone 2s; dal boro, un elettrone 2p, che ha più energia ed è schermato dai 2s (anomalia tra il gruppo 2 e il 13)."],
    ["P", "S", 0, "Fosforo: 3p³, un elettrone in ogni orbitale 3p. Nello zolfo (3p⁴) due elettroni condividono un orbitale e si respingono (anomalia tra il gruppo 15 e il 16)."],
    ["Mg", "Al", 0, "Dal magnesio si strappa un elettrone 3s; dall’alluminio, uno 3p, che ha più energia ed è schermato dai 3s (anomalia tra il gruppo 2 e il 13)."],
    ["Na", "K", 0, "Stesso gruppo: l’elettrone esterno del potassio è nel livello 4, più lontano dal nucleo del 3s del sodio."],
    ["F", "Cl", 0, "Stesso gruppo: l’elettrone esterno del fluoro è nel livello 2, molto più vicino al nucleo."],
    ["Mg", "Ca", 0, "Stesso gruppo: il calcio ha un livello in più (4s) e il suo elettrone esterno è più lontano."],
    ["C", "N", 1, `Stesso periodo e nessuna anomalia: l’azoto ha un protone in più nello stesso livello, quindi una ${ZE} maggiore.`],
    ["O", "F", 1, `Stesso periodo e nessuna anomalia: nel fluoro la ${ZE} sugli elettroni 2p è maggiore.`],
    ["Si", "P", 1, `Stesso periodo e nessuna anomalia: nel fosforo la ${ZE} sugli elettroni 3p è maggiore.`],
    ["Li", "Be", 1, `Stesso periodo: il berillio ha una ${ZE} maggiore e il suo elettrone 2s è più attratto.`],
    ["Ne", "Na", 0, "Il neon ha lo strato 2 completo; l’elettrone esterno del sodio è da solo in un livello nuovo (3s) e si strappa facilmente."]],
  pe_q3: (list) => `Queste sono le energie di ionizzazione successive (kJ/mol) di un elemento: ${list}. Quanti elettroni di valenza ha?`,
  pe_s3: (v, a, b, f, g, el) => `Cerchiamo il grande salto: ${il(ord(v), { g: "f", p: "da" })} (${a}) ${il(ord(v + 1), { g: "f", p: "a" })} (${b}) l’energia si moltiplica per circa ${window.WA.H.dec(f)}. Da lì in poi si strappano elettroni di uno strato interno completo. L’elemento ha <b>${v}</b> ${conc(v, "elettrone", "elettroni")} di valenza (gruppo ${g}: è ${il(NOME[el] || el)})`,
  pe_q4: (c) => `In quale gruppo della tavola periodica si trova l’elemento con la configurazione elettronica ${c}?`,
  pe_s4: (p, bl, val, g) => `Periodo ${p} (il valore di n più alto); blocco ${bl} (l’ultimo sottolivello che si riempie). ${bl === "d" ? "Elettroni s e d" : "Elettroni di valenza"}: ${val}, quindi ` +
    (bl === "s" ? `gruppo <b>${g}</b>` : bl === "p" ? `gruppo 12 + ${g - 12} = <b>${g}</b>` : `gruppo 2 + ${g - 2} = <b>${g}</b>`),
  bh_q: (s, d) => `Calcola, con il suo segno, l’energia reticolare U (kJ/mol) di ${s} con questi dati (kJ/mol): ${d}.`,
  bh_d: (hf, sub, dis, ei, ae, liq) => `${DHF} = ${hf}; sublimazione del metallo = +${sub}; ${liq ? "½ (vaporizzazione + dissociazione) del Br₂" : "½ dissociazione dell’alogeno"} = +${dis}; ionizzazione del metallo = +${ei}; affinità elettronica = ${ae}`,
  bh_s: (sub, dis, ei, ae, hf, sum, r) => `La somma delle tappe è l’entalpia di formazione: ${sub} + ${dis} + ${ei} + (${ae}) + U = ${hf}. Sommiamo i valori noti: ${sum} + U = ${hf}, quindi U = ${hf} − ${par(sum)} = <b>${r} kJ/mol</b>`,
  // [sale, metallo, ΔH°f, sublimazione, nome e valore della tappa del non metallo, E_i,1, E_i,2, nome dell’affinità, somma delle affinità, come si scrive nella somma]
  bh_x: [["CaCl₂", "Ca", -796, 178, "dissociazione del Cl₂ (intera: ci sono due Cl)", 243, 590, 1145, "affinità elettronica del Cl = −349 (per atomo)", -698, "2 · (−349)"],
    ["MgF₂", "Mg", -1124, 148, "dissociazione del F₂ (intera: ci sono due F)", 158, 738, 1451, "affinità elettronica del F = −328 (per atomo)", -656, "2 · (−328)"],
    ["CaO", "Ca", -635, 178, "½ dissociazione dell’O₂", 249, 590, 1145, "prima affinità dell’O = −141; seconda affinità dell’O = +798", 657, "[(−141) + 798]"]],
  bh_d2: (hf, met, sub, dl, dis, e1, e2, al) => `${DHF} = ${hf}; sublimazione del ${met} = +${sub}; ${dl} = +${dis}; prima e seconda ionizzazione del ${met} = +${e1} e +${e2}; ${al}`,
  bh_s2: (sub, dis, e1, e2, aes, hf, sum, r) => `Il metallo perde due elettroni (due ionizzazioni) e si formano due anioni o un anione 2−. La somma delle tappe è l’entalpia di formazione: ${sub} + ${dis} + (${e1} + ${e2}) + ${aes} + U = ${hf}. Sommiamo i valori noti: ${sum} + U = ${hf}, quindi U = ${hf} − ${par(sum)} = <b>${r} kJ/mol</b>`,
  hi_q: (m) => `Quanti legami σ e π ha la molecola di ${m}?`, hi_f: ["σ", "π"], hi_s: (w, a, b) => `${w}: in tutto, <b>${a} σ</b> e <b>${b} π</b>`,
  hi_w: ["CH₄: 4 legami C–H, tutti semplici (4 σ)", "CH₂=CH₂: 4 C–H (4 σ) e il C=C (1 σ + 1 π)", "H–C≡C–H: 2 C–H (2 σ) e il C≡C (1 σ + 2 π)", "O=C=O: due doppi legami, ciascuno 1 σ + 1 π",
    "N≡N: un triplo legame, 1 σ + 2 π", "H–C≡N: l’H–C (1 σ) e il C≡N (1 σ + 2 π)", "H–O–H: 2 legami O–H semplici (2 σ)", "H₂C=O: 2 C–H (2 σ) e il C=O (1 σ + 1 π)",
    "CH₂=CH–CH₃: 6 C–H (6 σ), il C–C (1 σ) e il C=C (1 σ + 1 π)", "O=O: un doppio legame, 1 σ + 1 π"],
  en_q: [(m, f, M, dh) => `La combustione ${di(f)} ha ΔH = ${dh} kJ/mol. Quanto calore (kJ) si libera bruciando ${m} g di ${f}? (M = ${M} g/mol)`,
    (dh, dn, T) => `Una reazione ha ΔH = ${dh} kJ e Δn(gas) = ${dn}. Quanto vale ΔU (kJ) a ${T} K? (${R8})`,
    (m, dT, n) => `Quando si ${conc(n, "scioglie", "sciolgono")} ${n} mol di un sale in ${m} g di acqua, la temperatura aumenta di ${dT} °C. Quanto vale il ΔH di dissoluzione (kJ/mol)? (c = 4,18 J/(g·°C); come massa usa quella dell’acqua)`],
  en_s: [(m, M, n, dh, r) => `n = m/M = ${m}/${M} = ${n} mol; Q = n · |ΔH| = ${n} · ${dh} = <b>${r} kJ</b>`,
    (dn, T, x, dh, r) => `R = 8,314 · 10⁻³ kJ/(mol·K). Δn · R · T = ${par(dn)} · 8,314 · 10⁻³ · ${T} = ${x} kJ; ΔU = ΔH − Δn · R · T = ${dh} − ${par(x)} = <b>${r} kJ</b>`,
    (m, dT, q, qk, n, r) => `Q = m · c · ΔT = ${m} · 4,18 · ${dT} = ${q} J = ${qk} kJ. Questo calore lo assorbe l’acqua e lo cede il sale quando si scioglie: ΔH = −Q/n = −${qk}/${n} = <b>${r} kJ/mol</b>`],
  he_q: [(eq, d) => `${eq}. Calcola ΔH (kJ) con le entalpie standard di formazione (kJ/mol): ${d}.`, (eq, d) => `${eq}. Stima ΔH (kJ) con le entalpie di legame (kJ/mol): ${d}.`,
    (eq, d, form) => `Calcola ΔH (kJ) della reazione ${form ? "di formazione " : ""}${eq} combinando queste entalpie di combustione (kJ/mol): ${d}.`],
  he_s: [(sp, P, sr, Rr, r) => `ΔH = Σ n · ${DHF}(prodotti) − Σ n · ${DHF}(reagenti) = [${sp}] − [${sr}] = ${P} − (${Rr}) = <b>${r} kJ</b> (per gli elementi, ${DHF} = 0)`,
    (ro, Ro, fo, Fo, r) => `Legami rotti: ${ro} = ${Ro} kJ. Legami formati: ${fo} = ${Fo} kJ. ΔH ≈ rotti − formati = ${Ro} − ${Fo} = <b>${r} kJ</b>`,
    (re, pr, comb, subs, r) => `I reagenti della reazione cercata (${re}) bruciano così come sono: sommiamo le loro entalpie di combustione, moltiplicate per il coefficiente. Il prodotto (${pr}) si forma, quindi la sua combustione si inverte (cambia segno). L’O₂, la CO₂ e l’H₂O in più si semplificano. ΔH = ${comb} = ${subs} = <b>${r} kJ</b>`],
  gi_q: [(dh, ds, T) => `Una reazione ha ΔH = ${dh} kJ e ΔS = ${ds} J/K. Quanto vale ΔG (kJ) a ${T} K?`,
    (dh, ds) => `Una reazione ha ΔH = ${dh} kJ e ΔS = ${ds} J/K. A quale temperatura (K) cambia la sua spontaneità?`,
    (dh, ds) => { const e = { "<": "&lt;", ">": "&gt;" }; return `Una reazione ha ΔH ${e[dh] || dh} 0 e ΔS ${e[ds] || ds} 0. Quando è spontanea?`; }],
  gi_o: ["Sempre", "Mai", "A temperature basse", "A temperature alte"],
  gi_s: [(ds, dsk, dh, T, tds, r, rs) => `Trasformiamo ΔS in kJ/K: ${ds} J/K = ${dsk} kJ/K. ΔG = ΔH − T · ΔS = ${dh} − ${T} · ${par(dsk)} = ${dh} − ${par(tds)} ${String(tds).includes(MK) ? "≈" : "="} <b>${rs != null ? rs : window.WA.H.dec(r)} kJ</b> ${r < 0 ? "(spontanea)" : "(non spontanea)"}`,
    (dhj, ds, r, low) => `Cambia quando ΔG = 0: T = ΔH/ΔS, con ΔH in J: T = ${dhj} J / (${ds} J/K) = <b>${r} K</b> (${low ? "spontanea al di sotto" : "spontanea al di sopra"} di questa temperatura)`,
    (k, o) => `ΔG = ΔH − T · ΔS. <b>${o[k]}</b>${[": ΔH e −T · ΔS sono tutti e due negativi", ": ΔH e −T · ΔS sono tutti e due positivi", ": così il termine positivo, −T · ΔS, è piccolo", ": così prevale il termine negativo, −T · ΔS"][k]}`],
  or_q: (tab, which) => `Per A + B → prodotti si sono misurate queste velocità iniziali:<br>${tab}Qual è l’ordine rispetto ${which === "A" ? "ad" : "a"} ${which}?`,
  or_h: ["Esp."],
  or_x: { 2: "raddoppia", 3: "triplica" },
  // la base (2 o 3) si ricava confrontando con or_x[2], non con un testo scritto due volte
  or_s: (x, w, e2, v1, v2, f, r, o, fa) => `Confrontiamo gli esperimenti 1 e ${e2}: cambia solo [${w}], che ${x}. ${f === 1 ? `v₀ non cambia (${v1})` : `v₀ passa da ${v1} a ${v2}: si moltiplica per ${f}`}. Allora ${x === S.or_x[2] ? 2 : 3}<sup>${o}</sup> = ${f}, quindi ${o} = <b>${r}</b>`,
  or_q3: (tab) => `Per A + B → prodotti si sono misurate queste velocità iniziali:<br>${tab}Trova l’ordine rispetto ad A (m), l’ordine rispetto a B (n) e la costante cinetica k (scrivi k senza unità).`,
  or_f: ["m (ordine di A)", "n (ordine di B)", "k"],
  or_u: ["mol·L⁻¹·s⁻¹", "s⁻¹", "L·mol⁻¹·s⁻¹", "L²·mol⁻²·s⁻¹", "L³·mol⁻³·s⁻¹"],
  or_s3: (m, n, g, v1, k, un) => { const pr = (a, b) => [pot(a, m), pot(b, n)].filter(x => x).join(" · ") || "1", kl = s => m && n ? `(${s})` : s;
    return `Equazione cinetica: v = k${m || n ? " · " + pr("[A]", "[B]") : ""}, di ordine totale ${m} + ${n} = ${g}. Con l’esperimento 1: k = ${m || n ? `v₀/${kl(pr("[A]", "[B]"))} = ${zp(v1)}/${kl(pr("0,1", "0,1"))}` : "v₀"} = <b>${k}</b> ${un} (con queste unità v risulta in mol·L⁻¹·s⁻¹)`; },
  or_q2: (k, a, m, b, n, A, Bc) => `L’equazione cinetica è v = ${k} · ${pot("[A]", m)}${n > 0 ? ` · ${pot("[B]", n)}` : ""}. Quale velocità (mol·L⁻¹·s⁻¹) si ha con [A] = ${A} mol/L e [B] = ${Bc} mol/L?`,
  or_s2: (k, A, m, Bc, n, r) => `v = ${k} · ${pot(A, m)}${n > 0 ? ` · ${pot(Bc, n)}` : ""} = <b>${r} mol·L⁻¹·s⁻¹</b>${n > 0 ? "" : " ([B] non compare nell’equazione: ordine 0)"}`,
  ar_q: (ea, t1, t2) => `Una reazione ha ${EA} = ${ea} kJ/mol. Per quanto si moltiplica k passando da ${t1} K a ${t2} K? (${R8})`,
  ar_s: (t1, t2, d, eaj, l, r) => (d = sig(d, 4), l = dez(l, 3), `${EA} in J/mol: ${eaj}. 1/T₁ − 1/T₂ = 1/${t1} − 1/${t2} = ${d} K⁻¹. ln(k₂/k₁) = (${eaj}/8,314) · ${zp(d)} = ${l}, quindi k₂/k₁ = e<sup>${l}</sup> = <b>${r}</b>`),
  kc_q: [(eq, c) => `${eq} è all’equilibrio con ${c}. Quanto vale ${KC}?`,
    (eq, kc, T, dn) => `Per ${eq}, ${KC} = ${kc} a ${T} K (Δn = ${dn}). Quanto vale ${KP}, con le pressioni in atm? (${R82})`,
    (k, n0) => `Per H₂ + I₂ ⇌ 2 HI, ${KC} = ${k}. Si introducono ${n0} mol di H₂ e ${n0} mol di I₂ in un recipiente da 1 L. Quale concentrazione (mol/L) di HI c’è all’equilibrio?`,
    (n0, V, K) => `Si ${conc(n0, "mette", "mettono")} ${n0} mol di PCl₅ in un recipiente da ${V} L e si riscalda: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), con ${KC} = ${K} a quella temperatura. Qual è il grado di dissociazione del PCl₅, in %?`,
    (two, P, a) => `A una certa temperatura e a ${P} atm di pressione totale, ${two ? `l’N₂O₄ è dissociato ${il(a + "%", { p: "a" })} (N₂O₄ ⇌ 2 NO₂)` : `il PCl₅ è dissociato ${il(a + "%", { p: "a" })} (PCl₅ ⇌ PCl₃ + Cl₂)`}. Quanto vale ${KP}, con le pressioni in atm?`],
  // 7,25 non può essere il risultato di nessuno di questi generatori (kc, ks, debil)
  kc_u: (t) => ` Il risultato è dell’ordine di ${dieci(t)}: scrivi solo il numero che sta davanti a · ${dieci(t)} (se ottieni 7,25 · ${dieci(t)}, scrivi 7,25).`,
  kc_h: (t) => `Solo il numero che sta davanti a · 10⁻${String(t).split("").map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("")}, con la virgola decimale. Esempio: 7,25`,
  kc_s: [(sub, r) => `${KC} = ${sub} = <b>${r}</b>`,
    (kc, T, rt, dn, v, r) => { const e = dn === "1" ? "" : `<sup>${dn}</sup>`; return `${KP} = ${KC} · (RT)<sup>Δn</sup> = ${kc} · (0,082 · ${T})${e} = ${kc} · ${rt}${e} = ${r ? `${sig(v, 3)}: scriviamo <b>${r}</b>` : `<b>${v}</b>`}`; },
    (n0, sq, x, r) => `Tabella (mol/L): inizio ${n0}; ${n0}; 0. Variazione −x; −x; +2x. Equilibrio ${n0} − x; ${n0} − x; 2x. ${KC} = (2x)²/(${n0} − x)²: i due membri sono quadrati, quindi 2x/(${n0} − x) = √${KC} = ${sq}. Moltiplichiamo in croce: 2x = ${sq} · ${n0} − ${sq}x, quindi x = ${sq} · ${n0}/(2 + ${sq}) = ${dez(x, 3)}; [HI] = 2x = <b>${r} mol/L</b>`,
    (n0, V, c0, K, disc, sq, d2, al, r) => { disc = sig(disc, 4); sq = sig(sq, 4); al = sig(al, 3); const k = c0 === "1" ? "" : c0; return `Concentrazione iniziale: c₀ = n₀/V = ${n0}/${V} = ${c0} mol/L. Tabella (mol/L), con x = c₀α: inizio ${c0}; 0; 0. Variazione −${k}α; +${k}α; +${k}α. Equilibrio ${k ? `${k}(1 − α)` : "1 − α"}; ${k}α; ${k}α. ${KC} = ${k ? `(${k}α)²/[${k}(1 − α)] = ` : ""}${k}α²/(1 − α) = ${K}. Moltiplichiamo in croce e portiamo tutto in un solo membro: ${k}α² + ${K}α − ${K} = 0. α = [−${K} + √(${K}² + 4 · ${c0} · ${K})]/(2 · ${c0}) = (−${K} + √${disc})/${d2} = (−${K} + ${sq})/${d2} = ${al} (la soluzione negativa non va bene): <b>${r}%</b>`; },
    (two, a, ra, pa, tot, xr, xp, P, pr, pp, r) => ([xr, xp, pr, pp] = [xr, xp, pr, pp].map(x => sig(x, 3)), `Partiamo da n₀ mol, con α = ${a}. All’equilibrio: ${two ? "N₂O₄" : "PCl₅"}, n₀(1 − α) = ${ra}n₀; ${two ? `NO₂, 2n₀α = ${pa}n₀` : `PCl₃ e Cl₂, n₀α = ${pa}n₀ ciascuno`}; in totale n₀(1 + α) = ${tot}n₀. Frazioni molari: ${ra}/${tot} = ${xr} e ${pa}/${tot} = ${xp}. Pressioni parziali (p = x · p<sub>totale</sub>, con p<sub>totale</sub> = ${P} atm): ${pr} atm e ${pp} atm. ` +
      (two ? `${KP} = p(NO₂)²/p(N₂O₄) = ${pp}²/${pr} = <b>${r}</b>` : `${KP} = p(PCl₃) · p(Cl₂)/p(PCl₅) = ${pp} · ${pp}/${pr} = <b>${r}</b>`))],
  ks_q: [(f, ks, t) => `Per ${f}, ${KPS} = ${ks}. Quanto vale la sua solubilità s? Il risultato è dell’ordine di ${dieci(t)} mol/L: scrivi solo il numero che sta davanti a · ${dieci(t)} (se ottieni s = 7,25 · ${dieci(t)} mol/L, scrivi 7,25).`,
    (f, ks, V1, r1, c1, V2, r2, c2) => `Si mescolano ${V1} mL di ${r1} ${c1} M con ${V2} mL di ${r2} ${c2} M. Precipita ${f} (${KPS} = ${ks})?`],
  ks_o: ["Sì, precipita", "No, non precipita"],
  ks_s: [(kind, ks, k4, r, t) => (kind === 2 ? `Sale di tipo AB: ${KPS} = s · s = s², quindi s = √(${ks})` : `Sale di tipo AB₂: ${KPS} = s · (2s)² = 4s³, quindi s = ∛(${KPS}/4) = ∛(${k4})`) + ` = ${dez(r, 2)} · ${dieci(t)} mol/L: scriviamo <b>${r}</b>`,
    (V1, V2, V, i1, c1, a, i2, c2, b, n, q, ks, ok) => ([a, b, q] = [a, b, q].map(x => sig(x, 2)), `Volume totale: ${V1} + ${V2} = ${V} mL. Dopo il mescolamento ogni soluzione è più diluita: [${i1}] = ${zp(c1)} · ${V1}/${V} = ${a} M; [${i2}] = ${zp(c2)} · ${V2}/${V} = ${b} M. Q = [${i1}] · [${i2}]${n === 2 ? "²" : ""} = ${zp(a)} · ${n === 2 ? `(${b})²` : zp(b)} = ${q}; ${ok ? `Q &gt; ${KPS} = ${ks}: <b>precipita</b>` : `Q &lt; ${KPS} = ${ks}: <b>non precipita</b>`}`)],
  ph_q: [(f, c) => `Che pH ha una soluzione di ${f} ${c} M?`, (va, ca, vb, cb) => `Si mescolano ${va} mL di HCl ${ca} M con ${vb} mL di NaOH ${cb} M. Che pH ha la miscela?`],
  ph_s: [(kind, f, z, c, x, p, r) => kind === "a" ? `Acido forte: ${OX} = ${c} M; pH = −log ${x} ${gl(x, r)} <b>${r}</b>`
      : `Base forte${z === 2 ? `: ogni unità di ${f} dà 2 OH⁻, quindi ${HY} = 2 · ${c} = ${x} M` : `: ${HY} = ${x} M`}; pOH = −log ${x} ${gl(x, p)} ${p}; pH = 14 − ${p} = <b>${r}</b>`,
    miscela("Neutralizzazione esatta")],
  db_q: [(f, ka, c) => `Che pH ha una soluzione ${c} M di ${f} (${KA} = ${ka})?`, (c, ph) => `Una soluzione ${c} M di un acido debole HA ha pH ${ph}. Qual è il suo grado di ionizzazione (o di dissociazione), in %?`,
    (c, kb) => `Che pH ha una soluzione ${c} M di ammoniaca (${KB} = ${kb})?`,
    (c, ph, t) => `Una soluzione ${c} M di un acido debole HA ha pH ${ph}. Quanto vale ${KA}? Il risultato è dell’ordine di ${dieci(t)}: scrivi solo il numero che sta davanti a · ${dieci(t)}.`],
  db_s: [(ka, c, xa, pc, ok, x, r) => (xa = sig(xa, 2), pc = sig(pc, 2), x = sig(x, 2), `${KA} = x²/(${c} − x). Approssimiamo: x ≈ √(${KA} · c) = √(${ka} · ${c}) = ${xa} M, circa ${quota(pc)} di c: ` +
      (ok ? `è meno del 5% e l’approssimazione va bene. ${OX} = ${xa} M` : `è più del 5% e l’approssimazione non va bene. Equazione di secondo grado: x² + ${ka} · x − ${ka} · ${c} = 0; la sua soluzione positiva è x = ${x} M = ${OX}`) + `; pH = −log${OX} ${gl(ok ? xa : x, r)} <b>${r}</b>`),
    (ph, x, c, r) => (x = sig(x, 3), `${OX} = 10<sup>−${ph}</sup> = ${x} M = x; α = x/c = ${zp(x)}/${c} = <b>${r}%</b>`),
    (c, x, p, r) => `Base debole: ${HY} = x ≈ √(${KB} · c) = √(1,8 · 10<sup>−5</sup> · ${c}) = ${sig(x, 3)} M; pOH ${gl(x, p)} ${p}; pH = 14 − ${p} = <b>${r}</b>`,
    (ph, x, c, cx, ka, r, t, pc) => ([x, cx, ka] = [x, cx, ka].map(y => sig(y, 3)), pc = sig(pc, 2), `È il problema inverso: ora conosciamo x. ${OX} = 10<sup>−${ph}</sup> = ${x} M = x. Con la tabella, [A⁻] = ${OX} = x e [HA] = c − x = ${c} − ${zp(x)} = ${cx} M. ${KA} = x²/(c − x) = (${x})²/${cx} = ${ka}: scriviamo <b>${r}</b> (l’acido è ionizzato per circa ${quota(pc)})`)],
  va_q: [(va, cb, vb, f, p) => `Per neutralizzare ${va} mL di una soluzione di ${f} ${conc(vb, "serve", "servono")} ${vb} mL di NaOH ${cb} M. Qual è la concentrazione (mol/L) dell’acido?`,
    (s) => `Una soluzione acquosa di ${s} è acida, neutra o basica?`, (pka, b, a) => `Una soluzione tampone ha p${KA} = ${pka}, [base] = ${b} M e [acido] = ${a} M. Che pH ha?`,
    (va, ca, cb, vb) => `Si ${conc(va, "titola", "titolano")} ${va} mL di HCl ${ca} M con NaOH ${cb} M. Che pH si ha dopo aver aggiunto ${vb} mL di NaOH?`,
    (m, c, v) => `Si ${conc(m, "scioglie", "sciolgono")} in acqua ${m} g di soda caustica commerciale (NaOH con impurezze) e si titola la soluzione con HCl ${c} M: ${conc(v, "serve", "servono")} ${v} mL. Qual è la purezza della soda caustica (percentuale in massa di NaOH, in %)? (M(NaOH) = 40,0 g/mol)`],
  va_o: ["Acida", "Neutra", "Basica"],
  va_s: [(f, p, cb, vb, nb, na, va, r) => `n(OH⁻) = c · V = ${cb} · ${vb} = ${nb} mol. ${p === 2 ? `Ogni ${f} cede 2 H⁺: n(${f}) = n(OH⁻)/2 = ${na} mol` : `Ogni ${f} cede 1 H⁺: n(${f}) = n(OH⁻) = ${na} mol`}; c = n/V = ${zp(na)}/${va} = <b>${r} mol/L</b>`,
    (k, why) => `<b>${S.va_o[k]}</b>: ${why}`,
    (pka, b, a, lg, r) => `pH = p${KA} + log([base]/[acido]) = ${pka} + log(${b}/${a}) ${b === a ? "=" : "≈"} ${pka} + ${par(lg)} = <b>${r}</b>`,
    miscela("È il punto di equivalenza"),
    (c, v, n, mm, m, r) => `n(HCl) = c · V = ${c} · ${v} = ${n} mol = n(NaOH) (reagiscono 1 a 1). m(NaOH) = n · M = ${zp(n)} · 40,0 = ${mm} g. Purezza = ${mm}/${m} · 100% = <b>${r}%</b>`],
  hi_sal: [["NaCl", 1, "sale di acido forte e base forte: non c’è idrolisi."], ["CH₃COONa (acetato di sodio)", 2, "lo ione acetato si idrolizza e dà OH⁻."], ["NH₄Cl", 0, "lo ione NH₄⁺ si idrolizza e dà H₃O⁺."],
    ["KNO₃", 1, "sale di acido forte e base forte."], ["Na₂CO₃", 2, "lo ione carbonato si idrolizza e dà OH⁻."], ["NaClO (candeggina)", 2, "lo ione ipoclorito si idrolizza e dà OH⁻."],
    ["NH₄NO₃", 0, "lo ione NH₄⁺ si idrolizza e dà H₃O⁺; lo ione NO₃⁻ viene da un acido forte."], ["KCN", 2, "lo ione CN⁻, base coniugata dell’acido debole HCN, si idrolizza e dà OH⁻."], ["NaF", 2, "lo ione F⁻, base coniugata dell’HF, si idrolizza e dà OH⁻."],
    ["K₂SO₄", 1, "sale di acido forte e base forte: né lo ione K⁺ né lo ione SO₄²⁻ si idrolizzano in modo apprezzabile."], ["CaCl₂", 1, "sale di acido forte e base forte."], ["NaHCO₃ (bicarbonato)", 2, "lo ione HCO₃⁻ si comporta da base e dà OH⁻ (pH ≈ 8,3)."]],
  hl_q: (s, c, par_, k, bas) => `Che pH ha una soluzione ${c} M di ${s}? (${bas ? KA : KB}(${par_}) = ${k}; ${KW} = ${dieci(14)})`,
  hl_s: (ion, esp, bas, par_, k, K, c, x, p, r) => (K = sig(K, 2), x = sig(x, 2), `Lo ione ${esp} non si idrolizza; lo ione ${ion} sì: è ${bas ? "una base" : "un acido"} debole. ${bas ? `${KB} = ${KW}/${KA}` : `${KA} = ${KW}/${KB}`} = ${dieci(14)}/(${k}) = ${K}. ` +
    `Risolviamo come per ${bas ? "una base" : "un acido"} debole: ${bas ? HY : OX} ≈ √(${K} · ${c}) = ${x} M; ` + (bas ? `pOH ${gl(x, p)} ${p}; pH = 14 − ${p} = <b>${r}</b> (basica)` : `pH ${gl(x, r)} <b>${r}</b> (acida)`)),
  rx_q: [(el, sp) => `Quale numero di ossidazione ha ${il(el)} in ${sp}? (Se è negativo, scrivi il segno meno; se è positivo, basta il numero.)`, (a, b) => `Nella semireazione ${a} → ${b}, quanti elettroni scambia ogni atomo dell’elemento che cambia numero di ossidazione?`,
    (sk, med, sp) => `Bilancia con il metodo ionico-elettronico, in ambiente ${med}: ${sk}. Nell’equazione ionica bilanciata, con i coefficienti interi più piccoli possibile, quale coefficiente ha ${sp}?`,
    (V, vd, vt, c, v) => `Si ${conc(V, "titola", "titolano")} ${V} mL di una soluzione di ${vd} con ${vt} ${c} M in ambiente acido e ${conc(v, "serve", "servono")} ${v} mL. Qual è la concentrazione (mol/L) di ${vd}?`],
  rx_s: [(sp, eq, r) => `In ${sp}, la somma dei numeri di ossidazione è uguale alla carica della specie (0): ${eq}, quindi x = <b>${segno(r)}</b>`,
    (a, b, el, o1, o2, r) => `Il numero di ossidazione di ${el} passa da ${segno(o1)} in ${a} a ${segno(o2)} in ${b}: ${o2 < o1 ? "diminuisce" : "aumenta"} di ${r}, quindi ogni atomo ${o2 < o1 ? "acquista" : "perde"} <b>${r} ${conc(r, "elettrone", "elettroni")}</b> (${o2 < o1 ? "si riduce" : "si ossida"})`,
    (red, ox, eq, sp, n) => `Riduzione: ${red}. Ossidazione: ${ox}. Sommiamo (gli elettroni si semplificano) e togliamo quello che si ripete nei due membri: ${eq}. Il coefficiente di ${sp} è <b>${n}</b>`,
    (eq, vt, vd, rt, c, v, nt, nd, V, r) => `Equazione bilanciata: ${eq}. n(${vt}) = c · V = ${c} · ${v} = ${nt} mol; con ogni mole di ${vt} reagiscono ${rt} mol di ${vd}: n(${vd}) = ${rt} · ${zp(nt)} = ${nd} mol; c = n/V = ${zp(nd)}/${V} = <b>${r} mol/L</b>`],
  // [schema, ambiente, semireazione di riduzione (con il fattore), di ossidazione (con il fattore), equazione bilanciata, [[specie, coefficiente], …]]
  rx_aj: [["MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺", "acido", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (per 1)", "Fe²⁺ → Fe³⁺ + e⁻ (per 5)", "MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O", [["H⁺", 8], ["Fe²⁺", 5], ["H₂O", 4]]],
    ["Cr₂O₇²⁻ + I⁻ → Cr³⁺ + I₂", "acido", "Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O (per 1)", "2 I⁻ → I₂ + 2 e⁻ (per 3)", "Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O", [["H₂O", 7], ["H⁺", 14], ["I⁻", 6], ["I₂", 3]]],
    ["Cu + NO₃⁻ → Cu²⁺ + NO", "acido", "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O (per 2)", "Cu → Cu²⁺ + 2 e⁻ (per 3)", "3 Cu + 2 NO₃⁻ + 8 H⁺ → 3 Cu²⁺ + 2 NO + 4 H₂O", [["H⁺", 8], ["H₂O", 4], ["Cu", 3]]],
    ["MnO₄⁻ + H₂O₂ → Mn²⁺ + O₂", "acido", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (per 2)", "H₂O₂ → O₂ + 2 H⁺ + 2 e⁻ (per 5)", "2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O (dai 16 H⁺ togliamo i 10 che si formano)", [["O₂", 5], ["H⁺", 6], ["H₂O", 8]]],
    ["MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ + CO₂", "acido", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (per 2)", "C₂O₄²⁻ → 2 CO₂ + 2 e⁻ (per 5)", "2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O", [["CO₂", 10], ["H⁺", 16], ["H₂O", 8]]],
    ["MnO₄⁻ + Cl⁻ → Mn²⁺ + Cl₂", "acido", "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (per 2)", "2 Cl⁻ → Cl₂ + 2 e⁻ (per 5)", "2 MnO₄⁻ + 10 Cl⁻ + 16 H⁺ → 2 Mn²⁺ + 5 Cl₂ + 8 H₂O", [["Cl₂", 5], ["Cl⁻", 10], ["H₂O", 8]]],
    ["Ag + NO₃⁻ → Ag⁺ + NO", "acido", "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O (per 1)", "Ag → Ag⁺ + e⁻ (per 3)", "3 Ag + NO₃⁻ + 4 H⁺ → 3 Ag⁺ + NO + 2 H₂O", [["H⁺", 4], ["Ag", 3], ["H₂O", 2]]],
    ["MnO₄⁻ + SO₃²⁻ → MnO₂ + SO₄²⁻", "basico", "MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 OH⁻ (per 2)", "SO₃²⁻ + 2 OH⁻ → SO₄²⁻ + H₂O + 2 e⁻ (per 3)", "2 MnO₄⁻ + 3 SO₃²⁻ + H₂O → 2 MnO₂ + 3 SO₄²⁻ + 2 OH⁻ (togliamo 3 H₂O e 6 OH⁻ da ogni membro)", [["OH⁻", 2], ["SO₃²⁻", 3], ["H₂O", 1]]],
    ["Cl₂ → Cl⁻ + ClO₃⁻ (dismutazione)", "basico", "Cl₂ + 2 e⁻ → 2 Cl⁻ (per 5)", "Cl₂ + 12 OH⁻ → 2 ClO₃⁻ + 6 H₂O + 10 e⁻ (per 1)", "6 Cl₂ + 12 OH⁻ → 10 Cl⁻ + 2 ClO₃⁻ + 6 H₂O; dividiamo per 2: 3 Cl₂ + 6 OH⁻ → 5 Cl⁻ + ClO₃⁻ + 3 H₂O", [["Cl⁻", 5], ["OH⁻", 6], ["Cl₂", 3]]]],
  pi_q: [(c, a) => `Calcola la f.e.m. standard (V) della pila formata dagli elettrodi ${c} e ${a} (il primo è il catodo).`,
    (m, ion) => `In condizioni standard, ${il(m)} reagisce spontaneamente con una soluzione che contiene ${ion}?`,
    (rx, n, e) => `La pila basata sulla reazione ${rx} ha E° = ${e} V e scambia ${n} mol di elettroni per mole di reazione. Quanto vale ΔG° (kJ)? (${FC})`,
    (c, ec, a, ea) => `In condizioni standard si costruisce una pila con gli elettrodi ${c} (E° = ${ec} V) e ${a} (E° = ${ea} V). Qual è la notazione (il diagramma) della pila?`],
  pi_n: (red, ox, n) => `. Semireazioni: al catodo, ${red}; all’anodo, ${ox}. Notazione della pila: ${n}`,
  pi_o: ["Sì", "No"],
  pi_s: [(c, ec, a, ea, r) => `Catodo (E° maggiore, riduzione): ${c}, ${ec} V. Anodo (ossidazione): ${a}, ${ea} V. E° = E°<sub>catodo</sub> − E°<sub>anodo</sub> = ${ec} − (${ea}) = <b>${r} V</b>`,
    (pc, ec, pa, ea, e, ok) => `In questa reazione al catodo si ridurrebbe ${pc.split("/")[0]} (${pc}, ${ec} V) e all’anodo si ossiderebbe ${pa.split("/")[1]} (${pa}, ${ea} V): E° = ${ec} − (${ea}) = ${e} V, ${ok ? "positivo" : "negativo"}: <b>${ok ? "sì" : "no"}</b>, la reazione ${ok ? "" : "non "}è spontanea`,
    (n, e, j, r) => `ΔG° = −n · F · E° = −${n} · 96.485 · ${e} = ${j} J = <b>${r} kJ</b> (dividiamo per 1000)`,
    (a, ea, c, ec, ox, red, n) => `La coppia con E° minore, ${a} (${ea} V), è l’anodo: lì avviene l’ossidazione (${ox}), e si scrive a sinistra. Quella con E° maggiore, ${c} (${ec} V), è il catodo: lì avviene la riduzione (${red}), e si scrive a destra. Una barra separa ogni metallo dal suo ione e la doppia barra (‖) è il ponte salino: <b>${n}</b>`],
  fa_q: [(m, z, I, t, fund, M) => `Quale massa (g) di ${m} si ${fund ? "ottiene per elettrolisi del suo sale fuso" : "deposita"} con una corrente di ${I} A per ${t} min, a partire da ioni con carica ${z}+? (M = ${M} g/mol; ${FC})`,
    (m, z, g, I, fund, M) => `Quanti minuti servono per ${fund ? "ottenere, per elettrolisi del suo sale fuso," : "depositare"} ${g} g di ${m} (ioni con carica ${z}+) con una corrente di ${I} A? (M = ${M} g/mol; ${FC})`, (n) => `Quale carica (C) serve per ottenere ${n} mol di H₂ per elettrolisi dell’acqua? (${FC})`,
    (h2, I, t) => `Nell’elettrolisi dell’acqua passa una corrente di ${I} A per ${t} min. Quale volume (L) di ${h2 ? "H₂ si raccoglie al catodo" : "O₂ si raccoglie all’anodo"}, misurato a 25 °C e 1 atm? (${FC}; ${R82})`,
    (i1, i2, g, m1, m2, M1, M2) => `Due celle elettrolitiche in serie contengono, una, ioni ${i1} e, l’altra, ioni ${i2}. Se nella prima si ${conc(g, "deposita", "depositano")} ${g} g di ${m1}, quanti grammi di ${m2} si depositano nella seconda? (M: ${m1}, ${M1} g/mol; ${m2}, ${M2} g/mol)`],
  fa_s: [(t, ts, I, Q, ne, z, nm, M, r) => ([ne, nm] = [ne, nm].map(x => sig(x, 3)), `t = ${t} min = ${ts} s. Q = I · t = ${I} · ${ts} = ${Q} C; n(e⁻) = Q/F = ${Q}/96.485 = ${ne} mol; ogni ione acquista ${z} e⁻: n(metallo) = ${zp(ne)}/${z} = ${nm} mol; m = n · M = ${zp(nm)} · ${M} = <b>${r} g</b>`),
    (g, M, nm, z, ne, Q, I, ts, r) => ([ne, nm] = [ne, nm].map(x => sig(x, 3)), `n(metallo) = m/M = ${g}/${M} = ${nm} mol; n(e⁻) = ${z} · ${zp(nm)} = ${ne} mol; Q = n(e⁻) · F = ${Q} C; t = Q/I = ${Q}/${I} = ${ts} s = <b>${r} min</b>`),
    (n, ne, r) => `Al catodo: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻, quindi servono 2 mol di e⁻ per ogni mole di H₂: n(e⁻) = 2 · ${n} = ${ne} mol; Q = n(e⁻) · F = ${ne} · 96.485 = <b>${r} C</b>`,
    (h2, t, ts, I, Q, ne, e, ng, r) => ([ne, ng] = [ne, ng].map(x => sig(x, 3)), `t = ${t} min = ${ts} s. Q = I · t = ${I} · ${ts} = ${Q} C; n(e⁻) = Q/F = ${Q}/96.485 = ${ne} mol. ${h2 ? "Al catodo: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻, 2 e⁻ per ogni H₂" : "All’anodo: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻, 4 e⁻ per ogni O₂"}: n = ${zp(ne)}/${e} = ${ng} mol. V = nRT/p = ${zp(ng)} · 0,082 · 298/1 = <b>${r} L</b>`),
    (g, M1, n1, z1, ne, z2, n2, M2, r) => ([n1, ne, n2] = [n1, ne, n2].map(x => sig(x, 3)), `Nelle due celle passa la stessa carica, cioè le stesse moli di elettroni. Prima cella: n = ${g}/${M1} = ${n1} mol; ogni ione acquista ${z1} e⁻: n(e⁻) = ${z1} · ${zp(n1)} = ${ne} mol. Seconda cella: ogni ione acquista ${z2} e⁻: n = ${zp(ne)}/${z2} = ${n2} mol; m = n · M = ${zp(n2)} · ${M2} = <b>${r} g</b>`)],
  // quim12.cuanticos: perché ogni serie è possibile o no (stesso ordine del codice)
  cu_why: ["l &lt; n e |m<sub>l</sub>| ≤ l: è un orbitale 2p.", "l deve essere minore di n.", "con l = 2, m<sub>l</sub> va da −2 a +2.", "è l’orbitale 5s.", "è un orbitale 3d.", "m<sub>s</sub> può valere solo +½ o −½.", "è un orbitale 4f."],
  pe_w: ["maggiore", "minore"],
  hi_m: ["CH₄", "C₂H₄ (etene)", "C₂H₂ (etino)", "CO₂", "N₂", "HCN", "H₂O", "CH₂O (metanale)", "C₃H₆ (propene)", "O₂"],
  en_f: ["metano", "propano", "etanolo", "butano", "glucosio"],
  he_gr: "C(grafite)", he_y: " e ", he_et: "etanolo",
  kc_y: [" e ", ", ", " e "], kc_sol: "(i solidi non compaiono)",
  db_f: ["acido acetico", "acido fluoridrico", "acido ipocloroso", "acido benzoico"],
  rx_ox: "(ossalato)", rx_per: "(è un perossido)",
  pi_hcl: "(acido cloridrico)", pi_dan: "(pila Daniell)",
  el: { Mn: "manganese", Cr: "cromo", S: "zolfo", N: "azoto", Cl: "cloro", O: "ossigeno", C: "carbonio", Fe: "ferro", Zn: "zinco", Cu: "rame", Ag: "argento", Mg: "magnesio", Pb: "piombo",
    Ni: "nichel", Au: "oro", Al: "alluminio" },
});
// ── Ultimo ritocco dell’esercizio intero (gen/quim12.js chiama S.quim12.post dopo gli arrotondamenti) ──
const UNIT = /(\d(?:<\/b>)?) (?=(?:atm|eV|nm|V|A|D|M|C(?![(–=≡]))(?![\p{L}\d]))/gu;
const UNIT10 = /(<\/sup>) (?=(?:mol|mmol|kJ|J|C|K|L|M|m|s|g)(?![\p{L}\d(–=≡]))/gu;                 // 1,34 · 10⁻³ M, 2,06 · 10⁶ m⁻¹
const PER = /(?<=[\d)½²³\]]|<\/sup>)·(?=[\d(√[])/g;                              // 2·(−285,8) dal codice → 2 · (−285,8)
const fx = s => IT.tidy(s.replace(PER, " · ")).replace(UNIT, "$1\u00a0").replace(UNIT10, "$1\u00a0");
const PED = "₀₁₂₃₄₅₆₇₈₉", inBasso = s => s.replace(/\d/g, c => PED[c]), piano = s => s.replace(/<[^>]*>/g, "").replace(/[₀-₉]/g, c => PED.indexOf(c));
// altri modi di scrivere l’unità della soluzione, oltre a quelli che il motore riconosce da solo
const SAME = { "mol/L": ["M", "mol·L⁻¹", "molare"], L: ["dm³", "dm3", "dm^3"], "kJ/mol": ["kJ·mol⁻¹"], "mol·L⁻¹·s⁻¹": ["mol/(L·s)", "M/s", "mol/L/s"], C: ["coulomb"] };
// unità con la sostanza: «2,1 g di rame», «6 L di H2»; «3 elettroni»
const alias = it => {
  if (it.kind === "int") return /elettroni/.test(it.q) ? ["elettrone", "elettroni", ...(/spaiati/.test(it.q) ? ["elettrone spaiato", "elettroni spaiati"] : /di valenza/.test(it.q) ? ["elettrone di valenza", "elettroni di valenza"] : [])] : [];
  if (it.kind !== "num") return [];
  const b = [...String(it.sol).matchAll(/<b>[^<]*\d ?([^<\d]*)<\/b>/g)].pop(), u = [...(SAME[b && b[1] ? b[1].trim() : ""] || [])];
  const st = /(?:Quale massa \((g)\)|Quale volume \((L)\)|quanti (grammi)) di ([^\s,?(]+)/.exec(it.q);
  if (st) { const e = st[2] ? ["L", "litri"] : ["g", "grammi"], x = piano(st[4]); for (const a of e) for (const z of new Set([x, inBasso(x)])) u.push(`${a} ${z}`, `${a} di ${z}`); }
  return u;
};
S.post = it => {
  const more = alias(it);
  if (more.length) it.unit = [].concat(it.unit || [], more);
  if (it.kind === "num") {
    // fin scrive 14 − 3,02 = 10,98 come «≈ 11,0»: nelle lezioni il pH ha due cifre decimali
    if (/pH = 14 − [\d,]+ [=≈] <b>/.test(it.sol)) {
      const ph = it.ans.toFixed(2).replace(".", ",");
      it.sol = it.sol.replace(/(pH = 14 − [\d,]+) [=≈] <b>[\d,]+<\/b>/, `$1 = <b>${ph}</b>`); it.ansHtml = ph;
    }
    // la risposta si mostra come nella soluzione: +1,10
    const b = [...String(it.sol).matchAll(/<b>([^<]*\d)[^<\d]*<\/b>/g)].pop();
    if (b && it.ansHtml == null) { const v = window.WA.parseNum(b[1]); if (v !== null && Math.abs(v - it.ans) < 1e-9) it.ansHtml = b[1]; }
  }
  if (typeof it.sol === "string") it.sol = it.sol.replace("− (0,00)", "− 0,00").replace(/(= |[^\d,])1n₀/g, "$1n₀");
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  // la risposta mostrata vale sempre
  if (it.kind === "num" && it.tol != null) {
    const v = window.WA.parseNum(window.WA.answerHtml(it).replace(/<[^>]+>/g, "")), d = Math.abs(v - it.ans);
    if (v !== null && d > it.tol) it.tol = d + 1e-9;
  }
  return it;
};
})();
