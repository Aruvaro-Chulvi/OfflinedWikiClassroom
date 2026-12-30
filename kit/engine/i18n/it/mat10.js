/* WikiAula — testi di gen/mat10.js (Matematica, 2ª superiore), in italiano.
   Soluzioni in «noi». Punti, vettori, elenchi e insiemi con «;»: (2; −3); intervalli ]a; b] (parentesi rivolta verso l’interno o
   verso l’esterno); I(a; r); retta y = mx + q; forma implicita ax + by + c = 0; vertice (x_V; y_V); D_{n,k}, D′_{n,k}, C_{n,k};
   C.E.; mazzo di 40 carte napoletane; alfabeto di 26 lettere; regressione y = mx + q.
   Il generatore scrive gli elenchi con la virgola: li cambia semi(). f arriva come «sen», «cos», «tg»: lo cambia fnm().
   Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, and, cap } = IT;
const S = G.m10 = G.m10 || {};

// ── Aiuti ──
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const semi = s => String(s).replace(/, /g, "; ");                        // elenchi del codice: «2, −3» → «2; −3»
const lt = s => String(s).replace(/</g, "&lt;");
const par = s => String(s).startsWith("−") ? `(${s})` : String(s);       // negativi tra parentesi
const plain = s => String(s).replace(/<[^>]+>/g, "");
const same = (a, b) => plain(a).replace(/^\((.*)\)$/, "$1") === plain(b);   // «(−3)» e «−3»: non si scrive due volte
const ug = (e, v) => same(e, v) ? String(v) : `${e} = ${v}`;
const ugb = (e, v) => same(e, v) ? `<b>${v}</b>` : `${e} = <b>${v}</b>`;
const fin = (raw, v) => String(v) === raw ? `<b>${raw}</b>` : `${raw} = <b>${v}</b>`;   // «6/10 = 3/5», o solo «3/5»
const last = s => String(s).replace(/([^= ][^=]*)$/, "<b>$1</b>");       // «6/10 = 3/5» → in grassetto solo 3/5
const zf = (x, k) => { const [e, d = ""] = String(x).split(","); return `${e},${d.padEnd(k, "0")}`; };   // valore arrotondato con k decimali: 4,9 → 4,90
const eur = s => /,\d$/.test(s) ? s + "0" : String(s);                   // 0,5 € → 0,50 €
const di = x => il(x, { p: "di" }), da = x => il(x, { p: "da" });        // dell’8%, dal −3
const mil = s => String(s).replace(/^(\d{2,3})(\d{3}),/, "$1.$2,");         // 10837,50 → 10.837,50 (IT.wrap lascia stare i numeri con la virgola)
const fnm = f => ({ sen: "sin", tg: "tan" }[f] || f);
const IN = "parentesi verso l’interno", OUT = "parentesi verso l’esterno";
const xf = s => String(s).replace(/^\(x\)(\(.*\))$/, "x$1").replace(/^(\(.*\))\(x\)$/, "x$1");   // (x + 3)(x) → x(x + 3)
const RAGGR = (md, fn) => md ? `Togliamo la parentesi: ${md}. Ricaviamo y` : fn;

Object.assign(S, {
  // Notazione di punti, intervalli e ℝ senza alcuni numeri (gen/mat10.js, NT)
  nota: { pt: (a, b) => `(${a}; ${b})`, iv: (l, lc, r, rc) => `${lc ? "[" : "]"}${l}; ${r}${rc ? "]" : "["}`, rm: v => `ℝ \\ {${v}}` },
  kmh: "\u00a0km/h",
  letras: 26,
  si: "se",
  set_hint: "Scrivi le soluzioni separate dal punto e virgola, per esempio: 2; −3",

  // ── Unità 1: numeri reali ──
  ir_q: x => `Il numero <b>${x}</b> è razionale o irrazionale?`,
  ir_o: ["Razionale", "Irrazionale"],
  ir_t: {
    sq: (x, a) => `${x} = ${a}, un numero intero: è <b>razionale</b>.`,
    sqf: (x, f) => `${x} = ${f}, una frazione: è <b>razionale</b>.`,
    prod: (x, p, r) => `${x} = √${p} = ${r}. I due fattori sono irrazionali, ma il prodotto è un numero intero: è <b>razionale</b>. Prima di classificare, fai i calcoli!`,
    quo: (x, q, r) => `Dividiamo i radicandi: ${x} = √${q} = ${r}. Il quoziente di due numeri irrazionali può essere razionale: questo è <b>razionale</b>.`,
    dif: (x, c) => `${x} = ${c}: le due radici si annullano e resta un numero intero, quindi è <b>razionale</b>.`,
    per: (x, de) => `${x} è un decimale periodico, quindi si può scrivere come frazione (${de}/99): è <b>razionale</b>.`,
    cub: (x, c) => `${x} = ${c}, perché ${c}³ = ${c ** 3}: è <b>razionale</b>.`,
    nsq: (x, n, a) => `${n} non è un quadrato perfetto (è compreso tra ${a}² = ${a * a} e ${a + 1}² = ${(a + 1) ** 2}), quindi ${x} è <b>irrazionale</b>.`,
    sum: (x, r) => `${r} è irrazionale, e sommare o sottrarre un numero razionale non cambia le cose (se ${x} fosse razionale, lo sarebbe anche ${r}): è <b>irrazionale</b>.`,
    mul: (x, t) => `${t} è irrazionale, e moltiplicando o dividendo per un numero razionale diverso da 0 si ottiene ancora un numero irrazionale: ${x} è <b>irrazionale</b>.`,
    prodi: (x, p) => `${x} = √${p}, e ${p} non è un quadrato perfetto: è <b>irrazionale</b>.`,
    sqfi: (x, r, n) => `${x} = ${r}: la radice del denominatore è esatta, ma √${n} no. Un numero irrazionale diviso per un numero intero resta <b>irrazionale</b>.`,
    cubi: (x, n) => `${n} non è un cubo perfetto (nessun numero intero elevato al cubo dà ${n}), quindi ${x} è <b>irrazionale</b>.`,
    nper: x => `${x} ha infinite cifre decimali e <b>non è periodico</b>: non si può scrivere come frazione. È <b>irrazionale</b>.`,
  },
  re_t: {
    q0: x => `A quali insiemi numerici appartiene <b>${x}</b>?`,
    o: ["A ℕ, ℤ, ℚ e ℝ", "A ℤ, ℚ e ℝ (non a ℕ)", "A ℚ e ℝ (non a ℤ)", "Solo a ℝ (è irrazionale)"],
    nat: c => `${c}: è un numero naturale. Ogni numero naturale è anche intero, razionale e reale: <b>ℕ, ℤ, ℚ e ℝ</b>.`,
    ent: c => `${c}: è un numero intero negativo, quindi non è naturale; ogni numero intero è razionale (si può scrivere con denominatore 1) e reale: <b>ℤ, ℚ e ℝ</b>.`,
    rac: c => `${c}. È razionale e reale, ma non intero: <b>ℚ e ℝ</b>.`,
    r0: x => `${x} è una frazione che non dà un numero intero`,
    r1: (x, f) => `${x} = ${f}, una frazione che non dà un numero intero`,
    r2: (x, n) => `${x} è periodico, quindi corrisponde a una frazione (${n}/99) che non dà un numero intero`,
    iv: (a, b) => `${a} e ${b}`,
    irr: (x, t) => x === `−${t}`
      ? `${t} è irrazionale, e lo è anche il suo opposto, ${x}: non sta in ℚ, ma solo in <b>ℝ</b>.`
      : `${t} è irrazionale, e lo è anche ${x} (operare con un numero razionale diverso da 0 non cambia le cose): non sta in ℚ, ma solo in <b>ℝ</b>.`,
    q1: n => `Tra quali due decimi consecutivi è compresa <b>√${n}</b>? (Senza calcolatrice: confronta i quadrati.)`,
    s1: (n, a, a2, b2, l, l2, h, h2) => `Prima i numeri interi: ${a}² = ${a2} &lt; ${n} &lt; ${b2} = ${a + 1}², quindi √${n} è compresa tra ${a} e ${a + 1}. Poi, più precisamente, i decimi: ${l}² = ${l2} &lt; ${n} &lt; ${h2} = ${h}². Quindi √${n} è compresa tra <b>${l} e ${h}</b>.`,
  },
  iv_t: {
    q0: d => `Quale intervallo corrisponde a <b>${lt(d)}</b>?`,
    ext: (v, inc, sym) => `${cap(il(v))} è ${inc ? "compreso" : "escluso"} (${lt(sym)}): ${inc ? IN : OUT}.`,
    inf: "Dall’altra parte l’intervallo non ha fine: accanto all’infinito la parentesi è sempre rivolta verso l’esterno.",
    s0: (p, ok) => `${p} Risultato: <b>${ok}</b>.`,
    q1: (a, b, op) => `Se A = ${a} e B = ${b}, qual è <b>A ${op} B</b>?`,
    one: (v, X, inc) => `La parte in comune comincia da ${v}, l’estremo sinistro di ${X} (il maggiore dei due), che ${inc ? `sta in A e in B (${IN})` : `non sta in ${X} (${OUT})`}`,
    both: (v, inc) => `Tutti e due cominciano da ${v}, che ${inc ? `sta in A e in B (${IN})` : `non sta in tutti e due (${OUT})`}`,
    end: (v, X, inc) => `e finisce a ${v}${X === "AB" ? " (tutti e due finiscono lì)" : `, l’estremo destro di ${X} (il minore dei due)`}, che è ${inc ? `compreso (${IN})` : `escluso (${OUT})`}`,
    inf2: `e non ha fine (${OUT})`,
    s1: (a, b, ok) => `${a}, ${b.startsWith("e finisce") && a.startsWith("Tutti") ? b.replace("e finisce", "e la parte in comune finisce") : b.replace(/^e non ha fine/, a.startsWith("Tutti") ? "e la parte in comune non ha fine" : "e non ha fine")}. Disegnali uno sopra l’altro per controllare: <b>${ok}</b>.`,
    s1v: (X, e, s) => `${X} finisce a ${e} e l’altro comincia da ${s}: non hanno nessun numero in comune. L’intersezione è l’<b>insieme vuoto, ∅</b>.`,
    s2: (L, lc, U, uc, ok) => {
      const st = c => ["", ` (compreso: ${IN})`, ` (escluso: ${OUT})`][c];
      return `Si sovrappongono, quindi l’unione non ha buchi. ${lc ? `Comincia dal più piccolo degli estremi sinistri, ${L}${st(lc)},` : `A sinistra non ha inizio (${L})`} e ${uc ? `finisce al più grande degli estremi destri, ${U}${st(uc)}` : `a destra non ha fine (${U})`}: <b>${ok}</b>.`;
    },
    s2h: ok => `A e B non si toccano: in mezzo resta un buco, quindi l’unione non si può scrivere come un solo intervallo: <b>${ok}</b>.`,
    nb: (c, r) => `I(${c}; ${r})`,
    q3: iv => `L’intervallo <b>${iv}</b> è un intorno I(a; r). Quali sono il suo centro a e il suo raggio r?`,
    f: ["Centro a", "Raggio r"],
    s3: (cc, rr, E) => `Il centro è il punto medio: ${cc}. Il raggio è la metà della lunghezza: ${rr}. È <b>${E}</b>.`,
    q4: E => `Quale intervallo è l’intorno <b>${E}</b>?`,
    s4: (c, r, lo, hi, ok) => `Sono i numeri che distano ${da(c)} meno di ${r} unità: da ${c} − ${r} = ${lo} a ${c} + ${r} = ${hi}, senza gli estremi (un intorno è un intervallo aperto): <b>${ok}</b>.`,
  },
  ab_t: {
    y2: (a, b) => `x = ${a} oppure x = ${b}`,
    q0: (e, r) => `Risolvi <b>|${e}| = ${r}</b>.`,
    s0: (e, r, s1, s2, l) => `L’espressione dentro il valore assoluto vale ${r} oppure −${r}. ${s1}; ${s2}. Soluzioni: <b>${l}</b>.`,
    q1: eq => `Quante soluzioni ha l’equazione <b>${eq}</b>?`,
    o1: ["Nessuna", "Una", "Due"],
    s1: (pre, r, a, lo, hi) => `${pre ? `Prima isoliamo il valore assoluto: ${pre}. ` : ""}${r < 0 ? `Un valore assoluto è una distanza e non è mai negativo: non può valere −${-r}. <b>Non ha soluzioni</b>.` : r === 0 ? `Solo ${il(a)} ha distanza 0 ${da(a)}: <b>una soluzione</b>, x = ${a}.` : `I numeri che hanno distanza ${r} ${da(a)} sono due, uno per parte: x = ${lo} e x = ${hi}. <b>Due soluzioni</b>.`}`,
    q2: e => `Risolvi la disequazione <b>${lt(e)}</b>.`,
    s2: (a, op, r, lo, hi, inc, less, ok, rw) => `${rw ? `Scriviamo ${rw} ${lt(op)} ${r}: è` : "È"} la distanza di x ${da(a)}, che deve essere ${{ "<": "minore di", "≤": "minore o uguale a", ">": "maggiore di", "≥": "maggiore o uguale a" }[op]} ${r}. I punti a distanza esatta ${r} sono ${lo} e ${hi}, e ${inc ? `sono compresi (c’è l’«uguale»): ${IN}` : `sono esclusi (non c’è l’«uguale»): ${OUT}`}. ${less ? `«Minore» dà un intervallo con centro in ${a}` : `«Maggiore» dà due semirette che si allontanano ${da(a)}`}: <b>${ok}</b>.`,
    q3: e => `Quanto vale <b>${e}</b>?`,
    s3: (n, s, p, pos, ok) => `√${n} ≈ ${zf(s, 2)}, che è ${pos ? "minore" : "maggiore"} di ${p}. L’espressione dentro il valore assoluto, ${p} − √${n}, è ${pos ? "positiva: il valore assoluto la lascia com’è" : "negativa: il valore assoluto le cambia segno"}. Risultato: <b>${ok}</b>.`,
    q4: iv => `Come si scrive l’intervallo <b>${iv}</b> con un valore assoluto?`,
    s4: (cc, rr, cl, ok) => `Il centro è il punto medio: ${cc}. Il raggio è la metà della lunghezza: ${rr}. Sono i numeri la cui distanza dal centro è ${cl ? "minore o uguale al raggio (le parentesi verso l’interno dicono che gli estremi sono compresi)" : "minore del raggio"}: <b>${lt(ok)}</b>.`,
  },
  pg_t: {
    q0: L => `Il lato di un quadrato misura ${L} cm, arrotondato ai decimi. Tra quali valori è compresa la sua area? (In cm², arrotonda ai centesimi.)`,
    f0: ["Area minima", "Area massima"],
    sh: ["triangolo equilatero", "quadrato", "pentagono regolare", "esagono regolare"],
    s0: (lo, hi, lo2, A0, hi2, A1, L, L2) => `Arrotondando ai decimi, l’errore è al massimo 0,05 cm: il lato reale è compreso tra ${lo} e ${hi} cm. Area minima: ${lo}² = ${lo2} ≈ <b>${A0}</b> cm²; area massima: ${hi}² = ${hi2} ≈ <b>${A1}</b> cm². La calcolatrice dà ${L}² = ${L2} cm², ma l’area reale può essere qualsiasi valore di quel tratto: scrivere tutte quelle cifre fa pensare a una precisione che non c’è.`,
    q1: (shape, L, tenth) => `Il lato di un ${shape} misura ${L} cm, arrotondato ${tenth ? "ai decimi" : "alle unità"}. Qual è il limite dell’errore assoluto del suo perimetro, in cm?`,
    s1: (n, e, c, lo, hi, P) => `Su ogni lato l’errore è al massimo ${e} cm (mezza unità dell’ultima cifra), e il perimetro è la somma di ${n} lati uguali: il limite è ${n} · ${e} = <b>${c} cm</b>. Il perimetro è compreso tra ${lo} e ${hi} cm, anche se la calcolatrice dà ${P} cm: quando si sommano le misure, si sommano anche gli errori.`,
    q2: (d, t) => `Un’auto percorre ${d} km in ${t} h (tutti e due i dati sono misure). Come si deve scrivere la sua velocità media?`,
    s2: (d, t, full, ok, e) => `La calcolatrice dà ${d} : ${t} ${e} ${full} km/h. Il dato meno preciso è il tempo, ${t} h, con 2 cifre significative: anche il risultato si scrive con 2 cifre significative, <b>${ok} km/h</b>.`,
  },

  // ── Unità 3: frazioni algebriche ──
  fs_q: e => `Semplifica la frazione algebrica <b>${e}</b>.`,
  fs_s: [
    (a2, a, ok) => `Il numeratore è una differenza di quadrati: x² − ${a2} = (x + ${a})(x − ${a}). Semplifichiamo il fattore (x − ${a}) al numeratore e al denominatore e resta <b>${ok}</b> (per x ≠ ${a}).`,
    (num, ok, r) => `Il numeratore è il quadrato di un binomio: ${num} = (${ok})² = (${ok})(${ok}). Semplifichiamo un fattore (${ok}) con il denominatore e resta <b>${ok}</b> (per x ≠ ${r}).`,
    (num, f, ok) => `Raccogliamo a fattore comune nel numeratore: ${num} = ${f}(${ok}). Semplifichiamo ${f} al numeratore e al denominatore e resta <b>${ok}</b> (per x ≠ 0).`,
  ],
  fz_t: {
    q: p => `Scomponi in fattori il polinomio <b>${p}</b>.`,
    q0: (Q, k, s) => `${Q} = 0 dà x² = ${k}, cioè x = ±√${k} = ±${s}`,
    qf: (Q, mb, D, s, x1, x2) => `Con la formula delle equazioni di secondo grado, ${Q} = 0 dà x = (${mb} ± √${D}) / 2 = (${mb} ± ${s}) / 2, cioè x = ${x1} e x = ${x2}`,
    s4: (c, dv, r1, ev1, Q1, r2, ev2, Q2, how, ok) => `Non c’è un fattore comune. Divisori di ${c}: ${semi(dv)}. P(${r1}) = ${ev1} = 0: è una radice, e Ruffini con ${r1} dà il quoziente ${Q1}. Continuiamo con il quoziente: per x = ${r2}, ${ev2} = 0, e Ruffini con ${r2} dà ${Q2}. ${how}. Risultato: <b>${ok}</b>.`,
    comun: Q => `Manca il termine noto: raccogliamo x a fattore comune e resta x(${Q}).`,
    ruf1: (c, dv, r, ev, Q) => `Divisori di ${c}: ${semi(dv)}. Per x = ${r}: ${ev} = 0, è una radice! Ruffini con ${r} dà il quoziente ${Q}.`,
    sc: (P, cs, M, steps, ok) => `Prima raccogliamo il coefficiente direttivo: ${P} = ${cs}(${M}). ${steps} Risultato, con il ${cs === "−" ? "segno −" : cs} davanti: <b>${ok}</b>.`,
    si: (c, dv, r, ev, Q, k, ok) => `Divisori di ${c}: ${semi(dv)}. Per x = ${r}: ${ev} = 0, è una radice! Ruffini con ${r} dà il quoziente ${Q}, che non ha radici reali (x² = −${k} è impossibile): non si può scomporre. Risultato: <b>${ok}</b>.`,
    sx: (P, f, Q, how, ok) => `Fattore comune: ${P} = ${f}(${Q}). ${how}. Risultato: <b>${ok}</b> (lo 0 è una radice doppia).`,
  },
  fs_t: {
    s3: (N, u, v, Nf, D, u2, w, Df, fu, ok, e1, e2) => `Scomponiamo in fattori tutti e due: ${N} = 0 ha le radici ${u} e ${v}, quindi ${N} = ${Nf}; ${D} = 0 ha le radici ${u2} e ${w}, quindi ${D} = ${Df}. Semplifichiamo il fattore comune (${fu}): <b>${ok}</b> (per x ≠ ${e1} e x ≠ ${e2}).`,
    s4a: A => `I fattori ${A} − x e x − ${A} sono <b>opposti</b>: ${A} − x = −(x − ${A}). Al numeratore, x² − ${A * A} = (x + ${A})(x − ${A}). Resta (x + ${A})(x − ${A}) / (−(x − ${A})) = −(x + ${A}) = <b>−x − ${A}</b> (per x ≠ ${A}).`,
    s4b: A => `I fattori ${A} − x e x − ${A} sono <b>opposti</b>: ${A} − x = −(x − ${A}). Al denominatore, x² − ${A * A} = (x + ${A})(x − ${A}). Resta −(x − ${A}) / ((x + ${A})(x − ${A})) = <b>−1 / (x + ${A})</b> (per x ≠ ±${A}).`,
    q5: e => `Per quali valori di x la frazione ${e} <b>non esiste</b>?`,
    ex: [
      (d, c) => `Non esiste quando il denominatore si annulla. Fattore comune: ${d} = x(x ${c[0] === "−" ? "+ " + c.slice(1) : "− " + c}), che vale 0 se x = 0 oppure x = ${c}. Valori esclusi: <b>0 e ${c}</b>.`,
      (d, c) => `Non esiste quando il denominatore si annulla. Differenza di quadrati: ${d} = (x + ${c})(x − ${c}), che vale 0 se x = −${c} oppure x = ${c}. Valori esclusi: <b>−${c} e ${c}</b>.`,
      (d, f, u, v) => `Non esiste quando il denominatore si annulla. ${d} = 0 ha le radici ${u} e ${v}: ${d} = ${f}. Valori esclusi: <b>${u} e ${v}</b>.`,
      (d, f, c) => `Non esiste quando il denominatore si annulla. ${d} è il quadrato di un binomio, (${f})², che vale 0 solo se x = ${c}. Valore escluso: <b>${c}</b>.`,
    ],
  },
  fo_t: {
    s3: (f1, f2, den, miss, plus, a, ok) => `Scomponiamo in fattori i denominatori: ${f1} e ${f2}. mcm = ${den}. Alla prima manca (${miss}); alla seconda, x. ${plus ? `Numeratore: (${miss}) + x = 2x + ${a}` : `Numeratore: (${miss}) − x = ${a}`}. Risultato: <b>${ok}</b>.`,
    s4: (a, b, n0, n1, n2, ok) => `Denominatore comune: (x − ${a})(x + ${a}) = x² − ${a * a}. Alla prima manca (x + ${a}); alla seconda, (x − ${a}). Numeratore: ${n0} = ${n1} (attenzione al segno meno: −${b === 1 ? "" : b}(x − ${a}) = −${b === 1 ? "" : b}x + ${a * b}!) = ${n2}. Risultato: <b>${ok}</b>.`,
    s5: (a, b, ok) => `Moltiplichiamo per la reciproca della seconda: (x + ${a})/(x − ${b}) · (x² − ${b * b})/(x² − ${a * a}). Scomponiamo in fattori: (x + ${a})(x + ${b})(x − ${b}) / ((x − ${b})(x + ${a})(x − ${a})). Semplifichiamo (x + ${a}) e (x − ${b}): <b>${ok}</b>.`,
    s6: (a, ok) => `Scomponiamo in fattori prima di moltiplicare: (x + ${a})(x − ${a})/x · x · x/(x + ${a}). Semplifichiamo (x + ${a}) e una x: <b>${ok}</b>.`,
  },
  fo_q: e => `Calcola e semplifica: <b>${e}</b>.`,
  fo_s: [
    (ok, a, b) => `Denominatore comune: il prodotto (x − ${a})(x − ${b}). Moltiplichiamo numeratore e denominatore di ogni frazione per il denominatore dell’altra: (x − ${b}) / ((x − ${a})(x − ${b})) + (x − ${a}) / ((x − ${a})(x − ${b})). Sommiamo i numeratori, (x − ${b}) + (x − ${a}) = 2x − ${a + b}: <b>${ok}</b>.`,
    (ok, a) => `Moltiplichiamo tra loro i numeratori e tra loro i denominatori: (x + ${a}) · x² / (x · (x + ${a})). Semplifichiamo il fattore (x + ${a}) e una x al numeratore e al denominatore: <b>${ok}</b>.`,
    (ok, a, b) => `Denominatore comune x²: moltiplichiamo per x numeratore e denominatore della prima frazione, ${a}/x = ${a === 1 ? "x" : a + "x"}/x². Sottraiamo i numeratori: <b>${ok}</b>.`,
  ],

  // ── Unità 4: equazioni ──
  ep_q: p => `Risolvi l’equazione <b>${p} = 0</b>.`,
  ep_s: [
    (Q, how, l) => `Manca il termine noto: raccogliamo x a fattore comune, x(${Q}) = 0. Un prodotto vale 0 se almeno uno dei fattori vale 0: x = 0 oppure ${Q} = 0. ${how}. Soluzioni: <b>${semi(l)}</b>.`,
    (c, dv, r, ev, row, f1, Q, how, l) => `Proviamo i divisori di ${c}, dal termine noto: ${semi(dv)}. Per x = ${r}: ${ev} = 0, è una radice! Ruffini con ${r}: i coefficienti del quoziente sono ${semi(row)} e il resto è 0. Resta (${f1})(${Q}) = 0, quindi x = ${r} oppure ${Q} = 0. ${how}. Soluzioni: <b>${semi(l)}</b>.`,
  ],
  ep_q0: (Q, k, s) => `${Q} = 0 dà x² = ${k}, cioè x = ±√${k} = ±${s}`,
  ep_qf: (Q, mb, D, s, x1, x2) => `Con la formula delle equazioni di secondo grado, ${Q} = 0 dà x = (${mb} ± √${D}) / 2 = (${mb} ± ${s}) / 2, cioè x = ${x1} oppure x = ${x2}`,

  er_t: {
    q: e => `Risolvi l’equazione <b>${e}</b>.`,
    s0: (a, xx, Q, how, x1, x2) => `C.E.: x ≠ 0. Moltiplichiamo i due membri per x: ${a} = ${xx}, e portando tutto a un membro, ${Q} = 0. ${how}: x = ${x1} oppure x = ${x2}. Nessuna delle due è 0: sono tutte e due accettabili. Soluzioni: <b>${x1} e ${x2}</b>.`,
    s1: (a, eq, Q, how, s, f) => `Scomponiamo in fattori: x² − ${a * a} = (x − ${a})(x + ${a}), che è il mcm. C.E.: x ≠ ${a} e x ≠ −${a}. Moltiplichiamo tutto per (x − ${a})(x + ${a}): ${eq}. Svolgiamo i calcoli e portiamo tutto a un membro: ${Q} = 0. ${how}: x = ${s} oppure x = ${f}. Ma x = ${f} è un valore escluso: non è accettabile e si scarta. Soluzione: <b>x = ${s}</b>.`,
    q2: e => `Quante soluzioni ha l’equazione <b>${e}</b>?`,
    o2: ["Nessuna", "Una", "Due"],
    s2: (a, m, x, none) => `C.E.: x ≠ ${a}. Il numeratore è x² − ${a * a} = (x + ${a})(x − ${a}); moltiplicando per (x − ${a}) (o semplificando) resta x + ${a} = ${m}, quindi x = ${x}. ${none ? "È proprio il valore escluso! Si scarta: <b>nessuna</b> soluzione." : `Non è il valore escluso: <b>una</b> soluzione, x = ${x}.`}`,
  },
  ei_t: {
    q: e => `Risolvi l’equazione <b>${e}</b>.`,
    s0: (iso, sq, Q, how, x1, x2, chk, ok) => `Prima <b>isoliamo</b> la radice: ${iso}. Poi eleviamo al quadrato: ${sq}, e portando tutto a un membro, ${Q} = 0. ${how}: x = ${x1} oppure x = ${x2}. Verifichiamo nell’equazione di partenza: ${chk}. Soluzione: <b>x = ${ok}</b>.`,
    s1: (a, c, c2, c2b, d, m, x, r) => `Isoliamo una radice: √(x + ${a}) = ${c} + √x. Eleviamo al quadrato (attenzione al doppio prodotto!): x + ${a} = ${c2} + ${c2b}√x + x. Le x si semplificano: ${a} − ${c2} = ${c2b}√x, cioè ${d} = ${c2b}√x, e √x = ${m}. Quindi x = <b>${x}</b>. Verifica: √${x + a} − √${x} = ${r} − ${m} = ${c}.`,
    q2: e => `Quante soluzioni ha l’equazione <b>${e}</b>?`,
    o2: ["Nessuna", "Una", "Due"],
    chk: (x, n, r, v, ok, b) => `per x = ${x}, ${x} − √${n} = ${x} − ${r} = ${v}${ok ? ", va bene" : `, che non è ${b}: non è accettabile`}`,
    s2n: e => `Isoliamo la radice: ${e}. Una radice quadrata non è mai negativa: <b>nessuna</b> soluzione.`,
    s2u: (e, sq, x) => `Isoliamo la radice: ${e}, che non è negativo. Eleviamo al quadrato: ${sq}${sq.startsWith("x = ") ? "" : `, quindi x = ${x}`}. Facendo la verifica, va bene: <b>una</b> soluzione.`,
  },
  ex_t: {
    q: e => `Risolvi l’equazione <b>${e}</b>.`,
    q0: e => `Risolvi l’equazione <b>${e}</b>. Arrotonda ai centesimi.`,
    s0: (a, b, c, q, lq, lb, v) => `${a === 1 ? "" : `Prima isoliamo la potenza, dividendo per ${a}: ${b}<sup>x</sup> = ${c} : ${a} = ${q}. `}${q} non è una potenza esatta di ${b}: prendiamo i logaritmi dei due membri, x · log ${b} = log ${q}, quindi x = log ${q} / log ${b} ≈ ${lq} / ${lb} ≈ <b>${v}</b>.`,
    s1: (a, b, one, Q, how, r, s) => `Raggruppiamo: log [x(x − ${a})] = ${one ? "1" : `log ${b}`}. Eliminiamo i logaritmi: x(x − ${a}) = ${one ? "10¹ = 10" : b}, cioè ${Q} = 0. ${how}: x = ${r} oppure x = −${-s}. Verifichiamo: per x = −${-s} comparirebbe log (−${-s}), che non esiste: si scarta. Soluzione: <b>x = ${r}</b>.`,
    q2: (C, i, D) => `Si investe un capitale di ${C} € a interesse composto, al tasso annuo ${di(i + "%")}. Quanti anni interi devono passare perché superi i ${D} €?`,
    s2: (C, i, b, D, f, lf, lb, v, n) => `Dopo t anni ci sono ${C} · ${b}<sup>t</sup> €. Vogliamo ${C} · ${b}<sup>t</sup> > ${D}, cioè ${b}<sup>t</sup> > ${f}. Prendiamo i logaritmi: t > log ${f} / log ${b} ≈ ${lf} / ${lb} ≈ ${v}. Poiché devono essere anni interi, servono <b>${n} anni</b>.`,
    s3: (b, bb, Q, t1, t2, e1, e2, l) => `Poiché ${bb}<sup>x</sup> = (${b}<sup>x</sup>)², poniamo t = ${b}<sup>x</sup>: ${Q} = 0, con soluzioni t = ${t1} e t = ${neg(t2)}. Torniamo all’incognita iniziale: ${b}<sup>x</sup> = ${t1} dà x = ${e1}${e2 === null ? `; ${b}<sup>x</sup> = −${-t2} non ha soluzioni, perché ${b}<sup>x</sup> è sempre positivo` : `; ${b}<sup>x</sup> = ${t2} dà x = ${e2}`}. ${e2 === null ? "Soluzione" : "Soluzioni"}: <b>${semi(l)}</b>.`,
  },

  // ── Unità 5: disequazioni e sistemi ──
  si_q: (a, b) => `Quale di questi punti è una soluzione del sistema di disequazioni <b>${a}</b>; <b>${b}</b>?`,
  si_y: (a, b) => `${a} ✓ e ${b} ✓`,
  si_s: (p, chk, b, why) => `Sostituiamo ogni punto nelle due disequazioni. ${p}: ${chk}: le verifica tutte e due, quindi è una soluzione: <b>${p}</b>. Invece, per esempio, ${b} non va bene: ${why}.`,
  sx_t: {
    none: "Non ha soluzioni",
    ie: (a, b) => `${a}, cioè ${b}`,
    q1: (a, b) => `Risolvi il sistema di disequazioni <b>${a}</b>; <b>${b}</b>.`,
    s1: (a, x1, x2, meet, ok) => `Risolviamo ogni disequazione separatamente. Prima: ${a}, quindi ${x1}. Seconda: ${x2}. ${meet ? `La soluzione è la parte in comune (l’intersezione, come nell’unità 1): <b>${ok}</b>.` : "Nessun numero le verifica tutte e due: il sistema <b>non ha soluzioni</b>."}`,
    q2: (a, b) => `Una regione è limitata, tra le altre, dalle rette <b>${a}</b> e <b>${b}</b>. In quale vertice si incontrano?`,
    s2: (a, b, c1, c2, st, y, x, ok) => `Risolviamo il sistema formato dalle due equazioni. Per riduzione, sottraiamo ${["", "la prima", "il doppio della prima", "il triplo della prima"][a]} dalla seconda: ${st}${(" " + st).endsWith(` y = ${y}`) ? "" : `, quindi y = ${y}`}. Sostituendo nella prima, ${x}. Il vertice è <b>${ok}</b>.`,
  },
  i1_t: {
    q: e => `Risolvi la disequazione <b>${e}</b>.`,
    s0: (grp, st, neg, ok) => `Raggruppiamo le x in un membro e i numeri nell’altro: ${grp}, cioè ${st}${neg ? ` (dividendo per ${neg}, che è negativo, <b>cambia il verso</b>)` : ""}. Soluzione: <b>${ok}</b>.`,
    s1: (L, ex, dev, st, flip, ok) => `Moltiplichiamo tutto per ${L}, il mcm dei denominatori (è positivo: il verso non cambia): ${ex}. Togliamo le parentesi (il meno vale per tutta la seconda!) e raggruppiamo: ${dev}. Ricaviamo x: ${st}${flip ? " (il coefficiente era negativo: <b>cambia il verso</b>)" : ""}. Soluzione: <b>${ok}</b>.`,
    none: "Non ha soluzioni",
    all: "Tutti i numeri reali, ℝ",
    s2: (e, r, truth) => `Togliamo la parentesi: ${e}. Le x si semplificano e resta ${r}, che è ${truth ? "<b>sempre vero</b>: qualsiasi numero verifica la disequazione, la soluzione è ℝ" : "<b>sempre falso</b>: nessun numero verifica la disequazione, che non ha soluzioni"}.`,
    // [la prima, la seconda, ogni quanto, unità al singolare, unità al plurale]
    ctx: [["Una palestra", "un’altra", "al mese", "ora", "ore"], ["Una tariffa del telefono", "un’altra", "al mese", "giga", "giga"], ["Una ditta di noleggio bici", "un’altra", "al giorno", "chilometro", "chilometri"]],
    q3: (c, A, p, B, q) => `${c[0]} costa ${A} € ${c[2]} più ${eur(p)} € per ogni ${c[3]}; ${c[1]} costa ${B} € ${c[2]} più ${eur(q)} € per ogni ${c[3]}. Oltre quanti ${c[4]} è più economica la seconda? Scrivi il valore di confine.`.replace("Oltre quanti ore", "Oltre quante ore"),
    s3: (c, B, q, A, p, D, d, x) => `Con x ${c[4]}, la seconda è più economica se ${B} + ${q}x &lt; ${A} + ${p === "1" ? "" : p}x. Raggruppiamo: ${B} − ${A} &lt; ${p === "1" ? "" : p}x − ${q}x, cioè ${D} &lt; ${d}x. Dividiamo per ${d} (positivo, il verso non cambia): x > ${x}. Con più di <b>${x}</b> ${c[4]} conviene la seconda.`,
  },
  i2_t: {
    q: e => `Risolvi la disequazione <b>${e}</b>.`,
    s3: (P, how, r1, r2, f, t, v, tin, less, inc, op, ok) => `Radici: ${P} = 0 dà ${how}, quindi x = ${r1} e x = ${r2}; ${P} = ${xf(f)}. Proviamo un numero: per x = ${t} vale ${neg(v)}, ${v < 0 ? "negativo" : "positivo"}, quindi ${tin ? "tra le radici" : "all’esterno delle radici"} il segno è ${v < 0 ? "negativo" : "positivo"} (la parabola è rivolta verso l’alto: negativa tra le radici e positiva all’esterno). Cerchiamo dove è ${op} 0${inc ? ", con le radici comprese" : ""}: <b>${ok}</b>.`,
    s0: (eq, how, r1, r2, less, inc, ok) => `Il coefficiente di x² è negativo: moltiplichiamo per −1 e <b>cambia il verso</b>: ${eq}. Radici: ${how}, quindi x = ${r1} e x = ${r2}. Adesso la parabola è rivolta verso l’alto: è negativa tra le radici e positiva all’esterno. ${less ? "Cerchiamo i valori minori di 0, cioè tra le radici" : "Cerchiamo i valori maggiori di 0, cioè all’esterno delle radici"}${inc ? ", che sono comprese (c’è l’«uguale»)" : ""}: <b>${ok}</b>.`,
    o1: ["Non ha soluzioni", "Tutti i numeri reali, ℝ"],
    s1: (P, D, pos, inc) => `Δ = ${neg(D)} &lt; 0: ${P} = 0 non ha radici, quindi la parabola non incontra l’asse x. Poiché è rivolta verso l’alto, ${P} è <b>sempre positivo</b>. ${pos ? "Cerchiamo i valori positivi: la disequazione è verificata da <b>qualsiasi numero, ℝ</b>." : `Cerchiamo i valori negativi${inc ? " o uguali a 0" : ""}: <b>non ha soluzioni</b>.`}`,
    o2: [r => `Tutti i numeri reali tranne ${il(r)}`, "Tutti i numeri reali, ℝ", "Non ha soluzioni", r => `Solo x = ${r}`],
    s2: (P, f, r, c) => `${P} = (${f})², un quadrato: non è mai negativo e vale 0 solo per x = ${r}. ${[`Deve essere > 0: vanno bene tutti i numeri tranne ${il(r)}, che dà 0. Cioè <b>]−∞; ${r}[ ∪ ]${r}; +∞[</b>.`, "Deve essere ≥ 0: va bene <b>qualsiasi numero, ℝ</b>.", "Deve essere &lt; 0: un quadrato non è mai negativo, <b>non ha soluzioni</b>.", `Deve essere ≤ 0: può solo valere 0, <b>x = ${r}</b>.`][c]}`,
  },
  nl_t: {
    y: "e",
    none: "Non ha soluzioni",
    xs: (a, b) => `x = ${a} e x = ${b}`,
    q: (a, b) => `Risolvi il sistema <b>${a}</b>; <b>${b}</b>. (Ogni soluzione è una coppia (x; y).)`,
    s0: (p, rect, Q, how, u, v, r, ok) => `Le due espressioni di y devono essere uguali: ${p} = ${r}, e portando tutto a un membro, ${Q} = 0. ${how}: x = ${u} oppure x = ${v}. A ogni x la sua y (sulla retta, y = ${r}): <b>${ok}</b>.`,
    s1: (ys, sub, Q2, Q, x1, x2, ok) => `Ricaviamo y dall’equazione della retta: ${ys}. Sostituiamo nella circonferenza: ${sub.replace("(0 − x)", "(−x)")}. Svolgendo i calcoli si ottiene ${Q2} = 0; dividendo per 2, ${Q} = 0: x = ${x1} oppure x = ${x2}. A ogni x la sua y: <b>${ok}</b>.`,
    s2: (p, r, Q, D) => `Uguagliamo: ${p} = ${r}, cioè ${Q} = 0. Il discriminante è ${neg(D)}, negativo: non c’è nessuna x. La retta e la parabola non si incontrano: il sistema <b>non ha soluzioni</b>.`,
    s3: (s, p, Q, how, u, v, ok) => `Dalla prima, y = ${s} − x. Sostituiamo nella seconda: x(${s} − x) = ${p}, cioè ${s}x − x² = ${p}; portando tutto a un membro, ${Q} = 0. ${how}: x = ${v} oppure x = ${u}. Se x = ${u}, y = ${v}; se x = ${v}, y = ${u}: <b>${ok}</b>.`,
  },

  // ── Unità 2: radicali e logaritmi ──
  rd_t: {
    eq: "Sono uguali",
    same: (r, L) => `${r} ha già indice ${L}`,
    y2: (a, b) => `${a} e ${b}`,
    q0: (a, b) => `Qual è il numero maggiore, <b>${a}</b> o <b>${b}</b>? (Senza calcolatrice.)`,
    s0: (n1, n2, L, sa, sb, big) => `Riduciamo allo stesso indice, il mcm di ${n1} e ${n2}, che è ${L}: ${sa}; ${sb}. Con lo stesso indice, è maggiore quello con il radicando maggiore: <b>${big}</b>.`,
    q1: e => `Scrivi come un solo radicale: <b>${e}</b>`,
    s1: (n1, n2, L, st, quo, one, ok) => `Gli indici sono diversi: prima riduciamo allo stesso indice, il mcm di ${n1} e ${n2}, che è ${L}. ${st}. Con lo stesso indice, ${quo ? "dividiamo" : "moltiplichiamo"} i radicandi: ${one} = <b>${ok}</b>. (Attenzione: gli indici non si ${quo ? "sottraggono" : "sommano"}.)`,
    q2: e => `Calcola <b>${e}</b> (è un numero intero).`,
    s2: (m, n, mn, a, in1, in2) => `Radice di una radice: moltiplichiamo gli indici, ${m} · ${n} = ${mn}. ${a}. Si può fare anche un passo alla volta: ${in1} e ${in2}.`,
    q3: e => `Porta fuori dal segno di radice tutti i fattori possibili: <b>${e}</b> (le lettere sono positive).`,
    st: (f, x, n, q, r) => q === 0 ? `${f}: l’esponente ${x} è minore di ${n}, il fattore resta dentro` : `${f}: ${x} diviso ${n} dà quoziente ${q} e resto ${r}${r ? "" : " (dentro non resta niente)"}`,
    s3: (fac, n, steps, out, inn, res) => `Scomponiamo in fattori: ${fac}. Dividiamo ogni esponente per l’indice, ${n}: il <b>quoziente</b> è l’esponente con cui il fattore esce e il <b>resto</b> è quello con cui rimane dentro. ${steps}. Fuori: ${out}; dentro: ${inn}. ${res}.`,
  },
  lg_t: {
    q0: e => `Calcola <b>${e}</b> (può essere una frazione).`,
    s0: (B, Bp, N, Np, b, p, q, r) => `Scriviamo i due numeri come potenze di ${b}: ${B} = ${b}<sup>${p}</sup> e ${N} = ${Np}. Cerchiamo x tale che ${B}<sup>x</sup> = ${N}: (${b}<sup>${p}</sup>)<sup>x</sup> = ${Np}, cioè ${b}<sup>${p}x</sup> = ${Np}. Se due potenze con la stessa base sono uguali, lo sono anche i loro esponenti: ${p}x = ${q}, quindi x = <b>${r}</b>.`,
    q1: e => `Trova x: <b>${e}</b>.`,
    s1: (b, e, v) => `Passiamo alla forma di potenza: x = ${b}<sup>${e}</sup> = <b>${v}</b>.`,
    s1b: (e, N, x) => `Passiamo alla forma di potenza: x<sup>${e}</sup> = ${N}. Quale numero elevato alla ${["", "", "seconda", "terza", "quarta"][e]} dà ${N}? x = <b>${x}</b> (la base di un logaritmo è positiva).`,
    s1c: (b, num, den, r, v) => `Passiamo alla forma di potenza: x = ${b}<sup>${num}/${den}</sup>. Prima la radice: ${den === 2 ? "√" : den === 3 ? "∛" : "⁴√"}${b} = ${r}; poi la potenza: x = ${r}<sup>${num}</sup> = <b>${v}</b>.`,
    btw: (a, b) => `Tra ${a} e ${b}`,
    q2: e => `Senza calcolatrice, tra quali due numeri interi consecutivi è compreso <b>${e}</b>?`,
    s2: (b, e, lo, N, hi, L) => `Cerchiamo le potenze di ${b} più vicine: ${b}<sup>${e}</sup> = ${lo} &lt; ${N} &lt; ${hi} = ${b}<sup>${e + 1}</sup>. Quindi ${e} &lt; ${L} &lt; ${e + 1}: <b>tra ${e} e ${e + 1}</b>.`,
  },
  lp_t: {
    q0: N => `Sapendo che log 2 ≈ 0,301 e log 3 ≈ 0,477, calcola <b>log ${N}</b> (arrotonda ai millesimi).`,
    s0: (N, dec, sum, num, part, r, many) => `Scomponiamo: ${N} = ${dec.replace(/\/([^/]* · [^/]*)$/, "/($1)")}. Con le proprietà, log ${N} = ${sum} ≈ ${num}${many && part !== num ? ` = ${part}` : ""} = <b>${r}</b>.`,
    q1: e => `Scrivi come un solo logaritmo: <b>${e}</b>`,
    s1: (a, b, c, ok) => `I coefficienti diventano esponenti: ${and([a, b, c].filter(t => { const [l, r] = t.split(" = "); return l !== r; }))}. Poi la somma diventa un prodotto e la differenza un quoziente: <b>${ok}</b>.`,
    q2: e => `Sviluppa: <b>${e}</b>`,
    s2: (x, p, y, n, fr, z, ok) => `Il prodotto diventa una somma e il quoziente una differenza: log ${x}<sup>${p}</sup> + log ${n === 2 ? "√" : "∛"}${y} − log ${z}. L’esponente passa davanti come coefficiente, log ${x}<sup>${p}</sup> = ${p} log ${x}, e la radice è una potenza con esponente ${fr}: log ${n === 2 ? "√" : "∛"}${y} = ${fr} log ${y}. Risultato: <b>${ok}</b>.`,
    q3: e => `Calcola <b>${e}</b> con la calcolatrice, usando il cambiamento di base. Arrotonda ai centesimi.`,
    s3: (e, N, b, lN, lb, r) => `Cambiamento di base: ${e} = log ${N} / log ${b} ≈ ${lN} / ${lb} ≈ <b>${r}</b>.`,
    q4: (b, n, lb) => `Quante cifre ha <b>${b}<sup>${n}</sup></b>? (log ${b} ≈ ${lb})`,
    s4: (b, n, lb, L, e, e1, c) => `log ${b}<sup>${n}</sup> = ${n} · log ${b} ≈ ${n} · ${lb} ${window.WA.H.eq(n * +String(lb).replace(",", "."), 3)} ${L}. Quindi 10<sup>${e}</sup> &lt; ${b}<sup>${n}</sup> &lt; 10<sup>${e1}</sup>: poiché 10<sup>${e}</sup> ha già ${e1} cifre e 10<sup>${e1}</sup> è il primo numero di ${e1 + 1} cifre, il risultato è <b>${c} cifre</b> (la parte intera del logaritmo più 1).`,
  },
  rx_q: (e, r) => `Porta fuori dal segno di radice tutti i fattori possibili e scrivi il risultato nella forma a${r}b, con b il più piccolo possibile: <b>${e}</b>`,
  rx_f: ["a (fuori)", "b (dentro)"],
  rx_paso: (pe, e, n, pq, q, pr, r) => q === 0 ? `${pe}: l’esponente ${e} è minore di ${n}, quindi il fattore resta dentro` : `${pe}: ${e} diviso ${n} dà quoziente ${q} e resto ${r}, quindi esce ${pq}${r ? ` e dentro resta ${pr}` : ""}`,
  rx_s: (rad, N, fs, n, steps, outL, out, res) => `Scomponiamo ${N} = ${fs}. Dividiamo ogni esponente per l’indice, ${n}: il <b>quoziente</b> è l’esponente con cui il fattore esce e il <b>resto</b> è quello con cui rimane dentro. ${steps}. Fuori resta ${outL}${String(out) === outL ? "" : " = " + out}, quindi ${rad} = <b>${res}</b>.`,
  rs_q: (t, r) => `Calcola e scrivi il risultato nella forma k${r}: <b>${t}</b>`,
  rs_f: r => `k (in k${r})`,
  rs_s: (ext, sub, sum, res) => `Prima portiamo fuori i fattori: ${semi(ext)}. Resta ${sub}. Sono radicali simili: sommiamo i coefficienti, ${sum} = <b>${res}</b>.`,
  rz_q: e => `Razionalizza <b>${e}</b>.`,
  rz_s: [
    (num, b, un, g, ok) => `Moltiplichiamo numeratore e denominatore per √${b}, perché √${b} · √${b} = ${b}: ${num} / (√${b} · √${b}) = ${g ? `${un} = <b>${ok}</b> (semplificando per ${g})` : `<b>${ok}</b>`}.`,
    (pe, pf, p, st, un, m, g, ok) => `Al denominatore c’è ${pe.replace("<sup>1</sup>", "")} sotto una radice cubica; per arrivare a ${p}³ manca ${pf.replace("<sup>1</sup>", "")}. Moltiplichiamo numeratore e denominatore per ∛${m}: ${st} = ${g ? `${un} = <b>${ok}</b> (semplificando per ${g})` : `<b>${ok}</b>`}.`,
    (conj, st0, st1, st2, negd, ok) => `Moltiplichiamo numeratore e denominatore per il coniugato, ${conj} (cambia il segno in mezzo), e usiamo il prodotto della somma per la differenza: ${st0} = ${st1}${st2}.${negd ? " Poiché il denominatore è negativo, cambiamo il segno del numeratore e del denominatore." : ""} Risultato: <b>${ok}</b>.`,
  ],
  rz_simp: (g, s) => ` = ${s} (semplificando per ${g})`,
});

// ══ Unità 6–11 ══
Object.assign(S, {
  // ── Unità 6: trigonometria ──
  tz_t: {
    q: [
      (a, b, c, o) => `In un triangolo rettangolo i cateti misurano ${a} e ${b} e l’ipotenusa ${c}. Sia α l’angolo opposto al cateto che misura ${o}. Calcola i suoi rapporti trigonometrici (come frazioni).`,
      (a, b, o) => `I cateti di un triangolo rettangolo misurano ${a} e ${b}. Sia α l’angolo opposto al cateto che misura ${o}. Calcola i suoi rapporti trigonometrici (come frazioni).`,
      (c, k, o) => `L’ipotenusa di un triangolo rettangolo misura ${c} e un cateto ${k}. Sia α l’angolo opposto al cateto che misura ${o}. Calcola i suoi rapporti trigonometrici (come frazioni).`,
    ],
    hip: (a, b, s, c) => `Prima l’ipotenusa, con il teorema di Pitagora: √(${a}² + ${b}²) = √${s} = ${c}. `,
    cat: (c, k, w, s) => `Prima l’altro cateto, con il teorema di Pitagora: √(${c}² − ${k}²) = √${s} = ${w}. `,
    s: (sn, co, tg) => `Con i lati visti dall’angolo α: sin α = opposto/ipotenusa = ${last(sn)}; cos α = adiacente/ipotenusa = ${last(co)}; tan α = opposto/adiacente = ${last(tg)}.`,
  },
  tl_q: (r, v) => `α è un angolo acuto e ${fnm(r)} α = ${v}. Calcola gli altri due rapporti trigonometrici (come frazioni).`,
  tl_t: {
    s0: (f, v, g2, c2, w2, w, c, tg) => `Per la relazione fondamentale, sin² α + cos² α = 1: ${fnm(f)}² α = 1 − (${v})² = 1 − ${g2}/${c2} = ${w2}/${c2}, quindi ${fnm(f)} α = √${w2}/√${c2} = <b>${w}/${c}</b> (positivo, perché l’angolo è acuto). Inoltre, tan α = sin α / cos α = ${last(tg)}.`,
    s1: (a, b, a2, b2, c2, c) => `Con la terza relazione, 1 + tan² α = 1/cos² α: 1 + (${a}/${b})² = 1 + ${a2}/${b2} = ${c2}/${b2}, quindi cos² α = ${b2}/${c2} e cos α = <b>${b}/${c}</b> (positivo, perché l’angolo è acuto). Poi, sin α = tan α · cos α = ${a}/${b} · ${b}/${c} = <b>${a}/${c}</b>.`,
    q2: (f, v, g) => `α è un angolo acuto e ${fnm(f)} α = ${v}. Quanto vale ${fnm(g)} α?`,
    s2: (g, v, n2, m, r) => `Per la relazione fondamentale: ${fnm(g)}² α = 1 − (${v})² = 1 − 1/${n2} = ${m}/${n2}, quindi ${fnm(g)} α = √${m}/√${n2} = ${last(r)} (positivo, perché l’angolo è acuto; la radice resta, perché ${m} non è un quadrato perfetto).`,
    q3: (f, A, v, g, B, e) => `Se ${fnm(f)} ${A}° ${e} ${v}, quanto vale ${fnm(g)} ${B}°? (Senza calcolatrice.)`,
    s3: (A, B, g, f, v, e) => A === B
      ? `${A}° è il <b>complementare</b> di se stesso (${A}° + ${A}° = 90°): nel triangolo rettangolo con due angoli di ${A}° i cateti sono uguali. Per questo ${fnm(g)} ${B}° = ${fnm(f)} ${A}° ${e} <b>${v}</b>.`
      : `${A}° e ${B}° sono <b>complementari</b> (la loro somma è 90°): nello stesso triangolo rettangolo, il cateto opposto all’uno è quello adiacente all’altro. Per questo ${fnm(g)} ${B}° = ${fnm(f)} ${A}° ${e} <b>${v}</b>.`,
  },
  tv_t: {
    q: [
      (h, A) => `Una scala lunga ${h} m forma un angolo di ${A}° con il terreno. A che altezza arriva? (In metri, con due cifre decimali.)`,
      (c, A) => `Da un punto a ${c} m dalla base di un edificio, se ne vede la cima con un angolo di elevazione di ${A}°. Quanto è alto l’edificio? (In metri, con due cifre decimali.)`,
      (a, b) => `I cateti di un triangolo rettangolo misurano ${a} e ${b}. Quanto misura l’angolo opposto al cateto che misura ${a}? (In gradi, con una cifra decimale.)`,
      (c, A) => `Un cateto di un triangolo rettangolo misura ${c} cm e l’angolo acuto adiacente a quel cateto è di ${A}°. Quanto misura l’ipotenusa? (In cm, con due cifre decimali.)`,
      (h, A) => `Dalla cima di una scogliera alta ${h} m si vede una barca con un angolo di depressione di ${A}°. A che distanza dai piedi della scogliera si trova la barca? (In metri, con due cifre decimali.)`,
      p => `Una strada ha una pendenza ${di(p + "%")}. Che angolo forma con l’orizzontale? (In gradi, con una cifra decimale.)`,
      (h, o) => `L’ipotenusa di un triangolo rettangolo misura ${h} e un cateto ${o}. Quanto misura l’angolo opposto a quel cateto? (In gradi, con una cifra decimale.)`,
    ],
    s: [
      (h, A, v) => `L’altezza è il cateto opposto all’angolo e la scala è l’ipotenusa: sin ${A}° = altezza/${h}, quindi altezza = ${h} · sin ${A}° ≈ <b>${v} m</b>.`,
      (c, A, v, e) => `L’altezza è il cateto opposto e la distanza quello adiacente: tan ${A}° = h/${c}, quindi h = ${c} · tan ${A}° ${e} <b>${v} m</b>.`,
      (a, b, v, e) => `tan α = opposto/adiacente = ${a}/${b}, quindi α = arctan(${a}/${b}) ${e} <b>${v}°</b>.`,
      (c, A, cs, v, e) => `Il cateto è quello adiacente all’angolo: cos ${A}° = ${c}/ipotenusa. Bisogna <b>dividere</b>: ipotenusa = ${c} / cos ${A}° ${e} ${c} / ${cs} ${e} <b>${v} cm</b>.`,
      (h, A, tg, v) => `Immagina un’orizzontale in cima alla scogliera: lo sguardo scende di ${A}° rispetto a questa. L’orizzontale e il mare sono paralleli, quindi anche l’angolo di elevazione dalla barca è di ${A}° (sono angoli alterni interni, come quelli di una Z). Allora tan ${A}° = ${h}/d e d = ${h} / tan ${A}° ≈ ${h} / ${tg} ≈ <b>${v} m</b>.`,
      (p, t, v) => `Con una pendenza ${di(p + "%")} si sale di ${p} m ogni 100 m in orizzontale: tan α = ${p}/100 = ${t}, quindi α = arctan ${t} ≈ <b>${v}°</b>.`,
      (h, o, s, v, e, e2) => `sin α = opposto/ipotenusa = ${o}/${h} ${e} ${s}, quindi α = arcsin(${o}/${h}) ${e2} <b>${v}°</b>.`,
    ],
  },
  ob_t: {
    q0: (b, c, A) => `In un triangolo ABC, b = ${b}, c = ${c} e α = ${A}°. Calcola il lato a tracciando l’altezza uscente da C. (Con due cifre decimali.)`,
    s0: (b, A, h, AH, c, HB, a) => `L’altezza uscente da C cade sul lato c in un punto H e forma due triangoli rettangoli. In quello di sinistra: h = ${b} · sin ${A}° ≈ ${h} e AH = ${b} · cos ${A}° ≈ ${AH}. Allora HB ≈ ${c} − ${AH} = ${HB}. In quello di destra, con il teorema di Pitagora: a ≈ √(${h}² + ${HB}²) ≈ <b>${a}</b>.`,
    q1: (a, b, C) => `Due lati di un triangolo misurano ${a} cm e ${b} cm e formano un angolo di ${C}°. Qual è la sua area? (In cm², con due cifre decimali.)`,
    s1: (a, b, C, ref, s, v, obt) => { const e = s === "0,5" ? "=" : "≈"; return `Area = ½ · ${a} · ${b} · sin ${C}°${obt ? `. L’angolo è ottuso: usiamo il seno dell’angolo esterno, che ha lo stesso valore, sin ${C}° = sin (180° − ${C}°) = sin ${ref}°` : `, con sin ${C}°`} ${e} ${s}. Area ${e} ½ · ${a} · ${b} · ${s} ${e} <b>${v} cm²</b>.`; },
    q2: (d, a, b) => `Due osservatori, A e B, si trovano a ${d} m l’uno dall’altro e vedono una mongolfiera che sta <b>tra</b> loro due, con angoli di elevazione di ${a}° (da A) e ${b}° (da B). A che altezza si trova la mongolfiera? (In metri, con una cifra decimale.)`,
    s2: (d, a, b, ta, tb, x, h) => `La mongolfiera sta tra i due: se il punto sotto di essa dista x m da B, dista ${d} − x da A. Da B: h = x · tan ${b}°; da A: h = (${d} − x) · tan ${a}°. Uguagliando: x(tan ${b}° + tan ${a}°) = ${d} · tan ${a}°, quindi x ≈ ${d} · ${ta} / (${tb} + ${ta}) ≈ ${x} m e h ≈ ${x} · ${tb} ≈ <b>${h} m</b>.`,
  },
  ar_t: {
    q0: t => `A quanti gradi corrispondono <b>${t} rad</b>? (Con una cifra decimale.)`.replace("corrispondono <b>1 rad", "corrisponde <b>1 rad"),
    s0: (t, v) => `π rad corrispondono a 180°, quindi moltiplichiamo per 180/π: ${t} · 180/π ≈ <b>${v}°</b>.`,
    q1: (r, t) => `In una circonferenza di raggio ${r} cm, quanto misura l’arco che corrisponde a un angolo di <b>${t} rad</b>? (In cm, con due cifre decimali.)`,
    s1: (r, t, p, v) => `Con l’angolo in radianti, l’arco è L = r · θ = ${r} · ${t} = ${p} ≈ <b>${v} cm</b>.`,
    q2: (r, t) => `Qual è l’area di un settore circolare di raggio ${r} cm e angolo ${t} rad? (In cm², con due cifre decimali.)`,
    s2: (r, t, r2, v) => `Con l’angolo in radianti, l’area del settore è A = r² · θ / 2 = ${r2} · ${t} / 2 = <b>${v} cm²</b>.`,
    q3: (r, g) => `In una circonferenza di raggio ${r} cm, quanto misura l’arco che corrisponde a un angolo di <b>${g}°</b>? (In cm, con due cifre decimali.)`,
    s3: (g, t, r, p, v) => `Prima passiamo ai radianti (L = r · θ vale solo con i radianti): ${g}° = ${g} · π/180 = ${t} rad. Poi, L = ${r} · ${t} = ${p} ≈ <b>${v} cm</b>.`,
  },
  al_q: [
    (m, n) => `In un triangolo rettangolo, l’altezza relativa all’ipotenusa divide l’ipotenusa in due segmenti di ${m} cm e ${n} cm. Quanto misura l’altezza, in cm?`,
    (c, m) => `L’ipotenusa di un triangolo rettangolo misura ${c} cm e la proiezione di un cateto sull’ipotenusa ${m} cm. Quanto misura quel cateto, in cm? (Arrotonda ai centesimi, se serve.)`,
    (b, c) => `Un cateto di un triangolo rettangolo misura ${b} cm e l’ipotenusa ${c} cm. Quanto misura la proiezione di quel cateto sull’ipotenusa, in cm? (Arrotonda ai centesimi, se serve.)`,
    (r, vol) => vol ? `Due sculture sono simili e il volume della grande è ${r} volte quello della piccola. Per quale numero bisogna moltiplicare l’altezza della piccola per ottenere quella della grande?` : `Due carte geografiche dello stesso paese sono simili e l’area della grande è ${r} volte quella della piccola. Per quale numero bisogna moltiplicare la distanza tra due città nella carta piccola per ottenere quella nella grande?`,
  ],
  al_s: [
    (m, n, p, h) => `Secondo teorema di Euclide: h² = m · n = ${m} · ${n} = ${p}, quindi h = √${p} = <b>${h} cm</b>.`,
    (c, m, p, v) => `Primo teorema di Euclide: cateto² = ipotenusa · proiezione = ${c} · ${m} = ${p}, quindi il cateto misura √${p} ${v[0] === "≈" ? "≈ <b>" + v.slice(2) : "= <b>" + v} cm</b>.`,
    (b, c, p, v) => `Primo teorema di Euclide: cateto² = ipotenusa · proiezione, quindi ${b}² = ${c} · m, cioè ${p} = ${c} · m. Ricavando m, m = ${p} : ${c} ${v[0] === "≈" ? "≈ <b>" + v.slice(2) : "= <b>" + v} cm</b>.`,
    (r, vol, k) => vol ? `I volumi si moltiplicano per k³ e le lunghezze per k: k³ = ${r}, quindi k = ∛${r} = <b>${k}</b>.` : `Le aree si moltiplicano per k² e le lunghezze per k: k² = ${r}, quindi k = √${r} = <b>${k}</b>.`,
  ],
  nt_q: [
    (f, a) => `Qual è il valore esatto di <b>${fnm(f)} ${a}°</b>?`,
    (f, v) => `Per quale angolo acuto α vale <b>${fnm(f)} α = ${v}</b>?`,
  ],
  nt_s: [
    (f, a, E, fr, ok) => `${a === 45 ? "In mezzo quadrato di lato 1, i due cateti misurano 1 e l’ipotenusa √2" : "In mezzo triangolo equilatero di lato 2, di fronte a 30° c’è il cateto che misura 1, di fronte a 60° l’altezza, √3, e l’ipotenusa misura 2"}. Per ${a}°, ${f === "sen" ? "opposto/ipotenusa" : f === "cos" ? "adiacente/ipotenusa" : "opposto/adiacente"}: ${fnm(f)} ${a}° = ${fr === ok ? "" : fr + " = "}<b>${ok}</b>${fr.includes("/√") ? " (razionalizzando)" : ""}.`,
    (f, v, a) => `Con mezzo quadrato e mezzo triangolo equilatero: ${fnm(f)} 30° = ${{ sen: "1/2", cos: "√3/2", tg: "√3/3" }[f]}, ${fnm(f)} 45° = ${{ sen: "√2/2", cos: "√2/2", tg: "1" }[f]} e ${fnm(f)} 60° = ${{ sen: "√3/2", cos: "1/2", tg: "√3" }[f]}. L’angolo cercato è <b>${a}°</b>.`,
  ],
  qn: ["", "primo", "secondo", "terzo", "quarto"],
  qw: ["", "in alto a destra", "in alto a sinistra", "in basso a sinistra", "in basso a destra"],
  // comincia con la minuscola: chi la usa a inizio frase mette cap()
  sgn_txt: (f, q) => {
    const up = q <= 2, right = q === 1 || q === 4, eq = q === 1 || q === 3;
    if (f === "sen") return `il seno è l’ordinata del punto, che sta ${up ? "sopra" : "sotto"} l’asse x: è <b>${up ? "positivo" : "negativo"}</b>`;
    if (f === "cos") return `il coseno è l’ascissa del punto, che sta a ${right ? "destra" : "sinistra"} dell’asse y: è <b>${right ? "positivo" : "negativo"}</b>`;
    return `la tangente è il seno diviso per il coseno, che qui hanno ${eq ? "lo stesso segno" : "segni diversi"}: è <b>${eq ? "positiva" : "negativa"}</b>`;
  },
  ex_noex: "Non esiste",
  ex_q: (f, a) => `Qual è il valore esatto di <b>${fnm(f)} ${a}°</b>?`,
  ex_s: [
    (f, a, x, y, ok, noex) => `L’angolo di ${a}° cade su un asse: il suo punto sulla circonferenza goniometrica è (${x}; ${y}). ${f === "sen" ? `Il seno è l’ordinata: sin ${a}° = <b>${ok}</b>.` : f === "cos" ? `Il coseno è l’ascissa: cos ${a}° = <b>${ok}</b>.` : noex ? `La tangente è il seno diviso per il coseno, e qui il coseno è 0: non si può dividere per 0, quindi tan ${a}° <b>non esiste</b>.` : `La tangente è il seno diviso per il coseno: tan ${a}° = 0 / ${par(x)} = <b>0</b>.`}`,
    (f, a, q, how, ref, base, ok) => q === 1 ? `L’angolo di ${a}° è acuto (primo quadrante): ${fnm(f)} ${a}° = <b>${ok}</b>.` : `L’angolo di ${a}° è nel ${S.qn[q]} quadrante (${S.qw[q]}); ${how}, quindi il suo angolo di riferimento (quello che forma con l’asse x) è di ${ref}°. Senza segno, il valore è quello di ${fnm(f)} ${ref}°, ${base}; il segno lo dà il quadrante: ${S.sgn_txt(f, q)}. Quindi ${fnm(f)} ${a}° = <b>${ok}</b>.`,
  ],
  sg_q: (f, a) => `Che segno ha <b>${fnm(f)} ${a < 0 ? `(−${-a}°)` : a + "°"}</b>?`,
  sg_o: ["Positivo", "Negativo"],
  sg_s: (f, a, q) => `${a < 0 ? `Gli angoli negativi si misurano in senso orario: −${-a}° dà lo stesso punto di ${a + 360}°, che` : `L’angolo di ${a}°`} è nel ${S.qn[q]} quadrante (${S.qw[q]}). ${cap(S.sgn_txt(f, q))}.`,
  cu_q: (f, v, q, g) => `Se <b>${fnm(f)} α = ${v}</b> e α è nel ${S.qn[q]} quadrante, calcola <b>${fnm(g)} α</b> (come frazione).`,
  cu_s: (fg, fw, sq, sqv, rest, abs, q, ws) => `Per la relazione fondamentale, ${fnm(fw)}² α = 1 − ${sq} = 1 − ${sqv} = ${rest}, quindi ${fnm(fw)} α = ±√(${rest}) = ±${abs}. Nel ${S.qn[q]} quadrante (${S.qw[q]}), ${plain(S.sgn_txt(fw, q))}. Quindi ${fnm(fw)} α = <b>${ws}</b>.`,

  // ── Unità 7: geometria analitica ──
  vc_t: {
    f: ["Prima coordinata", "Seconda coordinata"],
    q0: (A, B) => `Calcola le componenti (o coordinate) del vettore <b>AB</b>, con A${A} e B${B}.`,
    s0: (x, y, r) => `Estremo meno origine, con i numeri negativi tra parentesi: AB = (${x}; ${y}) = <b>${r}</b>.`,
    q1: (A, B) => `Calcola il modulo del vettore AB, con A${A} e B${B}. (Se non è esatto, arrotonda ai centesimi.)`,
    s1: (x, y, v, sq, s, r) => `Prima le componenti: AB = (${x}; ${y}) = ${v}. Il modulo, con il teorema di Pitagora: |AB| = √(${sq}) = √${s} ${r.replace(/^(=|≈) (.*)$/, "$1 <b>$2</b>")}.`,
    q2: (A, B) => `Calcola il punto medio del segmento di estremi A${A} e B${B}.`,
    s2: (x, y, M) => `Per andare da A a M si percorre la metà di AB; è come fare la media delle coordinate: ${x} e ${y}. M = <b>${M}</b>.`,
    q3: (A, M) => `Calcola il simmetrico del punto A${A} rispetto al punto M${M}.`,
    s3: (a0, m0, b0, a1, m1, b1, B, AM) => `Se B è il simmetrico, M è il punto medio di A e B. Prima coordinata: (${a0} + x)/2 = ${m0}, quindi x = 2 · ${par(m0)} − ${par(a0)} = ${b0}. Seconda: (${a1} + y)/2 = ${m1}, quindi y = 2 · ${par(m1)} − ${par(a1)} = ${b1}. B = <b>${B}</b>. (Oppure: B = M + AM, con AM = ${AM}.)`,
  },
  vo_t: {
    q0: (u, v, e) => `Se u = ${u} e v = ${v}, calcola <b>${e}</b>.`,
    s0: (au, AU, bv, BV, sum, r) => `Prima ogni prodotto: ${au} = ${AU} e ${bv} = ${BV}. Poi sommiamo componente per componente: ${sum} = <b>${r}</b>.`,
    q1: (u, v) => `I vettori <b>${u}</b> e <b>${v}</b> sono paralleli?`,
    o1: ["Sì", "No"],
    s1: (r0, r1, p, k, v, u) => `Sono paralleli se le loro componenti sono proporzionali. Quozienti: ${r0} e ${r1}. ${p ? `Sono uguali: <b>sì</b>, ${v} = ${k} · ${u}.` : "Sono diversi: <b>non</b> sono paralleli."}`,
  },
  gd_t: {
    q0: e => `Quale di questi è un vettore direzione della retta <b>${e}</b>?`,
    s0: (A, B, ok, AB) => `Nella forma implicita ax + by + c = 0, con a = ${A} e b = ${B}, un vettore direzione è (−b; a) = <b>${ok}</b>. Attenzione: ${AB} è formato dai coefficienti (a; b), che danno una direzione <b>perpendicolare</b> alla retta.`,
    q1: (P, v) => `Scrivi in forma implicita la retta che passa per P${P} e ha vettore direzione ${v}.`,
    s1: (c, x, ok) => `Equazione in forma simmetrica: ${String(c).replace(/\(([xy])\)/g, "$1")}. Moltiplicando in croce: ${String(x).replace(/\((−\d+)\)\(/g, "$1(").replace(/(^|= |−)1\(/g, "$1(").replace(/\(([xy])\)/g, "$1")}. Togliendo le parentesi e portando tutto a un membro: <b>${ok}</b>.`,
    q2: (P, v, t) => `Quale punto della retta (x; y) = ${P} + t · ${v} corrisponde a t = ${t}?`,
    s2: (x0, t, v1, y0, v2, Q) => `Equazioni parametriche: x = ${x0} + ${t} · ${v1}, y = ${y0} + ${t} · ${v2}. Il punto è <b>${Q}</b>.`,
  },
  gc_t: {
    q: (a, b) => `In quale punto si incontrano le rette <b>${a}</b> e <b>${b}</b>?`,
    s: (add, ex, x, ey, y, P) => `Per riduzione: ${add ? "sommiamo" : "sottraiamo"} le due equazioni per eliminare la y: ${ex === `x = ${x}` ? ex : `${ex}, quindi x = ${x}`}. Sostituiamo x = ${x} nella prima: ${ey.startsWith("y = ") ? ey : `${ey}, quindi y = ${y}`}. Punto di intersezione: <b>${P}</b>.`,
  },
  dr_t: {
    q0: (P, r) => `Calcola la distanza del punto P${P} dalla retta <b>${r}</b>. (Se non è esatta, arrotonda ai centesimi.)`,
    s0: (sub, num, ab, sq, s, root, r) => `Sostituiamo il punto nell’equazione: ${sub} = ${num}, e ne prendiamo il valore assoluto, ${ab}. Denominatore: √(${sq}) = √${s}${root[0] === "√" ? "" : ` = ${root}`}. d = ${ab}/${root} ${r}.`,
    q1: e => `Qual è il centro (a; b) e quanto vale il raggio r della circonferenza <b>${e}</b>?`,
    f: ["a", "b", "r"],
    s1: (xs, ys, xa, yb, r2, r, C) => `Confrontiamo con (x − a)² + (y − b)² = r²${xa || yb ? `, scrivendo ogni termine come una differenza: ${[xa && `${xs} = ${xa}`, yb && `${ys} = ${yb}`].filter(Boolean).join(" e ")}` : ""}. Centro <b>${C}</b> e raggio √${r2} = <b>${r}</b>.`,
    q2: (P, C, r) => `Il punto ${P} è interno, appartiene o è esterno alla circonferenza di centro ${C} e raggio ${r}?`,
    o2: ["È interno", "Appartiene alla circonferenza", "È esterno"],
    s2: (sq, s, d, r, w) => `Distanza dal centro: √(${sq}) = √${s} ${d}. La confrontiamo con il raggio, ${r}: ${["è minore, quindi il punto è <b>interno</b>", "è uguale, quindi il punto <b>appartiene alla circonferenza</b>", "è maggiore, quindi il punto è <b>esterno</b>"][w]}.`,
  },
  gr_hint: "Scrivi l’equazione in forma esplicita. Per esempio: y = 2x − 3 (o y = −x/2 + 1)",
  // pp = retta per un punto: se non ha parentesi (m = 1), non c’è niente da togliere
  gr_end: (mid, e, pp) => { const [md, fn] = mid.split("|"); return plain(pp) === plain(e) ? "È già in forma esplicita: <b>" + e + "</b>." : `${md && plain(md) === plain(pp) ? "Ricaviamo y" : RAGGR(md, fn)}: <b>${e}</b>.`; },
  gr_fin: ["|Ricaviamo y", "|Togliamo la parentesi", "|È già in forma esplicita"],
  gr_q: [
    (P, m) => `Scrivi l’equazione in forma esplicita della retta che passa per P${P} e ha coefficiente angolare ${m}.`,
    (A, B) => `Scrivi l’equazione in forma esplicita della retta che passa per A${A} e B${B}.`,
  ],
  gr_s: [
    (pp, mid, e) => `Equazione della retta per un punto: ${pp}. ${S.gr_end(mid, e, pp)}`,
    (fr, pp, mid, e) => `Coefficiente angolare: m = ${fr}. Retta per il punto A: ${pp}. ${S.gr_end(mid, e, pp)}`,
  ],
  gp_q: (perp, r, P) => `Scrivi l’equazione in forma esplicita della retta ${perp ? "perpendicolare" : "parallela"} a <b>${r}</b> che passa per P${P}.`,
  gp_s: (perp, A, B, m, mm, pp, mid, e) => `Il coefficiente angolare della retta data è m = −a/b, con a = ${A} e b = ${B}: m = ${m}. ${perp ? `Per le perpendicolari è il reciproco cambiato di segno, −1/m = ${mm}.` : "Le parallele hanno lo stesso coefficiente angolare."} Retta per il punto P: ${pp}. ${S.gr_end(mid, e, pp)}`,
  gm_q: (A, B) => `Scrivi l’equazione in forma esplicita dell’asse del segmento di estremi A${A} e B${B}.`,
  gm_s: (mx, my, M, m, mp, pp, mid, e) => `L’asse passa per il punto medio ed è perpendicolare ad AB. Punto medio: M = (${mx}; ${my}) = ${M}. Coefficiente angolare di AB: ${m}; quello dell’asse è il reciproco cambiato di segno, ${mp}. Retta per il punto M: ${pp}. ${S.gr_end(mid, e, pp)}`,
  gd_q: (A, B) => `Calcola la distanza tra A${A} e B${B} (arrotonda ai centesimi).`,
  gd_s: (a2, b2, p, q, s, r) => `d = √((x₂ − x₁)² + (y₂ − y₁)²) = √(${a2} + ${b2}) = √(${p} + ${q}) = √${s} ${r}.`,

  // ── Unità 8: funzioni ──
  tp_q: (f, x) => `Data la funzione definita a tratti f(x) =${f}calcola f(${x}).`,
  tp_s: (x, first, v) => `Poiché x = ${x} ${first ? "è minore del punto di confine, usiamo il primo tratto" : "è maggiore o uguale al punto di confine, usiamo il secondo tratto"}: f(${x}) = <b>${v}</b>.`,
  tp_t: {
    s0: (x, first, p, e, v) => `x = ${x} è ${first ? `minore di ${p}, ` : String(x) === String(p) ? "proprio " : `maggiore di ${p}, `}il punto in cui cambia la formula: usiamo il ${first ? "primo" : "secondo"} tratto${!first && String(x) === String(p) ? " (x ≥ " + p + ")" : ""}. f(${x}) = ${ugb(e, v)}.`,
    q1: (f, p) => `Data la funzione definita a tratti f(x) =${f}c’è un salto per x = ${p}? Scrivi quanto misura il salto (0 se non c’è nessun salto).`,
    s1: (p, e1, L, e2, Rv, d) => `Nel punto di confine, x = ${p}, confrontiamo i valori a cui arrivano i due tratti. Il primo si avvicina a ${ug(e1, L)}; il secondo parte da ${ug(e2, Rv)}. ${d ? `Sono diversi: c’è un <b>salto di ${d}</b>.` : "Coincidono: <b>non c’è nessun salto</b> (0)."}`,
    q2: (p, L, q, x) => `L’acqua costa ${eur(p)} €/m³ fino a ${L} m³ e ${eur(q)} €/m³ per ogni m³ in più. Quanto costa consumare ${x} m³? (In euro.)`.replace(/ (\d+) €\/m³/g, " $1,00 €/m³"),
    s2a: (x, L, p, v) => `${x} m³ non superano i ${L}: si paga tutto al primo prezzo, ${x} · ${eur(p)} = <b>${v} €</b>.`,
    s2b: (x, L, p, ex, q, a, b, v) => `I primi ${L} m³ si pagano ${eur(p)} € l’uno: ${L} · ${eur(p)} = ${a} €. L’eccedenza, ${x} − ${L} = ${ex} m³, si paga ${eur(q)} € al m³: ${ex} · ${eur(q)} = ${b} €. Totale: ${a} + ${b} = <b>${v} €</b>.`,
  },
  fq_t: {
    s1: (den, c, nc, nv, num, den2, ax, a) => `Verticale: il denominatore, ${den}, si annulla per x = ${c}, dove il numeratore vale ${ug(nc, nv)}, che non è 0: asintoto verticale <b>x = ${c}</b>. Orizzontale: per x molto grande, i termini noti non contano quasi niente, e ${/ /.test(num) ? `(${num})` : num}/${den2 === "x" ? "x" : `(${den2})`} ≈ ${ax}/x = ${a}: asintoto orizzontale <b>y = ${a}</b>.`,
    ctx: [["Stampare", "manifesti", "manifesto"], ["Fabbricare", "sedie", "sedia"], ["Pubblicare", "libri", "libro"]],
    q2: (c, F, v) => `${c[0]} x ${c[1]} costa ${F} € fissi più ${v} € per ogni ${c[2]}. A quale valore si avvicina il costo medio per ${c[2]} quando x diventa grandissimo? (In euro.)`,
    s2: (F, v, c) => `Costo medio per ${c[2]}: (${F} + ${v}x)/x = ${v} + ${F}/x. Quando x è molto grande, ${F}/x si avvicina a 0: y = ${v} è l’asintoto orizzontale, e il costo medio per ${c[2]} si avvicina a <b>${v} €</b>.`,
  },
  cb_t: {
    q0: (p, pos) => `In quali intervalli la funzione f(x) = ${p} è <b>${pos ? "positiva" : "negativa"}</b>?`,
    s0: (fac, roots, tl, pos, ok) => `Scomponiamo in fattori: f(x) = ${String(fac).replace(/^((?:\([^)]*\))+)x(?=\(|$)/, "x$1")}. Radici: ${semi(roots)}. Tra due radici consecutive il segno non cambia, quindi basta provare un numero in ogni tratto: ${tl}. È ${pos ? "positiva" : "negativa"} in <b>${ok}</b>.`,
    f: ["x<sub>V</sub>", "y<sub>V</sub>"],
    q1: p => `Scrivi <b>${p}</b> nella forma (x − x<sub>V</sub>)² + y<sub>V</sub>.`,
    s1: (xb, b, half, sq, h2, P, c, q, h) => `Completiamo il quadrato con i termini in x, ${xb}: la metà di ${b} è ${half}, e ${sq} = ${xb} + ${h2}. Quindi ${c ? `${xb} = ${sq} − ${h2}, e ` : ""}${P} = ${sq} − ${h2}${c ? (c < 0 ? ` − ${-c}` : ` + ${c}`) : ""}${c || q === "0" ? ` = ${sq}${q[0] === "−" ? ` − ${q.slice(1)}` : q === "0" ? "" : ` + ${q}`}` : ""}. Allora <b>x<sub>V</sub> = ${h} e y<sub>V</sub> = ${q}</b> (il vertice è (${h}; ${q})).`,
  },
  md_t: {
    q0: (up, p) => `Per quale numero si moltiplica ogni anno una quantità che <b>${up ? "aumenta" : "diminuisce"} ${di(p + "%")}</b>?`,
    s0: (up, p, r, f) => `Dopo un anno la quantità corrisponde al 100% ${up ? "+" : "−"} ${p}% = ${r}% di quella iniziale: si moltiplica per <b>${f}</b> (non per ${p}/100, che dà solo la parte che ${up ? "si aggiunge" : "si toglie"}).`,
    q1: (C, r, t) => `Si investono ${C} € a interesse composto, al tasso annuo ${di(r + "%")}. Quanti euro ci saranno dopo ${t} anni? (Con i centesimi.)`,
    s1: (C, r, f, t, v, e) => `Ogni anno il capitale si moltiplica per 1 + ${r}/100 = ${f}: M(t) = ${C} · ${f}<sup>t</sup>. Dopo ${t} anni: ${C} · ${f}<sup>${t}</sup> ${e} <b>${mil(v)} €</b>.`,
    // [da 10.000 € in su, prezzi bassi]
    obj: [["Un’auto", "Un computer"], ["Un furgone", "Un telefono"], ["Un’auto", "Una bici elettrica"], ["Un furgone", "Un computer"]],
    q2: (o, V, p, t) => `${o[V >= 10000 ? 0 : 1]} da ${V} € perde ogni anno ${il(p + "%")} del suo valore. Quanto vale dopo ${t} anni? (In euro, con i centesimi.)`,
    s2: (p, f, V, t, v, e) => `Ogni anno conserva il 100% − ${p}% = ${100 - p}% del suo valore: si moltiplica per ${f}. Dopo ${t} anni: ${V} · ${f}<sup>${t}</sup> ${e} <b>${mil(v)} €</b>.`,
    q3: r => `In quanti anni raddoppia un capitale investito a interesse composto, al tasso annuo ${di(r + "%")}? (Con una cifra decimale.)`,
    s3: (f, lf, v, n) => `Cerchiamo t tale che ${f}<sup>t</sup> = 2. Prendendo i logaritmi: t = log 2 / log ${f} ≈ 0,30103 / ${lf} ≈ <b>${v} anni</b> (se si contano solo gli anni interi, ${n}).`,
    q4: a => `La funzione y = ${a}<sup>x</sup> è crescente o decrescente?`,
    o4: ["Crescente", "Decrescente"],
    s4: (a, up) => `La base è ${a}, ${up ? "maggiore di 1: quando x aumenta, a ogni passo si moltiplica per un numero maggiore di 1, e la funzione è <b>crescente</b>" : "compresa tra 0 e 1: quando x aumenta, a ogni passo si moltiplica per un numero minore di 1, e la funzione è <b>decrescente</b>"}.`,
  },
  fe_q: [
    (a, b, x) => `Data la funzione esponenziale f(x) = ${a}${b}<sup>x</sup>, calcola f(${x}).`,
    (b, v) => `Calcola ${b === 10 ? "log" : `log<sub>${b}</sub>`} ${v}.`,
    (b, c) => `In quale punto il grafico della funzione f(x) = ${b}<sup>x</sup> ${c < 0 ? "−" : "+"} ${Math.abs(c)} incontra l’asse y? Scrivi l’ordinata.`,
  ],
  fe_s: [
    (a, b, x, v) => `f(${x}) = ${a === 1 ? "" : a + " · "}${b}<sup>${x}</sup> = <b>${v}</b>.`,
    (b, e, v) => `Poiché ${b}<sup>${e}</sup> = ${v}, il logaritmo è <b>${e}</b>.`,
    (b, c, v) => `Sull’asse y si ha x = 0: ${b}<sup>0</sup> = 1, quindi f(0) = 1 ${c[0] === "−" ? "− " + c.slice(1) : "+ " + c} = <b>${v}</b>.`,
  ],
  fr_q: f => `Scrivi gli asintoti della funzione f(x) = ${String(f).replace("(x)/", "x/")}.`,
  fr_f: ["Asintoto verticale (x)", "Asintoto orizzontale (y)"],
  fr_s: (a, b) => `Il denominatore si annulla per x = ${a}: asintoto verticale <b>x = ${a}</b>. Quando x diventa molto grande, la frazione si avvicina a 0: asintoto orizzontale <b>y = ${b}</b>.`,
  ft_q: (b, g) => `Il grafico di <b>y = ${g}</b> si ottiene con una traslazione da quello di y = ${b}. Di quante unità si sposta? (Positivo: a destra o in alto; negativo: a sinistra o in basso.)`,
  ft_f: ["In orizzontale", "In verticale"],
  ft_s: (xx, h, v) => `y = f(x − h) + k è il grafico di f spostato di h unità in orizzontale e di k in verticale. ${h ? `Dentro c’è «${xx}»: si sposta di ${qty(Math.abs(h), "unità")} a ${h > 0 ? "destra" : "sinistra"} (attenzione al segno: dentro va al contrario!)` : "Dentro c’è solo x: non si sposta in orizzontale"}. ${v ? `Fuori ${v > 0 ? `si somma ${v}: sale` : `si sottrae ${-v}: scende`} di ${qty(Math.abs(v), "unità")}` : "Fuori non si somma niente: non si sposta in verticale"}. In orizzontale: <b>${neg(h)}</b>; in verticale: <b>${neg(v)}</b>.`,
  fy_q: f => `Di che tipo è la funzione <b>f(x) = ${f}</b>?`,
  fy_o: ["Lineare", "Quadratica", "Polinomiale di 3º grado", "Di proporzionalità inversa", "Esponenziale", "Logaritmica"],
  fy_s: [
    "x ha esponente 1: è una funzione <b>lineare</b>; il suo grafico è una retta.",
    "L’esponente maggiore di x è 2: è una funzione <b>quadratica</b>; il suo grafico è una parabola.",
    "L’esponente maggiore di x è 3: è una funzione <b>polinomiale di 3º grado</b> (cubica).",
    "È del tipo k/x: è una funzione <b>di proporzionalità inversa</b>; il suo grafico è un’iperbole.",
    "La x sta all’esponente: è una funzione <b>esponenziale</b>.",
    "È un logaritmo di x: è una funzione <b>logaritmica</b>.",
  ],
  fc_q: f => `Qual è l’insieme immagine della funzione <b>f(x) = ${f}</b>?`,
  fc_s: (k, c, V) => [
    `Un quadrato non è mai negativo e vale 0 nel vertice, quindi f(x) ≥ ${c}. Insieme immagine: <b>[${V}; +∞[</b>.`,
    `Con il segno meno davanti, −(…)² non è mai positivo, quindi f(x) ≤ ${c}: il vertice è il punto più alto. Insieme immagine: <b>]−∞; ${V}]</b>.`,
    `La radice assume tutti i valori maggiori o uguali a 0, quindi f(x) ≥ ${c}. Insieme immagine: <b>[${V}; +∞[</b>.`,
    V === "0"
      ? "Una frazione con numeratore 1 non vale mai 0, ma assume qualsiasi altro valore. Insieme immagine: <b>ℝ \\ {0}</b>."
      : `Una frazione con numeratore 1 non vale mai 0 (e assume qualsiasi altro valore); ${V[0] === "−" ? `sottraendo ${V.slice(1)}` : `sommando ${V}`} si ottiene qualsiasi valore tranne ${il(V)}. Insieme immagine: <b>ℝ \\ {${V}}</b>.`,
  ][k],

  // ── Unità 9: statistica bivariata ──
  ec_q: (xs, ys) => `Calcola la covarianza dei dati x: ${semi(xs)} e y: ${semi(ys)} (a ogni x corrisponde la y nella stessa posizione). Arrotonda ai centesimi.`,
  ec_s: (sx, N, mx, sy, my, prods, sp, mxy, dot, P, c, cr, exact, pos) => `Medie: x̄ = ${sx}/${N} = ${mx} e ȳ = ${sy}/${N} = ${my}. Somma dei prodotti: Σxy = ${prods} = ${sp}. s<sub>xy</sub> = Σxy/N − x̄ · ȳ = ${sp}/${N} − ${dot} = ${mxy} − ${P} = ${exact ? `<b>${c}</b>` : `${c} ≈ <b>${zf(cr, 2)}</b>`}. ${pos ? "È positiva: quando x aumenta, y tende ad aumentare." : "È negativa: quando x aumenta, y tende a diminuire."}`,
  rr_t: {
    fuerte: "forte", moderada: "debole", debil: "debole",
    // la forza della correlazione segue la tabella della lezione (0,7 e 0,3), non quella del codice
    cor: r => { const v = +String(r).replace("−", "-").replace(",", "."), a = Math.abs(v); return a < 0.3 ? "Il valore è vicino a 0: non c’è praticamente nessuna relazione lineare." : `La correlazione è ${a >= 0.7 ? "forte" : "debole"} e ${v > 0 ? "positiva" : "negativa"} (più r è vicino a 1 o a −1, più è forte).`; },
    q0: (sxy, sx, sy) => `Di una variabile doppia si sa che s<sub>xy</sub> = ${sxy}, s<sub>x</sub> = ${sx} e s<sub>y</sub> = ${sy}. Calcola il coefficiente di correlazione r (con due cifre decimali).`,
    s0: (sxy, sx, sy, p, r) => `r = s<sub>xy</sub> / (s<sub>x</sub> · s<sub>y</sub>) = ${sxy} / (${sx} · ${sy}) = ${sxy} / ${p} ${r.slice(0, 2)}<b>${r.slice(2)}</b>. ${S.rr_t.cor(r.slice(2))}`,
    q1: (sxy, vx, vy) => `Di una variabile doppia si sa che s<sub>xy</sub> = ${sxy}, s<sub>x</sub>² = ${vx} e s<sub>y</sub>² = ${vy}. Calcola il coefficiente di correlazione r (con due cifre decimali).`,
    s1: (vx, sx, vy, sy, sxy, p, r) => `Attenzione: la formula usa le deviazioni standard, che sono le radici delle varianze: s<sub>x</sub> = √${vx} = ${sx} e s<sub>y</sub> = √${vy} = ${sy}. r = ${sxy} / (${sx} · ${sy}) = ${sxy} / ${p} ${Math.abs(+String(sxy).replace("−", "-").replace(",", ".") / p - +String(r).replace("−", "-").replace(",", ".")) < 1e-9 ? "=" : "≈"} <b>${r}</b>. ${S.rr_t.cor(r)}`,
    q2: (lo, hi, r, x0) => `Dei dati con x compreso tra ${lo} e ${hi} hanno r = ${r}, e con questi dati si calcola la retta di regressione. È affidabile usarla per stimare y quando x = ${x0}?`,
    o2: ["Sì: r è vicino a ±1 e x è compreso nell’intervallo dei dati", "No: la correlazione è forte, ma x è fuori dall’intervallo dei dati (vorrebbe dire estrapolare)", "No: la correlazione è troppo debole"],
    s2: [
      (r, x, lo, hi) => `r = ${r} è vicino a ${r[0] === "−" ? "−1" : "1"} (correlazione forte) e x = ${x} è compreso tra ${lo} e ${hi}, nell’intervallo dei dati: la stima è <b>affidabile</b>.`,
      (r, x, lo, hi) => `Anche se r = ${r} è vicino a ${r[0] === "−" ? "−1" : "1"}, x = ${x} è molto lontano dai dati (compresi tra ${lo} e ${hi}): questo vuol dire <b>estrapolare</b>, e niente assicura che la tendenza continui fin lì. La stima non è affidabile.`,
      (r, x, lo, hi) => `r = ${r} è lontano da ±1: la correlazione è troppo <b>debole</b>, i punti sono molto dispersi intorno alla retta e la stima non è affidabile${x >= lo && x <= hi ? ", anche se x è compreso nell’intervallo dei dati" : ` (e in più x = ${x} è fuori dall’intervallo dei dati)`}.`,
    ],
  },
  er_f: ["m", "q"],
  er_q: (xb, yb, sx2, sxy) => `Di una variabile doppia si sa che x̄ = ${xb}, ȳ = ${yb}, s<sub>x</sub>² = ${sx2} e s<sub>xy</sub> = ${sxy}. Calcola il coefficiente angolare m e l’ordinata all’origine q della retta di regressione di y su x.`,
  er_s: (sxy, sx2, m, yb, M, xb, st, n) => `Coefficiente angolare: m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = <b>${m}</b>. La retta passa per il punto delle medie: y − ȳ = m(x − x̄), cioè y − ${yb} = ${m}(x − ${xb}). Togliendo la parentesi e ricavando y, l’ordinata all’origine è q = ȳ − m · x̄ = ${yb} − ${M} · ${xb} = ${st} = <b>${n}</b>.`,
  ee_q: (xb, yb, sx2, sxy, x0) => `Di una variabile doppia si sa che x̄ = ${xb}, ȳ = ${yb}, s<sub>x</sub>² = ${sx2} e s<sub>xy</sub> = ${sxy}. Usa la retta di regressione di y su x per stimare il valore di y quando x = ${x0}.`,
  ee_s: (sxy, sx2, m, yb, M, xb, x0, d, st, y0) => `m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = ${m}. La retta passa per (x̄; ȳ): y − ${yb} = ${m}(x − ${xb}). Per x = ${x0}: y = ${yb} + ${M} · (${x0} − ${xb}) = ${yb} + ${M} · ${d} = ${st} = <b>${y0}</b>.`,

  // ── Unità 10: calcolo combinatorio ──
  cm_q: [
    (a, b, c) => `Un menù offre ${a} primi, ${b} secondi e ${c} dolci. Quanti menù diversi si possono comporre?`,
    n => `Quanti codici di ${n} cifre si possono formare con le cifre da 0 a 9, se possono cominciare con 0 (come in un lucchetto a combinazione)?`,
    n => `Si lancia una moneta ${n} volte. Quanti risultati diversi (sequenze di teste e croci) ci sono?`,
  ],
  cm_s: [
    (a, b, c, r) => `Principio di moltiplicazione: ${a} · ${b} · ${c} = <b>${r}</b>.`,
    (n, r) => `Ognuna delle ${n} cifre può essere una qualsiasi delle 10: 10<sup>${n}</sup> = <b>${r}</b>.`,
    (n, r) => `Ogni lancio ha 2 risultati: 2<sup>${n}</sup> = <b>${r}</b>.`,
  ],
  cv_q: [
    (m, n) => `A una gara partecipano ${m} corridori. In quanti modi si possono assegnare ${n === 2 ? "l’oro e l’argento" : "l’oro, l’argento e il bronzo"}?`,
    (m, n) => `Quante parole di ${n} lettere (con o senza significato) si possono formare con un alfabeto di ${m} lettere, se le lettere si possono ripetere?`,
  ],
  cv_s: [
    (m, n, r) => `Conta l’ordine e non ci sono ripetizioni: disposizioni semplici, D<sub>${m},${n}</sub> = ${Array.from({ length: n }, (_, i) => m - i).join(" · ")} = <b>${r}</b>.`,
    (m, n, r) => `Conta l’ordine e gli elementi si possono ripetere: disposizioni con ripetizione, D′<sub>${m},${n}</sub> = ${m}<sup>${n}</sup> = <b>${r}</b>.`,
  ],
  cp_q: [
    n => `In quanti modi si possono sedere ${n} persone su ${n} sedie in fila?`,
    w => `Quante parole diverse (con o senza significato) si possono formare riordinando tutte le lettere di <b>${w}</b>?`,
  ],
  cp_s: [
    (n, r) => `Permutazioni di ${n} elementi: P<sub>${n}</sub> = ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(" · ")} = <b>${r}</b>.`,
    (n, reps, r) => reps.length ? `Permutazioni con ripetizione: ${n}! diviso per ${reps.map(x => x + "!").join(" · ")} (le lettere ripetute) = <b>${r}</b>.` : `Tutte le lettere sono diverse: ${n}! = <b>${r}</b>.`,
  ],
  cc_q: [
    (m, n) => `In un gruppo di ${m} amici se ne scelgono ${n} per un viaggio. Quanti gruppi diversi si possono formare?`,
    (m, n) => `Una pizzeria offre ${m} ingredienti. Quante pizze diverse si possono fare con ${n} ingredienti diversi?`,
    (m, n) => `In una classe di ${m} studenti si sceglie una commissione di ${n} persone. Quante commissioni diverse si possono formare?`,
  ],
  cc_s: (m, n, r) => `Non conta l’ordine e non ci sono ripetizioni: combinazioni, C<sub>${m},${n}</sub> = D<sub>${m},${n}</sub> / ${n}! = <b>${r}</b>.`,
  cm_t: {
    q3: (n, w) => `Quanti numeri di ${n} cifre ${["sono dispari", "sono pari", "sono multipli di 5"][w]}?`,
    s3: (n, w, l, ans) => `Cominciamo dalle caselle con delle condizioni. L’ultima cifra: ${l} possibilità (${["1, 3, 5, 7, 9", "0, 2, 4, 6, 8", "0 o 5"][w]}); la prima: 9 possibilità (non può essere 0); ${n === 3 ? "quella in mezzo: 10" : "le due in mezzo: 10 ciascuna"}. Totale: 9 · ${n === 3 ? "10" : "10 · 10"} · ${l} = <b>${ans}</b>.`,
    q4: d => `Un codice di accesso è formato da una lettera (tra le 26 dell’alfabeto) seguita da ${d} cifre <b>diverse</b>. Quanti codici ci sono?`,
    s4: (d, prod, ans) => `Principio di moltiplicazione, casella per casella: la lettera, 26 possibilità; la prima cifra, 10; ${d === 2 ? "la seconda, 9 (non si ripetono)" : "le successive, ogni volta una in meno (non si ripetono)"}. ${prod} = <b>${ans}</b>.`,
    q5: (a, b, both) => `Per andare a scuola ci sono ${a} strade da fare a piedi e ${b} linee di autobus. In quanti modi si può ${both ? "andare e tornare (anche il ritorno, in uno qualsiasi di questi modi)" : "andare a scuola"}?`,
    s5: (a, b, both, s, p) => `Andare a piedi <b>o</b> in autobus sono alternative: si sommano, ${a} + ${b} = ${s} modi per andare.${both ? ` Andare <b>e</b> tornare sono due passi uno dopo l’altro: si moltiplicano, ${s} · ${s} = <b>${p}</b>.` : ` Risultato: <b>${s}</b>.`}`,
  },
  cp_w: ["CASA", "GATTO", "ROMA", "LUNA", "TAVOLA", "TOPO", "LIBRO", "BANANA", "SALSA", "COPERTA", "MAMMA", "PERA", "COCCO", "TRENO", "ANANAS", "PALLA"],
  cp_t: {
    list: a => a.join(" e "),
    rep: (c, x) => `la ${c} ripetuta ${x === 2 ? "due" : x === 3 ? "tre" : x} volte`,
    s1: (w, n, reps, dens, f, den, ans) => reps ? `${w} ha ${n} lettere, con ${reps}. Se fossero tutte diverse ci sarebbero ${n}! = ${f} ordini, ma scambiando lettere uguali si ottiene la stessa parola: dividiamo per ${dens} = ${den}. ${f}/${den} = <b>${ans}</b>.` : `${w} ha ${n} lettere, tutte diverse: ${n}! = <b>${ans}</b>.`,
    q2: n => `In quanti modi si possono sedere ${n} persone intorno a un tavolo rotondo (conta solo chi sta accanto a chi)?`,
    s2: (n, m, r) => `In cerchio non c’è un primo posto: fissiamo una persona e ordiniamo le altre rispetto a questa, (${n} − 1)! = ${m}! = <b>${r}</b>.`,
    q3: (n, t) => `${n} amici si mettono in fila per una foto. Due di loro <b>${t ? "vogliono" : "non vogliono"} stare vicini</b>. In quanti modi si possono mettere?`,
    s3: (n, t, k, m, fm, tog, fn, rest) => t ? `Uniamo i due in un blocco: il blocco e le altre ${k} persone sono ${m} elementi, che si ordinano in ${m}! = ${fm} modi; dentro il blocco, i due possono stare in 2 ordini. Totale: ${fm} · 2 = <b>${tog}</b>.` : `È meglio contare al contrario: in tutto ci sono ${n}! = ${fn} file, e in ${tog} di queste i due stanno vicini (blocco: ${m}! · 2). Separati: ${fn} − ${tog} = <b>${rest}</b>.`,
  },
  cc_t: {
    s0: (m, n, num, v, den, f, r) => `Non conta l’ordine: combinazioni. Prima contiamo i gruppi ordinati, D<sub>${m},${n}</sub> = ${num} = ${v}; ogni gruppo compare ${n}! = ${den} = ${f} volte (nei suoi diversi ordini): C<sub>${m},${n}</sub> = ${v} / ${f} = <b>${r}</b>.`,
    q1: (a, p, b, q) => `Si forma un comitato con ${qty(a, "ragazzo")} (su ${p}) e ${qty(b, "ragazza")} (su ${q}). Quanti comitati diversi si possono formare?`,
    s1: (p, a, ca, q, b, cb, r) => `Scegliamo i ragazzi e, per ogni scelta, le ragazze: si moltiplica. C<sub>${p},${a}</sub> · C<sub>${q},${b}</sub> = ${ca} · ${cb} = <b>${r}</b>.`,
    q2: (n, p, q) => `Si sceglie a caso un gruppo di ${n} persone tra ${p} ragazzi e ${q} ragazze. In quanti gruppi c’è <b>almeno un ragazzo</b>?`,
    s2: (t, n, tot, q, none, r) => `«Almeno uno» si conta meglio al contrario: tutti i gruppi meno quelli senza ragazzi. Totale: C<sub>${t},${n}</sub> = ${tot}. Senza ragazzi (solo ragazze): C<sub>${q},${n}</sub> = ${none}. Con almeno un ragazzo: ${tot} − ${none} = <b>${r}</b>.`,
    q3: (m, n) => `Calcola <b>C<sub>${m},${n}</sub></b> senza calcolatrice.`,
    s3: (m, n, r, num, den, v) => `Scegliere ${n} elementi su ${m} è come scegliere ${r === 1 ? "quello che resta" : `i ${r} che restano`} fuori: C<sub>${m},${n}</sub> = C<sub>${m},${r}</sub> = ${r === 1 ? "" : `(${num}) / (${den}) = `}<b>${v}</b>.`,
  },
  ct_q: s => `Che cosa bisogna calcolare in questa situazione? <i>${s}</i>`,
  ct_o: ["Disposizioni semplici", "Disposizioni con ripetizione", "Permutazioni", "Combinazioni"],
  ct: [
    ["Scegliere presidente, segretario e tesoriere tra 20 soci.", 0],
    ["Formare numeri di 3 cifre diverse con le cifre da 1 a 9.", 0],
    ["Assegnare l’oro, l’argento e il bronzo tra 12 atleti.", 0],
    ["Formare password di 4 cifre (le cifre si possono ripetere).", 1],
    ["Rispondere a un test di 10 domande con 3 opzioni ciascuna.", 1],
    ["Scrivere parole di 3 lettere, con o senza significato, con le 26 lettere dell’alfabeto (le lettere si possono ripetere).", 1],
    ["Mettere in ordine 8 libri su uno scaffale.", 2],
    ["Mettere in fila 5 persone per una foto.", 2],
    ["Contare gli anagrammi della parola CARRO.", 2],
    ["Scegliere 3 gusti di gelato diversi su 10.", 3],
    ["Scegliere 6 numeri su 90 al SuperEnalotto.", 3],
    ["Formare una squadra di 5 giocatori con 12 candidati.", 3],
    ["Scegliere 2 rappresentanti (con lo stesso ruolo) tra 25 studenti.", 3],
    ["Contare le strette di mano tra 9 persone (ogni coppia se ne scambia una).", 3],
  ],
  ct_s: [
    "Si scelgono alcuni elementi, <b>conta l’ordine</b> (i ruoli o le posizioni sono diversi) e non ci sono ripetizioni: <b>disposizioni semplici</b>.",
    "Si scelgono degli elementi, <b>conta l’ordine</b> e gli elementi <b>si possono ripetere</b>: <b>disposizioni con ripetizione</b> (una potenza).",
    "Si mettono in ordine <b>tutti</b> gli elementi: <b>permutazioni</b> (se ci sono elementi ripetuti, come la R di CARRO, permutazioni con ripetizione).",
    "Si scelgono alcuni elementi e <b>non conta l’ordine</b>: <b>combinazioni</b>.",
  ],

  // ── Unità 11: probabilità ──
  rc_t: {
    q0: (n, p, q, k) => `Si sceglie a caso un comitato di ${n} persone tra ${p} ragazzi e ${q} ragazze. Qual è la probabilità che ${k === 1 ? "ci sia" : "ci siano"} esattamente ${qty(k, "ragazza")}? (Scrivila come frazione.)`,
    s0: (t, n, tot, q, k, cq, p, nk, cp, fav, f) => `Tutti i comitati sono ugualmente probabili: casi favorevoli su casi possibili, contati con le combinazioni. Casi possibili: C<sub>${t},${n}</sub> = ${tot}. Casi favorevoli: ${k === 1 ? "una" : k} delle ${q} ragazze e ${["nessuno", "uno"][nk] || nk} dei ${p} ragazzi, ${nk ? `C<sub>${q},${k}</sub> · C<sub>${p},${nk}</sub> = ${cq} · ${cp} = ${fav}` : `C<sub>${q},${k}</sub> = ${fav}`}. P = ${fin(`${fav}/${tot}`, f)}.`,
    palo: ["di denari", "di coppe", "di spade", "di bastoni"],
    ases: "assi",
    figuras: "figure (fante, cavallo o re)",
    q1: w => `Si pescano due carte insieme da un mazzo di 40 carte napoletane. Qual è la probabilità che siano tutte e due ${w}? (Scrivila come frazione.)`,
    s1: (m, fav, tot, f, m1) => `Casi possibili: le coppie di carte, C<sub>40,2</sub> = ${tot}. Casi favorevoli: le coppie che si possono formare con quelle ${m} carte, C<sub>${m},2</sub> = ${fav}. P = ${fin(`${fav}/${tot}`, f)}. (Con l’albero si ottiene lo stesso risultato: ${m}/40 · ${m1}/39.)`,
    unAs: "un asso", unaFigura: "una figura", mayor5: "una carta maggiore di 5 (un 6, un 7 o una figura)", sieteOseis: "un sette",
    figs: "figure", mayores: "carte maggiori di 5", seisSiete: "carte di valore 7",
    q2: (a, b) => `Si pesca una carta da un mazzo di 40 carte napoletane. Qual è la probabilità che sia ${a} o ${b}? (Scrivila come frazione.)`,
    s2: (la, a, lb, b, c, n, f) => `P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Carte ${la}: ${a}; ${lb}: ${b}; tutte e due le cose insieme: ${c} (se non ${c === 1 ? "la sottraiamo, la" : "le sottraiamo, le"} contiamo due volte). P = ${a}/40 + ${b}/40 − ${c}/40 = ${fin(`${n}/40`, f)}.`,
  },
  cd_t: {
    // [a al plurale, b al plurale, a al singolare, b al congiuntivo, b al plurale con «anche»]
    pares: [["fanno sport", "suonano uno strumento", "fa sport", "suoni anche uno strumento", "suonano anche uno strumento"], ["vanno a scuola in autobus", "hanno fratelli o sorelle", "va a scuola in autobus", "abbia anche fratelli o sorelle", "hanno anche fratelli o sorelle"], ["leggono fumetti", "giocano a scacchi", "legge fumetti", "giochi anche a scacchi", "giocano anche a scacchi"]],
    q0: (N, a, b, c, P) => `In una classe di ${N} studenti, ${a} ${P[0]}, ${b} ${P[1]} e per ${c} valgono tutte e due le cose. Si sceglie a caso uno studente che ${P[2]}. Qual è la probabilità che ${P[3]}? (Scrivila come frazione.)`,
    s0: (a, c, P, raw, f) => `Se sappiamo che ${P[2]}, contano solo quei ${a} studenti: sono il nuovo spazio campionario. Di questi, ${c} ${P[4]}: P = ${fin(raw, f)}.`,
    q1: (ab, pb) => `Se P(A ∩ B) = ${ab} e P(B) = ${pb}, quanto vale P(A | B)?`,
    s1: (ab, pb, v) => `Per definizione, P(A | B) = P(A ∩ B) / P(B) = ${ab} / ${pb} = <b>${v}</b>.`,
    q2: (pa, pb, ab) => `Se P(A) = ${pa}, P(B) = ${pb} e P(A ∩ B) = ${ab}, gli eventi A e B sono indipendenti?`,
    o2: ["Sì", "No"],
    s2: (pa, pb, prod, ab, ind) => `Sono indipendenti se P(A ∩ B) = P(A) · P(B). Qui P(A) · P(B) = ${pa} · ${pb} = ${prod}, e P(A ∩ B) = ${ab}: ${ind ? "coincidono, quindi <b>sì</b>, sono indipendenti" : "non coincidono, quindi <b>non</b> sono indipendenti"}.`,
  },
  tb_t: {
    // [dove, A al plurale, B al plurale, verbo sing., verbo plur., una A, infinito, di chi, congiuntivo, delle A, dei B]
    ctx: [["un circolo", "donne", "uomini", "gioca a padel", "giocano a padel", "una donna", "giocare a padel", "dei soci", "giochi a padel", "delle donne", "degli uomini"], ["una scuola", "ragazze", "ragazzi", "fa teatro", "fanno teatro", "una ragazza", "fare teatro", "degli studenti", "faccia teatro", "delle ragazze", "dei ragazzi"], ["un’azienda", "donne", "uomini", "va al lavoro in bici", "vanno al lavoro in bici", "una donna", "andare al lavoro in bici", "del personale", "vada al lavoro in bici", "delle donne", "degli uomini"]],
    q0: (C, r, a, b, ask) => `In ${C[0]} le ${C[1]} sono ${il(r + "%")} ${C[7]}. ${cap(C[3])} ${il(a + "%")} ${C[9]} e ${il(b + "%")} ${C[10]}. ${ask ? `Si sceglie a caso una persona che ${C[3]}: qual è la probabilità che sia ${C[5]}?` : `Si sceglie una persona a caso: qual è la probabilità che ${C[8]}?`} (Arrotonda ai millesimi.)`,
    s0: (C, nA, xA, nB, xB, tot, ask, v) => `Consideriamo 1000 persone: ${nA} ${C[1]}, di cui ${xA} ${C[4]}, e ${nB} ${C[2]}, di cui ${xB} ${C[4]}. In totale, ${tot} ${C[4]}. ${ask ? `Di queste ${tot} persone, ${xA} sono ${C[1]}: P = ${xA}/${tot} ${(1000 * xA) % tot ? "≈" : "="} <b>${v}</b>.` : `P = ${tot}/1000 = <b>${v}</b>.`}`,
    q1: (C, N, nA, xT, xA, w) => `In ${C[0]} ci sono ${N} persone, di cui ${nA} sono ${C[1]}; ${xT} ${C[4]}, e di queste ${xA} sono ${C[1]}. Si sceglie una persona a caso: qual è la probabilità che ${w ? `sia ${C[5]} e ${C[8]}` : C[8]}? (Scrivila come frazione.)`,
    s1: (C, w, xA, xT, N, f) => w ? `È la probabilità dell’<b>intersezione</b>: la casella delle ${C[1]} che ${C[4]} divisa per il totale, ${fin(`${xA}/${N}`, f)}.` : `È una probabilità <b>semplice</b>: il totale di quelli che ${C[4]} diviso per il totale generale, ${fin(`${xT}/${N}`, f)}.`,
    q2: (C, N, nA, xT, xA) => `In ${C[0]} ci sono ${N} persone, di cui ${nA} sono ${C[1]}; ${xT} ${C[4]}, e di queste ${xA} sono ${C[1]}. Gli eventi «essere ${C[5]}» e «${C[6]}» sono indipendenti?`,
    o2: ["Sì", "No"],
    s2: (C, xT, N, pX, xA, nA, pXA, eq) => `Confrontiamo la probabilità di «${C[6]}» in totale, ${xT}/${N} ${window.WA.H.eq(xT / N, 3)} ${pX}, con quella delle sole ${C[1]}, ${xA}/${nA} ${window.WA.H.eq(xA / nA, 3)} ${pXA}. ${eq ? `Sono uguali: sapere che è ${C[5]} non cambia la probabilità, quindi <b>sì</b>, sono indipendenti.` : "Sono diverse: <b>non</b> sono indipendenti."}`,
  },
  pt_m: (n, s) => n === "A" ? `la macchina A produce ${il(s + "%")}` : `la macchina ${n} ${il(s + "%")}`,
  pt_d: (n, d) => n === "A" ? `${il(d + "%")} dei pezzi di A` : `${il(d + "%")} di quelli di ${n}`,
  pt_y: " e ",
  pt_q: [
    (c, d) => `In una fabbrica, ${c} dei pezzi. È difettoso ${d}. Si sceglie un pezzo a caso: qual è la probabilità che sia difettoso? (Arrotonda ai millesimi.)`,
    (c, d, n) => `In una fabbrica, ${c} dei pezzi. È difettoso ${d}. Si sceglie un pezzo a caso ed è difettoso: qual è la probabilità che lo abbia prodotto la macchina ${n}? (Arrotonda ai millesimi.)`,
  ],
  pt_s: [
    (st, sum, t, v, exact) => `Disegniamo l’albero (prima la macchina, poi se il pezzo è difettoso, D) e moltiplichiamo lungo ogni percorso che porta a D: ${st}. Sommiamo i percorsi: ${sum}${exact ? "" : ` ≈ <b>${v}</b>`}.${exact ? ` La probabilità è <b>${v}</b>.` : ""}`,
    (st, sum, n, pn, t, v, e) => `Percorsi che portano a un pezzo difettoso (D): ${st}. ${sum}. Adesso al contrario: dividiamo il percorso di ${n} per la somma dei percorsi che portano a D, P(${n} | D) = ${pn} / ${t} ${e} <b>${v}</b>.`,
  ],
});
IT.wrap(S);
})();
