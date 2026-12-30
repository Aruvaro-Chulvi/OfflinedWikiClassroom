/* WikiAula — testi di gen/mat3.js (Matematica, 3ª primaria), in italiano.
   Completo: tutti i generatori di gen/mat3.js. propmult, fraccomp, tiempo e graficos si usano anche in 4ª, circulo e simetria in 5ª: cambiandoli si cambiano anche quelle. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, v: vb, cap } = IT;
const time = (h, m, p) => IT.time(h, m, p);
// Dire l’ora: «le tre e un quarto», «le cinque meno dieci». Fino a 35 minuti con «e», da 40 con «meno» (IT.clock)
const ORE = ["", "l’una", "le due", "le tre", "le quattro", "le cinque", "le sei", "le sette", "le otto", "le nove", "le dieci", "le undici", "le dodici"];
const MIN = { 5: "cinque", 10: "dieci", 15: "un quarto", 20: "venti", 25: "venticinque", 30: "mezza" };
const COSE = ["Un episodio di un cartone animato", "L’allenamento", "Il film"];
const durata = d => d >= 60 ? `${Math.floor(d / 60)} h${d % 60 ? ` e ${d % 60} min` : ""}` : `${d} minuti`;
// Salti per contare il tempo in avanti: prima le ore intere, poi fino all’ora in punto e quello che manca
function salti(h, m, d) {
  const out = [];
  let H = h, M = m, left = d;
  while (left >= 60) { H++; left -= 60; out.push(`Aggiungo 1 ora: arrivo ${time(H, M, "a")}.`); }
  if (left && M + left >= 60 && M) { const a = 60 - M; H++; M = 0; left -= a; out.push(`Aggiungo ${qty(a, "minuto")}: arrivo ${time(H, M, "a")}.`); }
  if (left) { M += left; out.push(`Aggiungo ${left === d ? qty(left, "minuto") : left === 1 ? "il minuto che manca" : `${il(`${left} minuti`, { pl: true })} che mancano`}: arrivo ${time(H, M, "a")}.`); }
  return out.join(" ");
}
// ── Aiuti delle chiavi della 3ª ──
// Nomi che mancano nell’elenco NOUNS di it.js: voce intera
const un = IT.un;
const sistema = a => a.map(f => (...x) => IT.tidy(f(...x)));                                             // IT.wrap non entra nelle funzioni dentro un elenco: U+00A0, punto delle migliaia
const CARTONE = "cartone|m|cartoni", BUSTINA = "bustina|f|bustine", TRIFOGLIO = "trifoglio|m|trifogli", POLTRONA = "poltrona|f|poltrone", STANGHETTA = "stanghetta|f|stanghette";
const quanti = (w, n = 2) => `${cap(IT.det("quanto", w, n))} ${IT.noun(w, n)}`;                   // Quante caramelle
const COL = ["unità", "decine", "centinaia", "unità di migliaia", "decine di migliaia"];         // le colonne
const ORD = ["unità", "decine", "centinaia", "migliaia", "decine di migliaia"];                  // le quantità: 9 migliaia
const UNO = ["unità", "decina", "centinaio", "migliaio", "decina di migliaia"];
const SIG = ["u", "da", "h", "uk", "dak"];
const segno = k => k ? "&lt;" : "&gt;";
const iF = (n, d) => n === 1 ? `1/${d}` : il(`${n}/${d}`, { pl: true });                          // i 3/4, gli 8/9; 1/4 senza articolo
const MIS = { km: "chilometri", m: "metri", cm: "centimetri", mm: "millimetri", kg: "chili", g: "grammi", L: "litri", mL: "millilitri" };
const con = (p, s) => s.replace(/^il /, { di: "del ", a: "al ", da: "dal " }[p]).replace(/^la /, { di: "della ", a: "alla ", da: "dalla " }[p]);   // la fontana → dalla fontana
const data = (d, p) => il(d === 1 ? "1º" : d, { p });                                             // dal 1º, dall’8, al 14
const verso3 = cw => cw ? "in senso orario" : "in senso antiorario";
const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
const DESTRA = r => r ? "destra" : "sinistra";
const parole = n => window.WA.I18N.it.words(n);                                                   // 5 → cinque
// undici → undicesimo: la regola degli ordinali, dall’11 in poi
const esimo = n => n > 10 ? ` Da «${parole(n)}» tolgo l’ultima vocale e aggiungo «-esimo».` : "";
// La lettera in cima alla colonna del calendario: ce ne sono due uguali, la M di martedì e la M di mercoledì
const colonna = (l, w) => l === "M" ? `la ${w === "martedì" ? "prima" : "seconda"} <b>M</b>` : `<b>${l}</b>`;
const S = G.m3 = G.m3 || {};
const T = {
  // m3.circulo
  diam_q: r => `Una circonferenza ha il raggio di ${r} cm. Quanti centimetri misura il diametro?`,
  diam_s: (r, d) => `Il diametro è il doppio del raggio: 2 × ${r} = <b>${d} cm</b>.`,
  rad_q: d => `Una circonferenza ha il diametro di ${d} cm. Quanti centimetri misura il raggio?`,
  rad_s: (d, r) => `Il raggio è la metà del diametro: ${d} : 2 = <b>${r} cm</b>.`,
  cc_q: ["Come si chiama la linea curva chiusa che forma il bordo di una ruota?", "Come si chiama la superficie piana che sta dentro una circonferenza, come quella di una moneta?"],
  cc_o: ["Circonferenza", "Cerchio"],
  cc_s: ["È solo il bordo, una linea: <b>circonferenza</b>.", "È la superficie che sta dentro: <b>cerchio</b>."],
  // m3.simetria (figs: la lettera disegnata è l’ultima del nome)
  SI: {
    figs: [["questo quadrato", 4, "uno verticale, uno orizzontale e le due diagonali", "sq"], ["questo rettangolo", 2, "uno verticale e uno orizzontale; se lo pieghi lungo una diagonale, le due metà non coincidono", "rect"],
      ["questo triangolo equilatero", 3, "uno da ogni vertice al punto medio del lato opposto", "eq"], ["questo triangolo isoscele", 1, "solo quello che scende dalla punta al punto medio del lato diverso", "iso"],
      ["questo triangolo scaleno", 0, "i suoi tre lati sono diversi e, comunque lo pieghi, le due metà non coincidono", "esc"], ["questo rombo", 2, "le sue due diagonali", "rombo"], ["questo trapezio", 1, "uno verticale, al centro", "trap"],
      ["la lettera A", 1, "uno verticale, al centro", "txt"], ["la lettera H", 2, "uno verticale e uno orizzontale", "txt"], ["la lettera E", 1, "uno orizzontale, al centro", "txt"], ["la lettera F", 0, "comunque la pieghi, le due metà non coincidono", "txt"],
      ["la lettera T", 1, "uno verticale, al centro", "txt"], ["la lettera X", 2, "uno verticale e uno orizzontale", "txt"], ["la lettera L", 0, "comunque la pieghi, le due metà non coincidono", "txt"], ["la lettera M", 1, "uno verticale, al centro", "txt"]],
    ejes_q: n => `Quanti assi di simmetria ha ${n}?`,
    ejes_s: (n, a, why) => `${cap(n)} ha <b>${a}</b> ${a === 1 ? "asse" : "assi"} di simmetria: ${why}.`,
    punto_q: c => `Il punto blu è nella colonna ${c} e l’asse di simmetria è la linea rossa. In quale colonna si trova il suo simmetrico?`,
    punto_s: (c, e, d, tc) => `Dal punto all’asse ${d === 1 ? `c’è 1 quadretto (la colonna ${c})` : `ci sono ${qty(d, "quadretto")} (dalla colonna ${c} alla ${e})`}. Il suo simmetrico sta alla stessa distanza, ${qty(d, "quadretto")}, dall’altra parte dell’asse e sulla stessa riga: colonna <b>${tc}</b>.`,
    hor_q: "Il disegno è simmetrico rispetto alla linea rossa orizzontale?",
    hor_o: ["Sì", "No"],
    hor_s: ["Se pieghi lungo la linea rossa, la metà di sopra cade proprio su quella di sotto: <b>sì</b>, è simmetrico.", "Se pieghi lungo la linea rossa, almeno un quadretto non trova il suo compagno dall’altra parte: <b>no</b>, non è simmetrico."],
  },
  // m3.propmult
  facil_q: e => `Calcola nel modo più facile: <b>${e}</b>.`,
  facil_s: (p, q, pq, m, r) => `Cerco la coppia che dà un numero tondo: ${p} × ${q} = ${pq}. Poi ${pq} × ${m} = <b>${r}</b>. (L’ordine e il modo di raggruppare non cambiano il risultato.)`,
  partir_q: (m, n) => `Calcola <b>${m} × ${n}</b> scomponendo ${il(n)} in 10 + ${n - 10}.`,
  partir_s: (m, c, a, b, r) => `Scompongo ${il(10 + c)} in 10 + ${c}. ${m} × 10 = ${a} e ${m} × ${c} = ${b}. Sommo: ${a} + ${b} = <b>${r}</b>.`,
  hueco_q: e => `Quale numero va nella casella? <b>${e}</b>`,
  pm_dist_s: (m, c) => `Proprietà distributiva: scompongo ${il(10 + c)} in 10 + ${c}, moltiplico ogni parte per ${m} e sommo: ${m} × ${10 + c} = ${m} × 10 + ${m} × ${c}. Il numero nascosto è <b>${c}</b>.`,
  pm_s: ["Proprietà commutativa: l’ordine dei fattori non cambia il prodotto.", "Proprietà associativa: non importa come raggruppiamo i fattori.", "Proprietà distributiva: moltiplicare per una somma è come moltiplicare per ogni addendo e poi sommare.", "Se moltiplichi per 1, il numero non cambia. Il numero nascosto è <b>1</b>.", "Qualsiasi numero moltiplicato per 0 dà <b>0</b>."],
  // m3.fraccomp
  fc_q: (a, c, b, d) => `Scegli il segno giusto: <b>${a}/${c} ☐ ${b}/${d}</b>`,
  fc_s1: (a, b, c, k) => `Hanno lo stesso denominatore (${c} parti): è maggiore quella con più parti. <b>${a}/${c} ${k ? "&lt;" : "&gt;"} ${b}/${c}</b>.`,
  fc_s2: (a, c, d, k) => `Hanno lo stesso numeratore: più parti ha l’intero, più piccola è ogni parte. <b>${a}/${c} ${k ? "&lt;" : "&gt;"} ${a}/${d}</b>.`,
  // m3.tiempo
  hm_f: ["Ore", "Minuti"],
  hora_q: "Che ora segna l’orologio? Scrivi le ore e i minuti.",
  hora_s: (h, m) => {
    const fine = `${h === 1 ? "È l’" : "Sono le "}<b>${h}:${String(m).padStart(2, "0")}</b>.`;
    if (!m) return `La lancetta lunga è sul 12: l’ora è in punto, 0 minuti. La lancetta corta è ${il(h, { p: "su" })}. ${fine}`;
    const n = Math.floor(m / 5), r = m % 5, conto = `${n} × 5 = ${n * 5} minuti`;
    const lunga = !r ? `La lancetta lunga è ${il(n, { p: "su" })}: ${conto}.` : n ? `La lancetta lunga ha superato ${il(n)} (${conto}) di ${vb(r, "1 tacca piccola", `${r} tacche piccole`)}: ${n * 5} + ${r} = ${m} minuti.` : `La lancetta lunga ha superato il 12 di ${vb(r, "1 tacca piccola", `${r} tacche piccole`)}: ${qty(m, "minuto")}.`;
    return `${lunga} La lancetta corta ha superato ${il(h)}. ${fine}`;
  },
  // Il generatore mette diceY e diceMenos solo fra le risposte sbagliate: non devono mai dire l’ora giusta. «Le tre e quaranta»
  // è giusto anche in italiano, perciò dopo la mezza diceY usa i minuti che mancano (3:40 → «le tre e venti»)
  dice: (h, m) => IT.clock(h === 12 ? 0 : h, m),
  diceY: (h, m) => `${ORE[h]} e ${MIN[m > 30 ? 60 - m : m]}`,
  diceMenos: (h, m) => `${ORE[h]} meno ${MIN[m]}`,
  dice_q: t => `Come si dice l’ora <b>${t}</b>?`,
  dice_s: (h, m, good) => m === 30 ? `30 minuti sono mezz’ora: si dice «e mezza». Si dice <b>${good}</b>.`
    : m <= 35 ? `Sono passati ${m} minuti: si dice l’ora, poi «e» e i minuti${m === 15 ? " (15 minuti sono un quarto d’ora)" : ""}. Si dice <b>${good}</b>.`
    : `All’ora successiva mancano 60 − ${m} = ${60 - m} minuti${m === 45 ? " (un quarto d’ora)" : ""}: si dice l’ora successiva, poi «meno» e i minuti che mancano. Si dice <b>${good}</b>.`,
  h24_q: (h, m) => `${cap(time(h, m, "è"))} ${h <= 5 ? "di pomeriggio" : "di sera"}. Che cosa segna un orologio digitale a 24 ore?`,
  h24_s: (h, m) => `Dall’una di pomeriggio in poi si aggiunge 12 alle ore: ${h} + 12 = ${h + 12}. L’orologio segna le <b>${h + 12}:${String(m).padStart(2, "0")}</b>.`,
  // quanto dura: 0 poco (un episodio), 1 abbastanza (l’allenamento), 2 molto (il film)
  dur_q: (h, m, d, c) => `${COSE[c ?? 2]} comincia ${time(h, m, "a")} e dura ${durata(d)}. A che ora finisce?`,
  dur_s: (h, m, d, H2, M2) => `Conto in avanti a salti (60 minuti = 1 ora). ${salti(h, m, d)} Finisce ${H2 === 1 ? "all’" : "alle "}<b>${H2}:${String(M2).padStart(2, "0")}</b>.`,
  cuanto_q: (h, m, H2, M2, c) => `${COSE[c]} comincia ${time(h, m, "a")} e finisce ${time(H2, M2, "a")}. Quanto dura? Scrivi le ore e i minuti.`,
  cuanto_s: (h, m, H2, M2, d) => `Conto in avanti ${time(h, m, "da")} ${time(H2, M2, "a")}. ${salti(h, m, d)} In tutto, <b>${d >= 60 ? durata(d) : `${d} min`}</b>.`,
  // m3.graficos
  cats: ["cani", "gatti", "pesci", "uccelli", "conigli"],
  gb_q: c => `Il grafico mostra gli animali domestici degli alunni di una scuola. Quanti <b>${c}</b> ci sono? (Guarda bene la scala.)`,
  gb_s: (step, c, v) => `Ogni linea del grafico vale ${step}. La barra ${il(c, { pl: true, p: "di" })} arriva ${v % step ? `proprio a metà tra ${il(v - v % step)} e ${il(v - v % step + step)}: è ${il(`<b>${v}</b>`)}` : `fino ${il(`<b>${v}</b>`, { p: "a" })}`}.`,
  gp_q: (c, e) => `L’ideogramma mostra gli animali domestici degli alunni di una scuola. Ogni stella vale ${e}. Quanti <b>${c}</b> ci sono?`,
  gp_s: (c, n, e, half, r) => `Riga ${il(c, { pl: true, p: "di" })}: ${vb(n, "1 stella intera", `${n} stelle intere`)}, ${half ? `${n} × ${e} = ${n * e}, e mezza stella, che vale la metà di ${e}: ${e / 2}. In tutto ${n * e} + ${e / 2} = <b>${r}</b>` : `${n} × ${e} = <b>${r}</b>`} ${c}.`,
  gd_q: (a, b) => `Il grafico mostra gli animali domestici degli alunni di una scuola. Ci sono più ${a} che ${b}: quanti in più?`,
  gd_s: (a, b, r) => `${a} − ${b} = <b>${r}</b> in più.`,
  gt_q: "Il grafico mostra gli animali domestici degli alunni di una scuola. Quanti animali ci sono in tutto?",
  gt_s: (sum, r) => `${sum} = <b>${r}</b> animali.`,
  // ═════ 3ª primaria: numeri, operazioni, frazioni, misure, geometria e probabilità ═════
  // 14 nomi in quest’ordine: il generatore sa dalla posizione chi è una bambina (0, 2, 4, 6, 8, 10 e 12)
  nombres: ["Lucia", "Enea", "Sara", "Leo", "Nora", "Matteo", "Alba", "Omar", "Irene", "Bruno", "Aisha", "Ettore", "Mei", "Daniele"],
  usp: "\u00a0",   // nelle risposte da scegliere, spazio unificatore fra cifra e unità (longitud, masa, capacidad)
  // m3.millares e m3.decmillar
  pos: COL.map(c => `nel posto delle ${c}`),
  um_q: n => `Da quante unità di migliaia, centinaia, decine e unità è formato il numero <b>${n}</b>?`,
  um_f: ["uk", "h", "da", "u"],
  um_s: (n, d) => `${n} = ${d[0]} uk + ${d[1]} h + ${d[2]} da + ${d[3]} u = ${d[0] * 1000} + ${d[1] * 100} + ${d[2] * 10} + ${d[3]}.`,
  cuantasd_q: n => `Quante <b>decine</b> ci sono in tutto in ${n}? (Tutte le decine, non solo quelle della casella delle decine.)`,
  cuantasd_s: (n, a, b, c, r) => {
    const P = [[a, "migliaio", 100], [b, "centinaio", 10], [c, "decina", 1]].filter(x => x[0]);
    return `${n} ${P.length === 1 && a === 1 ? "è" : "sono"} ${IT.and(P.map(([k, w]) => qty(k, w)))}. ${cap(IT.and(P.filter(x => x[2] > 1).map(([k, w, f]) => `${qty(k, w)} ${vb(k, "vale", "valgono")} ${k * f} decine`)))}: ` +
      `${P.length > 1 ? `${P.map(([k, , f]) => k * f).join(" + ")} = ` : ""}<b>${r} decine</b> (${r} barrette da dieci). Nella casella delle decine c’è solo la cifra ${c}.`;
  },
  cuantasc_q: n => `Quante <b>centinaia</b> ci sono in tutto in ${n}? (Tutte le centinaia, non solo quelle della casella delle centinaia.)`,
  cuantasc_s: (n, a, b, r) => `${n} ${a === 1 && !b ? "è" : "sono"} ${qty(a, "migliaio")}${b ? ` e ${qty(b, "centinaio")}` : ""}. ${qty(a, "migliaio")} ${vb(a, "vale", "valgono")} ${a * 10} centinaia: ${b ? `${a * 10} + ${b} = ` : ""}<b>${r} centinaia</b> (${r} piastre da cento). Nella casella delle centinaia c’è solo la cifra ${b}.`,
  desc_q: p => `Quale numero è <b>${p}</b>?`,
  desc_s: (p, n) => `Sommo: ${p} = <b>${n}</b>.`,
  valor_q: (n, d) => `Nel numero <b>${n}</b>, quanto vale la cifra <b>${d}</b>?`,
  valor_s: (d, pos, v) => d ? `La cifra ${d} è ${pos}, quindi vale <b>${v}</b>.` : `La cifra 0 è ${pos}: vale <b>0</b>, ma tiene il posto.`,
  letras_q: w => `Scrivi in cifre: <b>${w}</b>.`,
  letras2_q: n => `Come si legge il numero <b>${n}</b>?`,
  letras_s: (w, n) => `<b>${n}</b> si legge <b>${w}</b>.`,
  // m3.comparar
  comp_q: (a, b) => `Scegli il segno giusto: <b>${a} ☐ ${b}</b>`,
  comp_s: (st, a, b, k) => `${st} Quindi <b>${a} ${segno(k)} ${b}</b>.`,
  comp_len: (a, la, b, lb) => `${a} ha ${parole(la)} cifre e ${b} ne ha ${parole(lb)}: quello che ha più cifre è il maggiore.`,
  comp_eq: (p, x) => `${SIG[p]}: ${x} e ${x}, uguali.`,
  comp_dif: (p, x, y) => `${SIG[p]}: ${x} e ${y}, qui sono diverse! ${x} ${segno(x < y)} ${y}.`,
  ordenar_q: s => `Metti in ordine <b>dal più piccolo al più grande</b>: ${s}`,
  ordenar_s: (s1, s2, s3, r) => `Confronto i numeri a due a due, partendo da sinistra.<br>${s1}<br>${s2}<br>${s3}<br>In ordine: <b>${r}</b>.`,
  mayor_q: s => `Qual è il numero <b>più grande</b>? ${s}`,
  menor_q: s => `Qual è il numero <b>più piccolo</b>? ${s}`,
  orden_s: (s, r) => `In ordine: ${s}. La risposta è <b>${r}</b>.`,
  // m3.redondeo (redp anche in m3.estimar)
  redp: ["alle decine", "alle centinaia", "alle migliaia"],
  red_q: (n, p) => `Arrotonda <b>${n}</b> ${p}.`,
  red_s: (p, look, up, nine, r) => `Arrotondo alle ${ORD[p]}, quindi guardo la cifra delle ${ORD[p - 1]} (quella subito a destra): è ${un(look)}. ` +
    (!up ? `È meno di 5: scendo. La cifra delle ${ORD[p]} non cambia` : nine ? `È 5 o più: salgo. Le ${ORD[p]} passano da 9 a 10. E 10 ${ORD[p]} sono 1 ${UNO[p + 1]}: scrivo 0 e aggiungo 1 alle ${ORD[p + 1]}` : `È 5 o più: salgo. La cifra delle ${ORD[p]} aumenta di 1`) +
    `. Le cifre a destra diventano 0: <b>${r}</b>.`,
  // m3.ordinales
  ord: ["primo", "secondo", "terzo", "quarto", "quinto", "sesto", "settimo", "ottavo", "nono", "decimo", "undicesimo", "dodicesimo",
    "tredicesimo", "quattordicesimo", "quindicesimo", "sedicesimo", "diciassettesimo", "diciottesimo", "diciannovesimo", "ventesimo"],
  ord_q: n => `Come si legge <b>${IT.ordNum(n)}</b>?`,
  ord_s: (n, w) => `${IT.ordNum(n)} si legge <b>${w}</b>.${esimo(n)}`,
  ord2_q: w => `Scrivi in cifre l’ordinale <b>${w}</b> (solo il numero, senza la «º»).`,
  ord2_s: (n, w) => `<b>${cap(w)}</b> è il posto numero ${n}: si scrive <b>${IT.ordNum(n)}</b>.${esimo(n)}`,
  fila_q: (N, t, k, fem) => `In una fila ci sono ${t} persone. ${N} è ${il(IT.ordNum(k, fem), { g: fem ? "f" : "m" })} partendo da davanti. A che posto è partendo dal fondo?`,
  fila_s: (t, k, r, fem) => `Dietro di ${fem ? "lei" : "lui"} ${vb(t - k, "c’è", "ci sono")} ${t} − ${k} = ${qty(t - k, "persona")}. Partendo dal fondo, quindi, è al posto numero ${t - k} + 1 = <b>${r}</b>.`,
  // m3.sumaresta
  op_q: e => `Calcola <b>${e}</b>.`,
  op_s: (add, r) => `Sommo in colonna, cominciando dalle unità, e riporto 1 quando una colonna dà 10 o più. Risultato: <b>${r}</b>.`,
  su_col: (p, x, y, carry, s, last) => {
    const t = [x, y].filter(z => z !== null).concat(carry ? [1] : []), col = cap(COL[p]);
    if (t.length === 1 && !carry) return `${col}: c’è solo ${un(s)}. Scrivo <b>${s}</b>.`;
    const conto = t.length > 1 ? `${t.join(" + ")} = ${s}` : `c’è solo il riporto, ${s}`;
    return `${col}: ${conto}. ${s < 10 ? `Scrivo <b>${s}</b>` : last ? `Non ci sono altre colonne, quindi scrivo <b>${s}</b>` : `Scrivo <b>${s % 10}</b> e riporto 1`}.`;
  },
  suma_s: (st, r) => `Sommo in colonna, cominciando dalle unità. Se una colonna dà 10 o più, scrivo le unità di quel risultato e riporto 1 nella colonna a sinistra.<br>${st.join("<br>")}<br>Risultato: <b>${r}</b>.`,
  // Sottrazione con il prestito, come nella lezione. carry: da questa colonna si è già preso 1; se in alto c’era 0, adesso sono 9.
  // z: quanti zeri ci sono subito a sinistra (il prestito li attraversa)
  rs_col: (p, top, b0, has, carry, borrow, r, lead, z) => {
    const col = cap(COL[p]), nove = carry && top === 0, t = nove ? 9 : carry ? top - 1 : top;
    const pre = nove ? "adesso sono 9. " : carry ? `${il(top)} è diventato ${t}. ` : "";
    if (!has) return `${col}: ${pre}${lead ? "Uno 0 a sinistra non si scrive" : `${pre ? "Sotto" : "sotto"} non c’è niente: scrivo <b>${t}</b>`}.`;
    if (borrow && !nove) {
      const Z = Array.from({ length: z }, (_, i) => ORD[p + 1 + i]), da = p + 1 + z;
      const cambio = z ? `, e non ci sono ${IT.and(Z, "né")}. Prendo in prestito 1 ${UNO[da]} e ${da === 4 ? "la" : "lo"} cambio con ${IT.and(Z.map(w => `9 ${w}`).reverse().concat(`10 ${ORD[p]}`))}` : `. Prendo in prestito 1 ${UNO[da]}`;
      return `${col}: ${pre}${t} − ${b0} non si può${cambio}: ${t} + 10 = ${t + 10}. ${t + 10} − ${b0} = <b>${r}</b>.`;
    }
    return `${col}: ${pre}${t} − ${b0} = ${lead ? "0 (uno 0 a sinistra non si scrive)" : `<b>${r}</b>`}.`;
  },
  resta_s: (st, a, b, r) => `Sottraggo in colonna, cominciando dalle unità. Se la cifra in alto è più piccola di quella in basso, prendo in prestito 1 dalla colonna a sinistra.<br>${st.join("<br>")}<br>${a} − ${b} = <b>${r}</b>. Prova: ${r} + ${b} = ${a}.`,
  // m3.estimar
  est_q: (e, p) => `Stima <b>${e}</b> arrotondando ogni numero ${p}.`,
  est_s: (a, b, add, e, x) => `Arrotondo i due numeri: ${a} ${add ? "+" : "−"} ${b} = <b>${e}</b>. (Il risultato esatto è ${x}: ${e === x ? "la stima è proprio uguale!" : "la stima ci va vicino."})`,
  // m3.problemas
  pb_q: sistema([
    (N, a, b, c) => `Una biblioteca ha ${a} libri. Lunedì ne presta ${b} e martedì ${c}. Quanti libri restano sugli scaffali?`,
    (N, n, p, pay) => `${N} compra ${n} biglietti del cinema da ${p} € l’uno e paga con una banconota da ${pay} €. Quanti euro riceve di resto?`,
    (a, b) => `Una fattoria raccoglie ${a} kg di patate il primo anno e ${b} kg in più il secondo anno. Quanti chili raccoglie in tutto nei due anni?`,
    (f, m, g) => `In un teatro ci sono ${f} file da ${m} poltrone. ${vb(g, "1 poltrona è occupata", `${g} poltrone sono occupate`)}. Quante poltrone sono libere?`]),
  pb_s: sistema([
    (a, b, c, p, r) => `Dopo lunedì restano ${a} − ${b} = ${p} libri. Dopo martedì ne ${vb(r, "resta", "restano")} ${p} − ${c} = <b>${r}</b>.`,
    (n, p, t, pay, r) => `I biglietti costano ${n} × ${p} = ${t} €. Il resto è ${pay} − ${t} = <b>${r} €</b>.`,
    (a, b2, r) => `Il secondo anno raccoglie ${b2} kg. In tutto: ${a} + ${b2} = <b>${r} kg</b>.`,
    (f, m, t, g, r) => `In tutto ci sono ${f} × ${m} = ${t} poltrone. Libere: ${t} − ${g} = <b>${r}</b>.`]),
  // m3.mult1, m3.mult10, m3.mult2, m3.probmult
  mu_col: (p, x, b, carry, v, last) => {
    const conto = carry ? `${x} × ${b} = ${x * b}, più ${il(carry)} del riporto: ${v}` : `${x} × ${b} = ${v}`;
    return `${cap(COL[p])}: ${conto}. ${last ? `Non ci sono altre cifre, quindi scrivo <b>${v}</b>` : v >= 10 ? `Scrivo <b>${v % 10}</b> e riporto ${Math.floor(v / 10)}` : `Scrivo <b>${v}</b>`}.`;
  },
  mult1_s: (st, r) => `Moltiplico ogni cifra, cominciando dalle unità. Se ottengo 10 o più, scrivo le unità e riporto le decine: le aggiungo dopo aver moltiplicato la cifra seguente.<br>${st.join("<br>")}<br>Risultato: <b>${r}</b>.`,
  m10_s: (z, a, r) => `Quando moltiplico per 1${"0".repeat(z)}, ogni cifra di ${a} si sposta di ${z === 1 ? "un posto" : `${parole(z)} posti`} a sinistra e ${z === 1 ? "la casella vuota si riempie con uno zero: aggiungo uno zero" : `le ${parole(z)} caselle vuote si riempiono di zeri: aggiungo ${parole(z)} zeri`} alla fine. <b>${r}</b>.`,
  m10r_s: (d, b, p, nz, a, r) => `${a} ${vb(d, "è", "sono")} ${qty(d, nz === 1 ? "decina" : "centinaio")}. Moltiplico senza ${nz === 1 ? "lo zero" : "gli zeri"}: ${d} × ${b} = ${p}. Poi aggiungo ${nz === 1 ? "lo zero" : "i due zeri"} ${il(a, { p: "di" })}: <b>${r}</b>.`,
  mult2_s: (a, d, u, pu, pd, r) => u ? `Moltiplico per le unità: ${a} × ${u} = ${pu}. Poi per le decine: ${a} × ${d}0 = ${pd}. Sommo i prodotti parziali: ${pu} + ${pd} = <b>${r}</b>.`
    : `Moltiplico senza lo zero: ${a} × ${d} = ${a * d}. Poi aggiungo lo zero ${il(`${d}0`, { p: "di" })}: <b>${r}</b>.`,
  // [cosa, contenitore, (femminile: lo sa la grammatica), quante ce ne sono in ognuno]
  paq: [["matita", "scatola", 1, [12, 24, 36, 48]], ["uovo", CARTONE, 0, [6, 12]], ["uovo", "vassoio", 0, [30]], ["figurina", BUSTINA, 1, [5, 6, 8, 10]],
    ["bottiglia", "cassa", 1, [6, 12, 24]], ["biscotto", "pacchetto", 0, [12, 16, 20, 24, 30, 36]], ["libro", "scaffale", 0, [15, 20, 25, 30, 35, 40]], [POLTRONA, "fila", 1, [14, 16, 18, 20, 22, 24]]],
  pmq: (n, cont, per, obj) => `${vb(n, "C’è", "Ci sono")} ${qty(n, cont)} con ${qty(per, obj)}${n === 1 ? "" : IT.gender(cont) === "f" ? " ciascuna" : " ciascuno"}. ${quanti(obj)} ci sono in tutto?`,
  pms: (n, cont, per, a, b, steps) => `Ci sono ${n} gruppi uguali (${qty(n, cont)}) da ${per}: è una moltiplicazione. ${a === b ? "In colonna" : "In colonna metto in alto il numero più grande"}: ${a} × ${b}.<br>${steps}`,
  // m3.reparto, m3.exacta, m3.div1, m3.prueba
  objs: [["caramella", 1], ["biglia", 1], ["figurina", 1], ["biscotto", 0], ["adesivo", 0], ["matita", 1], ["fragola", 1]],
  rep_q: (N, n, obj, k) => `${N} distribuisce ${qty(n, obj)} tra ${k} amici in parti uguali. ${quanti(obj)} riceve ciascuno?`,
  rep_s: (n, k, r, obj) => `${n} : ${k} = ${r}, perché ${k} × ${r} = ${n}. Ciascuno riceve <b>${qty(r, obj)}</b>.`,
  agr_q: (N, n, obj, k) => `${N} ha ${qty(n, obj)} e ${IT.gender(obj, 2) === "f" ? "le" : "li"} mette in sacchetti da ${k}. Quanti sacchetti riempie?`,
  agr_s: (n, k, r) => `Faccio gruppi da ${k}: ${n} : ${k} = ${r}, perché ${k} × ${r} = ${n}. Si ${vb(r, "riempie", "riempiono")} <b>${qty(r, "sacchetto")}</b>.`,
  ex_q: (D, d) => `La divisione <b>${D} : ${d}</b> è esatta o con resto?`,
  ex_o: ["Esatta", "Con resto"],
  ex_s: (D, d, q, r) => `${D} = ${d} × ${q}${r ? ` + ${r}` : ""}. Quoziente ${q} e resto ${r}: il resto ${r ? "non è 0, quindi è una divisione <b>con resto</b>" : "è 0, quindi è una divisione <b>esatta</b>"}.`,
  div_q: (D, d) => `Fai la divisione <b>${D} : ${d}</b>.`,
  div_f: ["Quoziente", "Resto"],
  dv_dos: (a, d, n) => `${cap(il(d))} ${il(a, { p: "in" })} non ci sta: prendo due cifre, ${n}.`,
  dv_paso: (n, d, q, p, r) => `${cap(il(d))} ${il(n, { p: "in" })} sta <b>${q}</b> ${IT.noun("volta", q)}. ${d} × ${q} = ${p}, resta ${r}.`,
  dv_cero: (n, d) => `${cap(il(d))} ${il(n, { p: "in" })} non ci sta: scrivo <b>0</b> nel quoziente e resta ${n}.`,
  dv_baja: (c, n) => `Abbasso ${il(c)}: ho ${n}.`,
  div1_s: (st, D, d, q, r) => `Divido una cifra alla volta, da sinistra a destra.<br>${st.join("<br>")}<br>Quoziente <b>${q}</b> e resto <b>${r}</b>. Prova: ${d} × ${q}${r ? ` + ${r}` : ""} = ${D}.`,
  pr_q: (d, q, r) => `In una divisione il divisore è ${d}, il quoziente ${q} e il resto ${r}. Qual è il dividendo?`,
  pr_s: (d, q, r, D) => `Dividendo = divisore × quoziente + resto = ${d} × ${q} + ${r} = <b>${D}</b>.`,
  pr2_q: (D, d, q, r) => `Qualcuno dice che ${D} : ${d} fa ${q} con il resto di ${r}. È giusto?`,
  pr2_o: ["Sì", "No"],
  pr2_s: (d, q, r, t, D, wrong) => `Faccio la prova: ${d} × ${q} + ${r} = ${t}. ${wrong ? `Non fa ${D}: <b>no</b>, non è giusto.` : `Fa ${D} e il resto (${r}) è minore del divisore (${d}): <b>sì</b>, è giusto.`}`,
  pr3_s: (d, q, r, D, q2, r2) => `Faccio la prova: ${d} × ${q} + ${r} = ${D}. Fa ${D}, ma il resto (${r}) non è minore del divisore (${d}): ci stava ancora una volta! <b>No</b>, non è giusto. Il risultato giusto è ${q2} con il resto di ${r2}.`,
  // m3.fracdibujo, m3.fracleer, m3.fraccant
  globos: ["rosso", "verde", "giallo"],
  fd_q: "Quale frazione della figura è colorata?",
  frac_hint: "Scrivi la frazione con la barra, per esempio 3/4.",
  fd_s: (n, d) => `La figura ha ${d} parti uguali (denominatore) e ${vb(n, "ce n’è 1 colorata", `ce ne sono ${n} colorate`)} (numeratore): <b>${n}/${d}</b>.`,
  fd2_q: "Quale frazione della figura <b>non</b> è colorata?",
  fd2_s: (n, d) => `La figura ha ${d} parti uguali e ${vb(n, "ce n’è 1 colorata", `ce ne sono ${n} colorate`)}. Le parti non colorate sono ${d} − ${n} = ${d - n}: <b>${d - n}/${d}</b>.`,
  fg_q: (d, n, c) => `Ci sono ${d} palloncini e ${n} ${vb(n, "è", "sono")} ${IT.adj(c, "palloncino", n)}. Quale frazione dei palloncini è ${IT.adj(c, true)}?`,
  fg_s: (d, n, c) => `Il gruppo intero è di ${d} palloncini (denominatore) e ${n} ${vb(n, "è", "sono")} ${IT.adj(c, "palloncino", n)} (numeratore): <b>${n}/${d}</b>.`,
  fq_ctx: [
    (n, d, N) => `Hai ${N} figurine e ne regali ${iF(n, d)}. Quante figurine regali?`,
    (n, d, N) => `Nell’orto ci sono ${N} fragole mature e ne raccogliete ${iF(n, d)}. Quante fragole raccogliete?`,
    (n, d, N) => `Un libro ha ${N} pagine e Nora ne ha già ${n === 1 ? "letto" : "letti"} ${iF(n, d)}. Quante pagine ha letto?`,
    (n, d, N) => `Sull’autobus ci sono ${N} bambini e ${iF(n, d)} di loro ${n === 1 ? "porta" : "portano"} il berretto. Quanti bambini portano il berretto?`,
    (n, d, N) => `In un sacchetto ci sono ${N} caramelle e ne dai ${iF(n, d)} ai tuoi amici. Quante caramelle dai?`],
  fname: (n, d) => IT.frac(n, d),
  fl_q: w => `Scrivi in cifre la frazione <b>${w}</b>.`,
  fl2_q: (n, d) => `Come si legge la frazione <b>${n}/${d}</b>?`,
  fl_s: (w, n, d) => `<b>${n}/${d}</b> si legge <b>${w}</b>: il numeratore (${n}) si legge ${n === 1 ? "«un»" : "come un numero"} e il denominatore (${d}) dà il nome alle parti.`,
  fq_q: (n, d, N) => n === 1 ? `Quanto fa <b>1/${d} di ${N}</b>?` : `Quanto fanno <b>${iF(n, d)} di ${N}</b>?`,
  fq_s: (N, d, p, n, r, c) => {
    const R = `<b>${c == null ? r : qty(r, ["figurina", "fragola", "pagina", "bambino", "caramella"][c])}</b>`;
    return n === 1 ? `Divido per il denominatore: ${N} : ${d} = ${R}.` : `Prima divido per il denominatore: ${N} : ${d} = ${p}. Poi moltiplico per il numeratore: ${p} × ${n} = ${R}.`;
  },
  // m3.longitud, m3.masa, m3.capacidad
  conv_q: (v, a, b) => String(v) === "1" ? `A quanti <b>${MIS[b]}</b> corrisponde <b>1 ${a}</b>?` : `Quanti <b>${MIS[b]}</b> sono <b>${v} ${a}</b>?`,
  conv_s: (a, f, b, v, r) => String(v) === "1" ? `1 ${a} = <b>${r} ${b}</b>.` : `1 ${a} = ${f} ${b}, quindi ${v} ${a} = ${v} × ${f} = <b>${r} ${b}</b>.`,
  conv2_s: (a, f, b, v, r) => `1 ${a} = ${f} ${b}, quindi ${v} ${b} = ${v} : ${f} = <b>${r} ${a}</b>.`,
  gr_w: ["mezzo chilo", "un quarto di chilo", "tre quarti di chilo", "un chilo e mezzo"],
  gr_q: w => `A quanti grammi ${/^tre/.test(w) ? "corrispondono" : "corrisponde"} <b>${w}</b>?`,
  gr_s: (w, r) => `1 kg = 1000 g, quindi ${w} ${/^tre/.test(w) ? "corrispondono" : "corrisponde"} a <b>${r} g</b>.`,
  bal_q: (a, b) => `Su una bilancia ci sono ${a} g di farina e ${b} g di zucchero. Quanti grammi mancano per arrivare a 1 kg?`,
  bal_s: (a, b, s, r) => `Ci sono ${a} + ${b} = ${s} g. Poiché 1 kg = 1000 g, mancano 1000 − ${s} = <b>${r} g</b>.`,
  ml_w: ["mezzo litro", "un quarto di litro", "un litro e mezzo", "tre quarti di litro"],
  ml_q: w => `A quanti millilitri ${/^tre/.test(w) ? "corrispondono" : "corrisponde"} <b>${w}</b>?`,
  ml_s: (w, r) => `1 L = 1000 mL, quindi ${w} ${/^tre/.test(w) ? "corrispondono" : "corrisponde"} a <b>${r} mL</b>.`,
  vasos_q: (L, b) => `Quanti bicchieri da ${b} mL si riempiono con una caraffa da ${qty(L, "litro")}?`,
  vasos_s: (L, ml, b, r) => `${L} L = ${ml} mL. ${ml} : ${b} = ${r}: ${vb(r, "si riempie", "si riempiono")} <b>${qty(r, "bicchiere")}</b>.`,
  mc_q: (a, g, b, p) => `Quanti <b>${MIS[p]}</b> sono <b>${a} ${g} e ${b} ${p}</b>?`,
  mc_s: (a, g, b, p, f, af, r) => `1 ${g} = ${f} ${p}${a === 1 ? "" : `, quindi ${a} ${g} = ${a} × ${f} = ${af} ${p}`}. Aggiungo ${b === 1 ? `1 ${p}` : il(`${b} ${p}`, { pl: true })}: ${af} + ${b} = <b>${r} ${p}</b>.`,
  mc2_q: (v, p, g) => `Scrivi <b>${v} ${p}</b> in ${g} e ${p}.`,
  mc2_s: (v, p, g, f, a, af, b) => `1 ${g} = ${f} ${p}. In ${v} ${p} ${vb(a, "c’è", "ci sono")} ${a} ${g} (${af} ${p}) e restano ${b} ${p}: <b>${a} ${g} e ${b} ${p}</b>.`,
  mc_w: ["Quale lunghezza è maggiore", "Quale peso è maggiore", "Quale capacità è maggiore"],
  mc_igual: "Sono uguali",
  mc3_q: (w, a, b) => `${w}: <b>${a}</b> o <b>${b}</b>?`,
  mc3_s: (a, g, af, p, v, good) => `Per confrontare, scrivo le due misure con la stessa unità: ${a} ${g} = ${af} ${p}, e l’altra è ${v} ${p}. La maggiore è <b>${good}</b>.`,
  // m3.dinero: [cosa, prezzo minimo e massimo in centesimi]
  papeleria: [["un quaderno", 120, 450], ["una penna", 50, 250], ["una gomma", 30, 120], ["una matita", 40, 150], ["un astuccio", 300, 900],
    ["una cartellina", 150, 400], ["un pennarello", 80, 250], ["un righello", 80, 300], ["un temperamatite", 50, 200], ["una colla stick", 100, 300]],
  juguetes: [["Uno yo-yo", 150, 450], ["Una palla", 300, 900], ["Un puzzle", 500, 1500], ["Un fumetto", 300, 900], ["Un aquilone", 600, 1600], ["Un libro di fiabe", 800, 1900], ["Un gioco di carte", 300, 800]],
  din_q: (x, a, y, b) => `Compri ${x} da ${a} e ${y} da ${b}. Quanto paghi in tutto?`,
  eur_f: "€",
  cent: "Centesimi",
  din_s: (a, b, s, t) => `Sommo separatamente gli euro e i centesimi (100 centesimi = 1 €): in tutto, ${s > 100 && s % 100 ? `${Math.floor(s / 100)} € e ${qty(s % 100, "centesimo")}, cioè ` : ""}<b>${t}</b>.`,
  vuelta_q: (t, a, pay) => `${t} costa ${a} e paghi con una banconota da ${pay} €. Quanto ti danno di resto?`,
  vsalto: (x, y, d) => `da ${x} a ${y}, ${d}`,
  vuelta_s: (js, sum, e, c, t) => `Conto in avanti, a salti, dal prezzo fino a quello che pago: ${js.join("; ")}. ${js.length > 1 ? `Sommo i salti: ${sum} = ${[e && `${e} €`, c && qty(c, "centesimo")].filter(Boolean).join(" e ")}. ` : ""}Ti danno <b>${t}</b> di resto.`,
  // m3.angulos, m3.rectas, m3.poligonos
  ang_q: "Che tipo di angolo è?",
  angr_q: h => `Quale angolo formano le lancette dell’orologio ${h === 1 ? "all’una" : `alle ${h}`} in punto?`,
  angr_s: (h, d, c) => `La lancetta lunga è sul 12 e quella corta ${il(h, { p: "su" })}: tra le due ${vb(d, "c’è 1 spazio", `ci sono ${d} spazi`)} da un numero all’altro (dalla parte più corta). ` + ["Le lancette sono più chiuse dell’angolo di un foglio: <b>acuto</b>.", "Le lancette formano un angolo come quello di un foglio (un quarto di giro): <b>retto</b>.", "Le lancette sono più aperte dell’angolo di un foglio: <b>ottuso</b>."][c],
  angc_q: big => `Quale di questi tre angoli è il più <b>${big ? "aperto" : "chiuso"}</b>?`,
  angc_s: (big, l) => `Quello che conta è quanto sono aperti i lati, non quanto sono lunghi né come è girato l’angolo. Il più ${big ? "aperto" : "chiuso"} è l’angolo <b>${l}</b>.`,
  ang_o: ["Acuto", "Retto", "Ottuso"],
  ang_s: ["È più chiuso dell’angolo di un foglio: <b>acuto</b>.", "È come l’angolo di un foglio (lo segna il quadratino): <b>retto</b>.", "È più aperto dell’angolo di un foglio: <b>ottuso</b>."],
  rec_q: "Come sono queste due rette?",
  rec_o: ["Parallele", "Perpendicolari", "Incidenti, ma non perpendicolari"],
  rec_s: ["Non si incontrano mai, anche se le allungo: sono <b>parallele</b>.", "Si incontrano e formano angoli retti: sono <b>perpendicolari</b>.", "Si incontrano, ma non formano angoli retti: sono <b>incidenti, ma non perpendicolari</b>."],
  el_w: ["lati", "vertici", "angoli"],
  el_q: w => `Quanti <b>${w}</b> ha questo poligono?`,
  el_s: (n, w) => `Ha <b>${n} ${w}</b>. In un poligono c’è lo stesso numero di lati, di vertici e di angoli.`,
  // m3.triangcuad: il quadrato è anche un rettangolo e un rombo, perciò si chiede il nome più preciso
  cu_q: "Qual è il nome <b>più preciso</b> di questo quadrilatero?",
  cu_o: ["Quadrato", "Rettangolo", "Rombo", "Trapezio", "Quadrilatero qualunque"],
  cu_s: ["4 lati uguali e 4 angoli retti (i quadratini): <b>quadrato</b>. Anche se è girato, resta un quadrato.", "4 angoli retti (i quadratini), ma i lati non sono tutti uguali: <b>rettangolo</b>.", "4 lati uguali, ma senza angoli retti: <b>rombo</b>.", "Solo due lati sono paralleli: <b>trapezio</b>.", "Nessun lato è parallelo a un altro: <b>quadrilatero qualunque</b>."],
  tr_q: s => `I lati di un triangolo misurano ${IT.and(s.split(", "))}. Che tipo di triangolo è?`,
  tr_o: ["Equilatero", "Isoscele (solo due lati uguali)", "Scaleno"],
  tr_s: ["I tre lati sono uguali: <b>equilatero</b>.", "Solo due lati sono uguali: <b>isoscele</b>.", "I tre lati sono tutti diversi: <b>scaleno</b>."],
  // m3.perimetro
  per_rect_q: "Qual è il perimetro di questo rettangolo, in cm?",
  per_q: s => `I lati di un poligono misurano ${IT.and(s.split(", "))}. Qual è il suo perimetro, in cm?`,
  regn: ["Un triangolo equilatero", "Un quadrato", "Un pentagono", "Un esagono"],
  per_reg_q: (w, a) => `${w} ha tutti i lati uguali, di ${a} cm ciascuno. Qual è il suo perimetro, in cm?`,
  per_s: (sum, r) => `Il perimetro è la somma di tutti i lati: ${sum} = <b>${r} cm</b>.`,
  // m3.probable (il colore della pallina, al femminile)
  col: ["rossa", "blu", "verde"],
  colpl: ["rosse", "blu", "verdi"],
  pb2_q: (a, b) => `Estrai una pallina senza guardare. È più probabile estrarre una pallina ${a} o una ${b}?`,
  pb2_o: ["Più probabile la prima", "Più probabile la seconda", "Sono ugualmente probabili"],
  pb2_s: (a, na, b, nb, k) => {
    const c = (n, x) => n === 1 ? x : S.colpl[S.col.indexOf(x)], no = x => `Estrarre una pallina ${x} è <b>impossibile</b>.`;
    const txt = !na && !nb ? `Non c’è nessuna pallina ${a} e nessuna ${b}. ` : !na ? `Non c’è nessuna pallina ${a} e ${vb(nb, "c’è", "ci sono")} ${qty(nb, "pallina")} ${c(nb, b)}. `
      : `${vb(na, "C’è", "Ci sono")} ${qty(na, "pallina")} ${c(na, a)} e ${nb ? `${na === 1 && nb > 1 ? "ce ne sono " : ""}${nb} ${c(nb, b)}` : `nessuna ${b}`}. `;
    const di = x => `È <b>più probabile</b> estrarre una pallina ${x}`, piu = na && nb ? ": ce ne sono di più." : ".";
    return txt + (k === 2 ? `Ce n’è lo stesso numero di ogni colore: sono <b>ugualmente probabili</b>${na ? "" : ", anzi, sono tutte e due impossibili"}.` : `${di(k ? b : a)}${piu}${na && nb ? "" : ` ${no(k ? a : b)}`}`);
  },
  // m3.series, m3.patron, m3.escondido
  SR: {
    sig_q: s => `Quale numero viene dopo? <b>${s}, …</b>`,
    sig_s: (t, s, up, r) => `Da ${t[0]} a ${t[1]} ci sono ${s}; da ${t[1]} a ${t[2]}, ${s}; da ${t[2]} a ${t[3]}, ${s}. La regola è <b>${up ? "aggiungere" : "togliere"} ${s}</b>: ${t[3]} ${up ? "+" : "−"} ${s} = <b>${r}</b>.`,
    falta_q: s => `Quale numero manca? <b>${s}</b>`,
    falta_s: (a, s, up, r, b) => `La regola è ${up ? "aggiungere" : "togliere"} ${s}: ${a} ${up ? "+" : "−"} ${s} = <b>${r}</b>. Controllo: ${r} ${up ? "+" : "−"} ${s} = ${b}.`,
    regla_q: s => `Qual è la regola della successione <b>${s}</b>?`,
    sumar: s => `Aggiungere ${s}`,
    restar: s => `Togliere ${s}`,
    por2: "Moltiplicare per 2",
    regla_s: (t, s, up) => `Ogni numero è ${s} in ${up ? "più" : "meno"} del precedente: ${t[0]} ${up ? "+" : "−"} ${s} = ${t[1]}, ${t[1]} ${up ? "+" : "−"} ${s} = ${t[2]}… La regola è <b>${up ? "aggiungere" : "togliere"} ${s}</b>.`,
    doble_s: t => `${t[0]} × 2 = ${t[1]}, ${t[1]} × 2 = ${t[2]}, ${t[2]} × 2 = ${t[3]}… Ogni numero è il doppio del precedente: <b>moltiplicare per 2</b>. (Non si aggiunge sempre lo stesso numero: controlla tutti i salti.)`,
    doble2_s: (t, r) => `Ogni numero è il doppio del precedente: ${t[0]} × 2 = ${t[1]}, ${t[1]} × 2 = ${t[2]}, ${t[2]} × 2 = ${t[3]}. Quello che viene dopo è il doppio di ${t[3]}: ${t[3]} × 2 = <b>${r}</b>.`,
    cols: ["rossa", "blu", "verde", "gialla"],   // la perlina
    pulsera_q: n => `Tua sorella fa un braccialetto e ripete sempre lo stesso pezzetto. Di che colore sarà la perlina numero <b>${n}</b>?`,
    pulsera_s: (nuc, L, ends, n, r, c) => `Il modulo ha ${L} perline (${nuc}) e si ripete. ${ends ? `I moduli finiscono con le perline ${IT.and(String(ends).split(", "))}. ` : ""}La perlina ${n} è la ${IT.ordNum(r, true)}${r === L ? " (l’ultima)" : ""} di un modulo: è <b>${c}</b>.`,
    torre_q: k => `Guarda come crescono le torri. Se continuano così, quanti cubi avrà la torre numero ${k}?`,
    torre_s: (d, list, k, r) => `Ogni torre ha ${qty(d, "cubo")} in più della precedente: ${list}. Nella torre ${k} ci sono <b>${qty(r, "cubo")}</b>.`,
    esc_q: e => `Quale numero va nella casella? <b>${e}</b>`,
    salto: (a, t, x, b, y, r) => `Cerco quanto manca a ${a} per arrivare a ${b}: da ${a} a ${t} ${vb(x, "c’è", "ci sono")} ${x}, e da ${t} a ${b} ${vb(y, "c’è", "ci sono")} ${y}. In tutto, ${x} + ${y} = <b>${r}</b>.`,
    directo: (a, b, r) => `Cerco quanto manca a ${a} per arrivare a ${b}: ${b} − ${a} = <b>${r}</b>.`,
    resta_s: (a, b, r) => `Avevo ${b}, ho tolto qualcosa e mi restano ${a}: ho tolto la distanza da ${a} a ${b}. ${b} − ${a} = <b>${r}</b>.`,
    quita_s: (x, a, b) => `Avevo un numero, ho tolto ${x} e mi restano ${a}: prima di togliere avevo ${a} + ${x} = <b>${b}</b>.`,
    comp: e => `Controllo: ${e}.`,
  },
  // m3.tablas
  TB: {
    hueco_q: e => `Quale numero va nella casella? <b>${e}</b>`,
    hueco_s: (t, m, p) => `Cerco nella tabellina ${il(t, { p: "di" })} il numero che dà ${p}: ${t} × <b>${m}</b> = ${p}.`,
    hueco2_s: (t, m, p) => `Cerco nella tabellina ${il(t, { p: "di" })}: ${t} × ${m} = ${p}. L’ordine non cambia il risultato, quindi <b>${m}</b> × ${t} = ${p}.`,
    // [chi ha o contiene, cosa, quante]
    grupos: [["ragno", "zampa", 8], ["triciclo", "ruota", 3], ["macchina", "ruota", 4], ["mano", "dito", 5], [CARTONE, "uovo", 6], ["settimana", "giorno", 7],
      ["tavolo", "sedia", 4], ["sacchetto", "caramella", 9], [BUSTINA, "figurina", 5], [TRIFOGLIO, "foglia", 3], ["pacco", "yogurt", 4], ["polpo", "braccio", 8]],
    grupos_q: (g, w, per, obj) => {
      if (w === "tavolo") return `Intorno a ogni tavolo ci sono ${qty(per, obj)}. ${quanti(obj)} ci sono intorno a ${qty(g, w)}?`;
      return [CARTONE, "sacchetto", BUSTINA, "pacco"].includes(w) ? `In ogni ${IT.noun(w)} ci sono ${qty(per, obj)}. ${quanti(obj)} ci sono in ${qty(g, w)}?` : `Ogni ${IT.noun(w)} ha ${qty(per, obj)}. ${quanti(obj)} ${vb(g, "ha", "hanno")} in tutto ${qty(g, w)}?`;
    },
    grupos_s: (g, per, obj) => `${vb(g, "È 1 gruppo", `Sono ${g} gruppi`)} da ${per}: ${g} × ${per} = <b>${qty(g * per, obj)}</b>.`,
    noesta_q: t => `Quale di questi numeri <b>non</b> è nella tabellina ${il(t, { p: "di" })}?`,
    noesta_s: (t, out, k, lo, hi) => `Nella tabellina ${il(t, { p: "di" })}, ${t} × ${k} = ${lo} e ${t} × ${k + 1} = ${hi}. ${cap(il(`<b>${out}</b>`))} sta in mezzo: non è nella tabellina. Gli altri sì.`,
    // [cose A, cose B, nome breve A, nome breve B] da combinare
    comb: [["magliette", "paia di pantaloni", "magliette", "pantaloni"], ["gusti di gelato", "tipi di cono", "gusti", "coni"], ["tipi di pane", "ripieni", "pani", "ripieni"], ["berretti", "sciarpe", "berretti", "sciarpe"]],
    comb_q: (x, a, y, b) => `Hai ${x} ${a} e ${y} ${b}. Quante combinazioni diverse puoi fare, se scegli una cosa di ogni tipo?`,
    comb_s: (x, a, y, b, r) => `Con ${a === "magliette" ? "ognuna delle" : "ognuno dei"} ${x} ${a} posso scegliere tra ${y} ${b}: sono ${x} gruppi da ${y}. ${x} × ${y} = <b>${r} combinazioni</b>.`,
    veces: ["il doppio", "il triplo", "il quadruplo"],
    cosas: [["figurina"], ["biglia"], ["adesivo"], ["libro"], ["euro"]],
    veces_q: (N, base, obj, M, v) => `${N} ha ${qty(base, obj)} e ${M} ne ha ${v}. ${quanti(obj)} ha ${M}?`,
    veces_s: (v, k, base, obj) => `${cap(v)} vuol dire ${k} volte lo stesso numero: ${k} × ${base} = <b>${qty(k * base, obj)}</b>.`,
  },
  // m3.mental
  MN: {
    q: e => `Calcola a mente: <b>${e}</b>.`,
    nueve_s: (add, n, r10, a, mid, r) => add ? `Aggiungere ${n} è come aggiungere ${r10} e togliere 1: ${a} + ${r10} = ${mid} e ${mid} − 1 = <b>${r}</b>.` : `Togliere ${n} è come togliere ${r10} e rimettere 1: ${a} − ${r10} = ${mid} e ${mid} + 1 = <b>${r}</b>.`,
    cent_s: (A, a, b, add, r, R) => `Conto in piastre da cento: ${A} sono ${a} piastre. ${add ? `Ne aggiungo ${b}` : `Ne tolgo ${b}`}: ${a} ${add ? "+" : "−"} ${b} = ${r} piastre da cento, cioè <b>${R}</b>.`,
    desc_s: (a, b, d, u, m, r) => `Scompongo ${il(b)} in ${d} + ${u}. Prima le decine: ${a} + ${d} = ${m}. Poi le unità: ${m} + ${u} = <b>${r}</b>.`,
    salto: (x, y, n) => `da ${x} a ${y} ${vb(n, "c’è", "ci sono")} ${n}`,
    contar_s: (jumps, sum, r) => `Conto in avanti dal numero più piccolo, saltando ai numeri tondi: ${jumps.join("; ")}. Sommo i salti: ${sum} = <b>${r}</b>.`,
    par_s: (x, y, m, t, r) => `Cerco la coppia che dà ${t}: ${x} + ${y} = ${t}. Poi aggiungo il numero che resta: ${t} + ${m} = <b>${r}</b>.`,
  },
  // m3.cuerpos
  CU: {
    fam_q: "Questo solido è un poliedro o un solido rotondo?",
    fam_o: ["Poliedro", "Solido rotondo"],
    nom: { cube: "un cubo", prism: "un prisma", pyramid: "una piramide", cylinder: "un cilindro", cone: "un cono", sphere: "una sfera" },
    fam_s: (n, poly) => poly ? `È ${n}: tutte le sue facce sono piane. È un <b>poliedro</b>.` : `È ${n}: ha una superficie curva. È un <b>solido rotondo</b>.`,
    // [domanda, 0 prisma · 1 piramide]
    pp: [["Un poliedro ha due basi uguali, una di fronte all’altra, e le facce ai lati sono rettangoli. È un prisma o una piramide?", 0],
      ["Un poliedro ha una sola base e le facce ai lati sono triangoli che si incontrano in una punta. È un prisma o una piramide?", 1],
      ["Che forma ha una scatola da scarpe?", 0], ["Che forma ha un cartone di latte?", 0], ["Che forma ha il tetto a punta di una torre, con la base quadrata?", 1],
      ["Che forma ha una tenda da campeggio fatta come una casetta, con un triangolo davanti e uno uguale dietro?", 0], ["Che forma hanno le piramidi d’Egitto?", 1],
      ["Che forma ha una barretta di cioccolato con due basi triangolari?", 0], ["Che forma ha un fermacarte a base quadrata che finisce a punta?", 1]],
    pp_q: t => t,
    pp_o: ["Prisma", "Piramide"],
    pp_s: ["Ha due basi uguali, una di fronte all’altra, e le facce ai lati sono rettangoli: è un <b>prisma</b>.", "Ha una sola base e le facce ai lati sono triangoli che si incontrano in una punta: è una <b>piramide</b>."],
    // [nome, disegno (o null), è un prisma, lati della base]
    tabla: [["un cubo", "cube", true, 4], ["un prisma a base rettangolare, come una scatola da scarpe", "prism", true, 4], ["una piramide a base quadrata", "pyramid", false, 4],
      ["un prisma a base triangolare", null, true, 3], ["una piramide a base triangolare", null, false, 3], ["una piramide a base pentagonale", null, false, 5], ["un prisma a base pentagonale", null, true, 5]],
    elem: ["facce", "spigoli", "vertici"],
    cuenta_q: (e, n) => `${e === "facce" ? "Quante" : "Quanti"} <b>${e}</b> ha ${n}?`,
    cuenta_s: (w, name, pri, n, r) => {
      const R = `<b>${r} ${["facce", "spigoli", "vertici"][w]}</b>`;
      return `${cap(name.split(",")[0])}: ${(pri ? [`2 basi (una sopra e una sotto) e ${n} facce ai lati, una per ogni lato della base: 2 + ${n} = ${R}`, `${n} spigoli sopra, ${n} sotto e ${n} verticali: ${n} + ${n} + ${n} = ${R}`, `${n} vertici sopra e ${n} sotto: ${n} + ${n} = ${R}`]
        : [`la base e ${n} triangoli, uno per ogni lato della base: 1 + ${n} = ${R}`, `${n} spigoli sulla base e ${n} che salgono fino alla punta: ${n} + ${n} = ${R}`, `${n} vertici sulla base e 1 in alto: ${n} + 1 = ${R}`])[w]}.`;
    },
  },
  // m3.calendario (il foglio comincia da lunedì; sabato e domenica in rosso)
  CA: {
    dias: ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"],
    letras: ["L", "M", "M", "G", "V", "S", "D"],
    meses: MESI,
    sem_q: n => `Quanti giorni ci sono in ${qty(n, "settimana")}?`,
    sem_s: n => `Ogni settimana ha 7 giorni: ${n} × 7 = <b>${7 * n} giorni</b>.`,
    anos_q: n => `Quanti mesi ci sono in ${qty(n, "anno")}?`,
    anos_s: n => `Un anno ha 12 mesi: ${n} × 12 = <b>${12 * n} mesi</b>.`,
    dias_q: d => `Quante settimane sono ${qty(d, "giorno")}?`,
    dias_s: n => `Ogni settimana ha 7 giorni e ${n} × 7 = ${7 * n}: ${vb(n, "è", "sono")} <b>${qty(n, "settimana")}</b>.`,
    medio_q: "Quanti mesi ci sono in mezzo anno?",
    medio_s: "Mezzo anno è la metà di 12 mesi: 12 : 2 = <b>6 mesi</b>.",
    dec_q: n => `Quanti anni ${vb(n, "dura", "durano")} ${qty(n, "decennio|m|decenni")}?`,
    dec_s: n => `Un decennio dura 10 anni: ${n} × 10 = <b>${10 * n} anni</b>.`,
    sig_q: n => `Quanti anni ${vb(n, "dura", "durano")} ${qty(n, "secolo")}?`,
    sig_s: n => `Un secolo dura 100 anni: ${n} × 100 = <b>${100 * n} anni</b>.`,
    mesd_q: (m, feb, bis) => `Quanti giorni ha il mese di ${m}${feb ? ` in un anno ${bis ? "bisestile" : "non bisestile"}` : ""}?`,
    mesd_s: (m, n, feb, bis) => feb ? `Febbraio ha 28 giorni, e 29 negli anni bisestili. Questo anno ${bis ? "è" : "non è"} bisestile: <b>${n} giorni</b>.` : `«Trenta dì conta novembre, con april, giugno e settembre; di ventotto ce n’è uno, tutti gli altri ne han trentuno». ${cap(m)} ha <b>${n} giorni</b>.`,
    semdia_q: (w, d, d2) => `Se oggi è ${w} ${d === 1 ? "1º" : d}, che giorno della settimana sarà ${il(d2)} dello stesso mese?`,
    semdia_s: (w, d, d2, add, r) => `${cap(data(d, "da"))} ${data(d2, "a")} ${vb(add, "passa 1 giorno", `passano ${add} giorni`)}: ${add % 7 === 0 ? `${add === 7 ? "una settimana esatta" : "due settimane esatte"}. È di nuovo <b>${r}</b>` : `conto ${vb(add, "un giorno", `${add} giorni`)} in avanti da ${w}. Sarà <b>${r}</b>`}.`,
    faltan_q: (d1, m1, d2, m2) => `Oggi è ${IT.day(d1, m1)}. Quanti giorni mancano ${IT.day(d2, m2, "a")}?`,
    faltan1_s: (d1, d2) => `${d2} − ${d1} = <b>${qty(d2 - d1, "giorno")}</b>. (Oggi non si conta.)`,
    faltan2_s: (m1, L, d1, d2, m2) => `${cap(m1)} ha ${L} giorni: ${data(d1, "da")} ${data(L, "a")} ${vb(L - d1, "passa", "passano")} ${L} − ${d1} = ${qty(L - d1, "giorno")}. Poi ci ${vb(d2, "è", "sono")} ${qty(d2, "giorno")} di ${m2}: ${L - d1} + ${d2} = <b>${qty(L - d1 + d2, "giorno")}</b>.`.replace("ci è", "c’è"),
    hoja_q: d => `Guarda il foglio del calendario. Che giorno della settimana è ${il(`<b>${d}</b>`)}?`,
    hoja_s: (d, l, w) => `Cerco ${il(d)} e salgo lungo la sua colonna fino alla lettera: ${colonna(l, w)}. È <b>${w}</b>.`,
    cuantos_q: w => `Guarda il foglio del calendario. ${quanti(w)} ci sono in questo mese?`,
    cuantos_s: (w, list, n) => `Cerco la colonna ${IT.prep("di", w)} e conto i suoi numeri: ${IT.and(String(list).split(", "))}. Sono <b>${n}</b>.`,
    primer_q: w => `Guarda il foglio del calendario. Che giorno del mese è ${w === "domenica" ? "la prima" : "il primo"} ${w}?`,
    primer_s: (w, l, d) => `Il primo numero della colonna ${IT.prep("di", w)} (${colonna(l, w)}) è ${il(`<b>${d}</b>`)}.`,
    fecha: (d, m, y) => `${d}/${m}/${y}`,
    fecha_q: f => `Su un invito c’è scritta la data <b>${f}</b>. In quale mese è la festa?`,
    fecha_s: (d, m, mes, y) => `In Italia si scrive prima il giorno, poi il mese e alla fine l’anno: giorno ${d}, mese ${m}, anno ${y}. Il mese ${m} è <b>${mes}</b>.`,
  },
  // m3.estmedidas
  EM: {
    bank_q: w => `Scegli la misura giusta per ${w}.`,
    // [che cosa, risposte (la prima è quella buona), spiegazione]
    bank: [
      ["l’altezza di un palazzo di 5 piani", ["Circa 15 m", "Circa 15 cm", "Circa 15 km"], "Ogni piano è alto circa 3 m: 5 × 3 = 15. Il palazzo è alto <b>circa 15 m</b>."],
      ["la distanza dal tuo paese al paese vicino", ["Circa 8 km", "Circa 8 m", "Circa 8 cm"], "8 m è la lunghezza di un’aula. Tra due paesi ci sono <b>circa 8 km</b>: più o meno due ore a piedi."],
      ["la lunghezza di una matita nuova", ["Circa 18 cm", "Circa 18 m", "Circa 18 mm"], "Una matita è un po’ più lunga di una spanna: <b>circa 18 cm</b>. 18 mm è meno di un dito e 18 m è più di un’aula."],
      ["lo spessore di una moneta da 1 euro", ["Circa 2 mm", "Circa 2 cm", "Circa 2 m"], "Una moneta è molto sottile, come 20 fogli di carta uno sull’altro: <b>circa 2 mm</b>."],
      ["la lunghezza di una formica", ["Circa 5 mm", "Circa 5 cm", "Circa 5 m"], "L’unghia del mignolo è larga circa 1 cm e una formica è lunga la metà: <b>circa 5 mm</b>."],
      ["l’altezza della porta dell’aula", ["Circa 2 m", "Circa 2 cm", "Circa 20 m"], "Un adulto passa senza abbassarsi: la porta è alta <b>circa 2 m</b>, come due passi grandi."],
      ["il peso di una mela", ["Circa 200 g", "Circa 200 kg", "Circa 2 g"], "2 g sono solo 2 graffette e 200 kg sono più di due adulti. Una mela pesa <b>circa 200 g</b>: 5 mele pesano più o meno come un pacco di riso da 1 kg."],
      ["il peso di un bambino di 3ª primaria", ["Circa 30 kg", "Circa 3 kg", "Circa 300 kg"], "3 kg è il peso di un bambino appena nato e 300 kg quello di una moto grande. Un bambino di 8 o 9 anni pesa <b>circa 30 kg</b>."],
      ["il peso di una matita", ["Circa 5 g", "Circa 5 kg", "Circa 500 g"], "Una matita pesa come poche graffette: <b>circa 5 g</b>. 5 kg sarebbero 5 pacchi di riso da 1 kg."],
      ["il peso di un pacco grande di riso", ["Circa 1 kg", "Circa 1 g", "Circa 100 kg"], "Un pacco grande di riso pesa <b>circa 1 kg</b>: è una delle nostre misure di riferimento."],
      ["l’acqua che sta in un secchio per lavare i pavimenti", ["Circa 10 L", "Circa 10 mL", "Circa 1000 L"], "10 mL sono un paio di cucchiaini e 1000 L riempiono un serbatoio enorme. In un secchio ci stanno <b>circa 10 L</b>, come 10 cartoni di latte."],
      ["l’acqua che sta in un bicchiere", ["Circa 250 mL", "Circa 250 L", "Circa 25 mL"], "Un bicchiere è un quarto di litro: <b>circa 250 mL</b>. 250 L non ci stanno nemmeno in una vasca da bagno."],
      ["l’acqua che sta in un cucchiaino", ["Circa 5 mL", "Circa 5 L", "Circa 500 mL"], "Un cucchiaino è molto piccolo: <b>circa 5 mL</b>. 500 mL sono due bicchieri."],
      ["l’acqua che sta in una vasca da bagno", ["Circa 200 L", "Circa 200 mL", "Circa 2 L"], "2 L sono due bottiglie da 1 litro. In una vasca da bagno ci stanno <b>circa 200 L</b>."],
    ],
    sitios: ["al parco", "a casa dei nonni", "in biblioteca", "in piscina"],
    km_q: (m, w) => `A piedi fai 1 km in circa 15 minuti. Ci metti ${m} minuti ad arrivare ${w}. Quanti chilometri hai fatto, più o meno?`,
    km_s: (m, n) => n === 1 ? "15 minuti è proprio il tempo che ci vuole per fare 1 km: hai fatto circa <b>1 km</b>." : `${m} minuti sono ${n} volte 15 minuti: hai fatto circa <b>${n} km</b>.`,
    min_q: n => `A piedi fai 1 km in circa 15 minuti. Quanti minuti ci metti, più o meno, a fare ${n} km?`,
    min_s: n => n === 1 ? "Per fare 1 km ci vogliono circa <b>15 minuti</b>." : `Per fare ${n} km ci vogliono ${n} volte 15 minuti: ${n} × 15 = ${15 * n}, cioè circa <b>${15 * n} minuti</b>.`,
    clip_q: n => `Una graffetta pesa circa 1 g. Quanti grammi pesano, più o meno, ${n} graffette?`,
    clip_s: n => `Ogni graffetta pesa circa 1 g: ${n} graffette pesano circa <b>${n} g</b>.`,
    hojas_q: n => `10 fogli di carta uno sull’altro sono spessi circa 1 mm. Quanti millimetri è spesso, più o meno, un quaderno di ${n} fogli?`,
    hojas_s: n => `Ogni 10 fogli, 1 mm: ${n} fogli sono ${n / 10} gruppi da 10. Il quaderno è spesso circa <b>${n / 10} mm</b>.`,
    pisos_q: n => `Ogni piano di un palazzo è alto circa 3 m. Quanti metri è alto, più o meno, un palazzo di ${n} piani?`,
    pisos_s: n => `${n} × 3 = ${3 * n}: il palazzo è alto circa <b>${3 * n} m</b>.`,
    largos: ["il cortile", "il corridoio della scuola", "la palestra", "il ponte sul fiume"],
    pasos_q: (w, n) => `Un passo grande di un adulto misura circa 1 m. La tua maestra attraversa ${w} con ${n} passi grandi. Quanti metri è ${/^la /.test(w) ? "lunga" : "lungo"}, più o meno?`,
    pasos_s: (w, n) => `Ogni passo grande è circa 1 m: ${n} passi sono circa <b>${n} m</b>.`,
    nombres: ["Leo", "Nora", "Enea", "Alba", "Omar", "Irene"],
    // [che cosa, unità, misura vera (minimo, massimo)]
    medir: [["la lunghezza del banco", "cm", 60, 90], ["la lunghezza della lavagna", "cm", 250, 350], ["la lunghezza del cortile", "m", 25, 45], ["l’acqua che sta in una caraffa", "mL", 1000, 2000], ["il peso di un’anguria", "g", 3000, 6000]],
    quien_q: (w, a, ea, b, eb, real, u) => `${a} e ${b} stimano ${w}. ${a} dice circa ${ea} ${u} e ${b} circa ${eb} ${u}. Poi misurano: sono ${real} ${u}. Chi ha fatto la stima migliore?`,
    quien_s: (real, g, b, u, who) => `La misura vera è ${real} ${u}. Tra ${real} ${u} e ${g} ${u} ${vb(Math.abs(g - real), "c’è", "ci sono")} solo ${Math.abs(g - real)} ${u} di differenza; tra ${real} ${u} e ${b} ${u} ce ne sono ${Math.abs(b - real)}. La stima migliore è quella di <b>${who}</b>: non serve indovinare il numero esatto, basta avvicinarsi.`,
  },
  // m3.movimientos
  MV: {
    movs: ["Una traslazione", "Una rotazione", "Una simmetria"],
    cual_q: "Quale movimento porta il pezzo blu su quello rosso?",
    cual_s: ["Il pezzo rosso è messo come quello blu: ha solo cambiato posto. È una <b>traslazione</b>.", "Il pezzo rosso ha fatto un quarto di giro intorno a un punto: adesso è messo in un altro modo. È una <b>rotazione</b>.", "Il pezzo rosso si vede come in uno specchio: è girato dall’altra parte. È una <b>simmetria</b>."],
    hacia: ["verso destra", "verso sinistra", "verso l’alto", "verso il basso"],
    tras_q: h => `Il pezzo blu è stato traslato ${h} e adesso è al posto di quello rosso. Di quanti quadretti si è spostato?`,
    tras_s: (n, h) => `In una traslazione tutti i punti si spostano allo stesso modo. Scelgo un vertice del pezzo blu e conto fino allo stesso vertice di quello rosso: <b>${qty(n, "quadretto")}</b> ${h}.`,
    vueltas: ["un quarto di giro", "mezzo giro", "tre quarti di giro"],
    vueltasO: ["Mezzo giro", "Tre quarti di giro", "Un giro intero"],
    reloj_q: (h, v, cw) => `La lancetta lunga di un orologio è ${il(h, { p: "su" })} e fa ${v} ${verso3(cw)}. Quale numero indica adesso?`,
    reloj_s: (h, q, cw, e, v) => `Un quarto di giro corrisponde a 3 numeri dell’orologio${q === 1 ? "" : `, quindi ${v} ${q === 3 ? "corrispondono" : "corrisponde"} a ${q} × 3 = ${3 * q} numeri`}. Conto ${3 * q} numeri ${cw ? "in avanti" : "all’indietro"} ${il(h, { p: "da" })} e arrivo ${il(`<b>${e}</b>`, { p: "a" })}.`,
    dirs: ["verso l’alto", "verso destra", "verso il basso", "verso sinistra"],
    dirsO: ["Verso l’alto", "Verso destra", "Verso il basso", "Verso sinistra"],
    bandera_q: (d, v, cw) => `La bandiera punta ${d} e fa ${v} intorno al punto O ${verso3(cw)}. Verso dove punta adesso?`,
    bandera_s: (q, cw, d) => `Conto i quarti di giro ${verso3(cw)}: ${["un quarto", "due quarti, cioè mezzo giro", "tre quarti"][q - 1]}. Adesso punta <b>${d}</b>.`,
    bank_q: w => `Quale movimento riconosci in questo esempio: ${w}?`,
    bank: [["un cassetto, quando lo apri", 0], ["un ascensore che sale", 0], ["una finestra scorrevole, quando la apri", 0], ["un treno su un binario dritto", 0], ["una persona su una scala mobile", 0],
      ["una ruota panoramica", 1], ["la lancetta di un orologio", 1], ["una porta, quando si apre", 1], ["la pala di un mulino a vento", 1], ["il volante di un’auto, quando lo giri", 1],
      ["la tua immagine nello specchio, confrontata con te", 2], ["l’ala destra di una farfalla, confrontata con la sinistra", 2]],
    bank_s: [w => `${cap(w)}${w.includes(", ") ? "," : ""} scivola in linea retta, senza girare: è una <b>traslazione</b>.`, w => `${cap(w)}${w.includes(", ") ? "," : ""} gira intorno a un punto che non si muove: è una <b>rotazione</b>.`, () => "È come vedersi in uno specchio: è una <b>simmetria</b>."],
    cuartos_q: n => `Quanti quarti di giro servono per fare ${n} giri interi?`,
    cuartos_s: n => `In un giro intero ci sono 4 quarti di giro: ${n} × 4 = <b>${4 * n}</b>.`,
    cuantos_q: q => `Fai ${q} quarti di giro di seguito, sempre dalla stessa parte. Di quanto hai girato in tutto?`,
    cuantos_s: q => `Due quarti di giro sono mezzo giro${q >= 3 ? `; tre quarti sono mezzo giro e un altro quarto${q === 4 ? "; quattro quarti sono un giro intero" : ""}` : ""}. Hai fatto <b>${["mezzo giro", "tre quarti di giro", "un giro intero"][q - 2]}</b>.`,
  },
  // m3.plano
  PL: {
    sitios: ["la casa di Mei", "il parco", "la fontana", "la scuola", "il negozio"],
    donde_q: s => `Guarda la mappa. In quale casella si trova ${s}?`,
    donde_s: (s, l, n) => `${cap(con("da", s))} scendo lungo la colonna: è la <b>${l}</b>. Vado di lato lungo la riga: è la <b>${n}</b>. Si trova nella casella <b>${l}${n}</b> (prima la lettera e poi il numero).`,
    que_q: c => `Guarda la mappa. Che cosa c’è nella casella <b>${c}</b>?`,
    que_s: (c, l, n, s) => `Cerco la colonna ${l} e la riga ${n}: in ${c} c’è <b>${s}</b>.`,
    mov: ["verso destra", "verso sinistra", "verso l’alto", "verso il basso"],
    fila: n => `lungo la riga ${n}`,
    columna: l => `lungo la colonna ${l}`,
    robot_q: (c, n, d, by) => `Su una mappa a quadretti, con le colonne dalla A alla F e le righe da 1 (in basso) a 5 (in alto), un robot è nella casella ${c} e avanza di ${qty(n, "casella")} ${d} ${by}. In quale casella arriva?`,
    robot_s: (c, n, d, c2, h) => `${h ? "Cambia la lettera e la riga resta la stessa" : "Cambia il numero e la colonna resta la stessa"}. Avanza di ${qty(n, "casella")} ${d}, senza contare quella di partenza: arriva in <b>${c2}</b>.`,
    rumbo: ["verso l’alto (verso la riga 5)", "verso la destra della mappa (verso la colonna F)", "verso il basso (verso la riga 1)", "verso la sinistra della mappa (verso la colonna A)"],
    rumboO: ["Verso l’alto", "Verso la destra della mappa", "Verso il basso", "Verso la sinistra della mappa"],
    gira_q: (h, right) => `Cammini sulla mappa ${h} e giri a <b>${DESTRA(right)}</b>. Verso dove vai adesso?`,
    gira_s: (h, right, h2, h0) => `Immagina di essere dentro la mappa e di camminare ${h}.${h0 === 2 ? " Vai verso il basso, quindi la tua destra è la sinistra della mappa." : ""} Se giri a ${DESTRA(right)}, vai <b>${h2}</b>.`,
    manoO: ["Alla mia destra", "Alla mia sinistra"],
    mano_q: (facing, r) => `La tua amica è ${facing ? "di fronte a te e ti guarda" : "davanti a te, di spalle (guarda dalla stessa parte in cui guardi tu)"}. Alza la mano <b>${DESTRA(r)}</b>. Da dove sei tu, da quale parte vedi quella mano?`,
    mano_s: (facing, r, seen) => facing ? `Quando qualcuno è di fronte a te, i suoi lati sono al contrario dei tuoi: la sua ${DESTRA(r)} è alla <b>tua ${DESTRA(seen)}</b>.` : `Se guarda dalla stessa parte in cui guardi tu, la sua destra e la sua sinistra sono dalla stessa parte delle tue: vedi la mano alla <b>tua ${DESTRA(seen)}</b>.`,
    giros: { d: "un quarto di giro a destra", i: "un quarto di giro a sinistra", m: "mezzo giro" },
    y: " e poi ",
    clase: ["la lavagna", "la finestra", "il fondo della classe", "la porta"],
    claseO: ["Verso la lavagna", "Verso la finestra", "Verso il fondo della classe", "Verso la porta"],
    clase_q: g => `Il robot della classe guarda verso la lavagna. La finestra è alla sua destra e la porta alla sua sinistra. Fa ${g}. Verso dove guarda adesso?`,
    paso: (t, w, i) => `${i ? "Poi fa" : "Fa"} ${T.PL.giros[t]}: ${i ? `alla fine guarda verso <b>${w}</b>` : `guarda verso ${w}`}.`,
    clase_s: w => `Alla fine guarda verso <b>${w}</b>.`,
    clase1_s: (t, w) => ({ d: `Un quarto di giro a destra: si gira verso la sua destra, dove c’è la finestra. Adesso guarda verso <b>${w}</b>.`,
      i: `Un quarto di giro a sinistra: si gira verso la sua sinistra, dove c’è la porta. Adesso guarda verso <b>${w}</b>.`,
      m: `Mezzo giro: adesso guarda dalla parte opposta alla lavagna, verso <b>${w}</b>.` })[t],
  },
  // m3.encuesta
  EN: {
    // [su che cosa è il sondaggio, risposte possibili]
    temas: [["sul frutto preferito", ["mela", "banana", "fragola", "arancia", "pera"]], ["sull’animale domestico preferito", ["cane", "gatto", "pesce", "uccello", "coniglio"]],
      ["sullo sport preferito", ["calcio", "pallacanestro", "nuoto", "tennis", "pattinaggio"]], ["su come i bambini vengono a scuola", ["a piedi", "in macchina", "in autobus", "in bici"]], ["sul colore preferito", ["blu", "verde", "rosso", "giallo", "viola"]],
      ["sul numero di fratelli e sorelle", ["nessuno", "uno", "due", "tre o più"]], ["sul numero di animali domestici in casa", ["nessuno", "uno", "due", "tre o più"]]],
    leer: (c, g, s, n) => {
      const sole = `${qty(s, STANGHETTA)} da ${s === 1 ? "sola" : "sole"}`, cinque = Array(g).fill(5).join(" + ");
      if (!g) return `${c}: ${sole} = <b>${n}</b>`;
      if (!s) return g === 1 ? `${c}: 1 gruppo completo = <b>${n}</b>` : `${c}: ${g} gruppi completi: ${cinque} = <b>${n}</b>`;
      return g === 1 ? `${c}: 1 gruppo completo (5) e ${sole}: 5 + ${s} = <b>${n}</b>` : `${c}: ${g} gruppi completi (${cinque} = ${5 * g}) e ${sole}: ${5 * g} + ${s} = <b>${n}</b>`;
    },
    frec_q: (t, c) => `Ecco il conteggio di un sondaggio ${t}. Quanti bambini hanno risposto <b>«${c.toLowerCase()}»</b>?`,
    total_q: t => `Ecco il conteggio di un sondaggio ${t}. Quanti bambini hanno risposto in tutto?`,
    total_s: (sum, n) => `Conto le stanghette di ogni risposta (ogni gruppo completo vale 5) e sommo tutte le frequenze: ${sum} = <b>${n} bambini</b>.`,
    mas_q: t => `Ecco il conteggio di un sondaggio ${t}. Qual è la risposta più votata?`,
    menos_q: t => `Ecco il conteggio di un sondaggio ${t}. Qual è la risposta meno votata?`,
    masmenos_s: (list, c, n, more) => `Trasformo le stanghette in numeri: ${list}. La risposta ${more ? "più" : "meno"} votata è <b>${c}</b>, con ${qty(n, "voto")}.`,
    dif_q: (a, b) => `Guarda il conteggio. Quanti voti in più ha <b>«${a.toLowerCase()}»</b> rispetto a <b>«${b.toLowerCase()}»</b>?`,
    dif_s: (ra, rb, a, b) => `${ra}; ${rb}. ${a} − ${b} = <b>${qty(a - b, "voto")}</b> in più.`,
    o_q: (a, b) => `Guarda il conteggio. Quanti bambini hanno risposto <b>«${a.toLowerCase()}»</b> oppure <b>«${b.toLowerCase()}»</b>?`,
    o_s: (a, b) => `Sommo le due frequenze: ${a} + ${b} = <b>${a + b} bambini</b>.`,
    grupos_q: (g, s) => `In un conteggio con le stanghette ${vb(g, "c’è 1 gruppo completo", `ci sono ${g} gruppi completi`)}${s ? ` e ${qty(s, STANGHETTA)} da ${s === 1 ? "sola" : "sole"}` : ""}. Quante risposte sono?`,
    grupos_s: (g, s) => `Ogni gruppo completo vale 5 (la quinta stanghetta è quella di traverso): ${g} × 5 = ${s ? `${5 * g}. ${s === 1 ? "Aggiungo la stanghetta da sola" : `Aggiungo le ${s} stanghette da sole`}: ${5 * g} + ${s} = ` : ""}<b>${5 * g + s}</b>.`,
    cuantos_q: n => `Fai con le stanghette il conteggio di ${n} risposte. Quanti gruppi completi (da 5) ti vengono?`,
    cuantos_s: n => {
      const g = Math.floor(n / 5), r = n % 5;
      return `${g === 1 ? "1 gruppo da 5 fa 5" : `${g} gruppi da 5 fanno ${5 * g}`}${r ? ` e ${vb(r, "resta 1 stanghetta da sola", `restano ${r} stanghette da sole`)}` : ""}: ${vb(g, "viene", "vengono")} <b>${qty(g, "gruppo")}</b> ${g === 1 ? "completo" : "completi"}.`;
    },
    preg_q: t => `Vogliamo fare un sondaggio in classe ${t}. Quale domanda è migliore?`,
    preg_s: "La domanda migliore è <b>chiara</b>, riguarda quello che vogliamo sapere e ha delle <b>risposte tra cui scegliere</b>, così si possono contare con le stanghette.",
    // [argomento, la domanda buona, quelle meno buone…]
    preguntas: [
      ["sullo sport preferito", "Qual è il tuo sport preferito: calcio, pallacanestro, nuoto o un altro?", "Ti piace lo sport?", "Quanto sei alto o alta?"],
      ["sulla frutta per la merenda", "Quale frutto preferisci: mela, banana, fragola o arancia?", "Ti piace la frutta?", "Quanti anni hai?"],
      ["sull’animale domestico preferito", "Quale animale domestico preferisci: cane, gatto, pesce o un altro?", "Hai un animale domestico?", "Di che colore è il tuo zaino?"],
      ["su come veniamo a scuola", "Come vieni a scuola: a piedi, in macchina, in autobus o in bici?", "Ti piace venire a scuola?", "A che ora ti alzi?"],
      ["sulla gita di fine anno", "Dove preferisci andare: allo zoo, al museo o alla fattoria?", "Ti piacciono le gite?", "Quanti fratelli e sorelle hai?"],
    ],
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
