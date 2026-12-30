/* WikiAula — testi di gen/mat7u12.js (Matematica, 2ª media · Unità 12: statistica e probabilità), in italiano.
   m7.es.barras serve anche alla 1ª media. Elenchi di dati con il punto e virgola: 3; 5; 2.
   Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, and, v: vb } = IT;
const S = G.m7 = G.m7 || {};
const semi = s => String(s).replace(/, /g, "; ");
const volte = n => qty(n, "volta|f|volte");
const pct = (p, prep) => il(`${p}%`, { p: prep });
const uno = f => /^1(?!\d)/.test(String(f).replace(/<[^>]*>/g, ""));      // frazione con numeratore 1
const DADO = "Si lancia un dado. Qual è la probabilità";
Object.assign(S, {
  // m7.es.tipovar. [variabile, tipo, soluzione propria]
  es_var_q: v => `Di che tipo è questa variabile statistica: <b>${v}</b>?`,
  es_vars: ["Qualitativa", "Quantitativa discreta", "Quantitativa continua"],
  es_var_items: [
    ["il colore dei capelli", 0], ["lo sport preferito", 0], ["la marca del telefono", 0], ["il paese di nascita", 0], ["il gruppo sanguigno", 0],
    ["il numero di fratelli e sorelle", 1], ["il numero di libri letti in un anno", 1], ["il voto in un test a risposta multipla (da 0 a 10, senza decimali)", 1], ["il numero di animali domestici", 1], ["il numero di gol in una partita", 1],
    ["la statura", 2], ["il peso", 2], ["il tempo che si impiega per arrivare a scuola", 2], ["la temperatura massima della giornata", 2], ["la lunghezza di un salto", 2],
    ["il CAP (il codice postale)", 0, "È un numero, ma è un’etichetta, non una quantità: non ha senso addizionarlo né calcolarne la media. È <b>qualitativa</b>."],
    ["il numero sulla maglia di un giocatore", 0, "È un numero, ma serve solo a distinguere i giocatori: non ha senso addizionarlo. È <b>qualitativa</b>."],
    ["il numero di telefono", 0, "È un numero, ma non è una quantità: serve per telefonare, e non ha senso addizionarlo né calcolarne la media. È <b>qualitativa</b>."],
  ],
  es_var_s: [
    "I suoi valori non sono numeri ma qualità: è <b>qualitativa</b>.",
    "I suoi valori sono numeri che si contano (0, 1, 2…), senza valori intermedi: è <b>quantitativa discreta</b>.",
    "Si misura con i numeri (con un metro, un orologio, una bilancia…) e può assumere qualsiasi valore intermedio: è <b>quantitativa continua</b>.",
  ],
  // m7.es.frecuencia
  es_datos: d => `Questi sono i dati: <b>${semi(d)}</b>.`,
  es_frec_q: v => ` Qual è la frequenza assoluta del valore <b>${v}</b>?`,
  es_frec_s: (v, n) => `La frequenza assoluta è il numero di volte che compare il valore: il valore ${v} compare <b>${n}</b> ${vb(n, "volta", "volte")}.`,
  es_frel_q: v => ` Qual è la frequenza relativa del valore <b>${v}</b>? (Scrivila come frazione ridotta ai minimi termini.)`,
  es_frel_s: (n, N, r) => `Frequenza relativa = frequenza assoluta : totale dei dati = ${n}/${N} = <b>${r}</b>.`,
  es_frel_s2: (v, n, N, f0, r) => `Conteggio: il valore ${v} compare ${volte(n)}. Totale dei dati: ${N}. Frequenza relativa = frequenza assoluta : totale = `
    + (r ? `${f0} = <b>${r}</b> (semplificando).` : `<b>${f0}</b>, che è già ridotta ai minimi termini.`),
  // m7.es.frecrel
  es_fr2: {
    fa: "Frequenza assoluta",
    tablas: [
      ["Animale domestico", ["cane", "gatto", "pesce", "nessuno"]],
      ["Sport", ["calcio", "pallacanestro", "nuoto", "altri"]],
      ["Trasporto", ["a piedi", "autobus", "auto", "bici"]],
      ["Fratelli e sorelle", ["0", "1", "2", "3"]],
      ["Frutta", ["mela", "banana", "arancia"]],
      ["Giudizio", ["insufficiente", "sufficiente", "buono", "ottimo"]],
    ],
    total: (sum, N) => `Totale dei dati: ${sum} = ${N}. `,
    rel_q: (tab, c) => `In questa tabella di frequenza:${tab}Qual è la frequenza relativa di «${c}»? Scrivila come numero decimale.`,
    rel_s: (n, N, d) => `Frequenza relativa = frequenza assoluta : totale = ${n} : ${N} = <b>${d}</b>.`,
    pct_q: (tab, c) => `In questa tabella di frequenza:${tab}Quale percentuale dei dati è «${c}»?`,
    pct_s: (n, N, d, p) => `Frequenza relativa: ${n} : ${N} = ${d}. Per avere la percentuale moltiplico per 100: <b>${p}%</b>.`,
    encuestas: [["preferisce andare al mare in vacanza", "persone"], ["ha un animale domestico", "persone"], ["legge almeno un libro al mese", "persone"], ["va a scuola a piedi", "alunni"]],
    inv_q: (N, p, que, cosa) => `In un sondaggio su ${N} ${cosa}, ${pct(p)} ${que}. ${cosa === "alunni" ? "Quanti alunni" : "Quante persone"} sono?`,
    inv_s: (N, p, r, cosa) => `Come nell’unità sulle percentuali: ${pct(p)} di ${N} è ${N} · ${p} : 100 = ${N * p} : 100 = <b>${r}</b> ${cosa === "alunni" ? vb(r, "alunno", "alunni") : vb(r, "persona", "persone")}.`
      + (p % 10 === 0 && p !== 10 ? ` (A mente: il 10% di ${N} è ${N / 10}, e ${pct(p)} è ${p / 10} volte tanto.)` : ""),
  },
  // m7.es.media, mediana, moda, rango
  es_media_q: " Calcola la media aritmetica (se serve, arrotonda ai centesimi).",
  es_media_s: (xs, sum, n, exact, r) => `Somma dei dati: ${xs} = ${sum}. I dati sono ${n}. Media: ${sum} : ${n} = ${exact ? `${exact} ≈ <b>${r}</b>` : `<b>${r}</b>`}.`,
  es_mediana_q: " Calcola la mediana.",
  es_mediana_s: (sorted, r, even) => `Metto i dati in ordine: ${semi(sorted)}. ${even ? "Il numero dei dati è pari, quindi la mediana è la media dei due centrali" : "La mediana è il dato centrale"}: <b>${r}</b>.`,
  es_mediana_s2: (sorted, n, pos, cen, r) => `Metto i dati in ordine: ${semi(sorted)}. I dati sono ${n}. `
    + (pos.length === 1 ? `Quello centrale è ${il(`${pos[0]}º`)}: la mediana è <b>${r}</b>.`
      : `Il loro numero è pari, quindi ci sono due dati centrali: ${il(`${pos[0]}º`)} e ${il(`${pos[1]}º`)}, cioè ${cen[0]} e ${cen[1]}. Mediana: (${cen[0]} + ${cen[1]}) : 2 = ${cen[0] + cen[1]} : 2 = <b>${r}</b>.`),
  es_moda_q: " Qual è la moda?",
  es_moda_s: (v, n) => `La moda è il valore che compare più volte: <b>${v}</b> (${volte(n)}).`,
  es_rango_q: " Qual è il campo di variazione?",
  es_rango_s: (M, m, r) => `Campo di variazione = valore massimo − valore minimo = ${M} − ${m} = <b>${r}</b>.`,
  // m7.es.barras
  es_frutas: ["mela", "banana", "arancia", "fragola", "pera", "uva"],
  es_barras_q: cat => `Il grafico mostra la frutta preferita di una classe. Quanti alunni preferiscono ${/^[aeiou]/.test(cat) ? "l’" : "la "}<b>${cat}</b>?`,
  es_barras_tot_q: "Il grafico mostra la frutta preferita di una classe. Quanti alunni ci sono in tutto?",
  es_barras_s: r => `Leggo l’altezza della barra sull’asse verticale: <b>${r}</b>.`,
  es_barras_tot_s: (sum, r) => `Sommo tutte le barre: ${sum} = <b>${r}</b>.`,
  // m7.es.sectores
  es_sect_q: (n, N) => `In un sondaggio su ${N} persone, ${n === 1 ? "1 persona ha" : `${n} persone hanno`} scelto l’opzione A. Quanti gradi spettano all’opzione A in un diagramma circolare?`,
  es_sect_s: (n, N, g, r) => `Il cerchio completo (360°) corrisponde alle ${N} persone: a ogni persona ${vb(g, "spetta", "spettano")} 360° : ${N} = ${g}°. A ${n === 1 ? "1 persona" : `${n} persone`}: ${n} · ${g}° = <b>${r}°</b>.`,
  // m7.pb.laplace
  pb_q: e => `${e} (Scrivi la probabilità come frazione ridotta ai minimi termini.)`,
  pb_dado: [
    [`${DADO} che esca un numero pari?`, [3, 6]],
    [`${DADO} che esca un 5?`, [1, 6]],
    [`${DADO} che esca un numero maggiore di 4?`, [2, 6]],
    [`${DADO} che esca un multiplo di 3?`, [2, 6]],
    [`${DADO} che esca un numero minore di 3?`, [2, 6]],
    [`${DADO} che esca un numero primo?`, [3, 6]],
  ],
  pb_urna_q: (cols, pick) => `In un sacchetto ci sono ${cols}. Si pesca una pallina senza guardare. Qual è la probabilità che sia ${pick}?`,
  pb_bolas: (n, c) => n === 1 ? `1 pallina ${c[0]}` : `${n} palline ${c[1]}`,
  pb_lista: l => and(l),
  pb_colores: [["rossa", "rosse"], ["blu", "blu"], ["verde", "verdi"], ["gialla", "gialle"]],
  pb_urna_s: (sum, tot, fav, col) => `Casi possibili: tutte le palline, ${sum} = ${tot}. Casi favorevoli: ${fav === 1 ? "la pallina" : "le palline"} ${col}, ${fav}.`,
  pb_s: (fav, tot, f0, r) => `Regola di Laplace: numero di casi favorevoli fratto numero di casi possibili (${fav} su ${tot}) = ${f0 === r ? `<b>${r}</b>` : `${f0} = <b>${r}</b>`}.`,
  // m7.pb.frecrel (lezione «Caso e frequenza»). exps: [oggetto, [indicativo, congiuntivo]]; probs: «La probabilità …»
  pb_fr: {
    exps: [
      ["una puntina", ["cade con la punta in su", "cada con la punta in su"]], ["un bicchiere di plastica", ["cade in piedi", "cada in piedi"]],
      ["un tappo di bottiglia", ["cade con la parte aperta in su", "cada con la parte aperta in su"]], ["una moneta piegata", ["esce testa", "esca testa"]],
      ["un dado truccato a 4 facce", ["esce un 1", "esca un 1"]], ["una molletta per il bucato", ["cade di lato", "cada di lato"]],
    ],
    est_q: (obj, n, suc, k) => `Si lancia ${obj} ${volte(n)} e ${volte(k)} ${suc[0]}. Stima la probabilità che ${suc[1]} (scrivila come numero decimale).`,
    est_s: (k, n, f) => `La probabilità si stima con la frequenza relativa, che si avvicina alla probabilità quando le ripetizioni sono molte: ${k} : ${n} = <b>${f}</b>.`,
    probs: [
      [[1, 6], "che esca un 5 lanciando un dado"], [[1, 2], "che esca testa lanciando una moneta"], [[1, 4], "di pescare una carta di cuori da un mazzo di carte francesi (52 carte)"],
      [[1, 3], "che la ruota (con 3 settori uguali) si fermi sul rosso"], [[2, 5], "di pescare una pallina blu da un sacchetto con 2 palline blu e 3 rosse"], [[3, 10], "di vincere a una lotteria con 3 premi ogni 10 biglietti"],
    ],
    esp_q: (txt, p, n) => `La probabilità ${txt} è ${p}. Se si ripete l’esperimento ${volte(n)}, quante volte ci si aspetta, circa, che succeda?`,
    esp_s: (p, n, den, num, e) => `Mi aspetto che succeda ${uno(p) ? `in ${p}` : il(p, { pl: true, p: "in" })} delle volte: ${n} : ${den}${num === 1 ? "" : ` · ${num}`} = <b>${e}</b> volte, circa (il numero non deve per forza essere esatto).`,
    dado_q: (n, k) => `Si lancia un dado ${volte(n)} e il 6 esce ${volte(k)}. Sembra truccato?`,
    dado_s: (k, n, f, t, ex) => `Frequenza relativa del 6: ${k} : ${n} ${ex ? "=" : "≈"} ${f}. Con un dado normale la probabilità è 1/6 ≈ 0,17. `
      + (t ? `Con così tanti lanci, ${f} è molto lontano da 0,17: <b>sì</b>, sembra truccato.` : `${f} è molto vicino a 0,17: <b>no</b>, non sembra truccato.`),
    nombres: ["Anna", "Luca", "Marta", "Pietro", "Irene", "Enea"],
    fiable_q: (a, na, fa, b, nb, fb) => `Per stimare la probabilità che una puntina cada con la punta in su, ${a} la lancia ${volte(na)} e ottiene una frequenza relativa di ${fa}; ${b} la lancia ${volte(nb)} e ottiene ${fb}. Quale stima è più affidabile?`,
    fiable_s: (w, nmax, nmin) => `Più si ripete l’esperimento, più la frequenza relativa si avvicina alla probabilità. La stima di <b>${w}</b> (${nmax} lanci) è più affidabile di quella con solo ${nmin} lanci.`,
  },
  // m7.pb.tipo
  pb_tipo_q: s => `Com’è questo evento? <i>${s}</i>`,
  pb_tipos: ["Certo", "Né certo né impossibile", "Impossibile"],
  pb_tipo_items: [
    ["Esce un numero minore di 7 lanciando un dado.", 0], ["Domani il Sole sorge a est.", 0], ["Esce testa o croce lanciando una moneta.", 0],
    ["Esce un 6 lanciando un dado.", 1], ["Lunedì prossimo piove.", 1], ["Si pesca una carta di denari da un mazzo di carte napoletane.", 1],
    ["Esce un 7 lanciando un dado normale.", 2], ["Si pesca una pallina verde da un sacchetto con palline rosse e blu.", 2], ["Escono testa e croce insieme lanciando una sola moneta.", 2],
  ],
  pb_tipo_s: ["Si verifica sempre: è un evento <b>certo</b> (probabilità 1).", "Può verificarsi oppure no: <b>non è né certo né impossibile</b> (probabilità tra 0 e 1).", "Non può mai verificarsi: è un evento <b>impossibile</b> (probabilità 0)."],
  // m7.pb.espacio
  pb_esp_q: e => `Quanti risultati possibili ha questo esperimento? <i>${e}</i>`,
  pb_esp_items: [["Lanciare una moneta.", 2, "testa e croce"], ["Lanciare un dado.", 6, "1, 2, 3, 4, 5 e 6"], ["Lanciare due monete.", 4, "TT, TC, CT e CC (T è testa e C è croce)"],
    ["Lanciare tre monete.", 8, "ognuno dei 2 risultati della prima moneta si combina con i 2 della seconda e con i 2 della terza: 2 · 2 · 2"],
    ["Lanciare due dadi.", 36, "ognuno dei 6 risultati del primo dado si combina con i 6 del secondo: 6 · 6"],
    ["Lanciare una moneta e un dado.", 12, "ognuno dei 2 risultati della moneta si combina con i 6 del dado: 2 · 6"], ["Scegliere a caso un giorno della settimana.", 7, "i 7 giorni"]],
  pb_esp_s: (n, how) => `I risultati possibili formano lo spazio campionario: ${how}, in tutto <b>${n}</b>.`,
});
IT.wrap(S);
})();
