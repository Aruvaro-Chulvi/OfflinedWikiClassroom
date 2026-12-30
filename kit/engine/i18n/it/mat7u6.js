/* WikiAula — testi di gen/mat7u6.js (Matematica, 2ª media · Unità 6: proporzionalità e percentuali), in italiano.
   Le chiavi nuove vanno prima di IT.wrap(S). Percentuali con l’articolo: il 30%, l’8%, l’80%, del 22% (pct). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, cap } = IT;
const S = G.m7 = G.m7 || {};
const pct = (p, prep) => il(`${p}%`, { p: prep });
Object.assign(S, {
  // m7.pr.razon, cuarto, esprop
  pr_razon_q: (a, A, b, B, L) => `${L} ci sono ${a} ${A} e ${b} ${B}. Qual è il rapporto tra ${A} e ${B}? (Scrivilo come frazione ridotta ai minimi termini.)`,
  pr_razon_s: (a, b, r, irred) => irred ? `Rapporto = ${a} : ${b} = <b>${r}</b> (è già ridotto ai minimi termini).` : `Rapporto = ${a} : ${b} = ${a}/${b} = <b>${r}</b>.`,
  pr_pares: [["ragazze", "ragazzi", "In una classe"], ["gatti", "cani", "In un rifugio per animali"], ["libri", "riviste", "Su uno scaffale"], ["mele", "pere", "In un cesto di frutta"], ["magliette rosse", "magliette blu", "In un cassetto"]],
  pr_cuarto_q: e => `Trova il termine sconosciuto della proporzione: <b>${e}</b>`,
  pr_cuarto_s: (cross, r) => `In una proporzione i prodotti in croce sono uguali: ${cross} = <b>${r}</b>.`,
  pr_esprop_q: (a, b) => `<b>${a}</b> e <b>${b}</b> formano una proporzione?`,
  pr_esprop_s: (p1, p2, ok) => `Prodotti in croce: ${p1} e ${p2}. ${ok ? "Sono uguali: <b>sì</b>, formano una proporzione." : "Sono diversi: <b>no</b>, non formano una proporzione."}`,
  // m7.pr.directa. Dati verosimili: a e b = valori della prima grandezza ([min, max]),
  // unit = quello che corrisponde a un’unità (si sceglie dall’elenco), eur = importo in euro
  pr_dir: [
    { q: (a, A, b) => `${a} kg di arance costano ${A} €. Quanti euro costano ${b} kg?`, u: "€", a: [2, 6], b: [2, 10], unit: [0.9, 1.2, 1.5, 1.8, 2, 2.5], eur: true, per: "€ al chilo", d: "chili" },
    { q: (a, A, b) => `Un’auto percorre ${A} km con ${a} litri di benzina. Quanti chilometri percorre con ${b} litri?`, u: "km", a: [5, 40], b: [5, 50], unit: [12, 14, 15, 16, 18, 20], per: "km al litro", d: "litri" },
    { q: (a, A, b) => `Per ${a} persone servono ${A} g di riso. Quanti grammi servono per ${b} persone?`, u: "g", a: [2, 8], b: [2, 12], unit: [60, 70, 75, 80, 90, 100], per: "g a persona", d: "persone" },
    { q: (a, A, b) => `Una stampante stampa ${A} pagine in ${a} minuti. Quante pagine stampa in ${b} minuti?`, u: "pagine", a: [2, 8], b: [2, 15], unit: [10, 12, 15, 20, 24, 30], per: "pagine al minuto", d: "minuti" },
    { q: (a, A, b) => `${a} quaderni uguali costano ${A} €. Quanti euro costano ${b} quaderni?`, u: "€", a: [2, 6], b: [3, 12], unit: [1.2, 1.5, 1.8, 2, 2.5, 3], eur: true, per: "€ per ogni quaderno", d: "quaderni" },
    { q: (a, A, b) => `Da un rubinetto escono ${A} litri d’acqua in ${a} minuti. Quanti litri escono in ${b} minuti?`, u: "L", a: [2, 6], b: [3, 20], unit: [6, 8, 10, 12, 15], per: "L al minuto", d: "minuti" },
    { q: (a, A, b) => `Per ${a} ore di lavoro Marta guadagna ${A} €. Quanti euro guadagna per ${b} ore?`, u: "€", a: [2, 8], b: [3, 40], unit: [9, 10, 12, 15, 18, 20], eur: true, per: "€ all’ora", d: "ore" },
  ],
  pr_dir_s: (a, A, b, r) => `Sono grandezze direttamente proporzionali (il doppio dell’una, il doppio dell’altra). Riduzione all’unità: ${A} : ${a} = ${r.unit} ${r.per}; con ${b} ${r.d}, ${r.unit} · ${b} = <b>${r.v}</b>. (Come proporzione: ${a} : ${b} = ${A} : x.)`,
  // m7.pr.inversa
  pr_inv: [
    { q: (a, A, b) => `${a} imbianchini impiegano ${A} giorni per dipingere un palazzo. Quanti giorni impiegherebbero ${b} imbianchini?` },
    { q: (a, A, b) => `Con ${a} rubinetti uguali una piscina si riempie in ${A} ore. Quante ore servirebbero con ${b} rubinetti?` },
    { q: (a, A, b) => `A ${a} km/h un viaggio dura ${A} ore. Quante ore durerebbe a ${b} km/h?` },
    { q: (a, A, b) => `Il cibo di un rifugio di montagna basta a ${a} persone per ${A} giorni. Per quanti giorni basterebbe a ${b} persone?` },
  ],
  pr_inv_s: (a, A, b, p, r) => `Sono grandezze inversamente proporzionali (il doppio dell’una, la metà dell’altra): il prodotto è costante, ${a} · ${A} = ${p}. Quindi ${p} : ${b} = <b>${r}</b>. (Come proporzione, con il primo rapporto invertito: ${b} : ${a} = ${A} : x.)`,
  // m7.pr.tabla
  pr_tabla_q: (inv, t) => `Le grandezze A e B sono ${inv ? "inversamente" : "direttamente"} proporzionali. Quale numero va nella casella vuota?${t}`,
  pr_tabla_s: (inv, x0, y0, p, k, xh, yh) => inv ? `Il prodotto A · B è costante: ${x0} · ${y0} = ${p}. Nella casella vuota va ${p} : ${xh} = <b>${yh}</b>.` : `Il quoziente B : A è costante: ${y0} : ${x0} = ${k}. Nella casella vuota va ${xh} · ${k} = <b>${yh}</b>.`,
  // m7.pr.tipo
  pr_tipo_q: s => `Che relazione c’è tra queste grandezze?<br><i>${s}</i>`,
  pr_tipos: ["Direttamente proporzionali", "Inversamente proporzionali", "Non sono proporzionali"],
  pr_tipo_items: [
    ["Il numero di biglietti comprati e il prezzo totale", 0], ["I chili di pane e quanto si paga", 0], ["Il tempo e la distanza percorsa a velocità costante", 0],
    ["Il lato di un quadrato e il suo perimetro", 0], ["I litri di pittura e i metri quadrati dipinti", 0],
    ["Il numero di imbianchini e il tempo che impiegano per dipingere una casa", 1], ["La velocità di un’auto e la durata di un viaggio", 1],
    ["Il numero di persone che si dividono un premio e quanto riceve ognuna", 1], ["I litri al minuto che escono da un rubinetto e il tempo che serve per riempire una vasca", 1],
    ["L’età di una persona e la sua altezza", 2], ["Il lato di un quadrato e la sua area", 2], ["Il numero di scarpe di una persona e la sua età", 2], ["L’ora del giorno e la temperatura", 2],
  ],
  pr_tipo_s: [
    "Se una raddoppia, raddoppia anche l’altra: sono <b>direttamente proporzionali</b>.",
    "Se una raddoppia, l’altra diventa la metà: sono <b>inversamente proporzionali</b>.",
    "Sono collegate, ma non in modo proporzionale (non è costante né il quoziente né il prodotto): <b>non sono proporzionali</b>.",
  ],
  // m7.pc.de, que, total
  pc_q: e => `Calcola: <b>${e}</b>`,
  pc_de_e: (p, c) => `${pct(p)} di ${c}`,
  pc_de_s: (p, c, r) => `${cap(pct(p))} di ${c} è ${c} · ${p} : 100 = <b>${r}</b>.`,
  pc_que_q: (a, b) => `Che percentuale di ${b} è ${a}?`,
  pc_que_s: (a, b, r) => `Divido la parte per il totale e moltiplico per 100: ${a} : ${b} · 100 = ${r}, cioè ${il(`<b>${r}%</b>`)}.`,
  pc_tot_q: (p, a) => `${cap(pct(p))} di una quantità è ${a}. Qual è la quantità?`,
  pc_tot_s: (p, a, r) => `Se ${pct(p)} è ${a}, l’1% è ${a} : ${p} e il 100% è ${a} : ${p} · 100 = <b>${r}</b>.`,
  pc_hint_pct: "Scrivi solo il numero, senza il simbolo %",
  // m7.pc.aumento, original, iva
  pc_aum_q: (x, p, up) => up ? `Un prezzo di ${x} € aumenta ${pct(p, "di")}. Qual è il nuovo prezzo, in euro?` : `Un articolo da ${x} € è scontato ${pct(p, "di")}. Quanti euro costa adesso?`,
  pc_aum_s: (x, i, r, up) => `${up ? "Aumentare" : "Diminuire"} di una percentuale vuol dire moltiplicare per il fattore di variazione, qui ${i}: ${x} · ${i} = <b>${r}</b> €.`,
  pc_orig_q: (y, p) => `Dopo uno sconto ${pct(p, "di")}, una giacca costa ${y} €. Quanti euro costava prima dello sconto?`,
  pc_orig_s: (y, i, r) => `Prezzo scontato = prezzo iniziale · ${i}, quindi prezzo iniziale = ${y} : ${i} = <b>${r}</b> €.`,
  // tipi di IVA di m7.pc.iva
  pc_iva_p: [22, 10, 4],
  // importi senza IVA che non escono in m7.pc.iva (quelli della lezione)
  pc_iva_no: [100, 300],
  pc_iva_q: (x, p) => `Una fattura è di ${x} € senza IVA. Quanti euro si pagano con ${pct(p)} di IVA?`,
  // m7.pc.convertir
  pc_conv_q1: p => `Scrivi ${il(`<b>${p}%</b>`)} come frazione ridotta ai minimi termini.`,
  pc_conv_s1: (p, r) => `${p}% = ${p}/100 = <b>${r}</b>.`,
  pc_conv_q2: x => `Scrivi <b>${x}</b> come percentuale.`,
  pc_conv_s2: (x, r) => `Moltiplico per 100: ${x} · 100 = ${r}, cioè ${il(`<b>${r}%</b>`)}.`,
  pc_conv_q3: f => `Scrivi <b>${f}</b> come percentuale.`,
  pc_conv_s3: (n, d, x, r) => `Dalla frazione alla percentuale: la trasformo in numero decimale e moltiplico per 100. ${n} : ${d} = ${x}; ${x} · 100 = ${r}, cioè ${il(`<b>${r}%</b>`)}.`,
});
IT.wrap(S);
})();
