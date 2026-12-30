/* WikiAula — testi di gen/mat7u9.js (Matematica, 2ª media · Unità 9: poligoni e triangoli), in italiano.
   Classificazione inclusiva, come nella lezione: il quadrato è rettangolo e rombo, l’equilatero è isoscele e ogni
   parallelogramma è un trapezio. Per questo l’opzione è «Trapezio che non è un parallelogramma».
   Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m7 = G.m7 || {};
const art = p => /^[aeiou]/i.test(p) ? "l’" : "il ";
Object.assign(S, {
  // m7.po.diagonales, m7.po.lados
  po_names: { 3: "triangolo", 4: "quadrilatero", 5: "pentagono", 6: "esagono", 7: "ettagono", 8: "ottagono", 9: "ennagono", 10: "decagono", 11: "undecagono", 12: "dodecagono" },
  po_diag_q: (n, name) => `Quante diagonali ha un ${name} (${n} lati)?`,
  po_diag_s: (n, r) => `Da ogni vertice partono n − 3 diagonali, e ogni diagonale si conta due volte: ${n} · (${n} − 3) : 2 = <b>${r}</b>.`,
  po_lados_q: name => `Quanti lati ha un <b>${name}</b>?`,
  po_lados_s: (name, n) => `Un ${name} ha <b>${n}</b> lati (e ${n} vertici e ${n} angoli).`,
  // m7.tr.lados: si chiede il nome più preciso, perché un equilatero è anche isoscele
  tr_lados_q: (a, b, c) => `I lati di un triangolo misurano ${a} cm, ${b} cm e ${c} cm. Qual è il suo nome più preciso in base ai lati?`,
  tr_lados: ["Equilatero", "Isoscele", "Scaleno"],
  tr_lados_s: ["Ha i tre lati uguali: è <b>equilatero</b> (è anche isoscele, ma equilatero è il nome più preciso).", "Ha due lati uguali e uno diverso: è <b>isoscele</b>.", "Ha i tre lati tutti diversi: è <b>scaleno</b>."],
  tr_ang_q: (a, b, c) => `Gli angoli di un triangolo misurano ${a}°, ${b}° e ${c}°. Che tipo di triangolo è in base agli angoli?`,
  tr_ang: ["Acutangolo", "Rettangolo", "Ottusangolo"],
  tr_ang_s: ["I tre angoli sono acuti: è <b>acutangolo</b>.", "Ha un angolo retto (90°): è <b>rettangolo</b>.", "Ha un angolo ottuso (più di 90°): è <b>ottusangolo</b>."],
  tr_des_q: (a, b, c) => `Si può costruire un triangolo con tre segmenti di ${a} cm, ${b} cm e ${c} cm?`,
  tr_des_s: (big, sum, ok) => `Ogni lato deve essere minore della somma degli altri due. Il lato maggiore misura ${big} cm e la somma degli altri due è ${sum} cm: ${ok ? "<b>sì</b>, si può costruire." : "<b>no</b>, non si può costruire (non si chiude)."}`,
  // m7.tr.notables
  tr_not: [
    ["Quale punto è il centro della circonferenza che passa per i tre vertici di un triangolo?", 0],
    ["In quale punto si incontrano i tre assi di un triangolo?", 0],
    ["Quale punto è il centro della circonferenza inscritta (che tocca i tre lati)?", 1],
    ["In quale punto si incontrano le tre bisettrici di un triangolo?", 1],
    ["In quale punto si incontrano le tre mediane di un triangolo?", 2],
    ["Quale punto è il centro di gravità (di equilibrio) di un triangolo?", 2],
    ["In quale punto si incontrano le tre altezze di un triangolo?", 3],
  ],
  tr_not_opts: ["Circocentro", "Incentro", "Baricentro", "Ortocentro"],
  tr_not2: {
    sit_q: [
      R => `Si vuole mettere ${R.pick(["un pozzo", "un’antenna", "un serbatoio d’acqua", "un lampione", "un ambulatorio"])} alla stessa distanza da tre ${R.pick(["paesi", "case", "panchine di un parco", "scuole"])} che non si trovano sulla stessa retta. Quale punto del triangolo che formano bisogna cercare?`,
      R => `Si vuole mettere ${R.pick(["una fontana rotonda", "un irrigatore che bagni un cerchio", "un tavolo rotondo", "un’aiuola rotonda"])}, della massima grandezza possibile, che tocchi i tre lati di ${R.pick(["un giardino", "una piazza", "un cortile", "un terreno"])} a forma di triangolo. In quale punto va il centro?`,
      R => `In quale punto bisogna ${R.pick(["infilare lo stuzzicadenti di una trottola", "appoggiare sulla punta di una matita una lastra", "appendere a un filo un cartello"])} a forma di triangolo perché resti in equilibrio?`,
    ],
    sit_s: [
      "Un punto alla stessa distanza da tre punti (i vertici) si trova sui tre assi: è il <b>circocentro</b>. Basta tracciare due assi e cercare dove si incontrano.",
      "Il cerchio più grande che tocca i tre lati è quello della circonferenza inscritta, e il suo centro è alla stessa distanza dai tre lati: si trova sulle bisettrici. È l’<b>incentro</b>.",
      "Il punto di equilibrio di un triangolo è il suo centro di gravità, dove si incontrano le mediane: il <b>baricentro</b>.",
    ],
    rectas: ["Gli assi", "Le bisettrici", "Le mediane", "Le altezze"],
    rectas_q: p => `Quali rette del triangolo bisogna tracciare per trovare ${art(p)}<b>${p.toLowerCase()}</b>?`,
    tipos: ["acutangolo", "rettangolo", "ottusangolo"],
    donde: ["Dentro il triangolo", "Proprio su un lato o in un vertice", "Fuori dal triangolo"],
    donde_q: (t, p) => `In un triangolo <b>${t}</b>, dove si trova ${art(p)}<b>${p}</b>?`,
    donde_s: (t, p) => p === 1 || p === 2
      ? `${p === 1 ? "L’incentro" : "Il baricentro"} è <b>sempre dentro</b> il triangolo, qualunque sia la sua forma.`
      : t === 0 ? "In un triangolo acutangolo i quattro punti notevoli sono tutti <b>dentro</b>."
      : t === 1 ? (p === 0 ? "In un triangolo rettangolo il circocentro è <b>proprio su un lato</b>: nel punto medio dell’ipotenusa." : "In un triangolo rettangolo i due cateti sono anche altezze, e si incontrano nel vertice dell’angolo retto: l’ortocentro è <b>in un vertice</b>.")
      : (p === 0 ? "In un triangolo ottusangolo il circocentro è <b>fuori</b>, dall’altra parte del lato più lungo." : "In un triangolo ottusangolo due altezze cadono sul prolungamento dei lati: le tre altezze, prolungate, si incontrano <b>fuori</b> dal triangolo."),
    hip_q: h => `L’ipotenusa di un triangolo rettangolo misura ${h} cm. Quanti centimetri misura il raggio della sua circonferenza circoscritta?`,
    hip_s: (h, r) => `In un triangolo rettangolo il circocentro è nel punto medio dell’ipotenusa, e la circonferenza passa per i suoi due estremi: il raggio è la metà dell’ipotenusa. ${h} : 2 = <b>${r}</b> cm.`,
    bar_q: m => `Una mediana di un triangolo misura ${m} cm. Quanti centimetri ci sono dal vertice al baricentro?`,
    bar_s: (m, p, r) => `Il baricentro divide la mediana in due parti, e quella che arriva al vertice è il doppio dell’altra: la mediana è formata da 3 parti uguali, ${m} : 3 = ${p} cm ciascuna. Dal vertice al baricentro ce ne sono 2: 2 · ${p} = <b>${r}</b> cm.`,
  },
  tr_not_s: [
    "Gli assi si incontrano nel <b>circocentro</b>, che è alla stessa distanza dai tre vertici.",
    "Le bisettrici si incontrano nell’<b>incentro</b>, che è alla stessa distanza dai tre lati.",
    "Le mediane si incontrano nel <b>baricentro</b>, il centro di gravità del triangolo.",
    "Le altezze si incontrano nell’<b>ortocentro</b>, che è fuori dal triangolo se il triangolo è ottusangolo.",
  ],
  // m7.cu.tipo. [proprietà, nomi giusti (indici di cu_opts), ragionamento della lezione]
  cu_props: [
    ["Ha i quattro lati uguali e i quattro angoli retti.", [0, 1, 2], "Due coppie di lati paralleli → parallelogramma. Quattro angoli retti → è un rettangolo. Quattro lati uguali → è un rombo. Le due cose insieme → è un quadrato"],
    ["Ha i lati opposti uguali e paralleli e i quattro angoli retti, ma i quattro lati non sono tutti uguali.", [1], "Due coppie di lati paralleli → parallelogramma. Quattro angoli retti → rettangolo. Poiché non ha i quattro lati uguali, non è né un quadrato né un rombo"],
    ["Ha i quattro lati uguali, ma i suoi angoli non sono retti.", [2], "Quattro lati uguali → rombo. Poiché non ha angoli retti, non è né un quadrato né un rettangolo"],
    ["Ha i lati opposti paralleli e uguali, ma gli angoli non sono retti e i quattro lati non sono tutti uguali.", [3], "Due coppie di lati paralleli → parallelogramma. Né angoli retti né quattro lati uguali → parallelogramma qualunque"],
    ["Ha una sola coppia di lati paralleli.", [4], "Almeno una coppia di lati paralleli → trapezio. La coppia è una sola → non è un parallelogramma"],
    ["Non ha nessuna coppia di lati paralleli.", [5], "Nessuna coppia di lati paralleli → quadrilatero qualunque"],
  ],
  cu_q: p => `Quali di questi nomi vanno bene per questo quadrilatero? Segna tutti quelli giusti.<br><i>${p}</i>`,
  cu_opts: ["Quadrato", "Rettangolo", "Rombo", "Parallelogramma qualunque", "Trapezio che non è un parallelogramma", "Quadrilatero qualunque"],
  cu_s: (why, names) => `${why}. ${names.length > 1 ? `Vanno bene <b>${names.slice(0, -1).join("</b>, <b>")}</b> e <b>${names[names.length - 1]}</b> (il nome più preciso è «${names[0]}»).` : `È un <b>${names[0]}</b>.`}`,
  cu_ang_q: a => `Un angolo di un parallelogramma misura <b>${a}°</b>. Quanto misura l’angolo vicino, adiacente allo stesso lato, in gradi?`,
  cu_ang_s: (a, r) => `In un parallelogramma due angoli vicini, adiacenti allo stesso lato, sono supplementari: 180° − ${a}° = <b>${r}°</b> (e gli angoli opposti sono uguali).`,
  // m7.ci.radio, m7.ci.posicion
  ci_rd_q: (r, toD) => toD ? `Il raggio di una circonferenza misura ${r} cm. Quanto misura il diametro, in cm?` : `Il diametro di una circonferenza misura ${r} cm. Quanto misura il raggio, in cm?`,
  ci_rd_s: (v, r, toD) => toD ? `Il diametro è il doppio del raggio: 2 · ${v} = <b>${r}</b> cm.` : `Il raggio è la metà del diametro: ${v} : 2 = <b>${r}</b> cm.`,
  ci_pos_q: (r, d) => `Il raggio di una circonferenza misura ${r} cm. Un punto si trova a ${d} cm dal centro. Dov’è il punto?`,
  ci_pos: ["Dentro il cerchio", "Sulla circonferenza", "Fuori dal cerchio"],
  ci_pos_s: (r, d, k) => `Confronto la distanza dal centro (${d} cm) con il raggio (${r} cm): ${["è minore, quindi il punto è <b>dentro il cerchio</b>", "è uguale, quindi il punto è <b>sulla circonferenza</b>", "è maggiore, quindi il punto è <b>fuori dal cerchio</b>"][k]}.`,
  ci_rec_q: (r, d) => `Una retta si trova a ${d} cm dal centro di una circonferenza con il raggio di ${r} cm. Com’è la retta rispetto alla circonferenza?`,
  ci_rec: ["Secante (la taglia in due punti)", "Tangente (la tocca in un punto)", "Esterna (non la tocca)"],
  ci_rec_s: (r, d, k) => `Se la distanza dal centro è minore del raggio, la retta è secante; se è uguale, tangente; se è maggiore, esterna. Qui ${d} ${["&lt;", "=", "&gt;"][k]} ${r}: è <b>${["secante", "tangente", "esterna"][k]}</b>.`,
});
IT.wrap(S);
})();
