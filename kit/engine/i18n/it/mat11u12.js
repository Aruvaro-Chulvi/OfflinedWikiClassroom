/* WikiAula — testi di gen/mat11u12.js in italiano (3ª superiore, unità 12: Statistica e probabilità). m11.es.correl è usato anche dal
   corso di 2ª superiore (mat10, u9). Nei testi, n elementi e k scelti: D(n,k), D′(n,k), P(n), C(n,k); in S.RC il generatore li passa
   come (m, n). Le chiavi nuove vanno in T, prima di IT.wrap(T). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
// (3ª)
const NULLA = "praticamente nulla";
const segno = (f, pos) => f === NULLA ? "" : pos ? " e positiva" : " e negativa";
const giu = (n, k) => Array.from({ length: k }, (_, i) => n - i).join(" · ");   // n · (n − 1) · … (k fattori)
const Cb = (n, k) => `C<sub>${n},${k}</sub>`;
const pot = (x, e) => `${x}${e === 1 ? "" : `<sup>${e}</sup>`}`;
const ins = s => `{${String(s).replace(/, /g, "; ")}}`;   // {2; 4; 6}
const fraz = (raw, x) => `${raw === x ? "" : `${raw} = `}<b>${x}</b>`;
// (/3ª)
const T = {
  // m11.es.correl
  es_co_q: r => `Il coefficiente di correlazione lineare di due variabili è r = ${r}. Che relazione c’è tra le due variabili?`,
  es_co_o: ["Forte e positiva", "Debole e positiva", "Praticamente nessuna relazione lineare", "Debole e negativa", "Forte e negativa"],
  es_co_s: [
    r => `r = ${r} è compreso tra 0,7 e 1: i punti sono quasi allineati su una retta crescente. Correlazione <b>forte e positiva</b>.`,
    r => `r = ${r} è compreso tra 0,3 e 0,7: tendenza crescente, con punti piuttosto dispersi. Correlazione <b>debole e positiva</b>.`,
    r => `r = ${r} è compreso tra −0,3 e 0,3: <b>non c’è praticamente nessuna relazione lineare</b> (ma potrebbe essercene una di altro tipo).`,
    r => `r = ${r} è compreso tra −0,7 e −0,3: tendenza decrescente, con punti piuttosto dispersi. Correlazione <b>debole e negativa</b>.`,
    r => `r = ${r} è compreso tra −1 e −0,7: i punti sono quasi allineati su una retta decrescente. Correlazione <b>forte e negativa</b>.`,
  ],
  // ── Resto del corso di 3ª superiore ──
  // m11.es.regresion, .cov
  es_rg_q: (xb, yb, sx2, sxy) => `Di una variabile statistica doppia sappiamo che x̄ = ${xb}, ȳ = ${yb}, la varianza di x è s<sub>x</sub>² = ${sx2} e la covarianza è s<sub>xy</sub> = ${sxy}. Calcola la retta di regressione di y su x, y = mx + q.`,
  es_rg_f: ["m", "q"],
  es_rg_s: (sxy, sx2, m, sub, n) => `Coefficiente angolare: m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = <b>${m}</b>. La retta passa per (x̄; ȳ): q = ȳ − m·x̄ = ${sub} = <b>${n}</b>.`,
  es_est_q: (xb, yb, sx2, sxy, x0) => `Di una variabile statistica doppia sappiamo che x̄ = ${xb}, ȳ = ${yb}, s<sub>x</sub>² = ${sx2} e s<sub>xy</sub> = ${sxy}. Usa la retta di regressione di y su x per stimare il valore di y quando x = ${x0}.`,
  es_est_s: (m, yb, xb, x0, y0, sub) => `m = s<sub>xy</sub>/s<sub>x</sub>² = ${m}. La retta è y − ${yb} = ${m}(x − ${xb}); per x = ${x0}: y = ${sub} = <b>${y0}</b>.`,
  es_cov_q: (xs, ys) => `Calcola la covarianza dei dati x: ${xs}; y: ${ys} (ogni x con la y che occupa la stessa posizione). Arrotonda ai centesimi.`,
  es_cov_s: (mx, my, mxy, c, sg, sub, ex, exc) => `x̄ ${ex ? "=" : "≈"} ${mx}, ȳ ${ex ? "=" : "≈"} ${my} e la media dei prodotti x·y ${ex ? "vale" : "vale circa"} ${mxy}. s<sub>xy</sub> = (media di x·y) − x̄·ȳ ${ex ? "=" : "≈"} ${sub} ${exc ? "=" : "≈"} <b>${c}</b>. ${sg > 0 ? "È positiva: quando x aumenta, y tende ad aumentare." : sg < 0 ? "È negativa: quando x aumenta, y tende a diminuire." : "È 0: non c’è una tendenza lineare."}`,
  // m11.es.correl2
  CR2: {
    f: ["forte", "debole", NULLA],
    q0: (sxy, sx, sy) => `In una variabile statistica doppia, la covarianza è s<sub>xy</sub> = ${sxy} e le deviazioni standard sono s<sub>x</sub> = ${sx} e s<sub>y</sub> = ${sy}. Calcola il coefficiente di correlazione r e quello di determinazione R² (arrotonda ai centesimi).`,
    s0: (sxy, sx, sy, pr, r, f, pos, r2, pc, exr, exr2) => `r = s<sub>xy</sub>/(s<sub>x</sub>·s<sub>y</sub>) = ${sxy}/(${sx} · ${sy}) = ${sxy}/${pr} ${exr ? "=" : "≈"} <b>${r}</b>: correlazione ${f}${segno(f, pos)}. R² = r² ${exr2 ? "=" : "≈"} <b>${r2}</b>: la retta spiega circa ${IT.il(`${pc}%`)} della variazione di y.`,
    q1: (xs, ys) => `Calcola il coefficiente di correlazione r dei dati x: ${xs}; y: ${ys} (ogni x con la y che occupa la stessa posizione). Arrotonda ai centesimi.`,
    s1: (mx, my, mx2, vx, my2, vy, mxy, c, pmx, pmy, r, f, pos, e) => `Medie: x̄ = ${mx}, ȳ = ${my}. Varianze: s<sub>x</sub>² = (media di x²) − x̄² = ${mx2} − ${pmx}² = ${vx}; s<sub>y</sub>² = ${my2} − ${pmy}² = ${vy}. Covarianza: s<sub>xy</sub> = (media di x·y) − x̄·ȳ = ${mxy} − ${pmx} · ${pmy} = ${c}. r = s<sub>xy</sub>/(s<sub>x</sub>·s<sub>y</sub>) = ${c}/√(${vx} · ${vy}) ${e} <b>${r}</b>: correlazione ${f}${segno(f, pos)}.`,
  },
  // m11.es.muestra
  MU: {
    estratos: [["In una scuola ci sono", ["studenti di 1ª", "di 2ª", "di 3ª"]], ["In una fabbrica lavorano", ["persone nel turno del mattino", "in quello del pomeriggio", "in quello di notte"]], ["Un club sportivo ha", ["soci bambini", "ragazzi", "adulti"]]],
    q0: (ctx, parts, n) => `${ctx} ${IT.and(parts)}. Si sceglie un campione stratificato proporzionale di ${n} persone. Quante bisogna prenderne da ogni gruppo?`,
    s0: (n, N, f, list) => `In tutto sono ${N}, e il campione di ${n} è ${n}/${N} = 1/${f} del totale. Da ogni gruppo si prende la sua parte, 1/${f} dei suoi componenti: <b>${list}</b>.`,
    props: ["usano la bicicletta per andare al lavoro", "sono mancine", "hanno un animale domestico", "hanno letto un libro nell’ultimo mese", "fanno sport ogni settimana"],
    pers: "persone",
    q1: (n, N, what, x) => `In una città con ${N} abitanti intervistiamo ${n} persone scelte a caso, e ${x} ${what}. Stima la percentuale di persone che ${what} e quante sono in tutta la città.`,
    s1: (x, n, fr, pc, N, t) => `La proporzione nel campione è una stima puntuale di quella nella popolazione: ${x}/${n} = ${fr}, cioè ${IT.il(`${pc}%`).replace(/([\d.,]+%)/, "<b>$1</b>")}. Nella città: ${fr} · ${N} ≈ <b>${t}</b> persone (con un altro campione si otterrebbe un valore un po’ diverso).`,
    medias: [["i minuti che impiegano per arrivare a scuola", 5, 40, "min"], ["le ore che dormono", 6, 10, "h"], ["i libri che hanno letto l’anno scorso", 0, 12, "libri"], ["la statura, in centimetri", 150, 185, "cm"]],
    q2: (what, vals, u) => `In una scuola vogliamo conoscere la media di una variabile: ${what}. Chiediamo a cinque studenti scelti a caso, che rispondono ${vals}. Quale valore stimi per la media di tutta la scuola?`,
    s2: (sum, s, m, u) => `La media del campione è la stima puntuale della media della popolazione: x̄ = (${sum})/5 = ${s}/5 = <b>${m} ${u === "libri" && m === "1" ? "libro" : u}</b>.`,
  },
  // m11.es.discreta, .varianza
  es_di_q: (xs, ps) => `Una variabile aleatoria X assume i valori x<sub>i</sub> = ${xs} con probabilità p<sub>i</sub> = ${ps}. Calcola p e la media μ di X.`,
  es_di_s: (p, terms, mu) => `La somma delle probabilità è 1, quindi <b>p = ${p}</b>. La media è μ = Σ x<sub>i</sub>·p<sub>i</sub> = ${terms} = <b>${mu}</b>.`,
  VA: {
    q: (xs, ps) => `Una variabile aleatoria X assume i valori x<sub>i</sub> = ${xs} con probabilità p<sub>i</sub> = ${ps}. Calcola la sua media μ, la sua varianza σ² e la sua deviazione standard σ (arrotonda σ² e σ ai centesimi).`,
    s: (t1, mu, t2, m2, v, sd, v2, e) => `μ = Σ x<sub>i</sub>·p<sub>i</sub> = ${t1} = <b>${mu}</b>. Per la varianza calcoliamo prima Σ x<sub>i</sub>²·p<sub>i</sub> = ${t2} = ${m2} e poi sottraiamo μ² (è il passaggio che si dimentica più spesso): σ² = ${m2} − ${mu}² = ${v2 ? `${v} ≈ <b>${v2}</b>` : `<b>${v}</b>`}. Infine, σ = √σ² ${e} <b>${sd}</b>.`,
    ev: [["un 6", 1], ["un 5 o un 6", 2], ["un numero pari", 3], ["un numero primo", 3], ["un 1 o un 2", 2], ["un multiplo di 3", 2], ["un 1", 1]],
    jq: (c, g, ev) => `Un gioco costa ${c} € a partita: si lancia un dado e, se esce ${ev}, si ${IT.v(g, "incassa", "incassano")} ${g} €. Qual è il guadagno medio del giocatore a partita, in euro? (Se perde, scrivilo negativo; arrotonda ai centesimi.)`,
    js: (g, P, c, gp, m, sg, ex) => `Guadagno medio = premio · P(vincere) − costo = ${g} · ${P} − ${c} ${ex ? "=" : "≈"} ${gp} − ${c} ${ex ? "=" : "≈"} <b>${m} €</b>. ${sg > 0 ? "È positivo: il gioco favorisce il giocatore." : sg < 0 ? "È negativo: a lungo andare il giocatore perde, il gioco non è equo." : "È 0: il gioco è <b>equo</b>."}`,
    jq2: (c, ev) => `Un gioco costa ${c} € a partita: si lancia un dado e, se esce ${ev}, si incassa un premio. Di quanti euro deve essere il premio perché il gioco sia equo?`,
    js2: (P, c, g) => `Equo significa con guadagno medio 0: premio · ${P} − ${c} = 0, quindi premio = ${c} : (${P}) = <b>${g} €</b>.`,
  },
  // m11.es.binom
  es_bi_q: (n, p, k) => `X segue una distribuzione binomiale B(${n}; ${p}). Calcola P(X = ${k}) (arrotonda a 4 cifre decimali).`,
  es_bi_s: (n, k, c, p, q, nk, r, e) => `P(X = k) = C<sub>n,k</sub>·p<sup>k</sup>·q<sup>n−k</sup>, con q = 1 − p = ${q}: P(X = ${k}) = ${c} · ${p}<sup>${k}</sup> · ${q}<sup>${nk}</sup> ${e} <b>${r}</b>.`,
  es_bi1_q: (n, p) => `Un esperimento con probabilità di successo ${p} si ripete ${n} volte in modo indipendente. Qual è la probabilità di ottenere almeno un successo? (Arrotonda a 4 cifre decimali.)`,
  es_bi1_s: (q, n, r, e) => `È più facile usare l’evento contrario («nessun successo»): P(X ≥ 1) = 1 − P(X = 0) = 1 − ${q}<sup>${n}</sup> ${e} <b>${r}</b>.`,
  es_bi2_q: (n, p, ge) => `X segue una distribuzione binomiale B(${n}; ${p}). Calcola ${ge ? "P(X ≥ 2), la probabilità di ottenere almeno due successi" : "P(X ≤ 1), la probabilità di ottenere al massimo un successo"} (arrotonda a 4 cifre decimali).`,
  es_bi2_s: (n, p, q, n1, p0, p1, le, ge, r, e) => `«Al massimo uno» significa 0 oppure 1 successo: P(X ≤ 1) = P(X = 0) + P(X = 1) = ${q}<sup>${n}</sup> + ${n} · ${p} · ${q}<sup>${n1}</sup> ${e} ${p0} + ${p1} ${e} ${ge ? le : `<b>${le}</b>`}${ge ? `. «Almeno due» è il suo contrario: P(X ≥ 2) = 1 − P(X ≤ 1) ${e} 1 − ${le} ${e} <b>${r}</b>.` : "."}`,
  es_bims_q: (n, p) => `Calcola la media μ e la deviazione standard σ di una distribuzione binomiale B(${n}; ${p}) (arrotonda σ ai centesimi).`,
  es_bims_s: (n, p, q, mu, v, sd, e) => `Nella binomiale, μ = n·p = ${n} · ${p} = <b>${mu}</b> e σ = √(n·p·q) = √${v} ${e} <b>${sd}</b>.`,
  // m11.es.normal
  es_no_z_q: (mu, sd, a) => `X segue una distribuzione normale N(${mu}; ${sd}). Standardizza il valore x = ${a}: quanto vale z?`,
  es_no_z_s: (a, mu, sd, z) => `z = (x − μ)/σ = (${a} − ${mu})/${sd} = <b>${z}</b>: il valore si trova ${z} ${z === "1" ? "deviazione" : "deviazioni"} standard al di sopra della media.`,
  es_no_q: [
    (mu, sd, a, b, z, ph) => `X segue una distribuzione normale N(${mu}; ${sd}). Calcola P(X ≤ ${a}). (Dato: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X segue una distribuzione normale N(${mu}; ${sd}). Calcola P(X ≥ ${a}). (Dato: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X segue una distribuzione normale N(${mu}; ${sd}). Calcola P(X ≤ ${b}). (Dato: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X segue una distribuzione normale N(${mu}; ${sd}). Calcola P(${b} ≤ X ≤ ${a}). (Dato: P(Z ≤ ${z}) = ${ph}.)`,
  ],
  es_no_s: [
    (a, b, mu, sd, z, ph, r) => `Standardizziamo: z = (${a} − ${mu})/${sd} = ${z}. P(X ≤ ${a}) = P(Z ≤ ${z}) = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Standardizziamo: z = (${a} − ${mu})/${sd} = ${z}. P(X ≥ ${a}) = 1 − P(Z ≤ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Standardizziamo: z = (${b} − ${mu})/${sd} = −${z}. Per la simmetria della campana, P(Z ≤ −${z}) = P(Z ≥ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Standardizzando, l’intervallo diventa −${z} ≤ Z ≤ ${z}. Per simmetria, P = P(Z ≤ ${z}) − (1 − P(Z ≤ ${z})) = 2 · ${ph} − 1 = <b>${r}</b>.`,
  ],
  // m11.es.recuento
  RC: {
    sit: [
      n => `In una finale corrono ${n} atleti. Bisogna contare in quanti modi si possono assegnare l’oro, l’argento e il bronzo.`,
      (n, k) => `Un codice PIN ha ${k} cifre, che si possono ripetere. Bisogna contare quanti codici diversi ci sono.`,
      n => `Bisogna contare in quanti modi si possono ordinare ${n} libri diversi su uno scaffale.`,
      (n, k) => `In una classe di ${n} studenti bisogna scegliere ${k} rappresentanti, tutti con lo stesso ruolo. Bisogna contare quanti gruppi diversi si possono scegliere.`,
      n => `${n} amici si salutano con una stretta di mano, una volta per ogni coppia. Bisogna contare quante strette di mano ci sono.`,
      (n, k) => `Bisogna contare quante «parole» di ${k} lettere diverse (con o senza significato) si formano con ${n} lettere.`,
      n => `Bisogna contare quante bandiere a tre strisce orizzontali, di colori diversi, si possono fare con ${n} colori.`,
      (n, k) => `In una schedina di ${k} partite si segna 1, X o 2 per ognuna. Bisogna contare quante schedine diverse ci sono.`,
      n => `In una classe di ${n} studenti si scelgono un rappresentante e un vicerappresentante. Bisogna contare in quanti modi si può fare.`,
      n => `Una gelateria ha ${n} gusti e chiedi una coppetta con 2 palline di gusti diversi. Bisogna contare quante coppette diverse puoi chiedere.`,
    ],
    tipo_q: s => `${s} Che cosa si usa per contare?`,
    tipos: ["Disposizioni", "Disposizioni con ripetizione", "Permutazioni", "Combinazioni"],
    cuantos: "Qual è il risultato?",
    tipo_s: [
      "Non si usano tutti gli elementi, <b>l’ordine conta</b> e non ci sono ripetizioni: <b>disposizioni</b>.",
      "L’ordine conta e gli elementi <b>si possono ripetere</b>: <b>disposizioni con ripetizione</b>.",
      "Si usano <b>tutti</b> gli elementi e cambia solo il loro ordine: <b>permutazioni</b>.",
      "Non si usano tutti gli elementi e <b>l’ordine non conta</b> (è un gruppo): <b>combinazioni</b>.",
    ],
    cuenta: (t, n, k, r) => [
      `D<sub>${n},${k}</sub> = ${giu(n, k)} = <b>${r}</b>.`,
      `D′<sub>${n},${k}</sub> = ${n}<sup>${k}</sup> = <b>${r}</b>.`,
      `P<sub>${n}</sub> = ${n}! = <b>${r}</b>.`,
      `${Cb(n, k)} = (${giu(n, k)}) / ${k}! = <b>${r}</b>.`,
    ][t],
    comb_q: (n, k) => `Quanto vale il coefficiente binomiale ${Cb(n, k)}?`,
    comb_s: (n, k, k2, r, sym) => `${sym ? `Per la simmetria, ${Cb(n, k)} = ${Cb(n, n - k)}. ` : ""}${Cb(n, k2)} = (${giu(n, k2)}) / ${k2}! = <b>${r}</b>.`,
    bin1_q: (n, k) => `Qual è il coefficiente di ${pot("x", k)} nello sviluppo di (1 + x)<sup>${n}</sup>?`,
    bin1_s: (n, k, row, r) => `Per il binomio di Newton, il termine con ${pot("x", k)} è ${Cb(n, k)}·${pot("x", k)}. Riga ${n} del triangolo di Tartaglia: ${row}. Il coefficiente è <b>${r}</b>.`,
    binab_q: (n, p, k) => `Qual è il coefficiente del termine ${pot("a", p)}${pot("b", k)} nello sviluppo di (a + b)<sup>${n}</sup>?`,
    binab_s: (n, k, r) => `In (a + b)<sup>${n}</sup>, il termine con ${pot("b", k)} è ${Cb(n, k)}·${pot("a", n - k)}${pot("b", k)}: il coefficiente è ${Cb(n, k)} = <b>${r}</b>.`,
    etapas: [
      ["Un menù a prezzo fisso è composto da un primo, un secondo e un dolce", ["primi", "secondi", "dolci"], "Quanti menù diversi ci sono?"],
      ["Per vestirti scegli una maglietta, un paio di pantaloni e un paio di scarpe", ["magliette", "paia di pantaloni", "paia di scarpe"], "In quanti modi diversi puoi vestirti?"],
      ["Una pizza si ordina scegliendo l’impasto, la salsa e l’ingrediente principale", ["impasti", "salse", "ingredienti"], "Quante pizze diverse si possono ordinare?"],
      ["Per un viaggio bisogna scegliere come viaggiare, l’albergo e un’escursione", ["modi di viaggiare", "alberghi", "escursioni"], "Quanti viaggi diversi ci sono?"],
    ],
    mult_q: (w, list, que) => `${w}. Ci sono ${IT.and(list)}. ${que}`,
    mult_s: (p, r) => `Principio di moltiplicazione: ogni scelta di una fase si combina con tutte quelle delle fasi successive (è un diagramma ad albero). ${p} = <b>${r}</b>.`,
  },
  // m11.es.laplace
  PL: {
    ev: { mayor: k => `un numero maggiore di ${k}`, menor: k => `un numero minore di ${k}`, par: "un numero pari", impar: "un numero dispari", mult3: "un multiplo di 3", primo: "un numero primo", div6: "un divisore di 6" },
    dado_q: t => `Si lancia un dado. Qual è la probabilità che esca ${t}? (Scrivila come frazione a/b.)`,
    dado_s: (fav, n, r, raw) => `I 6 risultati sono ugualmente probabili: regola di Laplace. Casi favorevoli: ${fav} (${n}). P = ${fraz(raw, r)}.`,
    union_q: (a, b, i) => `Se P(A) = ${a}, P(B) = ${b} e P(A ∩ B) = ${i}, quanto vale P(A ∪ B)?`,
    union_s: (a, b, i, u) => `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${a} + ${b} − ${i} = <b>${u}</b>. Sottraiamo l’intersezione perché, sommando, l’abbiamo contata due volte.`,
    inter_q: (a, b, u) => `Se P(A) = ${a}, P(B) = ${b} e P(A ∪ B) = ${u}, quanto vale P(A ∩ B)?`,
    inter_s: (a, b, u, i) => `Da P(A ∪ B) = P(A) + P(B) − P(A ∩ B) ricaviamo P(A ∩ B) = ${a} + ${b} − ${u} = <b>${i}</b>.`,
    almenos_q: n => `Si lancia un dado ${n} volte. Qual è la probabilità di ottenere almeno un 6? (Quattro cifre decimali.)`,
    almenos_s: (n, q, r) => `È più facile il contrario, «nessun 6»: (5/6)<sup>${n}</sup> ≈ ${q}. Quindi P(almeno un 6) ≈ 1 − ${q} = <b>${r}</b>.`,
    suma_q: s => `Si lanciano due dadi. Qual è la probabilità che la somma sia ${s}? (Frazione a/b.)`,
    suma_s: (s, cases, f, r, raw) => `Ci sono 6 · 6 = 36 risultati ugualmente probabili. La somma ${s} esce in ${IT.qty(f, "caso")}: ${cases}. P = ${fraz(raw, r)}.`,
    bolsa_q: (r, b) => `Un sacchetto contiene ${r} palline rosse e ${b} blu. Se ne estraggono 2 insieme. Qual è la probabilità che siano tutte e due rosse? (Frazione a/b.)`,
    bolsa_s: (r, b, f, p, x) => `Casi possibili: ${Cb(r + b, 2)} = ${p} coppie; favorevoli: ${Cb(r, 2)} = ${f}. P = ${fraz(`${f}/${p}`, x)}.`,
    comite_q: (a, b) => `In un gruppo di ${a} ragazze e ${b} ragazzi si scelgono 3 persone a caso. Qual è la probabilità che siano tre ragazze? (Frazione a/b.)`,
    comite_s: (a, b, f, p, x) => `Casi possibili: ${Cb(a + b, 3)} = ${p}; favorevoli: ${Cb(a, 3)} = ${f}. P = ${fraz(`${f}/${p}`, x)}.`,
    op_q: (a, b) => `Si lancia un dado. A = «esce ${a}» e B = «esce ${b}». Quanto vale P(A ∪ B)? (Frazione a/b.)`,
    op_s: (A, B, U, n, r, I) => `A = ${ins(A)}, B = ${ins(B)}. A ∪ B = ${ins(U)} (A ∩ B = ${I === "∅" ? "∅" : ins(I)}). P(A ∪ B) = ${fraz(`${n}/6`, r)}.`,
    incomp_q: (a, b) => `Si lancia un dado. A = «esce ${a}» e B = «esce ${b}». A e B sono incompatibili?`,
    sino: ["Sì", "No"],
    incomp_s: (A, B, I) => I ? `A = ${ins(A)} e B = ${ins(B)} hanno risultati in comune: A ∩ B = ${ins(I)}. Possono verificarsi insieme: <b>non</b> sono incompatibili.` : `A = ${ins(A)} e B = ${ins(B)} non hanno nessun risultato in comune: A ∩ B = ∅. <b>Sì</b>, sono incompatibili.`,
    objs: [["una puntina da disegno", "cade con la punta in su"], ["un tappo di bottiglia", "cade capovolto"], ["un bicchiere di plastica", "cade di lato"]],
    frec_q: (o, N, ev, f) => `Lanciamo ${o} ${N} volte, e ${f} volte ${ev}. Stima la probabilità di questo evento (tre cifre decimali).`,
    frec_s: (f, N, h) => `L’oggetto non è simmetrico: non possiamo supporre che i risultati siano ugualmente probabili (la regola di Laplace non vale), quindi stimiamo la probabilità con la frequenza relativa, che si stabilizza ripetendo l’esperimento molte volte. P ≈ ${f}/${N} = <b>${h}</b>.`,
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
