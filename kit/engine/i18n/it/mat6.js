/* WikiAula — testi di gen/mat6.js (Matematica, 1ª media), in italiano.
   Le chiavi nuove vanno prima di IT.wrap(S). Forma: «tu» nelle domande, prima persona nelle soluzioni.
   Il prodotto è «·»; «×» resta solo nelle misure (12 cm × 8 cm). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, v: vb, and, et, cap, part, daytime } = IT;
const S = G.m6 = G.m6 || {};
const semi = s => String(s).replace(/, /g, "; ");                             // elenchi che scrive l’alunno e coordinate: 0; 3; 6
const nudo = s => String(s).replace(/<[^>]*>/g, "");
const num = f => +/^\d+/.exec(nudo(f))[0];                                     // numeratore di «3/4»
const uno = f => num(f) === 1;
const iF = (f, p) => uno(f) ? (p ? `${p} ${f}` : f) : il(f, { pl: true, p });   // i 3/4, gli 8/9; 1/4 senza articolo
const divide = (a, b, q, r) => +r ? `${a} : ${b} fa ${q} con il resto di ${r}` : `${a} : ${b} = ${q} con resto 0`;   // «=» solo se la divisione è esatta
const pct = (p, prep) => il(`${p}%`, { p: prep });                            // il 30%, l’80%, dell’11%
const ore = (t, p) => il(t, { g: "f", pl: !/^1:/.test(nudo(t)), p });         // alle 9:50, all’1:15
const con = (n, u) => /^(?:€|km|L)$/.test(u) ? `${n} ${u}` : qty(n, u);       // 1 €, 3 km, 1 quadretto, 8 quadretti
const conU = (n, u) => `${n}${String(n) === "1" ? u.replace(/^( (?:punt|minut|libr))i$/, "$1o") : u}`;   // 1 punto, 3 punti
const VUOTO = "nello spazio vuoto";
const SINO = ["Sì", "No"];

// m6.series
S.SE = {
  mas: d => `Aggiungere ${d}`,
  menos: d => `Togliere ${d}`,
  por: r => `Moltiplicare per ${r}`,
  sig_q: s => `Quale numero viene dopo nella successione <b>${s}…</b>?`,
  sig_s: (r, a, b) => `Guardo come si passa da ogni numero al seguente: la regola è <b>${r.toLowerCase()}</b>, e funziona in tutti i salti. Dopo ${a} viene <b>${b}</b>.`,
  dos_q: s => `Scrivi i due numeri che seguono nella successione <b>${s}…</b>`,
  f: ["Il seguente", "Quello dopo ancora"],
  dos_s: (r, a, b) => `La regola è <b>${r.toLowerCase()}</b> (controllala in tutti i salti). Seguono <b>${a}</b> e <b>${b}</b>.`,
  regla_q: s => `Qual è la regola della successione <b>${s}</b>?`,
  regla_s: (t, r, op) => `Controllo con tutti i salti: ${t.slice(0, 4).map((x, i) => `${x} ${op} → ${t[i + 1]}`).join("; ")}. La regola è <b>${r.toLowerCase()}</b>. Guardare solo il primo salto inganna.`,
  lejos_q: (s, n) => `Nella successione <b>${s}…</b>, quale numero è ${il(n, { p: "a" })}º posto?`,
  lejos_s: (a, d, n, r) => `Ogni numero è ${d} in più del precedente. Dal 1º ${il(n, { p: "a" })}º posto ci sono ${n - 1} salti di ${d}: ${a} + ${n - 1} · ${d} = <b>${r}</b>. Non serve scriverli tutti.`,
};

// m6.palillos
const elenco = ps => ps.replace(/, (?=[^,]*$)/, " e ");
S.PA = {
  que: ["triangoli", "quadrati", "casette"],
  fig: n => `figura ${n}`,
  intro: (q, ps) => `Con gli stuzzicadenti si costruisce una fila di ${q} ${q === "casette" ? "attaccate" : "attaccati"}: con 1, 2 e 3 ${q} si usano ${elenco(ps)} stuzzicadenti.`,
  cuantos_q: (n, q) => `Quanti stuzzicadenti servono per una fila di ${n} ${q}?`,
  cuantos_s: (f, p, n, r, q) => `La prima figura usa ${f} stuzzicadenti e ogni figura nuova ha uno stuzzicadenti in comune con la precedente, quindi ne aggiunge solo ${p}. Regola: 1 stuzzicadenti di partenza e ${p} per ogni figura: 1 + ${p} · ${n} = <b>${r} stuzzicadenti</b>. (Anche: ${f} + ${p} · ${n - 1} = ${r}.)`,
  cuantas_q: (P, q) => `Con ${P} stuzzicadenti, ${q === "casette" ? "quante" : "quanti"} ${q} si formano nella fila?`,
  cuantas_s: (p, n, P, q) => `Regola: stuzzicadenti = 1 + ${p} · n. Torno indietro: ${P} − 1 = ${P - 1} e ${P - 1} : ${p} = <b>${n} ${q}</b>. Controllo: 1 + ${p} · ${n} = ${P}.`,
  regla: (a, b) => a ? `${a} + ${b} · n` : `${b} · n`,
  regla_q: q => `Se n è il numero di ${q}, quale regola dà il numero di stuzzicadenti?`,
  regla_s: (f, p, q) => `Ogni figura nuova aggiunge ${p} stuzzicadenti, e c’è 1 stuzzicadenti di partenza: <b>1 + ${p} · n</b>. Controllo con n = 1: 1 + ${p} = ${f}. (${f} · n conterebbe due volte gli stuzzicadenti in comune.)`,
  tabla_q: (q, ps, n) => `Completa la tabella della fila di ${q}: con 1 | 2 | 3 ${q}, gli stuzzicadenti sono ${ps}. Quanti stuzzicadenti servono con ${n} ${q}?`,
};

// m6.desconocido
S.DE = {
  halla_q: (v, e) => `Trova il valore di ${v}: <b>${e}</b>`,
  suma_s: (v, a, b, x) => `La sottrazione annulla l’addizione: ${v} = ${b} − ${a} = <b>${x}</b>. Controllo: ${x} + ${a} = ${b}.`,
  resta_s: (v, a, b, x) => `L’addizione annulla la sottrazione: ${v} = ${b} + ${a} = <b>${x}</b>. Controllo: ${x} − ${a} = ${b}.`,
  mult_s: (v, a, b, x) => `La divisione annulla la moltiplicazione: ${v} = ${b} : ${a} = <b>${x}</b>. Controllo: ${a} · ${x} = ${b}.`,
  div_s: (v, a, b, x) => `La moltiplicazione annulla la divisione: ${v} = ${b} · ${a} = <b>${x}</b>. Controllo: ${x} : ${a} = ${b}.`,
  dos_s: (v, a, b, c, x, plus) => `Torno indietro nell’ordine inverso. Prima ${plus ? "tolgo" : "aggiungo"} ${b} (${plus ? "la sottrazione annulla l’addizione" : "l’addizione annulla la sottrazione"}): ${c} ${plus ? "−" : "+"} ${b} = ${plus ? c - b : c + b}. Poi divido per ${a}: ${a * x} : ${a} = <b>${x}</b>. Controllo: ${a} · ${x} ${plus ? "+" : "−"} ${b} = ${c}.`,
  pienso1_q: (a, c) => `Penso un numero, lo moltiplico per ${a} e ottengo ${c}. Quale numero ho pensato?`,
  pienso1_s: (a, c, x) => `${a} · n = ${c}, quindi n = ${c} : ${a} = <b>${x}</b>. Controllo: ${a} · ${x} = ${c}.`,
  pienso_q: (a, b, plus, c) => `Penso un numero, lo moltiplico per ${a} e ${plus ? "aggiungo" : "tolgo"} ${b}: ottengo ${c}. Quale numero ho pensato?`,
  pienso_s: (a, b, plus, c, x) => `È ${a} · n ${plus ? "+" : "−"} ${b} = ${c}. Torno indietro nell’ordine inverso: ${c} ${plus ? "−" : "+"} ${b} = ${a * x}, e ${a * x} : ${a} = <b>${x}</b>. Controllo: ${a} · ${x} ${plus ? "+" : "−"} ${b} = ${c}.`,
  balanza_q: (a, b) => `La bilancia è in equilibrio: la scatola misteriosa e un peso da ${a} kg pesano insieme quanto ${b} kg. Quanti chili pesa la scatola?`,
  balanza_s: (a, b, x) => `È come l’uguaglianza □ + ${a} = ${b}. Tolgo ${a} kg da tutti e due i piatti: □ = ${b} − ${a} = <b>${x} kg</b>. Controllo: ${x} + ${a} = ${b}.`,
};

// m6.signo
S.SG = {
  q: (a, b) => `Quale segno va ${VUOTO}? <b>${a} ☐ ${b}</b>`,
  s: (a, va, b, vb2, k) => `${a} = ${va} e ${b} = ${vb2}. ${[`Poiché ${va} &gt; ${vb2}, va il segno <b>&gt;</b>.`, `Poiché ${va} &lt; ${vb2}, va il segno <b>&lt;</b>.`, "Hanno lo stesso valore: è un’uguaglianza, va il segno <b>=</b>."][k]}`,
};

// m6.raizent
S.RZ = {
  q: n => `Calcola la radice intera di <b>${n}</b> e il suo resto.`,
  f: ["Radice intera", "Resto"],
  bald_q: n => `Con ${n} piastrelle quadrate vuoi formare il quadrato più grande possibile. Quante piastrelle avrà ogni lato? Quante ne avanzeranno?`,
  fb: ["Piastrelle per lato", "Ne avanzano"],
  tanteo: (n, d, dd, d1, dd1) => `${n} non è nella tabella: procedo per tentativi, cominciando dalle decine. ${d} · ${d} = ${dd} e ${d1} · ${d1} = ${dd1}, quindi la radice è tra ${d} e ${d1}. `,
  s: (n, r, q, r1, q1, rest, ctx, big) => `${big ? "Provo" : "Cerco nella tabella due quadrati consecutivi"}: ${r} · ${r} = ${q} ${il(n, { p: "in" })} ci sta, e ${r1} · ${r1} = ${q1} è già troppo. Radice intera: <b>${r}</b>. Resto: ${n} − ${q} = <b>${ctx ? qty(rest, "piastrella") : rest}</b>. Controllo: ${q} + ${rest} = ${n}.`,
};

// m6.pot10
const zeri = k => qty(k, "zero");
S.P10 = {
  calc_q: e => `Calcola <b>${e}</b>.`,
  nat_s: (a, p, k, r) => `${p} è un 1 seguito da ${zeri(k)}: moltiplicare per ${p} vuol dire aggiungere ${zeri(k)} a ${a}. Risultato: <b>${r}</b>.`,
  dec_s: (k, dd, z, r) => `La virgola si sposta di ${qty(k, "posto")} a destra: con ${qty(dd.length, "posto")} supera ${dd.map(d => il(d)).join(" e ")}${z ? z === 1 ? " e nell’altro metto uno 0" : ` e negli altri ${z} metto degli zeri` : ""} → <b>${r}</b>.`,
  abr_q: N => `Come si scrive in forma abbreviata il numero <b>${N}</b>, con un numero tra 1 e 10 per una potenza di 10?`,
  abr_s: (sig, m, N, k, good) => sig === 1
    ? `Davanti va un numero tra 1 e 10: ${il(m)}. Per tornare a ${N} bisogna aggiungergli ${zeri(k)}, cioè moltiplicarlo per 10<sup>${k}</sup>: <b>${good}</b>.`
    : `Davanti va un numero tra 1 e 10: metto la virgola dopo la prima cifra → ${m}. Per tornare a ${N}, la virgola deve spostarsi di ${qty(k, "posto")} a destra, cioè si moltiplica per 10<sup>${k}</sup>: <b>${good}</b>.`,
};

// m6.descomp
S.DC = {
  num_q: t => `Che numero è <b>${t}</b>?`,
  num_s: (terms, vals, n) => `Calcolo ogni termine: ${terms}. Sommo: ${vals} = <b>${n}</b>.`,
  exp_q: (n, shown) => `Completa la scomposizione: <b>${n} = ${shown}</b>. Quale esponente va ${VUOTO}?`,
  pos: { 2: "delle centinaia", 3: "delle migliaia", 4: "delle decine di migliaia", 5: "delle centinaia di migliaia", 6: "dei milioni" },
  exp_s: (d, pos, v, p10, pw, e) => `${cap(il(d))} è nel posto ${pos}: vale ${v} = ${d} · ${p10}, e ${p10} = ${pw}. ${cap(VUOTO)} va ${il(`<b>${e}</b>`)}.`,
};

// m6.combinadas e m6.parentesis
S.CB = {
  q: e => `Calcola: <b>${e}</b>`,
  s: (first, lines, v) => `Riga per riga: prima quello che c’è dentro le parentesi tonde e quadre (partendo da quelle interne), poi le potenze, dopo · e : e alla fine + e −, sempre da sinistra a destra.<br>${first}${lines.map(l => "<br>= " + l).join("")}<br>= <b>${v}</b>`,
};
const masc = o => /^(?:panini|quaderni)/.test(o);
S.PA2 = {
  q: (e, t) => `Dove bisogna mettere le parentesi perché <b>${e}</b> dia ${t}?`,
  ninguno: "In nessun posto",
  s: (list, good, t, e, v0) => `Calcolo ogni possibilità (prima quello che c’è dentro la parentesi): ${list}. Solo <b>${good}</b> dà ${t}. (Senza parentesi, ${e} = ${v0}.)`,
  cosas: [["quaderni", "matite"], ["penne", "gomme"], ["pacchetti di figurine", "gomme da masticare"], ["bottiglie d’acqua", "panini"]],
  compra_q: (n1, o1, p1, n2, o2, p2, B) => `Compri ${n1} ${o1} da ${p1} € e ${n2} ${o2} da ${p2} €, e paghi con una banconota da ${B} €. Quale espressione calcola il resto?`,
  compra_s: (n1, p1, n2, p2, tot, B, v, wrong, wv, o2) => `Prima, quanto costa tutto: ${n1} · ${p1} + ${n2} · ${p2} = ${tot} €. Il resto è ${B} − ${tot} = ${v} €: bisogna sottrarre tutto insieme, con le parentesi: <b>${B} − (${n1} · ${p1} + ${n2} · ${p2})</b>. Senza parentesi, ${wrong} = ${wv}: si sommerebbero ${masc(o2) ? "i" : "le"} ${o2} invece di ${masc(o2) ? "sottrarli" : "sottrarle"}.`,
  reparto: [["figurine", "amici"], ["biglie", "amici"], ["caramelle", "cugini"]],
  rep_q: (a, b, c, o) => `Hai ${a} ${o[0]}, te ne regalano ${b === 1 ? "un’altra" : `altre ${b}`} e le dividi tutte in parti uguali tra ${c} ${o[1]}. Quale espressione calcola quante ne riceve ciascuno?`,
  rep_s: (a, b, c, s, q, o) => `Prima si mettono insieme tutte: ${a} + ${b} = ${s}; poi si dividono: ${s} : ${c} = ${`${q} ${q === 1 ? { figurine: "figurina", biglie: "biglia", caramelle: "caramella" }[o[0]] : o[0]}`} a testa. L’addizione va fatta prima, quindi sta tra parentesi: <b>(${a} + ${b}) : ${c}</b>. (Senza parentesi si ${b === 1 ? "dividerebbe solo quella ricevuta" : `dividerebbero solo le ${b} ricevute`} in regalo.)`,
};

// m6.enteros
const UG = { w: "grado", v: x => `${x} °C` }, UP = { w: "piano", v: x => String(x) === "0" ? "piano 0 (il piano terra)" : `piano ${x}` };
const gradi = n => qty(n, "grado"), mi = n => vb(n, "mi resta", "mi restano");
const zero = (da, n, M, un = "grado") => `Da ${da} a 0 ${vb(n, "c’è", "ci sono")} ${qty(n, un)} e da 0 a ${M} ${String(M) === "1" ? "un altro" : `altri ${M}`}`;
S.EN = {
  grados: UG, plantas: UP,
  temp_q: (s, up, c) => `Di prima mattina il termometro segna ${s} °C e poi la temperatura ${up ? "sale" : "scende"} di ${gradi(c)}. Che temperatura c’è adesso (in °C)?`,
  asc_q: (s, up, c) => `Sei al piano ${s} di un edificio e ${up ? "sali" : "scendi"} di ${qty(c, "piano")} in ascensore. A quale piano sei adesso? (I piani interrati sono numeri negativi.)`,
  cruza_up: (s, ds, c, r, U) => `Da ${s} a 0 salgo di ${qty(ds, U.w)}; ${mi(c - ds)} ${c} − ${ds} = ${qty(r, U.w)} da salire: <b>${U.v(r)}</b>.`,
  noCruza_up: (s, c, r, U) => r === "0" ? `Partendo da ${s}, salgo di ${qty(c, U.w)} e arrivo proprio a 0: <b>${U.v(r)}</b>.` : `Partendo da ${s} salgo di ${qty(c, U.w)} e non arrivo ancora a 0: resto ${qty(r.slice(1), U.w)} sotto, a <b>${U.v(r)}</b>.`,
  cruza_down: (s, c, rest, r, U) => `Da ${s} a 0 scendo di ${qty(s, U.w)}; ${mi(c - s)} ${c} − ${s} = ${qty(rest, U.w)} da scendere: <b>${U.v(r)}</b>.`,
  noCruza_down: (s, c, r, U) => r === 0 ? `Da ${s} scendo di ${qty(c, U.w)} e arrivo proprio a 0: <b>${U.v(r)}</b>.` : `${s} − ${c} = ${r}: non scendo sotto lo 0. <b>${cap(U.v(r))}</b>.`,
  bajo_cero: (s, c, as, ar, r, U) => `Sono già sotto lo 0, a ${s}: se scendo di ${c === 1 ? "un altro" : `altri ${c}`} ${vb(c, U.w, U.w === "grado" ? "gradi" : "piani")}, arrivo a ${as} + ${c} = ${ar} sotto lo 0: <b>${U.v(r)}</b>.`,
  sitios: ["un paese di montagna", "una città del nord", "un parco", "un rifugio di montagna"],
  dif_q: (sitio, M, m) => `In ${sitio}, ieri la temperatura massima è stata di ${M} °C e la minima di ${m} °C. Quanti gradi di differenza ci sono stati?`,
  dif_s: (m, am, M, r) => `${zero(m, am, M)}: ${am} + ${M} = <b>${gradi(r)}</b>.`,
  dif2_s: (m, M, am, aM, r) => `Sono tutte e due sotto zero: da ${m} a ${M} si sale di ${am} − ${aM} = <b>${gradi(r)}</b>.`,
  gasto_q: (a, g) => `Hai ${a} € e compri una cosa che costa ${g} € (tua sorella ti presta quello che manca). Quale numero intero indica adesso i tuoi soldi? (Quello che devi restituire è negativo.)`,
  gasto_s: (a, g, d, r) => `Con ${a} € arrivo a 0; ${vb(d, "mi manca", "mi mancano")} ${g} − ${a} = ${d} €, che devo restituire: ${a} − ${g} = <b>${r}</b> (ho un debito di ${d} €).`,
  deuda_q: (d, g) => `Devi ${d} € a un amico e ricevi ${g} € di paghetta. Dopo avergli restituito quello che puoi, quale numero intero indica i tuoi soldi? (Se hai ancora un debito, è negativo.)`,
  deuda_s: (d, g, r) => `Con ${d} € pago il debito e arrivo a 0; ${mi(r)} ${g} − ${d} = <b>${r} €</b>.`,
  deuda2_s: (d, g, rest, r) => `Con i ${g} € pago una parte del debito, ma devo ancora ${d} − ${g} = ${rest} €: <b>${r}</b>.`.replace(/^Con i (\d+)/, (m, n) => `Con ${n === "1" ? "1" : il(n, { pl: true })}`),
  sub_q: (d, u) => `Un sottomarino è a ${d} m di profondità e sale di ${u} m. Quale numero indica adesso la sua posizione, se il livello del mare è lo 0? (Scrivi il numero intero.)`,
  sub_s: (d, u, rest, r) => `È ancora sott’acqua: ${d} − ${u} = ${rest} m di profondità, cioè <b>${r}</b>.`,
  buzo_q: (d, b) => `Una subacquea è a ${d} m di profondità e scende di altri ${b} m. Quale numero indica adesso la sua posizione, se il livello del mare è lo 0?`,
  buzo_s: (d, b, t, r) => `Era già sotto il livello del mare e scende ancora: ${d} + ${b} = ${t} m di profondità, cioè <b>${r}</b>.`,
};

// m6.opuesto e m6.entcomp
S.OP = {
  abs_q: n => `Calcola il valore assoluto: <b>|${n}|</b>`,
  abs_s: (n, a) => `Il valore assoluto è la distanza dallo 0, senza segno: ${n} è a ${qty(a, "passo")} dallo 0, quindi |${n}| = <b>${a}</b>.`,
  op_q: n => `Qual è l’opposto di <b>${n}</b>?`,
  op_s: (n, o, a) => `L’opposto ha lo stesso valore assoluto (${a}) e il segno contrario: l’opposto di ${n} è <b>${o}</b>. Insieme danno 0: se sali di ${qty(a, "piano")} e poi scendi di ${a}, torni al punto di partenza.`,
  mas_q: (a, b) => `Quale di questi due numeri ha il valore assoluto maggiore?`,
  mas_s: (a, aa, b, ab, w) => `|${a}| = ${aa} e |${b}| = ${ab}: il più lontano dallo 0 è ${il(`<b>${w}</b>`)}.`,
};
S.EC = {
  q: (a, b) => `Quale segno va ${VUOTO}? <b>${a} ☐ ${b}</b>`,
  s: (big, res, both) => `Sulla retta dei numeri ${big} è più a destra, quindi è maggiore: <b>${res}</b>.${both ? " Tra due negativi è maggiore quello più vicino allo 0." : ""}`,
  ext_q: (menor, list) => `Qual è il ${menor ? "minore" : "maggiore"} di questi numeri? <b>${list}</b>`,
  ext_s: (ord, menor, v) => `Sulla retta, da sinistra a destra: ${ord}. Il ${menor ? "minore è quello più a sinistra" : "maggiore è quello più a destra"}: <b>${v}</b>.`,
};

// m6.barras: [cosa, femminile]; il doppio delle figurine di Leo
S.BA = {
  nombres: ["Leo", "Marta", "Iris", "Enea", "Sara", "Pietro", "Nora", "Bruno", "Lucia", "Matteo"],
  cosas: [["figurine", true], ["biglie", true], ["euro", false], ["adesivi", false], ["libri", false]],
  veces: { 2: "il doppio", 3: "il triplo", 4: "il quadruplo", 5: "il quintuplo" },
};
const quante = f => f ? "Quante" : "Quanti", delle = ([o, f]) => il(o, { g: f ? "f" : "m", pl: true, p: "di" });
const barre = k => qty(k, "barra");
Object.assign(S.BA, {
  veces_q: (p1, p2, tot, c, vez, who) => `${p1} ${et(p2)} hanno in tutto ${tot} ${c[0]}. ${p2} ha ${vez} ${delle(c)} di ${p1}. ${quante(c[1])} ${c[0]} ha ${who}?`,
  veces_s: (p1, p2, k, tot, x, kx, c) => `Disegno le barre: ${p1}, 1 barra; ${p2}, ${k} barre uguali. In tutto, ${k + 1} barre = ${tot} → 1 barra = ${tot} : ${k + 1} = ${x}. ${p1} ha <b>${x} ${c[0]}</b> ${et(p2)} ${k} · ${x} = <b>${kx} ${c[0]}</b>.`,
  mas_q: (p1, p2, tot, c, d, who) => `${p1} ${et(p2)} hanno in tutto ${tot} ${c[0]}. ${p1} ha ${d} ${c[0]} in più di ${p2}. ${quante(c[1])} ${c[0]} ha ${who}?`,
  mas_s: (p1, p2, tot, d, x, xd, c) => `Disegno due barre uguali e a quella di ${p1} aggiungo un pezzo da ${d}. Se tolgo quel pezzo, restano ${tot} − ${d} = ${tot - d} in due barre uguali: ${tot - d} : 2 = ${x}. ${p2} ha <b>${x} ${c[0]}</b> ${et(p1)} ${x} + ${d} = <b>${xd} ${c[0]}</b>.`,
  dif_q: (p1, p2, c, vez, dif) => `${p2} ha ${vez} ${delle(c)} di ${p1}, cioè ${dif} ${c[0]} in più. ${quante(c[1])} ${c[0]} ha ${p1}?`,
  dif_s: (p1, p2, k, dif, x, kx, c) => k === 2 ? `La barra di ${p2} è fatta di 2 barre come quella di ${p1}: la differenza è proprio 1 barra, quindi la barra di ${p1} vale ${dif}. ${p1} ha <b>${x} ${c[0]}</b> (${et(p2)} 2 · ${x} = ${kx}).` : `La barra di ${p2} è fatta di ${k} barre come quella di ${p1}. La differenza è di ${k} − 1 = ${barre(k - 1)} = ${dif} → 1 barra = ${dif} : ${k - 1} = <b>${x} ${c[0]}</b>. (${p2} ne ha ${k} · ${x} = ${kx}.)`,
});

// m6.grandes: ogni classe si legge con il suo nome; un gruppo 000 non si legge e la sua classe non si nomina
S.GR = {
  words: (L, n) => L.words(n),
  sinMill: (L, n) => `${L.words(n - n % 1e9)} milioni ${L.words(n % 1e6)}`,      // la trappola: nominare la classe vuota
  cl: ["Miliardi", "Milioni", "Migliaia", "Unità"],
  frag: (L, x, i) => L.words(x * [1e9, 1e6, 1e3, 1][i]),
  escr_q: w => `Scrivi in cifre: <b>${w}</b>.`,
  escr_s: (parts, n) => parts.map(([c, w, d]) => w ? `${c}: «${w}» → ${d}` : `${c}: non si nominano → ${d}`).join("<br>") + `<br>Numero: <b>${n}</b>. (Ogni classe, tranne la prima, ha le sue tre cifre.)`,
  val_q: (n, d) => `Nel numero <b>${n}</b>, quanto vale la cifra ${d}?`,
  val_s: (cl, d, pos, v) => `Separo le cifre in classi partendo da destra: ${cl}. ${cap(il(d))} è nel posto ${pos}: vale <b>${v}</b>.`,
  pos: ["delle unità", "delle decine", "delle centinaia", "delle migliaia", "delle decine di migliaia", "delle centinaia di migliaia",
    "dei milioni", "delle decine di milioni", "delle centinaia di milioni", "dei miliardi"],
  lugar: { 6: "ai milioni", 7: "alle decine di milioni", 8: "alle centinaia di milioni", 9: "ai miliardi" },
  red_q: (n, l) => `Arrotonda <b>${n}</b> ${l}.`,
  red_s: (l, pn, nd, up, pos, td, r) => `Per arrotondare ${l}, guardo la cifra alla sua destra, quella ${pn}: è ${nd}${up ? " (5 o più)" : " (meno di 5)"}. La cifra ${pos} ${up ? `aumenta di uno (${td} → ${td + 1})` : `(${td}) non cambia`} e tutte quelle alla sua destra diventano zeri: <b>${r}</b>.`,
  leer_q: n => `Come si legge il numero <b>${n}</b>?`,
  leer_s: (cl, w, m0) => `Separo le cifre in classi partendo da destra: ${cl}. Leggo ogni gruppo e aggiungo «miliardi», «milioni» o «mila» secondo la classe (dopo le unità niente; se il gruppo è 000, non si legge). Si legge: <b>${w}</b>.${m0 ? " Il gruppo dei milioni è 000: la parola «milioni» non si dice." : ""}`,
};

// m6.distancia
const salti = n => qty(n, "salto"), su = x => il(`<b>${x}</b>`, { p: "su" });
S.DS = {
  dist_q: (a, b) => `Quante unità ci sono tra <b>${a}</b> e <b>${b}</b> sulla retta dei numeri?`,
  dist_s: (a, da, b, d) => `${a} e ${b} sono da parti diverse rispetto allo 0, quindi si sommano le loro distanze dallo 0. Da ${a} a 0 ${vb(da, "c’è", "ci sono")} ${qty(da, "unità")} e da 0 a ${b} ${b === 1 ? "un’altra" : `altre ${b}`}: ${da} + ${b} = <b>${d} unità</b>.`,
  distN_s: (a, b, da, db, d) => `${a} e ${b} sono tutti e due a sinistra dello 0, a ${da} e a ${db} unità di distanza: si sottraggono, ${da} − ${db} = <b>${d} unità</b>.`,
  distP_s: (a, b, d) => `${a} e ${b} sono tutti e due a destra dello 0: si sottraggono, ${b} − ${a} = <b>${d} unità</b>.`,
  rana_q: (s, c, right) => `Una rana è ${il(s, { p: "su" })} e fa ${salti(c)} di una unità verso ${right ? "destra" : "sinistra"}. Su quale numero arriva?`,
  der: "destra", izq: "sinistra", sale: "partenza",
  cruza: (s, z, c, r, dir) => `Da ${s} a 0 ${vb(z, "c’è", "ci sono")} ${salti(z)} verso ${dir}; ne ${vb(c - z, "resta", "restano")} ${c} − ${z} = ${c - z}: arriva ${su(r)}.`,
  acerca: (s, c, dir, ds, dr, r) => dr === 0 ? `Partendo da ${s}, ${salti(c)} verso ${dir} la portano proprio ${su(0)}.` : `Partendo da ${s}, ${salti(c)} verso ${dir} la avvicinano allo 0 senza raggiungerlo: arriva a ${ds} − ${c} = ${dr} unità dallo 0, ${su(r)}.`,
  sigue: (s, c, dir, ds, d, r) => `Partendo da ${s}, ${salti(c)} verso ${dir} la allontanano dallo 0: arriva a ${ds} + ${c} = ${d} unità dallo 0, ${su(r)}.`,
};

// m6.criterio
const ult = n => String(n).slice(-1), siNo = ok => `<b>${ok ? "sì" : "no"}</b>`;
const crSum = d => (n, ok, st, s) => `Per ${d}: la somma delle sue cifre è ${st} = ${s}, che ${ok ? "è" : "non è"} un multiplo di ${d} → ${siNo(ok)}.`;
S.CR = {
  multi_q: n => `Per quali di questi numeri è divisibile <b>${n}</b>? (Segna tutte le risposte giuste.)`,
  q: (n, d) => `<b>${n}</b> è divisibile per ${d}?`,
  sino: SINO,
  s: {
    2: (n, ok) => `Per 2: finisce per ${ult(n)}, che è ${ok ? "pari" : "dispari"} → ${siNo(ok)}.`,
    3: crSum(3),
    5: (n, ok) => `Per 5: finisce per ${ult(n)} → ${siNo(ok)} (deve finire per 0 o per 5).`,
    9: crSum(9),
    10: (n, ok) => `Per 10: finisce per ${ult(n)} → ${siNo(ok)} (deve finire per 0).`,
  },
  hueco_q: (x, d) => `Quali cifre possono andare ${VUOTO} perché <b>${x.replace("_", "□")}</b> sia divisibile per ${d}? (Scrivile tutte, separate da un punto e virgola.)`,
  hueco39_s: (st, s0, d, ans) => `Sommo le cifre che ci sono: ${st} = ${s0}. Con la cifra che manca, la somma deve essere un multiplo di ${d}: ${/,/.test(ans) ? "vanno bene" : "va bene"} <b>${semi(ans)}</b>.`,
  hueco_s: { 2: "Per essere divisibile per 2 deve finire con una cifra pari: <b>0; 2; 4; 6; 8</b>.", 5: "Per essere divisibile per 5 deve finire per 0 o per 5: <b>0; 5</b>.", 10: "Per essere divisibile per 10 deve finire per 0: <b>0</b>." },
};

// m6.primo
S.PR = {
  q: n => `<b>${n}</b> è un numero primo o composto?`,
  opts: ["Primo", "Composto"],
  paso: (p, n, ok, last, s, q, r) => p === 2 ? `Per 2? ${n} finisce per ${last}: ${ok ? "è pari → sì" : "è dispari → no"}.`
    : p === 3 ? `Per 3? La somma delle sue cifre è ${s}: ${ok ? "è" : "non è"} un multiplo di 3 → ${ok ? "sì" : "no"}.`
    : p === 5 ? `Per 5? ${ok ? `Finisce per ${last} → sì` : "Non finisce né per 0 né per 5 → no"}.`
    : `Per ${p}? ${divide(n, p, q, ok ? 0 : r)} → ${ok ? "sì" : "no"}.`,
  primo: (p, pp, n) => `Il numero primo seguente è ${il(p)}, e ${p} · ${p} = ${pp} supera già ${n}: non serve continuare. ${n} è <b>primo</b>.`,
  comp: (n, p, q) => `${n} = ${p} · ${q}: ha più di due divisori, è <b>composto</b>.`,
};

// m6.factoriza e m6.defact
const NON = { 7: "né per 2, né per 3, né per 5", 11: "né per 2, né per 3, né per 5, né per 7", 13: "né per 2, né per 3, né per 5, né per 7, né per 11" };
S.FA = {
  q: n => `Scomponi <b>${n}</b> in fattori primi. (Scrivi i fattori separati da · o da x, e le potenze con ^; per esempio, 2^3 · 5.)`,
  ch_q: n => `Qual è la scomposizione in fattori primi di <b>${n}</b>?`,
  hint: "Scrivi i fattori primi con le potenze. Esempio: 2^3 · 5",
  col: st => `In colonna, dividendo ogni volta per il più piccolo numero primo possibile:<br>${st}`,
  paso: (m, p, isP, last, s, q) => `${isP ? `${m} è primo` : p === 2 ? `${m} è pari` : p === 3 ? `la somma delle cifre di ${m} è ${s}, multiplo di 3` : p === 5 ? `${m} finisce per ${last}` : `${m} non è divisibile ${NON[p]}; provo con ${p}`} → ${m} : ${p} = ${q}`,
  fin: (n, list, good, grouped) => grouped ? `${n} = ${list} = <b>${good}</b>` : `${n} = <b>${list}</b>`,
  ch_no: (alt, x) => `(${alt} non va bene: ${x} non è primo.)`,
  def_q: f => `Che numero è <b>${f}</b>?`,
  def_s: (pw, vals, n) => `${pw ? "Prima le potenze: " + pw + ". Poi moltiplico" : "Moltiplico"}: ${vals} = <b>${n}</b>.`,
};

// m6.mcd, m6.mcdprob, m6.mcm, m6.mcmprob, m6.mcxtipo
S.MD = {
  q: (a, b) => `Calcola il massimo comune divisore: <b>MCD(${a}; ${b})</b>.`,
  lista_s: (a, da, b, db, c, g) => `Divisori di ${a}: ${da}. Divisori di ${b}: ${db}. ${/,/.test(c) ? `Comuni: ${c}. Il più grande: MCD` : "In comune c’è solo l’1: MCD"} = <b>${g}</b>${g === 1 ? " (sono primi tra loro)" : ""}.`,
  fac_s: (a, fa, b, fb, ch, g) => g === 1 ? `${a} = ${fa} e ${b} = ${fb}. Non hanno nessun fattore primo in comune: MCD = <b>1</b> (sono primi tra loro).` : `${a} = ${fa} e ${b} = ${fb}. Fattori comuni con l’esponente minore: ${ch ? ch + " = " : ""}<b>${g}</b>.`,
  mq: (a, b) => `Calcola il minimo comune multiplo: <b>mcm(${a}; ${b})</b>.`,
  mlista_s: (b, list, m, a, k) => `Multipli di ${b}: ${list}. Il primo che è anche multiplo di ${a} è ${il(m)} (${m} : ${a} = ${k}): mcm = <b>${m}</b>.`,
  mfac_s: (a, fa, b, fb, al, m) => `${a} = ${fa} e ${b} = ${fb}. Tutti i fattori, comuni e non comuni, con l’esponente maggiore: ${al === m ? "" : al + " = "}<b>${m}</b>.`,
  por: {
    grupos: (cosa, a, b) => `Il numero ${cosa} deve dividere sia ${a} sia ${b} (perché non avanzi niente) ed essere il più grande possibile: è il MCD.`,
    trozos: (cosa, a, b) => `La misura ${cosa} deve dividere sia ${a} sia ${b} (perché non avanzi niente) ed essere la più grande possibile: è il MCD.`,
  },
  prob: [
    { tipo: "trozos", cosa: "di ogni pezzo", q: (a, b) => `Abbiamo due nastri da ${a} cm e da ${b} cm. Vogliamo tagliarli in pezzi uguali, i più lunghi possibile, senza che avanzi niente. Quanto sarà lungo ogni pezzo (in cm)?`, s: g => `Ogni pezzo sarà lungo <b>${g} cm</b>.` },
    { tipo: "trozos", cosa: "del lato della piastrella", q: (a, b) => `Un pavimento rettangolare misura ${a} dm per ${b} dm. Vogliamo coprirlo con piastrelle quadrate uguali, le più grandi possibile, senza tagliarne nessuna. Quanto misurerà il lato di ogni piastrella (in dm)?`, s: g => `Il lato misurerà <b>${g} dm</b>.` },
    { tipo: "grupos", cosa: "di sacchetti", q: (a, b) => `Si vogliono preparare dei sacchetti uguali con ${a} caramelle alla fragola e ${b} al limone, senza che ne avanzi nessuna e con il maggior numero possibile di sacchetti. Quanti sacchetti si possono preparare?`, s: g => `Si possono preparare <b>${qty(g, "sacchetto")}</b>.`, per: true, per_q: "Quante caramelle alla fragola ci saranno in ogni sacchetto?", per_s: (g, a, x) => `Ci sono ${qty(g, "sacchetto")}: in ognuno, ${a} : ${g} = <b>${qty(x, "caramella")} alla fragola</b>.` },
    { tipo: "grupos", cosa: "di confezioni", q: (a, b) => `In cartoleria hanno ${a} matite e ${b} gomme. Vogliono preparare delle confezioni uguali, il maggior numero possibile, senza che avanzi niente. Quante confezioni possono preparare?`, s: g => `Possono preparare <b>${g} confezioni</b>.`, per: true, per_q: "Quante matite ci saranno in ogni confezione?", per_s: (g, a, x) => `Ci sono ${g} confezioni: in ognuna, ${a} : ${g} = <b>${qty(x, "matita")}</b>.` },
    { tipo: "grupos", cosa: "di squadre", q: (a, b) => `A un campo estivo vanno ${a} ragazze e ${b} ragazzi. Si vogliono formare squadre uguali (tutte con lo stesso numero di ragazze e lo stesso numero di ragazzi), il maggior numero possibile. Quante squadre si possono formare?`, s: g => `Si possono formare <b>${qty(g, "squadra")}</b>.`, per: true, per_q: "Quante ragazze ci saranno in ogni squadra?", per_s: (g, a, x) => `Ci sono ${qty(g, "squadra")}: in ognuna, ${a} : ${g} = <b>${qty(x, "ragazza")}</b>.` },
  ],
  coinc: "Sono cose che si ripetono, e cerco quando si ritrovano insieme: il primo multiplo comune, il mcm.",
  mprob: [
    { q: (a, b) => `Da una stazione partono due autobus: uno ogni ${a} minuti e l’altro ogni ${b} minuti. Sono appena partiti insieme: tra quanti minuti partiranno di nuovo insieme?`, s: m => `Partono di nuovo insieme tra <b>${m} minuti</b>.` },
    { q: (a, b) => `Un faro si accende ogni ${a} secondi e un altro ogni ${b} secondi. Si sono appena accesi insieme: tra quanti secondi si accenderanno di nuovo insieme?`, s: m => `Si accendono di nuovo insieme tra <b>${m} secondi</b>.` },
    { q: (a, b) => `Anna va in piscina ogni ${a} giorni e Marco ogni ${b} giorni. Oggi si sono incontrati. Tra quanti giorni si incontreranno di nuovo?`, s: m => `Si incontrano di nuovo tra <b>${m} giorni</b>.` },
    { q: (a, b) => `Nell’orto della scuola i pomodori si annaffiano ogni ${a} giorni e l’insalata ogni ${b} giorni. Oggi si annaffiano tutti e due. Tra quanti giorni si annaffieranno di nuovo lo stesso giorno?`, s: m => `Si annaffiano di nuovo lo stesso giorno tra <b>${m} giorni</b>.` },
  ],
  // il testo senza la domanda finale (m6.mcdprob ne mette un’altra)
  sinPreg: q => q.replace(/(\. )[^.]*\?$/, "$1"),
  x_q: q => `Per risolvere questo problema, che cosa bisogna calcolare?<br><i>${q}</i>`,
  x_opts: ["Il massimo comune divisore (MCD)", "Il minimo comune multiplo (mcm)"],
  x_s: {
    grupos: "Bisogna formare il <b>maggior numero possibile di gruppi uguali</b> senza che avanzi niente: è un problema da <b>MCD</b>.",
    trozos: "Bisogna dividere in <b>parti uguali, le più grandi possibile</b>, senza che avanzi niente: è un problema da <b>MCD</b>.",
    coinc: "Bisogna sapere <b>quando si ritrovano insieme</b> cose che si ripetono: è un problema da <b>mcm</b>.",
  },
};

// m6.esequiv e m6.frfr
S.EQ = {
  q: (f1, f2) => `${f1} e ${f2} sono equivalenti?`,
  sino: SINO,
  s: (a, e, b, c, ae, bc, yes) => `Calcolo i prodotti in croce: il numeratore della prima per il denominatore della seconda, ${a} · ${e} = ${ae}, e il denominatore della prima per il numeratore della seconda, ${b} · ${c} = ${bc}. ${yes ? "Sono uguali: <b>sì</b>, sono equivalenti." : "Sono diversi: <b>no</b>, non sono equivalenti."}`,
};
const vF = (f, sg, pl) => uno(f) ? sg : pl;
S.FF = {
  q: (f1, f2) => `Calcola ${iF(f1)} di ${f2}. (Semplifica il risultato.)`,
  prod: (f1, f2, fp, raw) => `«Di» significa «per»: ${iF(f1)} di ${f2} = ${f1} · ${f2} = ${fp} = ${raw}`,
  simp: (g, f) => `; semplifico per ${g}: <b>${f}</b>.`,
  irr: ", che è già ridotta ai minimi termini.",
  cant: (fr, tot, r1, each, r0, x, u) => `E ${iF(fr)} di ${tot} = ${tot} : ${r1}${r0 === 1 ? "" : ` · ${r0} = ${each} · ${r0}`} = <b>${x} ${x === 1 ? { alunni: "alunno", fette: "fetta" }[u] || u : u}</b>.`,
  ctx: [
    { q: (cd, ab) => `In una classe, ${iF(cd)} degli alunni ${vF(cd, "mangia", "mangiano")} in mensa e, di questi, ${iF(ab)} ${vF(ab, "prende", "prendono")} la frutta.`, f: "Quale frazione di tutta la classe prende la frutta?",
      n: (t, cd, ab) => `In una ${t > 32 ? "scuola" : "classe"} di ${t} alunni, ${iF(cd)} ${vF(cd, "mangia", "mangiano")} in mensa e, di questi, ${iF(ab)} ${vF(ab, "prende", "prendono")} la frutta. Quanti alunni prendono la frutta?`, u: "alunni" },
    { q: (cd, ab) => `Dopo una festa ${vF(cd, "avanza", "avanzano")} ${iF(cd)} della torta. Il giorno dopo mangi ${iF(ab)} di quello che è avanzato.`, f: "Quale frazione della torta intera hai mangiato?",
      n: (t, cd, ab) => t > 24 ? `Per la festa della scuola sono state tagliate alcune torte: in tutto, ${t} fette uguali. Dopo la festa ${vF(cd, "avanza", "avanzano")} ${iF(cd)} delle fette, e il giorno dopo ${vF(ab, "si mangia", "si mangiano")} ${iF(ab)} di quello che è avanzato. Quante fette si mangiano il giorno dopo?` : `Una torta è tagliata in ${t} fette uguali. Dopo una festa ${vF(cd, "avanza", "avanzano")} ${iF(cd)} della torta, e il giorno dopo mangi ${iF(ab)} di quello che è avanzato. Quante fette hai mangiato?`, u: "fette" },
    { q: (cd, ab) => `In un orto, ${iF(cd)} del terreno ${vF(cd, "è coltivato", "sono coltivati")} a pomodori e ${iF(ab)} di questa parte ${vF(ab, "è", "sono")} di pomodori ciliegini.`, f: "Quale frazione dell’orto è coltivata a ciliegini?",
      n: (t, cd, ab) => `Un orto misura ${t} m². ${cap(iF(cd))} del terreno ${vF(cd, "è coltivato", "sono coltivati")} a pomodori e ${iF(ab)} di questa parte ${vF(ab, "è", "sono")} di pomodori ciliegini. Quanti m² sono coltivati a ciliegini?`, u: "m²" },
  ],
};

// m6.frcomp
S.FC = {
  q: (a, b) => `Quale segno va ${VUOTO}? <b>${a} ☐ ${b}</b>`,
  den: res => `Hanno lo stesso denominatore (parti uguali): è maggiore quella con il numeratore maggiore. <b>${res}</b>`,
  num: res => `Hanno lo stesso numeratore: è maggiore quella con il denominatore minore, perché le sue parti sono più grandi. <b>${res}</b>`,
  mitad: (f, h, n, menos) => `${f}: la metà del denominatore è ${h}, e ${n} è di ${menos ? "meno" : "più"}, quindi ${f} è ${menos ? "minore" : "maggiore"} di 1/2.`,
  mitad_fin: res => `Con il trucco della metà, senza fare calcoli: <b>${res}</b>`,
  mcm: (b, d, m, f1, e1, k1, f2, e2, k2, n1, n2, res) => `Cerco lo stesso denominatore: mcm(${b}; ${d}) = ${m}. ${k1 === 1 ? `${f1} ha già denominatore ${m}` : `${f1} = ${e1} (moltiplico sopra e sotto per ${k1})`} e ${k2 === 1 ? `${f2} ce l’ha già` : `${f2} = ${e2} (${k1 === 1 ? "moltiplico sopra e sotto " : ""}per ${k2})`}. Confronto i numeratori, ${n1} e ${n2}: <b>${res}</b>`,
};

// m6.frprob
const parteDi = (t, b, a) => `${t} : ${b}${a > 1 ? ` · ${a}` : ""}`, restano = q => vb(q, "resta", "restano");
S.FP = {
  nom: (a, b) => `${a} ${part(b, a)}`,
  c1: [
    { q: (t, f1, f2) => `Una tavoletta di cioccolato ha ${t} quadretti. Anna ne mangia ${iF(f1)} e Leo ${iF(f2)}.`, u: "quadretto", nq: "Quanti quadretti restano?", fq: "Quale frazione della tavoletta resta?" },
    { q: (t, f1, f2) => `Hai ${t} € di paghetta. Ne spendi ${iF(f1)} per un libro e ${iF(f2)} per il cinema.`, u: "€", nq: "Quanti euro ti restano?", fq: "Quale frazione della paghetta ti resta?" },
    { q: (t, f1, f2) => `Un percorso è lungo ${t} km. Il primo giorno ne fai ${iF(f1)} e il secondo ${iF(f2)}.`, u: "km", nq: "Quanti chilometri ti restano?", fq: "Quale frazione del percorso ti resta?" },
    { q: (t, f1, f2) => `In un album ci stanno ${t} figurine. A gennaio ne attacchi ${iF(f1)} e a febbraio ${iF(f2)}.`, u: "figurina", nq: "Quante figurine ti mancano per completarlo?", fq: "Quale frazione dell’album ti resta da riempire?" },
  ],
  t1_s: (f1, t, b, a, x, f2, d, c, y, q, u) => `Le due frazioni sono dello stesso totale. ${cap(iF(f1))} di ${t} = ${parteDi(t, b, a)} = ${con(x, u)}. ${cap(iF(f2))} di ${t} = ${parteDi(t, d, c)} = ${con(y, u)}. ${cap(restano(q))} ${t} − ${x} − ${y} = <b>${con(q, u)}</b>.`,
  t1_f: (q, t, f, fs, irr) => `${cap(restano(q))} ${q} su ${t}: ${irr ? `<b>${f}</b>` : `${f} = <b>${fs}</b> (semplificando)`}.`,
  c2: [
    { q: (t, f1, f2) => `Hai ${t} €. Ne spendi ${iF(f1)} per un fumetto e poi spendi ${iF(f2)} di quello che ti resta per un pallone. Quanti euro ti restano?`, u: "€", max: 120 },
    { q: (t, f1, f2) => `Un serbatoio contiene ${t} litri d’acqua. Se ne ${vF(f1, "consuma", "consumano")} ${iF(f1)} e poi ${iF(f2)} di quello che resta. Quanti litri restano alla fine?`, u: "L", max: 900 },
    { q: (t, f1, f2) => `Un libro ha ${t} pagine. Lunedì ne leggi ${iF(f1)} e martedì ${iF(f2)} di quello che ti resta. Quante pagine ti restano da leggere?`, u: "pagina", max: 360 },
  ],
  t2_s: (f1, t, b, a, x, r, f2, d, c, y, q, u) => `Prima, ${iF(f1)} del totale: ${parteDi(t, b, a)} = ${con(x, u)}; ${restano(r)} ${t} − ${x} = ${con(r, u)}. Poi, ${iF(f2)} <b>di quello che resta</b> (non del totale): ${parteDi(r, d, c)} = ${con(y, u)}. ${cap(restano(q))} ${r} − ${y} = <b>${con(q, u)}</b>.`,
  c3: [
    { q: (f, p) => `Durante un giro in bicicletta hai percorso ${p} km, cioè ${iF(f)} del percorso. Quanti chilometri è lungo il percorso?`, u: "km", max: 12 },
    { q: (f, p) => `Hai attaccato ${p} figurine, cioè ${iF(f)} dell’album. Quante figurine ha l’album completo?`, u: "figurina", max: 15 },
    { q: (f, p) => `Hai speso ${iF(f)} della tua paghetta e ti restano ${p} €. Di quanti euro era la paghetta?`, u: "€", max: 8, queda: true },
    { q: (f, p) => `Hai già letto ${iF(f)} di un libro e ti mancano ${p} pagine. Quante pagine ha il libro?`, u: "pagina", max: 30, queda: true },
  ],
  t3_queda: (f, fq) => `Conosco la parte che resta: 1 − ${f} = ${fq} del totale. `,
  t3_s: (k, b, p, u, t, un, f, nk, n1, nb) => `${nk} = ${con(p, un)} → ${n1} = ${p} : ${k} = ${con(u, un)} (divido per il numeratore) → ${nb} = ${b} · ${u} = <b>${con(t, un)}</b> (moltiplico per il denominatore). Controllo: ${iF(f)} di ${t} = ${t} : ${b} · ${k} = ${p} ✔`,
};

// m6.decdiv
S.DD = {
  q: (D, n) => `Calcola <b>${D} : ${n}</b>.`,
  vasos_q: (d, D) => `Quanti bicchieri da ${d} litri si riempiono con ${qty(D, "litro")} di succo?`,
  caso: ["La divisione non è esatta: metto la virgola nel quoziente e continuo ad aggiungere zeri al resto.", "Il dividendo ha la virgola: metto la virgola nel quoziente quando abbasso la prima cifra decimale.", "Il divisore ha la virgola: moltiplico dividendo e divisore per 10 o per 100 finché il divisore non ha più la virgola."],
  mult: (kd, p, D, Dp, d, n) => `Il divisore ha ${kd} ${vb(kd, "cifra decimale", "cifre decimali")}: moltiplico dividendo e divisore per ${p}: ${D} · ${p} = ${Dp} e ${d} · ${p} = ${n}. Adesso divido ${Dp} : ${n}:`,
  ds_ent: (ip, n, q, r) => `${divide(ip, n, q, r)}.`,
  ds_cero: (ip, n) => `${cap(il(n))} ${il(ip, { p: "in" })} non ci sta: scrivo 0 nel quoziente.`,
  ds_paso: (first, isDec, dig, cur, n, qi, r) => `${isDec ? `Abbasso ${il(dig)}${first ? " (la prima cifra decimale) e metto la virgola nel quoziente" : ""}` : `${first ? "Metto la virgola nel quoziente e aggiungo" : "Aggiungo"} uno 0 al resto`}: ${divide(cur, n, qi, r)}.`,
  fin: (D, n, q, vasos) => `${D} : ${n} = <b>${q}${vasos ? " bicchieri" : ""}</b>.`,
};

// m6.fdp
S.FD = {
  fd_q: f => `Scrivi ${f} come numero decimale.`,
  fd_s: "Una frazione è una divisione: divido il numeratore per il denominatore.",
  df_q: x => `Scrivi <b>${x}</b> come frazione ridotta ai minimi termini.`,
  uds: { 1: "decimi", 2: "centesimi", 3: "millesimi" },
  df_s: (x, w, u, f, g, fs) => `Leggo il numero decimale ad alta voce: ${x} ${w === "uno" ? `è «un ${u.slice(0, -1)}o»` : `sono «${w} ${u}»`} = ${f}. ${g > 1 ? `Semplifico per ${g}: <b>${fs}</b>.` : `Non si può semplificare: <b>${fs}</b>.`}`,
  vf: (f, a, b, x) => `${f} = ${a} : ${b} = ${x}`,
  pct: p => `${p}%`,
  vp: (p, x) => `${p}% = ${x}`,
  cmp_q: (mayor, list) => `Qual è il numero ${mayor ? "maggiore" : "minore"}: <b>${semi(list)}</b>?`,
  cmp_s: (conv, ord, mayor, w) => `Trasformo tutto in numeri decimali: ${conv}. Ordine: ${ord}. Il ${mayor ? "maggiore" : "minore"} è <b>${w}</b>.`,
};

// m6.redondeo
const dei = l => l.replace(/^alle /, "delle ").replace(/^ai /, "dei ");
S.RD = {
  lugar: ["alle unità", "ai decimi", "ai centesimi"],
  q: (x, l) => `Arrotonda <b>${x}</b> ${l}.`,
  ctx: [(x, l) => `Il cronometro segna ${x} secondi. Arrotonda ${l}.`, (x, l) => `Un recipiente contiene ${x} litri d’acqua. Arrotonda ${l}.`, (x, l) => `Un pacco pesa ${x} kg. Arrotonda ${l}.`],
  s: (l, td, nd, res, unid) => `La cifra ${dei(l)} è ${td}; guardo quella alla sua destra, ${nd}: ${nd >= 5 ? (td === 9 ? "è 5 o più, quindi il 9 aumenta di uno: diventa 10 e si riporta 1 a sinistra, come nelle addizioni" : `è 5 o più, quindi ${il(td)} aumenta di uno e diventa ${td + 1}`) : `è minore di 5, quindi ${il(td)} non cambia`}. Le cifre alla sua destra spariscono${unid ? " (e anche la virgola)" : ""}: <b>${res}</b>.`,
};

// m6.razon, m6.cuarto, m6.esprop
const MIN = "(Scrivilo come frazione ridotta ai minimi termini.)";
const quoz = (a, b, C) => `${a === 1 ? `Per ogni ${C.u1s}` : `Ogni ${a} ${C.u1}`} ${vb(b, "c’è", "ci sono")} ${b} ${b === 1 ? C.u2s : C.u2}`;
S.RA = {
  ctx: [
    { q: (a, b) => `In un cesto ci sono ${a} mele e ${b} pere. Qual è il rapporto tra mele e pere? ${MIN}`, inv_q: (r, n) => `In un negozio di frutta il rapporto tra mele e pere è ${r}. Se ci sono ${n} pere, quante mele ci sono?`, u1: "mele", u2: "pere", u1s: "mela", u2s: "pera" },
    { q: (a, b) => `In una classe ci sono ${a} ragazze e ${b} ragazzi. Qual è il rapporto tra ragazze e ragazzi? ${MIN}`, inv_q: (r, n) => `In un campo estivo il rapporto tra ragazze e ragazzi è ${r}. Se ci sono ${n} ragazzi, quante ragazze ci sono?`, u1: "ragazze", u2: "ragazzi", u1s: "ragazza", u2s: "ragazzo" },
    { q: (a, b) => `In un rifugio per animali ci sono ${a} gatti e ${b} cani. Qual è il rapporto tra gatti e cani? ${MIN}`, inv_q: (r, n) => `In un rifugio per animali il rapporto tra gatti e cani è ${r}. Se ci sono ${n} cani, quanti gatti ci sono?`, u1: "gatti", u2: "cani", u1s: "gatto", u2s: "cane" },
    { q: (a, b) => `In un astuccio ci sono ${a} matite e ${b} pennarelli. Qual è il rapporto tra matite e pennarelli? ${MIN}`, inv_q: (r, n) => `Nell’aula di arte il rapporto tra matite e pennarelli è ${r}. Se ci sono ${n} pennarelli, quante matite ci sono?`, u1: "matite", u2: "pennarelli", u1s: "matita", u2s: "pennarello" },
    { q: (a, b) => `Per un’aranciata si mescolano ${a} bicchieri di succo e ${b} bicchieri di acqua. Qual è il rapporto tra succo e acqua? ${MIN}`, inv_q: (r, n) => `In un’aranciata il rapporto tra bicchieri di succo e bicchieri di acqua è ${r}. Se usi ${n} bicchieri di acqua, quanti di succo ti servono?`, u1: "bicchieri di succo", u2: "bicchieri di acqua", u1s: "bicchiere di succo", u2s: "bicchiere di acqua", max: 12 },
  ],
  s: (a, b, fab, g, fr, ra, rb, C) => (g > 1 ? `Rapporto = ${a} : ${b} = ${fab}. Semplifico per ${g}: <b>${fr}</b>.` : `Rapporto = ${a} : ${b} = <b>${fab}</b> (è già ridotto ai minimi termini).`) + ` ${quoz(ra, rb, C)}.`,
  inv_s: (n, rb, k, ra, x, u1, u2) => `Ogni ${rb} ${u2} ci sono ${ra} ${u1}. ${n} è ${k} volte ${rb} (${n} : ${rb} = ${k}), quindi ci sono ${k} · ${ra} = <b>${x} ${u1}</b>.`,
};
S.CU = {
  q: (f1, f2) => `Calcola x nella proporzione ${f1} = ${f2}.`,
  s: (part2, o0, o1, prod, ans, other, k, first) => `I prodotti in croce sono uguali: x · ${part2} = ${o0} · ${o1} = ${prod}, quindi x = ${prod} : ${part2} = <b>${ans}</b>. (Oppure: dal primo rapporto al secondo si moltiplica per ${k}, quindi x = ${other} ${first ? ":" : "·"} ${k} = ${ans}.)`,
  p_q: (f1, f2) => `I rapporti ${f1} e ${f2} formano una proporzione?`,
  p_s: (a, d, b, c, ad, bc, yes) => `Prodotti in croce: ${a} · ${d} = ${ad} e ${b} · ${c} = ${bc}. ${yes ? "Sono uguali: <b>sì</b>, formano una proporzione." : "Sono diversi: <b>no</b>, non formano una proporzione."}`,
  sino: SINO,
};

// m6.directa, m6.inversa, m6.prtipo, m6.prtabla
S.DI = {
  ctx: [
    { q: (a, A, b) => `${a} quaderni uguali costano ${A} €. Quanto costano ${b} quaderni?`, eur: true, u: [50, 300], u1: "quaderno", uu: " €", mas: "più quaderni → più soldi" },
    { q: (a, A, b) => `${a} kg di arance costano ${A} €. Quanto costano ${b} kg?`, eur: true, u: [120, 350], u1: "chilo", uu: " €", mas: "più chili → più soldi" },
    { q: (a, A, b) => `${a} biglietti del cinema costano ${A} €. Quanto costano ${b} biglietti?`, eur: true, u: [400, 900], u1: "biglietto", uu: " €", mas: "più biglietti → più soldi" },
    { q: (a, A, b) => `Una stampante stampa ${A} pagine in ${a} minuti. Quante pagine stampa in ${b} minuti?`, u: [8, 30], u1: "minuto", uu: " pagine", mas: "più minuti → più pagine" },
    { q: (a, A, b) => `Per ${a} persone si usano ${A} g di farina. Quanti grammi servono per ${b} persone?`, u: [40, 120], u1: "persona", uu: " g", mas: "più persone → più farina" },
  ],
  s: (mas, b, fA, bA, a, fr, u1, fu, uu) => `Diretta: ${mas}. Proporzione: ${a} : ${b} = ${fA} : x. In croce: x = ${b} · ${fA} : ${a} = ${bA} : ${a} = <b>${fr}${uu}</b>. (Oppure riduco all’unità: 1 ${u1} → ${fA} : ${a} = ${fu}${uu}; ${b} → ${b} · ${fu} = ${fr}${uu}.)`,
};
const oraGiorno = r => r.replace(/^1 giorni$/, "1 giorno").replace(/^1 ore$/, "1 ora");
S.IN = {
  ctx: [
    { q: (a, A, b) => `${a} imbianchini impiegano ${A} giorni per dipingere una scuola. Quanti giorni impiegherebbero ${b} imbianchini?`, a: [2, 8], A: [2, 12], mas: m => m ? "più imbianchini → meno giorni" : "meno imbianchini → più giorni", prod: "giornate di lavoro", u: "giorni" },
    { q: (a, A, b) => `Con ${a} ${vb(a, "rubinetto", "rubinetti uguali")} un serbatoio si riempie in ${A} ore. Quante ore ci vorrebbero con ${qty(b, "rubinetto")}?`, a: [1, 6], A: [2, 12], half: true, horas: true, mas: m => m ? "più rubinetti → meno tempo" : "meno rubinetti → più tempo", prod: "ore di rubinetto", u: "ore" },
    { q: (a, A, b) => `Andando a ${a} km/h, un viaggio dura ${qty(A, "ora")}. Quante ore durerebbe andando a ${b} km/h?`, v: [40, 50, 60, 70, 80, 90, 100, 120], A: [1, 6], half: true, horas: true, mas: m => m ? "più velocità → meno tempo" : "meno velocità → più tempo", prod: "km di viaggio", u: "ore" },
    { q: (a, A, b) => `Un premio si divide in parti uguali tra ${a} amici e ognuno riceve ${A} €. Quanto riceverebbe ognuno se gli amici fossero ${b}?`, a: [2, 8], A: [6, 60], half: true, money: true, mas: m => m ? "più amici → meno soldi a testa" : "meno amici → più soldi a testa", prod: "€ del premio", u: "€" },
    { q: (a, A, b) => `In un rifugio c’è da mangiare per ${a} persone per ${A} giorni. Per quanti giorni basterebbe se le persone fossero ${b}?`, a: [2, 10], A: [3, 20], mas: m => m ? "più persone → meno giorni" : "meno persone → più giorni", prod: "razioni di cibo", u: "giorni" },
  ],
  hmed: (u, h) => ` ${u} (${h} h 30 min)`,
  s: (mas, a, A, P, prod, b, r) => `Inversa: ${mas}. Il prodotto non cambia: ${a} · ${A} = ${P} (${prod}). Con ${b}: ${P} : ${b} = <b>${oraGiorno(r)}</b>. (Proporzione, con il primo rapporto invertito: ${b} : ${a} = ${A} : x.)`,
};
S.PT = {
  q: s => `Che relazione c’è tra queste grandezze?<br><i>${s}</i>`,
  tipos: ["Direttamente proporzionali", "Inversamente proporzionali", "Non sono proporzionali"],
  items: [
    ["Il numero di biglietti comprati e il prezzo totale", 0], ["I chili di pane e quanto costano", 0], ["Il tempo e la distanza percorsa da un treno che va sempre alla stessa velocità", 0],
    ["Il lato di un quadrato e il suo perimetro", 0], ["I litri di vernice e i metri quadrati dipinti", 0], ["Le persone che vanno a un pranzo e i panini da preparare", 0],
    ["Il numero di imbianchini e i giorni che impiegano per dipingere una scuola", 1], ["La velocità di un’auto e il tempo che impiega per fare un viaggio", 1],
    ["Il numero di persone che si dividono un premio e quanto riceve ciascuna", 1], ["I litri che escono da un rubinetto ogni minuto e il tempo che serve per riempire una vasca", 1],
    ["L’età di una persona e la sua altezza", 2], ["Il lato di un quadrato e la sua area", 2], ["Il numero di scarpe e l’età", 2], ["La temperatura e l’ora del giorno", 2],
  ],
  s: [
    "Se una raddoppia, raddoppia anche l’altra: sono <b>direttamente proporzionali</b>.",
    "Se una raddoppia, l’altra si riduce alla metà: sono <b>inversamente proporzionali</b>.",
    "Possono essere legate tra loro, ma al doppio di una non corrisponde né il doppio né la metà dell’altra: <b>non sono proporzionali</b>.",
  ],
};
S.TB = {
  dir: [["Biglietti", "Prezzo (€)"], ["Ore", "Chilometri"], ["Pacchi", "Biscotti"], ["Scatole", "Matite"]],
  inv: [["Imbianchini", "Giorni"], ["Rubinetti", "Ore"], ["Amici", "€ a testa"]],
  dir_q: `Le due grandezze sono <b>direttamente</b> proporzionali. Quale numero va ${VUOTO}?`,
  inv_q: `Le due grandezze sono <b>inversamente</b> proporzionali. Quale numero va ${VUOTO}?`,
  dir_s: (yj, xj, k, xh, yh) => `Diretta: il quoziente è sempre lo stesso, ${yj} : ${xj} = ${k}. Il numero che manca è ${xh} · ${k} = <b>${yh}</b>.`,
  inv_s: (xj, yj, P, xh, yh) => `Inversa: il prodotto è sempre lo stesso, ${xj} · ${yj} = ${P}. Il numero che manca è ${P} : ${xh} = <b>${yh}</b>.`,
};

// m6.aumento e m6.original (sempre al singolare: «un paio di scarpe»)
S.AU = {
  objs: [["uno zaino", 20, 60], ["un paio di scarpe da ginnastica", 30, 90], ["un pallone", 10, 40], ["una maglietta", 10, 30], ["un videogioco", 30, 70], ["un paio di cuffie", 20, 80], ["una bici", 100, 300], ["un monopattino", 80, 250]],
  desc_q: (obj, P, p) => `${cap(obj)} costa ${P} € e ha ${pct(p)} di sconto. Quanto paghi?`,
  desc_s: (p, q, pc, P, r, dsc) => `Con ${pct(p)} di sconto pago ${pct(q)} del prezzo, perché 100 − ${p} = ${q}: ${pc} · ${P} = <b>${r} €</b>. (Oppure: ${pct(p)} di ${P} è ${dsc} €, e ${P} − ${dsc} = ${r} €.)`,
  subidas: [["l’abbonamento alla piscina", 20, 60], ["il biglietto del cinema", 6, 12], ["la quota della squadra di calcio", 20, 50], ["il noleggio di una bici per un giorno", 8, 20], ["la gita di fine anno", 20, 40]],
  aum_q: (obj, P, p) => `${cap(obj)} costava ${P} € e aumenta ${pct(p, "di")}. Quanto costa adesso?`,
  aum_s: (p, q, pc, P, r, i) => `Se aumenta ${pct(p, "di")}, pago ${pct(q)} di quello che costava, perché 100 + ${p} = ${q}: ${pc} · ${P} = <b>${r} €</b>. (Oppure: ${pct(p)} di ${P} è ${i} €, e ${P} + ${i} = ${r} €.)`,
  // IVA italiana: ordinaria 22%; libri 4%; ristorante 10%
  iva: [["una bici", 22, 120, 400], ["un monopattino", 22, 80, 300], ["un paio di cuffie", 22, 20, 90], ["una console per videogiochi", 22, 150, 400], ["uno zaino", 22, 20, 60], ["un libro", 4, 10, 30], ["un pranzo al ristorante", 10, 20, 80]],
  iva_no: (P, p) => P === 200 && p === 22,   // il prezzo della lezione
  iva_q: (obj, P, p) => `${cap(obj)} costa ${P} € senza IVA. Con l’IVA ${pct(p, "a")}, quanto si paga?`,
  iva_s: (p, pc, P, i, r, pct2) => `L’IVA è un aumento: ${pct(p)} di ${P} è ${pc} · ${P} = ${i} €. Totale: ${P} + ${i} = <b>${r} €</b>. (Oppure: ${pct2} · ${P} = ${r} €.)`,
};
S.OR = {
  objs: ["un libro", "un gioco da tavolo", "una maglietta", "un paio di scarpe da ginnastica", "uno zaino", "un pallone"],
  q: (pay, obj, p) => `Ho pagato ${pay} € per ${obj} con ${pct(p)} di sconto. Quanto costava prima dello sconto?`,
  s10: (p, q, pay, k, d10, O, dsc) => `Ho pagato ${pct(q)} del prezzo, perché 100 − ${p} = ${q}: ${pay} € corrispondono ${pct(q, "a")}. Il 10% è ${pay} : ${k} = ${d10} €, e il 100% è 10 · ${d10} = <b>${O} €</b>. Controllo: ${pct(p)} di ${O} è ${dsc} €, e ${O} − ${dsc} = ${pay} € ✔`,
  s25: (pay, q4, O, dsc) => `Ho pagato il 75% del prezzo (100 − 25 = 75), cioè tre quarti. Un quarto (il 25%) è ${pay} : 3 = ${q4} €, e il prezzo intero è 4 · ${q4} = <b>${O} €</b>. Controllo: ${O} − ${dsc} = ${pay} € ✔`,
  s75: (pay, O, dsc) => `Ho pagato il 25% del prezzo (100 − 75 = 25), cioè la quarta parte: il prezzo intero è 4 · ${pay} = <b>${O} €</b>. Controllo: il 75% di ${O} è ${dsc} €, e ${O} − ${dsc} = ${pay} € ✔`,
};

// m6.dinero
S.DN = {
  pc: (p, P, v, k, d) => `${p}% di ${P} = ${k ? `${{ 2: "la metà", 4: "la quarta parte", 5: "la quinta parte" }[k] || "la decima parte"}: ${P} : ${k}` : `${d} · ${P}`} = ${v} €`,
  para: ["i regali", "le figurine", "il cinema", "le caramelle"],
  aho_q: (P, a) => `Ricevi ${P} € di paghetta al mese e decidi di metterne da parte ${pct(a)} appena li ricevi. Quanti euro risparmi al mese?`,
  pre_q: (P, a, o, c) => `La tua paghetta è di ${P} € al mese. Prima ne metti da parte ${pct(a)} e poi ne spendi ${pct(o)} per lo svago. Quanti euro ti restano per ${c}?`,
  pre_s: (sa, so, P, va, vo, vr, rest, a, o) => `Risparmio: ${sa}. Svago: ${so}. ${cap(mi(vr))} ${P} − ${va} − ${vo} = <b>${vr} €</b> (${pct(rest)} della paghetta, perché 100 − ${a} − ${o} = ${rest}).`,
  objs: [["un pallone", 15, 35], ["un paio di pattini", 30, 70], ["un gioco da tavolo", 18, 45], ["un paio di cuffie", 20, 60], ["un libro", 12, 25]],
  plan_q: (o, C, h, s) => `Vuoi comprare ${o} da ${C} €. ${h ? `Hai già ${h} € nel salvadanaio e risparmi` : "Risparmi"} ${s} € a settimana. Quante settimane ti servono per avere tutti i soldi?`,
  falta: (C, h, F) => `Mi mancano ${C} − ${h} = ${F} €. `,
  plan_s: (F, s, q, r, qs, q1) => `${divide(F, s, q, r)}: in ${q} settimane avrei ${q} · ${s} = ${qs} €, che non bastano. Mi serve una settimana in più: <b>${q1} settimane</b>.`,
  plan_ok: (F, s, q) => `${F} : ${s} = <b>${qty(q, "settimana")}</b> (${q} · ${s} = ${F} €, giusti giusti).`,
  envases: [["caffè", [250, 500], 8, 16], ["riso", [500, 1000], 1, 3], ["biscotti", [200, 400, 500], 4, 9], ["cereali", [375, 500, 750], 3, 7], ["formaggio", [250, 400, 500], 9, 16]],
  ab: ["A", "B"],
  uni_q: (o, ga, pa, gb, pb) => `${cap(o)}: la confezione A, da ${ga} g, costa ${pa} € e la confezione B, da ${gb} g, costa ${pb} €. Quale costa meno al chilo?`,
  uni_s: (L, g, k, p, m, pm, km, u) => g === 1000 ? `${L}: 1000 g = 1 kg → <b>${u} € al chilo</b>.` : `${L}: ${g} g = ${k} kg → ${p} : ${k}; moltiplico dividendo e divisore per ${m}: ${pm} : ${km} = <b>${u} € al chilo</b>.`,
  uni_fin: (w, d) => `Costa meno la <b>${w}</b>: risparmi ${d} € per ogni chilo.`,
  int_q: (C, r, n) => `Metti ${C} € in un conto di risparmio che dà ${pct(r)} di interesse all’anno. Quanti euro di interessi ti dà la banca in ${n === 1 ? "un anno?" : `${n} anni, se ogni anno ti dà la stessa somma?`}`,
  int_s: (r, C, d, i, n, t, tot) => `Interessi di un anno: ${pct(r)} di ${C} è ${d} · ${C} = ${n > 1 ? `${i} €. In ${n} anni: ${n} · ${i} = <b>${t} €</b>.` : `<b>${i} €</b>.`} Alla fine avrò ${tot} €.`,
};

// m6.horario
const mezzo = (w, m) => +m ? `${w} e ${qty(+m, "minuto")}` : w;                // mezzogiorno e 20 minuti
S.HO = {
  f: ["Ore", "Minuti"],
  dur: (h, m) => h ? `${h} h ${m} min` : `${m} min`,
  ctx: [(s, d) => `Un treno parte ${ore(s, "a")} e il viaggio dura ${d}. A che ora arriva?`, (s, d) => `Un film comincia ${ore(s, "a")} e dura ${d}. A che ora finisce?`,
    (s, d) => `Esci di casa ${ore(s, "a")} e ci metti ${d} per arrivare a casa dei nonni. A che ora arrivi?`, (s, d) => `Una partita comincia ${ore(s, "a")} e dura ${d} con l’intervallo. A che ora finisce?`],
  mas_h: (s, h, r) => `${s} + ${h} h = ${r}.`,
  mas_m: (s, m, r) => `${s} + ${m} min = <b>${r}</b>.`,
  mas_m_c: (s, m, h, mm, mr, r) => `${s} + ${m} min = ${h} h ${mm} min, e ${mm} min = 1 h${mr ? ` ${mr} min` : ""}: <b>${r}</b>.`,
  dec_q: x => `Quanti minuti sono <b>${x} h</b>?`,
  dec_s: (x, w, wm, f, fm, r) => `${w ? `${w} h = ${w} · 60 = ${wm} min. ` : ""}${f === 0.5 ? "0,5 h è mezz’ora" : f === 0.25 ? "0,25 h è un quarto d’ora" : "0,75 h sono tre quarti d’ora"}: ${w ? `${fm} min. In tutto, ${wm} + ${fm} = <b>${r} min</b>.` : `<b>${r} min</b>.`}${f === 0.5 ? ` (Non sono ${w ? w + " h " : ""}50 min!)` : ""}`,
  r24_q: s => `Come si ${/^le /.test(s) ? "scrivono" : "scrive"} <b>${s}</b> con l’orologio a 24 ore?`,
  dice: { m: (h, m) => `${ore(`${h}:${m}`)} ${daytime(h)}`, t: (h, m) => `${ore(`${h}:${m}`)} ${daytime(h + 12)}`, n: (h, m) => `${ore(`${h}:${m}`)} ${daytime(h + 12)}`, md: (h, m) => mezzo("mezzogiorno", m), mn: (h, m) => mezzo("mezzanotte", m) },
  r24_s: {
    m: g => `Prima di mezzogiorno l’ora non cambia: <b>${g}</b>.`,
    t: g => `Di pomeriggio e di sera si aggiunge 12 alle ore: <b>${g}</b>.`,
    n: g => `Di pomeriggio e di sera si aggiunge 12 alle ore: <b>${g}</b>.`,
    md: g => `A mezzogiorno sono le 12, e l’ora non cambia: <b>${g}</b>. (Si aggiunge 12 solo dall’una del pomeriggio in poi.)`,
    mn: g => `A mezzanotte l’orologio ricomincia da 0: <b>${g}</b>. (Le «24:…» non esistono.)`,
  },
};

// m6.compleja
S.CX = {
  u: { m: "metri", kg: "chili", L: "litri" },
  q: (m, u) => `Trasforma <b>${m}</b> in ${u}.`,
  p: (a, op, v, u) => `${a} = ${op} = ${v} ${u}`,
  s: (parts, vals, r, u) => `Trasformo ogni parte in ${S.CX.u[u] || u}: ${parts.join("; ")}. Sommo: ${vals.join(" + ")} = <b>${r} ${u}</b>.`,
};

// m6.volumen e m6.capvol
const mf = (o, w) => /^una /.test(o) ? w.slice(0, -1) + "a" : w;               // una scatola lunga, un astuccio lungo
const tre = (o, a, b, c, u, alto = "alto") => `${mf(o, "lungo")} ${a} ${u}, ${mf(o, "largo")} ${b} ${u} e ${mf(o, alto)} ${c} ${u}`;
const fine = (m, u) => m.replace(/= ([^=]+)$/, (x, r) => `= <b>${r} ${u}</b>`);  // l’unità insieme al risultato
S.VO = {
  cajas: ["una scatola da scarpe", "un astuccio", "una scatola di biscotti", "un cassetto", "una scatola di cereali"],
  caja_q: (o, a, b, c) => `Qual è il volume di ${o} ${tre(o, a, b, c, "cm")}? (in cm³)`,
  orto_s: (m, u) => `Volume di una scatola = lunghezza · larghezza · altezza = ${fine(m, u)}.`,
  cubo_q: a => `Qual è il volume di un cubo con lo spigolo di ${a} cm? (in cm³)`,
  cubo_s: (a, aa, v) => `Volume del cubo = spigolo · spigolo · spigolo = ${a} · ${a} · ${a} = ${aa} · ${a} = <b>${v} cm³</b>.`,
  sitios: [["una stanza", [2.5, 3, 2.4]], ["un ripostiglio", [2, 2.5]], ["una piccola aula", [3, 2.5]], ["una piscina", [1.5, 2]], ["una piscina gonfiabile", [0.5, 1]]],
  hab_q: (s, a, b, c) => `${cap(s)} è ${tre(s, a, b, c, "m", /piscina/.test(s) ? "profondo" : "alto")}. Qual è il suo volume? (in m³)`,
  cv_q: (x, a, b) => `Trasforma <b>${x} ${a}</b> in ${b}.`,
  cv_s: (a, b, up, x, r) => `Con i volumi ogni gradino della scala vale 1000 (1 dm³ = 1000 cm³, 1 m³ = 1000 dm³). Da ${a} a ${b} si ${up ? "sale di un gradino: si divide per 1000" : "scende di un gradino: si moltiplica per 1000"}. ${x} ${up ? ":" : "·"} 1000 = <b>${r} ${b}</b>.`,
};
S.CV = {
  recip: ["un acquario", "una vaschetta per i pesci", "una scatola di plastica", "un contenitore di plastica"],
  acu_q: (o, a, b, c) => `${cap(o)} è ${tre(o, a, b, c, "cm")}. Quanti litri d’acqua ci stanno?`,
  acu_s: (a, b, c, da, db, dc, m, v) => `Siccome 1 dm³ = 1 L, trasformo le misure in dm: ${a} cm = ${da} dm, ${b} cm = ${db} dm, ${c} cm = ${dc} dm. Volume = ${m} dm³ = <b>${v} L</b>.`,
  peq: ["una siringa", "un misurino", "un flacone di profumo", "una provetta"],
  ml_q: (o, x) => `In ${o} ci stanno ${x} cm³ di liquido. Quanti millilitri sono?`,
  ml_s: x => `1 cm³ = 1 mL (mille cubetti da 1 cm³ riempiono 1 dm³, che è 1 L = 1000 mL): ${x} cm³ = <b>${x} mL</b>.`,
  cml_q: x => `Quanti litri sono <b>${x} cm³</b>?`,
  cml_s: (x, r) => `1000 cm³ = 1 dm³ = 1 L, quindi divido per 1000: ${x} : 1000 = <b>${r} L</b>.`,
  gran: ["una piscina", "un serbatoio", "una cisterna", "una vasca"],
  m3_q: (o, x) => `In ${o} ${vb(x, "ci sta", "ci stanno")} ${x} m³ d’acqua. Quanti litri sono?`,
  m3_s: (x, r) => `1 m³ = 1000 dm³ = 1000 L, quindi moltiplico per 1000: ${x} · 1000 = <b>${r} L</b>.`,
  dep_q: (a, b, c) => `Un serbatoio misura ${a} m × ${b} m × ${c} m. Quanti litri ci stanno?`,
  dep_s: (m, v, l) => `Volume = ${m} m³. Siccome 1 m³ = 1000 L: ${v} · 1000 = <b>${l} L</b>.`,
};

// m6.poligono
S.PO = {
  nom: { 4: "quadrilatero (4 lati)", 5: "pentagono (5 lati)", 6: "esagono (6 lati)", 7: "ettagono (7 lati)", 8: "ottagono (8 lati)", 9: "ennagono (9 lati)", 10: "decagono (10 lati)", 11: "poligono di 11 lati", 12: "dodecagono (12 lati)" },
  nomReg: { 3: "triangolo equilatero", 4: "quadrato", 5: "pentagono regolare (5 lati)", 6: "esagono regolare (6 lati)", 8: "ottagono regolare (8 lati)", 9: "ennagono regolare (9 lati)", 12: "dodecagono regolare (12 lati)" },
  suma_q: nm => `Qual è la somma degli angoli di un ${nm}, in gradi?`,
  suma_s: (n, t, s, bold) => `${n === 3 ? `Un triangolo è già ${n} − 2 = 1 triangolo` : `Da un vertice il poligono si divide in ${n} − 2 = ${qty(t, "triangolo")}`}, e in ogni triangolo la somma degli angoli è 180°: ${t} · 180° = ${bold ? `<b>${s}°</b>` : `${s}°`}.`,
  reg_q: nm => `Quanti gradi misura ogni angolo di un ${nm}? (I suoi angoli sono tutti uguali.)`,
  reg_s: (n, s, a) => `${cap(il(n, { pl: true }))} angoli sono uguali: ${s}° : ${n} = <b>${a}°</b>.`,
  inv_q: s => `La somma degli angoli di un poligono è ${s}°. Quanti lati ha?`,
  inv_s: (s, t, n) => `In ogni triangolo la somma degli angoli è 180°: ${s} : 180 = ${qty(t, "triangolo")}. Il poligono ha due lati in più dei triangoli: ${t} + 2 = <b>${qty(n, "lato")}</b>.`,
};

// m6.romboide, m6.compuesta, m6.regular
S.AR = {
  q: f => `Calcola l’area di ${f} (in cm²).`,
  fig: ["questo parallelogramma", "questo rombo", "questa figura"],
  romb_s: (b, h, r, side) => `Area del parallelogramma = base · altezza = ${b} · ${h} = <b>${r} cm²</b>. (L’altezza, non il lato inclinato di ${side} cm!)`,
  rombo_s: (D, d, Dd, r) => `Area del rombo = diagonale maggiore · diagonale minore : 2 = ${D} · ${d} : 2 = ${Dd} : 2 = <b>${r} cm²</b>.`,
  comp_s: (W, w1, H1, a1, w, h2, a2, r) => `La divido in due rettangoli. Quello a sinistra: ${w1} · ${H1} = ${a1} cm². Quello a destra è largo ${W} − ${w1} = ${w} cm e alto ${h2} cm: ${w} · ${h2} = ${a2} cm². Totale: ${a1} + ${a2} = <b>${r} cm²</b>.`,
  nreg: { 5: "pentagono", 6: "esagono", 8: "ottagono" },
  reg_q: nm => `Calcola l’area di questo ${nm} regolare (in cm²).`,
  reg_s: (n, l, p, a, pa, r) => `Perimetro = ${n} · ${l} = ${p} cm. Area = perimetro · apotema : 2 = ${p} · ${a} : 2 = ${pa} : 2 = <b>${r} cm²</b>.`,
};

// m6.ciarea e m6.radio
const PI = "(Usa π = 3,14.)";
S.CI = {
  objs: [["un piatto", 9, 14], ["una pizza", 12, 20], ["un tavolo rotondo", 40, 70], ["un orologio da parete", 10, 20], ["un tappeto rotondo", 50, 100], ["un sottobicchiere", 4, 6]],
  area_q: (obj, v, isD) => `${cap(obj)} ha il ${isD ? "diametro" : "raggio"} di ${v} cm. Qual è la sua area, in cm²? ${PI}`,
  rad: (D, r) => `Il raggio è la metà del diametro: ${D} : 2 = ${r} cm. `,
  area_s: (r, rr, A) => `Area = π · raggio · raggio = 3,14 · ${r} · ${r} = 3,14 · ${rr} = <b>${A} cm²</b>.`,
  rad_q: (obj, L) => `Il bordo di ${obj} è lungo ${L} cm. Quanto misura il raggio, in cm? ${PI}`,
  rad_s: (L, L100, r) => `La lunghezza della circonferenza è C = 2 · 3,14 · raggio = 6,28 · raggio. Per trovare il raggio faccio l’operazione inversa: ${L} : 6,28. Moltiplico dividendo e divisore per 100 per togliere la virgola al divisore: ${L100} : 628 = <b>${r} cm</b>.`,
  diam_q: (obj, L) => `Il bordo di ${obj} è lungo ${L} cm. Quanto misura il diametro, in cm? ${PI}`,
  diam_s: (L, L100, d) => `La lunghezza della circonferenza è C = 3,14 · diametro. Faccio l’operazione inversa: ${L} : 3,14. Moltiplico dividendo e divisore per 100: ${L100} : 314 = <b>${d} cm</b>.`,
};

// m6.coordenadas
S.CO = {
  q: "Quali sono le coordinate del punto P? Scrivi prima la x e poi la y.",
  hor: x => x > 0 ? `${x} a destra` : x < 0 ? `${-x} a sinistra` : "nessuno spostamento in orizzontale",
  ver: y => y > 0 ? `${y} in alto` : y < 0 ? `${-y} in basso` : "nessuno spostamento in verticale",
  s: (x, y, hx, vy) => `Parto dall’origine (0; 0): prima la x (di quanto mi sposto a destra o a sinistra) e poi la y (di quanto in alto o in basso). P = <b>(${x}; ${y})</b>: ${hx} e ${vy}.`,
};

// m6.redondos
S.RE = {
  cuerpos: ["Un cilindro", "Un cono", "Una sfera"], prisma: "Un prisma",
  figs: ["un rettangolo che ruota intorno a uno dei suoi lati", "un triangolo rettangolo che ruota intorno a uno dei lati dell’angolo retto", "un semicerchio che ruota intorno al suo diametro"],
  figsC: ["Un rettangolo", "Un triangolo rettangolo", "Un semicerchio"], circ: "Un quadrato",
  gen_q: f => `Quale solido si forma con ${f}?`,
  fig_q: c => `Quale figura piana, ruotando intorno a un asse, forma ${c.toLowerCase()}?`,
  gen_s: ["Un rettangolo che ruota intorno a un lato forma un <b>cilindro</b>: il lato sull’asse è l’altezza e l’altro lato è il raggio delle basi.",
    "Un triangolo rettangolo che ruota intorno a un cateto (un lato dell’angolo retto) forma un <b>cono</b>: quel cateto è l’altezza, l’altro è il raggio della base e il lato inclinato è l’apotema (la generatrice).",
    "Un semicerchio che ruota intorno al suo diametro forma una <b>sfera</b>, con lo stesso raggio del semicerchio."],
  f: ["Raggio della base (cm)", "Altezza (cm)"],
  med_q: (tri, a, b) => tri ? `Un triangolo rettangolo ha i cateti (i lati dell’angolo retto) di ${a} cm e di ${b} cm. Ruota intorno al cateto di ${b} cm e forma un cono. Quanto misurano il raggio della base e l’altezza?` : `Un rettangolo di ${a} cm × ${b} cm ruota intorno al lato di ${b} cm e forma un cilindro. Quanto misurano il raggio delle basi e l’altezza?`,
  med_s: (tri, a, b) => `Il ${tri ? "cateto" : "lato"} intorno a cui ruota (${b} cm) sta sull’asse: è l’<b>altezza</b> del ${tri ? "cono" : "cilindro"}. L’altro ${tri ? "cateto" : "lato"} (${a} cm) gira tutto intorno e disegna il bordo della base: è il <b>raggio</b>. Raggio ${a} cm, altezza ${b} cm.`,
  botes: ["un barattolo di pomodoro", "una lattina di aranciata", "un tubo di patatine", "un barattolo di matite", "una candela cilindrica"],
  eti_q: (o, x, diam) => `L’etichetta di ${o} fa un giro completo senza sovrapporsi. Se il ${diam ? "diametro" : "raggio"} è di ${x} cm, quanti centimetri è lunga l’etichetta? (π = 3,14)`,
  eti_s: (r, L) => `L’etichetta è lunga quanto la circonferenza di base: C = 2 · π · r = 2 · 3,14 · ${r} = 6,28 · ${r} = <b>${L} cm</b>.`,
  eti_d: (d, L) => `L’etichetta è lunga quanto la circonferenza di base. Con il diametro: C = π · d = 3,14 · ${d} = <b>${L} cm</b>.`,
  nom: ["L’apotema (la generatrice)", "L’altezza", "Il raggio", "Il vertice"],
  elem: [["In un cono, come si chiama il segmento che va dal vertice al centro della base?", 1], ["In un cilindro, come si chiama la distanza dal centro di una base al suo bordo?", 2],
    ["In un cono, come si chiama il punto in alto, dove finisce la superficie curva?", 3], ["In una sfera, come si chiama la distanza dal centro a un punto qualsiasi della superficie?", 2],
    ["In un cilindro, come si chiama la distanza tra le due basi?", 1]],
  elem_s: ["È l’<b>apotema</b> (la generatrice): va lungo la superficie, dal vertice al bordo della base.", "È l’<b>altezza</b>: è perpendicolare alla base (non va lungo la superficie, come l’apotema).", "È il <b>raggio</b>.", "È il <b>vertice</b> del cono."],
};

// m6.movimientos
const caselle = n => qty(n, "casella");
S.MV = {
  tras_q: (x, y, dx, der, dy, arr) => `Trasla il punto P (${x}; ${y}) di ${caselle(dx)} ${der ? "a destra" : "a sinistra"} e di ${dy} ${arr ? "in alto" : "in basso"}. Quali sono le sue nuove coordinate?`,
  tras_s: (x, dx, nx, y, dy, ny) => `In orizzontale cambia la x: ${x} ${dx > 0 ? "+" : "−"} ${Math.abs(dx)} = ${nx}. In verticale cambia la y: ${y} ${dy > 0 ? "+" : "−"} ${Math.abs(dy)} = ${ny}. Nuovo punto: <b>(${nx}; ${ny})</b>.`,
  sim_q: (x, y, vert, e) => `Qual è il simmetrico del punto P (${x}; ${y}) rispetto all’asse ${vert ? "verticale" : "orizzontale"} che passa per ${il(e)} dell’asse ${vert ? "orizzontale" : "verticale"} (la linea blu)?`,
  sim_s: (vert, e, p, d, antes, r, res) => `Il punto è ${antes ? `${e} − ${p}` : `${p} − ${e}`} = ${caselle(d)} ${vert ? (antes ? "a sinistra" : "a destra") : (antes ? "sotto" : "sopra")} ${vert ? "dell’asse" : "l’asse"}. Il suo simmetrico sta alla stessa distanza, dall’altra parte: ${antes ? `${e} + ${d}` : `${e} − ${d}`} = ${r}. ${vert ? "La y non cambia" : "La x non cambia"}: <b>${semi(res)}</b>.`,
  giro_q: m => `Di quanti gradi ruota la lancetta dei minuti di un orologio in ${qty(m, "minuto")}?`,
  giro_s: (m, g) => `In 60 minuti fa un giro completo, 360°: ogni minuto ruota di 360 : 60 = 6°. In ${qty(m, "minuto")}, ${m} · 6 = <b>${g}°</b>.`,
};

// m6.media, m6.rango, m6.tipovar
S.ME = {
  ctx: [["Gol segnati dalla squadra in ogni partita", 0, 6, " gol"], ["Voti delle verifiche di Lucia", 4, 10, ""], ["Punti di una giocatrice di pallacanestro in ogni partita", 2, 24, " punti"], ["Minuti che Enea impiega ogni giorno per arrivare a scuola", 8, 25, " minuti"], ["Libri letti da ogni alunno del gruppo in questo trimestre", 0, 9, " libri"]],
  q: (c, d) => `${c}: <b>${d}</b>. Qual è la media?`,
  s: (sum, s, n, m, u) => `Sommo tutti i dati: ${sum} = ${s}. Divido per quanti sono (${n}): ${s} : ${n} = <b>${conU(m, u)}</b>.`,
};
S.RG = {
  ctx: [["Gol segnati in ogni partita dell’intervallo", 0, 8, " gol"], ["Voti della classe in una verifica", 1, 10, ""], ["Altezze di un gruppo di amici, in cm", 128, 165, " cm"], ["Punti di una squadra in ogni partita", 10, 60, " punti"]],
  q: (c, d) => `${c}: <b>${d}</b>. Qual è il campo di variazione?`,
  s: (mx, mn, r, u) => `Il dato più grande è ${mx} e il più piccolo è ${mn}: campo di variazione = ${mx} − ${mn} = <b>${conU(r, u)}</b>.`,
  temp_q: d => `Temperature minime di una settimana in un paese di montagna, in °C: <b>${d}</b>. Qual è il campo di variazione?`,
  temp_s: (mx, mn, amn, r) => `La più alta è ${mx} °C e la più bassa ${mn} °C. ${zero(mn, amn, mx)}: campo di variazione = ${amn} + ${mx} = <b>${gradi(r)}</b>.`,
};
S.TV = {
  q: v => `Di che tipo è la variabile statistica <b>${v}</b>?`,
  tipos: ["Qualitativa (parole)", "Quantitativa (numeri)"],
  items: [["il colore dei capelli", 0], ["lo sport preferito", 0], ["il mese di nascita", 0], ["il paese di nascita", 0], ["la frutta preferita", 0], ["il mezzo di trasporto per andare a scuola", 0],
    ["il numero di fratelli", 1], ["il numero di libri letti in un anno", 1], ["l’altezza", 1], ["il peso", 1], ["il numero di gol in una partita", 1], ["il tempo che si impiega per arrivare a scuola", 1], ["il voto di una verifica", 1]],
  s: ["I suoi valori sono parole, non numeri: è <b>qualitativa</b>.", "I suoi valori sono numeri (si contano o si misurano): è <b>quantitativa</b>."],
};

// m6.frecuencia e m6.esperado
S.FR = {
  ctx: [["sulla frutta preferita", ["mela", "banana", "arancia", "fragola"]], ["sullo sport preferito", ["calcio", "pallacanestro", "nuoto", "tennis"]],
    ["sul numero di fratelli", ["nessuno", "uno", "due", "tre"]], ["sull’animale di casa", ["cane", "gatto", "pesce", "nessuno"]], ["sul colore preferito", ["blu", "rosso", "verde", "giallo"]]],
  lista: (c, l) => `In un sondaggio ${c}, queste sono le risposte: ${l}.`,
  tabla: (c, n, t) => `In un sondaggio ${c} hanno risposto ${n} persone. Conteggio: ${t}.`,
  abs_q: v => `Qual è la frequenza assoluta di «${v}»?`,
  abs_s: (v, f) => `La frequenza assoluta è il numero di volte che compare un dato: conto quante volte c’è «${v}»: <b>${f}</b>.`,
  rel_q: v => `Qual è la frequenza relativa di «${v}», in forma decimale?`,
  rel_s: (v, f, n, r) => `«${v}» compare ${qty(f, "volta")} su ${n}. Frequenza relativa = frequenza assoluta : totale dei dati = ${f} : ${n} = <b>${r}</b>.`,
  pc_q: v => `Quale percentuale delle risposte è «${v}»? (Scrivi solo il numero.)`,
  pc_s: (r, p) => `In percentuale: ${r} · 100 = ${p}, cioè ${il(`<b>${p}%</b>`)}.`,
};
const volte = n => qty(n, "volta");
S.ES = {
  exps: [[N => `Lanci una moneta ${volte(N)}`, 1, 2, "testa"], [N => `Lanci un dado ${volte(N)}`, 1, 6, "il 6"], [N => `Lanci un dado ${volte(N)}`, 1, 2, "un numero pari"],
    [N => `Fai girare ${volte(N)} una ruota con 4 settori uguali, uno rosso, uno blu, uno verde e uno giallo`, 1, 4, "il rosso"], [N => `Estrai ${volte(N)} una pallina da un sacchetto con 2 palline rosse e 3 blu (e ogni volta la rimetti dentro)`, 2, 5, "una pallina rossa"],
    [N => `Lanci un dado ${volte(N)}`, 1, 3, "1 o 2"]].map(([a, n, d, w]) => [{ a, w }, n, d]),
  q: (e, N) => `${e.a(N)}. Quante volte ti aspetti che esca ${e.w}, più o meno?`,
  s: (p, n, d, N, r) => `Con la regola di Laplace la probabilità è ${p}: esce ${volte(n)} su ${d}. Su ${N}: ${N} : ${d}${n > 1 ? ` · ${n}` : ""} = <b>${volte(r)}</b>, più o meno. (Può uscire qualche volta in più o in meno; più prove fai, più la frequenza relativa si avvicina a ${p}.)`,
  fr_q: (e, M, o) => `${e.a(M)}, e ${volte(o)} esce ${e.w}. Qual è la frequenza relativa di questo risultato, in forma decimale?`,
  fr_s: (o, M, r, p, pd, e) => `Frequenza relativa = ${o} : ${M} = <b>${r}</b>. È un numero vicino alla probabilità di Laplace, ${p} ${e} ${pd}: con più prove si avvicinerebbe ancora di più.`,
};

// m6.casos e m6.suceso
S.CA = {
  q: e => `Quanti risultati possibili ha questo esperimento? <i>${e}</i>`,
  items: [["Lanciare una moneta.", 2, "testa e croce"], ["Lanciare un dado.", 6, "1, 2, 3, 4, 5 e 6"], ["Lanciare due monete.", 4, "testa-testa, testa-croce, croce-testa e croce-croce"],
    ["Lanciare una moneta e un dado.", 12, "T2 righe (testa, croce) e 6 colonne (da 1 a 6): 2 · 6"], ["Lanciare due dadi.", 36, "T6 righe (primo dado) e 6 colonne (secondo dado): 6 · 6"],
    ["Scegliere a caso un giorno della settimana.", 7, "i 7 giorni"], ["Scegliere a caso un mese dell’anno.", 12, "i 12 mesi"], ["Far girare una ruota con 8 settori uguali numerati da 1 a 8.", 8, "i numeri da 1 a 8"],
    ["Estrarre a caso una vocale da un sacchetto con le cinque vocali.", 5, "a, e, i, o, u"]],
  s: (n, how) => how[0] === "T" ? `Faccio una tabella con ${how.slice(1)} = <b>${n}</b> caselle: ogni casella è un risultato possibile.` : `I risultati possibili sono ${how}: <b>${n}</b>.`,
  bolas: [n => `Estrarre una pallina da un sacchetto con ${n} palline numerate da 1 a ${n}.`, n => `Scegliere a caso un alunno di una classe di ${n}.`, n => `Estrarre un cartoncino da un mazzo di ${n} cartoncini diversi.`],
  bolas_s: n => `Può uscire uno qualsiasi ${il(n, { pl: true, p: "di" })}: ci sono <b>${n}</b> risultati possibili.`,
};
const palline = (n, c) => `${qty(n, "pallina")} ${vb(n, c[0], c[1])}`;
S.SU = {
  q: s => `Com’è questo evento? <i>${s}</i>`,
  tipos: ["Certo", "Possibile", "Impossibile"],
  col: [["rossa", "rosse"], ["blu", "blu"], ["verde", "verdi"], ["gialla", "gialle"]],
  bolsa: (a, c0, b, c1) => `un sacchetto con ${palline(a, c0)} e ${palline(b, c1)}`,
  una: c => `una pallina ${c[0]}`,
  oo: (c0, c1) => `una pallina ${c0[0]} o ${c1[0]}`,
  saca: (bolsa, w) => `Estrarre ${w} da ${bolsa}.`,
  bs: [
    (c0, c1) => `Nel sacchetto ci sono palline ${c0[1]}, ma anche ${c1[1]}: può uscire oppure no. È un evento <b>possibile</b>.`,
    (c0, c1, c2) => `Nel sacchetto non c’è nessuna pallina ${c2[0]}: non può mai uscire. È un evento <b>impossibile</b>.`,
    (c0, c1) => `Tutte le palline sono ${c0[1]} o ${c1[1]}: esce di sicuro. È un evento <b>certo</b>.`,
  ],
  items: [
    ["Ottenere un numero minore di 7 lanciando un dado.", 0], ["Domani il sole sorgerà a est.", 0], ["Ottenere testa o croce lanciando una moneta.", 0],
    ["Ottenere 6 lanciando un dado.", 1], ["Lunedì prossimo pioverà.", 1], ["Ottenere un numero pari lanciando un dado.", 1],
    ["Ottenere 7 lanciando un dado normale.", 2], ["Ottenere testa e croce insieme con una sola moneta.", 2], ["Un giorno avrà 25 ore.", 2],
  ],
  s: ["Succede sempre: è un evento <b>certo</b> (probabilità 1).", "Può succedere oppure no: è un evento <b>possibile</b> (probabilità tra 0 e 1).", "Non può mai succedere: è un evento <b>impossibile</b> (probabilità 0)."],
};

IT.wrap(S);
})();
