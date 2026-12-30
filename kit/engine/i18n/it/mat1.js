/* WikiAula — testi di gen/mat1.js (Matematica, 1ª primaria), in italiano.
   Completo: tutti i generatori di gen/mat1.js. cuerpo si usa anche nella 3ª: cambiandolo si cambia anche quella.
   Bambini di 6 anni: frasi corte e le stesse parole delle lezioni (it/coordinacion_mat1.md). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m1 = G.m1 || {};
const { il, qty, v: vb, cap, et, noun } = IT;
const quanti = (w, n = 2) => `${cap(IT.det("quanto", w, n))} ${noun(w, n)}`;                      // Quante biglie
const ilN = n => il(String(n)), diN = n => il(String(n), { p: "di" }), daN = n => il(String(n), { p: "da" }), aN = n => il(String(n), { p: "a" });   // l’8, dell’8, dall’8, all’8
const IlN = n => cap(ilN(n));                                                                    // L’8: una frase non comincia con una cifra
const ilB = n => il(`<b>${n}</b>`);                                                              // l’<b>8</b>
// i numeri che si dicono contando da a fino a c: «4, 5, 6»; all’indietro no
const contando = (a, c) => Array.from({ length: c - a }, (_, i) => a + 1 + i).join(", ");
// un nome con l’articolo dopo una preposizione: «l’arancia» → «dell’arancia», «il secchio» → «nel secchio»; «una tazza» → «in una tazza»
const PREP = { di: "de", in: "ne", a: "a" };
const con = (p, s) => { const m = /^(il |la |lo |l’)(.*)$/.exec(s); return !m ? `${p} ${s}` : PREP[p] + (m[1] === "il " ? "l " : `l${m[1]}`) + m[2]; };
const MACCHERONE = "maccherone|m|maccheroni", STANGHETTA = "stanghetta|f|stanghette";
const DITO = n => cap(IT.some(n, "dito"));                                                       // Un dito, Tre dita
// il conto di un problema: con i passi (p), prima i passi e poi il risultato con il suo nome
const conto = (a, b, r, plus, p, o, extra = "") => `${p ? `${a} ${plus ? "+" : "−"} ${b}. ${p} ` : ""}${a} ${plus ? "+" : "−"} ${b} = <b>${qty(r, o)}</b>${extra}.`;
const GIORNI = ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"];
const SETTIMANA = IT.and(GIORNI);
const oraP = h => h === 1 ? "l’una" : `le ${h}`;                                                 // l’una, le 3
const essere = h => h === 1 ? "è" : "sono";
const T = {
  // [plurale, femminile]
  cosas: { circle: ["cerchi", 0], square: ["quadrati", 0], triangle: ["triangoli", 0], star: ["stelle", 1], heart: ["cuori", 0], rect: ["rettangoli", 0] },
  cuantos: ([w, fem]) => `${fem ? "Quante" : "Quanti"} ${w} ci sono?`,
  // m1.contar
  contar_q: "Quanti disegni ci sono? Contali.",
  contar_s: n => `Indichiamo ogni disegno e diciamo un numero, senza saltarne nessuno: ${contando(0, n)}. L’ultimo numero, ${ilN(n)}, ti dice quanti sono: <b>${qty(n, "disegno")}</b>.`,
  // m1.letras10, letras20, letras99
  letras_q: w => `Scrivi in cifre: <b>${w}</b>.`,
  letras2_q: n => `Come si scrive in lettere <b>${n}</b>?`,
  letras_s: (w, n) => `<b>${cap(w)}</b> si scrive <b>${n}</b>.`,
  letras2_s: (w, n) => `<b>${n}</b> si legge <b>${w}</b>.`,
  letras_mal: n => { const t = n % 10 * 10 + Math.floor(n / 10); return n > 20 && t > 20 && t !== n ? [t] : []; },   // l’errore tipico: 34 e 43
  // m1.comp10, comp20, comp99
  comp_q: (a, b) => `Quale segno va nella casella? <b>${a} ☐ ${b}</b>`,
  comp_s: (a, b, k) => [`${IlN(a)} è maggiore ${diN(b)}: <b>${a} &gt; ${b}</b>. La parte aperta del segno guarda il numero maggiore.`,
    `${IlN(a)} è minore ${diN(b)}: <b>${a} &lt; ${b}</b>. La parte aperta del segno guarda il numero maggiore.`,
    `I due numeri sono uguali: <b>${a} = ${b}</b>.`][k],
  // m1.vecinos10, vecinos99
  desp_q: n => `Quale numero viene subito <b>dopo</b> ${ilN(n)}?`,
  desp_s: (n, r) => r >= 20 && r % 10 === 0 ? `${IlN(n)} ha 9 unità. Con un’altra unità sono 10 unità: una nuova decina! Il successivo di ${n} è ${ilB(r)}: ${r / 10} decine e 0 unità.`
    : `Il successivo di ${n} è uno in più: ${ilB(r)}.`,
  antes_q: n => `Quale numero viene subito <b>prima</b> ${diN(n)}?`,
  antes_s: (n, r) => n >= 20 && n % 10 === 0 ? `Contiamo all’indietro: ${n}, ${r}. Il precedente di ${n} è ${ilB(r)}: ${qty(Math.floor(r / 10), "decina")} e 9 unità.`
    : `Il precedente di ${n} è uno in meno: ${ilB(r)}.`,
  entre_q: (a, b) => `Quale numero sta tra ${ilN(a)} e ${ilN(b)}?`,
  entre_s: (a, n, b) => `Contiamo: ${a}, <b>${n}</b>, ${b}.`,
  // m1.suma10, suma20
  suma_q: (a, b) => `Quanto fa <b>${a} + ${b}</b>?`,
  suma_s: (a, b, s) => {
    const g = Math.max(a, b), p = Math.min(a, b);
    return `Parto ${a === b ? daN(g) : `dal numero maggiore, ${ilN(g)},`} e conto in avanti ${p === 1 ? "ancora 1 numero" : `ancora ${p} numeri`}: ${contando(g, s)}. ${a} + ${b} = <b>${s}</b>.`;
  },
  suma20_s: (a, b, s) => {
    const p = Math.max(a, b), q = Math.min(a, b), c = 10 - p, d = q - c;
    return `Parto ${a === b ? daN(p) : `dal numero maggiore, ${ilN(p)}`}: ${vb(c, "manca", "mancano")} ${c} per arrivare a 10. ${cap(il(String(q), { pl: true, p: "di" }))} ne uso ${c}: ${p} + ${c} = 10. Me ne ${vb(d, "resta", "restano")} ${d}: 10 + ${d} = <b>${s}</b>.`;
  },
  // m1.resta10, resta20
  resta_q: (a, b) => `Quanto fa <b>${a} − ${b}</b>?`,
  resta_s: (a, b, r) => `C’erano ${a} figure e ne togliamo ${b} (${b === 1 ? "quella" : "quelle"} con la croce). ${r === 0 ? "Non ne resta nessuna" : r === 1 ? "Ne resta 1" : `Ne restano ${r}`}: ${a} − ${b} = <b>${r}</b>.`,
  resta20_s: (a, b, c, d, r) => `Prima scendo al 10: ${a} − ${c} = 10. Ne devo togliere ancora ${d}: 10 − ${d} = <b>${r}</b>.`,
  // m1.hueco10
  hueco_q: e => `Quale numero manca? <b>${e}</b>`,
  hueco_s: (a, c, r) => `Penso: ${a} e quanto fanno ${c}? Conto ${daN(a)} e alzo un dito per ogni numero: ${contando(a, c)}. ${DITO(r)}: manca ${ilB(r)}. ${a} + ${r} = ${c}.`,
  hueco2_s: (c, a, r) => `Penso: ${a} e quanto fanno ${c}? Conto ${daN(a)} e alzo un dito per ogni numero: ${contando(a, c)}. ${DITO(r)}. Se da ${c} tolgo ${r}, ${vb(a, "resta", "restano")} ${a}: manca ${ilB(r)}.`,
  // m1.prob10, prob20, prob99
  nombres: ["Lucia", "Enea", "Sara", "Leo", "Nora", "Matteo", "Alba", "Omar", "Irene", "Bruno", "Anna", "Pietro", "Aisha", "Ettore", "Mei", "Nico"],
  // [cosa, femminile, quante è credibile averne]
  objs: [["palloncino", 0, 15], ["biglia", 1, 99], ["figurina", 1, 99], ["caramella", 1, 60], ["matita", 1, 30], ["adesivo", 0, 99], ["libro", 0, 30], ["mela", 1, 40], ["macchinina", 1, 25], ["fiore", 0, 40], ["mattoncino", 0, 99], ["carta", 1, 60]],
  prob_q: [
    (N, M, a, b, o) => `${N} ha ${qty(a, o)}. Gliene regalano ${b === 1 ? glueAltro(o) : `${IT.det("altro", o, 2)} ${b}`}. ${quanti(o)} ha adesso?`,
    (N, M, a, b, o) => `In una scatola ${vb(a, "c’è", "ci sono")} ${qty(a, o)} e in un’altra scatola ${b === 1 ? "ce n’è 1" : `ce ne sono ${b}`}. ${quanti(o)} ci sono in tutto?`,
    (N, M, a, b, o) => `${N} ha ${qty(a, o)} ${et(M)} ne ha ${b}. ${quanti(o)} hanno in due?`,
    (N, M, a, b, o) => `${N} ha ${qty(a, o)} e ne regala ${b}. ${cap(IT.det("quanto", o, 2))} gliene restano?`,
    (N, M, a, b, o) => `Sul tavolo ${vb(a, "c’era", "c’erano")} ${qty(a, o)} ${et(N)} ne prende ${b}. ${cap(IT.det("quanto", o, 2))} ne restano sul tavolo?`,
    (N, M, a, b, o) => `${N} ha ${qty(a, o)} ${et(M)} ne ha ${b}. ${N} ha più ${noun(o, 2)} di ${M}. ${cap(IT.det("quanto", o, 2))} in più?`,
  ],
  prob_s: [
    (a, b, r, p, o) => `Gliene regalano ${b === 1 ? glueAltro(o) : `${IT.det("altro", o, 2)} ${b}`}: alla fine ne ha di più. È un’addizione. ${conto(a, b, r, true, p, o)}`,
    (a, b, r, p, o) => `Metto insieme le due scatole: è un’addizione. ${conto(a, b, r, true, p, o)}`,
    (a, b, r, p, o) => `Metto insieme quello che hanno in due: è un’addizione. ${conto(a, b, r, true, p, o)}`,
    (a, b, r, p, o) => `Ne regala ${b}: alla fine ne ha di meno. È una sottrazione. ${conto(a, b, r, false, p, o)}`,
    (a, b, r, p, o) => `Ne prende ${b}: sul tavolo ce ne sono di meno. È una sottrazione. ${conto(a, b, r, false, p, o)}`,
    (a, b, r, p, o) => `Faccio le coppie e conto ${IT.gender(o) === "m" ? "quelli" : "quelle"} che avanzano: è una sottrazione. ${conto(a, b, r, false, p, o, " in più")}`,
  ],
  diez_s: (g, c, d, r) => `Arrivo prima al 10: ${g} + ${c} = 10 e 10 + ${d} = ${r}.`,
  bajar_s: (a, c, d, r) => `Scendo prima al 10: ${a} − ${c} = 10 e 10 − ${d} = ${r}.`,
  uni20_s: (u, b, r, plus) => plus && u + b === 10 ? `Unità: ${u} + ${b} = 10, un’altra decina. Con quella che c’era già, sono 2 decine.`
    : `Cambiano solo le unità: ${u} ${plus ? "+" : "−"} ${b} = ${plus ? u + b : u - b}. La decina è sempre lì.`,
  cols_s: (a, b, plus) => {
    const op = plus ? "+" : "−", ua = a % 10, ub = b % 10, da = Math.floor(a / 10), db = Math.floor(b / 10);
    const u = plus ? ua + ub : ua - ub, d = plus ? da + db : da - db;
    return b < 10 ? `Unità: ${ua} ${op} ${ub} = ${u}. ${da === 1 ? "La decina non cambia" : `Le ${da} decine non cambiano`}.`
      : `Unità: ${ua} ${op} ${ub} = ${u}. Decine: ${da} ${op} ${db} = ${d}.`;
  },
  // m1.decena, decena14, decunid
  bloques_q: "Che numero è? Ogni trenino è una decina; ogni cubetto sciolto è un’unità.",
  du_q: n => `Quante decine e quante unità ha il numero <b>${n}</b>?`,
  du_f: ["Decine", "Unità"],
  du_s: (n, d, u) => `${IlN(n)} ha <b>${qty(d, "decina")}</b> (${d * 10}) e <b>${qty(u, "unità")}</b>: ${d * 10} + ${u} = ${n}.`,
  // m1.falta20, falta1, saltos, saltos10
  falta_q: s => `Quale numero manca nella sequenza? <b>${s}</b>`,
  falta1_q: s => `Quale numero manca? <b>${s}</b>`,
  falta_s: (st, down, r, full) => `Vanno di ${st === 1 ? "uno in uno" : `${st} in ${st}`} ${down ? "all’indietro" : "in avanti"}${st === 10 ? `: ogni volta c’è una decina in ${down ? "meno" : "più"} e le unità non cambiano` : ""}. Contiamo: ${full}. Manca ${ilB(r)}.`,
  // m1.mayor
  mayor_q: s => `Qual è il numero <b>maggiore</b>? ${s}`,
  menor_q: s => `Qual è il numero <b>minore</b>? ${s}`,
  orden_s: (s, r) => `In ordine dal più piccolo al più grande: ${s}. La risposta è <b>${r}</b>.`,
  // m1.dobles
  doble_q: n => `Qual è il <b>doppio</b> di ${n}?`,
  doble_s: (n, r) => `Per trovare il doppio sommo il numero due volte: ${n} + ${n} = <b>${r}</b>.`,
  mitad_q: n => `Qual è la <b>metà</b> di ${n}?`,
  mitad_s: (n, r) => `Per trovare la metà divido in due parti uguali: ${r} + ${r} = ${n}, quindi la metà di ${n} è <b>${r}</b>.`,
  // m1.parimpar: fino a 12 (con il disegno) si fanno le coppie; con i numeri grandi si guarda l’ultima cifra
  par_q: n => `Il numero <b>${n}</b> è pari o dispari?`,
  par_o: ["Pari", "Dispari"],
  par_s: (n, u, k) => n <= 12 ? `Faccio le coppie: ${n < 2 ? "non ne viene nessuna" : n < 4 ? "viene 1 coppia" : `vengono ${Math.floor(n / 2)} coppie`} e ${k ? "ne avanza 1" : "non avanza nessuno"}. ${IlN(n)} è <b>${k ? "dispari" : "pari"}</b>.`
    : k ? `Guarda solo la cifra delle unità: ${ilN(n)} finisce con ${u}, quindi è <b>dispari</b>. Se faccio le coppie, ne avanza 1.` : `Guarda solo la cifra delle unità: ${ilN(n)} finisce con ${u}, quindi è <b>pari</b>. Se faccio le coppie, non avanza nessuno.`,
  // m1.suma99, resta99
  col_s: (a, b, d, u, r, plus) => `Prima le unità e poi le decine. ${T.cols_s(a, b, plus)} ${a} ${plus ? "+" : "−"} ${b} = <b>${r}</b>.`,
  colq_q: (a, b, plus) => `Calcola <b>${a} ${plus ? "+" : "−"} ${b}</b> in colonna. Comincia dalle unità.`,
  col_h: ["da", "u"],
  // m1.figura, m1.lados
  figura_q: "Qual è il nome <b>più preciso</b> di questa figura?",
  girada_s: "Anche se è girata, è sempre la stessa figura.",
  figuras: ["Cerchio", "Quadrato", "Triangolo", "Rettangolo"],
  figura_s: ["È rotonda, senza lati e senza punte: è un <b>cerchio</b>.", "Ha 4 lati uguali: è un <b>quadrato</b>.", "Ha 3 lati: è un <b>triangolo</b>.", "Ha 4 lati, due lunghi e due corti: è un <b>rettangolo</b>."],
  lados_q: "Quanti <b>lati</b> ha questa figura?",
  vertices_q: "Quanti <b>vertici</b> (punte) ha questa figura?",
  lados_s: (n, vert) => vert ? `Conto le punte una per una: ha <b>${n} vertici</b>.` : `Conto i lati uno per uno: ha <b>${n} lati</b>. (Ci sono sempre tanti lati quanti vertici.)`,
  // m1.cuerpo
  cuerpo_q: "Quale solido geometrico è?",
  cuerpos: ["Cubo", "Sfera", "Cilindro", "Cono"],
  cuerpo_s: ["Ha 6 facce quadrate, come un dado: è un <b>cubo</b>.", "È rotonda da tutte le parti, come una palla: è una <b>sfera</b>.", "Ha due cerchi e rotola, come una lattina: è un <b>cilindro</b>.", "Ha un cerchio e una punta, come la cialda del gelato: è un <b>cono</b>."],
  // m1.posicion e (la terza coppia) m1.lado
  pos_q: ["Dov’è la palla?", "Dov’è la palla?", "Da quale parte dell’albero è la palla?"],
  pos_o: [["Sopra il tavolo", "Sotto il tavolo"], ["Dentro la scatola", "Fuori dalla scatola"], ["A sinistra", "A destra"]],
  pos_s: ["La palla sta sul tavolo: è <b>sopra</b>.", "La palla è per terra, sotto il tavolo: è <b>sotto</b>.", "La palla sta nella scatola: è <b>dentro</b>.", "La palla non sta nella scatola: è <b>fuori</b>.", "Guarda il disegno: la palla è dalla parte della <b>tua</b> mano sinistra. È <b>a sinistra</b> dell’albero.", "Guarda il disegno: la palla è dalla parte della <b>tua</b> mano destra. È <b>a destra</b> dell’albero."],
  // m1.serie
  serie_q: "Quale figura viene adesso?",
  serie_s: n => `Si ripete sempre lo stesso gruppo di ${n} figure. Adesso viene questa:`,
  // m1.largo (il nastro)
  medir_q: "Quanti quadretti misura la striscia?",
  medir_s: n => `Conto i quadretti: la striscia misura <b>${qty(n, "quadretto")}</b>.`,
  largo_q: "Quale nastro è <b>più lungo</b>?",
  corto_q: "Quale nastro è <b>più corto</b>?",
  cintas: ["Quello blu", "Quello rosso"],
  largo_s: (c, l) => `Cominciano nello stesso punto, quindi basta guardare dove finiscono: <b>${c.toLowerCase()}</b> è più ${l ? "lungo" : "corto"}.`,
  cuadros_q: "(Conta i quadretti: non cominciano nello stesso punto!)",
  largo2_s: (a, b, c, l) => `Non cominciano nello stesso punto, quindi non basta guardare dove finiscono: conto i quadretti. Quello blu misura ${qty(a, "quadretto")} e quello rosso ${b}: <b>${c.toLowerCase()}</b> è più ${l ? "lungo" : "corto"}.`,
  larga3_q: "Quale nastro è <b>il più lungo</b>?",
  corta3_q: "Quale nastro è <b>il più corto</b>?",
  cintas3: ["Quello blu", "Quello rosso", "Quello verde"],
  largo3_s: (c, l) => `Cominciano nello stesso punto: guardo dove finisce ognuno. <b>${c}</b> è il più ${l ? "lungo" : "corto"}.`,
  // m1.reloj
  reloj_q: "Che ore sono? (Scrivi solo il numero.)",
  reloj_s: h => `La lancetta corta indica ${ilN(h)} e quella lunga indica il 12: ${h === 1 ? "è <b>l’una in punto</b> (l’1)" : `sono <b>le ${h} in punto</b>`}.`,
  reloj2_q: "Che ore sono?",
  ymedia: h => `${cap(oraP(h))} e mezza`,
  enpunto: h => `${cap(oraP(h))} in punto`,
  reloj2_s: (h, n) => `La lancetta lunga è in basso, sul 6: diciamo «e mezza». Quella corta ha già superato ${ilN(h)}, ma non è ancora arrivata ${aN(n)}: ${essere(h)} <b>${oraP(h)} e mezza</b>.`,
  // m1.dias
  dias: GIORNI,
  meses: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
  dias_o: cap,
  despues_q: (x, m) => `Quale ${m ? "mese" : "giorno"} viene subito <b>dopo</b> ${x}?`,
  antesde_q: (x, m) => `Quale ${m ? "mese" : "giorno"} viene subito <b>prima</b> di ${x}?`,
  dias_s: (x, r, after) => after ? `Dopo ${x} viene <b>${r}</b>.` : `Prima di ${x} c’è <b>${r}</b>.`,
  // m1.dinero
  dinero_q: "Quanti euro ci sono in tutto?",
  dinero_s: (e, parts) => {
    if (parts.length === 1) return `C’è una ${parts[0] >= 5 ? "banconota" : "moneta"} da ${parts[0]} €: <b>${e} €</b>.`;
    return `Comincio da quello che vale di più: ${parts[0]}. Poi aggiungo gli altri soldi: ${somme(parts)}. Ci sono <b>${e} €</b>.`;
  },
  llega_q: p => `Un giocattolo costa <b>${p} €</b>. Questi soldi ti bastano per comprarlo?`,
  llega_o: ["Sì", "No"],
  llega_s: (cuenta, e, p) => `${cuenta.replace(/<\/?b>/g, "")} ${e === p ? `Il giocattolo costa proprio ${p} €: <b>sì</b>, ti bastano.` : e > p ? `${IlN(e)} è maggiore ${diN(p)}: <b>sì</b>, ti bastano (e avanzano dei soldi).` : `${IlN(e)} è minore ${diN(p)}: <b>no</b>, non ti bastano.`}`,
  // portamonete con i centesimi: con l’euro non esce (vedi m1.dinero in gen/mat1.js)
  dineroc_q: "Quanti centesimi ci sono in tutto?",
  dineroc_s: (e, parts) => `Comincio dalla moneta che vale di più: ${parts[0]}.${parts.length > 1 ? ` Poi aggiungo gli altri soldi: ${somme(parts)}.` : ""} Ci sono <b>${e} centesimi</b>.`,
  llegac_q: p => `Un adesivo costa <b>${p} centesimi</b>. Questi soldi ti bastano per comprarlo?`,
  llegac_s: (cuenta, e, p) => `${cuenta.replace(/<\/?b>/g, "")} ${e === p ? `L’adesivo costa proprio ${p} centesimi: <b>sì</b>, ti bastano.` : e > p ? `${IlN(e)} è maggiore ${diN(p)}: <b>sì</b>, ti bastano (e avanzano dei soldi).` : `${IlN(e)} è minore ${diN(p)}: <b>no</b>, non ti bastano.`}`,
  // m1.clasificar
  colores: ["blu", "rosse", "gialle"],
  coloresM: ["blu", "rossi", "gialli"],
  dos_q: w => `Quanti <b>${w}</b> ci sono?`,
  dos_w: (cosa, color) => `${cosa} ${color}`,
  palotes_q: "Quale numero segnano queste stanghette?",
  palotes_s: n => {
    const g = Math.floor(n / 5), r = n % 5, fives = Array.from({ length: g }, (_, i) => 5 * (i + 1)).join(", ");
    const fine = `${vb(n, "È", "Sono")} <b>${qty(n, STANGHETTA)}</b>.`;
    if (!g) return `Non c’è nessun gruppo completo. Conto le stanghette: ${contando(0, n)}. ${fine}`;
    return `${g === 1 ? "C’è un gruppo completo: vale 5" : `Ogni gruppo completo vale 5: ${fives}`}.${r ? ` Continuo con ${r === 1 ? "l’altra stanghetta" : "le altre stanghette"}: ${contando(5 * g, n)}.` : ""} ${fine}`;
  },
  color_q: c => `Quante figure <b>${c}</b> ci sono?`,
  figuras_de: c => `figure ${c}`,
  clas_s: (n, [w, fem]) => {
    const art = il(w, { g: fem ? "f" : "m", pl: true });
    return n === 0 ? `Cerco ${art}: non ce n’è ${fem ? "nessuna" : "nessuno"}. Sono <b>0</b>.` : `Conto solo ${art}, ${fem ? "una per una" : "uno per uno"}: ${n === 1 ? "ce n’è" : "ce ne sono"} <b>${n}</b>.`;
  },
  // m1.picto
  frutas: ["mele", "pere", "banane", "arance"],
  frutas_o: ["Mele", "Pere", "Banane", "Arance"],
  picto_q: f => `Guarda l’ideogramma. Quanti disegni di <b>${f}</b> ci sono?`,
  picto_s: (f, n) => `Nella riga ${frutta(f, "di")} ${vb(n, "c’è", "ci sono")} <b>${qty(n, "disegno")}</b>.`,
  pmas_q: "Guarda l’ideogramma. Quale frutto ha <b>più</b> disegni?",
  pmenos_q: "Guarda l’ideogramma. Quale frutto ha <b>meno</b> disegni?",
  pmas_s: (f, n, big) => `La riga più ${big ? "lunga" : "corta"} è quella ${frutta(`<b>${f}</b>`, "di")}, con ${qty(n, "disegno")}.`,
  pdif_q: (a, b) => `Guarda l’ideogramma. Ci sono più ${a} che ${b}. Quante ${a} in più?`,
  ptot_q: "Guarda l’ideogramma. Quanti disegni ci sono <b>in tutto</b>?",
  ptot_s: (rows, t) => `Conto ogni riga: ${rows.map(([f, n]) => `${f}, ${n}`).join("; ")}. Metto tutto insieme: ${rows.map(r => r[1]).join(" + ")} = <b>${qty(t, "disegno")}</b>.`,
  pdif_s: (a, b, r, la, lb) => `${cap(la)}: ${a}. ${cap(lb)}: ${b}. Faccio le coppie e conto quelle che avanzano: ${a} − ${b} = <b>${r}</b> in più.`,

  // m1.mental: calcolare a mente
  mental_q: (a, b, plus) => `Quanto fa <b>${a} ${plus ? "+" : "−"} ${b}</b>? Calcola a mente.`,
  MT: {
    dec_s: (a, b, r, plus) => `Le decine sono come le unità: ${a} ${plus ? "+" : "−"} ${b} = ${r}, quindi ${a * 10} ${plus ? "+" : "−"} ${b * 10} = <b>${r * 10}</b>.`,
    uno_s: (n, r, plus) => plus ? `Più 1 è il numero che segue: ${n} + 1 = <b>${r}</b>.` : `Meno 1 è il numero che viene prima: ${n} − 1 = <b>${r}</b>.`,
    diez_s: (n, r, plus) => `${plus ? "Più 10 è una decina in più (nella tabella, una riga sotto)" : "Meno 10 è una decina in meno (nella tabella, una riga sopra)"}. Le unità non cambiano: ${n} ${plus ? "+" : "−"} 10 = <b>${r}</b>.`,
    du_s: (d, u) => `Metto insieme le decine e le unità: ${qty(d / 10, "decina")} e ${qty(u, "unità")} fanno <b>${d + u}</b>.`,
    quitau_s: (n, u, r) => `Tolgo ${u === 1 ? "l’unità" : `le ${u} unità`} e ${r === 10 ? "resta solo la decina" : "restano solo le decine"}: ${n} − ${u} = <b>${r}</b>.`,
    quitad_s: (n, d, r) => `Tolgo ${d === 10 ? "la decina" : `le ${d / 10} decine`} e ${r === 1 ? "resta solo l’unità" : "restano solo le unità"}: ${n} − ${d} = <b>${r}</b>.`,
  },

  // m1.posicion1: sopra/sotto · dentro/fuori · davanti/dietro · vicino/lontano · in alto/in basso
  P1: {
    q: ["Dov’è la palla?", "Dov’è la palla?", "Dov’è la palla?", "Dov’è la palla?", "Dov’è la palla?"],
    o: [["Sopra il tavolo", "Sotto il tavolo"], ["Dentro la scatola", "Fuori dalla scatola"], ["Davanti alla macchinina", "Dietro la macchinina"],
      ["Vicino alla casa", "Lontano dalla casa"], ["Sul ripiano in alto", "Sul ripiano in basso"]],
    s: [["La palla sta sul tavolo: è <b>sopra</b>.", "La palla è per terra, sotto il tavolo: è <b>sotto</b>."],
      ["La palla sta nella scatola: è <b>dentro</b>.", "La palla non sta nella scatola: è <b>fuori</b>."],
      ["I fari della macchinina sono dalla parte della palla: la palla è <b>davanti</b>.", "I fari della macchinina sono dall’altra parte: la palla è <b>dietro</b>."],
      ["La palla tocca quasi la casa: è <b>vicino</b> alla casa.", "Tra la palla e la casa c’è molto spazio: la palla è <b>lontano</b> dalla casa."],
      ["La palla è sul ripiano più alto: è <b>in alto</b>.", "La palla è sul ripiano vicino al pavimento: è <b>in basso</b>."]],
  },

  // m1.lado: destra e sinistra
  LD: {
    fr: ["la mela", "la pera", "la banana", "l’arancia"],
    fila_q: (f, right) => `In questa fila, quale frutto è subito a <b>${right ? "destra" : "sinistra"}</b> ${con("di", f)}?`,
    fila_s: (f, r, right) => `Guardo la fila come quando leggo: comincio da sinistra e finisco a destra. Subito a ${right ? "destra" : "sinistra"} ${con("di", f)} c’è <b>${r}</b>.`,
    nombres: ["Anna", "Leo", "Sara", "Omar", "Mei", "Enea", "Nora", "Ettore"],
    frente_q: (n, right) => `${n} è di fronte a te e alza la mano <b>${right ? "destra" : "sinistra"}</b>. Da quale parte la vedi tu?`,
    frente_o: ["Alla mia sinistra", "Alla mia destra"],
    frente_s: (n, right) => `Quando qualcuno è di fronte a te, i lati si scambiano: la sua ${right ? "destra" : "sinistra"} è alla tua <b>${right ? "sinistra" : "destra"}</b>.`,
  },

  // m1.ordinal. «Macchinina» è femminile e l’ordinale resta al maschile: «è al primo posto», come nella lezione
  OC: {
    ord: ["primo", "secondo", "terzo", "quarto", "quinto", "sesto", "settimo", "ottavo", "nono", "decimo"],
    col: ["rossa", "blu", "verde", "gialla", "viola", "arancione"],
    meta: "Arrivo",
    paso: (c, o) => `${il(c, { g: "f" })} è ${il(o, { p: "a" })}${o === "primo" ? " posto" : ""}`,
    carrera_s: (steps, c, o) => `Contiamo dal traguardo: ${steps}. La macchinina ${c} è ${il(`<b>${o}</b>`, { p: "a" })} posto.`,
    lugar_q: c => `Gara di macchinine! Il traguardo (l’arrivo) è la bandiera a scacchi. A che posto arriva la macchinina <b>${c}</b>?`,
    color_q: o => `Gara di macchinine! Il traguardo (l’arrivo) è la bandiera a scacchi. Di che colore è la macchinina ${il(`<b>${o}</b>`, { p: "a" })} posto?`,
    lee_q: n => `Come si legge <b>${n}º</b>?`,
    lee_s: (n, o, w) => `${n}º vuol dire «al posto numero ${n}»: si legge «<b>${o}</b>». «${cap(w)}» dice quanti sono, non il posto.`,
    esc_q: o => `Come si scrive in cifre «<b>${o}</b>»?`,
    esc_s: (o, n) => `«${cap(o)}» vuol dire «al posto numero ${n}»: si scrive <b>${n}º</b>, con il numero e una piccola «o» in alto.`,
    desp_q: o => `Quale ordinale viene subito <b>dopo</b> «${o}»?`,
    ant_q: o => `Quale ordinale viene subito <b>prima</b> di «${o}»?`,
    sig_s: (seq, o, r, after) => `Contiamo: ${seq}. ${after ? `Dopo ${il(o)} viene` : `Prima ${il(o, { p: "di" })} c’è`} ${il(`<b>${r}</b>`)}.`,
    ult_q: n => `In una fila ci sono ${n} bambini. Che posto ha l’ultimo?`,
    ult_s: (n, o) => `Se sono ${n}, l’ultimo sta al posto numero ${n}: è ${il(`<b>${o}</b>`)}.`,
    dias: GIORNI,
    dia_q: o => `La settimana è: ${SETTIMANA}. Qual è ${il(`<b>${o}</b>`)} giorno?`,
    dial_q: d => `La settimana è: ${SETTIMANA}. Che posto ha <b>${d}</b>?`,
    dia_s: (list, d, o) => `La settimana comincia con il lunedì: ${list}. ${cap(il(o))} giorno è <b>${d}</b>.`,
  },

  // m1.lineas
  LN: {
    ac_q: "Com’è questa linea?",
    ac_o: ["Aperta", "Chiusa"],
    abie_s: "Ha due estremità: comincia in un posto e finisce in un altro. È una linea <b>aperta</b>.",
    hueco_s: "Quasi si chiude, ma lascia un piccolo spazio! Le estremità non si toccano: è una linea <b>aperta</b>.",
    cerr_s: "Non ha estremità: fa il giro e torna allo stesso punto. È una linea <b>chiusa</b>.",
    rc_q: "Questa linea è retta o curva?",
    rc_o: ["Retta", "Curva"],
    rc_s: ["Va sempre nella stessa direzione, senza curvare, come il bordo di un righello: è una linea <b>retta</b>.", "Cambia direzione a poco a poco, come la strada di una lumaca: è una linea <b>curva</b>."],
    corral_q: ["La staccionata del recinto è una linea chiusa. Quante pecore ci sono <b>dentro</b>?", "La staccionata del recinto è una linea chiusa. Quante pecore ci sono <b>fuori</b>?", "Quante pecore ci sono <b>in tutto</b>, dentro e fuori dal recinto?"],
    corral_s: [(a, o, r) => `Conto le pecore dentro il recinto: ${vb(r, "c’è", "ci sono")} <b>${qty(r, "pecora")}</b>.`, (a, o, r) => `Conto le pecore fuori dal recinto: ${vb(r, "c’è", "ci sono")} <b>${qty(r, "pecora")}</b>.`,
      (a, o, r) => `Dentro ${vb(a, "c’è", "ci sono")} ${qty(a, "pecora")} e fuori ${o === 1 ? "ce n’è 1" : `ce ne sono ${o}`}: ${a} + ${o} = <b>${qty(r, "pecora")}</b>.`],
    let_q: "Quale di questi si scrive con una linea <b>chiusa</b>?",
    let_a: ["C", "U", "L", "S", "N", "V", "Z", "M", "1", "2", "3", "7", "5"],   // senza J, che non è dell’alfabeto italiano
    let_s: g => `${g === "O" ? "La lettera O" : "Lo 0"} fa tutto il giro e si chiude: è una linea <b>chiusa</b>. Gli altri hanno due estremità: sono linee aperte.`,
    bank_q: w => `Com’è ${w}?`,
    bank_o: [["Una linea retta", "Una linea curva"], ["Una linea aperta", "Una linea chiusa"]],
    bank_s: [[w => `${cap(w)} va sempre dritto: è una linea <b>retta</b>.`, w => `${cap(w)} cambia direzione a poco a poco: è una linea <b>curva</b>.`],
      [w => `${cap(w)} comincia in un posto e finisce in un altro. Ha due estremità: è una linea <b>aperta</b>.`, w => `${cap(w)} fa il giro e torna allo stesso punto, senza estremità: è una linea <b>chiusa</b>.`]],
    // [cosa, 0 retta/curva · 1 aperta/chiusa, risposta, spiegazione propria]
    bank: [["il bordo di un righello", 0, 0], ["un lato di un foglio di carta", 0, 0], ["un filo ben teso tra due chiodi", 0, 0], ["la scia di una lumaca che gira qua e là", 0, 1], ["un arcobaleno", 0, 1],
      ["la strada di una palla che rimbalza", 0, 1], ["la strada che disegni da casa tua a scuola", 1, 0], ["un laccio slegato", 1, 0], ["la lettera C", 1, 0], ["il numero 2", 1, 0],
      ["il bordo di una moneta", 1, 1], ["un hula hoop", 1, 1], ["la staccionata di un recinto senza nessuna apertura", 1, 1], ["la linea che disegni intorno alla tua mano, fino a tornare al punto di partenza", 1, 1, "Fai il giro della mano e torni al punto di partenza: non restano estremità. È una linea <b>chiusa</b>."], ["la lettera O", 1, 1]],
  },

  // m1.ayerhoy
  AH: {
    dias: GIORNI,
    q: [x => `Se oggi è <b>${x}</b>, che giorno sarà domani?`, x => `Se oggi è <b>${x}</b>, che giorno era ieri?`, x => `Ieri era <b>${x}</b>. Che giorno è oggi?`, x => `Domani sarà <b>${x}</b>. Che giorno è oggi?`],
    s: [(x, r) => `Domani è il giorno dopo. Dopo ${x} viene <b>${r}</b>.`, (x, r) => `Ieri è il giorno prima. Prima di ${x} c’è <b>${r}</b>.`,
      (x, r) => `Oggi viene subito dopo ieri. Dopo ${x} viene <b>${r}</b>.`, (x, r) => `Oggi viene subito prima di domani. Prima di ${x} c’è <b>${r}</b>.`],
    partes: ["la mattina", "il pomeriggio", "la sera"],
    partes_o: ["La mattina", "Il pomeriggio", "La sera"],
    parte_q: (p, after) => `Quale parte del giorno viene subito <b>${after ? "dopo" : "prima"}</b> ${after ? p : con("di", p)}?`,
    parte_s: (p, r, after) => `Le parti del giorno sono in quest’ordine: mattina, pomeriggio e sera. ${after ? `Dopo ${p} viene` : `Prima ${con("di", p)} c’è`} <b>${r}</b>.`,
    act: [["facciamo colazione", 0], ["ci svegliamo per andare a scuola", 0], ["facciamo merenda dopo la scuola", 1], ["ceniamo", 2], ["vediamo la luna e le stelle", 2], ["ci mettiamo il pigiama per dormire", 2]],
    act_q: w => `Quando ${w}?`,
    act_o: ["Di mattina", "Di pomeriggio", "Di sera"],
    act_s: (w, r) => `${cap(w)} <b>${r}</b>. Le parti del giorno sono in quest’ordine: mattina, pomeriggio e sera.`,
    orden: [["metterti i calzini", "metterti le scarpe"], ["piantare il seme", "vedere il fiore"], ["svegliarti", "alzarti dal letto"], ["bagnarti sotto la doccia", "asciugarti con l’asciugamano"],
      ["mettere il dentifricio sullo spazzolino", "lavarti i denti"], ["fare colazione", "cenare"], ["aprire il regalo", "giocare con il giocattolo nuovo"], ["metterti il pigiama", "addormentarti"], ["riempire il bicchiere", "bere l’acqua"], ["rompere l’uovo", "fare la frittata"]],
    orden_q: (first, x, y) => `Che cosa viene <b>${first ? "prima" : "dopo"}</b>: ${x} o ${y}?`,
    orden_s: (a, b) => `<b>Prima</b>: ${a}. <b>Poi</b>: ${b}. Al contrario non si può!`,
  },

  // m1.capacidad
  CP: {
    vaso_q: "Com’è questo bicchiere?",
    vaso_o: ["Pieno", "A metà", "Vuoto"],
    vaso_s: ["Ha l’acqua fino in cima: è <b>pieno</b>.", "Ha l’acqua fino a metà: è <b>a metà</b>.", "Non ha niente dentro: è <b>vuoto</b>."],
    recs: ["la caraffa", "la bottiglia", "il secchio", "l’annaffiatoio", "la pentola", "il tegame"],
    jarras: ["la caraffa rossa", "la caraffa blu", "la caraffa verde"],
    // [recipiente, minimo e massimo di bicchieri credibili]
    quedan_r: [["la bottiglia", 3, 6], ["la caraffa", 3, 8], ["il tegame", 5, 10], ["la pentola", 6, 10], ["l’annaffiatoio", 6, 10], ["il secchio", 8, 10]],
    en: r => cap(con("in", r)),
    medir_q: r => `Riempiamo ${r} e versiamo l’acqua in bicchieri uguali. Questi sono i bicchieri pieni. Quanti bicchieri d’acqua contiene ${r}?`,
    medir_s: n => `Conto i bicchieri pieni: ${vb(n, "è", "sono")} <b>${qty(n, "bicchiere")}</b>.`,
    comp_q: (rs, ns, more) => `${cap(rs[0])} contiene ${qty(ns[0], "bicchiere")} d’acqua${rs.length > 2 ? `, ${rs[1]} ne contiene ${ns[1]} e ${rs[2]} ne contiene ${ns[2]}` : ` e ${rs[1]} ne contiene ${ns[1]}`}. Dove ci sta <b>${more ? "più" : "meno"}</b> acqua?`,
    comp_s: (rs, ns, j, more) => `Il numero più ${more ? "grande" : "piccolo"} è ${ilN(ns[j])}: <b>${con("in", rs[j])}</b> ci sta ${more ? "più" : "meno"} acqua.`,
    dif_q: (r1, a, r2, b) => `${cap(r1)} contiene ${qty(a, "bicchiere")} d’acqua e ${r2} ne contiene ${b}. Quanti bicchieri in più contiene ${r1}?`,
    dif_s: (r1, a, r2, b) => `${a} − ${b} = <b>${a - b}</b>. ${cap(r1)} contiene ${qty(a - b, "bicchiere")} in più.`,
    quedan_q: (r, n, u) => `${cap(r)} contiene ${qty(n, "bicchiere")} d’acqua. Riempi ${r} e versi la sua acqua nei bicchieri. Hai già riempito ${qty(u, "bicchiere")}. Quanti altri bicchieri riempirai?`,
    quedan_s: (n, u) => `Con la sua acqua si riempiono ${qty(n, "bicchiere")} e ne hai già ${u === 1 ? "riempito 1" : `riempiti ${u}`}: ${n} − ${u} = <b>${qty(n - u, "bicchiere")}</b>.`,
    pares: [["una vasca da bagno", "una tazza"], ["un secchio", "un bicchiere"], ["una piscina", "una vasca da bagno"], ["un piatto fondo", "un cucchiaio"], ["una caraffa", "un bicchiere"], ["una pentola", "una tazza"], ["un annaffiatoio", "un bicchiere"], ["una bottiglia grande", "un cucchiaio"]],
    pares_q: (a, b, more) => `Dove ci sta <b>${more ? "più" : "meno"}</b> acqua: in ${a} o in ${b}?`,
    pares_s: (big, small) => `In ${big} ci sta molta più acqua che in ${small}.`,
  },

  // m1.pesar
  PS: {
    nom: { sandia: "anguria", melon: "melone", botella: "bottiglia d’acqua", piedra: "sasso", libro: "libro", manzana: "mela", naranja: "arancia", fresa: "fragola", lapiz: "matita", pluma: "piuma", hoja: "foglia", globo: "palloncino", pelota: "pallone da spiaggia" },
    art: { sandia: "l’anguria", melon: "il melone", botella: "la bottiglia d’acqua", piedra: "il sasso", libro: "il libro", manzana: "la mela", naranja: "l’arancia", fresa: "la fragola", lapiz: "la matita", pluma: "la piuma", hoja: "la foglia", globo: "il palloncino", pelota: "il pallone da spiaggia" },
    mas_q: "Guarda la bilancia. Che cosa pesa <b>di più</b>?",
    menos_q: "Guarda la bilancia. Che cosa pesa <b>di meno</b>?",
    bal_s: (h, l, big) => `Scende il piatto ${con("di", h)}: ${h} pesa <b>di più</b> e ${l} pesa <b>di meno</b>.${big ? ` Attenzione: ${l} è più grande, ma pesa di meno!` : ""}`,
    // [con l’articolo, per il disegno, «un…»]
    toys: [["il robot", "robot", "un robot"], ["la macchinina", "macchinina", "una macchinina"], ["l’orsetto", "orsetto", "un orsetto"], ["la palla", "palla", "una palla"], ["il camion", "camion", "un camion"], ["la bambola", "bambola", "una bambola"]],
    cubos_q: t => `La bilancia è in equilibrio. Quanti cubetti pesa ${t}?`,
    cubos_s: (t, n) => `In equilibrio vuol dire che le cose sui due piatti hanno lo stesso peso: ${t} pesa quanto <b>${qty(n, "cubetto")}</b>.`,
    cmp_q: (a, x, b, y, more) => `${cap(a)} è in equilibrio con ${qty(x, "cubetto")} e ${b} con ${qty(y, "cubetto")}. Quale pesa <b>${more ? "di più" : "di meno"}</b>?`,
    cmp_s: (t, mx, mn, more) => `${IlN(mx)} è maggiore ${diN(mn)}. Pesa di ${more ? "più" : "meno"} <b>${t}</b>.`,
    dif_q: (a, x, b, y, h, l) => `${cap(a)} è in equilibrio con ${qty(x, "cubetto")} e ${b} con ${qty(y, "cubetto")}. ${cap(h)} pesa più ${con("di", l)}. Quanti cubetti in più pesa?`,
    dif_s: (mx, mn, h, l) => `${cap(h)}: ${qty(mx, "cubetto")}. ${cap(l)}: ${qty(mn, "cubetto")}. ${mx} − ${mn} = <b>${qty(mx - mn, "cubetto")}</b> in più.`,
    sin_q: (a, b, more) => `Che cosa pesa <b>${more ? "di più" : "di meno"}</b>: ${a} o ${b}?`,
    sin_s: (h, l, big) => `${cap(h)} pesa più ${con("di", l)}: sulla bilancia scende il piatto ${con("di", h)}.${big ? ` Attenzione: ${l} è più grande, ma pesa di meno!` : ""}`,
  },

  // m1.giros: Lilli, la coccinella robot
  GR: {
    gira: ["Gira a destra", "Gira a sinistra", "Fa mezzo giro", "Fa un giro intero"],
    otra: "fa un altro mezzo giro",
    y: (a, b) => `${a} e poi ${b}`,
    paso: (t, d) => `${cap(t)}: adesso guarda ${d}.`,
    dirs: ["Verso l’alto", "Verso destra", "Verso il basso", "Verso sinistra"],
    giro_q: i => `Nel disegno, Lilli guarda verso l’alto. ${i}. Verso dove guarda adesso?`,
    giro_s: (steps, d) => `${steps} Alla fine, Lilli guarda <b>${d}</b>.`,
    hacia: { R: "verso destra", L: "verso sinistra", U: "verso l’alto", D: "verso il basso" },
    // «di 3 caselle verso destra e di 2 verso l’alto»
    cuenta: seq => {
      const g = [];
      seq.forEach(m => { if (g.length && g[g.length - 1][0] === m) g[g.length - 1][1]++; else g.push([m, 1]); });
      return IT.and(g.map(([m, n], i) => `di ${i ? n : qty(n, "casella")} ${T.GR.hacia[m]}`));
    },
    flechas_q: "Lilli è sulla casella rosa. Quali frecce la portano fino al fiore? (Ogni freccia è una casella.)",
    flechas_s: c => `Dalla partenza, Lilli deve avanzare ${c}. Ogni freccia è una casella.`,
    llega_q: a => `Lilli parte dalla casella rosa e segue queste frecce: <b>${a}</b>. Dove arriva?`,
    premios: ["al fiore", "alla foglia", "al fungo"],
    premios_o: ["Al fiore", "Alla foglia", "Al fungo"],
    llega_s: (c, p) => `Lilli avanza ${c}: arriva <b>${p}</b>.`,
    cuantos_q: (a, h) => `Un robot segue queste frecce: <b>${a}</b>. Di quante caselle avanza ${h}?`,
    cuantos_s: (f, n, h) => `Conto le frecce ${f}: ${n === 1 ? "ce n’è 1" : `ce ne sono ${n}`}. Avanza di <b>${qty(n, "casella")}</b> ${h}.`,
    total_q: a => `Un robot segue queste frecce: <b>${a}</b>. Di quante caselle avanza in tutto?`,
    total_s: n => `Ogni freccia è una casella. ${n === 1 ? "C’è una sola freccia" : "Conto tutte le frecce"}: <b>${qty(n, "casella")}</b>.`,
  },

  // m1.estimar
  ES: {
    objs: [["bottone", 0], ["biglia", 1], ["molletta", 1], ["cece", 0], [MACCHERONE, 0]],
    nombres: ["Mei", "Enea", "Leo", "Anna", "Sara", "Omar", "Ettore", "Lucia"],
    canicas: "biglia",
    unos: t => `Circa ${t}`,
    mont_q: o => `Il gruppo cerchiato ha ${qty(10, o)}. ${quanti(o)} ci sono nel mucchio grande, più o meno?`,
    mont_s: (g, seq, t, n) => `Il mucchio è come ${qty(g, "gruppo")} da 10: ${seq}. Ce ne sono <b>circa ${t}</b>. (Se le contiamo, sono ${n}: ci siamo andati molto vicino!)`,
    pun_q: (o, f, p) => `In una manciata ci stanno circa ${qty(10, o)}. ${quanti(o)} ci sono, più o meno, in ${qty(p, "manciata|f|manciate")}?`,
    pun_s: (seq, t, o) => `Conto di 10 in 10: ${seq}. Ci sono circa <b>${qty(t, o)}</b>.`,
    grup_q: (o, f, g, s) => `Hai un mucchio di ${noun(o, 2)}. Fai dei gruppi da 10: ${vb(g, "viene", "vengono")} ${qty(g, "gruppo")} e ${vb(s, "avanza", "avanzano")} ${qty(s, o)}. ${quanti(o)} ci sono esattamente?`,
    grup_s: (g, s, t) => `${cap(IT.some(g, "gruppo"))} da 10 ${vb(g, "fa", "fanno")} ${g * 10}. Poi ne aggiungo ${s === 1 ? "ancora 1" : `ancora ${s}`}: ${g * 10} + ${s} = <b>${t}</b>.`,
    quien_q: (o, f, a, e1, b, e2, n) => `${a} dice che nel barattolo ci sono circa ${qty(e1, o)} ${et(b)} dice che ce ne sono circa ${e2}. ${f ? "Le" : "Li"} contano: sono ${n}. Chi ha fatto la stima migliore?`,
    quien_s: (n, g, b, who) => `${IlN(n)} è molto più vicino ${aN(g)} che ${aN(b)}: la stima migliore è quella di <b>${who}</b>.`,
    bien_q: (o, f, a, e, n) => `${a} dice che nella scatola ci sono circa ${e === 1000 ? `mille ${noun(o, 2)}` : qty(e, o)}. ${f ? "Le" : "Li"} conta: sono ${n}. Ha fatto una buona stima?`,
    bien_o: ["Sì: è molto vicino", "No: è molto lontano"],
    bien_s: (e, n, ok) => ok ? `Stimare è dire un numero vicino a quello vero. ${IlN(n)} è molto vicino ${aN(e)}: è un’<b>ottima stima</b>!` : `${e === 1000 ? "Mille" : IlN(e)} è molto lontano ${daN(n)}: <b>non</b> è una buona stima. Bisogna guardare bene e confrontare con un gruppo da 10.`,
  },
};
// «un altro», «un’altra»: con 1 non si dice «altri 1»
function glueAltro(o) { return IT.un(IT.adj("altro", o), IT.gender(o)); }
// 10 + 5 = 15; 15 + 2 = 17
function somme(parts) { let s = parts[0]; return parts.slice(1).map(x => { const t = `${s} + ${x} = ${s + x}`; s += x; return t; }).join("; "); }
// delle mele, delle arance
function frutta(f, p) { return il(f, { g: "f", pl: true, p }); }
IT.wrap(T);
Object.assign(S, T);
})();
