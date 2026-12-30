/* WikiAula — testi di gen/mat8.js (Matematica, 3ª media), in italiano.
   Retta y = mx + q; punti (x; y); intervalli ]a; b[; classi [150; 155[; insiemi {2; 4; 6}; T testa e C croce;
   poliedri F + V = S + 2; cono: apotema a (generatrice); piramide: apotema a′; interesse I = C · r · t / 100;
   mazzo di 40 carte napoletane. Il generatore scrive «(3, −2)» e «2, 3, 6»: li cambia pt().
   Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, un, noun, qty, and, pron, cap, mult, et } = IT;
const S = G.m8 = G.m8 || {};
const H = () => window.WA.H;
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const nn = x => H().n(x);                                    // 12.500
const dz = x => H().dec(x);                                  // 2,5
const ig = (a, b) => a * 1000 % b ? "≈" : "=";               // a/b è esatto con tre decimali?
const pt = s => String(s).replace(/, /g, "; ");              // (3, −2) → (3; −2) · 2, 3, 6 → 2; 3; 6
const vb = (n, uno, tanti) => n === 1 ? uno : tanti;
const cx1 = k => k === 1 ? "" : String(k);
const di = x => il(x, { p: "di" }), al = x => il(x, { p: "a" }), da = x => il(x, { p: "da" });   // dell’8%, al 12%, dall’80%
const uno1 = t => /^1\//.test(String(t));                    // 1/4: senza articolo, verbo al singolare
const fr = t => uno1(t) ? String(t) : il(String(t), { pl: true });                 // 1/4 · i 2/3
const frp = (p, sp, t) => uno1(t) ? `${sp} ${t}` : il(String(t), { pl: true, p }); // per 1/4 · ai 2/3
const volte = n => vb(n, "1 volta", `${nn(n)} volte`);
const quella = k => k <= 4 ? `${mult(k)} di quella` : `${k} volte quella`;         // il triplo di quella · 5 volte quella
Object.assign(S, {
  NAMES: ["Lucia", "Marco", "Sara", "Leo", "Nora", "Matteo", "Alba", "Omar", "Irene", "Bruno", "Aisha", "Davide"],
  lista: l => and(l.map(String)),   // «2, 4 e 6»
  // m8.potneg
  pn_q: e => `Calcola <b>${e}</b> (scrivi il risultato sotto forma di frazione).`,
  pn_s: (b, e, r) => `Un esponente negativo significa «1 diviso per la potenza con l’esponente positivo»: ${b}<sup>−${e}</sup> = 1/${b}<sup>${e}</sup> = <b>1/${r}</b>.`,
  pn2_q: (f, e) => `Calcola <b>(${f})<sup>−${e}</sup></b>.`,
  pn2_s: (p, q, e, a, b) => { const r = b === 1 ? `<b>${a}</b>` : `<b>${a}/${b}</b>`, inv = p === 1 ? `${q}` : `(${q}/${p})`;
    return `Esponente negativo: si capovolge la frazione e si cambia il segno dell’esponente: (${p}/${q})<sup>−${e}</sup> = ${e === 1 ? r : `${inv}<sup>${e}</sup> = ${p === 1 ? "" : `${q}<sup>${e}</sup>/${p}<sup>${e}</sup> = `}${r}`}.`; },
  pnn_s: (c, f, r, par) => par
    ? `Con le parentesi, la base è −${c}: (−${c})<sup>−${f}</sup> = 1/(−${c})<sup>${f}</sup> = ${f % 2 ? `1/(−${r}) = ` : ""}<b>${f % 2 ? "−" : ""}1/${r}</b> (esponente ${f % 2 ? "dispari: negativo" : "pari: positivo"}).`
    : `Senza parentesi, l’esponente riguarda solo ${il(String(c))} e il meno resta fuori: −${c}<sup>−${f}</sup> = −(1/${c}<sup>${f}</sup>) = <b>−1/${r}</b>.`,
  // m8.cientifica, m8.cientops
  nc_q: n => `Scrivi <b>${n}</b> in notazione scientifica, a · 10<sup>n</sup> (con 1 ≤ a &lt; 10).`,
  nc_f: ["a (mantissa)", "n (esponente)"],
  nc_s: (n, m, e) => `Metto la virgola dopo la prima cifra diversa da 0: la mantissa è ${m}. Per arrivarci, la virgola si sposta di <b>${Math.abs(e)}</b> ${vb(Math.abs(e), "posto", "posti")} a ${e > 0 ? "sinistra (numero grande: esponente positivo)" : "destra (numero piccolo: esponente negativo)"}: <b>${m} · 10<sup>${neg(e)}</sup></b>.`,
  nc2_q: e => `Quale numero è <b>${e}</b>?`,
  nc2_s: (e, n) => `La virgola si sposta di ${Math.abs(e)} ${vb(Math.abs(e), "posto", "posti")} a ${e > 0 ? "destra" : "sinistra"}: <b>${n}</b>.`,
  nco_q: e => `Calcola e scrivi il risultato in notazione scientifica (la mantissa è esatta: non serve arrotondare): <b>${e}</b>`,
  nco_s: (mul, a, b, raw, e1, e2, s, adj, m, e) => {
    const op = mul ? "·" : ":", p2 = e2 < 0 ? `(${neg(e2)})` : String(e2);
    const t = `Mantisse: ${a} ${op} ${b} = ${raw}. Potenze: 10<sup>${neg(e1)}</sup> ${op} 10<sup>${neg(e2)}</sup> = 10<sup>${neg(e1)} ${mul ? "+" : "−"} ${p2}</sup> = 10<sup>${neg(s)}</sup>. `;
    if (adj > 0) return t + `Aggiusto la mantissa: ${raw} non è minore di 10; ${raw} = ${m} · 10, quindi la mantissa diventa 10 volte più piccola e l’esponente aumenta di 1: <b>${m} · 10<sup>${neg(e)}</sup></b>.`;
    if (adj < 0) return t + `Aggiusto la mantissa: ${raw} è minore di 1; la mantissa diventa 10 volte più grande (${m}) e l’esponente diminuisce di 1: <b>${m} · 10<sup>${neg(e)}</sup></b>.`;
    return t + `La mantissa è già compresa tra 1 e 10: <b>${m} · 10<sup>${neg(e)}</sup></b>.`;
  },
  // m8.compuesta: [rubinetti e litri, macchine e pezzi, ostello ed euro, cavalli e mangime]
  CP: {
    dd_q: [(a, d, m, a2, d2) => `${a} rubinetti uguali versano ${nn(m)} litri in ${qty(d, "ora")}. Quanti litri verseranno ${a2} rubinetti in ${qty(d2, "ora")}?`,
      (a, d, m, a2, d2) => `${a} macchine uguali producono ${nn(m)} pezzi in ${qty(d, "ora")}. Quanti pezzi produrranno ${a2} macchine in ${qty(d2, "ora")}?`,
      (a, d, m, a2, d2) => `Un ostello con ${a} persone spende ${nn(m)} € per il cibo in ${qty(d, "giorno")}. Quanti euro spenderà con ${a2} persone in ${qty(d2, "giorno")}?`,
      (a, d, m, a2, d2) => `Per dare da mangiare a ${a} cavalli per ${qty(d, "giorno")} servono ${nn(m)} kg di mangime. Quanti chili servono per ${a2} cavalli per ${qty(d2, "giorno")}?`],
    dd_s: [["rubinetto", "rubinetti", "ora", "ore", "L", "più litri", "in"], ["macchina", "macchine", "ora", "ore", "pezzi", "più pezzi", "in"], ["persona", "persone", "giorno", "giorni", "€", "più spesa", "in"], ["cavallo", "cavalli", "giorno", "giorni", "kg", "più mangime", "per"]].map(([x, xx, y, yy, u, piu, p]) => (a, d, m, ad, k, a2, d2, r) =>
      `Le due relazioni sono dirette (più ${xx}, ${piu}; più ${yy}, ${piu}). Riduzione all’unità: 1 ${x} ${p} 1 ${y}: ${nn(m)} : (${a} · ${d}) = ${nn(m)} : ${nn(ad)} = ${nn(k)} ${u === "pezzi" ? vb(k, "pezzo", "pezzi") : u}. ${a2} ${vb(a2, x, xx)} ${p} ${d2} ${vb(d2, y, yy)}: ${nn(k)} · ${a2} · ${d2} = <b>${nn(r)} ${u}</b>.`),
    di_q: [(n, m, d, n2, m2) => `${n} operai asfaltano ${nn(m)} m di strada in ${qty(d, "giorno")}. Quanti giorni impiegheranno ${n2} operai per asfaltare ${nn(m2)} m?`,
      (n, m, d, n2, m2) => `${n} stampanti uguali stampano ${nn(m)} pagine in ${qty(d, "minuto")}. Quanti minuti impiegheranno ${n2} stampanti per stampare ${nn(m2)} pagine?`],
    di_s: [["metri", "operai", "giorni", "giorno"], ["pagine", "stampanti", "minuti", "minuto"]].map(([w, x, u, u1]) => (d, m2, m, n, n2, num, den, r) =>
      `${cap(w)} e ${u}: più ${w}, più ${u} → <b>diretta</b>: fattore ${nn(m2)}/${nn(m)}. ${cap(x)} e ${u}: più ${x}, meno ${u} → <b>inversa</b>: fattore capovolto, ${n}/${n2}. ${cap(u)}: ${d} · ${nn(m2)}/${nn(m)} · ${n}/${n2} = (${d} · ${nn(m2)} · ${n})/(${nn(m)} · ${n2}) = ${nn(num)}/${nn(den)} = <b>${nn(r)} ${r === 1 ? u1 : u}</b>.`),
    ii_q: (n, d, c, n2, c2) => `Un rifugio ha cibo per ${n} alpinisti per ${qty(d, "giorno")}, con ${c === 1 ? "un solo pasto" : `${c} pasti`} al giorno. Al loro posto arrivano ${n2} alpinisti che fanno ${c2 === 1 ? "un solo pasto" : `${c2} pasti`} al giorno. Quanti giorni dura il cibo?`,
    ii_s: (d, n, n2, c, c2, num, den, r) => `Alpinisti e giorni: più alpinisti, meno giorni → <b>inversa</b>: fattore ${n}/${n2}. Pasti al giorno e giorni: più pasti, meno giorni → <b>inversa</b>: fattore ${c}/${c2}. Giorni: ${d} · ${n}/${n2} · ${c}/${c2} = (${d} · ${n} · ${c})/(${n2} · ${c2}) = ${nn(num)}/${nn(den)} = <b>${nn(r)} ${vb(r, "giorno", "giorni")}</b>.`,
  },
  // m8.reparto
  RP: {
    rp_q: (T, names, parts) => `Si dividono ${T} € tra ${and(names)}, in parti direttamente proporzionali a ${and(parts.map(String))}. Quanti euro riceve ogni persona?`,
    rp_s: (T, p, g, q, sum, u) => `${g > 1 ? `Semplifico per ${g}: dividere in parti proporzionali a ${and(p.map(String))} è come dividere in parti proporzionali a ${and(q.map(String))}. ` : ""}Sommo le parti: ${q.join(" + ")} = ${sum}. Una parte: ${T} : ${sum} = ${u} €. Ricevono ${q.map(x => `${x} · ${u} = <b>${x * u} €</b>`).join("; ")}.`,
    ri_q: (T, names, a) => `Un premio di ${T} € si divide tra ${and(names)}, in parti inversamente proporzionali al numero dei loro ritardi a scuola: ${and(a.map(String))}. Quanti euro riceve ogni persona?`,
    ri_s: (a, L, w, W, T, u) => `Meno ritardi, più soldi: si divide in parti direttamente proporzionali ai reciproci, ${a.map(x => x === 1 ? "1" : `1/${x}`).join(", ")}. Con il denominatore comune ${L}: ${w.map(x => `${x}/${L}`).join(", ")}. Divido in parti direttamente proporzionali a ${and(w.map(String))}, che hanno per somma ${W}. Una parte: ${T} : ${W} = ${u} €. Ricevono ${w.map(x => `${x} · ${u} = <b>${x * u} €</b>`).join("; ")}.`,
  },
  // m8.encadenados
  en_q: (P, a, b) => `Il prezzo di un articolo è ${P} €: prima aumenta ${di(`${a}%`)} e poi diminuisce ${di(`${b}%`)}. Qual è il prezzo finale, in euro?`,
  en_s: (P, fa, fb, mid, r, f) => `Variazioni una dopo l’altra: moltiplico per ogni fattore di variazione. Aumento: ${P} · ${fa} = ${mid} €. Diminuzione: ${mid} · ${fb} = <b>${r} €</b>. (In un colpo solo: fattore totale ${fa} · ${fb} = ${f}, e ${P} · ${f} = ${r} €.)`,
  en2_q: (a, b) => `Un prezzo aumenta ${di(`${a}%`)} e poi diminuisce ${di(`${b}%`)}. Di quale percentuale è variato in tutto? (Numero negativo se è diminuito.)`,
  en2_s: (fa, fb, f, t) => `Fattore totale: ${fa} · ${fb} = ${f}. Variazione: (${f} − 1) · 100 = <b>${t}%</b>.`,
  // m8.interes
  is_q: (C, r, t) => `Quale interesse producono ${C} € ${al(`${r}%`)} di interesse semplice annuo in ${qty(t, "anno")}?`,
  is_s: (C, r, t, I) => `I = C · r · t / 100 = ${C} · ${r} · ${t} / 100 = <b>${I} €</b>.`,
  is2_q: (C, I, t) => `Un capitale di ${C} € produce ${I} € di interesse semplice in ${qty(t, "anno")}. Qual è il tasso di interesse annuo (in %)?`,
  is2_s: (I, C, t, ct, r) => `Sostituisco in I = C · r · t / 100: ${I} = ${C} · r · ${t} / 100 = ${ct} · r. Quindi r = ${I} : ${ct} = <b>${r}%</b> annuo.`,
  en3_q: (a, b) => `Un negozio fa uno sconto ${di(`${a}%`)} e alla cassa toglie un altro ${b}% dal prezzo già scontato. Di quale percentuale è lo sconto totale?`,
  en3_s: (fa, fb, f, p, t, s) => `Moltiplico i fattori: ${fa} · ${fb} = ${f}. Si paga ${il(`${p}%`)} del prezzo: lo sconto totale è ${di(`<b>${t}%</b>`)}, non ${di(`${s}%`)} (il secondo sconto si calcola su un prezzo già scontato).`,
  en4_q: (r, y) => `Un prezzo aumenta ${di(`${r}%`)} all’anno per ${qty(y, "anno")}. Di quale percentuale è aumentato in tutto? (Arrotonda ai centesimi, se serve.)`,
  en4_s: (f, y, F, pc, pr, s, red) => `Ogni anno si moltiplica per ${f}: in ${qty(y, "anno")}, per ${f}<sup>${y}</sup> = ${F}. È aumentato ${red ? `${di(`${pc}%`)} ≈ <b>${pr}%</b>` : di(`<b>${pr}%</b>`)}, un po’ più ${di(`${s}%`)}, perché ogni aumento si calcola sul prezzo già aumentato.`,
  en5_q: (a, b, E) => `Dopo un aumento ${di(`${a}%`)} e poi una diminuzione ${di(`${b}%`)}, un prodotto costa ${E} €. Quanti euro costava all’inizio?`,
  en5_s: (fa, fb, f, E, P0, mid) => `Fattore totale: ${fa} · ${fb} = ${f}. Finale = iniziale · ${f}, quindi iniziale = ${E} : ${f} = <b>${P0} €</b>. Controllo: ${P0} · ${fa} = ${mid} € e ${mid} · ${fb} = ${E} €. ✓`,
  ism_q: (C, r, m) => `Quale interesse producono ${C} € ${al(`${r}%`)} di interesse semplice annuo in ${qty(m, "mese")}?`,
  ism_s: (C, r, m, A, I) => `Il tasso è annuo: in un anno, ${C} · ${r} / 100 = ${A} €. ${m === 1 ? "1 mese è 1/12" : `${m} mesi sono ${il(`${m}/12`, { pl: true })}`} di un anno: ${A} · ${m}/12 = <b>${I} €</b>. (È come dividere per 1200: I = ${C} · ${r} · ${m} / 1200.)`,
  ist_q: (C, r, I) => `Per quanti anni bisogna depositare un capitale di ${C} € ${al(`${r}%`)} di interesse semplice annuo per ottenere ${I} € di interesse?`,
  ist_s: (I, C, r, A, t) => `Sostituisco in I = C · r · t / 100: ${I} = ${C} · ${r} · t / 100 = ${A} · t. Quindi t = ${I} : ${A} = <b>${t} ${vb(t, "anno", "anni")}</b>.`,
  isc_q: (r, I, t) => `Quale capitale bisogna depositare ${al(`${r}%`)} di interesse semplice annuo per ottenere ${I} € di interesse in ${qty(t, "anno")}?`,
  isc_s: (I, r, t, rt, f, C) => `Sostituisco in I = C · r · t / 100: ${I} = C · ${r} · ${t} / 100 = C · ${rt} / 100 = ${f} · C. Quindi C = ${I} : ${f} = <b>${C} €</b>.`,
  // m8.polsuma, m8.polmult, m8.notables, m8.factorcomun
  pol_q: e => `Calcola e riduci i termini simili: <b>${e}</b>`,
  pol_hint: "Scrivi il polinomio in x, per esempio 3x^2 − 2x + 5.",
  nums: "numeri",
  polsuma_s: (s, expr, gr, r) => `${s > 0 ? "Tolgo le parentesi (con un + davanti, i segni non cambiano)" : "Tolgo le parentesi cambiando <b>tutti</b> i segni del secondo polinomio (ha un − davanti)"}: ${expr}. ${gr ? `Raggruppo i termini simili (stesso grado): ${gr}.` : "Non ci sono termini simili da ridurre."} Risultato: <b>${r}</b>.`,
  polmult_s: (prods, expr, gr, r) => `Ogni termine del primo per ogni termine del secondo (proprietà distributiva): ${prods}. Sommo: ${expr}${gr ? `. Termini simili: ${gr}` : ""}. Risultato: <b>${r}</b>.`,
  not_q: e => `Sviluppa <b>${e}</b>.`,
  not2_q: p => `Di quale prodotto notevole è lo sviluppo <b>${p}</b>?`,
  not_s: [(A, b, a2, ab2, b2, r) => `Quadrato di una somma, con a = ${A} e b = ${b}: a² = ${a2}; 2ab = ${ab2}; b² = ${b2}. (a + b)² = a² + 2ab + b² = <b>${r}</b>.`,
    (A, b, a2, ab2, b2, r) => `Quadrato di una differenza, con a = ${A} e b = ${b}: a² = ${a2}; 2ab = ${ab2}; b² = ${b2}. (a − b)² = a² − 2ab + b² = <b>${r}</b> (il doppio prodotto ha il segno −).`,
    (A, b, a2, ab2, b2, r) => `Somma per differenza, con a = ${A} e b = ${b}: a² = ${a2}; b² = ${b2}. (a + b)(a − b) = a² − b² = <b>${r}</b> (−ab e +ab si annullano).`],
  fc_q: p => `Raccogli il <b>massimo</b> fattore comune in <b>${p}</b> (dentro la parentesi non deve restare niente da raccogliere).`,
  fce_q: (eq, what) => `È stato raccolto il <b>massimo</b> fattore comune: <b>${eq}</b>. ${what}`,
  fce_num: "Quale numero manca?",
  fce_dentro: "Quale numero manca dentro la parentesi?",
  fc_s: (f, p, g, e, cs, divs) => `Numero: MCD(${String(cs).replace(/, | ed? /g, "; ")}) = ${g}. Lettera: ${e ? `la potenza di x più piccola che compare in tutti i termini è ${e === 1 ? "x" : "x²"}` : "non tutti i termini hanno la x, quindi non si raccoglie nessuna x"}. Il massimo fattore comune è ${f}. Divido ogni termine per ${f}: ${divs}. Risultato: <b>${f}(${p})</b>.${e ? " (Raccogliendo solo il numero o solo una x si ottiene un’espressione uguale al polinomio, ma dentro la parentesi resta ancora qualcosa da raccogliere: non è il massimo fattore comune.)" : ""}`,
  // m8.segundo
  sg_q: p => `Risolvi l’equazione <b>${p} = 0</b>.`,
  sg_hint: "Scrivi le soluzioni separate da un punto e virgola o da uno spazio.",
  sg0_s: (r2, r) => `Equazione pura (manca il termine in x): ricavo x² = ${r2}, quindi x = ±√${r2}: <b>${r} e −${r}</b>.`,
  sgi0_s: (ax2, a, ar2, r2, r) => `Equazione pura (manca il termine in x): ricavo x². Porto il numero dall’altra parte: ${ax2} = ${ar2}.${a ? ` Divido per ${a}: x² = ${r2}.` : ""} Radice quadrata, senza dimenticare il ±: x = ±√${r2} = ±${r}. Soluzioni: <b>${r} e −${r}</b>.`,
  sg1_s: (f, r) => `Equazione spuria (manca il termine noto): raccolgo x a fattore comune: x(${f}) = 0. O x = 0, oppure ${f} = 0 → x = ${r}. Soluzioni: <b>0 e ${r}</b>.`,
  // m8.sistema, m8.sisproblema
  si_q: (e1, e2) => `Risolvi il sistema: <b>${e1}</b>; <b>${e2}</b>`,
  sp_q: [
    (n, p, q, t) => `Per uno spettacolo sono stati venduti ${n} biglietti di due tipi: alcuni da ${p} € e altri da ${q} €. L’incasso è di ${t} €. Quanti biglietti di ogni tipo sono stati venduti?`,
    (s, d_) => `La somma di due numeri è ${s} e la loro differenza è ${d_}. Quali sono i due numeri?`,
    (cab, pat) => `In una fattoria ci sono galline e conigli: ${cab} teste e ${pat} zampe. Quanti animali ci sono di ogni specie?`,
    (n, k, s) => `${n === 1 ? "Un anno" : `${n} anni`} fa l’età di Lucia era ${mult(k)} di quella di sua cugina. Adesso la somma delle loro età è ${s} anni. Quanti anni ha ciascuna?`],
  sp_f: [[p => `Biglietti da ${p} €`, q => `Biglietti da ${q} €`], ["Maggiore", "Minore"], ["Galline", "Conigli"], ["Lucia", "Sua cugina"]],
  sp_s: [
    (x, y, p, q, n, t) => `x = biglietti da ${p} €, y = biglietti da ${q} €. Numero dei biglietti: x + y = ${n}. Soldi: ${cx1(p)}x + ${cx1(q)}y = ${t}. ` + (p > q
      ? `Riduzione: moltiplico la prima per ${q} (${cx1(q)}x + ${cx1(q)}y = ${q * n}) e la sottraggo dalla seconda: ${p - q === 1 ? `<b>x = ${x}</b>` : `${p - q}x = ${t - q * n}, quindi <b>x = ${x}</b>`}. Allora y = ${n} − ${x} = <b>${y}</b>.`
      : `Riduzione: moltiplico la prima per ${p} (${cx1(p)}x + ${cx1(p)}y = ${p * n}) e la sottraggo dalla seconda: ${q - p === 1 ? `<b>y = ${y}</b>` : `${q - p}y = ${t - p * n}, quindi <b>y = ${y}</b>`}. Allora x = ${n} − ${y} = <b>${x}</b>.`)
      + ` Controllo: ${p} · ${x} + ${q} · ${y} = ${p * x} + ${q * y} = ${t}. ✓`,
    (x, y, s, d_) => `Maggiore x, minore y: x + y = ${s} e x − y = ${d_}. Sommo le due equazioni: 2x = ${s + d_}, quindi <b>x = ${x}</b>. Allora y = ${s} − ${x} = <b>${y}</b>. Controllo: ${x} − ${y} = ${d_}. ✓`,
    (g, c, cab, pat) => `g = galline, c = conigli. Teste: g + c = ${cab}. Zampe: 2g + 4c = ${pat}. Riduzione: moltiplico la prima per 2 (2g + 2c = ${2 * cab}) e la sottraggo dalla seconda: 2c = ${pat - 2 * cab}, quindi <b>c = ${c}</b> (${vb(c, "coniglio", "conigli")}). Allora g = ${cab} − ${c} = <b>${g}</b> (${vb(g, "gallina", "galline")}). Controllo: 2 · ${g} + 4 · ${c} = ${2 * g} + ${4 * c} = ${pat}. ✓`,
    (x, y, n, k, s) => `x = età di Lucia adesso, y = età di sua cugina adesso. Adesso: x + y = ${s}. ${n === 1 ? "Un anno" : `${n} anni`} fa: x − ${n} = ${k}(y − ${n}). Sostituzione: dalla prima, x = ${s} − y. Nella seconda: ${s} − y − ${n} = ${k}y − ${k * n}, quindi ${s - n} + ${k * n} = ${k}y + y, cioè ${k + 1}y = ${s - n + k * n}; quindi <b>y = ${y}</b>. Allora x = ${s} − ${y} = <b>${x}</b>. Controllo: ${n === 1 ? "un anno" : `${n} anni`} fa avevano ${x - n} e ${y - n} anni, e ${x - n} = ${k} · ${y - n}. ✓`],
  // m8.sistsol
  SL: {
    sino: ["Sì", "No"],
    es_q: (P, e) => `Il punto <b>${pt(P)}</b> è una soluzione dell’equazione <b>${e}</b>?`,
    es_s: (x, y, expr, mid, val, c, ok) => `Sostituisco x = ${x} e y = ${y}: ${expr}${expr === mid ? "" : ` = ${mid}`} = ${val}. ${ok ? `Il risultato è proprio ${c}: <b>sì</b>, è una soluzione (il punto sta sulla retta).` : `${val} è diverso da ${c}: <b>no</b>, non è una soluzione (il punto non sta sulla retta).`}`,
    y_q: (e, k) => `Nell’equazione <b>${e}</b>, quanto vale y se x = ${k}?`,
    y_s: (k, expr, ak, b, c, dif, y) => `Sostituisco x = ${k}: ${expr} = ${c}, cioè ${ak} ${b > 0 ? "+" : "−"} y = ${c}. Quindi y = ${dif} = <b>${y}</b>.`,
    n_q: (e1, e2) => `Quante soluzioni ha il sistema formato da <b>${e1}</b> e <b>${e2}</b>?`,
    n_o: ["Una", "Nessuna", "Infinite"],
    n_s: (caso, m, km, c2, P) => [
      `La seconda equazione non si ottiene moltiplicando la prima per un numero: le rette si incontrano in un punto, ${pt(P)} (controllalo sostituendo in tutte e due). <b>Una</b> soluzione.`,
      `Se moltiplico la prima per ${m}, ottengo ${km}; ma la seconda dice che la stessa espressione vale ${c2}. Non può avere tutti e due i valori: le rette sono parallele e il sistema <b>non ha nessuna soluzione</b> (è impossibile).`,
      `La seconda equazione è la prima moltiplicata per ${m} (${km}): è la stessa retta, quindi ci sono <b>infinite</b> soluzioni (il sistema è indeterminato).`][caso],
  },
  // m8.pitagoras
  pi_h_q: (a, b) => `I cateti di un triangolo rettangolo misurano ${a} cm e ${b} cm. Quanto misura l’ipotenusa?`,
  pi_h_s: (a, b, s, c, a2, b2) => `Teorema di Pitagora: ipotenusa² = ${a}² + ${b}² = ${a2} + ${b2} = ${s}, quindi ipotenusa = √${s} = <b>${c} cm</b>.`,
  pi_c_q: (c, a) => `L’ipotenusa di un triangolo rettangolo misura ${c} cm e un cateto ${a} cm. Quanto misura l’altro cateto?`,
  pi_c_s: (c, a, s, b, c2, a2) => `Cerco un cateto: si sottrae. Cateto² = ipotenusa² − altro cateto² = ${c}² − ${a}² = ${c2} − ${a2} = ${s}, quindi cateto = √${s} = <b>${b} cm</b>. Controllo: ${a}² + ${b}² = ${a2} + ${b * b} = ${c2} = ${c}². ✓`,
  pi_n_q: (a, b) => `I cateti di un triangolo rettangolo misurano ${a} cm e ${b} cm. Quanto misura l’ipotenusa? (La radice non è esatta: usa la calcolatrice e arrotonda ai centesimi.)`,
  pi_n_s: (x, y, x2, y2, s, d3, r) => `Ipotenusa² = ${x}² + ${y}² = ${x2} + ${y2} = ${s}, quindi ipotenusa = √${s} = ${d3}… ≈ <b>${r} cm</b> (arrotondata ai centesimi).`,
  pa_q: [(a, b) => `Quanto misura la diagonale di un rettangolo di ${a} m × ${b} m?`, (l, base) => `Un triangolo isoscele ha i lati obliqui di ${l} cm e la base di ${base} cm. Quanto misura la sua altezza?`, (c, a) => `Una scala di ${c} m è appoggiata a un muro con il piede a ${a} m di distanza. A quanti metri di altezza arriva?`],
  pa_esc: (c, a, c2, a2, d, b) => `La scala è l’ipotenusa e l’altezza h è un cateto (si sottrae): h² = ${c}² − ${a}² = ${c2} − ${a2} = ${d}, quindi h = √${d} = <b>${b} m</b> (controlla: ${b} · ${b} = ${d}).`,
  pa_s: [(a, b, c) => `La diagonale è l’ipotenusa: d² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}, quindi d = √${a * a + b * b} = <b>${c} m</b>.`, (l, m, h) => `L’altezza divide la base a metà (${m} cm) e forma un triangolo rettangolo che ha per ipotenusa il lato obliquo: h² = ${l}² − ${m}² = ${l * l} − ${m * m} = ${l * l - m * m}, quindi h = √${l * l - m * m} = <b>${h} cm</b>.`, (c, a, b) => `La scala è l’ipotenusa: h² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${c * c - a * a}, quindi h = √${c * c - a * a} = <b>${b} m</b>.`],
  p3_q: (a, b, c) => `Quanto misura la diagonale di una scatola (un parallelepipedo rettangolo) di ${a} cm × ${b} cm × ${c} cm?`,
  p3_s: (a, b, c, s, r) => `Teorema di Pitagora nello spazio: D² = ${a}² + ${b}² + ${c}² = ${a * a} + ${b * b} + ${c * c} = ${s}, quindi D = √${s} = <b>${r} cm</b>.`,
  // m8.tales, m8.semejanza
  ta_q: (a, b, a2) => `Due trasversali che si incontrano in O sono tagliate da due rette parallele (come nella figura della lezione). Su una, OA = ${a} cm e AB = ${b} cm; sull’altra, OA′ = ${a2} cm. Quanto misura A′B′?`,
  ta_s: (a, b, a2, r, k) => `Teorema di Talete: i segmenti di una trasversale sono proporzionali a quelli dell’altra. Rapporto: OA′ : OA = ${a2} : ${a} = ${k}. Quindi A′B′ = AB · ${k} = ${b} · ${k} = <b>${r} cm</b>.`,
  ta2_q: (h, s, S2) => `Un palo di ${h} m fa un’ombra di ${s} m. Alla stessa ora, un albero fa un’ombra di ${S2} m. Quanti metri è alto l’albero?`,
  ta2_s: (h, s, S2, r, k) => `I due triangoli (oggetto, ombra e raggio di sole) sono simili: il rapporto altezza/ombra è lo stesso. Palo: ${h} : ${s} = ${k}. Albero: x = ${S2} · ${k} = <b>${r} m</b>.`,
  se_q: [(l, l2) => `Due figure sono simili. Un lato della prima misura ${l} cm e il lato corrispondente della seconda ${l2} cm. Qual è il rapporto di similitudine (seconda/prima)?`, (k, A, red) => `Una figura con l’area di ${A} cm² viene ${red ? "ridotta" : "ingrandita"} con rapporto di similitudine ${k}. Qual è l’area della nuova figura?`, (k, V, red) => `Un solido con il volume di ${V} cm³ viene ${red ? "ridotto" : "ingrandito"} con rapporto di similitudine ${k}. Qual è il volume del nuovo solido?`],
  se_s: [(l2, l, k) => `k = ${l2}/${l} = <b>${k}</b>.`, (k, A, k2, r) => `L’area si moltiplica per k² = ${k}² = ${k} · ${k} = ${k2}: ${A} · ${k2} = <b>${r} cm²</b>.`, (k, V, k3, r) => `Il volume si moltiplica per k³ = ${k}³ = ${k} · ${k} · ${k} = ${k3}: ${V} · ${k3} = <b>${r} cm³</b>.`],
  // m8.areavol
  av_q: [(a, b, h) => `Calcola il volume di un parallelepipedo rettangolo di ${a} × ${b} × ${h} cm (in cm³).`, (a, b, h) => `Calcola l’area totale di un parallelepipedo rettangolo di ${a} × ${b} × ${h} cm (in cm²).`, (a, h) => `Calcola il volume di una piramide a base quadrata con il lato di base di ${a} cm e l’altezza di ${h} cm (in cm³; se non è esatto, arrotonda ai centesimi).`, (r, h) => `Calcola il volume di un cilindro con il raggio di ${r} cm e l’altezza di ${h} cm (in cm³; usa il tasto π della calcolatrice e arrotonda ai centesimi).`, (r, h) => `Calcola l’area totale di un cilindro con il raggio di ${r} cm e l’altezza di ${h} cm (in cm²; usa il tasto π della calcolatrice e arrotonda ai centesimi).`, (r, h) => `Calcola il volume di un cono con il raggio di ${r} cm e l’altezza di ${h} cm (in cm³; usa il tasto π della calcolatrice e arrotonda ai centesimi).`, r => `Calcola il volume di una sfera con il raggio di ${r} cm (in cm³; usa il tasto π della calcolatrice e arrotonda ai centesimi).`],
  av_s: [
    (a, b, h, V) => `V = lunghezza · larghezza · altezza = ${a} · ${b} · ${h} = <b>${V} cm³</b>.`,
    (a, b, h, ab, ah, bh, A) => `Sei facce, uguali a due a due: 2 · (${a} · ${b}) + 2 · (${a} · ${h}) + 2 · (${b} · ${h}) = ${ab} + ${ah} + ${bh} = <b>${A} cm²</b>.`,
    (a, h, a2, a2h, eq, v) => `Base: ${a}² = ${a2} cm². V = (area di base · altezza) : 3 = ${a2} · ${h} : 3 = ${a2h} : 3 ${eq} <b>${v} cm³</b>.`,
    (r, h, k, v) => `V = π · r² · h = π · ${r}² · ${h} = ${k}π ≈ <b>${v} cm³</b>.`,
    (r, h, lat, bas, k, v) => `Area laterale: 2π · ${r} · ${h} = ${lat}π. Le due basi: 2 · π · ${r}² = ${bas}π. Totale: ${lat}π + ${bas}π = ${k}π ≈ <b>${v} cm²</b>.`,
    (r, h, k, kd, v) => `V = (π · r² · h) : 3 = π · ${r}² · ${h} : 3 = ${k}π : 3 ${kd ? `= ${kd} ` : ""}≈ <b>${v} cm³</b>.`,
    (r, r3, k4, kd, v) => `V = (4/3) · π · r³ = 4 · π · ${r}³ : 3 = ${k4}π : 3 ${kd ? `= ${kd} ` : ""}≈ <b>${v} cm³</b>.`],
  // m8.areapoliedro
  AP: {
    ort_q: (a, b, c) => `Calcola l’area totale di un parallelepipedo rettangolo di ${a} × ${b} × ${c} cm (in cm²).`,
    ort_s: (a, b, c, ab, ac, bc) => `Sei facce, uguali a due a due: due di ${a} · ${b} = ${ab}, due di ${a} · ${c} = ${ac} e due di ${b} · ${c} = ${bc} cm². Area totale: 2 · (${ab} + ${ac} + ${bc}) = 2 · ${ab + ac + bc} = <b>${2 * (ab + ac + bc)} cm²</b>.`,
    cubo_q: l => `Calcola l’area totale di un cubo con lo spigolo di ${l} cm (in cm²).`,
    cubo_s: (l, l2, A) => `Sei facce quadrate di ${l} · ${l} = ${l2} cm²: 6 · ${l2} = <b>${A} cm²</b>.`,
    tri_q: (p, q, h) => `Un prisma retto ha per base un triangolo rettangolo con i cateti di ${p} cm e ${q} cm; l’altezza del prisma misura ${h} cm. Qual è la sua area totale (in cm²)?`,
    tri_s: (p, q, r, s, P, h, AL, b1, b2) => `Ipotenusa della base, con il teorema di Pitagora: √(${p}² + ${q}²) = √${s} = ${r} cm. Perimetro di base: ${p} + ${q} + ${r} = ${P} cm. Area laterale: ${P} · ${h} = ${AL} cm². Ogni base: ${p} · ${q} : 2 = ${b1} cm²; tutte e due, ${b2} cm². Area totale: ${AL} + ${b2} = <b>${AL + b2} cm²</b>.`,
    pa_q: (L, ap) => `Una piramide quadrangolare regolare ha il lato di base di ${L} cm e l’apotema di ${ap} cm. Qual è la sua area totale (in cm²)?`,
    pa_s: (L, ap, c, AL, B) => `Ogni faccia laterale è un triangolo: ${L} · ${ap} : 2 = ${c} cm²; tutte e quattro, ${AL} cm². Base: ${L}² = ${B} cm². Area totale: ${AL} + ${B} = <b>${AL + B} cm²</b>.`,
    ph_q: (L, h, lat) => `Una piramide quadrangolare regolare ha il lato di base di ${L} m e l’altezza di ${h} m. Quanto misura la sua area ${lat ? "laterale" : "totale"} (in m²)?`,
    ph_s: (L, m, h, s, ap, c, AL, B, lat) => `Prima l’apotema della piramide: l’altezza (${h} m), la metà del lato (${m} m) e l’apotema formano un triangolo rettangolo. Apotema = √(${h}² + ${m}²) = √${s} = ${ap} m. Ogni faccia: ${L} · ${ap} : 2 = ${c} m²; tutte e quattro, ${AL} m². ` + (lat ? `Area laterale: <b>${AL} m²</b>.` : `Base: ${L}² = ${B} m². Area totale: ${AL} + ${B} = <b>${AL + B} m²</b>.`),
  },
  // m8.arearedondos
  AR: {
    cil_q: (r, h, tot) => `Calcola l’area ${tot ? "totale" : "laterale"} di un cilindro con il raggio di ${r} cm e l’altezza di ${h} cm.`,
    cil_s: (r, h, lat, bas, tot) => `Area laterale: 2π · ${r} · ${h} = ${lat}π cm².` + (tot ? ` Le due basi: 2 · π · ${r}² = ${bas}π cm². Totale: ${lat}π + ${bas}π = ${lat + bas}π cm².` : ""),
    cono_q: (r, g, tot) => `Calcola l’area ${tot ? "totale" : "laterale"} di un cono con il raggio di ${r} cm e l’apotema (generatrice) di ${g} cm.`,
    conoh_q: (r, h, tot) => `Calcola l’area ${tot ? "totale" : "laterale"} di un cono con il raggio di ${r} cm e l’altezza di ${h} cm.`,
    gen_s: (r, h, s, g) => `Prima l’apotema a, con il teorema di Pitagora: a = √(${r}² + ${h}²) = √${s} = ${g} cm. `,
    cono_s: (r, g, lat, bas, tot) => `Area laterale: π · ${r} · ${g} = ${lat}π cm².` + (tot ? ` Base: π · ${r}² = ${bas}π cm². Totale: ${lat}π + ${bas}π = ${lat + bas}π cm².` : ""),
    esf_q: r => `Calcola l’area di una sfera con il raggio di ${r} cm.`,
    esf_s: (r, r2, k) => `A = 4π · ${r}² = 4π · ${r2} = ${k}π cm².`,
    k_q: "Lascia π nel risultato: se l’area è k · π cm², quanto vale k?",
    k_s: k => `L’area è ${k}π cm², quindi <b>k = ${k}</b>.`,
    dec_q: "Arrotonda ai decimi (usa il tasto π della calcolatrice).",
    dec_s: (k, v) => `Con il tasto π: ${k}π ≈ <b>${v} cm²</b>.`,
  },
  // m8.recta
  re_q: (A, B) => `Calcola il coefficiente angolare della retta che passa per A${pt(A)} e B${pt(B)}.`,
  re_s: (y2, y1, x2, x1, fr_, m) => `m = (y₂ − y₁)/(x₂ − x₁) = (${y2} − ${y1})/(${x2} − ${x1}) = ${fr_ ? fr_ + " = " : ""}<b>${m}</b>.`,
  re2_q: (A, B) => `Scrivi l’equazione della retta che passa per A${pt(A)} e B${pt(B)}, nella forma y = mx + q.`,
  re_hint: "Scrivi la retta come y = mx + q, per esempio y = 2x − 3 o y = x/2 + 1.",
  re2_s: (sl, y1, mp, x1, p, pp, n, E) => `Prima il coefficiente angolare: ${sl.replace(/<\/?b>/g, "")} Poi sostituisco le coordinate di A in y = mx + q: ${y1} = ${mp} · ${x1} + q, cioè ${y1} = ${p} + q, quindi q = ${y1} − ${pp} = ${n}. Retta: <b>${E}</b>.`,
});

// ═════ Disequazioni, la parabola y = ax² e la frequenza relativa ═════
const gt = s => String(s).replace(/</g, "&lt;").replace(/>/g, "&gt;");
const punto = q => /…$/.test(q) ? q : q + ".";   // senza punto dopo «…»

// m8.inecuacion
S.IN = {
  resuelve_q: e => `Risolvi la disequazione <b>${gt(e)}</b>.`,
  pasos: (e, s1, s2, m, negM, fin) => `${gt(e)} → ${gt(s1)} → ${gt(s2)}. Divido per ${neg(m)}${negM ? `, che è <b>negativo</b>: la disuguaglianza <b>cambia verso</b>` : " (positivo: il verso non cambia)"}. Soluzione: <b>${gt(fin)}</b>.`,
  entero_q: (e, up) => `Risolvi <b>${gt(e)}</b>. Qual è il ${up ? "più grande" : "più piccolo"} numero intero che soddisfa la disequazione?`,
  entero_s: (fin, up, r, eq) => `Con ${gt(fin)}, l’intero ${up ? "più grande" : "più piccolo"} è <b>${neg(r)}</b>${eq ? " (l’estremo è compreso, perché nella disuguaglianza c’è anche l’uguale)" : " (l’estremo è escluso, perché nella disuguaglianza non c’è l’uguale)"}.`,
  recta_q: "Quale disuguaglianza rappresenta la retta dei numeri?",
  recta_s: (full, left, fin) => `Il pallino è ${full ? "<b>pieno</b>: l’estremo è compreso (≤ o ≥)" : "<b>vuoto</b>: l’estremo è escluso (&lt; o &gt;)"}, e la semiretta va verso ${left ? "sinistra, dove ci sono i numeri minori" : "destra, dove ci sono i numeri maggiori"}: <b>${gt(fin)}</b>.`,
  sala_q: (F, p, B) => `Affittare una sala costa ${F} € più ${p} € per ogni invitato, e non si vogliono spendere più di ${B} €. Quanti invitati ci possono essere al massimo?`,
  sala_s: (F, p, B, q, r) => `«Non più di» si traduce con ≤: ${F} + ${cx1(p)}x ≤ ${B} → ${cx1(p)}x ≤ ${B - F} → x ≤ ${punto(q)} Il numero degli invitati è intero: al massimo <b>${r}</b>.`,
  asc_q: (M, m0, w) => `Un ascensore può portare al massimo ${M} kg. Sale un operaio di ${m0} kg con delle casse da ${w} kg ciascuna. Quante casse può portare al massimo in un viaggio?`,
  asc_s: (m0, w, M, q, r) => `${m0} + ${w}x ≤ ${M} → ${w}x ≤ ${M - m0} → x ≤ ${punto(q)} Il numero delle casse è intero: al massimo <b>${r}</b>.`,
  movil_q: (b, p, B) => `La tua tariffa del telefono costa ${b} € al mese, e ogni gigabyte in più costa ${p} €. Non vuoi pagare più di ${B} € al mese. Quanti giga in più puoi usare al massimo?`,
  movil_s: (b, p, B, d, q, r) => `${b} + ${cx1(p)}x ≤ ${B} → ${cx1(p)}x ≤ ${d} → x ≤ ${punto(q)} Al massimo <b>${r}</b> giga in più.`,
  ahorro_q: (s, a, G_) => `Hai ${s} € da parte e ogni settimana metti via altri ${a} €. Vuoi avere almeno ${G_} € per comprarti una bici. Per quante settimane devi risparmiare come minimo?`,
  ahorro_s: (s, a, G_, d, q, r) => `«Almeno» si traduce con ≥: ${s} + ${cx1(a)}x ≥ ${G_} → ${cx1(a)}x ≥ ${d} → x ≥ ${punto(q)} Il numero delle settimane è intero: come minimo <b>${r}</b>.`,
  essol_q: (e, x) => `x = ${neg(x)} è una soluzione della disequazione <b>${gt(e)}</b>?`,
  sino: ["Sì", "No"],
  essol_s: (x, l, r, s, ok) => `Sostituisco x = ${neg(x)}: ottengo ${l} ${gt(s)} ${r}, che è <b>${ok ? "vero" : "falso"}</b>. ${ok ? "Sì, è una soluzione." : "No, non è una soluzione."}`,
  prop_q: (rel, ea, eb) => `Se a ${gt(rel)} b, quale simbolo va al posto del quadratino? <b>${ea} ☐ ${eb}</b>`,
  prop_s: (add, negM, lt, ea, eb, r, m) => {
    if (add) return `Sommare o sottrarre lo stesso numero ai due membri non cambia il verso della disuguaglianza: <b>${ea} ${gt(r)} ${eb}</b>.`;
    if (!negM) return `Moltiplicare per un numero positivo non cambia il verso: <b>${ea} ${gt(r)} ${eb}</b>.`;
    const [u, v] = lt ? [1, 2] : [2, 1], pu = m * u, pv = m * v;   // esempio con lo stesso fattore e lo stesso verso dell’enunciato
    return `Se si moltiplicano i due membri per un numero <b>negativo</b>, la disuguaglianza cambia verso: <b>${ea} ${gt(r)} ${eb}</b>. Per esempio, ${u} ${lt ? "&lt;" : "&gt;"} ${v}, ma ${neg(m)} · ${u} = ${neg(pu)} e ${neg(m)} · ${v} = ${neg(pv)}, e ${neg(pu)} ${lt ? "&gt;" : "&lt;"} ${neg(pv)}.`;
  },
};

// m8.parabola
S.PB = {
  escala_w: ["l’area", "la distanza"],
  valor_q: (E, x) => `Nella funzione <b>${E}</b>, quanto vale y quando x = ${x}?`,
  valor_s: (a, x, x2, y, n) => `Prima si eleva al quadrato e poi si moltiplica: y = ${a} · ${x}² = ${a} · ${x2} = <b>${y}</b>.${n ? " Il quadrato di un numero negativo è positivo." : ""}`,
  tabla_q: E => `Completa la tabella di valori di <b>${E}</b>.`,
  tabla_s: (list, up) => `${list}. I valori vanno a coppie (x e −x danno la stessa y): l’asse y è l’asse di simmetria, e il vertice (0; 0) è un ${up ? "minimo" : "massimo"}.`,
  hallar_q: p => `Una parabola della forma y = ax² passa per il punto <b>${pt(p)}</b>. Quanto vale a?`,
  hallar_s: (y, x, x2, a, E) => x2 === 1 ? `Sostituisco le coordinate del punto: ${y} = a · ${x}² = a, quindi <b>a = ${a}</b>. La parabola è ${E}.` : `Sostituisco le coordinate del punto: ${y} = a · ${x}² = ${x2}a, quindi a = ${y} : ${x2} = <b>${a}</b>. La parabola è ${E}.`,
  abre_q: E => `Verso dove si apre la parabola <b>${E}</b>?`,
  abre_o: ["Verso l’alto, e il suo vertice è un minimo", "Verso il basso, e il suo vertice è un massimo", "Dipende dal valore di x"],
  abre_s: (a, up) => up ? `a = ${a} è positivo: i valori di y sono positivi o uguali a zero. Si apre <b>verso l’alto</b> e il vertice (0; 0) è il punto più basso, un <b>minimo</b>.` : `a = ${a} è negativo: i valori di y sono negativi o uguali a zero. Si apre <b>verso il basso</b> e il vertice (0; 0) è il punto più alto, un <b>massimo</b>.`,
  cerrada_q: "Quale di queste parabole è la più stretta?",
  abierta_q: "Quale di queste parabole è la più larga?",
  cerr_s: (abs, e, closed) => `Si confronta il valore assoluto di a (${abs}), senza guardare il segno: più è ${closed ? "grande" : "piccolo"}, più la parabola è ${closed ? "stretta" : "larga"}. La più ${closed ? "stretta" : "larga"} è <b>${e}</b>.`,
  sino: ["Sì", "No"],
  pasa_q: (E, p) => `Il punto <b>${pt(p)}</b> sta sulla parabola <b>${E}</b>?`,
  pasa_s: (a, x, g, y, ok) => `Per quella x: y = ${a} · ${x}² = ${g}. ${ok ? `Coincide: <b>sì</b>, il punto sta sulla parabola.` : `${g} ≠ ${y}: <b>no</b>, il punto non sta sulla parabola.`}`,
  escala_q: [k => `L’area di un quadrato è y = x², dove x è il lato. Se il lato si moltiplica per ${k}, per quanto si moltiplica l’area?`, k => `Una pietra lasciata cadere percorre d = 4,9t² metri in t secondi. Se il tempo si moltiplica per ${k}, per quanto si moltiplica la distanza percorsa?`],
  escala_s: (k, v, what) => `Se ${v} si moltiplica per ${k}, ${v}² si moltiplica per ${k}² = ${k * k}: (${k}${v})² = ${k}² · ${v}² = ${k * k}${v}². ${cap(what)} si moltiplica per <b>${k * k}</b>. Non è una proporzionalità diretta: se lo fosse, si moltiplicherebbe solo per ${k}.`,
  graf_q: "Qual è l’equazione della parabola disegnata (stessa scala sui due assi)?",
  graf_s: (a, a4, up, E) => `Il vertice è (0; 0). Si apre verso ${up ? "l’alto" : "il basso"}, quindi a è ${up ? "positivo" : "negativo"}. Passa per il punto (1; ${a}) (e anche per (2; ${a4})): a = ${a}. È <b>${E}</b>.`,
};

// m8.frecrel
// [che cosa si lancia, l’evento (indicativo, congiuntivo), il contrario (congiuntivo)]
S.FR = {
  objs: [["una puntina da disegno", ["cade con la punta in su", "cada con la punta in su"], "cada di lato"], ["un tappo", ["cade a testa in giù", "cada a testa in giù"], "non cada a testa in giù"], ["un bicchiere di plastica", ["cade di lato", "cada di lato"], "non cada di lato"], ["un dado truccato", ["il 6 esce", "esca il 6"], "non esca il 6"], ["una moneta piegata", ["esce testa", "esca testa"], "esca croce"]],
  h_q: (o, N, ev, f) => `Si lancia ${o} ${volte(N)} ${et(ev[0])} ${volte(f)}. Stima la probabilità che ${ev[1]} (in forma decimale; arrotonda ai millesimi, se serve).`,
  h_s: (f, N, h) => `La frequenza relativa è f/N = ${f}/${N} ${ig(f, N)} ${h}. Con così tanti lanci è una buona stima: P ≈ <b>${h}</b>.`,
  contr_q: (o, N, ev, f, other) => `Si lancia ${o} ${volte(N)} ${et(ev[0])} ${volte(f)}. Stima la probabilità che ${other} (in forma decimale).`,
  contr_s: (f, N, h, r, other) => `Per l’evento osservato, P ≈ ${f}/${N} ${ig(f, N)} ${h}. La probabilità che ${other} è quella dell’evento contrario: 1 − ${h} = <b>${r}</b>.`,
  // [enunciato (N), casi favorevoli, casi possibili]
  esperado: [[N => `Si lancia un dado ${volte(N)}. Quante volte ci si aspetta che esca il 4?`, 1, 6], [N => `Si lancia un dado ${volte(N)}. Quante volte ci si aspetta che esca un numero pari?`, 1, 2],
    [N => `Si lancia un dado ${volte(N)}. Quante volte ci si aspetta che esca un multiplo di 3?`, 1, 3], [N => `Si lancia una moneta ${volte(N)}. Quante volte ci si aspetta che esca testa?`, 1, 2],
    [N => `Si lanciano due monete ${volte(N)}. Quante volte ci si aspetta che esca testa con tutte e due?`, 1, 4], [N => `La probabilità che un tappo cada a testa in giù è 0,35. Quante volte ci si aspetta che cada a testa in giù in ${nn(N)} lanci?`, 7, 20]],
  esp_q: (w, N) => w(N),
  esp_s: (N, a, b, r) => `Numero atteso = N · P(A) = ${N} · ${b === 20 ? "0,35" : `${a}/${b}`} = <b>${r}</b>. È un valore approssimato: nella realtà uscirà un numero vicino.`,
  vaso: ["di lato", "in piedi", "capovolto"],
  tres_q: (N, ns, j) => `Si lancia un bicchiere di plastica ${volte(N)}: cade di lato ${volte(ns[0])}, in piedi ${nn(ns[1])} e capovolto ${nn(ns[2])}. Stima la probabilità che cada <b>${["di lato", "in piedi", "capovolto"][j]}</b> (in forma decimale).`,
  tres_s: (w, f, N, p) => `P(${w}) ≈ ${f}/${N} ${ig(f, N)} <b>${p}</b>. La somma delle tre stime è 1.`,
  // [enunciato (N, f), probabilità, probabilità scritta]
  juicio: [[(N, f) => `Una moneta viene lanciata ${volte(N)} ed esce testa ${volte(f)}.`, 0.5, "0,5", "la moneta sarebbe truccata"], [(N, f) => `Un dado viene lanciato ${volte(N)} e il 6 esce ${volte(f)}.`, 1 / 6, "1/6 ≈ 0,167", "il dado sarebbe truccato"]],
  juicio_q: (w, N, f) => `${w(N, f)} Che cosa possiamo dire?`,
  juicio_o: ["Molto probabilmente c’è un trucco", "Con così pochi lanci non si può sapere", "Sembra normale: la frequenza relativa è molto vicina alla probabilità"],
  juicio_s: (c, f, N, h, p, obj) => [`La frequenza relativa è ${f}/${N} ${ig(f, N)} ${h}, molto lontana da ${p}. Con ${N} lanci una differenza così grande è molto sospetta: <b>molto probabilmente c’è un trucco</b> (${obj}).`,
    `La frequenza relativa è ${f}/${N} ${ig(f, N)} ${h}, un po’ lontana da ${p}, ma con così poche ripetizioni salta molto e un risultato così capita spesso: <b>non si può sapere</b>. Bisognerebbe ripetere l’esperimento molte più volte.`,
    `La frequenza relativa è ${f}/${N} ${ig(f, N)} ${h}, molto vicina a ${p}: con ${N} lanci <b>sembra normale</b>, come dice la legge dei grandi numeri.`][c],
  falacia_q: n => `Con una moneta non truccata è uscita testa ${volte(n)} di fila. Qual è la probabilità che al lancio successivo esca croce?`,
  falacia_o: ["0,5", "Più di 0,5", "Meno di 0,5"],
  falacia_s: "Il caso non «compensa»: la moneta non ha memoria e ogni lancio è indipendente da quelli precedenti. La probabilità è sempre <b>0,5</b>.",
};
// m8.lineal
S.LI = {
  sino: ["Sì", "No"],
  m_q: P => `La retta <b>y = mx</b> passa per il punto <b>${pt(P)}</b>. Quanto vale m?`,
  m_s: (y, x, m, E) => `In y = mx sostituisco le coordinate del punto: ${y} = m · ${x}, quindi m = y : x = ${y} : ${x} = <b>${m}</b>. La funzione è ${E}.`,
  tab_q: E => `Completa la tabella di valori della funzione <b>${E}</b>.`,
  tab_s: (m, list) => `Moltiplico ogni x per ${m}: ${list}. Nota che per x = 0 si avrebbe y = 0: la retta passa per l’origine.`,
  es_q: (xs, ys) => `In una tabella, ai valori x = ${pt(xs)} corrispondono y = ${pt(ys)}. È una funzione di proporzionalità diretta (y = mx)?`,
  inc_q: "Quale di queste rette è la più inclinata (la più ripida)?",
  inc2_q: "Quale di queste rette è la meno inclinata (la meno ripida)?",
  inc_s: (l, e, big) => `L’inclinazione dipende dal coefficiente angolare senza guardare il segno (il segno dice solo se la retta sale o scende): ${l}. Il valore ${big ? "maggiore" : "minore"} è quello di <b>${e}</b>.`,
  es_s: (q, yes, E) => `Calcolo i quozienti y : x: ${q}. ${yes ? `Sono tutti uguali: <b>sì</b>, è una proporzionalità diretta, ${E}.` : `Non sono uguali: <b>no</b>, non è una proporzionalità diretta (è una retta che non passa per l’origine).`}`,
};

// ═════ Frazioni, periodici, potenze, radici, percentuali e consumo ═════
const corta = (p, q, g) => p === q ? `il ${p} sopra e il ${q} sotto si semplificano`.replace(/il (8|11|80)\b/g, "l’$1") : `${p} e ${q} si dividono per ${g}`;
const simp = cuts => `(semplifico prima di moltiplicare: ${cuts.join("; ")})`;
// m8.frpot
S.FP = {
  corta, simp,
  q: e => `Calcola e scrivi il risultato come frazione ridotta ai minimi termini: <b>${e}</b>`,
  par: even => even ? "(esponente pari: positivo)" : "(esponente dispari: negativo)",
  par_: t => `Parentesi: ${t}.`,
  pot: t => `Potenza (si elevano il numeratore e il denominatore): ${t}.`,
  prod: t => `Prodotto: ${t}.`,
  coc: t => `Quoziente (si moltiplica per il reciproco): ${t}.`,
  resta: t => `Differenza: ${t}.`,
  suma: t => `Somma: ${t}.`,
  fin: r => `Risultato: <b>${r}</b>.`,
};
// m8.frprob
S.FB = {
  corta, simp,
  queda1: t => `Dopo la prima parte resta ${t} del totale.`,
  luego: t => `La seconda parte è una frazione di quello che resta (non del totale): ${t} del totale.`,
  queda2: t => `Alla fine resta ${t} del totale.`,
  fin: r => `Della paghetta ${vb(+String(r).split("/")[0], "resta", "restano")} <b>${fr(r)}</b>.`,
  frac_q: (nm, a, c) => `${nm} spende ${fr(a)} della sua paghetta per il cinema e ${fr(c)} di quello che ${pron(nm, "d")} resta per un libro. Quale frazione della paghetta ${pron(nm, "d")} resta? (Frazione ridotta ai minimi termini.)`,
  total_q: [(nm, a, c, r) => `${nm} spende ${fr(a)} dei suoi soldi per un paio di scarpe da ginnastica e ${fr(c)} di quello che ${pron(nm, "d")} resta per un videogioco. ${cap(pron(nm, "d"))} ${vb(r, "resta", "restano")} ancora ${r} €. Quanti soldi aveva all’inizio?`,
    (nm, a, c, r) => `${nm} legge ${fr(a)} di un libro il sabato e ${fr(c)} di quello che ${pron(nm, "d")} resta la domenica. ${cap(pron(nm, "d"))} ${vb(r, "manca", "mancano")} ancora ${qty(r, "pagina")}. Quante pagine ha il libro?`],
  total_s: (Q, r, qn, qd, j, tot, ctx) => { const u = n => ctx ? vb(n, "pagina", "pagine") : "€"; return `Se ${fr(Q)} del totale ${qn === 1 ? "corrisponde" : "corrispondono"} a ${r} ${u(r)}, ${qn === 1 ? "" : `1/${qd} corrisponde a ${r} : ${qn} = ${j} ${u(j)} e `}il totale (${qd}/${qd}) è ${qd} · ${j} = <b>${tot} ${u(tot)}</b>.`; },
  dep_q: (a, L, c) => `Un serbatoio è pieno ${uno1(a) ? `per ${a}` : `per ${fr(a)}`} della sua capacità. Se si ${vb(L, "aggiunge", "aggiungono")} ${qty(L, "litro")}, arriva ${frp("a", "a", c)} della capacità. Qual è la sua capacità, in litri?`,
  dep_s: (dt, D, L, dn, dd, j, tot, a, va, c, vc) => `${L === 1 ? "1 litro corrisponde" : `${cap(il(`${L} litri`, { pl: true }))} corrispondono`} alla differenza: ${dt} del serbatoio. ${dn === 1 ? "" : `1/${dd} corrisponde a ${L} : ${dn} = ${j} L. `}Capacità: ${dd} · ${j} = <b>${tot} L</b>. Controllo: ${fr(a)} di ${tot} ${uno1(a) ? "è" : "sono"} ${va} L; ${va} + ${L} = ${va + L}, e ${fr(c)} di ${tot} ${uno1(c) ? "è" : "sono"} ${vc} L. ✓`,
  clase_q: (N, a, c) => `In una classe di ${N} alunni, ${fr(a)} ${uno1(a) ? "va" : "vanno"} a scuola a piedi e ${fr(c)} in autobus; gli altri vanno in bici. Quanti alunni vanno in bici?`,
  clase_s: (st, rt, r, N, ans) => `A piedi o in autobus: ${st}. In bici: ${rt} della classe. ${r[0]}/${r[1]} di ${N}: ${N} : ${r[1]} · ${r[0]} = <b>${ans}</b> ${vb(ans, "alunno", "alunni")}.`,
};
// m8.periodico
S.PE = {
  q: x => `Scrivi il decimale periodico <b>${x}</b> come frazione ridotta ai minimi termini.`,
  puro_s: (x, k, p10, xb, big, E, M, diff, ans) => `Chiamo x = ${x} Il periodo ha ${qty(k, "cifra")}: moltiplico per ${p10}: ${p10}x = ${xb} Sottraggo, così la coda infinita sparisce: ${p10}x − x = ${E ? `${big} − ${E} = ` : ""}${diff}, cioè ${M}x = ${diff}. x = ${diff}/${M}${`${diff}/${M}` === ans ? "" : ` = ${ans}`}. Risultato: <b>${ans}</b>.`,
  mixto_s: (x, x10, p, xb, k, nb, n10, M, diff, ans) => `Chiamo x = ${x} Prima porto l’antiperiodo a sinistra della virgola: 10x = ${x10} Adesso il periodo ha ${qty(k, "cifra")}: moltiplico 10x per ${p / 10}: ${p}x = ${xb} Sottraggo: ${p}x − 10x = ${nb} − ${n10}, cioè ${M}x = ${diff}. x = ${diff}/${M}${`${diff}/${M}` === ans ? "" : ` = ${ans}`}. Risultato: <b>${ans}</b>.`,
  tipos: ["Limitato", "Periodico semplice", "Periodico misto"],
  tipo_q: f => `Senza fare la divisione, quale tipo di decimale dà la frazione <b>${f}</b>?`,
  tipo_s: (f, b, k, dtxt, c, dec) => `Prima semplifica! ${f} = ${b} (dividendo per ${k}). Adesso il denominatore è ${dtxt}: ${["ha solo i fattori 2 e 5 → <b>limitato</b>", "non ha né il 2 né il 5 → <b>periodico semplice</b>", "ha il 2 o il 5 e anche un altro fattore primo → <b>periodico misto</b>"][c]} (${b} = ${dec}). Se non semplifichi, ${il(String(k))} del denominatore ti inganna.`,
};
// m8.potprop
S.PP = {
  una_q: (e, b) => `Scrivi <b>${e}</b> come una sola potenza di ${b}. Qual è l’esponente?`,
  una_s: (sum, t, b) => `Stessa base: nel prodotto si sommano gli esponenti e nel quoziente si sottrae quello del divisore: ${sum} = ${neg(t)}. È ${b}<sup>${neg(t)}</sup>${t < 0 ? ` = 1/${b}${t < -1 ? `<sup>${-t}</sup>` : ""}` : ""}; l’esponente è <b>${neg(t)}</b>.`,
  base_s: (b, pasos, junto, sum, t) => `Prima scrivo tutto in base ${b}: ${pasos.join(" e ")} (potenza di una potenza: si moltiplicano gli esponenti). Resta ${junto} = ${b}<sup>${sum}</sup> = ${b}<sup>${neg(t)}</sup>. L’esponente è <b>${neg(t)}</b>.`,
  pot_s: (m, n, t, b) => `Potenza di una potenza: si moltiplicano gli esponenti, ${m} · ${n} = ${neg(t)}. È ${b}<sup>${neg(t)}</sup>; l’esponente è <b>${neg(t)}</b>.`,
  mismo_q: e => `Calcola <b>${e}</b> senza calcolare le due potenze una per una.`,
  mismo_s: (a, c, n, mul, base, v) => `Stesso esponente: si ${mul ? "moltiplicano" : "dividono"} le basi, ${mul ? `${a}<sup>${n}</sup> · ${c}<sup>${n}</sup> = (${a} · ${c})<sup>${n}</sup>` : `${a}<sup>${n}</sup> : ${c}<sup>${n}</sup> = (${a} : ${c})<sup>${n}</sup>`} = ${base}<sup>${n}</sup> = <b>${nn(v)}</b>.`,
};
// m8.raizaprox
S.RA = {
  q: n => `Calcola √${n} per tentativi, con una cifra decimale <b>per difetto</b> (senza arrotondare). Puoi usare la calcolatrice per i quadrati.`,
  s: (n, a, a2, a1, a12, lo, lo2, hi, hi2) => `Prima gli interi: ${a}² = ${a2} e ${a1}² = ${a12}, quindi √${n} sta tra ${a} e ${a1}. Adesso i decimi: ${lo}² = ${lo2} (è poco) e ${hi}² = ${hi2} (è troppo). Per difetto, √${n} ≈ <b>${lo}</b> (e per eccesso, ${hi}).`,
  ex_q: e => `Calcola <b>${e}</b>.`,
  fr_q: "(Scrivi il risultato sotto forma di frazione.)",
  dec_s: (x, x2, trap) => `Cerco un numero che al quadrato dia ${x2}: ${x}² = ${x} · ${x} = ${x2}, quindi la radice è <b>${x}</b>. (Conta le cifre decimali: quando si eleva al quadrato, raddoppiano. Per questo √${trap} non è ${x}.)`,
  fr_s: (p, q, p2, q2) => `Radice del numeratore e del denominatore: √${p2} = ${p} e √${q2} = ${q}, quindi √(${p2}/${q2}) = <b>${p}/${q}</b>. Controllo: (${p}/${q})² = ${p2}/${q2}. ✓`,
  cub_s: (r, rp, c) => `Cerco un numero che al cubo dia ${c}: ${rp}³ = ${rp} · ${rp} · ${rp} = ${c}. La radice cubica è <b>${r}</b>${String(c).startsWith("−") ? " (le radici cubiche dei numeri negativi esistono e sono negative)" : ""}.`,
};
// m8.polvocab
S.PV2 = {
  sino: ["Sì", "No"],
  gr_q: p => `Qual è il grado del polinomio <b>${p}</b>?`,
  gr_s: (l, g) => `Il grado di un polinomio è il maggiore dei gradi dei suoi termini (anche se non è scritto per primo): ${l}. Il maggiore è <b>${g}</b>.`,
  mo_q: m => `Qual è il grado del monomio <b>${m}</b>?`,
  mo_s: (m, l, s, g) => `Il grado di un monomio è la somma degli esponenti di tutte le sue lettere (${pt(l)}): ${s} = <b>${g}</b>. Il coefficiente non conta.`,
  val_q: (p, a) => `Calcola P(${a}) se P(x) = <b>${p}</b>.`,
  val_s: (a, s, v, r) => `Sostituisco x con ${a}, tra parentesi se è negativo, e rispetto l’ordine delle operazioni (prima le potenze): ${s} = ${v} = <b>${neg(r)}</b>.`,
  raiz_q: (a, p) => `x = ${a} è una radice (o zero) del polinomio <b>${p}</b>?`,
  raiz_s: (a, s, v, r) => `Calcolo P(${a}): ${s} = ${v} = ${neg(r)}. ${r === 0 ? "Il risultato è 0: <b>sì</b>, è una radice (il polinomio si annulla per quel numero)." : `Il risultato non è 0: <b>no</b>, non è una radice.`}`,
};
// m8.pcvar
S.PV = {
  // [che cosa, unità, valori iniziali, con i centesimi?]
  ctx: [["L’affitto di un appartamento", "€", [400, 500, 600, 750, 800, 1000, 1200], 0], ["Il prezzo di un biglietto", "€", [8, 10, 12, 15, 20, 25, 40], 1], ["La popolazione di un paese", "abitanti", [500, 1200, 2000, 2500, 4000, 8000], 0],
    ["Il numero di visite di un sito web", "visite", [200, 500, 1200, 2000, 5000], 0], ["Il prezzo di un chilo d’olio", "€", [4, 5, 6, 8, 10], 1], ["Il numero di soci di un club", "soci", [40, 60, 80, 120, 200, 250], 0]],
  q: (o, A, B, u) => `${o} passa da ${A} a ${B} ${u}. Qual è la variazione percentuale? (Scrivi il numero; negativo se c’è una diminuzione.)`,
  s: (A, B, i, p) => `Fattore di variazione: finale : iniziale = ${B} : ${A} = ${i}. ${p > 0 ? `È maggiore di 1: c’è un aumento, (${i} − 1) · 100 = <b>${p}%</b>.` : `È minore di 1: c’è una diminuzione, (1 − ${i}) · 100 = ${-p}%, cioè <b>${neg(p)}%</b>.`}${p >= 100 ? ` Più del 100%! Raddoppiare significa aumentare del 100%; triplicare, del 200%.` : ""}`,
  pp_ctx: [["Il tasso di disoccupazione"], ["La percentuale di alunni che vanno in bici"], ["L’umidità dell’aria"], ["La percentuale di voti di un partito"]],
  pp_q: (w, a, b) => `${w} passa ${da(`${a}%`)} ${al(`${b}%`)}. Qual è la variazione in punti percentuali? E qual è la variazione percentuale? (Negativa se c’è una diminuzione.)`,
  pp_f: ["Punti percentuali", "Variazione percentuale"],
  pp_s: (a, b, d, p) => `Punti percentuali: la differenza tra le due percentuali, ${b} − ${a} = <b>${neg(d)}</b> ${vb(Math.abs(d), "punto", "punti")}. Variazione percentuale: quella differenza rispetto al valore iniziale, ${neg(d)} : ${a} = ${dz(d / a)}, cioè <b>${dz(p)}%</b>. Non è la stessa cosa: ${Math.abs(d) === 1 ? "1 punto" : `${Math.abs(d)} punti`} su ${a} ${vb(Math.abs(d), "corrisponde", "corrispondono")} ${al(`${dz(Math.abs(p))}%`)} del valore iniziale.`,
};
// m8.consumo
S.CO = {
  prods: [["Il caffè", "kg", "g"], ["Il riso", "kg", "g"], ["Il detersivo liquido", "L", "mL"], ["L’olio", "L", "mL"], ["La farina", "kg", "g"], ["Il succo di frutta", "L", "mL"]],
  pu_q: (p, s1, e1, s2, e2, U) => `${p} si vende in due formati: ${s1} a ${e1} € e ${s2} a ${e2} €. Quanti euro ${U === "kg" ? "al chilo" : "al litro"} costa il formato più conveniente?`,
  pu_s: (rows, U, win, best) => `Prezzo unitario (${U === "kg" ? "al chilo" : "al litro"}) = prezzo : quantità (in ${U}). ${rows.map(([e, q, k]) => `${e} : ${q} = ${k} €/${U}`).join("; ")}. Conviene di più il formato da ${win}: <b>${best} €/${U}</b>.`,
  of_q: [p => `Un’offerta dice: «${p}% di sconto sulla 2ª unità». Se compri due unità, quale percentuale di sconto ottieni sul totale?`,
    (n, m) => `A quale percentuale di sconto corrisponde l’offerta «${n}×${m}» (prendi ${n} e paghi ${m})? (Arrotonda ai decimi, se serve.)`,
    g => `Uno shampoo ha «${g}% gratis» allo stesso prezzo. A quale percentuale di sconto corrisponde? (Arrotonda ai decimi, se serve.)`],
  of_s: [(p, f, t, s, d) => `Per 2 unità paghi 1 + ${f} = ${t}. Risparmi ${s} su 2: ${s} : 2 = ${dz(+s.replace(",", ".") / 2)}, cioè ${il(`<b>${d}%</b>`)} (non ${il(`${p}%`)}).`,
    (n, m, d) => `Prendi ${n} e paghi ${m}: non paghi ${n - m} unità ogni ${n}. ${n - m}/${n} ${ig(n - m, n)} ${d}%, quindi lo sconto è ${di(`<b>${d}%</b>`)}.`,
    (g, t, d) => `Con gli stessi soldi prendi ${t} invece di 100: quello che pagheresti per ${il(String(g), { pl: true })} in regalo è ${g}/${t} del totale, cioè ${g * 1000 % t ? "circa " : ""}${il(`<b>${d}%</b>`)} di sconto (non ${il(`${g}%`)}).`],
  pl_q: (C, n, q) => `Un computer costa ${C} € in contanti oppure ${n} rate da ${q} €. Quale percentuale in più si paga a rate?`,
  pl_s: (n, q, T, C, D, i, p) => `A rate: ${n} · ${q} = ${T} €. Paghi ${T} − ${C} = ${D} € in più. Rispetto al prezzo in contanti: ${D} : ${C} = ${i}, cioè ${il(`<b>${p}%</b>`)} in più.`,
  tar: [["Una palestra", "Un’altra", "di quota d’iscrizione"], ["Un operatore telefonico", "Un altro", "di attivazione"], ["Una scuola di musica", "Un’altra", "di quota d’iscrizione"], ["Una piscina", "Un’altra", "di quota d’iscrizione"]],
  ta_q: (w, a, b, F) => `${w[0]} chiede ${a} € al mese. ${w[1]} chiede ${b} € al mese più ${F} € ${w[2]} (si paga una volta sola). Dopo quanti mesi le due offerte costano lo stesso in tutto?`,
  ta_s: (a, b, F, d, m) => `Con x mesi, la prima offerta costa ${a}x e la seconda ${b}x + ${F}. Uguaglio: ${a}x = ${b}x + ${F} → ${cx1(d)}x = ${F} → x = ${F} : ${d} = <b>${m}</b> ${vb(m, "mese", "mesi")}. Da lì in poi conviene di più la seconda, perché ogni mese costa ${d} € in meno.`,
};
// m8.formula (e i passaggi della formula in m8.segundo e m8.ecproblema)
S.FO = {
  fs_abc: (a, b, c) => `a = ${a}, b = ${b}, c = ${c}.`,
  fs_D: (pb, pa, pc, b2, ac4, D) => `Discriminante: Δ = b² − 4ac = ${pb}² − 4 · ${pa} · ${pc} = ${b2} ${ac4 < 0 ? "+" : "−"} ${Math.abs(ac4)} = ${neg(D)}.`,
  fs_doble: (nb, den, r) => `Δ = 0: c’è una sola soluzione (doppia), x = −b/(2a) = ${nb}/${den} = <b>${r}</b>.`,
  fs_x: (nb, sD, den, f1, r1, f2, r2) => `√Δ = ${sD}. x = (−b ± √Δ)/(2a) = (${nb} ± ${sD})/${den}: x₁ = (${nb} + ${sD})/${den} = ${f1} = <b>${r1}</b>; x₂ = (${nb} − ${sD})/${den} = ${f2} = <b>${r2}</b>.`,
  fs_neg: p => `a è negativo: moltiplico tutta l’equazione per −1, le soluzioni non cambiano: ${p} = 0.`,
  fs_simp: (g, p) => `Tutti i coefficienti sono multipli di ${g}: divido per ${g}: ${p} = 0.`,
  r_q: (p, dec) => `Risolvi l’equazione <b>${p} = 0</b>.${dec ? " (Una soluzione non è intera: scrivila in forma decimale e separa le due soluzioni con un punto e virgola.)" : ""}`,
  hint_pc: "Scrivi le soluzioni separate da un punto e virgola, per esempio 1,5; −3.",
  n_q: p => `Quante soluzioni ha l’equazione <b>${p} = 0</b>? (Calcola il discriminante.)`,
  n_o: ["Due soluzioni distinte", "Una soluzione (doppia)", "Nessuna soluzione"],
  n_s: (a, b, c, pb, pa, pc, b2, ac4, D, caso) => `a = ${a}, b = ${b}, c = ${c}. Δ = b² − 4ac = ${pb}² − 4 · ${pa} · ${pc} = ${b2} ${ac4 < 0 ? "+" : "−"} ${Math.abs(ac4)} = ${neg(D)}. ` +
    [`Δ è positivo: <b>due soluzioni distinte</b> (√Δ si può sommare e sottrarre).`, `Δ = 0: <b>una soluzione</b> (doppia), perché sommare o sottrarre √0 è lo stesso.`, `Δ è negativo: <b>nessuna soluzione</b>, perché la radice quadrata di un numero negativo non esiste.`][caso],
};
// m8.ecden
S.ED = {
  q: e => `Risolvi l’equazione <b>${e}</b>. (Se la soluzione non è intera, scrivila sotto forma di frazione.)`,
  hint: "Scrivi un numero intero o una frazione, per esempio 5 o 2/5.",
  s: (dens, M, divs, mul, minus, ex, agr, X, div) => `mcm(${pt(dens)}) = ${M}. Moltiplico ogni termine per ${M} (${pt(divs)}): ${mul}. Tolgo le parentesi${minus ? " (un meno davanti cambia tutti e due i segni dentro la parentesi)" : ""}: ${ex}. Porto le x da una parte e i numeri dall’altra, cambiando segno ai termini che sposto: ${agr === `x = ${X}` ? `<b>${agr}</b>.` : `${agr}. ${div ? `x = ${div} = ` : ""}<b>${div ? X : `x = ${X}`}</b>.`}`,
};
// m8.ecproblema
S.EP = {
  ed_q: (k, n, m) => `L’età di un padre è ${quella(k)} di suo figlio. Tra ${qty(n, "anno")} sarà ${mult(m)}${m > 4 ? " quella del figlio" : ""}. Quanti anni ha il figlio adesso?`,
  ed_s: (k, n, m, km, d, x, kx) => `Incognita: x = età del figlio adesso; il padre ha ${k}x anni. Tra ${qty(n, "anno")}: il figlio, x + ${n}; il padre, ${k}x + ${n}. Equazione: ${k}x + ${n} = ${m}(x + ${n}). Risolvo: ${k}x + ${n} = ${m}x + ${m * n} → ${cx1(km)}x = ${m * n} − ${n} = ${km === 1 ? "" : `${d} → x = `}<b>${x}</b> ${vb(x, "anno", "anni")}. Controllo: adesso ${x} e ${kx} anni; tra ${qty(n, "anno")}, ${x + n} e ${kx + n}, e ${kx + n} = ${m} · ${x + n}. ✓`,
  re_q: (A, d) => `Un orto rettangolare ha l’area di ${A} m² e la sua lunghezza misura ${d} m in più della larghezza. Quanti metri misura la larghezza?`,
  re_s: (d, A, D, sD, x, _, x2, L) => `Incognita: x = larghezza; la lunghezza è x + ${d}. Equazione: x(x + ${d}) = ${A}, cioè x² + ${cx1(d)}x − ${A} = 0. Δ = ${d}² + 4 · ${A} = ${D}, √${D} = ${sD}. x = (−${d} ± ${sD})/2: x₁ = ${x}, x₂ = ${neg(x2)} (non va bene: la misura di un lato non può essere negativa). Larghezza: <b>${x} m</b> (e lunghezza ${L} m). Controllo: ${x} · ${L} = ${A}. ✓`,
  co_q: P => `Il prodotto di due numeri naturali consecutivi è ${P}. Qual è il minore?`,
  co_s: (P, D, sD, x, x2) => `Incognita: x = il minore; il successivo è x + 1. Equazione: x(x + 1) = ${P}, cioè x² + x − ${P} = 0. Δ = 1 + 4 · ${P} = ${D}, √${D} = ${sD}. x = (−1 ± ${sD})/2: x₁ = ${x}, x₂ = ${neg(x2)} (non va bene: non è naturale). Il minore è <b>${x}</b>. Controllo: ${x} · ${x + 1} = ${P}. ✓`,
  cu_q: (k, N) => `Se al quadrato di un numero naturale sottrai ${k === 1 ? "il numero stesso" : k === 2 ? "il suo doppio" : "il suo triplo"}, ottieni ${N}. Qual è il numero?`,
  cu_s: (k, N, D, sD, x, x2) => `Incognita: x. Equazione: x² − ${cx1(k)}x = ${N}, cioè x² − ${cx1(k)}x − ${N} = 0. Δ = ${k}² + 4 · ${N} = ${D}, √${D} = ${sD}. x = (${k} ± ${sD})/2: x₁ = ${x}, x₂ = ${neg(x2)} (non va bene: non è naturale). Il numero è <b>${x}</b>. Controllo: ${x}² − ${k === 1 ? "" : `${k} · `}${x} = ${x * x} − ${k * x} = ${N}. ✓`,
};
// m8.sistema, m8.sissus, m8.sisigu, m8.sisred
S.SI = {
  por: ["(Risolvi per sostituzione.)", "(Risolvi con il metodo del confronto.)", "(Risolvi per riduzione.)"],
  desp: (v, k, s) => `Ricavo ${v} dalla ${k ? "seconda" : "prima"} equazione (il suo coefficiente è ${s < 0 ? "−1" : "1"}):`,
  sust: o => `Sostituisco nella ${o ? "seconda" : "prima"}:`,
  vuelve: "Torno all’equazione già ricavata:",
  comp: "Controllo:",
  mult: (i, m, eq) => `Moltiplico la ${i ? "seconda" : "prima"} equazione per ${m}: ${eq}.`,
  resta: "I coefficienti sono uguali: sottraggo membro a membro (prima meno seconda):",
  suma: "I coefficienti sono opposti: addiziono membro a membro:",
  esdecir: "cioè",
  en1: "Sostituisco nella prima equazione:",
  en1y: "Sostituisco nella prima espressione:",
  ya: "Nelle due equazioni la y è già ricavata:",
  desp2: "Ricavo y dalle due equazioni:",
  iguala: "Uguaglio le due espressioni di y:",
};
// m8.pitplano
S.PL = {
  diag: "La diagonale è l’ipotenusa:", lado: "Il lato è l’ipotenusa:",
  hip: (t, a, b, a2, b2, c, u) => `${t} ${a}² + ${b}² = ${a2} + ${b2} = ${a2 + b2}, quindi misura √${a2 + b2} = <b>${c} ${u}</b>.`,
  iso: m => `L’altezza divide la base a metà (${m} cm): si forma un triangolo rettangolo che ha per ipotenusa il lato obliquo.`,
  esc: "La scala è l’ipotenusa e l’altezza è un cateto (si sottrae):",
  cat: (c, a, c2, a2, b, u) => `cateto² = ${c}² − ${a}² = ${c2} − ${a2} = ${c2 - a2}, quindi il cateto misura √${c2 - a2} = <b>${b} ${u}</b>.`,
  rombo_q: (D, d) => `Un rombo ha le diagonali di ${D} cm e ${d} cm. Quanto misura il suo lato?`,
  rombo: (p, q) => `Le diagonali di un rombo si incontrano ad angolo retto nel loro punto medio: con il lato formano un triangolo rettangolo con i cateti di ${p} cm e ${q} cm (le metà delle diagonali).`,
  dist_q: (A, B) => `Qual è la distanza tra i punti A${pt(A)} e B${pt(B)}?`,
  dist: (dx, dy, a, b, s, c) => `I cateti sono le differenze delle coordinate: per la x, ${dx}; per la y, ${dy} (se il risultato è negativo non importa, perché si eleva al quadrato). d² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${s}, quindi d = √${s} = <b>${c}</b>.`,
  equi_q: l => `Calcola l’altezza di un triangolo equilatero con il lato di ${l} cm. (Usa la calcolatrice per la radice e arrotonda ai decimi.)`,
  hex_q: l => `Calcola l’apotema di un esagono regolare con il lato di ${l} cm. (Usa la calcolatrice per la radice e arrotonda ai decimi.)`,
  equi: "L’altezza cade nel punto medio della base: si forma un triangolo rettangolo che ha per ipotenusa il lato e per cateto la metà del lato.",
  hex: l => `Un esagono regolare è formato da 6 triangoli equilateri con il lato di ${l} cm, e l’apotema è l’altezza di uno di loro: ipotenusa ${l} cm e cateto ${dz(l / 2)} cm (la metà del lato).`,
  cat2: (l, m, l2, m2, h2, d3, v) => `h² = ${l}² − ${m}² = ${l2} − ${m2} = ${h2}, quindi h = √${h2} = ${d3}… ≈ <b>${v} cm</b>.`,
};
// m8.pitesp
const ap = v => v === "g" ? "a" : v;   // cono: il generatore scrive g; in italiano l’apotema (generatrice) è a
S.PE3 = {
  caja: (a, b, c, a2, b2, c2, s, d) => `Teorema di Pitagora nello spazio: D² = ${a}² + ${b}² + ${c}² = ${a2} + ${b2} + ${c2} = ${s}, quindi D = √${s} = <b>${d} cm</b>.`,
  cono_g_q: (r, h) => `Un cono ha il raggio di ${r} cm e l’altezza di ${h} cm. Quanto misura il suo apotema (la generatrice)?`,
  cono_h_q: (g, r) => `Un cono ha l’apotema (la generatrice) di ${g} cm e il raggio di ${r} cm. Quanto misura la sua altezza?`,
  cono: "L’altezza h, il raggio r e l’apotema a formano un triangolo rettangolo, e l’apotema è l’ipotenusa.",
  hip3: (v, a, b, a2, b2, c, u) => `${ap(v)}² = ${a}² + ${b}² = ${a2} + ${b2} = ${a2 + b2}, quindi ${ap(v)} = √${a2 + b2} = <b>${c} ${u}</b>.`,
  cat3: (v, c, a, c2, a2, b) => `${ap(v)}² = ${c}² − ${a}² = ${c2} − ${a2} = ${c2 - a2}, quindi ${ap(v)} = √${c2 - a2} = <b>${b} cm</b>.`,
  pir_q: (L, h) => `Una piramide a base quadrata ha il lato di base di ${L} m e l’altezza di ${h} m. Quanto misura l’apotema della piramide (l’altezza di ogni faccia laterale)?`,
  pir: p => `L’altezza della piramide, l’apotema di base (in un quadrato è la metà del lato: ${p} m) e l’apotema della piramide, a′, formano un triangolo rettangolo; a′ è l’ipotenusa.`,
  cabe_q: (L, a, b, c) => `Un’asticella di ${L} cm entra in una scatola di ${a} × ${b} × ${c} cm (si può mettere inclinata)?`,
  cabe: (a, b, c, a2, b2, c2, s, D, L, ok) => `La lunghezza massima che ci entra è la diagonale: D² = ${a}² + ${b}² + ${c}² = ${a2} + ${b2} + ${c2} = ${s}, quindi D = √${s} ≈ ${D} cm (con la calcolatrice). L’asticella misura ${L} cm, ${ok ? "meno" : "più"} della diagonale: <b>${ok ? "sì, ci entra" : "no, non ci entra"}</b>.`,
};
// m8.trisem
S.TS = {
  ang_q: (a, b, c, g) => `Un triangolo ha due angoli di ${a}° e ${b}°. Un altro ha due angoli di ${c}° e ${g}°. Sono simili?`,
  ang_s: (a, b, c, g, yes) => `Il terzo angolo del primo misura 180° − ${a}° − ${b}° = ${c}°: i suoi angoli sono ${a}°, ${b}° e ${c}°. ${yes ? `Il secondo ha ${b}° e ${g}°, due angoli uguali a quelli del primo: <b>sì</b>, sono simili (nei triangoli bastano due angoli uguali).` : `Il secondo ha un angolo di ${g}°, che non è nessuno di quelli: <b>no</b>, non sono simili.`}`,
  lad_q: (p, q) => `Un triangolo con i lati di ${pt(p)} cm e un altro con i lati di ${pt(q)} cm sono simili?`,
  lad_s: (l, yes) => `Divido ogni lato del secondo per il lato corrispondente del primo (il maggiore con il maggiore…): ${l}. ${yes ? "I tre rapporti sono uguali: i lati sono proporzionali e i triangoli <b>sono simili</b>." : "I rapporti non sono uguali: i triangoli <b>non sono simili</b>."}`,
  tal_q: (AD, DB, AE) => `In un triangolo ABC, una parallela a BC taglia AB in D e AC in E. Se AD = ${AD} cm, DB = ${DB} cm e AE = ${AE} cm, quanto misura EC?`,
  tal_s: (AD, DB, AE, k, EC) => `Teorema di Talete: AE/AD = EC/DB. Rapporto: AE : AD = ${AE} : ${AD} = ${k}. Quindi EC = DB · ${k} = ${DB} · ${k} = <b>${EC} cm</b>.`,
  de_q: (AD, DB, BC) => `In un triangolo ABC, una parallela a BC taglia AB in D e AC in E. Se AD = ${AD} cm, DB = ${DB} cm e BC = ${BC} cm, quanto misura DE?`,
  de_s: (AD, DB, AB, BC, DE) => `I triangoli ADE e ABC sono simili (DE è parallela a BC). Attenzione: il lato corrispondente ad AD è tutto AB, AB = ${AD} + ${DB} = ${AB} cm, non DB. DE/BC = AD/AB: DE = ${BC} · ${AD}/${AB} = <b>${DE} cm</b>.`,
};
// m8.escala
S.ES = {
  hab_q: (n, a, b) => `Sulla pianta di una casa in scala 1:${n}, una stanza rettangolare misura ${a} cm × ${b} cm. Quanti metri quadrati ha nella realtà?`,
  hab_s: (n, a, b, A, B, Am, Bm, ar) => `Dalla pianta alla realtà, ogni lunghezza si moltiplica per ${n}: ${a} · ${n} = ${A} cm = ${Am} m e ${b} · ${n} = ${B} cm = ${Bm} m. Area: ${Am} · ${Bm} = <b>${ar} m²</b>.`,
  sup_q: (n, s) => `Su una pianta in scala 1:${n}, un giardino occupa ${s} cm². Quanti metri quadrati ha nella realtà?`,
  sup_s: (n, s, n2, c, m) => `Le lunghezze si moltiplicano per ${n}, quindi le aree si moltiplicano per ${n}² = ${n2}: ${s} · ${n2} = ${c} cm². Siccome 1 m² = 10.000 cm², l’area è ${c} : 10.000 = <b>${m} m²</b>.`,
  maq_q: (n, V) => `Il modellino di una cisterna in scala 1:${n} ha il volume di ${V} cm³. Quanti metri cubi ha la cisterna vera?`,
  maq_s: (n, V, n3, c, m) => `Le lunghezze si moltiplicano per ${n}, quindi i volumi si moltiplicano per ${n}³ = ${n3}: ${V} · ${n3} = ${c} cm³. Siccome 1 m³ = 1.000.000 cm³, il volume è ${c} : 1.000.000 = <b>${m} m³</b>.`,
  amp_q: (n, d) => `Il disegno di un insetto in scala ${n}:1 (di ingrandimento) misura ${d} cm. Quanti millimetri misura l’insetto vero?`,
  amp_s: (n, d, mm, r) => `Scala ${n}:1: il disegno è ${n} volte più grande della realtà, quindi si divide per ${n}. ${d} cm = ${mm} mm; ${mm} : ${n} = <b>${r} mm</b>.`,
};
// m8.poliedros
const ELN = ["facce", "vertici", "spigoli"], QT = ["Quante", "Quanti", "Quanti"];
S.PO = {
  el_q: (pir, n, el) => `${QT[el]} ${ELN[el]} ha ${pir ? "una piramide" : "un prisma"} che ha per base un poligono di ${n} lati?`,
  el_s: (pir, n, el, v) => pir
    ? [`La base e ${n} facce laterali (triangoli): ${n} + 1 = <b>${v}</b>.`, `${cap(il(String(n), { pl: true }))} della base e il vertice della piramide, in alto: ${n} + 1 = <b>${v}</b>.`, `${n} spigoli di base e ${n} laterali, che arrivano al vertice della piramide: 2 · ${n} = <b>${v}</b>.`][el]
    : [`Le due basi e ${n} facce laterali (rettangoli, se il prisma è retto): ${n} + 2 = <b>${v}</b>.`, `${n} vertici in ogni base: 2 · ${n} = <b>${v}</b>.`, `${n} spigoli in ogni base e ${n} laterali: 3 · ${n} = <b>${v}</b>.`][el],
  eu_q: (miss, C, V, A) => `Un poliedro (senza buchi) ha ${[`${V} vertici e ${A} spigoli`, `${C} facce e ${A} spigoli`, `${C} facce e ${V} vertici`][miss]}. ${QT[miss]} ${ELN[miss]} ha, secondo la formula di Eulero?`,
  eu_s: (miss, C, V, A) => `Formula di Eulero: F + V = S + 2. ` + [
    `Sostituisco: F + ${V} = ${A} + 2, cioè F + ${V} = ${A + 2}. Ricavo: F = ${A + 2} − ${V} = <b>${C}</b> facce.`,
    `Sostituisco: ${C} + V = ${A} + 2, cioè ${C} + V = ${A + 2}. Ricavo: V = ${A + 2} − ${C} = <b>${V}</b> vertici.`,
    `Sostituisco: ${C} + ${V} = S + 2, cioè ${C + V} = S + 2. Ricavo: S = ${C + V} − 2 = <b>${A}</b> spigoli.`][miss] + " (La formula dà il numero, ma non dice quale poliedro è: ce ne possono essere diversi.)",
  cil_q: (a, b) => `Un rettangolo di ${a} cm × ${b} cm ruota intorno al lato di ${a} cm. Quanto misura il raggio del cilindro che si ottiene?`,
  cil_s: (a, b) => `Il lato intorno a cui ruota (${a} cm) è l’asse: è l’altezza del cilindro. L’altro lato, perpendicolare all’asse, descrive la base: il raggio misura <b>${b} cm</b>.`,
  con_q: (a, b, g) => `Un triangolo rettangolo con i cateti di ${a} cm e ${b} cm ruota intorno al cateto di ${a} cm. Quanto misura ${g ? "l’apotema (la generatrice)" : "il raggio di base"} del cono che si ottiene?`,
  con_s: (a, b, c, g) => `Il cateto intorno a cui ruota (${a} cm) è l’asse: è l’altezza del cono. L’altro cateto è il raggio di base, ${b} cm.` + (g ? ` L’apotema a è l’ipotenusa: a² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, quindi a = √${c * c} = <b>${c} cm</b>.` : ` Il raggio misura <b>${b} cm</b>.`),
  // [nome, facce in ogni vertice, poligono, angolo]
  reg: [["tetraedro", 3, "triangoli equilateri", 60], ["cubo", 3, "quadrati", 90], ["ottaedro", 4, "triangoli equilateri", 60], ["dodecaedro", 3, "pentagoni regolari", 108], ["icosaedro", 5, "triangoli equilateri", 60]],
  reg_q: n => `Quante facce si incontrano in ogni vertice di ${un(n)}${n === "cubo" ? "" : " regolare"}?`,
  reg_s: (n, k, pol, ang, s) => `Le facce ${il(n, { p: "di" })} sono dei ${pol}, con gli angoli di ${ang}°. In ogni vertice se ne incontrano <b>${k}</b>: ${k} · ${ang}° = ${s}°, meno di 360° (con 360° o più, il vertice non si potrebbe chiudere).`,
};
// m8.funcar
S.FC = {
  iv: (a, b) => `]${a}; ${b}[`,
  pt: (a, b) => `(${a}; ${b})`,
  int_q: up => `Osserva il grafico. In quale intervallo la funzione è <b>${up ? "crescente" : "decrescente"}</b>?`,
  int_s: (up, iv, x1, y1, x2, y2) => `Leggo da sinistra a destra: tra x = ${x1} e x = ${x2} il grafico ${up ? "sale" : "scende"} (da y = ${y1} a y = ${y2}): la funzione è ${up ? "crescente" : "decrescente"} in <b>${iv}</b>. Gli intervalli si indicano con i valori della <b>x</b>, non della y.`,
  de: (a, b) => `Da ${a} a ${b}`,
  rec_q: "Osserva il grafico (è disegnato tutto, da x = 0 a x = 8). Qual è l’insieme immagine?",
  rec_s: (a, b) => `L’insieme immagine è formato dai valori che assume la <b>y</b>: il punto più basso del grafico è all’altezza ${a} e il più alto all’altezza ${b}. Insieme immagine: <b>da ${a} a ${b}</b>. (Da 0 a 8 è il dominio, cioè i valori della x.)`,
  max_q: "Osserva il grafico. In quale punto la funzione ha il suo massimo?",
  max_s: (x, y) => `La funzione cresce fino a x = ${x} e poi decresce: il punto più alto è <b>(${x}; ${y})</b>. Il massimo è un punto (x; y); ${y} è solo il valore massimo, la y.`,
  cx_q: e => `Per quale valore di x il grafico di <b>y = ${e}</b> incontra l’asse x?`,
  cx_s: (e, a, b, x) => `Sull’asse x l’altezza è 0: pongo y = 0. ${e} = 0 → ${a === 1 ? "" : `${a === -1 ? "−" : neg(a)}x = ${neg(-b)} → `}x = ${a === 1 ? "" : `${neg(-b)} : ${a < 0 ? `(${neg(a)})` : a} = `}<b>${neg(x)}</b>. Incontra l’asse x in (${neg(x)}; 0).`,
};
// m8.afin: [contesto, q possibili, m possibili]
const AFQ = [
  (n, m) => { const c2 = v => String(v).replace(/^(\d+,\d)$/, x => x + "0"); return `Un taxi chiede ${c2(n)} € alla partenza e ${c2(m)} € per ogni chilometro.`; },
  (n, m) => `Una piattaforma di video chiede ${n} € di attivazione e ${m} € al mese.`,
  (n, m) => `Un serbatoio contiene ${n} litri d’acqua e perde ${m} litri all’ora.`,
  (n, m) => `Una candela è alta ${n} cm e si consuma di ${m} cm ogni ora.`,
  (n, m) => `Un idraulico chiede ${n} € per la chiamata e ${m} € per ogni ora di lavoro.`];
const AFX = [["i chilometri", "il prezzo (in €)", "chilometro"], ["i mesi", "la spesa totale (in €)", "mese"], ["le ore", "i litri che restano", "ora"], ["le ore", "l’altezza della candela (in cm)", "ora"], ["le ore", "il prezzo (in €)", "ora"]];
S.AF = {
  mn_n: "q",   // ordinata all’origine
  ctx: [[0, [2.5, 3, 3.5, 4], [1, 1.2, 1.5, 2]], [1, [5, 10, 15], [8, 10, 12]], [2, [100, 120, 150, 200], [-5, -8, -10]], [3, [20, 24, 30], [-1.5, -2]], [4, [20, 30, 40], [15, 20, 25]]],
  f_q: (c, n, m) => `${AFQ[c](n, m)} Indico con x ${AFX[c][0]} e con y ${AFX[c][1]}.`,
  f0_q: "Quale formula corrisponde?",
  f_s: (c, n, m, E) => `All’inizio (x = 0), y vale ${n}: è l’ordinata all’origine, q = ${n}. A ogni ${AFX[c][2]}, y ${m.startsWith("−") ? `diminuisce di ${m.slice(1)}` : `aumenta di ${m}`}: il coefficiente angolare è m = ${m}. Formula: <b>${E}</b>.`,
  y_q: (c, x) => `Quanto vale y quando x = ${x}?`,
  y_s: (E, x, m, n, y) => `La formula è ${E}. Sostituisco x = ${x}: y = ${m} · ${x} + ${n} = <b>${y}</b>.`,
  x_q: (c, y) => `Per quale valore di x si ha y = ${y}?`,
  x_s: (E, y, m, n, d, x) => { const k = m === "1" ? "" : m === "−1" ? "−" : m; return `La formula è ${E}. Pongo y = ${y}: ${y} = ${k}x + ${n} → ${k}x = ${y} − ${n} = ${k ? `${d} → x = ${d} : ${m.startsWith("−") ? `(${m})` : m} = ` : ""}<b>${x}</b>.`; },
  mn_q: e => `Quali sono il coefficiente angolare (m) e l’ordinata all’origine (q) della retta <b>${e}</b>?`,
  mn_s: (e, m, n) => `Prima ordino: y = ${e}. Il coefficiente angolare è il numero che moltiplica la x: <b>m = ${neg(m)}</b>; l’ordinata all’origine è il termine senza x: <b>q = ${neg(n)}</b>. (Attenzione: il primo numero che si vede non è sempre il coefficiente angolare.)`,
};
// m8.muestra
// [variabile → individui del campione e della popolazione]
const PM_CHI = { "le ore di sonno di ogni abitante": ["abitanti", "m"], "il colore preferito": ["alunni", "m"], "la durata di ogni lampadina": ["lampadine", "f"], "il numero di libri letti": ["soci", "m"] };
const quelli = nm => /^de/.test(nm) ? `Quelli ${nm}` : cap(il(nm, { pl: true }));
S.MU = {
  prop_ctx: [["Gli alunni di una scuola superiore sono divisi così:", ["del liceo", "dell’istituto tecnico", "dell’istituto professionale"]], ["Gli abitanti di un paese sono divisi così:", ["del quartiere Nord", "del quartiere Sud", "del centro"]], ["I soci di una società sportiva sono divisi così:", ["bambini", "ragazzi", "adulti"]]],
  prop_q: (ctx, nm, sz, n, j) => `${ctx} ${and(sz.map((s, i) => `${s} ${nm[i]}`))}. Si vuole scegliere un campione di ${n} persone in cui ogni gruppo abbia la stessa proporzione che ha nel totale. Quante di queste persone devono essere ${nm[j]}?`,
  prop_s: (nm, s, T, p, t, n, r) => `${quelli(nm)} sono ${s} su ${T}, cioè ${fr(`${p}/${t}`)} del totale. Nel campione ci deve essere la stessa frazione: ${p}/${t} di ${n} = ${n} : ${t} · ${p} = <b>${r}</b>.`,
  // [situazione, distorto?, perché]
  ses: [["Per sapere quanto sport fanno gli abitanti di un paese, si intervistano le persone che escono dalla palestra.", 1, "chi esce dalla palestra fa più sport della media: il campione favorisce un tipo di abitanti"],
    ["Per sapere per quante ore gli italiani usano internet, si fa un sondaggio… su internet.", 1, "risponde solo chi usa internet; chi non lo usa non compare mai"],
    ["Per conoscere l’opinione di tutta la scuola sulla mensa, si intervistano solo gli alunni di 1ª.", 1, "gli alunni di 1ª non rappresentano quelli delle altre classi"],
    ["Per conoscere la statura media degli alunni di una scuola, si sorteggiano 60 nomi dagli elenchi di tutte le classi.", 0, "tutti gli alunni hanno la stessa possibilità di essere scelti"],
    ["Per sapere quale squadra di calcio preferiscono gli abitanti di una città, si intervistano le persone all’uscita dello stadio di una delle squadre.", 1, "all’uscita di uno stadio ci sono soprattutto i tifosi di quella squadra"],
    ["Per sapere quanto tempo leggono gli alunni, si intervistano quelli che sono in biblioteca un sabato mattina.", 1, "chi è in biblioteca di sabato mattina probabilmente legge più della media"],
    ["Per studiare il peso delle arance di un’azienda agricola, si prendono a caso 5 arance da ognuno di 20 alberi sorteggiati.", 0, "gli alberi e le arance si scelgono a caso, senza preferire nessun tipo"],
    ["Per sapere che cosa mangiano gli alunni di una scuola, se ne sorteggiano 3 per ogni classe e si annota che cosa mangiano per una settimana.", 0, "tutte le classi sono rappresentate e gli alunni si scelgono a caso"]],
  ses_q: t => `${t} Il campione è distorto?`,
  ses_s: (s, w) => s ? `<b>Sì</b>: ${w}. Le conclusioni non sarebbero valide per tutta la popolazione.` : `<b>No</b>: ${w}. È un campione rappresentativo.`,
  // [enunciato(N, n), N, n, variabile]
  pm: [[(N, n) => `Per sapere quante ore dormono ${il(`${N} abitanti`, { pl: true })} di un paese, si intervistano ${n} di loro.`, 1200, 150, "le ore di sonno di ogni abitante"],
    [(N, n) => `Per conoscere il colore preferito ${il(`${N} alunni`, { pl: true, p: "di" })} di una scuola, si intervistano ${n} di loro.`, 800, 80, "il colore preferito"],
    [(N, n) => `Una fabbrica produce ${N} lampadine al giorno; per controllare quanto durano, se ne provano ${n}.`, 5000, 100, "la durata di ogni lampadina"],
    [(N, n) => `Per sapere quanti libri leggono in un anno ${il(`${N} soci`, { pl: true })} di una biblioteca, si intervistano ${n} di loro.`, 2000, 200, "il numero di libri letti"]],
  pm_q: (txt, x, v, w) => { const [chi, g] = PM_CHI[v] || ["", "m"]; return `${txt} ${w === 2 ? `Che cos’è «${v}»?` : `Che cosa sono ${il(`${x} ${chi}`.trim(), { g, pl: true })}?`}`; },
  pm_o: ["La popolazione", "Il campione", "Un individuo", "La variabile statistica"],
  pm_s: (N, n, v) => { const [chi, g] = PM_CHI[v] || ["", "m"], gli = x => il(`${x} ${chi}`.trim(), { g, pl: true }); return `La <b>popolazione</b> è tutto il gruppo che si vuole studiare (${gli(N)}); il <b>campione</b> è la parte che si studia davvero (${gli(n)}); ogni elemento è un <b>individuo</b> (o unità statistica), e quello che si misura o si chiede («${v}») è la <b>variabile statistica</b>.`; },
};
// m8.tablafrec, m8.central: il generatore scrive «0: 4; 1: 8»; qui 0 → 4; 1 → 8 (i due punti sono anche il segno di divisione)
const tab = s => String(s).replace(/: /g, " → ");
const CHIEDI = { fr: "quanti fratelli e sorelle hanno", an: "quanti animali domestici hanno", li: "quanti libri hanno letto quest’estate" };
S.TF = {
  lab: c => `[${c[0]}; ${c[1]}[`,
  disc: [[CHIEDI.fr, [0, 1, 2, 3, 4]], [CHIEDI.an, [0, 1, 2, 3]], ["quanti gol hanno segnato nell’ultima partita", [0, 1, 2, 3, 4]], [CHIEDI.li, [0, 1, 2, 3, 4, 5]]],
  disc_q: (ctx, N, t, v, k) => `Si chiede a ${N} alunni ${ctx}. Risposta → numero di alunni: ${tab(t)}. ${[`Quanti alunni hanno risposto ${v} o un numero minore?`, `Quanti alunni hanno risposto un numero maggiore di ${v}?`, `Quale percentuale di alunni ha risposto ${v} o un numero minore?`][k]}`,
  disc_s: (v, sm, acc, N, k, r) => `Frequenza cumulata di ${v} (chi ha risposto ${v} o un numero minore): ${sm} = ${acc}. ` + [`Risposta: <b>${r}</b>.`, `Gli altri hanno risposto un numero maggiore di ${v}: ${N} − ${acc} = <b>${r}</b>.`, `Percentuale: ${acc} : ${N} = ${dz(acc / N)}, cioè <b>${r}%</b>.`][k],
  ag_q: t => `Stature di un gruppo di alunni, in cm (classe → numero di alunni): ${tab(t)}.`,
  menos_q: L => `Quanti alunni sono alti meno di ${L} cm?`,
  menos_s: (L, cl, sm, r) => `Sono alti meno di ${L} cm gli alunni ${/\[, /.test(cl) ? "delle classi" : "della classe"} ${and(cl.split(", "))} (${il(String(L))} va già nella classe successiva): ${/\+/.test(sm) ? `${sm} = ` : ""}<b>${r}</b>.`,
  modal_q: "Qual è la classe modale?",
  modal_s: (c, f) => `La classe modale è quella con più dati: <b>${c}</b>, con ${f} alunni.`,
  marca_q: c => `Qual è il valore centrale della classe ${c}?`,
  marca_s: (a, b, m) => `Il valore centrale è il punto medio della classe: (${a} + ${b}) : 2 = <b>${m}</b>.`,
  front_q: x => `Un alunno è alto esattamente ${x} cm. In quale classe si conta?`,
  front_s: (x, c) => `Le classi sono della forma [a; b[: comprendono l’estremo di sinistra e non quello di destra. ${x} cm va in <b>${c}</b>.`,
  // [situazione, grafico (0 barre, 1 circolare, 2 istogramma, 3 linee), perché]
  graf: [["Il numero di fratelli e sorelle degli alunni di una classe (0, 1, 2, 3…).", 0, "è una variabile quantitativa discreta: una barra per ogni valore"],
    ["Quale parte delle sue spese una famiglia destina alla casa, al cibo, ai trasporti e al tempo libero.", 1, "si vuole vedere quale parte del totale corrisponde a ogni voce"],
    ["Le stature di 200 persone, raggruppate in classi di 5 cm.", 2, "sono dati continui raggruppati in classi: rettangoli attaccati"],
    ["La temperatura di una città in ogni giorno di un mese.", 3, "si vuole vedere come cambia qualcosa nel tempo"],
    ["Il numero di gol segnati in ogni partita di un campionato (0, 1, 2…).", 0, "è una variabile quantitativa discreta: una barra per ogni valore"],
    ["La distribuzione dei voti tra i partiti in un’elezione.", 1, "si vuole vedere quale parte del totale ottiene ogni partito"],
    ["Il tempo che 100 alunni impiegano a correre 1 km, raggruppato in classi di 30 secondi.", 2, "è una variabile continua raggruppata in classi"],
    ["Il numero di visitatori di un museo in ogni mese, per due anni.", 3, "si vuole vedere l’andamento nel tempo"]],
  graf_q: t => `Qual è il grafico più adatto per rappresentare questi dati? ${t}`,
  graf_o: ["Grafico a barre", "Diagramma circolare", "Istogramma", "Grafico a linee"],
  graf_s: (g, w) => `<b>${g}</b>: ${w}.`,
};
// m8.central
S.CE = {
  med_y: (a, b) => a === b ? `${a} tutti e due` : `${a} e ${b}`,
  ctx: [[CHIEDI.fr, [0, 1, 2, 3, 4]], ["quale voto hanno preso in una verifica (da 4 a 9)", [4, 5, 6, 7, 8, 9]], [CHIEDI.an, [0, 1, 2, 3]], [CHIEDI.li, [0, 1, 2, 3, 4, 5]]],
  media_q: (ctx, N, t) => `Si chiede a ${N} alunni ${ctx}. Risposta → numero di alunni: ${tab(t)}. Calcola la media (in forma decimale).`,
  media_s: (pr, s, fs, N, m) => `Moltiplico ogni valore per la sua frequenza e sommo: ${pr} = ${s}. Totale dei dati: N = ${fs} = ${N}. Media = ${s} : ${N} = <b>${m}</b>. (Si divide per ${N}, il totale dei dati, non per il numero dei valori diversi.)`,
  med_q: (ctx, N, t) => `Si chiede a ${N} alunni ${ctx}. Risposta → numero di alunni: ${tab(t)}. Calcola la mediana.`,
  med_s: (N, odd, k, acc, vals, me) => odd
    ? `Ci sono ${N} dati (dispari): la mediana è il dato che occupa il posto ${k} (lascia ${k - 1} ${vb(k - 1, "dato", "dati")} da ogni parte). Frequenze cumulate: ${acc}. ${cap(il(`${k}º dato`))} vale ${vals}: <b>Me = ${me}</b>.`
    : `Ci sono ${N} dati (pari): i dati centrali sono ${il(`${k}º`)} e ${il(`${k + 1}º`)}. Frequenze cumulate: ${acc}. Questi due dati valgono ${vals}: <b>Me = ${me}</b> (la media dei due).`,
  nota_q: (nm, n, m, m2) => `La media delle prime ${n} verifiche di ${nm} è ${m}. Quale voto ${pron(nm, "d")} serve nella prossima per avere la media ${di(m2)}?`,
  nota_s: (n, m, s, m2, n1, s2, x) => `Finora la somma dei voti è ${n} · ${m} = ${s}. Con ${n1} verifiche e la media ${di(m2)}, la somma deve essere ${n1} · ${m2} = ${s2}. Voto che serve: ${s2} − ${s} = <b>${x}</b>.`,
  cual: [["Il colore preferito degli alunni di una classe."], ["La marca del telefono dei professori di una scuola."], ["Lo sport preferito dei soci di un club."]],
  datos: d => `I minuti che alcuni amici impiegano per arrivare a scuola: ${pt(d)}.`,
  el_q: t => `${t} Quale indice descrive meglio il valore tipico?`,
  el_o: ["La media", "La mediana", "La moda"],
  el_s: (m, me, ext) => ext ? `Media: ${m}; mediana: ${me}. C’è un dato molto lontano dagli altri, che trascina la media verso di sé: la <b>mediana</b> rappresenta meglio la maggior parte dei dati.` : `Media: ${m}; mediana: ${me}. I dati sono simili, senza valori estremi: la <b>media</b> li rappresenta bene e usa tutti i dati.`,
  el_s2: "La variabile è qualitativa (i dati non sono numeri): non si possono calcolare né la media né la mediana. Ha senso solo la <b>moda</b>, il valore che si ripete di più.",
};
// m8.dispersion
S.DI = {
  dm_q: d => `Calcola lo scarto medio dei dati ${pt(d)}.`,
  dm_s: (sm, s, n, m, dl, ds, sd, dm) => `Media: (${sm}) : ${n} = ${s} : ${n} = ${m}. Distanze dalla media (senza segno): ${dl}. La loro somma: ${ds} = ${sd}. Scarto medio: ${sd} : ${n} = <b>${dm}</b>. (Se sommi le differenze con il loro segno, ottieni sempre 0: per questo si usano le distanze.)`,
  cmp_ctx: ["Punti di due giocatrici, A e B, in 5 partite", "Minuti di attesa per due autobus, A e B, in 5 giorni", "Gol di due squadre, A e B, in 5 partite"],
  cmp_q: (c, a, b) => `${c}: A → ${pt(a)}. B → ${pt(b)}. La media è la stessa. In quale serie i dati sono più regolari (meno dispersi)?`,
  cmp_o: ["A", "B", "Sono ugualmente regolari, perché hanno la stessa media"],
  cmp_s: (m, ra, rb, da_, db, w) => `Le due serie hanno media ${m}, quindi la media non basta per distinguerle. Campo di variazione: A, ${ra}; B, ${rb}. Scarto medio: A, ${da_}; B, ${db}. La serie più regolare è quella con la dispersione minore: <b>${w}</b>.`,
};
// m8.sucesos
const EXP = [() => "Si lancia un dado", n => `Si fa girare una ruota con i numeri da 1 a ${n}`, n => `Si fa girare una ruota con i numeri da 1 a ${n}`];
S.SU = {
  set: s => s.length ? `{${s.join("; ")}}` : "∅",
  prop: (p, k) => ["esce un numero pari", "esce un numero dispari", "esce un multiplo di 3", "esce un numero primo", `esce un numero maggiore di ${k}`, `esce un numero minore di ${k}`][p],
  head: (e, n, a, b) => `${EXP[e](n)}. A = «${a}» e B = «${b}».`,
  sets: (A, B) => `Scrivo gli eventi come insiemi: A = ${A} e B = ${B}.`,
  u_q: "Quanti risultati ha A ∪ B?",
  u_s: (U, n) => `A ∪ B (A <b>o</b> B) riunisce i risultati che stanno in almeno uno dei due, senza ripeterli: ${U}. Ha <b>${n}</b> ${vb(n, "risultato", "risultati")}.`,
  i_q: "Quanti risultati ha A ∩ B?",
  i_s: (I, n) => `A ∩ B (A <b>e</b> B) è formato dai risultati che stanno in tutti e due: ${I}. ${n === 0 ? "Non ce n’è nessuno: ha" : "Ha"} <b>${n}</b> ${vb(n, "risultato", "risultati")}.`,
  c_q: (e, n, a) => `${EXP[e](n)}. Qual è l’evento contrario di A = «${a}»?`,
  c_s: (A, nA, inc) => `A = ${A}. Il contrario, Ā, è formato da <b>tutti</b> i risultati che non stanno in A: <b>${nA}</b>. (${inc} non ha niente in comune con A, ma mancano dei risultati: è incompatibile con A, ma non è il suo contrario.)`,
  k_q: "A e B sono compatibili (possono verificarsi insieme)?",
  k_s: (I, yes) => yes ? `A ∩ B = ${I}: hanno dei risultati in comune e possono verificarsi insieme: <b>sì</b>, sono compatibili.`.replace(/(= \{\d+\}: hanno) dei risultati/, "$1 un risultato") : `A ∩ B = ∅: non hanno nessun risultato in comune. <b>No</b>, non sono compatibili (sono incompatibili).`,
};
// m8.laplace
S.LP = {
  mon_w: w => w.replace(/[CX]/g, c => c === "C" ? "T" : "C"),   // T = testa, C = croce
  dd_q: (s, no) => `Si lanciano due dadi. Qual è la probabilità che la somma ${no ? "<b>non</b> sia" : "sia"} ${s}? (Frazione ridotta ai minimi termini.)`,
  dob_q: "Si lanciano due dadi. Qual è la probabilità che escano due numeri uguali? (Frazione ridotta ai minimi termini.)",
  dd_s: (pairs, f, r) => `Casi possibili: 6 · 6 = 36 (come nella tabella a doppia entrata; (1; 2) e (2; 1) sono casi diversi). Casi favorevoli: ${pairs.replace(/\((\d), (\d)\)/g, "($1; $2)")}: ${f}. P = ${r}.`,
  no_s: (p, c) => `Questa è la probabilità dell’evento contrario; quella richiesta è 1 − ${p} = <b>${c}</b>.`,
  mon_q: k => `Si lanciano tre monete. Qual è la probabilità che ${["non esca mai testa", "esca testa esattamente una volta", "esca testa esattamente due volte", "esca testa tutte e tre le volte"][k]}? (Frazione ridotta ai minimi termini.)`,
  mon_s: (all, fav, f, r) => `Con un diagramma ad albero (T = testa, C = croce) si trovano 2 · 2 · 2 = 8 risultati equiprobabili: ${all}. Casi favorevoli: ${fav || "nessuno"} (${f}). P = <b>${r}</b>.`,
  cartas: 40,   // carte del mazzo descritto in bar_q
  // [evento, casi favorevoli, perché, si chiede il contrario?]
  bar: [["sia un asso", 4, "ci sono 4 assi, uno per seme", false], ["sia una figura (fante, cavallo o re)", 12, "ci sono 3 figure per ognuno dei 4 semi: 12", false],
    ["sia di denari", 10, "ogni seme ha 10 carte", false], ["sia un asso o un re", 8, "4 assi e 4 re: 8", false], ["sia una figura di denari", 3, "fante, cavallo e re di denari: 3", false],
    ["<b>non</b> sia una figura", 12, "ci sono 3 figure per ogni seme: 12 figure", true], ["<b>non</b> sia di coppe", 10, "ci sono 10 carte di coppe", true], ["<b>non</b> sia un asso", 4, "ci sono 4 assi", true]],
  bar_q: t => `Si pesca una carta da un mazzo di 40 carte napoletane (4 semi: denari, coppe, spade e bastoni; per ogni seme, le carte dall’asso al 7, il fante, il cavallo e il re). Qual è la probabilità che ${t}? (Frazione ridotta ai minimi termini.)`,
  bar_s: (w, f, r) => `Casi possibili: 40. ${cap(w)}. P = ${r}.`,
};
IT.wrap(S);
})();
