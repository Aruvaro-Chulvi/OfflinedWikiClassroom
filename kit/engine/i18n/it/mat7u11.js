/* WikiAula — testi di gen/mat7u11.js (Matematica, 2ª media · Unità 11: funzioni e grafici), in italiano.
   Coordinate con il punto e virgola: P = (3; −2). Il generatore scrive «(3, −2)»: lo cambia pv().
   Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { and } = IT;
const S = G.m7 = G.m7 || {};
const pv = s => String(s).replace(/, /g, "; ");
const TEMP = "Il grafico mostra la temperatura di una giornata.";
const LEO = "Questo grafico mostra a che distanza da casa si trova Leo durante una passeggiata.";
Object.assign(S, {
  // m7.fn.coordenadas, m7.fn.cuadrante
  fn_coord_q: "Quali sono le coordinate del punto P?",
  fn_coord_f: ["x", "y"],
  fn_coord_s: (x, y) => `Prima l’ascissa (in orizzontale) e poi l’ordinata (in verticale): P = <b>(${x}; ${y})</b>.`,
  fn_cuad_q: p => `Dove si trova il punto <b>${pv(p)}</b>?`,
  fn_cuads: ["Primo quadrante", "Secondo quadrante", "Terzo quadrante", "Quarto quadrante", "Su un asse"],
  fn_cuad_s: (x, y, k) => k === 4 ? `Una delle sue coordinate è 0: è <b>su un asse</b> (${x === 0 ? "quello delle ordinate, verticale" : "quello delle ascisse, orizzontale"}).`
    : `L’ascissa è ${x > 0 ? "positiva (a destra)" : "negativa (a sinistra)"} e l’ordinata è ${y > 0 ? "positiva (in alto)" : "negativa (in basso)"}: segni ${["(+; +)", "(−; +)", "(−; −)", "(+; −)"][k]}, <b>${["primo", "secondo", "terzo", "quarto"][k]} quadrante</b>.`,
  // m7.fn.imagen, tabla, formula, grafica
  fn_img_q: (f, k) => `Data la funzione <b>y = ${f}</b>, calcola il valore di y quando <b>x = ${k}</b>.`,
  fn_img_s: (e, r) => `Sostituisco x nella formula: y = ${e} = <b>${r}</b>.`,
  fn_tabla_q: (f, tbl) => `Completa la tabella di valori della funzione <b>y = ${f}</b>:${tbl}`,
  fn_form_q: tbl => `Quale formula corrisponde a questa tabella di valori?${tbl}`,
  fn_form_s: (f, a, b, ax, y2) => `Ogni volta che x aumenta di 1, y ${a.startsWith("−") ? "diminuisce di " + a.slice(1) : "aumenta di " + a}: nella formula c’è ${ax}. Quando x = 0, y = ${b}: ${b === "0" ? "non si addiziona né si sottrae niente" : b.startsWith("−") ? "si sottrae " + b.slice(1) : "si addiziona " + b}. Formula: <b>y = ${f}</b>. Controllo con x = 2: ${a} · 2${b === "0" ? "" : b.startsWith("−") ? " − " + b.slice(1) : " + " + b} = ${y2} ✓`,
  fn_graf_q: k => `Osserva il grafico: quanto vale y quando <b>x = ${k}</b>?`,
  fn_graf_s: (k, v, r) => v === 0 ? `Per x = ${k} la retta taglia proprio l’asse orizzontale: <b>y = 0</b>.` : `Da x = ${k} ${v > 0 ? "salgo" : "scendo"} fino alla retta e leggo il valore sull’asse verticale: <b>y = ${r}</b>.`,
  // m7.fn.esfuncion. [relazione, è una funzione?, perché]
  fn_es: [
    ["A ogni persona si associa la sua età.", true, "se conosco la persona, la sua età è una sola (nessuno ha due età nello stesso momento)"],
    ["A ogni numero si associa il suo doppio.", true, "ogni numero ha un solo doppio: al 7 corrisponde il 14"],
    ["A ogni giorno dell’anno si associa la temperatura massima.", true, "ogni giorno ha una sola temperatura massima"],
    ["A ogni numero si associa il suo quadrato.", true, "ogni numero ha un solo quadrato: al −3 corrisponde il 9 (anche al 3 corrisponde il 9, ma questo non importa)"],
    ["A ogni alunno si associa il suo voto nell’ultima verifica di matematica.", true, "ogni alunno ha preso un solo voto in quella verifica"],
    ["A ogni numero si associa il suo successivo.", true, "ogni numero ha un solo successivo: all’8 corrisponde il 9"],
    ["A ogni alunno della classe si associa la sua data di nascita.", true, "ogni alunno è nato in una sola data"],
    ["A ogni numero positivo si associano i numeri che, elevati al quadrato, danno quel numero (per esempio, al 9 si associano 3 e −3).", false, "al 9 corrispondono due numeri, 3 e −3"],
    ["A ogni età si associano le persone che hanno quell’età.", false, "all’età di 12 anni corrispondono molte persone"],
    ["A ogni lettera si associano le parole che cominciano con quella lettera.", false, "alla lettera «m» corrispondono molte parole (mela, mano, musica…)"],
    ["A ogni numero naturale si associano i suoi divisori.", false, "al 6 corrispondono più divisori: 1, 2, 3 e 6"],
    ["A ogni madre si associano i suoi figli.", false, "una madre può avere più figli"],
  ],
  fn_es_q: s => `Questa relazione è una funzione? (Suggerimento: se conosci il primo dato, sai esattamente qual è il secondo?)<br><i>${s}</i>`,
  fn_es_s: (ok, why) => (ok ? `Sì: ${why}. A ogni valore corrisponde <b>un solo</b> valore, quindi <b>è una funzione</b>.`
    : `No: ${why}. In una funzione ogni valore ha <b>una sola</b> immagine, quindi <b>non è una funzione</b>.`),
  // m7.fn.describir: la temperatura di una giornata
  fn_temp_ejes: ["ora", "°C"],
  fn_temp: {
    q: [
      `${TEMP} A che ora c’è stata la temperatura massima? (Scrivi solo il numero dell’ora.)`,
      `${TEMP} Qual è stata la temperatura minima, in °C?`,
      `${TEMP} Da che ora a che ora è stata crescente?`,
      `${TEMP} Di quanti gradi è salita dal minimo al massimo?`,
      h => `${TEMP} Che temperatura c’era alle ${h}, in °C?`,
    ],
    f: ["Dalle", "Alle"],
    s: [
      (h, M) => `Il massimo è il punto più alto del grafico: ${M} °C. Da lì scendo fino all’asse orizzontale: alle <b>${h}</b>. (Attenzione: l’ora è il valore di x; la temperatura, quello di y.)`,
      (h, m) => `Il minimo è il punto più basso del grafico, alle ${h}. Da lì mi sposto in orizzontale fino all’asse verticale: <b>${m}</b> °C.`,
      (a, b, m, M) => `La temperatura è crescente dove la linea sale, leggendola da sinistra a destra: dal minimo (${m} °C alle ${a}) al massimo (${M} °C alle ${b}). Dalle <b>${a}</b> alle <b>${b}</b>.`,
      (M, mt, m, r) => `Massimo: ${M} °C. Minimo: ${mt} °C. Variazione: ${M} − ${m < 0 ? "(" + mt + ")" : mt}${m < 0 ? ` = ${M} + ${-m}` : ""} = <b>${r}</b> gradi.`,
      (h, t) => `Cerco le ore ${h} sull’asse orizzontale e mi sposto in verticale fino al grafico: <b>${t}</b> °C.`,
    ],
  },
  // m7.fn.pertenece
  fn_pert: {
    q: (x, y, f) => `Il punto <b>(${x}; ${y})</b> appartiene al grafico di <b>y = ${f}</b>?`,
    s: (x, e, y0, y, yes) => `Calcolo la y che corrisponde a x = ${x}: y = ${e} = ${y0}. ` + (yes ? "È uguale all’ordinata del punto: <b>sì</b>, appartiene al grafico." : `Non è ${y}: <b>no</b>, il punto non appartiene al grafico.`),
    unir_q: t => `Nel grafico di questa situazione, i punti si uniscono con una linea o si lasciano isolati?<br><i>${t}</i>`,
    unir_opts: ["Si uniscono con una linea", "Si lasciano isolati"],
    // [situazione, continua?, perché]
    sit: [
      ["Il numero di biglietti del cinema che compri e quanto paghi.", false, "si comprano solo biglietti interi (1, 2, 3…): non esistono «2 biglietti e mezzo»"],
      ["I litri d’acqua di un serbatoio che si riempie, minuto per minuto.", true, "l’acqua entra senza fermarsi: anche tra il minuto 2 e il minuto 3 c’è acqua, in qualsiasi istante"],
      ["Il numero di alunni di ogni classe e i banchi che servono.", false, "gli alunni e i banchi si contano con i numeri interi"],
      ["La temperatura di una stanza durante la giornata.", true, "la temperatura cambia senza salti ed esiste in qualsiasi momento, anche alle 10 e un quarto"],
      ["I chili di frutta sfusa che compri e quanto paghi.", true, "se ne possono comprare 1,5 kg o 2,3 kg: ogni quantità intermedia ha il suo prezzo"],
      ["Il numero di penne che compri e quanto paghi.", false, "non si vendono pezzi di penna"],
      ["L’altezza di una pianta durante un mese.", true, "la pianta cresce a poco a poco, senza salti: a ogni istante corrisponde un’altezza"],
      ["Il numero di fratelli e sorelle e il numero di regali che si comprano a Natale.", false, "i fratelli, le sorelle e i regali si contano con i numeri interi"],
      ["La distanza percorsa da un treno durante un viaggio.", true, "il treno passa per tutte le distanze intermedie, in qualsiasi istante"],
    ],
    unir_s: (cont, why) => cont ? `Si uniscono: ${why}. La grandezza cambia senza salti, quindi i punti <b>si uniscono con una linea</b>.` : `Restano isolati: ${why}. Tra un punto e il seguente non ci sono valori che abbiano senso, quindi i punti <b>si lasciano isolati</b>.`,
  },
  // m7.fn.interpretar
  fn_int_q: [
    t => `${LEO} Per quanti minuti è rimasto fermo in tutto?`,
    t => `${LEO} Qual è stata la sua distanza massima da casa, in metri?`,
    t => `${LEO} A quanti metri da casa era al minuto ${t}?`,
  ],
  fn_int_s: [
    (p, st) => st.length ? `I tratti orizzontali sono i momenti in cui la distanza non cambia: Leo è fermo. ${st.length === 1 ? "Ce n’è uno" : `Ce ne sono ${st.length}`}: ${and(st.map(([a, b]) => `dal minuto ${a} al minuto ${b} (${b - a} min)`))}. In tutto, <b>${p}</b> minuti.`
      : "Non c’è nessun tratto orizzontale: Leo non si è mai fermato (<b>0</b> minuti).",
    m => `Il punto più alto del grafico indica la distanza massima: <b>${m}</b> m.`,
    (t, d) => `Dal minuto ${t} salgo fino al grafico: <b>${d}</b> m.`,
  ],
  fn_ejes: ["minuti", "metri"],
});
IT.wrap(S);
})();
