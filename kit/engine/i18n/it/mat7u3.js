/* WikiAula — testi di gen/mat7u3.js (Matematica, 2ª media · Unità 3: i numeri interi), in italiano.
   m7.ent.recta serve anche alla 1ª media. Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, v: vb, ord, cap } = IT;
const S = G.m7 = G.m7 || {};
const segno = pos => pos ? "positivo" : "negativo";
const regola = pos => `Con un numero pari di negativi il risultato è positivo; con un numero dispari, negativo. Qui è <b>${segno(pos)}</b>.`;
Object.assign(S, {
  // m7.ent.recta
  recta_q: "Quale numero intero è segnato sulla retta?",
  recta_s: r => `Conto le tacche a partire dallo 0: il punto è ${IT.il(`<b>${r}</b>`, { p: "su" })}.`,
  sigPos: "Positivo", sigNeg: "Negativo",
  // m7.ent.comparar, m7.ent.mayor, m7.ent.abs
  comp_q: (a, b) => `Quale segno va nello spazio vuoto? <b>${a}</b> <span class="wa-hole">□</span> <b>${b}</b>`,
  comp_s: (a, b, gt, dosNeg) => `Sulla retta dei numeri ${gt ? a : b} è più a destra, quindi è maggiore: <b>${a} ${gt ? "&gt;" : "&lt;"} ${b}</b>.${dosNeg ? " Tra due negativi è maggiore quello più vicino allo 0." : ""}`,
  mayor_q: big => `Quale di questi numeri è il ${big ? "maggiore" : "minore"}?`,
  mayor_s: (big, x, sorted) => `In ordine dal minore al maggiore: ${sorted}. Il ${big ? "maggiore" : "minore"} è <b>${x}</b>.`,
  abs_q: a => `Calcola il valore assoluto: <b>|${a}|</b>`,
  abs_s: (a, r) => `Il valore assoluto è la distanza dallo 0, senza segno: |${a}| = <b>${r}</b>.`,
  op_q: a => `Qual è l’opposto di <b>${a}</b>?`,
  op_s: (a, r) => `L’opposto ha lo stesso valore assoluto e il segno contrario: l’opposto di ${a} è <b>${r}</b>. Un numero più il suo opposto fa 0.`,
  // m7.ent.contexto
  ctx: [
    { q: (a, b) => `Alle 6 di mattina il termometro segnava ${a} °C. A mezzogiorno la temperatura era salita di ${b} °C. Che temperatura c’era a mezzogiorno (in °C)?`,
      f: (a, b) => a + b, s: (a, b, r) => `Salire vuol dire addizionare: ${a} + ${b} = <b>${r}</b> °C.`, a: [-12, -1], b: [3, 18] },
    { q: (a, b) => `Un ascensore è al piano ${a} e scende di ${b} piani. A quale piano si ferma? (I piani interrati sono numeri negativi.)`,
      f: (a, b) => a - b, s: (a, b, r) => `Scendere vuol dire sottrarre: ${a} − ${b} = <b>${r}</b>.`, a: [2, 6], b: [3, 7] },
    { q: (a, b) => `Un sottomarino è a ${a} m (sotto il livello del mare) e sale di ${b} m. A quale altezza si trova adesso, in metri? (Sotto il livello del mare il numero è negativo.)`,
      f: (a, b) => a + b, s: (a, b, r) => `Salire vuol dire addizionare: ${a} + ${b} = <b>${r}</b> m.`, a: [-300, -80], b: [20, 70], step: 10 },
    { q: (a, b) => `In una città la temperatura massima è stata di ${b} °C e la minima di ${a} °C. Quanti gradi di differenza ci sono stati?`,
      f: (a, b) => b - a, s: (a, b, r, na) => `Differenza = massima − minima = ${b} − (${a}) = ${b} + ${na} = <b>${r}</b> °C.`, a: [-15, -2], b: [1, 16] },
    { q: (a, b) => `Marta ha ${a} € sul conto e deve pagare una bolletta di ${b} €. Qual è il suo saldo dopo il pagamento, in euro?`,
      f: (a, b) => a - b, s: (a, b, r, na, neg) => `Un pagamento si sottrae: ${a} − ${b} = <b>${r}</b> €.${neg ? " Il saldo negativo vuol dire che ha un debito con la banca." : ""}`, a: [10, 80], b: [40, 150] },
  ],
  // m7.ent.traducir
  trad_q: f => `Scrivi con un numero intero: <i>${f}</i>.`,
  trad: [
    { q: n => `${qty(+n, "grado")} sotto zero`, clave: "«sotto zero»", neg: true, n: [1, 20] },
    { q: n => `${qty(+n, "grado")} sopra lo zero`, clave: "«sopra lo zero»", neg: false, n: [1, 35] },
    { q: n => `un debito di ${n} €`, clave: "un debito", neg: true, n: [5, 90] },
    { q: n => `un versamento di ${n} € sul conto`, clave: "un versamento", neg: false, n: [5, 90] },
    { q: n => `il ${ord(+n)} piano interrato di un parcheggio`, clave: "un piano interrato (sotto il piano terra)", neg: true, n: [1, 4] },
    { q: n => `${il(ord(+n))} piano di un palazzo`, clave: "un piano sopra il piano terra", neg: false, n: [1, 12] },
    { q: n => `un sub a ${n} m di profondità`, clave: "la profondità (sotto il livello del mare)", neg: true, n: [5, 60] },
    { q: n => `una cima a ${n} m di altitudine`, clave: "l’altitudine (sopra il livello del mare)", neg: false, n: [800, 3400], st: 100 },
    { q: n => `l’anno ${n} avanti Cristo`, clave: "«avanti Cristo»", neg: true, n: [20, 500] },
    { q: n => `perdere ${n} punti in un gioco`, clave: "perdere", neg: true, n: [2, 30] },
    { q: n => `guadagnare ${n} punti in un gioco`, clave: "guadagnare", neg: false, n: [2, 30] },
  ],
  trad_s: (clave, neg, v) => `${cap(clave)} → ${neg ? "sotto lo 0: numero negativo" : "sopra lo 0: numero positivo"}: <b>${v}</b>.`,
  trad_dif_q: (a, b) => `La mattina il termometro segnava ${a} °C e il pomeriggio ${b} °C. Di quanti gradi è salita la temperatura?`,
  trad_dif_s: (a, na, b, r) => `Conto sulla retta: da ${a} a 0 ${vb(na, "c’è", "ci sono")} ${qty(na, "grado")}, e da 0 a ${b} ${b === 1 ? "un altro" : `altri ${b}`}. In tutto: ${na} + ${b} = <b>${r}</b> gradi.`,
  // m7.ent.suma, resta, cadena, parentesis
  suma_q: e => `Calcola: <b>${e}</b>`,
  suma_s_igual: (A, B, r, pos) => `Stesso segno (tutti e due ${pos ? "positivi" : "negativi"}): sommo i valori assoluti, ${A} + ${B} = ${A + B}, e lascio il segno: <b>${r}</b>.`,
  suma_s_op: (a, b) => `${a} e ${b} sono opposti (stesso valore assoluto e segno diverso): un numero più il suo opposto fa <b>0</b>.`,
  suma_s_dist: (M, m, r, big, pos) => `Segno diverso: sottraggo i valori assoluti, il maggiore meno il minore: ${M} − ${m} = ${M - m}. Metto il segno di ${big}, che ha il valore assoluto maggiore ed è ${segno(pos)}: <b>${r}</b>. (Con i gettoni: ${m === 1 ? "si annulla 1 coppia" : `si annullano ${m} coppie`} e ${vb(M - m, "avanza", "avanzano")} ${qty(M - m, "gettone")} ${pos ? "blu" : M - m === 1 ? "rosso" : "rossi"}.)`,
  resta_s: (e1, e2, r) => `Sottrarre è addizionare l’opposto: ${e1} = ${e2} = <b>${r}</b>.`,
  cadena_s: (pos, negs, sp, sn, r, snAbs) => `Sommo da una parte i positivi (${pos === sp ? sp : pos + " = " + sp}) e dall’altra i negativi (${negs === sn ? sn : negs + " = " + sn}): ${sp} − ${snAbs} = <b>${r}</b>.`,
  par_s: (steps, flatTxt, r) => `Primo modo (prima calcolo dentro ogni parentesi):<br>${steps}<br>Secondo modo (tolgo le parentesi; un − davanti cambia il segno di <b>tutti</b> i numeri dentro, non solo del primo): ${flatTxt} = <b>${r}</b>.`,
  // m7.ent.mult, div, signo
  mult_s: (A, B, R, r, same) => `Valori assoluti: ${A} · ${B} = ${R}. ${same ? "Segni uguali → positivo" : "Segni diversi → negativo"}: <b>${r}</b>.`,
  div_s: (A, B, R, r, same) => `Valori assoluti: ${A} : ${B} = ${R}. ${same ? "Segni uguali → positivo" : "Segni diversi → negativo"}: <b>${r}</b>.`,
  signo_s2: (k, pos) => !k ? "Non c’è nessun numero negativo: il risultato è <b>positivo</b>." : `${k === 1 ? "C’è 1 numero negativo" : `Ci sono ${k} numeri negativi`} (la regola dei segni è la stessa per moltiplicare e per dividere). ${regola(pos)}`,
  signo_q: e => `Senza fare i calcoli, che segno ha il risultato di <b>${e}</b>?`,
  signo_s: (k, pos) => `${k === 1 ? "C’è 1 fattore negativo" : `Ci sono ${k} fattori negativi`}. ${regola(pos)}`,
  // m7.ent.comb e m7.ent.combpot
  comb_q: e => `Calcola: <b>${e}</b>`,
  comb_s_intro: "Prima le parentesi, poi le moltiplicazioni e le divisioni e alla fine le addizioni e le sottrazioni, con la regola dei segni:",
  comb2_s_intro: "Prima le parentesi tonde e quadre (partendo da quelle interne), poi le potenze, dopo le moltiplicazioni e le divisioni e alla fine le addizioni e le sottrazioni, con la regola dei segni:",
  // m7.ent.pot, potsigno, potprop
  pot_q: e => `Calcola: <b>${e}</b>`,
  pot_s_par: (b, n, prod, r) => `La base è ${b} (con il suo segno): ${prod} = <b>${r}</b>. ${n % 2 ? "L’esponente è dispari: il risultato è negativo." : "L’esponente è pari: il risultato è positivo."}`,
  pot_s_sin: (a, n, r) => `Senza parentesi l’esponente riguarda solo ${il(a)}: −${a}<sup>${n}</sup> = −(${a}<sup>${n}</sup>) = <b>${r}</b>.`,
  potsig_q: e => `Che segno ha <b>${e}</b>?`,
  potsig_s_sin: (a, n) => `Senza parentesi l’esponente riguarda solo ${il(a)}: ${a}<sup>${n}</sup> è positivo, e con il segno − davanti il risultato è <b>negativo</b>.`,
  potprop_q: e => `Scrivi come una sola potenza: <b>${e}</b>`,
  potprop_s: (rule, r) => `${rule}: <b>${r}</b>.`,
  rules: { prod: "Stessa base: si sommano gli esponenti", coc: "Stessa base: si sottraggono gli esponenti", pp: "Potenza di una potenza: si moltiplicano gli esponenti" },
});
IT.wrap(S);
})();
