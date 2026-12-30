/* WikiAula — testi di gen/mat11u1.js in italiano (3ª superiore, unità 1: I numeri reali). Qui sta anche nota, la notazione
   di tutti i generatori m11. m11.re.absoluto, re.log, re.logprop e re.logecuacion sono usati anche dal corso di 2ª superiore (mat10).
   Le chiavi nuove vanno in T, prima di IT.wrap(T). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const da = x => IT.il(x, { p: "da" });
const S = G.m11 = G.m11 || {};
const IN = "parentesi verso l’interno", OUT = "parentesi verso l’esterno";
// (3ª)
const sup = c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c);
const cifre = s => s.replace("⁻", "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, sup);   // «⁻³» → «−3»
// (/3ª)
const T = {
  // Punti (a; b), intervalli ]a; b], ℝ \ {a; b}
  nota: {
    pt: (a, b) => `(${a}; ${b})`,
    iv: (l, lc, r, rc) => `${lc ? "[" : "]"}${l}; ${r}${rc ? "]" : "["}`,
    rm: (...v) => `ℝ \\ {${v.join("; ")}}`,
    sep: "; ",
    ord: true,                                                      // gen/mat11u10.js (tgcond): coppie di rette in ordine
    open: s => s.replace(/[\[\]]([^\[\]]+?)[\[\]]/g, "]$1["),        // gli stessi intervalli, senza gli estremi (gen/mat11u3.js)
  },
  // m11.re.absoluto
  abs_q: e => `Risolvi: <b>${e}</b>`,
  abs_hint: "Scrivi le due soluzioni separate dal punto e virgola, dalla minore alla maggiore.",
  abs_sols: (a, b) => ` Soluzioni: <b>${a} e ${b}</b>.`,
  abs_eq_s: (sa, a, r, x1, x2) => `|${sa}| = ${r} vuol dire che x ha distanza ${r} ${da(a)}: x = ${x1} oppure x = ${x2}.`,
  abs_in_s: (sa, a, r, lo, hi, res, lt, eq) => lt
    ? `|${sa}| ${eq ? "≤" : "&lt;"} ${r}: sono i punti la cui distanza ${da(a)} è ${eq ? "minore o uguale a" : "minore di"} ${r}, cioè ${lo} ${eq ? "≤" : "&lt;"} x ${eq ? "≤" : "&lt;"} ${hi} (estremi ${eq ? `compresi: ${IN}` : `esclusi: ${OUT}`}): <b>${res}</b>.`
    : `|${sa}| ${eq ? "≥" : "&gt;"} ${r}: sono i punti la cui distanza ${da(a)} è ${eq ? "maggiore o uguale a" : "maggiore di"} ${r}, cioè x ${eq ? "≤" : "&lt;"} ${lo} oppure x ${eq ? "≥" : "&gt;"} ${hi} (estremi ${eq ? `compresi: ${IN}` : `esclusi: ${OUT}`}): <b>${res}</b>.`,
  // m11.re.log
  log_q: e => `Calcola: <b>${e}</b>`,
  log_s: (b, x, r) => `Il logaritmo è l’esponente: ${b}<sup>${r}</sup> = ${x}, quindi il risultato è <b>${r}</b>.`,
  // m11.re.logprop
  logp_d: "log 2 ≈ 0,301 e log 3 ≈ 0,477",
  logp_q: (e, vals) => `Sapendo che ${vals}, calcola <b>${e}</b> (arrotonda ai millesimi).`,
  logp_s: (dec, sub, r) => `Scomponiamo con le proprietà dei logaritmi e sostituiamo: ${dec} ≈ ${sub}${/=/.test(sub) ? " ≈ " : " = "}<b>${r}</b>.`,
  // m11.re.logecuacion
  logeq_q: e => `Risolvi l’equazione: <b>${e}</b>`,
  logeq_s: s => `${s}`,
  logeq_def: (p, x) => `Per la definizione di logaritmo, x = ${p} = <b>${x}</b>.`,
  logeq_exp: (e, r) => `${e}. Uguagliamo gli esponenti: ${r}.`,
  logeq_or: (a, b) => `${a} oppure ${b}`,
  logeq_disc: (st, o, x) => `${st}. Per x = −${o} comparirebbe log(−${o}), che non esiste (l’argomento di un logaritmo deve essere positivo): si scarta. Soluzione: <b>x = ${x}</b>.`,
  // ── Resto del corso di 3ª superiore ──
  // m11.re.intervalo (intorni: I(a; r) e I*(a; r), l’intorno privato del centro)
  int_q: d => `Quale intervallo corrisponde a <b>${d}</b>?`,
  int_s: (r, why) => `${why} È l’intervallo <b>${r}</b>.`,
  iv_t: {
    ext: (v, inc) => `${IT.cap(IT.il(v))} ${inc ? `è compreso: ${IN}.` : `è escluso: ${OUT}.`}`,
    inf: `Dall’altra parte l’intervallo non finisce mai: accanto all’infinito la parentesi è sempre rivolta verso l’esterno.`,
    q1: (a, b, op) => `Se A = ${a} e B = ${b}, quanto vale <b>A ${op} B</b>?`,
    s1: (lo, loI, hi, hiI, ok) => `La parte in comune comincia dal maggiore dei due estremi di sinistra, ${lo}, ${loI ? `che sta in tutti e due gli intervalli (${IN})` : `che non sta in tutti e due gli intervalli (${OUT})`}, e finisce nel minore dei due estremi di destra, ${hi}, ${hiI ? `che sta in tutti e due (${IN})` : `che non sta in tutti e due (${OUT})`}. Disegna gli intervalli uno sopra l’altro per controllare: <b>${ok}</b>.`,
    s1v: (X, e, s) => `${X} finisce in ${e} e l’altro intervallo comincia in ${s}: non hanno nessun numero in comune. L’intersezione è l’<b>insieme vuoto, ∅</b>.`,
    s2: (L, LI, U, UI, ok) => `Gli intervalli si sovrappongono, quindi l’unione è un solo intervallo, senza buchi. Comincia dal minore dei due estremi di sinistra, ${L}, che ${LI ? `è compreso (${IN})` : `è escluso (${OUT})`}, e finisce nel maggiore dei due estremi di destra, ${U}, che ${UI ? `è compreso (${IN})` : `è escluso (${OUT})`}: <b>${ok}</b>.`,
    E: "I",
    q3: e => /\*/.test(e) ? `Scrivi come unione di intervalli l’intorno privato del centro <b>${e}</b>.` : `Scrivi come intervallo l’intorno <b>${e}</b>.`,
    s3: (c, r, lo, hi, ok) => `Sono i numeri che hanno ${da(c)} una distanza minore di ${r}, estremi esclusi: da ${c} − ${r} = ${lo} a ${c} + ${r} = ${hi}. Risultato: <b>${ok}</b>.`,
    s3r: (c, r, lo, hi, ok) => `È l’intorno I(${c}; ${r}) = ]${lo}; ${hi}[ senza il centro: togliendo ${IT.il(c)}, l’intervallo si divide in due tratti. Risultato: <b>${ok}</b>.`,
  },
  // m11.re.inecabs
  ia_t: {
    q: e => `Risolvi: <b>${e}</b>`,
    none: r => `Un valore assoluto non è mai negativo, quindi non può essere minore di ${r}: non ci sono soluzioni. Risultato: <b>∅</b>.`,
    all: r => `Un valore assoluto non è mai negativo, quindi è sempre maggiore di ${r}: va bene qualsiasi numero. Risultato: <b>]−∞; +∞[</b>.`,
    minus: b => `Sottraiamo ${b}`, plus: b => `Sommiamo ${b}`, es: "cioè",
    slt: (A, op, r, mid, sub, m, negm, after, ok) => `|${A}| ${op} ${r} equivale a −${r} ${op} ${A} ${op} ${r}. ${sub} ai tre membri: ${mid}. Dividiamo per ${m}${negm ? ", che è negativo, quindi le disuguaglianze cambiano verso" : ""}: ${after}. Risultato: <b>${ok}</b>.`,
    sgt: (A, op, oL, r, p1, p2, negm, ok) => `|${A}| ${op} ${r} si divide in due disequazioni: ${A} ${oL} −${r} oppure ${A} ${op} ${r}. La prima: ${p1}. La seconda: ${p2}${negm ? " (dividendo per un numero negativo, la disuguaglianza cambia verso)" : ""}. Risultato: <b>${ok}</b>.`,
  },
  // m11.re.extraer
  rad_q: (e, cube) => `Porta fuori i fattori dal segno di radice e scrivi il risultato nella forma ${cube ? "a∛b" : "a√b"}, con b il più piccolo possibile: <b>${e}</b>`,
  rad_f: ["a (fuori)", "b (dentro)"],
  rad_s: (r, n, fs, grp, cube, out, a, ins, b) => `Scomponiamo in fattori primi: ${n} = ${fs}${grp ? " = " + grp : ""}. Ogni ${cube ? "terna" : "coppia"} di fattori uguali esce dalla radice come un solo fattore: fuori abbiamo ${out}${out === String(a) ? "" : " = " + a} e dentro resta ${ins}${ins === String(b) ? "" : " = " + b}. Quindi ${r}${n} = <b>${a}${r}${b}</b>.`,
  // m11.re.sumarad
  radsum_q: e => `Calcola e scrivi il risultato come multiplo di un solo radicale: <b>${e}</b>`,
  radsum_f: r => [`Coefficiente di √${r}`],
  radsum_s: (ext, sub, sum, k, res) => `Portiamo fuori i fattori: ${ext}. Sostituiamo: ${sub}. I radicali sono simili, quindi si sommano i coefficienti: ${sum} = ${k}. Risultato: <b>${res}</b>.`,
  // m11.re.racionalizar
  racio_q: e => `Razionalizza: <b>${e}</b>`,
  racio_s: [
    (b, st, g, r) => `Moltiplichiamo numeratore e denominatore per √${b}: ${st}${g ? ` = <b>${r}</b> (semplificando per ${g})` : ""}.${g ? "" : ` Risultato: <b>${r}</b>.`}`,
    (conj, st, d, r) => `Il denominatore è un binomio: moltiplichiamo numeratore e denominatore per il suo coniugato, ${conj}. Otteniamo ${st}${d === 1 ? ` = <b>${r}</b>.` : d === -1 ? `. Dividere per −1 equivale a cambiare segno: <b>${r}</b>.` : d < 0 ? `. Poiché il denominatore è negativo, portiamo il segno al numeratore: <b>${r}</b>.` : `. Risultato: <b>${r}</b>.`}`,
  ],
  // m11.re.logfrac
  lf_t: {
    s0: (b, p, m, a, n, r) => `Abbiamo ${b} = ${p}${m === 1 ? "" : `<sup>${m}</sup>`} e ${a} = ${p}${n}. Cerchiamo l’esponente y tale che (${p}<sup>${m}</sup>)<sup>y</sup> = ${p}${n}: ${m}y = ${cifre(n)}, quindi y = <b>${r}</b>.`,
    s1: (p, a, n, nn, r) => `Abbiamo 1/${p} = ${p}⁻¹ e ${a} = ${p}${n}. Cerchiamo l’esponente y tale che (${p}⁻¹)<sup>y</sup> = ${p}<sup>−y</sup> = ${p}${n}: −y = ${nn < 0 ? "−" + -nn : nn}, quindi y = <b>${r}</b>.`,
    s2: (rad, x, n, p, e, inv, r, nm) => `Scriviamo la radice come potenza: ${rad} = ${x === String(p) ? "" : `${x}<sup>1/${n}</sup> = `}${p}<sup>${e}</sup>${inv ? ` e, poiché è al denominatore, 1/${rad} = ${p}<sup>−${e}</sup>` : ""}. Il logaritmo è l’esponente: ${nm} = <b>${r}</b>.`,
    s3: (arg, pw, r, a = arg.replace(/^\((.*)\)$/, "$1")) => `ln è il logaritmo naturale, cioè in base e. ${a === pw ? `${a} è già una potenza di e.` : `Scriviamo ${a} come potenza di e: ${a} = ${pw}.`} Il logaritmo è l’esponente: <b>${r}</b>.`,
  },
  // m11.re.ecexplog
  xl_t: {
    q0: e => `Risolvi l’equazione <b>${e}</b> (arrotonda ai centesimi).`,
    s0: (a, b, lhs, xe, lb, la, v, end) => `Non possiamo scrivere ${b} come potenza di ${a} con un esponente intero: prendiamo i logaritmi dei due membri e portiamo giù l’esponente. ${lhs} · log ${a} = log ${b}, quindi ${xe} = log ${b} / log ${a} ≈ ${lb} / ${la} ≈ ${v}.${end ? " Ricaviamo x: " + end + "." : ""} Soluzione: <b>x ≈ ${end ? end.split(" = ").pop() : v}</b>.`,
    s1: (n, nm, N, st, o, x) => `C’è un numero isolato: lo scriviamo come logaritmo, ${n} = ${nm} ${N}. Riuniamo i logaritmi con la proprietà del prodotto: ${st}. Con x = −${o} compare ${nm}(−${o}), che non esiste: questa soluzione non è accettabile. Soluzione: <b>x = ${x}</b>.`,
    s2: (a, b, ab, x, p1, p2) => `Scriviamo 1 = log 10 e riuniamo i logaritmi con la proprietà del quoziente: log[(x + ${a})/(x − ${b})] = log 10 → (x + ${a})/(x − ${b}) = 10 → x + ${a} = 10x − ${10 * b} → 9x = ${ab} → x = ${x}. Verifichiamo: x + ${a} = ${p1} e x − ${b} = ${p2} sono positivi, quindi la soluzione è accettabile. Soluzione: <b>x = ${x}</b>.`,
    q3: (e1, e2) => `Risolvi il sistema: <b>${e1}</b>; <b>${e2}</b>`,
    s3: (n, N, d, y, x) => `La prima equazione è log(xy) = ${n} = log ${N}, quindi xy = ${N}. Dalla seconda, x = y + ${d}. Sostituiamo: (y + ${d}) · y = ${N} → y² + ${d === 1 ? "" : d}y − ${N} = 0 → y = ${y} oppure y = −${x}. Se y è negativo, log y non esiste, quindi y = ${y} e x = ${y} + ${d} = ${x}. Soluzione: <b>x = ${x}, y = ${y}</b>.`,
    s3b: (s, y, x) => `La prima equazione è log(x/y) = 1 = log 10, quindi x/y = 10 e x = 10y. Sostituiamo nella seconda: 10y + y = ${s} → 11y = ${s} → y = ${y}, e x = 10 · ${y} = ${x}. Sono positivi tutti e due: la soluzione è accettabile. Soluzione: <b>x = ${x}, y = ${y}</b>.`,
  },
  // m11.re.indice
  ix_t: {
    q0: e => `Scrivi come un solo radicale: <b>${e}</b>`,
    s0: (n1, n2, L, r1, r2, res) => `Le basi sono diverse: riduciamo i radicali allo stesso indice, il mcm di ${n1} e ${n2}, che è ${L}. Moltiplichiamo indice ed esponente per lo stesso numero: ${[r1, r2].filter(r => { const [u, w] = r.split(" = "); return u !== w; }).join(" e ")}. Con lo stesso indice si moltiplicano i radicandi: ${res}.`,
    q1: e => `Semplifica l’indice del radicale <b>${e}</b>.`,
    s1: (rad, x, pw, e, e2, r) => `Passiamo alla potenza: ${x} = ${pw}, quindi ${rad} = ${pw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/, "")}<sup>${e}</sup>. Semplifichiamo la frazione dell’esponente: ${e} = ${e2}. Torniamo al radicale: <b>${r}</b>.`,
    q2: (p, e) => `Scrivi come una sola potenza di ${p} e indica l’esponente: <b>${e}</b>`,
    s2: (each, sum, com, raw, r, p) => `Scriviamo ogni radicale come potenza: ${each}. Moltiplicando si sommano gli esponenti e dividendo si sottraggono: ${sum} = ${com}${raw ? " = " + raw : ""} = ${r}. Risultato: <b>${p}<sup>${r}</sup></b>, quindi l’esponente è <b>${r}</b>.`,
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
