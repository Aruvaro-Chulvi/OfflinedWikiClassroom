/* WikiAula — testi di gen/mat7u7.js (Matematica, 2ª media · Unità 7: espressioni letterali ed equazioni), in italiano.
   Le chiavi nuove vanno prima di IT.wrap(S). wrap avvolge le funzioni: niente `this` (vedi VOLTE). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, v: vb, cap } = IT;
const S = G.m7 = G.m7 || {};
const VOLTE = { 2: "il doppio", 3: "il triplo", 4: "il quadruplo" };
const tabellina = d => `tabellina ${il(d, { p: "di" })}`;
// pat_ctx: 1 stuzzicadenti / 4 stuzzicadenti, 1 sedia / 4 sedie
const ogg = (c, n) => `${n} ${n === 1 ? c.obj1 : c.obj}`;
const sempre = (c, b) => `${vb(b, "c’è", "ci sono")} sempre ${ogg(c, b)} in più`;
const dati = (c, t) => `${c.desc}: per 1 ${c.u1} ${vb(t[0], "serve", "servono")} ${ogg(c, t[0])}, per 2 ne servono ${t[1]} e per 3 ne servono ${t[2]}.`;
const STUZ = { obj1: "stuzzicadenti", obj: "stuzzicadenti", oq: "Quanti", todos: "tutti" };
const LIBERI = "Con degli stuzzicadenti si forma una fila di";
Object.assign(S, {
  // m7.al.traducir. [frase, corretta, distrattori, perché]. La virgola segna l’ordine, come nella lezione:
  // «il doppio di un numero, più 3» (prima si raddoppia) e «il doppio della somma…».
  al_trad_q: t => `Quale espressione letterale corrisponde a «${t}»?`,
  al_trad: [
    ["il doppio di un numero, più 3", "2x + 3", ["2(x + 3)", "x² + 3", "2 + 3x"], "Prima si raddoppia il numero (2x) e poi si addiziona 3: 2x + 3. In 2(x + 3) si addizionerebbe prima di raddoppiare."],
    ["il doppio della somma di un numero e 3", "2(x + 3)", ["2x + 3", "x + 6", "2 + x + 3"], "Prima si addiziona (x + 3) e poi si raddoppia tutto: servono le parentesi, 2(x + 3)."],
    ["il quadrato di un numero, meno 5", "x² − 5", ["(x − 5)²", "2x − 5", "5 − x²"], "Prima si eleva il numero al quadrato (x²) e poi si sottrae 5: x² − 5."],
    ["il quadrato della differenza tra un numero e 5", "(x − 5)²", ["x² − 5", "x² − 25", "2(x − 5)"], "Prima si sottrae (x − 5) e poi si eleva tutto al quadrato: servono le parentesi, (x − 5)²."],
    ["la metà di un numero", "x/2", ["2x", "x − 2", "x²"], "Trovare la metà vuol dire dividere per 2: x/2."],
    ["un numero più il suo successivo", "x + (x + 1)", ["x + 1", "2x", "x(x + 1)"], "Il successivo di x è x + 1, e si addizionano i due numeri: x + (x + 1)."],
    ["il triplo di un numero, meno la sua metà", "3x − x/2", ["3(x − x/2)", "3x − 2x", "x/2 − 3x"], "Il triplo è 3x e la metà è x/2; dal triplo si sottrae la metà: 3x − x/2."],
    ["la terza parte di un numero, più 1", "x/3 + 1", ["(x + 1)/3", "3x + 1", "x + 1/3"], "Prima si divide il numero per 3 (x/3) e poi si addiziona 1: x/3 + 1."],
    ["la terza parte della somma di un numero e 1", "(x + 1)/3", ["x/3 + 1", "3(x + 1)", "x + 1/3"], "Prima si addiziona (x + 1) e poi si divide tutto per 3: (x + 1)/3."],
    ["il prodotto di due numeri consecutivi", "x(x + 1)", ["x + (x + 1)", "2x + 1", "x · 2"], "Due numeri consecutivi sono x e x + 1, e per trovare il prodotto si moltiplicano: x(x + 1)."],
    ["un numero pari qualsiasi", "2x", ["x + 2", "x²", "2x + 1"], "Ogni numero pari è il doppio di un altro numero (8 = 2 · 4, 14 = 2 · 7): 2x. Invece 2x + 1 è dispari."],
    ["il perimetro di un quadrato di lato x", "4x", ["x²", "x + 4", "2x"], "Il quadrato ha 4 lati lunghi x: 4 volte x, cioè 4x. (x² sarebbe la sua area.)"],
    ["l’area di un rettangolo di base x e altezza 3", "3x", ["x + 3", "2x + 6", "x³"], "Area = base · altezza = x · 3, che si scrive 3x (il numero va davanti). (2x + 6 sarebbe il suo perimetro.)"],
  ],
  al_trad_s: (r, why) => `L’espressione corretta è <b>${r}</b>. ${why}`,
  // m7.al.valor
  al_val_q: (e, v) => `Calcola il valore numerico di <b>${e}</b> per <b>${v}</b>.`,
  al_val_s: (e2, r) => `Sostituisco la lettera con il suo valore (tra parentesi se è negativo) e calcolo: ${e2} = <b>${r}</b>.`,
  al_val_l: {
    sust: (t, negativo) => `Sostituisco la x con il suo valore${negativo ? ", tra parentesi perché è negativo" : ""}: ${t}`,
    par: t => `Prima la parentesi: ${t}`,
    pot: (p, t) => `Potenza: ${p} → ${t}`,
    prod: t => `Moltiplico: ${t}`,
    fin: t => `Addizioni e sottrazioni: ${t}`,
    y: "; ",
  },
  // m7.al.monomio, semejantes, prodmono, reducir, parentesis
  al_mono_q: m => `Quali sono il coefficiente e il grado del monomio <b>${m}</b>?`,
  al_mono_f: ["Coefficiente", "Grado"],
  al_mono_s: (c, ex, ey) => `Il coefficiente è il numero che moltiplica le lettere, <b>${c}</b>. ` + (ey
    ? `Il grado è la somma degli esponenti delle lettere: ${ex} + ${ey} = <b>${ex + ey}</b>.`
    : ex === 1 ? "C’è una sola lettera, x, e senza esponente ha un 1 nascosto (x = x¹): il grado è <b>1</b>."
    : `C’è una sola lettera, con esponente ${ex}: il grado è <b>${ex}</b>.`),
  al_q: e => `Riduci: <b>${e}</b>`,
  al_hint: "Esempio: 3x^2 − 2x + 1 (^ per gli esponenti)",
  al_sem_s: (sum, r) => r === "0"
    ? `Sono monomi simili (stessa parte letterale): sommo i coefficienti, ${sum}. La somma è 0: i termini si annullano e resta <b>0</b>.`
    : `Sono monomi simili (stessa parte letterale): sommo i coefficienti, ${sum}, e lascio la parte letterale: <b>${r}</b>.`,
  al_prod_s: (c, e, r) => `Moltiplico i coefficienti (${c}) e sommo gli esponenti della stessa lettera (${e}): <b>${r}</b>.`,
  al_coc_s: (c, e, r, cero) => cero
    ? `Divido i coefficienti (${c}) e sottraggo gli esponenti (${e}): x⁰ = 1, quindi la lettera scompare e resta solo il numero: <b>${r}</b>.`
    : `Divido i coefficienti (${c}) e sottraggo gli esponenti (${e}): <b>${r}</b>.`,
  al_red_s: (groups, r) => `Raggruppo i termini simili: ${groups} = <b>${r}</b>.`,
  al_par_s: (a, step, r, reduce) => (a === 1
    ? `Se davanti alla parentesi non c’è nessun numero, la tolgo senza cambiare niente: ${reduce ? step : `<b>${r}</b>`}`
    : a === -1
    ? `Un meno davanti alla parentesi è come moltiplicare per −1: cambiano segno tutti i termini dentro: ${reduce ? step : `<b>${r}</b>`}`
    : `Tolgo la parentesi: il ${a < 0 ? "−" + Math.abs(a) : a} moltiplica ogni termine dentro (proprietà distributiva): ${reduce ? step : `<b>${r}</b>`}`)
    + (reduce ? `. Poi riduco i termini simili: <b>${r}</b>.` : "."),
  // m7.ec.*
  ec_q: e => `Risolvi l’equazione: <b>${e}</b>`,
  ec_hint: "Scrivi il valore di x. Esempio: −3",
  ec_steps: "Porto i termini con la x in un membro e i numeri nell’altro (un termine che cambia membro cambia segno; il numero che moltiplica la x passa dividendo):",
  ec_den_steps: (a, pasa) => pasa
    ? `Prima lascio da sola la frazione (il numero che cambia membro cambia segno). Poi il ${a} che divide la x passa moltiplicando:`
    : `Il ${a} che divide la x passa nell’altro membro moltiplicando:`,
  // m7.pat.regla
  pat_q0: seq => `Scrivi la regola del termine che occupa il posto n nella successione <b>${seq}, …</b>`,
  pat_hint: "Scrivi la regola con la lettera n. Esempio: 3n + 2",
  pat_s0: (d, tabla, b, regla, c3) => `Cresce di ${d} in ${d}: assomiglia alla ${tabellina(d)} (${tabla}…). `
    + (b === 0 ? `I termini sono proprio i numeri della ${tabellina(d)}` : `Ogni termine è ${Math.abs(b)} in ${b > 0 ? "più" : "meno"} del numero della ${tabellina(d)}`)
    + `: la regola è <b>${regla}</b>. Controllo con n = 3: ${d} · 3${b ? (b > 0 ? " + " : " − ") + Math.abs(b) : ""} = ${c3} ✓`,
  pat_ctx: [
    { desc: `${LIBERI} quadrati attaccati`, u1: "quadrato", u: "quadrati", uq: "quanti", ...STUZ, d: 3, a1: 4 },
    { desc: `${LIBERI} triangoli attaccati`, u1: "triangolo", u: "triangoli", uq: "quanti", ...STUZ, d: 2, a1: 3 },
    { desc: "Si uniscono in fila dei tavoli quadrati, con una sedia su ogni lato libero", u1: "tavolo", u: "tavoli", uq: "quanti", obj1: "sedia", obj: "sedie", oq: "Quante", todos: "tutte", d: 2, a1: 4 },
    { desc: `${LIBERI} pentagoni attaccati`, u1: "pentagono", u: "pentagoni", uq: "quanti", ...STUZ, d: 4, a1: 5 },
    { desc: `${LIBERI} esagoni attaccati`, u1: "esagono", u: "esagoni", uq: "quanti", ...STUZ, d: 5, a1: 6 },
    { desc: `${LIBERI} casette attaccate (un quadrato con un tetto di due stuzzicadenti)`, u1: "casetta", u: "casette", uq: "quante", ...STUZ, d: 5, a1: 6 },
  ],
  pat_q1: (c, t, N) => `${dati(c, t)} ${c.oq} ${c.obj} servono per <b>${N} ${c.u}</b>?`,
  pat_s1: (c, b, regla, N, r) => `Ogni ${c.u1} aggiunge ${ogg(c, c.d)} e ${sempre(c, b)}: la regola è ${regla} (per n = 1: ${c.d} + ${b} = ${c.d + b} ✓). Per ${N} ${c.u}: ${c.d} · ${N} + ${b} = <b>${r}</b> ${c.obj}.`,
  pat_q2: (c, t, T) => `${dati(c, t)} Se si usano ${c.todos} ${c.todos === "tutte" ? `le <b>${T}</b>` : il(`<b>${T}</b>`, { pl: true })} ${c.obj} disponibili, ${c.uq} ${c.u} ci sono nella fila?`,
  pat_s2: (c, b, regla, T, N) => `La regola è ${regla}: ogni ${c.u1} aggiunge ${ogg(c, c.d)} e ${sempre(c, b)}. Tolgo ${ogg(c, b)}: ${T} − ${b} = ${T - b}. Ogni ${c.u1} ne aggiunge ${c.d}: ${T - b} : ${c.d} = <b>${N}</b>. Controllo: ${c.d} · ${N} + ${b} = ${T} ✓`,
  // m7.ec.plantea: età (con la tabella della lezione) e «due cose con un totale»
  plant: {
    parejas: [
      { may: "Una madre", men: "suo figlio", dma: "della madre", dm: "del figlio", M: "Madre", m: "Figlio" },
      { may: "Un padre", men: "sua figlia", dma: "del padre", dm: "della figlia", M: "Padre", m: "Figlia" },
      { may: "Una madre", men: "sua figlia", dma: "della madre", dm: "della figlia", M: "Madre", m: "Figlia" },
      { may: "Un padre", men: "suo figlio", dma: "del padre", dm: "del figlio", M: "Padre", m: "Figlio" },
    ],
    veces: VOLTE,
    edad_q: (p, M, h, k) => `${p.may} ha ${M} anni e ${p.men} ne ha ${h}. Tra quanti anni l’età ${p.dma} sarà ${VOLTE[k]} di quella ${p.dm}?`,
    edad_s: (p, M, h, k, x, D, k1) => {
      const td = v => `<td style="border:1px solid #a2a9b1;padding:3px 10px;text-align:center">${v}</td>`;
      const tab = `<table style="border-collapse:collapse;margin:6px 0"><tr>${td("")}${td("Adesso")}${td("Tra x anni")}</tr>`
        + `<tr>${td(p.M)}${td(M)}${td(M + " + x")}</tr><tr>${td(p.m)}${td(h)}${td(h + " + x")}</tr></table>`;
      return `x = anni che passano. Preparo la tabella (per tutti e due passano x anni):${tab}`
        + `Equazione: ${M} + x = ${k}(${h} + x) → ${M} + x = ${k * h} + ${k}x<br>`
        + `Porto le x a destra, dove ce ne sono di più: ${M} − ${k * h} = ${k}x − x → `
        + (k1 === 1 ? `<b>x = ${D}</b>` : `${D} = ${k1}x → x = ${D} : ${k1} = <b>${x}</b>`)
        + `<br>Controllo: tra ${qty(x, "anno")} avranno ${M + x} e ${h + x} anni, e ${k} · ${h + x} = ${M + x} ✓`;
    },
    // A e B: quanto vale ognuna delle cose grandi e piccole; n: [min, max] del totale
    ctx: [
      { lugar: "In un recinto ci sono galline e conigli", cosas: "animali", big: "conigli", dbig: "dei conigli", small: "galline", fb: false, fs: true, A: 4, B: 2, que: "zampe", n: [12, 40] },
      { lugar: "In un parcheggio ci sono automobili e moto", cosas: "veicoli", big: "automobili", dbig: "delle automobili", small: "moto", fb: true, fs: true, A: 4, B: 2, que: "ruote", n: [12, 40] },
      { lugar: "In un negozio di noleggio ci sono biciclette e tricicli", cosas: "veicoli", big: "tricicli", dbig: "dei tricicli", small: "biciclette", fb: false, fs: true, A: 3, B: 2, que: "ruote", n: [10, 35] },
      { lugar: "Per entrare in un museo il biglietto per adulti costa 7 € e quello per bambini 4 €. Oggi si sono venduti biglietti dei due tipi", tot: (n, t) => `In tutto si sono venduti ${n} biglietti e si sono incassati ${t} €.`, fine: "si sono venduti", cosas: "biglietti", big: "biglietti per adulti", dbig: "dei biglietti per adulti", small: "biglietti per bambini", fb: false, fs: false, A: 7, B: 4, que: "euro", n: [10, 40] },
      { lugar: "In un ristorante ci sono tavoli con 6 sedie e tavoli con 4 sedie", cosas: "tavoli", big: "tavoli con 6 sedie", dbig: "dei tavoli con 6 sedie", small: "tavoli con 4 sedie", fb: false, fs: false, A: 6, B: 4, que: "sedie", n: [8, 25] },
    ],
    dos_q: (c, n, tot, big) => `${c.lugar}. ${c.tot ? c.tot(n, tot) : `In tutto ci sono ${n} ${c.cosas} e ${tot} ${c.que}.`} ${(big ? c.fb : c.fs) ? "Quante" : "Quanti"} ${big ? c.big : c.small} ${c.fine || "ci sono"}?`,
    dos_s: (c, n, tot, x, big) => {
      const k = c.A - c.B, kx = k === 1 ? "x" : k + "x", b = v => v ? "<b>" : "", f = v => v ? "</b>" : "";
      return `x = numero ${c.dbig}. ${c.fs ? "Le" : "I"} ${c.small} sono <b>${c.fs ? "quelle" : "quelli"} che mancano per arrivare a ${n}</b>: ${n} − x.`
        + `<br>${cap(c.que)}: ${c.A}x + ${c.B}(${n} − x) = ${tot} → ${c.A}x + ${c.B * n} − ${c.B}x = ${tot} → ${kx} + ${c.B * n} = ${tot} → ${kx} = ${tot - c.B * n}`
        + (k === 1 ? "" : ` → x = ${tot - c.B * n} : ${k} = ${x}`)
        + `<br>${cap(c.big)}: ${b(big)}${x}${f(big)}; ${c.small}: ${n} − ${x} = ${b(!big)}${n - x}${f(!big)}. Controllo: ${c.A} · ${x} + ${c.B} · ${n - x} = ${c.A * x} + ${c.B * (n - x)} = ${tot} ✓`;
    },
  },
  ec_check: (x, l, r) => `Controllo: per x = ${x} il primo membro vale ${l} e il secondo ${r}.`,
  ec_sol_q: (e, v) => `<b>x = ${v}</b> è soluzione dell’equazione <b>${e}</b>?`,
  ec_sol_s: (v, l, r, ok) => `Sostituisco x = ${v}: il primo membro vale ${l} e il secondo ${r}. ${ok ? "Sono uguali: <b>sì</b>, è soluzione." : "Sono diversi: <b>no</b>, non è soluzione."}`,
  // m7.ec.problema (ordine fisso: il generatore passa i dati in base al posto)
  ec_prob: [
    { q: s => `La somma di tre numeri consecutivi è ${s}. Qual è il minore?`,
      e: "x + (x + 1) + (x + 2) = S", s: (s, x) => `Chiamo x il minore: x + (x + 1) + (x + 2) = ${s} → 3x + 3 = ${s} → 3x = ${s - 3} → x = <b>${x}</b>.` },
    { q: (a, d, y) => `Anna ha ${a} anni più di suo fratello. La somma delle loro età è ${y} anni. Quanti anni ha il fratello?`,
      s: (a, y, x) => `Fratello: x; Anna: x + ${a}. x + x + ${a} = ${y} → 2x = ${y - a} → x = <b>${x}</b> anni.` },
    { q: (p, k) => `La base di un rettangolo misura ${k} cm in più dell’altezza, e il suo perimetro è ${p} cm. Quanti centimetri misura l’altezza?`,
      s: (p, k, x) => `Altezza: x; base: x + ${k}. 2x + 2(x + ${k}) = ${p} → 4x + ${2 * k} = ${p} → 4x = ${p - 2 * k} → x = <b>${x}</b> cm.` },
    { q: (t, k) => `Due persone si dividono ${t} €: una riceve il triplo dell’altra${k ? ` più ${k} €` : ""}. Quanti euro riceve la persona che ne prende di meno?`,
      s: (t, k, x) => `Una riceve x e l’altra 3x${k ? ` + ${k}` : ""}: x + 3x${k ? ` + ${k}` : ""} = ${t} → 4x = ${t - k} → x = <b>${x}</b> €.` },
    { q: (n, r) => `Se a un numero addizioni il suo doppio, ottieni ${r}. Qual è il numero?`,
      s: (r, x) => `x + 2x = ${r} → 3x = ${r} → x = <b>${x}</b>.` },
  ],
});
IT.wrap(S);
})();
