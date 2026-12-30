/* WikiAula — testi di gen/mat9.js (Matematica, 1ª superiore), in italiano.
   Soluzioni in «noi». Progressioni: ragione d (aritmetica) e ragione q (geometrica); divisione P = D · Q + R; retta y = mx + q;
   punti e vettori (x; y); intervalli ]a; b[; classi [150; 160[; poliedri F + V = S + 2; montante M_n; T testa e C croce;
   mazzo di 40 carte napoletane; N, S, E, O. Il generatore scrive «(3, −2)» e «2, 3, 6»: li cambia pt().
   m9.mov.traslacion, m9.mov.giro e m9.mov.simetria sono usati anche in 3ª media (u8).
   Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, and, cap, mult } = IT;
const S = G.m9 = G.m9 || {};
const pt = s => String(s).replace(/, /g, "; ");              // (3, −2) → (3; −2) · 2, 3, 6 → 2; 3; 6
const m = s => { const t = String(s); return t === "0" ? "0" : t.startsWith("−") ? t.slice(1) : "−" + t; };   // opposto, con «−»
const par = s => String(s).startsWith("−") ? `(${s})` : String(s);       // negativi tra parentesi
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const vb = (n, uno, tanti) => +n === 1 ? uno : tanti;
const di = x => il(x, { p: "di" }), al = x => il(x, { p: "a" });          // dell’8%, all’11%
const zf = (x, k) => { const [e, d = ""] = String(x).split(","); return `${e},${d.padEnd(k, "0")}`; };   // 1,3 → 1,30 (k decimali)
const PL = ["ai decimi", "ai centesimi"];
const by = b => b === "1" ? "y" : b === "−1" ? "−y" : b + "y";           // 3y, −y, y
const ty = b => b.startsWith("−") ? " − " + by(b.slice(1)) : " + " + by(b);   // + 3y, − y
const lin = (p, q) => window.WA.MATH.lin(p, q, "n");                     // 3n + 1, −2n, n − 4
// frazione finale: «a/b = semplificata», o solo «a/b» se è già ridotta ai minimi termini
const fin = (raw, v) => String(v).replace(/<[^>]+>/g, "") === raw ? `<b>${raw}</b>` : `${raw} = <b>${v}</b>`;
const pl = s => s.split(" ").map(w => w.replace(/[oe]$/, "i")).join(" ");   // pentagono regolare → pentagoni regolari
const posto = k => il(`${k}º`);                                          // il 3º, l’8º, l’11º
// gruppi dei campioni stratificati: etichetta della casella → come si dice nella domanda
const GR = { Liceo: "al liceo", Tecnico: "al tecnico", Professionale: "al professionale", Bambini: "tra i bambini", Ragazzi: "tra i ragazzi", Adulti: "tra gli adulti", Produzione: "in produzione", Uffici: "negli uffici", Vendite: "nelle vendite" };
Object.assign(S, {
  and: " e ",
  next: "Termine successivo",
  O: "O",
  lb_r: "q",                                                            // casella della ragione geometrica
  iv: (a, b, o) => o ? `]${a}; ${b}[` : `[${a}; ${b}]`,
  cls: (a, b, last) => `[${a}; ${b}${last ? "]" : "["}`,
  set_hint: "Scrivi le soluzioni separate dal punto e virgola, per esempio: 2; −3",
  pol_hint: "Scrivi i polinomi con x e ^, per esempio: 2x^2 − 3x + 1",

  // ── Unità 1: approssimazioni ed errori ──
  er_q: (x, k) => `Arrotonda <b>${x}</b> ${PL[k - 1]} e calcola l’errore assoluto che si commette.`,
  er_f: ["Approssimazione", "Errore assoluto"],
  er_s: (x, a, e, k) => `Arrotondiamo ${PL[k - 1]}: ${x} ≈ <b>${a}</b>. Errore assoluto = |valore esatto − approssimazione| = |${x} − ${a}| = <b>${e}</b>.`,
  err_q: (r, m) => `Un pezzo misura in realtà ${r} mm, ma una misurazione dà ${m} mm. Qual è l’errore relativo, in percentuale? (Due cifre decimali.)`,
  err_s: (r, m, e, p, q, ex) => `Errore assoluto: |${r} − ${m}| = ${e} mm. Errore relativo: ${e}/${r} ${ex ? "=" : "≈"} ${q}; in percentuale, ${q} · 100 = <b>${p}%</b>.`,
  ct_q: (x, k, u) => `Una misura è stata arrotondata ${PL[k - 1]}: <b>${zf(x, k)} ${u}</b>. Qual è il limite dell’errore assoluto? E il limite dell’errore relativo, in percentuale? (Una cifra decimale.)`,
  ct_u: ["m", "kg", "L", "s", "cm"],
  ct_f: ["Limite dell’errore assoluto", "Limite dell’errore relativo (%)"],
  ct_s: (k, c, x, q, p, u, e1, e2) => `Se arrotondiamo ${PL[k - 1]}, l’errore è al massimo mezzo ${["decimo", "centesimo"][k - 1]}: <b>${c} ${u}</b>. Limite dell’errore relativo: ${c}/${zf(x, k)} ${e1} ${q}; in percentuale, ${q} · 100 ${e2} <b>${p}%</b>.`,
  tr0_q: (x, k) => `Approssima <b>${x}</b> ${PL[k - 1]}, prima per troncamento e poi per arrotondamento.`,
  tr0_f: ["Troncamento", "Arrotondamento"],
  tr0_s: (x, k, t, dig, up, r) => `Per troncare, tagliamo le cifre che avanzano: <b>${t}</b> (per difetto, perché è minore di ${x}). Per arrotondare, guardiamo la prima cifra che eliminiamo: è ${il(String(dig))}, ${dig >= 5 ? `${dig === 5 ? "quindi" : "maggiore di 5, quindi"} aumentiamo di 1 l’ultima cifra che resta: <b>${r}</b>, che è maggiore di ${x} (per eccesso)` : `minore di 5, quindi lasciamo tutto com’è: <b>${r}</b>, per difetto, come nel troncamento`}.`,
  cs_q: s => `Quante cifre significative ha <b>${s}</b>?`,
  cs_s: (s, z, list, n, mid) => `${z ? `In ${s} ${z === 1 ? "lo zero iniziale non conta: serve" : `i ${z} zeri iniziali non contano: servono`} solo a mettere la virgola al suo posto. ` : ""}Contano tutte le ${z ? "altre " : ""}cifre${mid ? ", anche gli zeri che stanno in mezzo o alla fine della parte decimale" : ""}: ${pt(list)}. Le cifre significative sono <b>${n}</b>.`,

  // ── Unità 1: numeri razionali e irrazionali ──
  dt_q: f => `Senza fare la divisione, di’ che tipo di numero decimale dà la frazione <b>${f}</b>.`,
  dt_o: ["Decimale limitato", "Periodico semplice", "Periodico misto"],
  dt_s: (f, fi, k, fac, c) => `${fi ? `Prima semplifichiamo: ${f} = ${fi} (dividiamo per ${k}). ` : `${f} è già ridotta ai minimi termini. `}Il denominatore è ${fac}: ${["non ha fattori primi diversi da 2 e da 5, quindi dà un <b>decimale limitato</b>", "non ha né il fattore 2 né il fattore 5, quindi dà un <b>periodico semplice</b>", "ha il fattore 2 o il fattore 5 e anche altri fattori primi, quindi dà un <b>periodico misto</b>"][c]}.${fi ? " Se guardi il denominatore senza semplificare, sbagli." : ""}`,
  dg_q: x => `Trova la frazione generatrice di <b>${x}</b> e riducila ai minimi termini.`,
  dg_s: (x, m1, bigS, m0, smallS, den, num, big, small, k, a, f0, r) => {
    const sottr = m0 === 1
      ? `Il periodo ha ${k === 1 ? "una cifra" : "due cifre"}: moltiplichiamo per ${m1}, ${m1}x = ${bigS}, e sottraiamo x: ${m1}x − x = ${bigS} − ${x} = ${num}, cioè ${den}x = ${num}.`
      : `Moltiplichiamo per ${m1} (la virgola va dopo il primo periodo) e per ${m0} (la virgola va subito prima del periodo): ${m1}x = ${bigS} e ${m0}x = ${smallS}, con la stessa coda. Sottraiamo: ${m1}x − ${m0}x = ${bigS} − ${smallS} = ${num}, cioè ${den}x = ${num}.`;
    const regola = `${k === 1 ? "un nove" : "due nove"}${a ? (a === 1 ? " e uno zero" : " e due zeri") : ""}`;
    return `Metodo della sottrazione: poniamo x = ${x} ${sottr} Regola rapida: numeratore ${big} − ${small} = ${num}; denominatore, ${regola}: ${den}. In tutti e due i modi, x = ${f0 === r ? `<b>${r}</b>, che è già ridotta ai minimi termini` : `${f0} = <b>${r}</b>`}.`;
  },
  ir_q: x => `Il numero <b>${x}</b> è razionale o irrazionale?`,
  ir_o: ["Razionale", "Irrazionale"],
  ir_r: {
    cuad: (n, r) => `√${n} = ${r}, un numero intero: è <b>razionale</b>.`,
    nocuad: n => `${n} non è un quadrato perfetto, quindi √${n} non è un numero intero né una frazione: ha infinite cifre decimali senza periodo. È <b>irrazionale</b>.`,
    pi: "π = 3,14159… ha infinite cifre decimali senza periodo: è <b>irrazionale</b>.",
    frac: "È una frazione di due numeri interi: è <b>razionale</b>.",
    per: "È un decimale periodico (0,333… = 1/3): è <b>razionale</b>.",
    sinper: "Ha infinite cifre e nessun gruppo di cifre si ripete sempre uguale (ogni volta c’è uno zero in più): è <b>irrazionale</b>.",
    cfrac: (n, d, a, b, a1, b1) => `√(${n}/${d}) = ${a}/${b}${a1 === a ? "" : ` = ${a1}/${b1}`}, una frazione: è <b>razionale</b>.`,
    suma: (k, t) => `√${t} è irrazionale, e un razionale più un irrazionale non è mai razionale: ${k} + √${t} è <b>irrazionale</b>.`,
    exacto: "È un decimale limitato: è <b>razionale</b>.",
    e: "e = 2,718281… ha infinite cifre decimali senza periodo: è <b>irrazionale</b>.",
    kpi: k => `π è irrazionale e resta irrazionale anche moltiplicato per un razionale diverso da 0: ${k}π è <b>irrazionale</b>.`,
    cubo: (n, r) => `∛${n} = ${r}, perché ${r}³ = ${n}: è <b>razionale</b>.`,
    nocubo: n => `${n} non è un cubo perfetto, quindi ∛${n} ha infinite cifre decimali senza periodo: è <b>irrazionale</b>.`,
    prod: (a, b, p, r) => `Attenzione! √${a} · √${b} = √${p} = ${r}: il prodotto di due irrazionali può essere razionale. È <b>razionale</b>.`,
  },

  // ── Unità 2: potenze e radicali ──
  pf_q: e => `Calcola <b>${e}</b>.`,
  pf_s: (a, m, n, b, r) => `a<sup>m/n</sup> = (<sup>n</sup>√a)<sup>m</sup>: la radice ${n === 2 ? "quadrata" : "cubica"} di ${a} è ${m === 1 ? `<b>${b}</b>` : `${b}, e ${b}<sup>${m}</sup> = <b>${r}</b>`}.`,
  pf2_q: r => `Quale potenza è uguale al radicale <b>${r}</b>?`,
  pf2_s: ok => `L’indice della radice diventa il denominatore dell’esponente: <sup>n</sup>√a<sup>m</sup> = a<sup>m/n</sup>. Il risultato è <b>${ok}</b>.`,
  po_q: e => `Scrivi come un solo radicale: <b>${e}</b>`,
  po_s: (pw, base, s, s2, raw, f, ok) => `Scriviamo i radicali come potenze: ${pw} = ${base}<sup>${s}</sup>. Riduciamo allo stesso denominatore: ${s2} = ${raw ? `${raw} = ` : ""}${f}. Torniamo al radicale: ${base}<sup>${f}</sup> = <b>${ok}</b>.`,
  pn_s: (a, m, n, b, r) => `Prima la radice: la radice ${n === 2 ? "quadrata" : "cubica"} di ${a} è ${b}${m > 1 ? `; poi la potenza: ${b}<sup>${m}</sup> = ${r}` : ""}. L’esponente negativo dà il reciproco: <b>1/${r}</b>.`,
  ps_q: e => `Calcola <b>${e}</b> (il risultato è un numero intero).`,
  ps_s: (div, p, r, q, k, base, v) => `La base è la stessa: ${div ? "sottraiamo" : "sommiamo"} gli esponenti. ${p}/${q} ${div ? "−" : "+"} ${r}/${q} = ${div ? p - r : p + r}/${q} = ${k}, quindi resta ${base}<sup>${k}</sup> = <b>${v}</b>.`,
  re0_q: (n, a) => `Quante soluzioni reali ha l’equazione <b>x<sup>${n}</sup> = ${a}</b>?`,
  re0_o: ["Nessuna", "Una", "Due"],
  re0_s: [
    (n, a) => `L’indice è pari e il numero è negativo: nessuna potenza con esponente pari è negativa, quindi <b>non c’è nessuna soluzione reale</b>.`,
    (n, a, b) => `L’indice è dispari: c’è <b>una</b> soluzione, con lo stesso segno del numero: x = ${a.startsWith("−") ? "−" + b : b}, perché ${a.startsWith("−") ? "(−" + b + ")" : b}<sup>${n}</sup> = ${a}.`,
    (n, a, b) => `L’indice è pari e il numero è positivo: ci sono <b>due</b> soluzioni opposte, x = ${b} e x = −${b}, perché ${b}<sup>${n}</sup> = ${a} e (−${b})<sup>${n}</sup> = ${a}.`,
  ],
  re1_q: r => `Semplifica il radicale <b>${r}</b> e scrivilo con l’indice più piccolo possibile. Quali sono il nuovo indice e il nuovo esponente del radicando?`,
  re1_f: ["Indice", "Esponente"],
  re1_s: (r, k, r2, n, m) => `Dividiamo l’indice e l’esponente per lo stesso numero, ${k}: ${r} = <b>${r2}</b>. Indice <b>${n}</b> ed esponente <b>${m}</b>.`,
  re2_q: (a, b) => `Quale numero è maggiore, <b>${a}</b> o <b>${b}</b>?`,
  re2_o: (a, b) => [`${a} è maggiore`, `${b} è maggiore`, "Sono uguali"],
  re2_s: (L, p, q, r1, r2, s1, s2, t1, t2, A, B, c) => `Riduciamo allo stesso indice, ${L} (il mcm di ${p} e ${q}): ${[...new Set([r1, s1, t1])].join(" = ")}${p === L ? " (ha già questo indice)" : ""} e ${[...new Set([r2, s2, t2])].join(" = ")}${q === L ? " (ha già questo indice)" : ""}. ${c === 2 ? `${A} = ${B}, quindi <b>sono uguali</b>.` : `${Math.max(A, B)} &gt; ${Math.min(A, B)}, quindi il maggiore è <b>${c === 0 ? r1 : r2}</b>.`}`,
  sc_q: e => `Calcola e scrivi il risultato in notazione scientifica (a · 10<sup>n</sup>, con 1 ≤ a &lt; 10): <b>${e}</b>`,
  sc_f: ["Mantissa a", "Esponente n"],
  sc_sum: (t2, t2b, m1, resta, m2b, p, s, fix) => `Per ${resta ? "sottrarre" : "sommare"}, le due potenze di 10 devono essere uguali. Scriviamo il secondo numero con ${p}: ${t2} = ${t2b}. ${resta ? "Sottraiamo" : "Sommiamo"} le mantisse: (${m1} ${resta ? "−" : "+"} ${m2b}) · ${p} = ${fix ? `${s} · ${p}. Aggiustiamo la mantissa: <b>${fix}</b>` : `<b>${s} · ${p}</b>`}.`,
  sc_pow: (m, k, mk, e, ek, fix, raw) => `Eleviamo la mantissa e moltiplichiamo gli esponenti: ${m}<sup>${k}</sup> = ${mk} e 10<sup>${e} · ${k}</sup> = 10<sup>${ek}</sup>. ${fix ? `Otteniamo ${raw}; aggiustiamo la mantissa: <b>${fix}</b>` : `Risultato: <b>${raw}</b>`}.`,
  sc_root: (odd, x, r2, e2, e0, r, f) => `${odd ? `L’esponente ${neg(e0)} è dispari, quindi prima riscriviamo il numero: ${x} = ${r2} · 10<sup>${e2}</sup>. ` : ""}Radice della mantissa: √${r2} = ${r}. Radice della potenza: √10<sup>${e2}</sup> = 10<sup>${f}</sup> (dividiamo l’esponente per 2). Risultato: <b>${r} · 10<sup>${f}</sup></b>.`,
  ra_q: r => `Calcola <b>${r}</b>.`,
  ra_s: (b, n, x) => `${par(b)}<sup>${n}</sup> = ${x}, quindi la radice è <b>${b}</b>.`,
  rm_q: e => `Calcola <b>${e}</b> (il risultato è un numero intero).`,
  rm_s: (a, b, p, m, n, r) => {
    const f = [`${p}²`, ...[m, n].filter(k => k > 1).map(k => `${k}²`)];
    const ds = [...new Set([[a, m], [b, n]].filter(([, k]) => k > 1).map(([x, k]) => `${x} = ${p} · ${k}²`))].join(" e ");
    return `√a · √b = √(a · b). Non serve fare la moltiplicazione: ${ds}, quindi √(${a} · ${b}) = √(${f.join(" · ")}) = ${f.map(x => x.slice(0, -1)).join(" · ")} = <b>${r}</b>.`;
  },
  rd_s: (a, b, p, r) => `√a : √b = √(a : b): √(${a} : ${b}) = √${p} = <b>${r}</b>.`,
  ri_q: e => `Porta il fattore dentro il segno di radice: <b>${e}</b> = √x. Quanto vale x?`,
  rx_q: (e, cube) => `Porta fuori dal segno di radice tutti i fattori possibili e scrivi il radicale nella forma a${cube ? "<sup>3</sup>" : ""}√b, con b il più piccolo possibile: <b>${e}</b>`,
  rx_f: ["a (fuori)", "b (dentro)"],
  rx_s: (r, n, fs, grp, cube, out, a, ins, b) => `Scomponiamo ${n} = ${fs}${grp ? " = " + grp : ""}. Per ogni gruppo di ${cube ? "tre" : "due"} fattori uguali ne portiamo fuori uno: fuori resta ${out}${out === String(a) ? "" : " = " + a} e dentro ${ins}${ins === String(b) ? "" : " = " + b}. Quindi ${r}${n} = <b>${a}${r}${b}</b>.`,
  rs_q: e => `Calcola e scrivi il risultato con un solo radicale: <b>${e}</b>`,
  rs_f: b => `Coefficiente di √${b}`,
  rs_s: (ext, sub, sum, k, res) => `Portiamo fuori i fattori: ${ext}. Sostituiamo: ${sub}. Sono radicali simili, quindi sommiamo i coefficienti: ${sum} = ${k}. Risultato: <b>${res}</b>.`,
  ri_s: (a, b, r) => `Per portare un fattore dentro il segno di radice, lo eleviamo al quadrato: ${a}√${b} = √(${a}² · ${b}) = √<b>${r}</b>.`,

  // ── Unità 3: successioni e progressioni ──
  st_q: (f, n) => `Il termine generale di una successione è a<sub>n</sub> = ${f}. Calcola a<sub>${n}</sub>.`,
  st_s: (e, r) => `Sostituiamo n: ${e} = <b>${r}</b>.`,
  tg_q: s => `Qual è il termine generale della successione ${pt(s)}; …?`,
  tg_s: (d, a, c, ok) => `Ogni termine è uguale al precedente ${d > 0 ? "più" : "meno"} ${Math.abs(d)}: la formula comincia con ${lin(d, 0)}. Per n = 1, ${lin(d, 0)} vale ${neg(d)} e vogliamo ${neg(a)}: ${c === 0 ? "non dobbiamo aggiungere niente" : c > 0 ? `dobbiamo aggiungere ${c}` : `dobbiamo sottrarre ${-c}`}. Quindi a<sub>n</sub> = <b>${ok}</b>.`,
  lu_q: (v, f) => `Che posto occupa il numero <b>${v}</b> nella successione a<sub>n</sub> = ${f}? (Se non appartiene alla successione, scrivi 0.)`,
  lu_s: (p, q, v, inS, n0) => `Poniamo il termine generale uguale a ${v}: ${lin(p, q)} = ${v}${q ? ` → ${p}n = ${v - q}` : ""} → n = ${v - q}/${p}${inS ? ` = ${n0}: è il termine a<sub>${n0}</sub>. Occupa il posto <b>${n0}</b>.` : `, che non è un numero naturale: ${v} <b>non appartiene</b> alla successione (risposta: 0).`}`,
  sn_q: s => `Qual è il termine successivo della successione ${pt(s)}; …?`,
  sn_s: (d, r) => `Ogni termine si ottiene ${d < 0 ? "sottraendo " + Math.abs(d) + " dal" : "sommando " + d + " al"} precedente: il termine successivo è <b>${r}</b>.`,
  pa_q: (a1, d, n) => `In una progressione aritmetica, a<sub>1</sub> = ${a1} e la ragione è d = ${d}. Calcola a<sub>${n}</sub>.`,
  pa_s: (n, a1, n1, d, r) => `a<sub>n</sub> = a<sub>1</sub> + (n − 1) · d → a<sub>${n}</sub> = ${a1} + ${n1} · ${par(d)} = <b>${r}</b>.`,
  pa2_q: (i, ai, j, aj) => `In una progressione aritmetica, a<sub>${i}</sub> = ${ai} e a<sub>${j}</sub> = ${aj}. Calcola la ragione d e il primo termine a<sub>1</sub>.`,
  pa2_s: (aj, ai, k, d, a1, i, id) => `Tra i due termini ci sono ${k} salti: d = (${aj} − ${par(ai)}) / ${k} = <b>${d}</b>. Torniamo indietro fino al primo: da a<sub>${i}</sub> ad a<sub>1</sub> ${vb(i - 1, "c’è 1 salto", `ci sono ${i - 1} salti`)}, quindi a<sub>1</sub> = ${ai} − ${i - 1} · ${par(d)} = ${ai} ${id < 0 ? "+" : "−"} ${Math.abs(id)} = <b>${a1}</b>.`,
  pg_q: (a1, r, n) => `In una progressione geometrica, a<sub>1</sub> = ${a1} e la ragione è q = ${r}. Calcola a<sub>${n}</sub>.`,
  pg_s: (n, a1, r, e, v) => `a<sub>n</sub> = a<sub>1</sub> · q<sup>n−1</sup> → a<sub>${n}</sub> = ${a1} · ${/^\d+$/.test(r) ? r : "(" + r + ")"}<sup>${e}</sup> = <b>${v}</b>.`,
  pg2_q: s => `La successione ${pt(s)}; … è una progressione geometrica. Calcola la ragione q e il termine successivo.`,
  pg2_s: (b, a, r, n) => `q = ${b} : ${par(a)} = <b>${r}</b>. Il termine successivo è <b>${n}</b>.`,
  sa_q: (a1, d, n) => `Calcola la somma dei primi ${n} termini della progressione aritmetica con a<sub>1</sub> = ${a1} e ragione d = ${d}.`,
  sa_s: (n, an, a1, s, n1, d) => `Prima troviamo l’ultimo termine: a<sub>${n}</sub> = a<sub>1</sub> + (${n} − 1) · d = ${a1} + ${n1} · ${par(d)} = ${an}. Poi S<sub>${n}</sub> = (a<sub>1</sub> + a<sub>${n}</sub>) · ${n} / 2 = (${a1} + ${par(an)}) · ${n} / 2 = <b>${s}</b>.`,
  pg3_q: (i, ai, j, aj) => `In una progressione geometrica, a<sub>${i}</sub> = ${ai} e a<sub>${j}</sub> = ${aj}. Calcola la ragione q.`,
  pg3_s: (aj, ai, r3, r) => `Tra un termine e l’altro ci sono 3 salti, quindi abbiamo moltiplicato tre volte per q: q³ = ${aj} : ${par(ai)} = ${r3}, e q = ∛${par(r3)} = <b>${r}</b>.`,
  pp_q: [
    (V, p, n) => `Si investono ${V} € ${al(p + "%")} di interesse composto annuo. Qual è il montante dopo ${qty(n, "anno")}? (Con la calcolatrice; arrotonda ai centesimi.)`,
    (V, p, n) => `Un telefono da ${V} € perde ogni anno ${il(p + "%")} del suo valore. Quanto vale dopo ${qty(n, "anno")}? (Con la calcolatrice; arrotonda ai centesimi.)`,
  ],
  pp_s: (up, p, f, V, n, fn, res, e1, e2) => `${up ? `Aumentare ${di(p + "%")}` : `Diminuire ${di(p + "%")}`} ogni anno significa moltiplicare per ${f}: è una progressione geometrica di ragione q = ${f}. Dopo ${qty(n, "anno")} ${up ? `il montante è M<sub>${n}</sub> =` : "il valore è"} ${V} · ${f}<sup>${n}</sup> ${e1} ${V} · ${fn} ${e2} <b>${res} €</b>.`,
  sp3_q: [
    (a, d, n) => `Marta mette da parte ${a} € la prima settimana e, ogni settimana, ${d} € in più della precedente. Quanti euro ha messo da parte in tutto dopo ${qty(n, "settimana")}?`,
    (a, d, n) => `Un teatro ha ${qty(a, "poltrona")} nella prima fila e ogni fila ne ha ${d} in più della precedente. Le file sono ${n}: quante poltrone ci sono in tutto?`,
  ],
  sp3_i: [
    (a, d) => `È una progressione aritmetica con a<sub>1</sub> = ${a} e d = ${d}: dobbiamo sommare i suoi termini.`,
    (a, d) => `È una progressione aritmetica con a<sub>1</sub> = ${a} e d = ${d}: dobbiamo sommare i suoi termini.`,
  ],
  si2_q: t => `Calcola la somma infinita <b>${t} + …</b> (è una progressione geometrica).`,
  si2_s: (t1, t0, m, a1, omr, s) => `La ragione è q = ${t1} : ${t0} = 1/${m}; |q| &lt; 1, quindi la somma infinita esiste: S<sub>∞</sub> = a<sub>1</sub> / (1 − q) = ${a1} / (1 − 1/${m}) = ${a1} : (${omr}) = <b>${s}</b>.`,
  sg_q: (a1, r, n) => `Calcola la somma dei primi ${n} termini della progressione geometrica con a<sub>1</sub> = ${a1} e ragione q = ${r}.`,
  sg_s: (a1, r, n, s) => `S<sub>n</sub> = a<sub>1</sub> · (q<sup>n</sup> − 1) / (q − 1), quindi S<sub>${n}</sub> = ${a1} · (${r}<sup>${n}</sup> − 1) / (${r} − 1) = <b>${s}</b>.`,

  // ── Unità 4: polinomi ──
  dv_q: (p, d) => `Dividi <b>${p}</b> per <b>${d}</b>. Scrivi il quoziente e il resto.`,
  dv_f: ["Quoziente", "Resto"],
  dv_s: (p, d, q, r, steps) => `${steps} Quoziente: <b>${q}</b>; resto: <b>${r}</b>. Controllo, D · Q + R = P: (${d}) · (${q})${r === "0" ? "" : / /.test(r) ? ` + (${r})` : r.startsWith("−") ? ` − ${r.slice(1)}` : ` + ${r}`} = ${p}.`,
  dv_step: (lead, dl, m, d, prod, next) => `${lead} : ${dl} = ${m}. Moltiplichiamo: ${m} · (${d}) = ${prod}. Sottraiamo: resta ${next}.`,
  ru_q: (p, d) => `Dividi <b>${p}</b> per <b>${d}</b> con la regola di Ruffini.`,
  ru_s: (a, cs, q, r, first, cols) => `Coefficienti: ${pt(cs)}; a = ${a}. Abbassiamo ${il(String(first))}. ${pt(cols)}. La riga in basso dà il quoziente, <b>${q}</b>, e l’ultimo numero è il resto, <b>${r}</b>.`,
  re_q: (p, d) => `Senza fare la divisione, calcola il resto della divisione di <b>${p}</b> per <b>${d}</b>.`,
  re_s: (a, p, r, s, v) => `Per il teorema del resto, il resto è P(${a}). Sostituiamo x = ${a}${String(a).startsWith("−") ? " (tra parentesi)" : ""}: P(${a}) = ${s} = ${v} = <b>${r}</b>.`,
  rk_q: (p, d) => `Quanto deve valere k perché <b>${p}</b> sia divisibile per <b>${d}</b>?`,
  rk_s: (a, k, s, v, mk) => `È divisibile se il resto P(${a}) è 0. P(${a}) = ${s} + k = ${v} + k = ${mk} + k. Perché sia 0, k = <b>${k}</b>.`,
  f2_q: p => `Scomponi in fattori il polinomio <b>${p}</b>.`,
  f2_s: (p, cs, q, ok, steps) => `Prima raccogliamo il coefficiente direttivo: ${p} = ${cs}(${q}). Poi scomponiamo ${q}. ${steps} Risultato, con il coefficiente direttivo davanti: <b>${ok}</b>.`,
  f3_q: p => `Quante radici reali ha il polinomio <b>${p}</b>?`,
  f3_s: (a, p, row, q, f1, k) => `Proviamo i divisori del termine noto: x = ${a} dà 0, è una radice! Ruffini con a = ${a}: ${pt(row)}. Otteniamo ${p} = (${f1})(${q}). Il fattore ${q} non ha radici reali (x² = −${k} è impossibile): è <b>irriducibile</b>, cioè non si può scomporre ancora. C’è <b>una</b> sola radice reale, x = ${a}.`,
  fa_q: (p, comun) => `Trova le radici intere del polinomio <b>${p}</b> (${comun ? "prima raccogli il fattore comune" : "prova i divisori del termine noto"}).`,
  fa_s: (p, f, steps, rs) => `${steps} Risultato: ${p} = <b>${f}</b>. Le radici sono i valori che annullano i fattori: <b>${pt(rs)}</b>.`,
  fa_doble: " (doppia)",
  fa_comun: (z, q) => `Il termine noto è 0: raccogliamo ${z === 1 ? "x" : "x²"} a fattore comune e otteniamo ${z === 1 ? "x" : "x²"}(${q}).`,
  fa_ruf: (c, dv, r, row, f1, q) => `Divisori di ${c}: ${pt(dv)}. Proviamo x = ${r}: dà 0, è una radice! Ruffini con a = ${r}: ${pt(row)}. Otteniamo (${f1})(${q}).`,
  fa_quad: (q, s, p, u, v) => `Per ${q} cerchiamo due numeri con somma ${neg(s)} e prodotto ${neg(p)}: ${u} e ${v}.`,

  // ── Unità 5: equazioni ──
  bq_q: e => `Risolvi: <b>${e} = 0</b>`,
  bq_fac: (q, b, c, u, v, sols) => `Raccogliamo x a fattore comune: x(${q}) = 0. Un prodotto vale 0 se almeno un fattore vale 0: x = 0 oppure ${q} = 0, che dà x = ${u} e x = ${v}. Soluzioni: <b>${pt(sols)}</b>.`,
  bq_zc: (eq, s) => `${eq} = 0 → z(z − ${s}) = 0: z = 0 oppure z = ${s}`,
  bq_zf: (eq, s, D, r, z1, z2) => `${eq} = 0 → z = (${s} ± √${D}) / 2 = (${s} ± ${r}) / 2: z = ${z1} oppure z = ${z2}`,
  bq_s: (eq, how, z1, z2, a, sols) => {
    const back = z => z < 0 ? `z = ${neg(z)} non dà soluzioni (x² non può essere negativo)` : z === 0 ? "z = 0 dà x = 0" : `z = ${z} dà x = ±${Math.sqrt(z)}`;
    return `Sostituzione z = x² (e x⁴ = z²): ${how}. Torniamo alla x: ${back(z1)}; ${back(z2)}. Soluzioni: <b>${pt(sols)}</b>.`;
  },
  di_q: p => `Senza risolverla, quante soluzioni ha l’equazione <b>${p} = 0</b>?`,
  di_o: ["Due soluzioni", "Una soluzione (doppia)", "Nessuna soluzione reale"],
  di_s: (b, a, c, D, n) => `Δ = b² − 4ac = ${par(b)}² − 4 · ${par(neg(a))} · ${par(c)} = ${neg(D)}. ${["Δ &gt; 0, quindi ci sono <b>due soluzioni</b>.", "Δ = 0, quindi c’è <b>una soluzione doppia</b>.", "Δ &lt; 0, quindi <b>non c’è nessuna soluzione reale</b>."][n]}`,
  sg2_q: e => `Risolvi l’equazione <b>${e}</b>.`,
  sg2_o: std => `Eliminiamo la parentesi e portiamo tutto al primo membro: <b>${std} = 0</b>.`,
  sg2_p: (sq, rhs, std) => `Sviluppiamo il quadrato: ${sq} = ${rhs}. Portiamo tutto al primo membro e riduciamo i termini simili: <b>${std} = 0</b>.`,
  sg2_d: (m6, ex, big, std) => `Moltiplichiamo i due membri per 6 (il mcm di 2 e 3): ${m6}, cioè ${ex}. Portiamo tutto al primo membro: ${big} = 0, e dividiamo per 3: <b>${std} = 0</b>.`,
  sg2_k: (k, std) => k === "−1" ? `Il coefficiente di x² è negativo: moltiplichiamo tutto per −1 (cambiano tutti i segni) e otteniamo <b>${std} = 0</b>.` : `Tutti i coefficienti sono multipli di ${k.replace("−", "")}: dividiamo per ${k} e otteniamo <b>${std} = 0</b>, con numeri più piccoli.`,
  sg2_f: (s, s2, m4p, D, r, sols) => `Formula con a = 1: x = (${s} ± √(${s2} ${m4p < 0 ? "−" : "+"} ${Math.abs(m4p)})) / 2 = (${s} ± √${D}) / 2 = (${s} ± ${r}) / 2: x = <b>${sols[0]}</b> oppure x = <b>${sols[1]}</b>.`,
  er2_q: e => `Risolvi l’equazione <b>${e}</b>.`,
  er2_s: (k, sx, std) => `Valore escluso: x = 0 (annulla il denominatore). Moltiplichiamo tutto per x: x² ${k.startsWith("−") ? "− " + k.slice(1) : "+ " + k} = ${sx}, cioè ${std} = 0.`,
  er2_ok: "Nessuna delle due è 0, il valore escluso: vanno bene tutte e due.",
  er3_q: e => `Risolvi l’equazione <b>${e}</b>.`,
  er3_no: "Non ha soluzione (è impossibile)",
  er3_s: (a, d, b, c, b1, ab1) => `Valore escluso: x = ${a} (annulla il denominatore). Moltiplichiamo tutto per (${d}): x + ${b === 1 ? "" : b}(${d}) = ${a}, cioè ${b1}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${a}, quindi ${b1}x = ${ab1} e x = ${a}. Ma x = ${a} è proprio il valore escluso! La soluzione non è accettabile: l’equazione <b>non ha soluzione</b> (è impossibile).`,
  er4_q: e => `Risolvi l’equazione <b>${e}</b>.`,
  er4_s: (a, b, m, d2, n, d1, l, r, mn, rhs, x) => `Valori esclusi: x = ${a} e x = ${b}. Moltiplichiamo i due membri per (${d1})(${d2}): ${m === "1" ? "" : m === "−1" ? "−" : m}(${d2}) = ${n === "1" ? "" : n === "−1" ? "−" : n}(${d1}), cioè ${l} = ${r}. ${mn === "x" ? "Otteniamo" : `Riduciamo i termini simili: ${mn} = ${rhs}, quindi`} x = <b>${x}</b>, che non è un valore escluso: va bene.`,
  ep3_q: (c, d) => `In un triangolo rettangolo con l’ipotenusa di ${c} cm, un cateto misura ${d} cm in più dell’altro. Quanto misura il cateto minore?`,
  ep3_s: (c, d, k2, K, D, r, a, b, e2, e1) => `Se il cateto minore misura x, l’altro misura x + ${d}. Teorema di Pitagora: x² + (x + ${d})² = ${c}², cioè ${e2} = 0; dividiamo per 2: ${e1} = 0. Formula: x = (−${d} ± √${D}) / 2 = (−${d} ± ${r}) / 2: x = <b>${a}</b> (l’altra soluzione è negativa, e una lunghezza non può essere negativa). I cateti misurano <b>${a} cm</b> e ${b} cm.`,
  ep4_q: (v, H) => `Una palla viene lanciata verso l’alto e la sua altezza è h = ${v}t − 5t² (h in metri, t in secondi). In quali istanti si trova a ${H} m di altezza?`,
  ep4_s: (v, H, s, p, t1, t2) => `${v}t − 5t² = ${H} → 5t² − ${v}t + ${H} = 0; dividiamo per 5: t² − ${s}t + ${p} = 0. Formula: t = (${s} ± √(${s * s} − ${4 * p})) / 2 = (${s} ± ${t2 - t1}) / 2: t = <b>${t1} s</b> (in salita) e t = <b>${t2} s</b> (in discesa). Vanno bene tutte e due.`,
  ep_q: [
    p => `Il prodotto di due numeri naturali consecutivi è ${p}. Qual è il minore?`,
    (P, A) => `Un rettangolo ha il perimetro di ${P} m e l’area di ${A} m². Quanto misurano i suoi lati?`,
    (d, A) => `Se il lato di un quadrato aumenta di ${d} cm, l’area del nuovo quadrato è ${A} cm². Quanto misura il lato del quadrato iniziale?`,
  ],
  ep_s: [
    (p, x, y) => `Se il minore è x, il successivo è x + 1: x(x + 1) = ${p}, cioè x² + x − ${p} = 0. Formula: x = (−1 ± √(1 + ${4 * p})) / 2 = (−1 ± √${1 + 4 * p}) / 2 = (−1 ± ${2 * x + 1}) / 2 (la radice, con la calcolatrice). x = <b>${x}</b>; l’altra soluzione, −${y}, non è un numero naturale. Controllo: ${x} · ${y} = ${p} ✓.`,
    (s, p, a, b) => `La somma della base e dell’altezza è metà del perimetro, ${s} m. Se un lato misura x, l’altro misura ${s} − x. Area: x(${s} − x) = ${p}, cioè x² − ${s}x + ${p} = 0. Formula: x = (${s} ± √(${s * s} − ${4 * p})) / 2 = (${s} ± √${(b - a) ** 2}) / 2 = (${s} ± ${b - a}) / 2: x = ${b} oppure x = ${a}. I lati misurano <b>${a} m</b> e <b>${b} m</b>.`,
    (d, A, l, x) => `Il nuovo lato misura x + ${d}: (x + ${d})² = ${A} → x + ${d} = √${A} = ${l} (la soluzione negativa, −${l}, non va bene per una lunghezza) → x = ${l} − ${d} = <b>${x} cm</b>.`,
  ],

  // ── Unità 6: sistemi ──
  ti_q: (e1, e2) => `Di che tipo è il sistema <b>${e1}</b>; <b>${e2}</b>?`,
  ti_o: ["Determinato (una soluzione)", "Indeterminato (infinite soluzioni)", "Impossibile (nessuna soluzione)"],
  ti_s: [
    (m, ra, rb) => `Confrontiamo i coefficienti: per passare dalla x della prima equazione a quella della seconda moltiplichiamo per ${ra}; per la y moltiplichiamo per ${rb}. Non è lo stesso numero: i coefficienti non sono proporzionali e le rette si incontrano in un punto. Il sistema è <b>determinato</b>.`,
    (m, ra, rb, a, b, c, a2, b2, c2) => `La seconda equazione è la prima moltiplicata per ${neg(m)}: ${a} · ${par(neg(m))} = ${a2}; ${b} · ${par(neg(m))} = ${b2}; ${c} · ${par(neg(m))} = ${c2}. Le due equazioni sono la stessa retta. Il sistema è <b>indeterminato</b>.`,
    (m, ra, rb, a, b, c, a2, b2, c2, mc) => `I coefficienti di x e di y sono moltiplicati per ${neg(m)} (${a} · ${par(neg(m))} = ${a2}; ${b} · ${par(neg(m))} = ${b2}), ma il termine noto no: ${c} · ${par(neg(m))} = ${mc}, e non ${c2}. Le rette sono parallele. Il sistema è <b>impossibile</b>.`,
  ],
  sm_q: (e1, e2) => `Risolvi il sistema: <b>${e1}</b>; <b>${e2}</b>.`,
  sm_s: (m1, m2, e1, e2, A, E, x, a, b, e, ax, rest, y) => `Con il metodo di riduzione eliminiamo la y: ${m1 === "1" && m2 === "1" ? "le y hanno già coefficienti opposti" : `${m1 === "1" ? "lasciamo la prima equazione com’è" : `moltiplichiamo la prima equazione per ${m1}`} e ${m2 === "1" ? "lasciamo la seconda com’è" : `moltiplichiamo la seconda per ${m2}`}: ${e1} e ${e2}`}. Sommiamo membro a membro: ${A === "1" ? `x = <b>${x}</b>` : `${A === "−1" ? "−" : A}x = ${E}, quindi x = <b>${x}</b>`}. Sostituiamo nella prima: ${a === "1" ? "" : a === "−1" ? "−1 · " : `${a} · `}${a === "1" ? x : par(x)}${ty(b)} = ${e}${a === "1" ? "" : `, cioè ${ax}${ty(b)} = ${e}`}, quindi ${b === "1" ? "" : `${by(b)} = ${rest} e `}y = <b>${y}</b>. Soluzione: (${x}; ${y}).`,
  sm2_s: (k6, m, ms, r, rr, A, E, x, mx, y) => `Prima mettiamo in ordine le equazioni. Moltiplichiamo la prima per 6 (il mcm di 2 e 3): 3x + 2y = ${k6}. Nella seconda eliminiamo la parentesi: ${m}x ${ms.startsWith("−") ? "− " + ms.slice(1) : "+ " + ms} − y = ${r}, cioè ${m}x − y = ${rr}. Riduzione: sommiamo alla prima il doppio della seconda: ${A}x = ${E}, quindi x = <b>${x}</b>. Nella seconda: ${mx} − y = ${rr}, quindi y = <b>${y}</b>. Soluzione: (${x}; ${y}).`,
  sp_q: [
    (t, j, f) => `Oggi l’età di una madre è ${t <= 4 ? `${mult(t)} di quella` : `${t} volte quella`} di suo figlio; tra ${qty(j, "anno")} sarà ${mult(f)}. Quanti anni hanno la madre e il figlio?`,
    (n, T) => `In un salvadanaio ci sono ${n} banconote, alcune da 5 € e altre da 10 €, per un totale di ${T} €. Quante banconote ci sono di ogni tipo?`,
    (p, q, A, u, v, B) => `Al bar, ${p} caffè e ${q} toast costano ${A} €; ${u} caffè e ${v} toast costano ${B} €. Quanto costa un caffè e quanto costa un toast?`,
  ],
  sp_f: [["Madre", "Figlio"], ["Da 5 €", "Da 10 €"], ["Caffè (€)", "Toast (€)"]],
  sp_s: [
    (x, y, t, j, f) => `x = età della madre, y = età del figlio. Oggi: x = ${t}y. Tra ${qty(j, "anno")}: x + ${j} = ${f}(y + ${j}). Sostituiamo la prima nella seconda: ${t}y + ${j} = ${f}y + ${f * j}, quindi ${t - f === 1 ? "" : `${t - f}y = ${f * j - j} e `}y = ${y}. Allora x = ${t} · ${y} = ${x}. La madre ha <b>${qty(x, "anno")}</b>, il figlio <b>${qty(y, "anno")}</b>. Controllo: tra ${qty(j, "anno")}, ${x + j} = ${f} · ${y + j} ✓.`,
    (a, b, n, T) => `x = banconote da 5 €, y = banconote da 10 €: x + y = ${n}; 5x + 10y = ${T}. Sottraiamo dalla seconda 5 volte la prima: 5y = ${T} − ${5 * n} = ${T - 5 * n}, quindi y = ${b}; x = ${n} − ${b} = ${a}. Ci sono <b>${a}</b> banconote da 5 € e <b>${b}</b> da 10 €.`,
    (c, t, p, q, A, u, v, B, uA, pB, uq, pv, dv, dE, qt, pc, may, k, kE) => `x = prezzo del caffè, y = prezzo del toast: ${p}x + ${q === 1 ? "" : q}y = ${A}; ${u === 1 ? "" : u}x + ${v}y = ${B}. Riduzione: ${u === p ? `la x ha già lo stesso coefficiente nelle due equazioni, quindi sottraiamo ${may ? "la prima dalla seconda" : "la seconda dalla prima"}: ${k === 1 ? "" : `${k}y = ${kE}, quindi `}y = ${t}` : `${u === 1 ? "lasciamo la prima com’è" : `moltiplichiamo la prima per ${u}`} e moltiplichiamo la seconda per ${p}, così la x ha lo stesso coefficiente: ${u * p}x + ${by(String(uq))} = ${uA}; ${u * p}x + ${by(String(pv))} = ${pB}. Sottraiamo la prima dalla seconda: ${by(neg(dv))} = ${String(dE).replace("-", "−")}${dv === 1 ? "" : `, quindi y = ${t}`}`}. Nella prima: ${p}x = ${A} − ${qt} = ${pc}, quindi x = ${c}. Caffè: <b>${c} €</b>; toast: <b>${t} €</b>.`,
  ],

  // ── Unità 7: funzioni ──
  pb_q: [
    p => `Calcola il vertice della parabola <b>y = ${p}</b>.`,
    p => `In quale punto la parabola <b>y = ${p}</b> incontra l’asse y? Scrivi l’ordinata.`,
    p => `In quali punti la parabola <b>y = ${p}</b> incontra l’asse x? Scrivi le ascisse.`,
    p => `La parabola <b>y = ${p}</b> si apre verso l’alto o verso il basso?`,
  ],
  pb_f: ["x del vertice", "y del vertice"],
  pb_o: ["Verso l’alto (ha un minimo)", "Verso il basso (ha un massimo)"],
  pb_s: [
    (nb, a2, h, k, s, v) => `${nb === 0 ? "b = 0, quindi x<sub>V</sub> = −b/(2a) = <b>0</b>" : `x<sub>V</sub> = −b/(2a) = ${neg(nb)}/${par(neg(a2))} = <b>${h}</b>`}. Sostituiamo x = ${h}${String(h).startsWith("−") ? " (tra parentesi)" : ""}: y<sub>V</sub> = ${s ? `${s} = ${v} = ` : ""}<b>${k}</b>.`,
    c => `Con x = 0 otteniamo y = c = <b>${c}</b>.`,
    (p, r, mb, D, sq, a2, dbl) => `Risolviamo ${p} = 0 con la formula: x = (${mb} ± √${D}) / ${par(a2)} = (${mb} ± ${sq}) / ${par(a2)}: x = <b>${r.split(" e ").join(" e x = ")}</b>${dbl ? " (soluzione doppia: la parabola tocca l’asse nel vertice)" : ""}.`,
    a => `Il coefficiente di x² è ${neg(a)}, ${a > 0 ? "positivo: la parabola si apre <b>verso l’alto</b>" : "negativo: la parabola si apre <b>verso il basso</b>"}.`,
  ],
  pm_q: [
    P => `Con ${P} m di rete si vuole recintare un terreno rettangolare con l’area più grande possibile. Qual è l’area massima, in m²?`,
    P => `Con ${P} m di rete si vuole recintare un terreno rettangolare accanto a un muro (il muro fa da quarto lato). Qual è l’area massima, in m²?`,
    p => `In quanti punti la parabola <b>y = ${p}</b> incontra l’asse x?`,
    p => `Qual è il vertice della parabola <b>y = ${p}</b>?`,
  ],
  pm_o: ["In due punti", "In uno (il vertice)", "In nessuno"],
  pm_s: [
    (P, h, L, A) => `Se un lato misura x, l’altro misura ${h} − x (due lati consecutivi sono metà della rete). Area: A = x(${h} − x) = −x² + ${h}x, una parabola che si apre verso il basso: il vertice è il massimo. x<sub>V</sub> = −b/(2a) = −${h}/(2 · (−1)) = ${L}. I lati misurano ${L} m e ${h} − ${L} = ${L} m (è un quadrato!) e l’area è ${L} · ${L} = <b>${A} m²</b>.`,
    (P, L, h, A) => `Se i due lati che partono dal muro misurano x, l’altro misura ${P} − 2x. Area: A = x(${P} − 2x) = −2x² + ${P}x, una parabola che si apre verso il basso. x<sub>V</sub> = −${P}/(2 · (−2)) = ${L}. I lati misurano ${L} m e ${P} − 2 · ${L} = ${h} m; l’area è ${L} · ${h} = <b>${A} m²</b>.`,
    (b, a, c, D, n) => `Δ = b² − 4ac = ${par(b)}² − 4 · ${a} · ${c} = ${D}. ${["Δ &gt; 0, quindi la parabola incontra l’asse x in <b>due punti</b>.", "Δ = 0, quindi la parabola tocca l’asse x in <b>un punto</b>, il vertice.", "Δ &lt; 0, quindi la parabola <b>non incontra</b> l’asse x."][n]}`,
    (f, h, q, a) => `In y = a(x − x<sub>V</sub>)² + y<sub>V</sub> il vertice è (x<sub>V</sub>; y<sub>V</sub>). Qui ${f === "x" ? "al posto della parentesi c’è solo x" : `la parentesi è (${f})`}, che vale 0 per x = ${h}: il vertice è (<b>${h}</b>; <b>${q}</b>). ${a > 0 ? "a &gt; 0, quindi è un minimo." : "a &lt; 0, quindi è un massimo."}`,
  ],
  rc_q: [
    (m, P) => `Scrivi, nella forma y = mx + q, l’equazione della retta con coefficiente angolare ${m} che passa per il punto P${pt(P)}.`,
    (e, P) => `Scrivi, nella forma y = mx + q, l’equazione della retta parallela a y = ${e} che passa per il punto P${pt(P)}.`,
    (r, q, T) => `Un idraulico chiede una quota fissa per la chiamata e ${r} € per ogni ora di lavoro. Per ${qty(q, "ora")} ha chiesto ${T} €. Quanto costa la chiamata?`,
    (r, q, T) => `Un’officina per biciclette chiede una quota fissa per il controllo della bici e ${r} € per ogni pezzo cambiato. Per ${qty(q, "pezzo")} ha chiesto ${T} €. Quanto costa il controllo?`,
  ],
  rc_hint: "Scrivi solo quello che viene dopo «y =», per esempio: −3x + 11",
  rc_par: m => `Le rette parallele hanno lo stesso coefficiente angolare: m = ${m}. `,
  rc_s: (y0, m, xx, mx, res, m2, x0, n, y02) => `Retta per un punto, y − y<sub>0</sub> = m(x − x<sub>0</sub>): y − ${par(y0)} = ${m === "1" ? "" : m === "−1" ? "−" : m}(${xx}), cioè y = ${mx} ${y0.startsWith("−") ? "− " + y0.slice(1) : "+ " + y0}, quindi y = <b>${res}</b>. Controllo: per x = ${x0} ${!n && (m2 === "1" || m2 === "−1") ? `otteniamo y = ${y02}` : `otteniamo y = ${m2 === "1" ? "" : m2 === "−1" ? "−" : m2 + " · "}${m2 === "1" ? x0 : par(x0)}${n ? (n < 0 ? " − " : " + ") + Math.abs(n) : ""} = ${y02}`}, che è la y del punto ✓.`,
  rc_s2: (r, q, T, rq, F) => `È una funzione lineare: il coefficiente angolare è ${r} (€ per unità) e la retta passa per il punto (${q}; ${T}). Quindi y − ${T} = ${r}(x − ${q}), cioè y = ${r}x − ${rq} + ${T} = ${r}x + ${F}. La quota fissa (x = 0) è <b>${F} €</b>.`,
  fe_q: [
    "Osserva il grafico della funzione. Qual è il suo dominio?",
    "Osserva il grafico della funzione. Qual è il suo insieme immagine?",
    up => `Osserva il grafico della funzione. In quale intervallo la funzione è ${up ? "decrescente" : "crescente"}?`,
    up => `Osserva il grafico della funzione. Qual è il ${up ? "minimo" : "massimo"} assoluto (il valore di y)?`,
  ],
  fe_s: [
    (a, b, ok) => `Il dominio è formato dai valori di x per cui c’è il grafico: da ${a} a ${b}, estremi compresi (i pallini sono pieni): <b>${ok}</b>. Attenzione: il dominio si legge sull’asse x, non sull’asse y.`,
    (a, b, ok) => `L’insieme immagine è formato dai valori di y che la funzione assume: dal più basso, ${a}, al più alto, ${b}: <b>${ok}</b>. Si legge sull’asse y.`,
    (up, a, b, ok) => `Leggiamo da sinistra a destra: il grafico ${up ? "scende" : "sale"} da x = ${a} a x = ${b}, quindi la funzione è ${up ? "decrescente" : "crescente"} in <b>${ok}</b>. Gli intervalli si danno con i valori di x, non di y.`,
    (up, v, at, rel, xr, dif) => `Il ${up ? "minimo" : "massimo"} assoluto è il valore di y ${up ? "più basso" : "più alto"} di tutto il grafico: y = <b>${v}</b> (per x = ${at.split(" e ").join(" e x = ")}).${dif ? ` Attenzione: il ${up ? "minimo" : "massimo"} relativo, per x = ${xr}, vale ${rel}, ma non è il valore ${up ? "più basso" : "più alto"}: quello assoluto sta a un estremo del grafico.` : ""}`,
  ],
  ip_q: [
    (a, b, c) => `${a} rubinetti uguali riempiono un serbatoio in ${qty(b, "ora")}. Quante ore impiegano ${c} rubinetti?`,
    (a, b, c) => `Un treno che va a ${a} km/h impiega ${qty(b, "ora")} per un percorso. Quante ore impiega a ${c} km/h?`,
    (a, b, c) => `Un pacchetto di adesivi si divide in parti uguali: con ${a} amici, ognuno riceve ${qty(b, "adesivo")}. Quanti adesivi riceve ognuno se gli amici sono ${c}?`,
  ],
  ip_s: [
    (a, b, k, c, r) => `Rubinetti e ore sono grandezze inversamente proporzionali (con il doppio dei rubinetti serve la metà del tempo): il prodotto è costante, k = ${a} · ${b} = ${k}. Con ${c} rubinetti: t = ${k} : ${c} = <b>${qty(r, "ora")}</b>.`,
    (a, b, k, c, r) => `Velocità e tempo sono grandezze inversamente proporzionali: k = ${a} · ${b} = ${k} km (la distanza). A ${c} km/h: t = ${k} : ${c} = <b>${qty(r, "ora")}</b>.`,
    (a, b, k, c, r) => `Il numero di amici e gli adesivi per ciascuno sono grandezze inversamente proporzionali: k = ${a} · ${b} = ${k} adesivi in tutto. Con ${c} amici: ${k} : ${c} = <b>${qty(r, "adesivo")}</b> per ciascuno.`,
  ],
  iq_q: k => `In quali quadranti si trovano i rami della funzione <b>y = ${k}/x</b>, e com’è la funzione in ogni ramo?`,
  iq_o: ["1º e 3º, decrescente in ogni ramo", "2º e 4º, crescente in ogni ramo", "1º e 3º, crescente in ogni ramo", "2º e 4º, decrescente in ogni ramo"],
  iq_s: [
    k => `k = ${k} &gt; 0: x e y hanno lo stesso segno, quindi i rami si trovano nel <b>1º e nel 3º</b> quadrante. In ogni ramo, quando x aumenta, y diminuisce: la funzione è <b>decrescente</b>.`,
    k => `k = ${k} &lt; 0: x e y hanno segni opposti, quindi i rami si trovano nel <b>2º e nel 4º</b> quadrante. In ogni ramo, quando x aumenta, aumenta anche y: la funzione è <b>crescente</b>.`,
  ],
  iv_q: P => `Il grafico di una funzione di proporzionalità inversa y = k/x passa per il punto ${pt(P)}. Quanto vale k?`,
  iv_s: (x, y, k) => `k = x · y = ${x} · ${par(y)} = <b>${k}</b>.`,
  iv2_q: (k, x) => `Data la funzione y = ${k}/x, calcola l’immagine di x = ${x}.`,
  iv2_s: (k, x, v) => `y = ${fin(`${k}/${par(x)}`, v)}.`,

  // ── Unità 8: geometria piana ──
  // [domanda, indice della risposta in lg_n, perché]
  lg_n: () => ["L’asse di un segmento", "La bisettrice di un angolo", "Una circonferenza", "Due rette parallele", "La parallela equidistante"],
  lg: (r, d) => [
    ["Quale figura formano i punti del piano che hanno la stessa distanza da due punti A e B?", 0, "Ogni punto dell’<b>asse</b> del segmento AB (la perpendicolare ad AB nel suo punto medio) ha la stessa distanza da A e da B, e non ce ne sono altri."],
    ["Quale figura formano i punti interni a un angolo che hanno la stessa distanza dai due lati?", 1, "I punti equidistanti dai due lati formano la <b>bisettrice</b>, la semiretta che divide l’angolo in due parti uguali."],
    [`Quale figura formano i punti del piano che hanno la distanza di ${r} cm da un punto O?`, 2, `Tutti i punti che distano ${r} cm da O formano la <b>circonferenza</b> di centro O e raggio ${r} cm (la linea, non il cerchio).`],
    [`Quale figura formano i punti del piano che hanno la distanza di ${d} cm da una retta?`, 3, `Alla distanza di ${d} cm dalla retta ci sono punti da tutte e due le parti: formano <b>due rette parallele</b> alla retta data, una per parte.`],
    ["Quale figura formano i punti del piano che hanno la stessa distanza da due rette parallele?", 4, "I punti equidistanti da due parallele formano un’altra parallela, proprio a metà: la <b>parallela equidistante</b>."],
    ["Quale linea formano i centri di tutte le circonferenze che passano per due punti A e B?", 0, "Il centro ha la stessa distanza (il raggio) da A e da B, quindi si trova sull’<b>asse</b> del segmento AB."],
  ],
  lga: (r, d) => [
    ["Un bagnino vuole stare alla stessa distanza da due boe A e B. Su quale linea deve stare?", 0, "Deve avere la stessa distanza da A e da B: deve stare sull’<b>asse</b> del segmento AB."],
    ["Una barca vuole attraversare una baia a forma di angolo restando sempre alla stessa distanza dalle due coste. Quale linea segue?", 1, "I punti equidistanti dai due lati di un angolo stanno sulla sua <b>bisettrice</b>."],
    [`Una capra è legata a un palo con una corda di ${r} m. Quale linea segna il bordo della zona che può raggiungere?`, 2, `I punti più lontani che può raggiungere distano ${r} m dal palo: formano una <b>circonferenza</b> di raggio ${r} m.`],
    ["In mezzo a una strada dritta si disegna una linea che ha sempre la stessa distanza dai due bordi. Che cos’è questa linea?", 4, "I bordi sono due rette parallele, e la linea che ha la stessa distanza da tutte e due è la <b>parallela equidistante</b>."],
    [`Si vogliono piantare degli alberi a ${d} m da un binario dritto. Dove possono stare?`, 3, `A ${d} m dal binario, da una parte o dall’altra: su <b>due rette parallele</b> al binario.`],
  ],
  lgp_n: ["Il circocentro", "L’incentro", "Il baricentro", "L’ortocentro"],
  lgp: [
    ["Quale punto di un triangolo ha la stessa distanza dai tre vertici?", 0, "Sta sugli assi dei tre lati, quindi è equidistante dai tre vertici: è il <b>circocentro</b>."],
    ["Quale punto di un triangolo ha la stessa distanza dai tre lati?", 1, "Sta sulle tre bisettrici, quindi è equidistante dai tre lati: è l’<b>incentro</b>."],
    ["In quale punto si incontrano le mediane di un triangolo (da ogni vertice al punto medio del lato opposto)?", 2, "Le mediane si incontrano nel <b>baricentro</b>, il centro di gravità del triangolo."],
    ["In quale punto si incontrano le altezze di un triangolo?", 3, "Le altezze si incontrano nell’<b>ortocentro</b>."],
    ["Qual è il centro della circonferenza che passa per i tre vertici di un triangolo?", 0, "Questo centro ha la stessa distanza dai tre vertici: è il <b>circocentro</b>, dove si incontrano gli assi dei lati."],
    ["Qual è il centro della circonferenza inscritta in un triangolo (quella che tocca i suoi tre lati)?", 1, "Questo centro ha la stessa distanza dai tre lati: è l’<b>incentro</b>, dove si incontrano le bisettrici."],
  ],
  in_q: [
    c => `In una circonferenza, un angolo al centro misura ${c}°. Quanto misura un angolo alla circonferenza che insiste sullo stesso arco?`,
    i => `In una circonferenza, un angolo alla circonferenza misura ${i}°. Quanto misura l’angolo al centro che insiste sullo stesso arco?`,
    a => `AB è un diametro di una circonferenza e C è un altro punto della circonferenza. Se l’angolo CAB misura ${a}°, quanto misura l’angolo CBA?`,
    a => `Un quadrilatero è inscritto in una circonferenza. Uno dei suoi angoli misura ${a}°. Quanto misura l’angolo opposto?`,
  ],
  in_s: [
    (c, r) => `L’angolo alla circonferenza è la metà dell’angolo al centro: ${c}° : 2 = <b>${r}°</b>.`,
    (i, r) => `L’angolo al centro è il doppio dell’angolo alla circonferenza: 2 · ${i}° = <b>${r}°</b>.`,
    (a, r) => `L’angolo in C insiste su una semicirconferenza, quindi misura 90°. La somma degli angoli del triangolo è 180°: CBA = 180° − 90° − ${a}° = <b>${r}°</b>.`,
    (a, r) => `Gli angoli opposti di un quadrilatero inscritto in una circonferenza sono supplementari, cioè la loro somma è 180°: 180° − ${a}° = <b>${r}°</b>.`,
  ],
  af_q: [
    L => `Un esagono regolare ha il lato di ${L} cm. Calcola il suo apotema e la sua area (con una cifra decimale).`,
    (b, h) => `Una finestra ha la forma di un rettangolo largo ${b} dm e alto ${h} dm, con sopra un semicerchio (il suo diametro è il lato in alto). Qual è la sua area, in dm²? (Una cifra decimale.)`,
  ],
  af_f: ["Apotema (cm)", "Area (cm²)"],
  af_s: [
    (L, m, L2, m2, a2, a, P, A) => `Nell’esagono regolare il raggio è uguale al lato, ${L} cm. L’apotema è un cateto del triangolo rettangolo che ha per ipotenusa il raggio (${L}) e per altro cateto metà del lato (${m}): a = √(${L}² − ${m}²) = √(${L2} − ${m2}) = √${a2} ≈ <b>${a} cm</b>. Perimetro: 6 · ${L} = ${P} cm. Area: P · a / 2 ≈ ${P} · ${a} / 2 ≈ <b>${A} cm²</b>.`,
    (b, h, bh, r, s, A) => `Rettangolo: ${b} · ${h} = ${bh} dm². Semicerchio: il diametro è la larghezza, ${b} dm, quindi il raggio è ${r} dm: π · ${r}² / 2 ≈ ${s} dm². In tutto: ${bh} + ${s} ≈ <b>${A} dm²</b>.`,
  ],
  tp_q: [
    (c, b, x) => `Una rampa dritta lunga ${c} m sale di ${b} m. Quanto misura in orizzontale? A quale altezza si trova un punto della rampa che dista ${x} m dall’inizio, misurati in orizzontale?`,
    (c, b, x) => `Un cavo teso di ${c} m va dalla cima di un palo alto ${b} m fino a terra. A quale distanza dalla base del palo è fissato il cavo? A quale altezza passa il cavo a ${x} m dal punto in cui è fissato, andando verso il palo?`,
  ],
  tp_f: ["In orizzontale (m)", "Altezza (m)"],
  tp_s: (c, b, d, a, x, h) => `Teorema di Pitagora: in orizzontale misura √(${c}² − ${b}²) = √${d} = <b>${a} m</b>. Teorema di Talete: il triangolo piccolo (orizzontale ${x}, altezza h) e quello grande (orizzontale ${a}, altezza ${b}) hanno un angolo in comune e le altezze parallele, quindi h/${x} = ${b}/${a} e h = ${b} · ${x} / ${a} = <b>${h} m</b>.`,

  // ── Unità 9: isometrie ──
  // m9.mov.traslacion (anche in 3ª media)
  tr_q: (P, v) => `Trasla il punto P${pt(P)} secondo il vettore ${pt(v)}. Quali sono le coordinate del punto di arrivo P′?`,
  tr_s: (P, v, r, x, y, u, w) => `Sommiamo le coordinate del punto e quelle del vettore: P′ = (${x} + ${par(u)}; ${y} + ${par(w)}) = <b>${pt(r)}</b>.`,
  tr2_q: (P, Q) => `Una traslazione porta il punto P${pt(P)} in P′${pt(Q)}. Quali sono le componenti (v₁; v₂) del vettore?`,
  tr2_s: (v, x, y, x2, y2) => `Coordinate di arrivo meno quelle di partenza: (${x2} − ${par(x)}; ${y2} − ${par(y)}) = <b>${pt(v)}</b>.`,
  ve_q: (A, B) => `Trova le componenti e il modulo del vettore che va da A${pt(A)} a B${pt(B)}.`,
  ve_f: "Modulo",
  ve_s: (bx, ax, by, ay, v, v1, v2, s, m) => `Componenti: coordinate di arrivo meno quelle di partenza, (${bx} − ${ax}; ${by} − ${ay}) = <b>${pt(v)}</b>. Modulo (teorema di Pitagora): √(${v1}² + ${v2}²) = √${s} = <b>${m}</b>.`,
  ve2_q: (u, v) => `Si esegue la traslazione di vettore u = ${pt(u)} e poi quella di vettore v = ${pt(v)}. Qual è il vettore della traslazione che equivale alle due?`,
  ve2_s: (u1, v1, u2, v2, r) => `Traslare secondo u e poi secondo v equivale a traslare secondo la somma u + v = (${u1} + ${v1}; ${u2} + ${v2}) = <b>${pt(r)}</b>.`,
  // m9.mov.giro (anche in 3ª media)
  gi_q: (P, g) => `Il punto P${pt(P)} viene ruotato di ${Math.abs(g)}°${g === 180 ? "" : g < 0 ? " in senso orario" : " in senso antiorario"} intorno all’origine. Quali sono le coordinate di P′?`,
  gi_s: (g, r, x, y) => {
    const sub = g === 90 ? `(${m(y)}; ${x})` : g === 180 ? `(${m(x)}; ${m(y)})` : `(${y}; ${m(x)})`, R = pt(r);
    return `${g === 90 ? "Rotazione di 90° in senso antiorario: (x; y) → (−y; x)" : g === 180 ? "Rotazione di 180°: (x; y) → (−x; −y)" : "Rotazione di 90° in senso orario (o di 270° in senso antiorario): (x; y) → (y; −x)"}. Con x = ${x} e y = ${y}: P′ = ${sub === R ? "" : sub + " = "}<b>${R}</b>.`;
  },
  // m9.mov.simetria (anche in 3ª media)
  si_q: (P, t) => `Trova il simmetrico del punto P${pt(P)} ${t}.`,
  si_t: ["rispetto all’asse x", "rispetto all’asse y", "rispetto all’origine"],
  si_s: [
    r => `Rispetto all’asse x, cambia segno l’ordinata (la y): P′ = <b>${pt(r)}</b>.`,
    r => `Rispetto all’asse y, cambia segno l’ascissa (la x): P′ = <b>${pt(r)}</b>.`,
    r => `Rispetto all’origine, cambiano segno tutte e due le coordinate: P′ = <b>${pt(r)}</b>.`,
  ],
  s2_q: [
    P => `Trova il simmetrico del punto P${pt(P)} rispetto alla retta y = x.`,
    (P, O) => `Trova il simmetrico del punto P${pt(P)} rispetto al punto O${pt(O)}.`,
  ],
  s2_s: [
    r => `La simmetria rispetto alla retta y = x scambia le coordinate: P′ = <b>${pt(r)}</b>.`,
    (O, a, x, b, y, r, a2, b2) => `O${pt(O)} è il punto medio tra P e P′, quindi P′ = (2 · ${a} − ${x}; 2 · ${b} − ${y}) = (${a2} − ${x}; ${b2} − ${y}) = <b>${pt(r)}</b>.`,
  ],
  or_fig: [["un triangolo equilatero", 3], ["un quadrato", 4], ["un pentagono regolare", 5], ["un esagono regolare", 6], ["un ottagono regolare", 8], ["un decagono regolare", 10], ["un dodecagono regolare", 12], ["un rettangolo (che non è un quadrato)", 2], ["un rombo (che non è un quadrato)", 2], ["una stella regolare a cinque punte", 5], ["una stella regolare a sei punte", 6], ["un ennagono regolare (9 lati)", 9]],
  or_q: f => `Qual è l’ordine di rotazione di ${f}? E qual è il più piccolo angolo di rotazione che lascia uguale la figura?`,
  or_f: ["Ordine", "Angolo (°)"],
  or_s: (f, n, a) => `In un giro completo intorno al suo centro, ${f} coincide con sé ${/^una /.test(f) ? "stessa" : "stesso"} ${n} volte: il suo ordine di rotazione è <b>${n}</b>, e l’angolo più piccolo è 360° : ${n} = <b>${a}°</b>.`,
  oc_q: (a, b, same) => `Si esegue una rotazione di ${a}° in senso antiorario e poi un’altra di ${b}° in senso ${same ? "antiorario" : "orario"}, con lo stesso centro. Di quanti gradi è la rotazione che equivale alle due?${same && a + b > 360 ? " (Scrivi un angolo minore di 360°.)" : ""}`,
  oc_s: (a, b, same, t) => same ? `Due rotazioni con lo stesso centro equivalgono a una rotazione che ha per angolo la somma degli angoli: ${a + b > 360 ? `${a}° + ${b}° = ${a + b}°, cioè un giro completo più ${a + b - 360}°: <b>${a + b - 360}°</b>` : `${a}° + ${b}° = <b>${a + b}°</b>`}.` : `La seconda rotazione ha il verso contrario, quindi sottraiamo: ${a}° − ${b}° = ${neg(t)}°. Le due equivalgono a una rotazione di <b>${Math.abs(t)}°</b> in senso ${t > 0 ? "antiorario" : "orario"}.`,
  mo_n: ["", "", "", "triangolo equilatero", "quadrato", "pentagono regolare", "esagono regolare", "ettagono regolare", "ottagono regolare", "ennagono regolare", "decagono regolare", "undecagono regolare", "dodecagono regolare"],
  mo_o: ["Sì", "No"],
  mo_q: [
    (n, f) => `Si può ricoprire il piano, senza spazi vuoti né sovrapposizioni, usando solo ${pl(f)} uguali (${n} lati)?`,
    f => `Nella tassellazione regolare di ${pl(f)}, quanti ${pl(f)} si incontrano in ogni vertice?`,
    g => `In un vertice di una tassellazione si incontrano questi poligoni regolari: ${and(g.split(", "))}. Quanti lati ha il poligono regolare che completa il vertice?`,
  ],
  mo_s: [
    (n, a, ok, k, e1, e2) => `Angolo interno: (${n} − 2) · 180° / ${n} ${e1} ${a}°. Per ricoprire il piano, in ogni vertice la somma degli angoli deve essere 360°: 360° : ${a}° ${e2} ${k}${ok ? `, un numero intero: <b>sì</b> (in ogni vertice se ne incontrano ${k}).` : `, che non è un numero intero: <b>no</b>.`}`,
    (n, a, k) => `Ogni angolo interno misura ${a}°, e in un vertice la somma deve essere 360°: 360° : ${a}° = <b>${k}</b>.`,
    (s, sum, f, name, m) => `Angoli: ${s} = ${sum}°. Mancano 360° − ${sum}° = ${f}°, che è l’angolo interno ${il(name, { p: "di" })}: <b>${qty(m, "lato")}</b>.`,
  ],

  // ── Unità 10: geometria dello spazio ──
  ge_q: [
    (a, b) => `Due città hanno longitudine ${a} e ${b}. Quante ore di differenza di ora solare ci sono tra le due città?`,
    (a, b) => `Due luoghi si trovano sullo stesso meridiano, alle latitudini ${a} e ${b}. Qual è, all’incirca, la loro distanza in km? (Usa 1° ≈ 111 km.)`,
    c => `Un luogo ha le coordinate ${c}. In quali emisferi si trova?`,
    (h0, L) => `Quando a Greenwich ${IT.time(h0, 0, "è")} (ora solare), che ora solare è in un luogo di longitudine ${L}? (Scrivi l’ora, da 0 a 23.)`,
  ],
  ge_h: [
    (d, nm) => `Uno dei due luoghi si trova ${nm ? "sull’equatore" : "sul meridiano di Greenwich"}: la differenza è ${d}°. `,
    (a, b, nm) => `Si trovano da parti opposte ${nm ? "dell’equatore" : "del meridiano di Greenwich"}, quindi sommiamo: ${a}° + ${b}° = ${a + b}°. `,
    (a, b, nm) => `Si trovano dalla stessa parte ${nm ? "dell’equatore" : "del meridiano di Greenwich"}, quindi sottraiamo: ${a}° − ${b}° = ${a - b}°. `,
  ],
  ge_o: ["Nord e ovest", "Nord ed est", "Sud e ovest", "Sud ed est"],
  // l’ora si può scrivere anche 17:00, 17.00, ore 17, 17 h
  ge_ans: h => {
    const base = [String(h), ...(h < 10 ? ["0" + h] : [])], out = base.flatMap(y => [y, `${y}:00`, `${y}.00`, `${y},00`, `${y} h`, `${y} ore`, `ore ${y}`, `ore ${y}:00`, `ore ${y}.00`, `${il(y, { g: "f", pl: h !== 1 })}`, `${il(y + ":00", { g: "f", pl: h !== 1 })}`]);
    if (h === 0) out.push("24", "24:00", "mezzanotte"); if (h === 12) out.push("mezzogiorno");
    return { kind: "text", ans: [IT.time(h, 0).replace(/^(?:le |l’)/, ""), ...out].filter((x, i, l) => l.indexOf(x) === i) };
  },
  ge_s: [
    (d, h) => `La Terra ruota di 360° in 24 ore, cioè di 15° ogni ora. ${d}° : 15° = ${h}: la differenza è di <b>${qty(h, "ora")}</b>.`,
    (d, k) => `Differenza di latitudine: ${d}°. Distanza ≈ ${d} · 111 = <b>${k} km</b>.`,
    ok => `La latitudine dice se un luogo è a nord (N) o a sud (S) dell’equatore; la longitudine, se è a est (E) o a ovest (O) del meridiano di Greenwich: <b>${ok.toLowerCase()}</b>.`,
    (L, n, e, h0, h) => { const t = h0 + (e ? n : -n), ora = x => IT.time(x, 0, "è").replace(/(\d+:\d+)/, "<b>$1</b>");
      return `${L}° : 15° = ${n}, quindi il luogo è ${n === 1 ? "1 fuso orario" : `${n} fusi orari`} ${e ? "a est" : "a ovest"} di Greenwich. ${e ? "Andando verso est l’ora solare aumenta" : "Andando verso ovest l’ora solare diminuisce"}: ${h0} ${e ? "+" : "−"} ${n} = ${neg(t)}${t === h ? "" : `, cioè ${IT.time(h, 0)} del giorno ${t > 23 ? "successivo" : "precedente"}`}. ${cap(ora(h))}.`; },
  ],
  ph_sol: [
    [[[4, 3]], 3, "un tetraedro"], [[[6, 4]], 3, "un cubo"], [[[8, 3]], 4, "un ottaedro"], [[[12, 5]], 3, "un dodecaedro"], [[[20, 3]], 5, "un icosaedro"],
    [[[12, 5], [20, 6]], 3, "l’icosaedro troncato, la forma di un pallone da calcio"], [[[8, 3], [6, 4]], 4, "un cubottaedro"], [[[2, 6], [6, 4]], 3, "un prisma esagonale"],
    [[[2, 5], [5, 4]], 3, "un prisma pentagonale"], [[[8, 6], [6, 4]], 3, "un ottaedro troncato"],
  ],
  ph_c: (c, n) => `${c} facce ${["", "", "", "triangolari", "quadrate", "pentagonali", "esagonali"][n]}`,
  ph_and: l => and(l),
  pe_n: ["un tetraedro", "un ottaedro", "un dodecaedro", "un icosaedro"],
  ph_q: (f, k) => `Un poliedro ha ${f}, e in ogni vertice si incontrano ${k} facce. Quanti spigoli e quanti vertici ha?`,
  ph_f: ["Spigoli", "Vertici"],
  ph_s: (l, L, A, k, V, C, name) => `Lati di tutte le facce: ${l} = ${L}. Ogni spigolo è in comune tra 2 facce: S = ${L} : 2 = <b>${A}</b>. Ogni vertice è in comune tra ${k} facce: V = ${L} : ${k} = <b>${V}</b>. Controllo con la formula di Eulero: F + V = ${C} + ${V} = ${C + V} e S + 2 = ${A} + 2 = ${A + 2} ✓. (È ${name}.)`,
  ph_pr: n => `un prisma con la base di ${n} lati`,
  ph_py: n => `una piramide con la base di ${n} lati`,
  pe_q: [
    (C, V, A) => `Un poliedro convesso ha ${V} vertici e ${A} spigoli. Quante facce ha?`,
    (C, V, A) => `Un poliedro convesso ha ${C} facce e ${A} spigoli. Quanti vertici ha?`,
    (C, V, A) => `Un poliedro convesso ha ${C} facce e ${V} vertici. Quanti spigoli ha?`,
  ],
  pe_s: [
    (C, V, A, n) => `Formula di Eulero: F + V = S + 2 → F + ${V} = ${A} + 2 → F = ${A + 2} − ${V} = <b>${C} facce</b>. (Può essere ${n}.)`,
    (C, V, A, n) => `Formula di Eulero: F + V = S + 2 → ${C} + V = ${A} + 2 → V = ${A + 2} − ${C} = <b>${V} vertici</b>. (Può essere ${n}.)`,
    (C, V, A, n) => `Formula di Eulero: F + V = S + 2 → ${C} + ${V} = S + 2 → S = ${C + V} − 2 = <b>${A} spigoli</b>. (Può essere ${n}.)`,
  ],
  pa_n: ["tetraedro", "ottaedro", "icosaedro"],
  pa_q3: (n, L) => `Qual è l’area totale di ${IT.un(n)} regolare con lo spigolo di ${L} cm? (Una cifra decimale.)`,
  pa_s3: (L, m, h, a1, n, A) => `Ogni faccia è un triangolo equilatero con il lato di ${L} cm. La sua altezza, con il teorema di Pitagora: √(${L}² − ${m}²) ≈ ${h} cm. Area di una faccia: ${L} · ${h} / 2 ≈ ${a1} cm². Le facce sono ${n}: ${n} · ${a1} ≈ <b>${A} cm²</b>.`,
  cp_q: [
    (L, h) => `Una piramide a base quadrata ha il lato di base di ${L} cm e l’altezza di ${h} cm. Calcola l’apotema della piramide (l’altezza di ogni faccia laterale) e l’area totale.`,
    (L, h) => `Una piramide a base quadrata ha il lato di base di ${L} cm e l’altezza di ${h} cm. La tagliamo a metà altezza con un piano parallelo alla base. Qual è il volume del tronco di piramide che resta in basso, in cm³?`,
    (r, h) => `Un cono ha il raggio di ${r} cm e l’altezza di ${h} cm. Calcola il suo apotema (la generatrice) e la sua area laterale (con una cifra decimale).`,
    (r, g) => `Un cono ha il raggio di ${r} cm e l’apotema (la generatrice) di ${g} cm. Quanti gradi misura il settore circolare del suo sviluppo?`,
  ],
  cp_f: ["Apotema (cm)", "Area totale (cm²)", "Apotema (cm)", "Area laterale (cm²)"],
  cp_s: [
    (h, k, s, a, P, AL, AB, AT) => `L’apotema è l’ipotenusa di un triangolo rettangolo che ha per cateti l’altezza (${h}) e metà del lato di base (${k}): a′ = √(${h}² + ${k}²) = √${s} = <b>${a} cm</b>. Area laterale: perimetro di base · a′ / 2 = ${P} · ${a} / 2 = ${AL} cm². Area di base: ${AB} cm². Area totale: ${AL} + ${AB} = <b>${AT} cm²</b>.`,
    (L, h, Vg, l, hh, Vp, Vt) => `Il tronco è la piramide grande meno quella piccola. Le due piramidi sono simili: quella piccola ha la metà dell’altezza e la metà del lato. Grande: ${L}² · ${h} / 3 = ${Vg} cm³. Piccola: ${l}² · ${hh} / 3 = ${Vp} cm³. Tronco: ${Vg} − ${Vp} = <b>${Vt} cm³</b>.`,
    (h, r, s, g, rg, AL) => `Apotema (teorema di Pitagora, con l’altezza e il raggio): a = √(${h}² + ${r}²) = √${s} = <b>${g} cm</b>. Area laterale: π · r · a = π · ${r} · ${g} = ${rg}π ≈ <b>${AL} cm²</b>.`,
    (r, g, r2, g2, f, a) => `L’arco del settore è lungo quanto la circonferenza di base: 2π · ${r} = ${r2}π. La circonferenza completa di raggio ${g} misura ${g2}π. Il settore è ${r2}π : ${g2}π = ${f} del giro: 360° · ${f} = <b>${a}°</b>.`,
  ],

  // ── Unità 11: statistica ──
  ds_q: d => `Calcola la media, la varianza e la deviazione standard dei dati: ${pt(d)}. (Varianza e deviazione standard con due cifre decimali.)`,
  ds_f: ["Media", "Varianza", "Deviazione standard"],
  ds_s: (m, sq, n, v, s, sum, tot, sqs, ssq, exact) => `Media = (${sum}) / ${n} = ${tot} / ${n} = <b>${m}</b>. Quadrati degli scarti dalla media: ${sq}; la somma è ${ssq}. Varianza = ${ssq} / ${n} ${exact ? "=" : "≈"} <b>${v}</b>. Deviazione standard = √(${ssq} / ${n}) ${window.WA.H.eq(Math.sqrt(ssq / n), 2)} <b>${s}</b>.`,
  cv_q: (d, s) => `I dati ${pt(d)} hanno una deviazione standard di ${s}. Calcola il coefficiente di variazione, in percentuale. (Una cifra decimale.)`,
  cv_s: (s, m, cv) => `La media è ${m}. CV = (deviazione standard / media) · 100 = (${s} / ${m}) · 100 ≈ <b>${cv}%</b>.`,
  dt2_q: t => `Calcola la media, la varianza e la deviazione standard dei dati di questa tabella con la formula abbreviata (due cifre decimali):${t}`,
  dt2_s: (xf, sx, N, m, x2f, sx2, a, b, v, s) => `N = ${N}. Media: x̄ = (${xf}) / ${N} = ${sx} / ${N} = <b>${m}</b>. Formula abbreviata: varianza = Σx<sub>i</sub>²f<sub>i</sub> / N − x̄². Σx<sub>i</sub>²f<sub>i</sub> = ${x2f} = ${sx2}; ${sx2} / ${N} ${window.WA.H.eq(sx2 / N, 4)} ${a} e x̄² = ${b}: varianza ${window.WA.H.eq(sx2 / N - (sx / N) ** 2, 2)} <b>${v}</b>. Deviazione standard ${window.WA.H.eq(Math.sqrt(sx2 / N - (sx / N) ** 2), 2)} <b>${s}</b>.`,
  ft_table: (vals, fs) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:8px 0"><tr><th ${B}>x<sub>i</sub></th>${vals.map(v => `<td ${B}>${v}</td>`).join("")}</tr><tr><th ${B}>f<sub>i</sub></th>${fs.map(f => `<td ${B}>${f}</td>`).join("")}</tr></table>`;
  },
  ag_table: (cls, fs) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:8px 0"><tr><th ${B}>Classe</th>${cls.map(c => `<td ${B}>${c}</td>`).join("")}</tr><tr><th ${B}>f<sub>i</sub></th>${fs.map(f => `<td ${B}>${f}</td>`).join("")}</tr></table>`;
  },
  ag_q: [
    t => `Calcola la media di questi dati raggruppati in classi (con due cifre decimali):${t}`,
    t => `Qual è la classe modale di questi dati raggruppati in classi?${t}`,
    t => `Qual è la classe mediana di questi dati raggruppati in classi?${t}`,
    t => `Qual è la mediana dei dati di questa tabella?${t}`,
  ],
  ag_s: [
    (mk, xf, sx, N, m, e) => `Ogni classe è rappresentata dal suo valore centrale (il punto medio): ${pt(mk)}. Σx<sub>i</sub>f<sub>i</sub> = ${xf} = ${sx}, e N = ${N}. Media: ${sx} / ${N} ${e} <b>${m}</b>.`,
    (c, f) => `La classe modale è quella con la frequenza più alta: <b>${c}</b>, con ${f} dati.`,
    (N, h, acc, c) => `La metà di ${N} è ${h}. Frequenze cumulate: ${pt(acc)}. La prima che raggiunge ${h} è quella di <b>${c}</b>: è la classe mediana.`,
    (N, h, acc, ent, pos, me) => `N = ${N}; la metà è ${h}. Frequenze cumulate: ${pt(acc)}. ${ent ? `${h} è un numero intero, quindi la mediana è la media tra ${posto(pos)} e ${posto(pos + 1)} dato` : `Il dato centrale è ${posto(Math.ceil(pos))}`}: Me = <b>${me}</b>.`,
  ],
  mu_ctx: [
    ["Un istituto superiore ha", ["Liceo", "Tecnico", "Professionale"], "studenti"],
    ["Una società sportiva ha", ["Bambini", "Ragazzi", "Adulti"], "iscritti"],
    ["Un’azienda ha", ["Produzione", "Uffici", "Vendite"], "dipendenti"],
  ],
  mu_q: (g, N, names, n, u) => { const c = names.map(x => GR[x]); return `${g} ${N[0]} ${u} ${c[0]}, ${N[1]} ${c[1]} e ${N[2]} ${c[2]}. Si vuole un campione stratificato proporzionale di ${n} persone. Quante bisogna sceglierne in ogni gruppo?`; },
  mu_s: (sum, T, names, N, ps, m, n) => `Totale: ${sum} = ${T}. Ogni gruppo ha nel campione la stessa proporzione che ha nella popolazione: ${names.map((nm, i) => `${nm}: ${N[i]}/${T} = ${ps[i]} → ${ps[i]} · ${n} = <b>${m[i]}</b>`).join("; ")}. Controllo: ${m.join(" + ")} = ${n}.`,
  sesgo_q: q => `${q} Il campione è distorto?`,
  sesgo_o: ["Sì, è distorto", "No, è un buon campione"],
  sesgo: [
    ["Per sapere quanto piace il cibo della mensa scolastica, si intervistano solo gli studenti che prendono il bis.", 1, "<b>Sì</b>: chi prende il bis è proprio chi apprezza di più il cibo; il campione non rappresenta tutti."],
    ["Per stimare la statura media degli studenti di una scuola superiore, si misurano solo quelli di 1ª.", 1, "<b>Sì</b>: gli studenti di 1ª sono i più giovani e, in media, i più bassi; non rappresentano tutta la scuola."],
    ["Per sapere se la gente usa i mezzi pubblici, si intervistano le persone che escono da un parcheggio di automobili.", 1, "<b>Sì</b>: chi esce da un parcheggio è venuto in auto; chi usa i mezzi pubblici non compare quasi mai."],
    ["Un’influencer chiede nelle sue storie «Ti piace il mio nuovo profumo?» e il 92% risponde di sì.", 1, "<b>Sì</b>: rispondono solo i suoi follower e, tra questi, solo chi ha voglia di votare."],
    ["Per sapere quante ore dormono gli studenti di una scuola superiore, se ne sorteggiano 60 dall’elenco di tutti gli iscritti.", 0, "<b>No</b>: è un campionamento casuale semplice; tutti gli studenti hanno la stessa probabilità di essere scelti."],
    ["Per sapere quale sport preferiscono gli abitanti di un quartiere, si intervistano le persone all’uscita dello stadio dopo una partita di calcio.", 1, "<b>Sì</b>: all’uscita da una partita quasi tutti sono appassionati di calcio."],
    ["Per conoscere l’opinione su un parco, si sceglie una famiglia ogni 20 dall’elenco di tutte le famiglie del quartiere, cominciando da una a caso.", 0, "<b>No</b>: è un campionamento sistematico su un elenco completo; non favorisce nessun gruppo."],
    ["Per stimare quante ore di compiti fanno gli studenti di una scuola superiore, si sceglie metà di una classe di 3ª.", 1, "<b>Sì</b>: una sola classe di un solo anno non rappresenta tutti gli anni della scuola."],
    ["In una scuola superiore il 60% degli studenti è del biennio e il 40% del triennio. Si scelgono a caso 30 studenti del biennio e 20 del triennio.", 0, "<b>No</b>: è un campionamento stratificato proporzionale; ogni gruppo è rappresentato in base alla sua grandezza."],
  ],
  cu_me: "Me",
  cu_q: d => `Calcola i quartili e la mediana dei dati: ${pt(d)}.`,
  cq_pos: (name, frac, n, pos, ip, ent, v) => `${name}: posizione ${n} · ${frac} = ${pos}, ${ent ? `numero intero: è la media tra ${posto(ip)} e ${posto(ip + 1)} dato, <b>${v}</b>` : `numero non intero: è ${posto(ip)} dato, <b>${v}</b>`}.`,
  at_q: d => `Tra i dati ${pt(d)} c’è un valore anomalo? Se c’è, scrivilo; se non c’è, scrivi 0.`,
  at_s: (d, n, steps, q1, q3, ric, k, lo, hi, out) => `Dati in ordine (N = ${n}): ${pt(d)}. ${steps} Scarto interquartile: IQR = Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = ${ric}; 1,5 · ${ric} = ${k}. Limiti: ${q1} − ${k} = ${lo} e ${q3} + ${k} = ${hi}. ${out !== undefined ? `Il valore ${out} è fuori da questi limiti: <b>è anomalo</b>.` : "Nessun dato è fuori da questi limiti: <b>non ci sono valori anomali</b> (risposta: 0)."}`,
  cu_s: (d, n, steps) => `Dati in ordine (N = ${n}): ${pt(d)}. ${steps}`,
  ri_q2: d => `Calcola lo scarto interquartile (IQR = Q<sub>3</sub> − Q<sub>1</sub>) dei dati: ${pt(d)}.`,
  ri_s2: (d, n, steps, q1, q3, r) => `Dati in ordine (N = ${n}): ${pt(d)}. ${steps} Scarto interquartile: IQR = Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = <b>${r}</b>. È la lunghezza della scatola nel box plot.`,

  // ── Unità 12: probabilità ──
  pc_q: [
    s => `Si lanciano due dadi e si sommano i punti. Qual è la probabilità che la somma sia ${s}?`,
    (dado, n) => dado ? `Si lancia un dado ${n} volte. Qual è la probabilità di ottenere almeno un 6?` : `Si lanciano ${n} monete. Qual è la probabilità di ottenere almeno una testa?`,
    j => `Si lanciano tre monete. Qual è la probabilità di ottenere esattamente ${j === 1 ? "una testa" : j === 2 ? "due teste" : "tre teste"}?`,
    (ev, cara) => `Si lanciano un dado e una moneta. Qual è la probabilità di ottenere ${ev} e ${cara ? "testa" : "croce"}?`,
  ],
  pc_ev: [["un 4", 1], ["un 6", 1], ["un numero pari", 3], ["un multiplo di 3", 2], ["un numero maggiore di 4", 2], ["un numero minore di 5", 4], ["un numero dispari", 3], ["un 1 o un 2", 2]],
  pc_s: [
    (s, f, v, cs) => `Ci sono 6 · 6 = 36 casi possibili, tutti con la stessa probabilità. ${f === 1 ? `Solo un caso ha per somma ${s}: ${pt(cs[0])}` : `I casi che hanno per somma ${s} sono ${f}: ${and(cs.map(pt))}`}. P = ${fin(`${f}/36`, v)}.`,
    (dado, n, num, den, v) => dado ? `È più facile l’evento contrario: non ottenere nessun 6. In ogni lancio, la probabilità di non ottenere 6 è 5/6, e i lanci sono indipendenti: (5/6)<sup>${n}</sup> = ${num}/${den}. Quindi P(almeno un 6) = 1 − ${num}/${den} = ${fin(`${den - num}/${den}`, v)}.` : `È più facile l’evento contrario: nessuna testa (tutte croci), (1/2)<sup>${n}</sup> = 1/${den}. Quindi P(almeno una testa) = 1 − 1/${den} = ${fin(`${den - 1}/${den}`, v)}.`,
    (j, c, v) => `Ci sono 2 · 2 · 2 = 8 casi possibili, e ${c === 1 ? "solo uno ha" : `${c} hanno`} esattamente ${j === 1 ? "una testa" : j === 2 ? "due teste" : "tre teste"}: P = ${fin(`${c}/8`, v)}.`,
    (ev, cara, c, v) => `I due esperimenti sono indipendenti, quindi moltiplichiamo. P(${ev}) = ${c}/6 e P(${cara ? "testa" : "croce"}) = 1/2: P = ${c}/6 · 1/2 = ${fin(`${c}/12`, v)}.`,
  ],
  ar_q: (r, b, rep, k) => `Un sacchetto contiene ${r} palline rosse e ${b} blu. Si estraggono due palline ${rep ? "con reinserimento (la prima pallina si rimette nel sacchetto prima di estrarre la seconda)" : "senza reinserimento"}. Qual è la probabilità ${["che siano tutte e due rosse", "di ottenere una pallina di ogni colore", "di ottenere almeno una pallina rossa"][k]}?`,
  ar_s0r: (r, t, v, raw) => `Con il reinserimento, il contenuto del sacchetto non cambia: P = ${r}/${t} · ${r}/${t} = ${fin(raw, v)}.`,
  ar_s0: (r, t, v, raw) => `Senza reinserimento, nella seconda estrazione c’è una pallina rossa in meno: P = ${r}/${t} · ${r - 1}/${t - 1} = ${fin(raw, v)}.`,
  ar_s1r: (r, b, t, v, one, raw) => `Due percorsi dell’albero: rossa-blu e blu-rossa. Moltiplichiamo lungo ogni percorso e sommiamo i percorsi: P = ${r}/${t} · ${b}/${t} + ${b}/${t} · ${r}/${t} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s1: (r, b, t, v, one, raw) => `Due percorsi dell’albero: rossa-blu e blu-rossa. Moltiplichiamo lungo ogni percorso e sommiamo i percorsi: P = ${r}/${t} · ${b}/${t - 1} + ${b}/${t} · ${r}/${t - 1} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s2: (b, t, rep, aa, raw, v) => `È più facile l’evento contrario: tutte e due blu. P(blu e blu) = ${b}/${t} · ${rep ? b : b - 1}/${rep ? t : t - 1} = ${aa}. Quindi P(almeno una rossa) = 1 − ${aa} = ${fin(raw, v)}.`,
  ad_ctx: [["Una giocatrice di pallacanestro segna", "suoi tiri liberi"], ["Un calciatore segna", "suoi rigori"], ["Un’arciera colpisce il bersaglio con", "suoi tiri"]],
  ad_q: (who, what, p, k) => `${who} ${il(p + "%")} dei ${what}. Se tira due volte, qual è la probabilità che ${["il tiro riesca esattamente una volta", "il tiro riesca almeno una volta", "il tiro non riesca nessuna volta", "il tiro riesca tutte e due le volte"][k]}? (In forma decimale.)`,
  ad_s: [
    (p, q, pp, pq, qq, a) => `Albero a due livelli: riuscito (${p}) o sbagliato (${q}). Esattamente una volta: riuscito-sbagliato oppure sbagliato-riuscito. P = ${p} · ${q} + ${q} · ${p} = ${pq} + ${pq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Ogni tiro riesce con probabilità ${p} e non riesce con probabilità ${q}. È più facile l’evento contrario: sbagliare tutti e due i tiri, ${q} · ${q} = ${qq}. P(almeno una volta) = 1 − ${qq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Ogni tiro è sbagliato con probabilità 1 − ${p} = ${q}. Per sbagliarli tutti e due, moltiplichiamo lungo il percorso sbagliato-sbagliato: ${q} · ${q} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Moltiplichiamo lungo il percorso riuscito-riuscito: ${p} · ${p} = <b>${a}</b>.`,
  ],
  pt_ctx: [
    [(a, y, z) => `In una città piove ${il(a + "%", { p: "in" })} dei giorni. Se piove, l’autobus arriva in ritardo ${il(y + "%", { p: "in" })} dei casi; se non piove, ${il(z + "%", { p: "in" })}. Qual è la probabilità che in un giorno qualsiasi l’autobus arrivi in ritardo?`, ["piove", "non piove", "in ritardo"]],
    [(a, y, z) => `In una scuola superiore, ${il(a + "%")} degli studenti va a scuola in bici. Di quelli che vanno in bici, ${il(y + "%")} arriva prima delle 7:45; degli altri, ${il(z + "%")}. Qual è la probabilità che uno studente scelto a caso arrivi prima delle 7:45?`, ["in bici", "non in bici", "prima delle 7:45"]],
    [(a, y, z) => `In una fabbrica, la macchina A produce ${il(a + "%")} dei pezzi e la macchina B il resto. È difettoso ${il(y + "%")} dei pezzi della macchina A e ${il(z + "%")} di quelli della macchina B. Qual è la probabilità che un pezzo scelto a caso sia difettoso?`, ["macchina A", "macchina B", "difettoso"], 10],
  ],
  pt_q: (f, a, y, z) => f(a, y, z),
  pt_s: (ev, a, y, pa, a2, z, pb, t) => `Albero: prima i rami «${ev[0]}» (${a}) e «${ev[1]}» (${a2}); poi, «${ev[2]}» oppure no. Due percorsi finiscono in «${ev[2]}»: ${a} · ${y} = ${pa} e ${a2} · ${z} = ${pb}. Sommiamo: P = ${pa} + ${pb} = <b>${t}</b>.`,
  un_q: (N, a, b) => `Si sceglie a caso un numero da 1 a ${N}. Siano A = «multiplo di ${a}» e B = «multiplo di ${b}». Calcola P(A ∪ B), cioè la probabilità che il numero sia multiplo di ${a} o di ${b}.`,
  un_s: (N, a, b, nA, nB, both, l, raw, v) => `P(A) = ${nA}/${N} e P(B) = ${nB}/${N}. ${both.length === 1 ? `Il multiplo di tutti e due (multiplo di ${l}) verrebbe contato` : `I multipli di tutti e due (multipli di ${l}) verrebbero contati`} due volte: A ∩ B = {${both.join("; ")}}, P(A ∩ B) = ${both.length}/${N}. P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = (${nA} + ${nB} − ${both.length})/${N} = ${fin(raw, v)}.`,
  un_deck: 40,
  un_bar: [["di denari", 10, "una figura", 12, 3], ["di coppe", 10, "un asso", 4, 1], ["di spade", 10, "un 7", 4, 1], ["una figura", 12, "un asso", 4, 0], ["di bastoni", 10, "un re", 4, 1], ["un asso", 4, "un 7", 4, 0], ["di coppe", 10, "un fante", 4, 1]],
  ub_q: (x, y) => `Si pesca una carta da un mazzo di 40 carte napoletane (4 semi: denari, coppe, spade e bastoni; le figure sono il fante, il cavallo e il re). Qual è la probabilità che sia ${x} o ${y}?`,
  ub_s: (x, nx, y, ny, nxy, raw, v) => { const n = s => s.replace(/^(?:di|una|un) /, ""); return `P(${n(x)}) = ${nx}/40 e P(${n(y)}) = ${ny}/40. ${nxy ? `${nxy === 1 ? "C’è 1 carta che è" : `Ci sono ${nxy} carte che sono`} tutte e due le cose insieme: non ${nxy === 1 ? "va contata" : "vanno contate"} due volte. P = ${nx}/40 + ${ny}/40 − ${nxy}/40 = ${fin(raw, v)}.` : `Gli eventi sono incompatibili (nessuna carta è tutte e due le cose insieme): P = ${nx}/40 + ${ny}/40 = ${fin(raw, v)}.`}`; },
  co_table: (a, b, c, d) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    const row = (h, xs) => `<tr><th ${B}>${h}</th>${xs.map(x => `<td ${B}>${x}</td>`).join("")}</tr>`;
    return `<table style="border-collapse:collapse;margin:8px 0">${row("", ["Fa sport", "Non fa sport", "Totale"]).replace(/<td /g, "<th ").replace(/<\/td>/g, "</th>")}${row("Ragazzi", [a, b, a + b])}${row("Ragazze", [c, d, c + d])}${row("Totale", [a + c, b + d, a + b + c + d])}</table>`;
  },
  co_q: [
    t => `In una scuola superiore si è chiesto agli studenti se fanno sport:${t}Si sceglie a caso una persona che fa sport. Qual è la probabilità che sia un ragazzo?`,
    t => `In una scuola superiore si è chiesto agli studenti se fanno sport:${t}Si sceglie a caso un ragazzo. Qual è la probabilità che faccia sport?`,
    t => `In una scuola superiore si è chiesto agli studenti se fanno sport:${t}Si sceglie a caso una persona che non fa sport. Qual è la probabilità che sia una ragazza?`,
  ],
  co_s: [
    (a, n, v) => `Contano solo le persone che fanno sport (${n}); di queste, ${a} sono ragazzi: P(ragazzo | sport) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `Contano solo i ragazzi (${n}); di questi, ${a} fanno sport: P(sport | ragazzo) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `Contano solo le persone che non fanno sport (${n}); di queste, ${a} sono ragazze: P(ragazza | non sport) = ${fin(`${a}/${n}`, v)}.`,
  ],
});
IT.wrap(S);
})();
